import { UnixTime } from '../types/UnixTime.js'
import { median } from './median.js'

/**
 * The liquid staking charts, computed from what the indexers store. It lives
 * here so the website and the public API show the same values.
 */

/** A liquid staking indexer snapshot, as the database stores it. */
export interface LiquidStakingSnapshotLike {
  projectId: string
  timestamp: UnixTime
  /** ETH per token, with 18 decimals. */
  exchangeRate: bigint
  lastRequestId: number | null
  lastFinalizedRequestId: number | null
  retiredLastRequestId: number | null
  retiredLastFinalizedRequestId: number | null
  instantExitEth: bigint | null
  instantExitFeeBps: number | null
  lockTime: number | null
  marketExitEth: bigint | null
  marketExitValueEth: bigint | null
}

/** A day of the whole network's stake, as the database stores it, in wei. */
export interface EthereumStakingDayLike {
  timestamp: UnixTime
  totalBalance: bigint
  activeBalance: bigint
  pendingDeposits: bigint | null
  withdrawals: bigint
  deposits: bigint
  builderPayments: bigint
  priorityFees: bigint
  directTransfers: bigint
}

export interface LiquidStakingChartPoint {
  timestamp: number
  /** By project id, null on days without data. */
  projects: Record<string, number | null>
}

export interface LiquidStakingCostOfExitPoint extends LiquidStakingChartPoint {
  /** Projects whose value counts requests still queued, at an estimated wait. */
  estimated: string[]
}

export interface LiquidStakingYieldPoint extends LiquidStakingChartPoint {
  /** Annualised return of all Ethereum validators, before protocol fees. */
  network: number | null
  /** ETH staked network-wide. */
  ethStaked: number | null
  /** The same, at that day's ETH price. */
  ethStakedUsd: number | null
}

/** Yields and the network line are measured over this many days. */
export const LIQUID_STAKING_YIELD_WINDOW_DAYS = 30

/**
 * The exit the cost is measured for. A protocol's instant exit counts only
 * when it can pay this out, and the market quotes sell 1 token.
 */
const LIQUID_STAKING_REFERENCE_EXIT_ETH = 1
/** Requests still queued are estimated at the finalization pace of this many days. */
const PACE_WINDOW_DAYS = 7

/**
 * The indexers start at 2024-01-01, so this is the first day with a full
 * window behind it.
 */
export const LIQUID_STAKING_FIRST_DAY = UnixTime(
  UnixTime.fromDate(new Date('2024-01-01T00:00:00Z')) +
    LIQUID_STAKING_YIELD_WINDOW_DAYS * UnixTime.DAY,
)

/**
 * A chart's days for a range, its last one, and how far back the first
 * day's values look: a yield window. A yield is as of a midnight, so the day
 * that has started has one; a cost of exit or a stake needs the day to end.
 */
export function getLiquidStakingChartDays(
  range: [number | null, number],
  lastDay: 'started' | 'ended',
): { days: UnixTime[]; from: UnixTime; to: UnixTime; lookback: UnixTime } {
  const to = getLastChartDay(range[1], lastDay)
  const from = UnixTime(
    Math.max(range[0] ?? LIQUID_STAKING_FIRST_DAY, LIQUID_STAKING_FIRST_DAY),
  )
  const lookback = UnixTime(
    from - LIQUID_STAKING_YIELD_WINDOW_DAYS * UnixTime.DAY,
  )
  const days: UnixTime[] = []
  for (let day = UnixTime.toEndOf(from, 'day'); day <= to; ) {
    days.push(day)
    day = UnixTime(day + UnixTime.DAY)
  }
  return { days, from, to, lookback }
}

/**
 * The last day a chart shows, for a range that ends at `end`. A yield is as
 * of a midnight, so the day that has started has one. A cost of exit is a
 * whole day's average or median, and a day's stake is indexed once the day
 * ends, so only a day that has ended has those.
 */
export function getLastChartDay(
  end: number,
  lastDay: 'started' | 'ended',
): UnixTime {
  const started = UnixTime.toStartOf(UnixTime(end), 'day')
  return lastDay === 'started' ? started : UnixTime(started - UnixTime.DAY)
}

/** A chart's days, and the window its inputs are read in. */
export interface LiquidStakingChartReads {
  days: UnixTime[]
  /** The first day. */
  from: UnixTime
  /** The last day. */
  to: UnixTime
  readFrom: UnixTime
  readTo: UnixTime
}

