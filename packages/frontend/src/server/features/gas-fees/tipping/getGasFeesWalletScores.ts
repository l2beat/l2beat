import type { GasFeesTier, GasFeesWallet } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { getLogger } from '~/server/utils/logger'
import { getMockWalletScores } from '../mock/mockWalletScores'

/** The scorecard ranks over this long, so one busy hour or one odd read doesn't decide it */
export const SCORECARD_DAYS = 30
/** A wallet with fewer reads than a day's worth is left out: its median would be one moment's */
const MIN_READS = 288

export interface GasFeesWalletTierScore {
  option: string
  reads: number
  medianMultiple: number
  p10Multiple: number
  p90Multiple: number
  belowShare: number
}

export interface GasFeesWalletScores {
  /** First and last read kept, over all wallets; the period may be shorter than SCORECARD_DAYS while history builds up */
  from: number
  to: number
  wallets: {
    wallet: GasFeesWallet
    tiers: Partial<Record<GasFeesTier, GasFeesWalletTierScore>>
  }[]
}

export async function getGasFeesWalletScores(
  now = UnixTime.now(),
): Promise<GasFeesWalletScores | undefined> {
  if (env.MOCK) return getMockWalletScores(now)
  const scores = await getDb()
    .gasFeesWalletTipRead.getScores(
      UnixTime(now - SCORECARD_DAYS * UnixTime.DAY),
    )
    .catch((error: unknown) => {
      // A frontend deployed before the backend's migration (as PR previews on the production database are) has no table yet
      if (!isUndefinedTable(error)) throw error
      getLogger()
        .for('getGasFeesWalletScores')
        .warn('No wallet tip reads table, so no scorecard')
      return []
    })
  const kept = scores.filter((s) => s.reads >= MIN_READS)
  if (kept.length === 0) return undefined
  const byWallet = new Map<GasFeesWallet, GasFeesWalletScores['wallets'][0]>()
  for (const s of kept) {
    const row = byWallet.get(s.wallet) ?? { wallet: s.wallet, tiers: {} }
    row.tiers[s.tier] = {
      option: s.option,
      reads: s.reads,
      medianMultiple: s.medianMultiple,
      p10Multiple: s.p10Multiple,
      p90Multiple: s.p90Multiple,
      belowShare: s.belowShare,
    }
    byWallet.set(s.wallet, row)
  }
  return {
    from: Math.min(...kept.map((s) => s.firstReadAt)),
    to: Math.max(...kept.map((s) => s.lastReadAt)),
    wallets: [...byWallet.values()],
  }
}

/** Postgres's undefined_table: the table this query reads hasn't been created */
function isUndefinedTable(error: unknown) {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === '42P01'
  )
}
