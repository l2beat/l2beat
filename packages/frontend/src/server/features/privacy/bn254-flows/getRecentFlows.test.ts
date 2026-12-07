import type { LivePrivacyFlows } from '@l2beat/database'
import { expect } from 'earl'
import { getRecentFlows } from './getRecentFlows'

const SYMBOLS = { 'a-eth': 'ETH', 'b-dai': 'DAI' }

describe(getRecentFlows.name, () => {
  it('names the token of each flow, for the given protocols only', () => {
    const result = getRecentFlows(
      snapshot([
        flow({ projectId: 'a', bucketId: 'a-eth', txHash: '0x1' }),
        flow({ projectId: 'b', bucketId: 'b-dai', txHash: '0x2' }),
        flow({ projectId: 'a', bucketId: 'unknown', txHash: '0x3' }),
      ]),
      ['a'],
      SYMBOLS,
    )

    expect(result?.map((f) => [f.protocolId, f.symbol, f.txHash])).toEqual([
      ['a', 'ETH', '0x1'],
    ])
  })

  it('keeps 50 of each direction, the newest', () => {
    const result = getRecentFlows(
      snapshot([
        ...Array.from({ length: 60 }, (_, i) => flow({ logIndex: i })),
        flow({ direction: 'deposit' }),
      ]),
      ['a'],
      SYMBOLS,
    )

    expect(result?.length).toEqual(51)
    expect(result?.[49]?.logIndex).toEqual(49)
    expect(result?.[50]?.direction).toEqual('deposit')
  })

  it('is undefined for a snapshot without single flows', () => {
    expect(getRecentFlows(snapshot(undefined), ['a'], SYMBOLS)).toEqual(
      undefined,
    )
  })
})

type Recent = NonNullable<LivePrivacyFlows['recent']>

function snapshot(recent: Recent | undefined): LivePrivacyFlows {
  return {
    from: 0,
    head: { number: 1, timestamp: 1 },
    projectIds: ['a', 'b'],
    hours: [],
    recent,
  }
}

function flow(overrides: Partial<Recent[number]>): Recent[number] {
  return {
    projectId: 'a',
    bucketId: 'a-eth',
    direction: 'withdrawal',
    timestamp: 1,
    txHash: '0x',
    logIndex: 0,
    amount: 1,
    valueUsd: 2000,
    ...overrides,
  }
}
