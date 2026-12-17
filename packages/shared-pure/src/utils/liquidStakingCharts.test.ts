import { expect } from 'earl'
import { UnixTime } from '../types/UnixTime.js'
import {
  computeLiquidStakingCostOfExitChart,
  computeLiquidStakingYieldChart,
  type EthereumStakingDayLike,
  getLastChartDay,
  getLiquidStakingChartDays,
  getLiquidStakingQueueWaits,
  LIQUID_STAKING_FIRST_DAY,
  type LiquidStakingBadRatePeriods,
  type LiquidStakingSnapshotLike,
} from './liquidStakingCharts.js'

const DAY = UnixTime.DAY
const HOUR = UnixTime.HOUR
const ETH = 10n ** 18n
const START = UnixTime.fromDate(new Date('2025-01-01T00:00:00Z'))
const DAY_31 = START + 31 * DAY

describe(computeLiquidStakingYieldChart.name, () => {
  it('annualises the 30-day rate change without compounding', () => {
    const charts = compute(
      ['lido'],
      [snapshot('lido', START + DAY, 1.0), snapshot('lido', DAY_31, 1.003)],
    )
    expect(present(charts.yield[0]?.projects.lido)).toBeCloseTo(
      0.003 * (365 / 30),
      1e-6,
    )
  })

  it('derives the network yield from balances, flows and execution rewards', () => {
    // After Electra: each day the balance grows by 10 ETH while 100 ETH
    // leaves and 50 ETH is deposited, so consensus rewards are 60 ETH;
    // proposers add 5 ETH.
    const network = Array.from({ length: 32 }, (_, i) =>
      day(START + i * DAY, 1_000_000n + 10n * BigInt(i), 0n),
    )
    const charts = compute([], [], {
      network,
      ethPrices: new Map([[DAY_31, 3_000]]),
    })
    const point = charts.yield[0]
    expect(present(point?.ethStaked)).toBeCloseTo(999_310, 1e-6)
    expect(present(point?.ethStakedUsd)).toBeCloseTo(999_310 * 3_000, 1e-3)
    // 65 ETH a day over the average active stake of days 1 to 30, 999,155 ETH.
    expect(present(point?.network)).toBeCloseTo(
      ((65 * 30) / 999_155) * (365 / 30),
      1e-12,
    )
  })

  it('keeps balances moved into the pending queue at Electra out of the rewards', () => {
    // From day 10, 1,000 ETH of balances waits in the new queue instead.
    const network = Array.from({ length: 32 }, (_, i) =>
      i < 10
        ? day(START + i * DAY, 1_000_000n + 10n * BigInt(i), null)
        : day(START + i * DAY, 999_000n + 10n * BigInt(i), 1_000n),
    )
    // The 1,000 ETH left the active stake on 21 of the window's 30 days.
    expect(present(compute([], [], { network }).yield[0]?.network)).toBeCloseTo(
      ((65 * 30) / (999_155 - (1_000 * 21) / 30)) * (365 / 30),
      1e-12,
    )
  })

  it('leaves the USD value of the stake empty on days without an ETH price', () => {
    const network = Array.from({ length: 32 }, (_, i) =>
      day(START + i * DAY, 1_000_000n, 0n),
    )
    const point = compute([], [], { network }).yield[0]
    expect(point?.ethStaked).not.toEqual(null)
    expect(point?.ethStakedUsd).toEqual(null)
  })

  it('has no yield to a rate in a bad rate period', () => {
    const snapshots = [
      snapshot('sweth', START + DAY, 1.0),
      snapshot('sweth', DAY_31, 1.06),
    ]
    expect(compute(['sweth'], snapshots).yield[0]?.projects.sweth).not.toEqual(
      null,
    )

    const badRatePeriods = new Map([
      ['sweth', [{ from: DAY_31 - HOUR, to: DAY_31 + HOUR }]],
    ])
    const charts = compute(['sweth'], snapshots, { badRatePeriods })
    expect(charts.yield[0]?.projects.sweth).toEqual(null)
  })

  it('has no yield from a rate in a bad rate period', () => {
    const snapshots = [
      snapshot('sweth', START + DAY, 1.06),
      snapshot('sweth', DAY_31, 1.0),
    ]
    expect(compute(['sweth'], snapshots).yield[0]?.projects.sweth).not.toEqual(
      null,
    )

    const badRatePeriods = new Map([
      ['sweth', [{ from: START + DAY, to: START + DAY + HOUR }]],
    ])
    const charts = compute(['sweth'], snapshots, { badRatePeriods })
    expect(charts.yield[0]?.projects.sweth).toEqual(null)
  })

  it('keeps the yields of windows with neither end in a bad rate period', () => {
    // A rate inflated by 6% from day 40, and set back on day 50.
    const rateOn = (i: number) =>
      (1 + 0.0001 * i) * (i >= 40 && i < 50 ? 1.06 : 1)
    const snapshots = Array.from({ length: 91 }, (_, i) =>
      snapshot('sweth', START + i * DAY, rateOn(i)),
    )
    const days = Array.from({ length: 60 }, (_, i) =>
      UnixTime(START + (31 + i) * DAY),
    )
    const yields = (badRatePeriods: LiquidStakingBadRatePeriods) =>
      computeLiquidStakingYieldChart({
        days,
        projectIds: ['sweth', 'lido'],
        snapshots: [
          ...snapshots,
          ...snapshots.map((s) => ({ ...s, projectId: 'lido' })),
        ],
        badRatePeriods,
        network: [],
        ethPrices: new Map(),
      })

    const before = yields(new Map())
    const after = yields(
      new Map([['sweth', [{ from: START + 40 * DAY, to: START + 50 * DAY }]]]),
    )

    // Only windows that end (days 40 to 49) or start (days 70 to 79) in the
    // period lose their yield.
    const inPeriod = (i: number) => i >= 40 && i < 50
    days.forEach((day, i) => {
      const dayIndex = (day - START) / DAY
      const lost = inPeriod(dayIndex) || inPeriod(dayIndex - 30)
      expect(after[i]?.projects.sweth).toEqual(
        lost ? null : before[i]?.projects.sweth,
      )
      expect(before[i]?.projects.sweth).not.toEqual(null)
      // Other projects keep theirs.
      expect(after[i]?.projects.lido).toEqual(before[i]?.projects.lido)
    })
    // A window with the whole period inside it comes out as usual.
    expect(present(after[60 - 31]?.projects.sweth)).toBeCloseTo(
      (rateOn(60) / rateOn(30) - 1) * (365 / 30),
      1e-12,
    )
  })
})

