import { ProjectService } from '@l2beat/config'
import type { Database } from '@l2beat/database'
import { type InMemoryCache, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { expect, mockFn, mockObject } from 'earl'
import express from 'express'
import type { AddressInfo } from 'net'
import { OpenApi } from '../../OpenApi'
import { addDefiRoutes } from './routes'
import { type DefiProjectData, DefiProjectSchema } from './types'

const ETH = 10n ** 18n
const DAY = UnixTime.DAY

// Why: a dashboard shows a protocol's risks and latest metrics from these
// routes, so they must be the website's values, in the published schema, for
// every liquid staking protocol we list, and a value we lack must read as
// unknown, not as zero.
// How: the real routes run in a real Express app on a random port, over the
// real project config. The database has data for Lido only: its TVL, its
// rate 30 days apart, and the stake. It has no exit data.
describe('/v1/defi', () => {
  const ps = new ProjectService()

  let baseUrl: string
  let close: () => void

  beforeEach(async () => {
    const db = mockObject<Database>({
      liquidStakingSnapshot: mockObject<Database['liquidStakingSnapshot']>({
        getProjectIdsWithSnapshotsSince: async (ids) =>
          ids.filter((id) => id === 'lido'),
        getDayStartsByProjectsInRange: async (ids, _, to) =>
          ids.includes('lido')
            ? [snapshot(to - 30 * DAY, 1_000n), snapshot(to, 1_003n)]
            : [],
        getByProjectsInRange: async () => [],
      }),
      ethereumStakingDaily: mockObject<Database['ethereumStakingDaily']>({
        getInRange: async (_, to) => [stakingDay(to, 32_000_000n)],
      }),
      tvsTokenValue: mockObject<Database['tvsTokenValue']>({
        getSummedByProjectForRanges: mockFn(async (ids, ranges) =>
          ids.includes('lido')
            ? [tvsRow('lido', ranges[0]?.[1] ?? 0, 30_000_000_000)]
            : [],
        ) as Database['tvsTokenValue']['getSummedByProjectForRanges'],
        getByProject: mockFn(async (project: string, from: UnixTime) =>
          project === 'lido'
            ? [{ timestamp: from, tokenId: 'lido-stETH', amount: 8_000_000 }]
            : [],
        ) as unknown as Database['tvsTokenValue']['getByProject'],
      }),
      defiTvl: mockObject<Database['defiTvl']>({
        getLatestByProjects: async () => [],
      }),
    })
    const app = express()
    const openapi = new OpenApi(app, {} as never)
    addDefiRoutes(openapi, ps, db, mockCache())
    const server = app.listen(0)
    await new Promise((resolve) => server.once('listening', resolve))
    baseUrl = `http://localhost:${(server.address() as AddressInfo).port}`
    close = () => server.close()
  })

  afterEach(() => close())

  it('lists every liquid staking protocol, with risks only once reviewed', async () => {
    const projects = await get<DefiProjectData[]>('/v1/defi/projects')
    const liquidStaking = await ps.getProjects({ select: ['liquidStaking'] })

    expect(v.array(DefiProjectSchema).safeParse(projects).success).toEqual(true)
    expect(projects.map((p) => p.id).sort()).toEqual(
      liquidStaking.map((p) => p.id.toString()).sort(),
    )
    for (const project of liquidStaking) {
      const listed = projects.find((p) => p.id === project.id)
      expect(listed?.risks?.map((r) => r.key) ?? null).toEqual(
        project.liquidStaking.risks
          ? ['minting', 'operators', 'backing', 'oracle', 'exit', 'upgrades']
          : null,
      )
    }
  })

  it("gives Lido the website's latest values, and null where it has none", async () => {
    const lido = await get<DefiProjectData>('/v1/defi/project/lido')
    const metrics = Object.fromEntries(lido.metrics.map((m) => [m.key, m]))

    expect(lido.category).toEqual('Liquid Staking')
    expect(metrics.tvl?.value).toEqual(30_000_000_000)
    expect(metrics.tvlEth?.value).toEqual(8_000_000)
    expect(metrics.stakedEthShare?.value).toEqual(0.25)
    expect(metrics.yield?.value ?? 0).toBeCloseTo(0.003 * (365 / 30), 1e-9)
    expect(metrics.costOfExit).toEqual({
      key: 'costOfExit',
      name: 'Cost of exit',
      unit: 'days',
      value: null,
      timestamp: null,
      isEstimated: false,
    })
  })

  it('lists every metric for a protocol without data, each as null', async () => {
    const projects = await get<DefiProjectData[]>('/v1/defi/projects')
    const others = projects.filter((p) => p.id !== 'lido')

    expect(others.length).toBeGreaterThan(0)
    for (const project of others) {
      expect(project.metrics.map((m) => [m.key, m.value])).toEqual([
        ['tvl', null],
        ['tvlEth', null],
        ['stakedEthShare', null],
        ['yield', null],
        ['costOfExit', null],
      ])
    }
  })

  it('returns the same protocol from /v1/defi/project/:projectId', async () => {
    const projects = await get<DefiProjectData[]>('/v1/defi/projects')
    const lido = await get<DefiProjectData>('/v1/defi/project/lido')

    expect(projects[0]).toEqual(lido)
  })

  it('answers 404 for a project that is not a listed DeFi protocol', async () => {
    const res = await fetch(`${baseUrl}/v1/defi/project/arbitrum`)

    expect(res.status).toEqual(404)
    expect(await res.json()).toEqual({
      message: 'No DeFi protocol we list has the id "arbitrum"',
    })
  })

  async function get<T>(path: string): Promise<T> {
    const res = await fetch(`${baseUrl}${path}`)
    expect(res.status).toEqual(200)
    return (await res.json()) as T
  }
})

/** Lido's rate, in thousandths of an ETH per wstETH. */
function snapshot(timestamp: number, milliEth: bigint) {
  return {
    configurationId: 'lido',
    projectId: 'lido',
    timestamp: UnixTime(timestamp),
    blockNumber: 0,
    exchangeRate: (milliEth * ETH) / 1_000n,
    lastRequestId: null,
    lastFinalizedRequestId: null,
    retiredLastRequestId: null,
    retiredLastFinalizedRequestId: null,
    instantExitEth: null,
    instantExitFeeBps: null,
    lockTime: null,
    marketExitEth: null,
    marketExitValueEth: null,
  }
}

function stakingDay(timestamp: number, activeEth: bigint) {
  return {
    timestamp: UnixTime(timestamp),
    slot: 0,
    totalBalance: activeEth * ETH,
    activeBalance: activeEth * ETH,
    pendingDeposits: null,
    withdrawals: 0n,
    deposits: 0n,
    builderPayments: 0n,
    priorityFees: 0n,
    directTransfers: 0n,
    blockCount: 0,
    builderBlockCount: 0,
  }
}

function tvsRow(project: string, timestamp: number, value: number) {
  return {
    project,
    timestamp: UnixTime(timestamp),
    value,
    canonical: 0,
    customCanonical: 0,
    external: 0,
    native: 0,
    ether: 0,
    stablecoin: 0,
    btc: 0,
    rwaRestricted: 0,
    rwaPublic: 0,
    other: 0,
    associated: 0,
  }
}

function mockCache() {
  return mockObject<InMemoryCache>({
    get: mockFn(
      async (_options: unknown, fallback: () => Promise<unknown>) =>
        await fallback(),
    ) as unknown as InMemoryCache['get'],
  })
}
