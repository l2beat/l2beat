import { expect } from 'earl'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { getFlowMinutes } from './flowMinutes'

// A block 30 seconds into a minute
const HEAD = 10_000 * 60 + 30

describe(getFlowMinutes.name, () => {
  it('sums each minute and direction', () => {
    const { columns } = getFlowMinutes(
      [
        flow({ timestamp: HEAD, valueUsd: 1 }),
        flow({ timestamp: HEAD - 12, valueUsd: 2 }),
        flow({ timestamp: HEAD - 12, valueUsd: 4, direction: 'deposit' }),
        flow({ timestamp: HEAD - 36, valueUsd: 8 }),
      ],
      { head: HEAD, listedFrom: 0, minutes: 5 },
    )

    expect(
      columns.map((c) => [c.minute - HEAD, c.direction, c.usd, c.count]),
    ).toEqual([
      [-30, 'withdrawal', 3, 2],
      [-30, 'deposit', 4, 1],
      [-90, 'withdrawal', 8, 1],
    ])
  })

  it('keeps the oldest column whole, and only its newer part in the totals', () => {
    const { columns, totals, minutes } = getFlowMinutes(
      [
        flow({ timestamp: HEAD - 5 * 60, valueUsd: 1 }),
        flow({ timestamp: HEAD - 5 * 60 - 12, valueUsd: 2 }),
        flow({ timestamp: HEAD - 6 * 60, valueUsd: 4 }),
      ],
      { head: HEAD, listedFrom: 0, minutes: 5 },
    )

    expect(columns.map((c) => c.usd)).toEqual([3])
    expect(totals.withdrawal).toEqual({ usd: 1, count: 1 })
    expect(totals.deposit).toEqual({ usd: 0, count: 0 })
    expect(minutes).toEqual(5)
  })

  it('goes no further back than the list is complete', () => {
    const { columns, totals, minutes } = getFlowMinutes(
      [
        flow({ timestamp: HEAD - 60, valueUsd: 1 }),
        flow({ timestamp: HEAD - 4 * 60, valueUsd: 2 }),
      ],
      { head: HEAD, listedFrom: HEAD - 30 - 2 * 60, minutes: 30 },
    )

    expect(columns.map((c) => c.usd)).toEqual([1])
    expect(totals.withdrawal.usd).toEqual(1)
    expect(minutes).toEqual(3)
  })
})

function flow(overrides: Partial<RecentBn254Flow>): RecentBn254Flow {
  return {
    protocolId: 'a',
    direction: 'withdrawal',
    timestamp: HEAD,
    txHash: '0x',
    logIndex: 0,
    symbol: 'ETH',
    amount: 1,
    valueUsd: 1,
    ...overrides,
  }
}