describe(computeLiquidStakingCostOfExitChart.name, () => {
  it('takes the queue wait of the day’s requests, weighted by count', () => {
    // 2 requests in the hour to 01:00, 1 in the hour to 02:00; all three
    // finalized at 05:00, so they waited 4 and 3 hours.
    const charts = compute(
      ['etherfi'],
      [
        snapshot('etherfi', START + DAY, 1),
        snapshot('etherfi', DAY_31, 1, {
          lastRequestId: 10,
          lastFinalizedRequestId: 10,
        }),
        snapshot('etherfi', DAY_31 + HOUR, 1, {
          lastRequestId: 12,
          lastFinalizedRequestId: 10,
        }),
        snapshot('etherfi', DAY_31 + 2 * HOUR, 1, {
          lastRequestId: 13,
          lastFinalizedRequestId: 10,
        }),
        snapshot('etherfi', DAY_31 + 5 * HOUR, 1, {
          lastRequestId: 13,
          lastFinalizedRequestId: 13,
        }),
      ],
    )
    // A flat rate leaves no market route, so this is the queue.
    expect(present(charts.costOfExit[0]?.projects.etherfi)).toBeCloseTo(
      (2 * 4 + 1 * 3) / 3 / 24,
      1e-6,
    )
  })

  it('weights requests from one hour by their separate finalizations', () => {
    const snapshots = [
      snapshot('etherfi', DAY_31, 1, {
        lastRequestId: 10,
        lastFinalizedRequestId: 10,
      }),
      snapshot('etherfi', DAY_31 + HOUR, 1, {
        lastRequestId: 12,
        lastFinalizedRequestId: 10,
      }),
      snapshot('etherfi', DAY_31 + 2 * HOUR, 1, {
        lastRequestId: 12,
        lastFinalizedRequestId: 11,
      }),
      snapshot('etherfi', DAY_31 + DAY + HOUR, 1, {
        lastRequestId: 12,
        lastFinalizedRequestId: 12,
      }),
    ]
    // The two requests waited 1 and 24 hours.
    const completed = compute(['etherfi'], snapshots)
    expect(present(completed.costOfExit[0]?.projects.etherfi)).toBeCloseTo(
      (1 + 24) / 2 / 24,
      1e-6,
    )

    // While the second is still queued, it waits at the pace of the
    // finalizations so far: half a request an hour, with one request ahead
    // of it, so two more hours after the hour it has waited.
    const partial = compute(['etherfi'], snapshots.slice(0, -1))
    expect(present(partial.costOfExit[0]?.projects.etherfi)).toBeCloseTo(
      (1 + 3) / 2 / 24,
      1e-12,
    )
    expect(partial.costOfExit[0]?.estimated).toEqual(['etherfi'])
    expect(completed.costOfExit[0]?.estimated).toEqual([])
  })

  it('times a replaced queue apart, so its unpaid requests do not hold up the new one', () => {
    // The replaced queue holds two unpaid requests, and gets a third the
    // same day, which it never pays either.
    const retired = {
      retiredLastRequestId: 11,
      retiredLastFinalizedRequestId: 8,
    }
    const charts = compute(
      ['stakewise'],
      [
        snapshot('stakewise', DAY_31, 1, {
          retiredLastRequestId: 10,
          retiredLastFinalizedRequestId: 8,
          lastRequestId: 0,
          lastFinalizedRequestId: 0,
        }),
        snapshot('stakewise', DAY_31 + HOUR, 1, {
          ...retired,
          lastRequestId: 2,
          lastFinalizedRequestId: 0,
        }),
        snapshot('stakewise', DAY_31 + 3 * HOUR, 1, {
          ...retired,
          lastRequestId: 2,
          lastFinalizedRequestId: 2,
        }),
      ],
    )
    expect(present(charts.costOfExit[0]?.projects.stakewise)).toBeCloseTo(
      2 / 24,
      1e-12,
    )
    expect(charts.costOfExit[0]?.estimated).toEqual([])
  })

  it('takes the market when it is cheaper than the queue', () => {
    const charts = compute(
      ['wbeth'],
      [
        snapshot('wbeth', START + DAY, 1.0),
        // The sale fetches 0.1% under what it's worth at the rate.
        snapshot('wbeth', DAY_31, 1.01, {
          lockTime: 40 * DAY,
          marketExitEth: (100_899n * ETH) / 1000n,
          marketExitValueEth: 101n * ETH,
        }),
      ],
    )
    const annualYield = 0.01 * (365 / 30)
    expect(present(charts.costOfExit[0]?.projects.wbeth)).toBeCloseTo(
      (0.001 * 365) / annualYield,
      1e-9,
    )
  })

  it('leaves the market unpriced, not free, while the yield reads a bad rate', () => {
    const snapshots = [
      snapshot('rsweth', START + DAY, 1.0),
      // The sale fetches 1% under the rate.
      snapshot('rsweth', DAY_31, 1.06, {
        marketExitEth: (10_494n * ETH) / 10_000n,
        marketExitValueEth: (106n * ETH) / 100n,
      }),
    ]
    expect(
      present(compute(['rsweth'], snapshots).costOfExit[0]?.projects.rsweth),
    ).toBeCloseTo((0.01 * 365) / (0.06 * (365 / 30)), 1e-9)

    const badRatePeriods = new Map([
      ['rsweth', [{ from: DAY_31, to: DAY_31 + HOUR }]],
    ])
    const charts = compute(['rsweth'], snapshots, { badRatePeriods })
    expect(charts.costOfExit[0]?.projects.rsweth).toEqual(null)
  })

  it('takes the market only when a pool could fill the sale for most of the day', () => {
    const quoted = {
      lockTime: 40 * DAY,
      marketExitEth: (100_899n * ETH) / 1000n,
      marketExitValueEth: 101n * ETH,
    }
    const unfilled = { lockTime: 40 * DAY }
    const charts = compute(
      ['wbeth'],
      [
        snapshot('wbeth', START + DAY, 1.0),
        // One hour of three could sell; the other two found no pool deep enough.
        snapshot('wbeth', DAY_31, 1.01, quoted),
        snapshot('wbeth', DAY_31 + HOUR, 1.01, unfilled),
        snapshot('wbeth', DAY_31 + 2 * HOUR, 1.01, unfilled),
      ],
    )
    // So the exit is the unwrap, which waits out the lock.
    expect(present(charts.costOfExit[0]?.projects.wbeth)).toEqual(40)
  })

  it('takes the market while a queue that pays nothing leaves the wait unknown', () => {
    const quoted = {
      marketExitEth: (100_899n * ETH) / 1000n,
      marketExitValueEth: 101n * ETH,
    }
    const charts = compute(
      ['stakewise'],
      [
        snapshot('stakewise', START + DAY, 1.0),
        snapshot('stakewise', DAY_31, 1.01, {
          ...quoted,
          lastRequestId: 5,
          lastFinalizedRequestId: 5,
        }),
        // Requested an hour ago, in a queue that has paid nothing lately.
        snapshot('stakewise', DAY_31 + HOUR, 1.01, {
          ...quoted,
          lastRequestId: 6,
          lastFinalizedRequestId: 5,
        }),
      ],
    )
    // The hour waited so far would undercut the sale's 3 days, so the sale
    // is shown, as a value the queue could still come in under.
    expect(present(charts.costOfExit[0]?.projects.stakewise)).toBeCloseTo(
      (0.001 * 365) / (0.01 * (365 / 30)),
      1e-9,
    )
    expect(charts.costOfExit[0]?.estimated).toEqual(['stakewise'])
  })

  it('times an unpaced wBETH unwrap at the lock, and leaves it unknown past the lock', () => {
    const lockTime = 10 * DAY
    // Requested in a queue that has allocated nothing lately.
    const requested = [
      snapshot('wbeth', DAY_31, 1, {
        lockTime,
        lastRequestId: 5,
        lastFinalizedRequestId: 5,
      }),
      snapshot('wbeth', DAY_31 + HOUR, 1, {
        lockTime,
        lastRequestId: 6,
        lastFinalizedRequestId: 5,
      }),
    ]
    const locked = compute(['wbeth'], requested)
    expect(locked.costOfExit[0]?.projects.wbeth).toEqual(10)
    expect(locked.costOfExit[0]?.estimated).toEqual(['wbeth'])

    const overdue = compute(
      ['wbeth'],
      [
        ...requested,
        snapshot('wbeth', DAY_31 + 11 * DAY, 1, {
          lockTime,
          lastRequestId: 6,
          lastFinalizedRequestId: 5,
        }),
      ],
    )
    // Not the lock alone, which is for days without requests.
    expect(overdue.costOfExit[0]?.projects.wbeth).toEqual(null)
  })

  it('has no market route for a sale that paid nothing', () => {
    const charts = compute(
      ['cbeth'],
      [
        snapshot('cbeth', START + DAY, 1.0),
        snapshot('cbeth', DAY_31, 1.01, {
          marketExitEth: 0n,
          marketExitValueEth: 101n * ETH,
        }),
      ],
    )
    expect(charts.costOfExit[0]?.projects.cbeth).toEqual(null)
  })

  it('leaves the market value unmarked once the queue has waited longer than it costs', () => {
    const quoted = {
      marketExitEth: (100_899n * ETH) / 1000n,
      marketExitValueEth: 101n * ETH,
    }
    const waiting = { ...quoted, lastRequestId: 6, lastFinalizedRequestId: 5 }
    const charts = compute(
      ['stakewise'],
      [
        snapshot('stakewise', START + DAY, 1.0),
        snapshot('stakewise', DAY_31, 1.01, {
          ...quoted,
          lastRequestId: 5,
          lastFinalizedRequestId: 5,
        }),
        snapshot('stakewise', DAY_31 + HOUR, 1.01, waiting),
        // Unpaid for 5 days, longer than the 3 days the sale costs.
        snapshot('stakewise', DAY_31 + 5 * DAY, 1.01, waiting),
      ],
    )
    expect(charts.costOfExit[0]?.estimated).toEqual([])
  })

  it('exits Rocket Pool at once only while its buffer holds the reference exit', () => {
    const at = (instantExitEth: bigint) =>
      compute(
        ['rocketpool'],
        [
          snapshot('rocketpool', START + DAY, 1),
          snapshot('rocketpool', DAY_31, 1, {
            instantExitEth,
            instantExitFeeBps: 0,
          }),
        ],
      ).costOfExit[0]?.projects.rocketpool

    expect(at(ETH)).toEqual(0)
    // Dust in the buffer pays out nothing worth counting.
    expect(at(ETH / 1000n)).toEqual(null)
  })

  it('counts an instant redemption’s fee in days of yield', () => {
    const charts = compute(
      ['etherfi'],
      [
        snapshot('etherfi', START + DAY, 1.0),
        snapshot('etherfi', DAY_31, 1.003, {
          instantExitEth: 500n * ETH,
          instantExitFeeBps: 30,
        }),
      ],
    )
    const annualYield = 0.003 * (365 / 30)
    expect(present(charts.costOfExit[0]?.projects.etherfi)).toBeCloseTo(
      (0.003 * 365) / annualYield,
      1e-9,
    )
  })

  it('makes wBETH unwraps wait at least the lock, even without requests', () => {
    const lockTime = 10 * DAY
    const quiet = compute(
      ['wbeth'],
      [snapshot('wbeth', DAY_31, 1, { lockTime })],
    )
    expect(quiet.costOfExit[0]?.projects.wbeth).toEqual(10)

    // A request allocated ETH after an hour still waits out its lock.
    const allocated = compute(
      ['wbeth'],
      [
        snapshot('wbeth', DAY_31, 1, {
          lockTime,
          lastRequestId: 5,
          lastFinalizedRequestId: 5,
        }),
        snapshot('wbeth', DAY_31 + HOUR, 1, {
          lockTime,
          lastRequestId: 6,
          lastFinalizedRequestId: 5,
        }),
        snapshot('wbeth', DAY_31 + 2 * HOUR, 1, {
          lockTime,
          lastRequestId: 6,
          lastFinalizedRequestId: 6,
        }),
      ],
    )
    expect(allocated.costOfExit[0]?.projects.wbeth).toEqual(10)
  })

  it('counts wBETH’s lock as it stands when the unwrap can be claimed', () => {
    const at = (days: number, lockDays: number) =>
      snapshot('wbeth', DAY_31 + days * DAY, 1, { lockTime: lockDays * DAY })

    // Cut from 60 days to 10 on day 5, so claimable once 10 days have passed.
    const cut = compute(['wbeth'], [at(0, 60), at(5, 10), at(10, 10)])
    expect(cut.costOfExit[0]?.projects.wbeth).toEqual(10)
    expect(cut.costOfExit[0]?.estimated).toEqual([])

    // Raised from 10 days to 40 on day 5, before the 10 days had passed.
    // Still locked at the last snapshot, so the 40 days are a projection.
    const raised = compute(['wbeth'], [at(0, 10), at(5, 40), at(10, 40)])
    expect(raised.costOfExit[0]?.projects.wbeth).toEqual(40)
    expect(raised.costOfExit[0]?.estimated).toEqual(['wbeth'])
  })
})

