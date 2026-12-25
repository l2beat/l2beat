import { InMemoryCache } from '@l2beat/shared-pure'
import type { DehydratedState } from '@tanstack/react-query'
import { expect, mockObject } from 'earl'
import { env } from '~/env'
import type { Manifest } from '~/utils/Manifest'
import { getL2TvsData } from './getL2TvsData'

type PageRequest = Parameters<typeof getL2TvsData>[0]
type Tab = PageRequest['query']['tab']

describe(getL2TvsData.name, () => {
  const initialMock = env.MOCK

  beforeEach(() => {
    env.MOCK = true
  })

  afterEach(() => {
    env.MOCK = initialMock
  })

  it('embeds the data of the tab asked for, whichever was cached first', async function () {
    this.timeout(60_000)
    const cache = new InMemoryCache({})

    expect(await getEmbeddedTab('rollups', cache)).toEqual('rollups')
    expect(await getEmbeddedTab('others', cache)).toEqual('others')
  })
})

async function getEmbeddedTab(tab: Tab, cache: InMemoryCache) {
  const request = {
    originalUrl: '/layer2s/tvs',
    query: { tab },
  } as unknown as PageRequest
  const manifest = mockObject<Manifest>({ getUrl: (path: string) => path })
  const { ssr } = await getL2TvsData(request, manifest, cache)
  const { queryState } = ssr.props as unknown as { queryState: DehydratedState }
  const table = queryState.queries.find(
    ({ queryKey }) => (queryKey[0] as string[]).join('.') === 'tvs.table',
  )
  return (table?.queryKey[1] as { input: { type: Tab } } | undefined)?.input
    .type
}
