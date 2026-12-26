import type { InMemoryCache } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { fetchFromRouter } from '~/test/fetchFromRouter'
import type { Manifest } from '~/utils/Manifest'
import { createInteropRouter } from './InteropRouter'

// Why: the browser receives page props as JSON, and types let a whole project
// pass where only a slug, name and icon are read. The unread protocol configs
// would make up 90% of these pages.
// How: request each page with no chains selected, so it needs no transfer data,
// against the real project database, and look at what reaches the renderer.
describe('interop transfer type pages', () => {
  for (const path of [
    '/interop/non-minting',
    '/interop/lock-and-mint',
    '/interop/burn-and-mint',
  ]) {
    it(`${path} sends only the slug, name and icon of a protocol`, async () => {
      const protocols = await getSentProtocols(path)

      const across = protocols.find((protocol) => protocol.slug === 'across')
      expect(across).toEqual({
        slug: 'across',
        name: 'Across',
        iconUrl: '/icons/across.png',
      })
      const sentFields = new Set(protocols.flatMap(Object.keys))
      expect([...sentFields].toSorted()).toEqual(['iconUrl', 'name', 'slug'])
    })
  }
})

async function getSentProtocols(path: string) {
  const manifest = mockObject<Manifest>({
    getUrl: (url) => url,
    getImage: (url) => ({ src: url, width: 1200, height: 630 }),
  })
  const uncached = mockObject<InMemoryCache>({
    get: (async (_: unknown, load: () => Promise<unknown>) =>
      await load()) as InMemoryCache['get'],
  })
  const router = createInteropRouter(
    manifest,
    async ({ ssr }) =>
      JSON.stringify(
        ssr.props && 'protocols' in ssr.props ? ssr.props.protocols : [],
      ),
    uncached,
  )

  const response = await fetchFromRouter(router, path)
  return (await response.json()) as Record<string, string>[]
}