describe(getLiquidStakingQueueWaits.name, () => {
  it('estimates the requests still queued from the finalization pace', () => {
    expect(
      getLiquidStakingQueueWaits([
        { timestamp: 0, lastRequestId: 1, lastFinalizedRequestId: 1 },
        { timestamp: HOUR, lastRequestId: 3, lastFinalizedRequestId: 1 },
        { timestamp: 2 * HOUR, lastRequestId: 5, lastFinalizedRequestId: 3 },
      ]),
    ).toEqual([
      {
        timestamp: HOUR,
        requests: 2,
        hours: 1,
        estimated: false,
        unpaced: false,
      },
      // One request finalized an hour. Requests 4 and 5 are one and two
      // ahead of the finalized 3, so they wait 1.5 hours on average.
      {
        timestamp: 2 * HOUR,
        requests: 2,
        hours: 1.5,
        estimated: true,
        unpaced: false,
      },
    ])
  })

  it('paces a queue opened inside the window from its first snapshot', () => {
    expect(
      getLiquidStakingQueueWaits([
        { timestamp: 0, lastRequestId: null, lastFinalizedRequestId: null },
        { timestamp: HOUR, lastRequestId: 0, lastFinalizedRequestId: 0 },
        { timestamp: 2 * HOUR, lastRequestId: 3, lastFinalizedRequestId: 0 },
        { timestamp: 3 * HOUR, lastRequestId: 3, lastFinalizedRequestId: 1 },
      ]),
    ).toEqual([
      {
        timestamp: 2 * HOUR,
        requests: 1,
        hours: 1,
        estimated: false,
        unpaced: false,
      },
      // One request finalized in two hours. Requests 2 and 3 are 1.5 ahead
      // of it on average, so they wait three more hours.
      {
        timestamp: 2 * HOUR,
        requests: 2,
        hours: 4,
        estimated: true,
        unpaced: false,
      },
    ])
  })

  it('counts only the wait so far when nothing has finalized lately', () => {
    expect(
      getLiquidStakingQueueWaits([
        { timestamp: 0, lastRequestId: 1, lastFinalizedRequestId: 1 },
        { timestamp: HOUR, lastRequestId: 2, lastFinalizedRequestId: 1 },
        { timestamp: 3 * HOUR, lastRequestId: 2, lastFinalizedRequestId: 1 },
      ]),
    ).toEqual([
      {
        timestamp: HOUR,
        requests: 1,
        hours: 2,
        estimated: true,
        unpaced: true,
      },
    ])
  })
})