/**
 * The yield chart for a range: the snapshots that start a day and the
 * network's stake, from a yield window before the first day to the last.
 */
export function getLiquidStakingYieldChartReads(
  range: [number | null, number],
): LiquidStakingChartReads {
  const { days, from, to, lookback } = getLiquidStakingChartDays(
    range,
    'started',
  )
  return { days, from, to, readFrom: lookback, readTo: to }
}

/**
 * The cost of exit chart for a range: every snapshot from a yield window
 * before the first day up to now, so requests made by the chart's end find
 * when they were finalized, even when that came after the end, and the
 * estimate for requests still queued starts from the latest counters.
 */
export function getLiquidStakingCostOfExitChartReads(
  range: [number | null, number],
  now: number = UnixTime.now(),
): LiquidStakingChartReads {
  const { days, from, to, lookback } = getLiquidStakingChartDays(range, 'ended')
  return { days, from, to, readFrom: lookback, readTo: UnixTime(now) }
}

/**
 * Snapshots whose exchange rate is known to be wrong, as when a compromised
 * oracle inflated it: from `from` up to, but not including, `to`.
 */
export interface LiquidStakingBadRatePeriod {
  /** The first snapshot with the wrong rate. */
  from: number
  /** The first snapshot with a right rate again. */
  to: number
}

/** By project id. */
export type LiquidStakingBadRatePeriods = ReadonlyMap<
  string,
  readonly LiquidStakingBadRatePeriod[]
>

/** The periods each project's config declares, for the charts. */
export function getLiquidStakingBadRatePeriods(
  projects: {
    id: string
    liquidStaking: {
      tracking?: { badRatePeriods?: readonly LiquidStakingBadRatePeriod[] }
    }
  }[],
): LiquidStakingBadRatePeriods {
  return new Map(
    projects.map((project) => [
      project.id,
      project.liquidStaking.tracking?.badRatePeriods ?? [],
    ]),
  )
}

export interface LiquidStakingYieldChartInputs {
  /** The chart's days, oldest first. */
  days: UnixTime[]
  projectIds: string[]
  /** The snapshots that start a day, in getLiquidStakingYieldChartReads's window. */
  snapshots: LiquidStakingSnapshotLike[]
  /** A yield to or from a snapshot in one of a project's periods has no value. */
  badRatePeriods: LiquidStakingBadRatePeriods
  /** Daily, oldest first, in the same window. */
  network: EthereumStakingDayLike[]
  /** USD per ETH, by timestamp. */
  ethPrices: Map<number, number>
}

export interface LiquidStakingCostOfExitChartInputs {
  /** The chart's days, oldest first. */
  days: UnixTime[]
  projectIds: string[]
  /** Hourly, oldest first, in getLiquidStakingCostOfExitChartReads's window. */
  snapshots: LiquidStakingSnapshotLike[]
  /**
   * As in the yield chart. On a day without a yield, a fee or a discount
   * has no cost in days of it.
   */
  badRatePeriods: LiquidStakingBadRatePeriods
}

const DAY = UnixTime.DAY
const YEAR_OVER_WINDOW = 365 / LIQUID_STAKING_YIELD_WINDOW_DAYS

export function computeLiquidStakingYieldChart(
  inputs: LiquidStakingYieldChartInputs,
): LiquidStakingYieldPoint[] {
  const rates = new Map(
    inputs.projectIds.map((id) => [
      id,
      new ExchangeRates(
        inputs.snapshots.filter((s) => s.projectId === id),
        inputs.badRatePeriods.get(id),
      ),
    ]),
  )
  const network = new NetworkSeries(inputs.network)

  return inputs.days.map((day) => {
    const ethStaked = network.ethStakedAt(day)
    const ethPrice = inputs.ethPrices.get(day)
    return {
      timestamp: day,
      projects: Object.fromEntries(
        inputs.projectIds.map((id) => [
          id,
          rates.get(id)?.yieldAt(day) ?? null,
        ]),
      ),
      network: network.yieldAt(day),
      ethStaked,
      ethStakedUsd:
        ethStaked !== null && ethPrice !== undefined
          ? ethStaked * ethPrice
          : null,
    }
  })
}

