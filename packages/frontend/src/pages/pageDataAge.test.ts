import { InMemoryCache } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import type { Router } from 'express'
import { env } from '~/env'
import type { RenderData, RenderFunction } from '~/ssr/types'
import { fetchFromRouter } from '~/test/fetchFromRouter'
import type { Manifest } from '~/utils/Manifest'
import { createDefiRouter } from './defi/DefiRouter'
import { createPrivacyRouter } from './privacy/PrivacyRouter'

const MINUTE = 60 * 1000
const START = 1_800_000_000_000

const PAGES = [
  {
    path: '/defi/liquid-staking',
    dataKey: ['defi', 'liquid-staking', 'data'],
    createRouter: createDefiRouter,
  },
  {
    path: '/privacy/summary',
    dataKey: ['privacy', 'summary', 'data'],
    createRouter: createPrivacyRouter,
  },
]

// Method: mount the real router with a real cache and move the clock between
// requests. Only the database load behind the page's data key is replaced, by
// one that records when it ran. A second cache around the first would store
// data that is already old and serve it for up to another 30 minutes.
describe('age of cached page data', () => {
  const originalDefiEnabled = env.CLIENT_SIDE_DEFI_ENABLED
  let time: InstalledClock

  beforeEach(() => {
    env.CLIENT_SIDE_DEFI_ENABLED = true
    time = install({ now: START, toFake: ['Date'] })
  })

  afterEach(() => {
    time.uninstall()
    env.CLIENT_SIDE_DEFI_ENABLED = originalDefiEnabled
  })

  for (const page of PAGES) {
    describe(page.path, () => {
      it('never serves data older than 30 minutes', async () => {
        const { request } = mountPage(page)
        const ages: number[] = []

        // The request at 29 minutes gets the old copy and starts a refresh.
        for (const minute of [0, 29, 31, 58]) {
          time.setSystemTime(START + minute * MINUTE)
          ages.push((await request(page.path)).dataAge / MINUTE)
        }

        expect(ages).toEqual([0, 29, 2, 29])
      })

      it('loads data once for all query strings', async () => {
        const { request, load } = mountPage(page)

        await request(`${page.path}?utm_source=a`)
        await request(`${page.path}?utm_source=b`)

        expect(load).toHaveBeenCalledTimes(1)
      })

      it('renders each request with its own URL', async () => {
        const { request } = mountPage(page)

        await request(page.path)
        const { url, canonicalUrl } = await request(`${page.path}?utm_source=a`)

        expect(url).toEqual(`${page.path}?utm_source=a`)
        expect(canonicalUrl).toEqual(`https://ethbeat.org${page.path}`)
      })
    })
  }
})

function mountPage({ dataKey, createRouter }: (typeof PAGES)[number]) {
  const load = mockFn(async () => ({
    entries: [],
    groups: [],
    queryState: { loadedAt: Date.now() },
  }))

  class PageCache extends InMemoryCache {
    override get<T>(
      options: Parameters<InMemoryCache['get']>[0],
      fallback: () => Promise<T>,
    ): Promise<T> {
      const isPageData = options.key.join() === dataKey.join()
      return super.get(
        options,
        isPageData ? (load as unknown as () => Promise<T>) : fallback,
      )
    }
  }

  const rendered: { data: RenderData; url: string }[] = []
  const render: RenderFunction = async (data, url) => {
    rendered.push({ data, url })
    return '<html />'
  }
  const manifest = mockObject<Manifest>({ getUrl: (url) => url })
  const router = createRouter(manifest, render, new PageCache({})) as Router

  return {
    load,
    async request(path: string) {
      const response = await fetchFromRouter(router, path)
      expect(response.status).toEqual(200)

      const { data, url } = rendered.at(-1)!
      const { queryState } = data.ssr.props as unknown as {
        queryState: { loadedAt: number }
      }
      return {
        dataAge: Date.now() - queryState.loadedAt,
        url,
        canonicalUrl: data.head.metadata.canonicalUrl,
      }
    },
  }
}
