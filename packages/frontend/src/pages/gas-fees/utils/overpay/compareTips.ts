import { GAS_FEES_TIP_BANDS, type GasFeesTier } from '@l2beat/shared-pure'

/** A transaction the address sent, as the indexer reports it */
export interface SentTx {
  hash: string
  blockNumber: number
  /** Unix seconds */
  timestamp: number
  to: string | null
  /** What the transaction paid above the block's base fee, per gas */
  tipGwei: number
  gasUsed: number
}

/** Our estimate as of the start of an hour */
export interface HourlyTip {
  /** Start of the hour, unix seconds */
  timestamp: number
  slowTipGwei: number
  mediumTipGwei: number
  fastTipGwei: number
  ethUsd: number
}

export interface ComparedTx {
  hash: string
  timestamp: number
  tipGwei: number
  /** Our tip for the tier the transaction is compared with: the higher of the hour's two readings */
  ourTipGwei: number
  tipUsd: number
  /** What the tip cost above our tip, zero when at or below it */
  aboveUsd: number
}

export interface TipComparison {
  txs: ComparedTx[]
  tipUsd: number
  aboveUsd: number
  /** Sent, but left out, as the yearly figure leaves them out */
  skipped: {
    /** A tip at or above the ordinary bands buys a place near the front of the block */
    highTip: number
    /** Sent through the builders' fee forwarder */
    forwarder: number
    /** Before our first stored hour, or in an hour we don't have */
    noEstimate: number
  }
}

/** The same rules as the yearly "ordinary transactions" on the page */
const ORDINARY_BELOW_GWEI = GAS_FEES_TIP_BANDS.high[1]
const FORWARDER = '0xfeeeeee44046c3f61a8cc081e0918ef0de0a7ffc'
const HOUR = 3600

/**
 * Each ordinary transaction's tip against our tip for `tier` at the time. A reading
 * is taken at the start of each hour, so a transaction is held to the higher
 * of the readings before and after it: when the estimate moved within the
 * hour, the transaction gets the benefit of the doubt.
 */
export function compareTips(
  sent: readonly SentTx[],
  hourly: readonly HourlyTip[],
  tier: GasFeesTier,
): TipComparison {
  const key = `${tier}TipGwei` as const
  const byHour = new Map(hourly.map((h) => [h.timestamp, h]))
  const skipped = { highTip: 0, forwarder: 0, noEstimate: 0 }
  const txs: ComparedTx[] = []
  for (const tx of sent) {
    if (tx.tipGwei >= ORDINARY_BELOW_GWEI) {
      skipped.highTip++
      continue
    }
    if (tx.to?.toLowerCase() === FORWARDER) {
      skipped.forwarder++
      continue
    }
    const hourStart = tx.timestamp - (tx.timestamp % HOUR)
    const before = byHour.get(hourStart)
    if (!before) {
      skipped.noEstimate++
      continue
    }
    const after = byHour.get(hourStart + HOUR)
    const ourTipGwei = Math.max(before[key], after?.[key] ?? before[key])
    const usdPerGwei = tx.gasUsed * 1e-9 * before.ethUsd
    txs.push({
      hash: tx.hash,
      timestamp: tx.timestamp,
      tipGwei: tx.tipGwei,
      ourTipGwei,
      tipUsd: tx.tipGwei * usdPerGwei,
      aboveUsd: Math.max(0, tx.tipGwei - ourTipGwei) * usdPerGwei,
    })
  }
  return {
    txs,
    tipUsd: sum(txs.map((t) => t.tipUsd)),
    aboveUsd: sum(txs.map((t) => t.aboveUsd)),
    skipped,
  }
}

/** The hours a check needs our readings for: each transaction's and the one after */
export function hoursToRead(txs: readonly SentTx[]): number[] {
  const hours = new Set<number>()
  for (const tx of txs) {
    const hourStart = tx.timestamp - (tx.timestamp % HOUR)
    hours.add(hourStart)
    hours.add(hourStart + HOUR)
  }
  return [...hours].sort((a, b) => a - b)
}

function sum(values: number[]): number {
  return values.reduce((a, b) => a + b, 0)
}