export function computeLiquidStakingCostOfExitChart(
  inputs: LiquidStakingCostOfExitChartInputs,
): LiquidStakingCostOfExitPoint[] {
  const byProject = new Map(
    inputs.projectIds.map((id) => [
      id,
      new ExitCostSeries(
        inputs.snapshots.filter((s) => s.projectId === id),
        inputs.badRatePeriods.get(id),
      ),
    ]),
  )

  return inputs.days.map((day) => {
    const costs = inputs.projectIds.map(
      (id) => [id, byProject.get(id)?.costOfExitAt(day) ?? null] as const,
    )
    return {
      timestamp: day,
      projects: Object.fromEntries(
        costs.map(([id, cost]) => [id, cost?.days ?? null]),
      ),
      estimated: costs.filter(([, cost]) => cost?.estimated).map(([id]) => id),
    }
  })
}

/** A token's exchange rate, by snapshot time. */
class ExchangeRates {
  private readonly byTimestamp: Map<number, bigint>

  constructor(
    snapshots: LiquidStakingSnapshotLike[],
    private readonly badRatePeriods: readonly LiquidStakingBadRatePeriod[] = [],
  ) {
    this.byTimestamp = new Map(
      snapshots.map((s) => [s.timestamp, s.exchangeRate]),
    )
  }

  /** Annualised change of the exchange rate over the window, not compounded. */
  yieldAt(day: number): number | null {
    const now = this.at(day)
    const before = this.at(day - LIQUID_STAKING_YIELD_WINDOW_DAYS * DAY)
    if (now === undefined || before === undefined) return null
    return (now / before - 1) * YEAR_OVER_WINDOW
  }

  /** ETH per token. */
  at(timestamp: number): number | undefined {
    const rate = this.byTimestamp.get(timestamp)
    // A zero rate is a bad read, and would divide the yield by zero. So is
    // any rate in a period the project's config declares wrong.
    const isDeclaredBad = this.badRatePeriods.some(
      (period) => period.from <= timestamp && timestamp < period.to,
    )
    return rate !== undefined && rate > 0n && !isDeclaredBad
      ? weiToEth(rate)
      : undefined
  }
}

interface ExitCost {
  days: number
  /** It counts requests still queued, at an estimated wait. */
  estimated: boolean
}

/** What exiting by a queue cost on a day. */
interface QueueDay {
  /** Null when the wait is unknown. */
  cost: ExitCost | null
  /**
   * While the wait can still change, the least it can turn out, in days:
   * what the requests still waiting have waited so far. Null once it's final.
   */
  floor: number | null
}

class ExitCostSeries {
  private readonly rates: ExchangeRates
  /** Day start → that day's hourly snapshots. */
  private readonly hoursByDay: Map<number, LiquidStakingSnapshotLike[]>
  /** Per queue: request day → the request-weighted wait of its requests. */
  private readonly queueWaits: Map<number, QueueDay>[]
  private readonly locks: LockSchedule
  /** The last snapshot's time. */
  private readonly now: number

  constructor(
    snapshots: LiquidStakingSnapshotLike[],
    badRatePeriods?: readonly LiquidStakingBadRatePeriod[],
  ) {
    this.rates = new ExchangeRates(snapshots, badRatePeriods)
    this.hoursByDay = new Map()
    for (const snapshot of snapshots) {
      const day = UnixTime.toStartOf(snapshot.timestamp, 'day')
      const hours = this.hoursByDay.get(day) ?? []
      hours.push(snapshot)
      this.hoursByDay.set(day, hours)
    }
    this.locks = new LockSchedule(snapshots)
    this.now = snapshots.at(-1)?.timestamp ?? 0
    this.queueWaits = [
      getLiquidStakingQueueWaits(snapshots),
      // A queue the protocol replaced pays its requests apart from the new one's.
      getLiquidStakingQueueWaits(
        snapshots.map((s) => ({
          timestamp: s.timestamp,
          lastRequestId: s.retiredLastRequestId,
          lastFinalizedRequestId: s.retiredLastFinalizedRequestId,
        })),
      ),
    ].map((waits) => averageWaitByDay(waits, this.locks, this.now))
  }

