import type { AdjustCount } from '@l2beat/config'

/**
 * How many transactions ETHBEAT's activity counts leave out of a block. It
 * reads `adjustCount` the way `assessCount` in packages/backend does. These
 * system transactions open the block: the L1 attributes deposit on OP stack
 * chains, the ArbitrumInternalTx on Arbitrum.
 */
export function countSystemTransactions(
  adjustCount: AdjustCount | undefined,
): (blockNumber: number) => number {
  if (!adjustCount) {
    return () => 0
  }
  switch (adjustCount.type) {
    case 'SubtractOne':
      return () => 1
    case 'SubtractOneSinceBlock':
      return (blockNumber) => (blockNumber >= adjustCount.blockNumber ? 1 : 0)
    case 'SubtractSinceBlocks': {
      const steps = [...adjustCount.steps].sort(
        (a, b) => a.blockNumber - b.blockNumber,
      )
      return (blockNumber) => {
        let count = 0
        for (const step of steps) {
          if (blockNumber >= step.blockNumber) count = step.count
        }
        return count
      }
    }
  }
}
