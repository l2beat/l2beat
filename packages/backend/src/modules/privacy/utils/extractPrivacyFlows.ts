import type { IRpcClient } from '@l2beat/shared'
import type { Log, UnixTime } from '@l2beat/shared-pure'
import type { Configuration } from '../../../tools/uif/multi/types'
import type { PrivacyFlowIndexerConfig } from '../types'
import { extractPrivacyFlow } from './extractPrivacyFlow'
import { adjustPrivacyPoolsV2Flow } from './extractPrivacyPoolsV2Event'
import {
  extractPrivacyLogMatches,
  type PrivacyLogMatch,
} from './privacyLogIndexerUtils'
import type { ReceiptLogCache } from './ReceiptLogCache'

export interface ExtractedPrivacyFlow {
  configuration: Configuration<PrivacyFlowIndexerConfig>
  log: Log
  timestamp: UnixTime
  count: number
  amount: bigint
}

/**
 * The deposits and withdrawals in the matched logs. The hourly indexer and the
 * live loop both use this, so a flow is the same whichever read it.
 */
export function extractPrivacyFlows(
  matches: PrivacyLogMatch<PrivacyFlowIndexerConfig>[],
  rpc: IRpcClient,
  receipts?: ReceiptLogCache,
): Promise<ExtractedPrivacyFlow[]> {
  return extractPrivacyLogMatches(
    matches,
    rpc,
    async ({ log, timestamp, configuration }, context) => {
      const extracted = extractPrivacyFlow(configuration.properties, log)
      if (!extracted || (extracted.count === 0 && extracted.amount === 0n)) {
        return undefined
      }
      const result = await adjustPrivacyPoolsV2Flow(log, extracted, context)
      if (!result) {
        return undefined
      }
      return { configuration, log, timestamp, ...result }
    },
    receipts,
  )
}

export function getPrivacyFlowValueUsd(
  flow: Pick<ExtractedPrivacyFlow, 'amount' | 'configuration'>,
  priceUsd: number,
): number {
  return getPrivacyFlowTokenAmount(flow) * priceUsd
}

export function getPrivacyFlowTokenAmount(
  flow: Pick<ExtractedPrivacyFlow, 'amount' | 'configuration'>,
): number {
  return bigintToFloat(flow.amount, flow.configuration.properties.decimals)
}

// Splits the bigint into whole/fractional parts before casting to Number to
// avoid precision loss for large raw amounts (e.g. 18-decimal tokens).
function bigintToFloat(amount: bigint, decimals: number): number {
  const divisor = 10n ** BigInt(decimals)
  const whole = amount / divisor
  const frac = amount % divisor
  return Number(whole) + Number(frac) / Number(divisor)
}