  /** Days of yield an exit costs, by the cheapest route. */
  costOfExitAt(day: number): ExitCost | null {
    const annualYield = this.rates.yieldAt(day)
    const queue = this.queueAt(day)
    const routes = [
      queue.cost,
      this.instantAt(day, annualYield),
      this.marketAt(day, annualYield),
    ].filter((route) => route !== null)
    const best = cheapest(routes)
    // A queue still paying the day's requests could yet come in cheaper.
    return best !== null && queue.floor !== null && queue.floor < best.days
      ? { ...best, estimated: true }
      : best
  }

  /** The model counts a queued exit's wait as days of staking yield forgone. */
  private queueAt(day: number): QueueDay {
    const queues = this.queueWaits
      .map((queue) => queue.get(day))
      .filter((wait) => wait !== undefined)
    if (queues.length > 0) {
      const floors = queues.flatMap((q) => (q.floor === null ? [] : [q.floor]))
      return {
        // Each queue is a route of its own, and one with an unknown wait is none.
        cost: cheapest(
          queues.flatMap((q) => (q.cost === null ? [] : [q.cost])),
        ),
        floor: floors.length > 0 ? Math.min(...floors) : null,
      }
    }
    // Without requests that day, an exit would still wait out the lock, as
    // a request made when the day starts. Only wBETH has one.
    const start = this.hoursByDay.get(day)?.[0]
    if (start?.lockTime == null) return { cost: null, floor: null }
    const { at, projected } = this.locks.claimableAt(
      start.timestamp,
      start.timestamp,
    )
    return {
      cost: { days: (at - start.timestamp) / DAY, estimated: projected },
      floor: projected ? (this.now - start.timestamp) / DAY : null,
    }
  }

  /**
   * Burning rETH, or ether.fi's instant redemption, when it could pay out the
   * reference exit. The fee costs the days of yield it equals.
   */
  private instantAt(day: number, annualYield: number | null): ExitCost | null {
    return this.routeAt(day, annualYield, (s) =>
      s.instantExitEth !== null &&
      weiToEth(s.instantExitEth) >= LIQUID_STAKING_REFERENCE_EXIT_ETH
        ? (s.instantExitFeeBps ?? 0) / 10_000
        : null,
    )
  }

  /** Selling at a discount costs the days of yield the discount equals. */
  private marketAt(day: number, annualYield: number | null): ExitCost | null {
    return this.routeAt(day, annualYield, (s) =>
      // A sale that paid nothing wasn't filled.
      s.marketExitEth && s.marketExitValueEth
        ? 1 - weiToEth(s.marketExitEth) / weiToEth(s.marketExitValueEth)
        : null,
    )
  }

  /**
   * A route counts on days it was open for most hours, at the median of its
   * hourly costs. `hourCost` is a share of the exit, null while closed.
   */
  private routeAt(
    day: number,
    annualYield: number | null,
    hourCost: (snapshot: LiquidStakingSnapshotLike) => number | null,
  ): ExitCost | null {
    const hours = this.hoursByDay.get(day) ?? []
    const costs = hours.map(hourCost).filter((cost) => cost !== null)
    const cost = median(costs)
    if (cost === undefined || costs.length * 2 < hours.length) return null
    // Selling at a premium exits for free.
    const days = toYieldDays(Math.max(0, cost), annualYield)
    return days === null ? null : { days, estimated: false }
  }
}

/**
 * wBETH's lock counts as it stands when an unwrap is claimed, not as it stood
 * when the unwrap was requested, so a change also moves requests that are
 * already waiting.
 */
class LockSchedule {
  /** Oldest first. */
  private readonly locks: { timestamp: number; lockTime: number }[]

  constructor(
    snapshots: Pick<LiquidStakingSnapshotLike, 'timestamp' | 'lockTime'>[],
  ) {
    this.locks = snapshots.flatMap((s) =>
      s.lockTime === null
        ? []
        : [{ timestamp: s.timestamp, lockTime: s.lockTime }],
    )
  }

  /**
   * When a request made at `requested`, and payable from `ready`, can be
   * claimed: at the first snapshot from `ready` on by which its lock has
   * passed. Past the last snapshot the lock is taken to stay as it is, which
   * makes the time a projection.
   */
  claimableAt(
    requested: number,
    ready: number,
  ): { at: number; projected: boolean } {
    const last = this.locks.at(-1)
    if (last === undefined) return { at: ready, projected: false }
    for (let i = this.firstFrom(ready); i < this.locks.length; i++) {
      const lock = this.locks[i]
      if (lock && lock.timestamp - requested >= lock.lockTime) {
        return { at: lock.timestamp, projected: false }
      }
    }
    const at = Math.max(ready, requested + last.lockTime)
    return { at, projected: at > ready }
  }