describe(getLastChartDay.name, () => {
  it('ends a yield chart with today, and a cost-of-exit chart with yesterday', () => {
    // 02:00 UTC: today has started, but two hours aren't a day.
    const now = DAY_31 + 2 * HOUR

    expect(getLastChartDay(now, 'started')).toEqual(UnixTime(DAY_31))
    expect(getLastChartDay(now, 'ended')).toEqual(UnixTime(DAY_31 - DAY))
    // At midnight, the day before has just ended.
    expect(getLastChartDay(DAY_31, 'ended')).toEqual(UnixTime(DAY_31 - DAY))
  })
})

describe(getLiquidStakingChartDays.name, () => {
  it('lists the days from the start of the range to the last one, with a yield window before', () => {
    const from = UnixTime(LIQUID_STAKING_FIRST_DAY + 10 * DAY)
    const end = from + 2 * DAY + 5 * UnixTime.HOUR

    const started = getLiquidStakingChartDays([from, end], 'started')
    const ended = getLiquidStakingChartDays([from, end], 'ended')

    expect(started.days).toEqual([from, from + DAY, from + 2 * DAY])
    expect(ended.days).toEqual([from, from + DAY])
    expect(started.lookback).toEqual(UnixTime(from - 30 * DAY))
  })

  it('starts no earlier than the first day with a full window behind it', () => {
    const { from } = getLiquidStakingChartDays(
      [null, LIQUID_STAKING_FIRST_DAY + DAY],
      'started',
    )

    expect(from).toEqual(LIQUID_STAKING_FIRST_DAY)
  })
})

