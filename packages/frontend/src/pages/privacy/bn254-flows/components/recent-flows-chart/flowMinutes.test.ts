import { expect } from 'earl'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { getFlowMinutes, getTotals } from './flowMinutes'

const MINUTE = 10_000
const at = (minute: number, second = 0) => (MINUTE + minute) * 60 + second

describe(getFlowMinutes.name, () => {
  it('sums each minute and direction', () => {
    const { columns } = getFlowMinutes({
      live: {
        flows: [
          flow({ timestamp: at(0, 30), valueUsd: 1 }),
          flow({ timestamp: at(0, 18), valueUsd: 2 }),
          flow({ timestamp: at(0, 18), valueUsd: 4, direction: 'deposit' }),
          flow({ timestamp: at(-1, 54), valueUsd: 8 }),
        ],
        from: at(-5),
        to: at(0, 30),
      },
      day: undefined,
      filter: 'all',
      minutes: 1,
    })

    expect(
      columns.map((c) => [c.place - MINUTE, c.direction, c.usd, c.count]),
    ).toEqual([
      [0, 'withdrawal', 3, 2],
      [0, 'deposit', 4, 1],
      [-1, 'withdrawal', 8, 1],
    ])
    expect(getTotals(columns)).toEqual({
      deposit: { usd: 4, count: 1 },
      withdrawal: { usd: 11, count: 3 },
    })
  })

  it('continues the live flows with those of the day, each minute from one of them', () => {
    const { columns } = getFlowMinutes({
      live: {
        // The table lists the oldest, from before the live minutes
        flows: [
          flow({ timestamp: at(0), valueUsd: 1 }),
          flow({ timestamp: at(-3), valueUsd: 2 }),
        ],
        from: at(-2),
        to: at(0),
      },
      day: {
        flows: [
          flow({ timestamp: at(-1), valueUsd: 4 }),
          flow({ timestamp: at(-3), valueUsd: 8 }),
        ],
        known: [{ from: at(-5), toExclusive: at(0) }],
      },
      filter: 'all',
      minutes: 1,
    })

    expect(columns.map((c) => [c.place - MINUTE, c.usd])).toEqual([
      [0, 1],
      [-3, 8],
    ])
  })

  it('ends with the live flows, where the day was read after them', () => {
    const { columns, isKnown } = getFlowMinutes({
      live: { flows: [], from: at(-2), to: at(0) },
      day: {
        flows: [flow({ timestamp: at(1) })],
        known: [{ from: at(-5), toExclusive: at(2) }],
      },
      filter: 'all',
      minutes: 1,
    })

    expect(columns).toEqual([])
    expect(isKnown(MINUTE + 1)).toEqual(false)
  })

  it('leaves out minutes that miss some flows, and says which', () => {
    const { columns, isKnown } = getFlowMinutes({
      live: {
        flows: [flow({ timestamp: at(-1, 40) })],
        from: at(-1, 30),
        to: at(0, 5),
      },
      day: {
        flows: [flow({ timestamp: at(-2) }), flow({ timestamp: at(-4) })],
        known: [{ from: at(-4), toExclusive: at(-3) }],
      },
      filter: 'all',
      minutes: 1,
    })

    expect(columns.map((c) => c.place - MINUTE)).toEqual([-4])
    expect([-5, -4, -3, -2, -1, 0, 1].map((m) => isKnown(MINUTE + m))).toEqual([
      false,
      true,
      false,
      false,
      false,
      true,
      false,
    ])
  })

  it('has whole columns only, where one is several minutes', () => {
    const { columns, isKnown } = getFlowMinutes({
      live: {
        flows: [
          flow({ timestamp: at(1), valueUsd: 1 }),
          flow({ timestamp: at(0), valueUsd: 2 }),
          flow({ timestamp: at(-1), valueUsd: 4 }),
        ],
        from: at(-1),
        to: at(1),
      },
      day: undefined,
      filter: 'all',
      minutes: 2,
    })

    const newest = MINUTE / 2
    expect(columns.map((c) => [c.place, c.usd])).toEqual([[newest, 3]])
    expect(isKnown(newest - 1)).toEqual(false)
  })
})

function flow(overrides: Partial<RecentBn254Flow>): RecentBn254Flow {
  return {
    protocolId: 'a',
    direction: 'withdrawal',
    timestamp: at(0),
    txHash: '0x',
    logIndex: 0,
    symbol: 'ETH',
    amount: 1,
    valueUsd: 1,
    ...overrides,
  }
}