  /** The index of the first snapshot at or after `timestamp`. */
  private firstFrom(timestamp: number): number {
    let low = 0
    let high = this.locks.length
    while (low < high) {
      const middle = (low + high) >> 1
      if ((this.locks[middle]?.timestamp ?? 0) < timestamp) low = middle + 1
      else high = middle
    }
    return low
  }
}

function cheapest(routes: ExitCost[]): ExitCost | null {
  return routes.reduce<ExitCost | null>(
    (best, route) => (best === null || route.days < best.days ? route : best),
    null,
  )
}

/** A cost as a share of the exit, in the days of yield it takes to earn. */
function toYieldDays(cost: number, annualYield: number | null): number | null {
  if (cost === 0) return 0
  if (annualYield === null || annualYield <= 0) return null
  return (cost * 365) / annualYield
}

interface QueueWait {
  /** The snapshot that first counted the requests. */
  timestamp: number
  requests: number
  hours: number
  estimated: boolean
  /** Still queued with no pace to time the rest by: `hours` is only the wait so far. */
  unpaced: boolean
}

/**
 * Split each hour's requests by when they finalized. Both counters only
 * grow, so one pass finds every completed portion's wait. Requests still
 * queued at the last snapshot get an estimated wait.
 */
export function getLiquidStakingQueueWaits(
  snapshots: Pick<
    LiquidStakingSnapshotLike,
    'timestamp' | 'lastRequestId' | 'lastFinalizedRequestId'
  >[],
): QueueWait[] {
  const waits: QueueWait[] = []
  const queued: { timestamp: number; from: number; to: number }[] = []
  let finalizedAt = 0
  for (let i = 1; i < snapshots.length; i++) {
    const previous = snapshots[i - 1]?.lastRequestId
    const current = snapshots[i]
    if (previous == null || current?.lastRequestId == null) continue
    finalizedAt = Math.max(finalizedAt, i)
    let requestId = previous
    while (requestId < current.lastRequestId) {
      const finalized = snapshots[finalizedAt]
      if (finalized === undefined) {
        // Not finalized by the last snapshot, and later hours queue behind.
        queued.push({
          timestamp: current.timestamp,
          from: requestId,
          to: current.lastRequestId,
        })
        break
      }
      const last = Math.min(
        finalized.lastFinalizedRequestId ?? -1,
        current.lastRequestId,
      )
      if (last > requestId) {
        waits.push({
          timestamp: current.timestamp,
          requests: last - requestId,
          hours: (finalized.timestamp - current.timestamp) / UnixTime.HOUR,
          estimated: false,
          unpaced: false,
        })
        requestId = last
      }
      if (requestId < current.lastRequestId) finalizedAt++
    }
  }
  return [...waits, ...estimateQueuedWaits(snapshots, queued)]
}

/**
 * Requests still queued finalize in order at the pace of the last
 * PACE_WINDOW_DAYS. A queue that finalized nothing in them gives no pace, and
 * the time waited so far is then only a lower bound.
 */
function estimateQueuedWaits(
  snapshots: Pick<
    LiquidStakingSnapshotLike,
    'timestamp' | 'lastFinalizedRequestId'
  >[],
  queued: { timestamp: number; from: number; to: number }[],
): QueueWait[] {
  const last = snapshots.at(-1)
  const lastFinalized = last?.lastFinalizedRequestId
  if (last === undefined || lastFinalized == null) return []
  // A queue opened inside the window is paced from its first snapshot.
  const paceStart = snapshots.find(
    (s) =>
      s.timestamp >= last.timestamp - PACE_WINDOW_DAYS * DAY &&
      s.lastFinalizedRequestId != null,
  )
  const finalizedPerHour =
    paceStart?.lastFinalizedRequestId != null && paceStart !== last
      ? (lastFinalized - paceStart.lastFinalizedRequestId) /
        ((last.timestamp - paceStart.timestamp) / UnixTime.HOUR)
      : 0

  return queued.map(({ timestamp, from, to }) => {
    // The portion's requests are from + 1 to to; the middle one stands for all.
    const ahead = Math.max(0, (from + 1 + to) / 2 - lastFinalized)
    const hoursLeft = finalizedPerHour > 0 ? ahead / finalizedPerHour : 0
    return {
      timestamp,
      requests: to - from,
      hours: (last.timestamp - timestamp) / UnixTime.HOUR + hoursLeft,
      estimated: true,
      unpaced: finalizedPerHour <= 0,
    }
  })
}