function compute(
  projectIds: string[],
  snapshots: LiquidStakingSnapshotLike[],
  {
    network = [],
    ethPrices = new Map(),
    badRatePeriods = new Map(),
  }: {
    network?: EthereumStakingDayLike[]
    ethPrices?: Map<number, number>
    badRatePeriods?: LiquidStakingBadRatePeriods
  } = {},
) {
  const days = [UnixTime(DAY_31)]
  return {
    yield: computeLiquidStakingYieldChart({
      days,
      projectIds,
      snapshots,
      badRatePeriods,
      network,
      ethPrices,
    }),
    costOfExit: computeLiquidStakingCostOfExitChart({
      days,
      projectIds,
      snapshots,
      badRatePeriods,
    }),
  }
}

function snapshot(
  projectId: string,
  timestamp: number,
  rate: number,
  exit: Partial<LiquidStakingSnapshotLike> = {},
): LiquidStakingSnapshotLike {
  return {
    projectId,
    timestamp: UnixTime(timestamp),
    exchangeRate: BigInt(Math.round(rate * 1e9)) * 10n ** 9n,
    lastRequestId: null,
    lastFinalizedRequestId: null,
    retiredLastRequestId: null,
    retiredLastFinalizedRequestId: null,
    instantExitEth: null,
    instantExitFeeBps: null,
    lockTime: null,
    marketExitEth: null,
    marketExitValueEth: null,
    ...exit,
  }
}

function day(
  timestamp: number,
  balanceEth: bigint,
  pendingEth: bigint | null = null,
): EthereumStakingDayLike {
  return {
    timestamp: UnixTime(timestamp),
    totalBalance: balanceEth * ETH,
    // 1,000 ETH of it waits to enter or has exited, and earns nothing.
    activeBalance: (balanceEth - 1_000n) * ETH,
    pendingDeposits: pendingEth === null ? null : pendingEth * ETH,
    withdrawals: 100n * ETH,
    deposits: 50n * ETH,
    builderPayments: 3n * ETH,
    priorityFees: ETH + ETH / 2n,
    directTransfers: ETH / 2n,
  }
}

function present(value: number | null | undefined): number {
  if (value == null) throw new Error('Missing chart value')
  return value
}
