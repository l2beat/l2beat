import type { Project, ProjectService } from '@l2beat/config'
import type {
  Database,
  SummedByTimestampTokenValueRecord,
  TvsPriceRecord,
} from '@l2beat/database'
import {
  assert,
  type InMemoryCache,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import express from 'express'
import type { AddressInfo } from 'net'
import { OpenApi } from '../../OpenApi'
import { addTvsRoutes } from './routes'
import type { TvsResultItem } from './types'

// Why: people decide where to put money from these charts, so a missing hour
// must not read as "this project secured nothing", the ETH price must match
// the website's, and the token filters must reach the database without
// changing what the caller did not ask to change. A sum must add up the same
// projects and tokens the website does, or the two disagree by billions.
// How: the real routes run in a real Express app on a random port. The
// database returns hand-made rows for two six-hour points with a gap between
// them; the tests read the JSON response, and which options reach the query
// and which keys reach the cache.
describe('/v1/tvs', () => {
  const SIX_HOURS = 6 * UnixTime.HOUR
  const T0 = UnixTime.toStartOf(UnixTime.now(), 'day') - 3 * UnixTime.DAY
  // One six-hour step between them has no record
  const T2 = T0 + 2 * SIX_HOURS

  let baseUrl: string
  let close: () => void
  let getSummed: ReturnType<typeof mockGetSummed>
  let getEthPrices: ReturnType<typeof mockGetEthPrices>
  let getTokenValues: ReturnType<typeof mockGetTokenValues>
  let cache: ReturnType<typeof mockCache>

  beforeEach(async () => {
    getSummed = mockGetSummed([record(T0, 100), record(T2, 300)])
    getEthPrices = mockGetEthPrices([price(T0, 2000)])
    getTokenValues = mockGetTokenValues()
    cache = mockCache()
    const db = mockObject<Database>({
      tvsTokenValue: mockObject<Database['tvsTokenValue']>({
        getSummedByTimestampByProjects: getSummed,
        getByTokenIdInTimeRange: getTokenValues,
      }),
      tvsPrice: mockObject<Database['tvsPrice']>({
        getPricesInRangeByPriceId: getEthPrices,
      }),
    })
    const app = express()
    const openapi = new OpenApi(app, {} as never)
    addTvsRoutes(openapi, fakeProjectService(), db, cache)
    const server = app.listen(0)
    await new Promise((resolve) => server.once('listening', resolve))
    baseUrl = `http://localhost:${(server.address() as AddressInfo).port}`
    close = () => server.close()
  })

  afterEach(() => close())

  it('leaves out a timestamp without data, not reporting it as zero', async () => {
    const res = await get('/v1/tvs/alpha')

    expect(res.status).toEqual(200)
    expect(res.body.map((p) => p.timestamp)).toEqual([T0, T2])
  })

  it('adds the ETH price of each point, null when it is unknown', async () => {
    const res = await get('/v1/tvs/alpha')

    expect(getEthPrices).toHaveBeenCalledWith(
      'ethereum',
      expect.anything(),
      expect.anything(),
    )
    expect(res.body[0]).toEqual(
      expect.subset({ totalTvs: 100, ethPrice: 2000 }),
    )
    expect(res.body[1]).toEqual(
      expect.subset({ totalTvs: 300, ethPrice: null }),
    )
  })

  it('only requests chart points for bounded ranges coarser than hourly', async () => {
    await get('/v1/tvs?range=30d')
    await get('/v1/tvs?range=7d')
    await get('/v1/tvs?range=max')

    const [monthly, weekly, full] = getSummed.calls.map(
      (call) => call.args[3].timestamps,
    )
    const from = getSummed.calls[0]?.args[1]
    assert(from !== null && from !== undefined)
    expect(monthly?.slice(0, 2)).toEqual([from, from + SIX_HOURS])
    expect(weekly).toEqual(undefined)
    expect(full).toEqual(undefined)
  })

  for (const [path, keyPrefix] of [
    ['/v1/tvs', ['tvs', 'sum', 'layer2s', '30d']],
    ['/v1/tvs/alpha', ['tvs', 'alpha', '30d']],
  ] as const) {
    it(`counts tokens like the website by default: ${path}`, async () => {
      await get(path)

      expect(getSummed).toHaveBeenOnlyCalledWith(
        expect.anything(),
        expect.anything(),
        expect.anything(),
        expect.subset({
          excludeAssociatedTokens: false,
          excludeRwaRestrictedTokens: true,
        }),
      )
    })

    it(`passes each filter to the query and the cache key: ${path}`, async () => {
      await get(`${path}?excludeAssociatedTokens=true`)
      await get(`${path}?excludeRwaRestrictedTokens=false`)

      expect(getSummed).toHaveBeenNthCalledWith(
        1,
        expect.anything(),
        expect.anything(),
        expect.anything(),
        expect.subset({
          excludeAssociatedTokens: true,
          excludeRwaRestrictedTokens: true,
        }),
      )
      expect(getSummed).toHaveBeenNthCalledWith(
        2,
        expect.anything(),
        expect.anything(),
        expect.anything(),
        expect.subset({
          excludeAssociatedTokens: false,
          excludeRwaRestrictedTokens: false,
        }),
      )
      expect(cache.get.calls.map((call) => call.args[0].key)).toEqual([
        [
          ...keyPrefix,
          'excludeAssociatedTokens=true',
          'excludeRwaRestrictedTokens=true',
        ],
        [
          ...keyPrefix,
          'excludeAssociatedTokens=false',
          'excludeRwaRestrictedTokens=false',
        ],
      ])
    })

    it(`answers 400 for a filter that is not true or false: ${path}`, async () => {
      const res = await get<{ path: string }>(
        `${path}?excludeRwaRestrictedTokens=yes`,
      )

      expect(res.status).toEqual(400)
      expect(res.body).toEqual(
        expect.subset({ path: '.query.excludeRwaRestrictedTokens' }),
      )
      expect(getSummed).not.toHaveBeenCalled()
    })
  }

  it('sums scaling projects only, leaving out DeFi and privacy ones', async () => {
    await get('/v1/tvs')

    expect(getSummed).toHaveBeenOnlyCalledWith(
      [ProjectId('alpha')],
      expect.anything(),
      expect.anything(),
      expect.anything(),
    )
  })

  it('takes the category it sums by default, and refuses one it does not sum', async () => {
    const named = await get('/v1/tvs?category=layer2s')
    const other = await get<{ path: string }>('/v1/tvs?category=defi')

    expect(named.status).toEqual(200)
    expect(other.status).toEqual(400)
    expect(other.body).toEqual(expect.subset({ path: '.query.category' }))
    expect(getSummed).toHaveBeenCalledTimes(1)
  })

  it('reads the old category name scaling as layer2s, from the same cache entry', async () => {
    const named = await get('/v1/tvs?category=layer2s')
    const old = await get('/v1/tvs?category=scaling')
    const omitted = await get('/v1/tvs')

    expect(old.status).toEqual(200)
    expect(old.body).toEqual(named.body)
    expect(omitted.body).toEqual(named.body)
    const [namedKey, oldKey, omittedKey] = cache.get.calls.map(
      (call) => call.args[0].key,
    )
    expect(oldKey).toEqual(namedKey)
    expect(omittedKey).toEqual(namedKey)
  })

  it('answers 400 for a query parameter the endpoint does not take', async () => {
    const res = await get<{ path: string }>(
      '/v1/tvs?exludeAssociatedTokens=true',
    )

    expect(res.status).toEqual(400)
    expect(res.body).toEqual(
      expect.subset({ path: '.query.exludeAssociatedTokens' }),
    )
    expect(getSummed).not.toHaveBeenCalled()
  })

  // Why: the API is open, so a caller can send any string as a token id. Each
  // one must not cost a database query and a cache entry of its own.
  describe('/v1/tvs/token/:tokenId', () => {
    it('answers 404 for an id no project has, without a query or a cache entry', async () => {
      const res = await get<{ message: string }>('/v1/tvs/token/made-up')

      expect(res.status).toEqual(404)
      expect(res.body).toEqual({ message: 'No token has the id "made-up"' })
      expect(getTokenValues).not.toHaveBeenCalled()
      expect(cache.get).toHaveBeenOnlyCalledWith(
        expect.subset({ key: ['tvs', 'token-ids'] }),
        expect.anything(),
      )
    })

    it('reads the values of a token from a project config', async () => {
      const res = await get('/v1/tvs/token/alpha-ETH')

      expect(res.status).toEqual(200)
      expect(getTokenValues).toHaveBeenCalledWith(
        'alpha-ETH',
        expect.anything(),
        expect.anything(),
      )
    })
  })

  async function get<T = TvsResultItem[]>(path: string) {
    const res = await fetch(`${baseUrl}${path}`)
    return { status: res.status, body: (await res.json()) as T }
  }
})

function record(
  timestamp: UnixTime,
  value: number,
): SummedByTimestampTokenValueRecord {
  return {
    timestamp,
    value,
    canonical: value,
    customCanonical: 0,
    external: 0,
    native: 0,
    ether: value,
    stablecoin: 0,
    btc: 0,
    rwaRestricted: 0,
    rwaPublic: 0,
    other: 0,
  }
}

function price(timestamp: UnixTime, priceUsd: number): TvsPriceRecord {
  return { timestamp, priceUsd, configurationId: 'eth', priceId: 'ethereum' }
}

function mockGetSummed(records: SummedByTimestampTokenValueRecord[]) {
  return mockFn<
    Database['tvsTokenValue']['getSummedByTimestampByProjects']
  >().resolvesTo(records)
}

function mockGetEthPrices(prices: TvsPriceRecord[]) {
  return mockFn<Database['tvsPrice']['getPricesInRangeByPriceId']>().resolvesTo(
    prices,
  )
}

function mockGetTokenValues() {
  return mockFn<
    Database['tvsTokenValue']['getByTokenIdInTimeRange']
  >().resolvesTo([])
}

// "alpha" is a scaling project. "staking" has a TVS config and no scalingInfo,
// like a liquid staking protocol. Mirrors ProjectDatabase: every `where` key
// must be present.
function fakeProjectService() {
  const alpha = {
    id: ProjectId('alpha'),
    slug: 'alpha',
    tvsConfig: [{ id: 'alpha-ETH' }],
    scalingInfo: {},
  }
  const staking = {
    id: ProjectId('staking'),
    slug: 'staking',
    tvsConfig: [{ id: 'staking-ETH' }],
  }
  return mockObject<ProjectService>({
    getProject: (async () =>
      alpha as unknown as Project) as ProjectService['getProject'],
    getProjects: (async (query: { where?: string[] }) =>
      [alpha, staking].filter((p) =>
        (query.where ?? []).every((key) => key in p),
      )) as unknown as ProjectService['getProjects'],
  })
}

function mockCache() {
  return mockObject<InMemoryCache>({
    get: mockFn(
      async (_options: unknown, fallback: () => Promise<unknown>) =>
        await fallback(),
    ) as unknown as InMemoryCache['get'],
  })
}
