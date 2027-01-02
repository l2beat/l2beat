import type {
  AggregatedInteropTokenRecord,
  AggregatedInteropTransferRecord,
} from '@l2beat/database'
import { type InteropLane, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { buildTokensDataMap } from './buildTokensDataMap'
import { joinTokensToTransfers } from './getLatestAggregatedInteropTransferWithTokens'
import { scopeRecordsToToken, scopeTokenRows } from './scopeRecordsToToken'

const LANE: InteropLane = {
  id: 'protocol',
  bridgeType: 'lockAndMint',
  srcChain: 'ethereum',
  dstChain: 'base',
}
const LANES: InteropLane[] = [
  LANE,
  { ...LANE, id: 'other' },
  { ...LANE, bridgeType: 'nonMinting' },
  { ...LANE, srcChain: 'base', dstChain: 'ethereum' },
  { ...LANE, dstChain: 'arbitrum' },
]

describe(joinTokensToTransfers.name, () => {
  // Why: a token on the wrong lane shows up in another protocol's numbers.
  // How: lanes that differ in one part each, plus a lane without tokens and a
  // token without a lane.
  it('gives each lane its own tokens, in order', () => {
    const result = joinTokensToTransfers(
      [...LANES.map(transfer), transfer({ ...LANE, id: 'empty' })],
      [
        ...LANES.map((lane, i) => token(lane, `first${i}`)),
        ...LANES.map((lane, i) => token(lane, `second${i}`)),
        token({ ...LANE, id: 'orphan' }, 'orphan'),
      ],
    )

    expect(
      result.map((record) => record.tokens.map((t) => t.abstractTokenId)),
    ).toEqual([...LANES.map((_, i) => [`first${i}`, `second${i}`]), []])
  })

  // Why: scanning every token for every lane blocked the server on each page.
  // How: count reads of a token's lane, which must not grow with lane count.
  it('reads each token once, however many lanes there are', () => {
    let reads = 0
    const counted = Object.defineProperty(token(LANE, 'usdc'), 'id', {
      get: () => {
        reads++
        return LANE.id
      },
    })
    const lanes = Array.from({ length: 100 }, (_, i) =>
      transfer({ ...LANE, id: `protocol${i}` }),
    )

    joinTokensToTransfers(lanes, [counted])

    expect(reads).toEqual(1)
  })
})

describe(scopeTokenRows.name, () => {
  // Why: the token page reads only its token's rows, and must show what the
  // full snapshot gives. How: build both ways and compare, with the token on
  // both sides of a lane, next to other tokens, and on a lane without transfers.
  it('matches scoping the full snapshot', () => {
    const tokens = [
      ...LANES.map((lane) => token(lane, 'usdc')),
      ...LANES.map((lane) => token(lane, 'eth')),
      { ...token({ ...LANE, id: 'idle' }, 'usdc'), transferCount: 0 },
    ]
    const transfers = [...LANES, { ...LANE, id: 'idle' }].map(transfer)

    const fromSnapshot = scopeRecordsToToken(
      joinTokensToTransfers(transfers, tokens),
      'usdc',
    )
    const fromRows = scopeTokenRows(
      tokens.filter((t) => t.abstractTokenId === 'usdc'),
      'usdc',
    )

    expect(fromRows).toHaveLength(LANES.length)
    expect(fromRows.map(withoutTokens)).toEqual(fromSnapshot.map(withoutTokens))
    expect(buildTokensDataMap(fromRows)).toEqual(
      buildTokensDataMap(fromSnapshot),
    )
  })

  function withoutTokens<T extends { tokens: unknown }>({
    tokens: _,
    ...rest
  }: T) {
    return rest
  }
})

function transfer(lane: InteropLane): AggregatedInteropTransferRecord {
  return {
    ...lane,
    timestamp: UnixTime(1000),
    transferTypeStats: undefined,
    transferCount: 9,
    transfersWithDurationCount: 9,
    identifiedCount: 9,
    totalDurationSum: 90,
    srcValueUsd: 900,
    dstValueUsd: 900,
    minTransferValueUsd: 1,
    maxTransferValueUsd: 500,
    avgValueInFlight: 5,
    mintedValueUsd: undefined,
    burnedValueUsd: undefined,
    countUnder100: 0,
    count100To1K: 0,
    count1KTo10K: 0,
    count10KTo100K: 0,
    countOver100K: 0,
  }
}

function token(
  lane: InteropLane,
  abstractTokenId: string,
): AggregatedInteropTokenRecord {
  return {
    ...lane,
    timestamp: UnixTime(1000),
    abstractTokenId,
    transferTypeStats: undefined,
    transferCount: 3,
    transfersWithDurationCount: 2,
    totalDurationSum: 30,
    volume: 300,
    minTransferValueUsd: 10,
    maxTransferValueUsd: 200,
    mintedValueUsd: undefined,
    burnedValueUsd: undefined,
  }
}