/**
 * The request-weighted wait of each day's requests, in days. Requests made in
 * the hour before a snapshot belong to that hour, so midnight closes a day.
 * A request also waits out its lock. An unpaced request still inside the lock
 * is timed at it. Past it, or without one, the wait is unknown: its day has
 * no average, and is kept apart from a day without requests. `now` is the
 * last snapshot's time, up to which the requests still waiting have waited.
 */
function averageWaitByDay(
  waits: QueueWait[],
  locks: LockSchedule,
  now: number,
): Map<number, QueueDay> {
  const totals = new Map<
    number,
    {
      requests: number
      hours: number
      floorHours: number
      estimated: boolean
      unknown: boolean
    }
  >()
  for (const wait of waits) {
    const day = UnixTime.toStartOf(UnixTime(wait.timestamp - 1), 'day')
    const total = totals.get(day) ?? {
      requests: 0,
      hours: 0,
      floorHours: 0,
      estimated: false,
      unknown: false,
    }
    const ready = wait.timestamp + wait.hours * UnixTime.HOUR
    const { at, projected } = locks.claimableAt(wait.timestamp, ready)
    const hours =
      at === ready ? wait.hours : (at - wait.timestamp) / UnixTime.HOUR
    const open = wait.estimated || projected
    total.requests += wait.requests
    total.hours += wait.requests * hours
    total.floorHours +=
      wait.requests * (open ? (now - wait.timestamp) / UnixTime.HOUR : hours)
    total.estimated ||= open
    total.unknown ||= wait.unpaced && at === ready
    totals.set(day, total)
  }
  return new Map(
    [...totals].map(([day, t]) => [
      day,
      {
        cost: t.unknown
          ? null
          : { days: t.hours / t.requests / 24, estimated: t.estimated },
        floor: t.estimated ? t.floorHours / t.requests / 24 : null,
      },
    ]),
  )
}

/** The network's stake and yield, from the daily staking rows. */
export class NetworkSeries {
  private readonly byTimestamp: Map<number, EthereumStakingDayLike>

  constructor(days: EthereumStakingDayLike[]) {
    this.byTimestamp = new Map(days.map((d) => [d.timestamp, d]))
  }

  ethStakedAt(day: number): number | null {
    const record = this.byTimestamp.get(day)
    return record ? weiToEth(record.activeBalance) : null
  }

  /**
   * What all validators earned over the window, before protocol fees,
   * annualised over the stake. Days missing a row leave it empty.
   */
  yieldAt(day: number): number | null {
    let rewards = 0
    let stake = 0
    for (let i = LIQUID_STAKING_YIELD_WINDOW_DAYS; i > 0; i--) {
      const reward = this.rewardsOn(day - i * DAY)
      const record = this.byTimestamp.get(day - i * DAY)
      if (reward === undefined || record === undefined) return null
      rewards += reward
      stake += weiToEth(record.activeBalance)
    }
    return (
      (rewards / (stake / LIQUID_STAKING_YIELD_WINDOW_DAYS)) * YEAR_OVER_WINDOW
    )
  }

  /**
   * Consensus rewards are the balance change without the ETH that moved in
   * or out; execution rewards are counted directly.
   */
  private rewardsOn(day: number): number | undefined {
    const start = this.byTimestamp.get(day)
    const end = this.byTimestamp.get(day + DAY)
    if (!start || !end) return undefined
    // A credited deposit sits in a balance or, from Electra, the pending
    // queue, so counting both keeps it out of the rewards.
    const held = (r: EthereumStakingDayLike) =>
      r.totalBalance + (r.pendingDeposits ?? 0n)
    const consensus =
      held(end) - held(start) + start.withdrawals - start.deposits
    const execution =
      start.builderPayments + start.priorityFees + start.directTransfers
    return weiToEth(consensus + execution)
  }
}

/** Wei, or an 18-decimal rate, as a number of ETH. */
export function weiToEth(value: bigint): number {
  return Number(value / 10n ** 9n) / 1e9
}
