import type { LivePrivacyFlows } from '@l2beat/database'
import { expect } from 'earl'
import { getRecentFlows, getRecentFlowsFrom } from './getRecentFlows'

// On a full minute
const HEAD = 600_000
const TOKENS = { 'a-eth': { symbol: 'ETH' }, 'b-dai': { symbol: 'DAI' } }

describe(getRecentFlows.name, () => {
  it('names the token of each flow, for the given protocols only', () => {
    const result = getRecentFlows(
      snapshot([
        flow({ projectId: 'a', bucketId: 'a-eth', txHash: '0x1' }),
        flow({ projectId: 'b', bucketId: 'b-dai', txHash: '0x2' }),
        flow({ projectId: 'a', bucketId: 'unknown', txHash: '0x3' }),
      ]),
      ['a'],
      TOKENS,
    )

    expect(result?.map((f) => [f.protocolId, f.symbol, f.txHash])).toEqual([
      ['a', 'ETH', '0x1'],
    ])
  })

  it('keeps 3 of each direction, the newest', () => {
    const result = getRecentFlows(
      snapshot([
        ...Array.from({ length: 5 }, (_, i) => flow({ logIndex: i })),
        flow({ direction: 'deposit' }),
      ]),
      ['a'],
      TOKENS,
    )

    expect(result?.length).toEqual(4)
    expect(result?.[2]?.logIndex).toEqual(2)
    expect(result?.[3]?.direction).toEqual('deposit')
  })

  it('keeps all of the last 30 minutes, however many', () => {
    const result = getRecentFlows(
      snapshot([
        ...Array.from({ length: 60 }, () => flow({ timestamp: HEAD })),
        flow({ timestamp: HEAD - 30 * 60 }),
        flow({ timestamp: HEAD - 31 * 60 }),
      ]),
      ['a'],
      TOKENS,
    )

    expect(result?.length).toEqual(61)
  })

  it('is undefined for a snapshot without single flows', () => {
    expect(getRecentFlows(snapshot(undefined), ['a'], TOKENS)).toEqual(
      undefined,
    )
  })
})

describe(getRecentFlowsFrom.name, () => {
  it('is the start of the snapshot when it lists every flow', () => {
    const result = getRecentFlowsFrom(
      snapshot([flow({ timestamp: HEAD, valueUsd: 2000 })], {
        a: 2000,
      }),
      ['a', 'b'],
    )

    expect(result).toEqual(0)
  })

  it('is the minute after the oldest flow of a list that was cut', () => {
    const result = getRecentFlowsFrom(
      snapshot(
        [
          flow({ timestamp: HEAD, valueUsd: 2000 }),
          flow({ timestamp: HEAD - 5 * 60 + 12, valueUsd: 2000 }),
        ],
        { a: 9000 },
      ),
      ['a'],
    )

    expect(result).toEqual(HEAD - 4 * 60)
  })

  it('is no later than where the backend cut nothing', () => {
    const cut = snapshot([flow({ timestamp: HEAD, valueUsd: 2000 })], {
      a: 9000,
    })

    const result = getRecentFlowsFrom({ ...cut, recentFrom: HEAD - 7200 }, [
      'a',
    ])

    expect(result).toEqual(HEAD - 7200)
  })

  it('takes no notice of other protocols', () => {
    const result = getRecentFlowsFrom(
      snapshot([flow({ projectId: 'b', timestamp: HEAD })], { b: 9000 }),
      ['a'],
    )

    expect(result).toEqual(0)
  })
})

type Recent = NonNullable<LivePrivacyFlows['recent']>

function snapshot(
  recent: Recent | undefined,
  withdrawalsUsd: Record<string, number> = {},
): LivePrivacyFlows {
  return {
    from: 0,
    head: { number: 1, timestamp: HEAD },
    projectIds: ['a', 'b'],
    hours: Object.entries(withdrawalsUsd).map(([projectId, usd]) => ({
      projectId,
      priceId: 'eth',
      hour: 0,
      depositsUsd: 0,
      depositsCount: 0,
      withdrawalsUsd: usd,
      withdrawalsCount: 1,
    })),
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
