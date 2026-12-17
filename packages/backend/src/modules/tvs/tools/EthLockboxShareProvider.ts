import type { EthLockboxShareAmountFormula } from '@l2beat/config'
import type { LogsProvider } from '@l2beat/shared'
import type { Log } from '@l2beat/shared-pure'
import { utils } from 'ethers'

const ETH_LOCKED = utils.id('ETHLocked(address,uint256)')
const ETH_UNLOCKED = utils.id('ETHUnlocked(address,uint256)')
const LIQUIDITY_RECEIVED = utils.id('LiquidityReceived(address,uint256)')

/**
 * An ETHLockbox shared by several portals keeps no balance per portal. A
 * chain's share is what its old lockboxes migrated in, plus what its portal
 * locked, minus what its portal unlocked, all of which the lockbox emits as
 * events indexed by the portal or the old lockbox.
 *
 * The share is a signed running sum. The lockbox lets any authorized portal
 * unlock the pooled ETH, so a portal can unlock more than came in through it
 * and its sum goes below zero. The sum is kept as it is, so that it can be
 * continued from any saved point; a reader values a negative share as zero.
 */
export class EthLockboxShareProvider {
  constructor(
    private readonly getLogsProvider: (chain: string) => LogsProvider,
  ) {}

  /** The chain's share at the end of `toBlock`, counted from `sinceBlock`. */
  async getShare(
    formula: EthLockboxShareAmountFormula,
    toBlock: number,
  ): Promise<bigint> {
    return await this.getShareAfter(formula, undefined, toBlock)
  }

  /**
   * The chain's share at the end of `toBlock`, given its share at the end of
   * an earlier block, so that only the blocks in between are read.
   */
  async getShareAfter(
    formula: EthLockboxShareAmountFormula,
    known: { amount: bigint; blockNumber: number } | undefined,
    toBlock: number,
  ): Promise<bigint> {
    const fromBlock =
      known === undefined
        ? formula.sinceBlock
        : Math.max(known.blockNumber + 1, formula.sinceBlock)
    let share = known?.amount ?? 0n

    if (fromBlock <= toBlock) {
      const logs = await this.getLogsProvider(formula.chain).getLogs(
        fromBlock,
        toBlock,
        [formula.escrowAddress],
        [[ETH_LOCKED, ETH_UNLOCKED, LIQUIDITY_RECEIVED]],
      )
      for (const log of logs) {
        share += getChange(formula, log)
      }
    }

    return share
  }
}

function getChange(formula: EthLockboxShareAmountFormula, log: Log): bigint {
  const [event, indexed] = log.topics
  if (event === undefined || indexed === undefined) return 0n
  const party = `0x${indexed.slice(-40)}`.toLowerCase()
  const isPortal = party === formula.portalAddress.toLowerCase()

  switch (event) {
    case ETH_LOCKED:
      return isPortal ? BigInt(log.data) : 0n
    case ETH_UNLOCKED:
      return isPortal ? -BigInt(log.data) : 0n
    case LIQUIDITY_RECEIVED:
      return formula.migratedLockboxes.some((l) => l.toLowerCase() === party)
        ? BigInt(log.data)
        : 0n
    default:
      return 0n
  }
}
