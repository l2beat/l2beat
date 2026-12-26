import { INTEROP_CHAINS, type Project } from '@l2beat/config'
import { assert, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { env } from '~/env'
import type { AggregatedInteropTransferWithTokens } from '../types'
import { getProtocolEntries } from './getProtocolEntries'

const BRIDGE_TYPES = [
  'lockAndMint',
  'nonMinting',
  'burnAndMint',
  'unknown',
] as const

const PROJECT = {
  id: ProjectId('bridge'),
  slug: 'bridge',
  name: 'Bridge',
  interopConfig: {
    type: 'multichain',
    plugins: BRIDGE_TYPES.map((bridgeType) => ({ bridgeType, plugin: 'cctp' })),
  },
} as unknown as Project<'interopConfig'>

describe(getProtocolEntries.name, () => {
  const chains = INTEROP_CHAINS.map((chain) => chain.id)
  const originalInteropChains = env.INTEROP_CHAINS
  beforeEach(() => {
    env.INTEROP_CHAINS = chains
  })
  afterEach(() => {
    env.INTEROP_CHAINS = originalInteropChains
  })

  // Why: entries go to the browser with each page. N chains have N * (N - 1)
  // lanes, so listing them per bridge type or per token buries the data shown.
  // How: compare the answer for 6 chains (30 lanes) with the one for 12 chains
  // (132 lanes). Both fill the top lists, so only the digits of the sums may
  // differ.
  it('returns an answer that does not grow with the number of lanes', () => {
    const small = JSON.stringify(entryFor(allLanes(chains.slice(0, 6))))
    const large = JSON.stringify(entryFor(allLanes(chains.slice(0, 12))))

    expect(large.length - small.length).toBeLessThan(500)
  })

  // Why: the intent bridges page names each token's top route.
  // How: put the busiest lane last, so taking the first one seen would fail.
  it("keeps each top token's busiest flow", () => {
    const entry = entryFor([
      record('ethereum', 'arbitrum', 100),
      record('ethereum', 'base', 200),
      record('base', 'arbitrum', 300),
    ])

    expect(
      entry.tokens.items.map((token) =>
        token.flows.map((flow) => [flow.srcChain.id, flow.dstChain.id]),
      ),
    ).toEqual([[['base', 'arbitrum']]])
  })
})

function entryFor(records: AggregatedInteropTransferWithTokens[]) {
  const { entries } = getProtocolEntries(
    records,
    new Map([
      ['usdc', { symbol: 'USDC', issuer: 'circle', iconUrl: '/usdc.png' }],
    ]),
    [PROJECT],
    undefined,
    undefined,
  )
  const [entry] = entries
  assert(entry, 'The project has records, so it must have an entry')
  return entry
}

function allLanes(chains: string[]) {
  return chains.flatMap((srcChain) =>
    chains
      .filter((dstChain) => dstChain !== srcChain)
      .flatMap((dstChain) =>
        BRIDGE_TYPES.map((bridgeType) =>
          record(srcChain, dstChain, 100, bridgeType),
        ),
      ),
  )
}

function record(
  srcChain: string,
  dstChain: string,
  volume: number,
  bridgeType: (typeof BRIDGE_TYPES)[number] = 'nonMinting',
): AggregatedInteropTransferWithTokens {
  const common = {
    transferTypeStats: undefined,
    transferCount: 1,
    transfersWithDurationCount: 1,
    totalDurationSum: 10,
    minTransferValueUsd: undefined,
    maxTransferValueUsd: undefined,
    mintedValueUsd: undefined,
    burnedValueUsd: undefined,
  }
  return {
    ...common,
    timestamp: UnixTime(1700000000),
    id: PROJECT.id,
    bridgeType,
    srcChain,
    dstChain,
    identifiedCount: 1,
    srcValueUsd: volume,
    dstValueUsd: volume,
    avgValueInFlight: undefined,
    countUnder100: 0,
    count100To1K: 0,
    count1KTo10K: 0,
    count10KTo100K: 0,
    countOver100K: 0,
    tokens: [{ ...common, abstractTokenId: 'usdc', volume }],
  }
}
