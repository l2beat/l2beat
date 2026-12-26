import { UnixTime } from '@l2beat/shared-pure'
import type { EthereumBlockFinder, SharedBlockFinder } from './types'

/**
 * One lookup per timestamp for every indexer that asks, as the token indexers
 * ask for the same hours. A failed lookup is forgotten, so a retry asks again.
 */
export function shareBlockLookups(
  finder: EthereumBlockFinder,
  readStoredBlocks: (
    from: UnixTime,
    to: UnixTime,
  ) => Promise<Map<UnixTime, number>>,
): SharedBlockFinder {
  const found = new Map<UnixTime, Promise<number>>()
  const stored = new Map<UnixTime, Promise<number | undefined>>()

  async function lookUp(timestamp: UnixTime): Promise<number> {
    return (
      (await stored.get(timestamp)) ??
      (await finder.getBlockNumberAtOrBefore(timestamp))
    )
  }

  return {
    getBlockNumberAtOrBefore: (timestamp) => {
      let block = found.get(timestamp)
      if (!block) {
        block = lookUp(timestamp)
        found.set(timestamp, block)
        block.catch(() => found.delete(timestamp))
      }
      return block
    },
    reuseStoredBlocks: (from, to) => {
      const hours: UnixTime[] = []
      for (let t = from; t <= to; t += UnixTime.HOUR) {
        if (!found.has(t) && !stored.has(t)) hours.push(t)
      }
      const [first] = hours
      const last = hours.at(-1)
      if (first === undefined || last === undefined) return

      const blocks = readStoredBlocks(first, last)
      for (const hour of hours) {
        stored.set(
          hour,
          blocks.then((blocks) => blocks.get(hour)),
        )
      }
    },
  }
}
