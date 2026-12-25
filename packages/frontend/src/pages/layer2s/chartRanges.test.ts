import { InMemoryCache, UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import type { DehydratedState } from '@tanstack/react-query'
import { expect, mockObject } from 'earl'
import type { Request } from 'express'
import { env } from '~/env'
import type { RenderData } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import type { ChartRange } from '~/utils/range/range'
import { getL2ActivityData } from './activity/getL2ActivityData'
import { getL2CostsData } from './costs/getL2CostsData'
import { getL2SummaryData } from './summary/getL2SummaryData'
import { getL2TvsData } from './tvs/getL2TvsData'

/**
 * Method: build each page's data from mock data at 12:14, then ask for it
 * again at 12:16, once the presets end an hour later. The range the page
 * starts on must be the one its embedded chart was fetched for, or the browser
 * drops that chart and requests another.
 */
describe('layer2s pages built before the chart ranges move', () => {
  const BEFORE = UnixTime.fromDate(new Date('2026-04-15T12:14:00Z'))
  const AFTER = UnixTime(BEFORE + 2 * UnixTime.MINUTE)
  const initialMock = env.MOCK
  let clock: InstalledClock

  beforeEach(() => {
    env.MOCK = true
    clock = install({ now: UnixTime.toDate(BEFORE), toFake: ['Date'] })
  })

  afterEach(() => {
    clock.uninstall()
    env.MOCK = initialMock
  })

  const pages: Page[] = [
    {
      name: 'summary',
      getData: getL2SummaryData,
      charts: {
        tvsChartRange: 'tvs.recategorisedChart',
        activityChartRange: 'activity.recategorisedChart',
      },
    },
    {
      name: 'tvs',
      getData: getL2TvsData,
      charts: { defaultChartRange: 'tvs.detailedChart' },
    },
    {
      name: 'activity',
      getData: getL2ActivityData,
      charts: { defaultChartRange: 'activity.recategorisedChart' },
    },
    {
      name: 'costs',
      getData: getL2CostsData,
      charts: { defaultChartRange: 'costs.chart' },
    },
  ]

  for (const { name, getData, charts } of pages) {
    it(`starts ${name} on the range of its cached chart`, async function () {
      this.timeout(60_000)
      const cache = new InMemoryCache({})
      await getData(REQUEST, MANIFEST, cache)

      clock.setSystemTime(UnixTime.toDate(AFTER))

      expectMatchingRanges(await getData(REQUEST, MANIFEST, cache), charts)
    })
  }

  for (const { name, getData, charts } of pages.filter(
    (page) => page.name === 'tvs' || page.name === 'costs',
  )) {
    it(`starts ${name} on it when only the page around it is rebuilt`, async function () {
      this.timeout(60_000)
      const inner = new InMemoryCache({})
      const cache = mockObject<InMemoryCache>({
        get: ((options, fallback) =>
          options.key.includes('query-state')
            ? inner.get(options, fallback)
            : fallback()) as InMemoryCache['get'],
      })
      await getData(REQUEST, MANIFEST, cache)

      clock.setSystemTime(UnixTime.toDate(AFTER))

      expectMatchingRanges(await getData(REQUEST, MANIFEST, cache), charts)
    })
  }

  function expectMatchingRanges(
    data: RenderData,
    charts: Record<string, string>,
  ) {
    const props = data.ssr.props as unknown as Record<string, ChartRange> & {
      queryState: DehydratedState
    }
    for (const [prop, procedure] of Object.entries(charts)) {
      expect(props[prop]?.[1]).toEqual(
        UnixTime.fromDate(new Date('2026-04-15T10:00:00Z')),
      )
      expect(getEmbeddedRange(props.queryState, procedure)).toEqual(props[prop])
    }
  }
})

interface Page {
  name: string
  getData: (
    req: PageRequest,
    manifest: Manifest,
    cache: InMemoryCache,
  ) => Promise<RenderData>
  /** The procedure of the embedded chart each range prop is for */
  charts: Record<string, string>
}

type PageRequest = Request & Parameters<typeof getL2TvsData>[0]

function getEmbeddedRange(state: DehydratedState, procedure: string) {
  const query = state.queries.find(
    ({ queryKey }) => (queryKey[0] as string[]).join('.') === procedure,
  )
  return (query?.queryKey[1] as { input: { range: ChartRange } } | undefined)
    ?.input.range
}

const REQUEST = {
  originalUrl: '/layer2s',
  query: { tab: 'rollups' },
} as unknown as PageRequest
const MANIFEST = mockObject<Manifest>({ getUrl: (path: string) => path })
