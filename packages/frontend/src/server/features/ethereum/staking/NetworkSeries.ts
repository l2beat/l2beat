import type { EthereumStakingDailyRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { toEth } from '../toEth'

/** Yields and the network line are measured over this many days. */
export const YIELD_WINDOW_DAYS = 30

const DAY = UnixTime.DAY
const YEAR_OVER_WINDOW = 365 / YIELD_WINDOW_DAYS

/** The network's stake and yield, from the daily staking rows. */
export class NetworkSeries {
  private readonly byTimestamp: Map<number, EthereumStakingDailyRecord>

  constructor(days: EthereumStakingDailyRecord[]) {
    this.byTimestamp = new Map(days.map((d) => [d.timestamp, d]))
  }

  ethStakedAt(day: number): number | null {
    const record = this.byTimestamp.get(day)
    return record ? toEth(record.activeBalance) : null
  }

  /**
   * What all validators earned over the window, before protocol fees,
   * annualised over the stake. Days missing a row leave it empty.
   */
  yieldAt(day: number): number | null {
    let rewards = 0
    let stake = 0
    for (let i = YIELD_WINDOW_DAYS; i > 0; i--) {
      const reward = this.rewardsOn(day - i * DAY)
      const record = this.byTimestamp.get(day - i * DAY)
      if (reward === undefined || record === undefined) return null
      rewards += reward
      stake += toEth(record.activeBalance)
    }
    return (rewards / (stake / YIELD_WINDOW_DAYS)) * YEAR_OVER_WINDOW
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
    const held = (r: EthereumStakingDailyRecord) =>
      r.totalBalance + (r.pendingDeposits ?? 0n)
    const consensus =
      held(end) - held(start) + start.withdrawals - start.deposits
    const execution =
      start.builderPayments + start.priorityFees + start.directTransfers
    return toEth(consensus + execution)
  }
}
