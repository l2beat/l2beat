import type { GasFeesTier, GasFeesWallet } from '@l2beat/database'
import { GAS_FEES_TIERS, UnixTime } from '@l2beat/shared-pure'
import type { GasFeesWalletScores } from '../tipping/getGasFeesWalletScores'
import { MOCK_TIERS, MOCK_WALLETS } from './mockTipping'

const OPTIONS: Record<GasFeesWallet, Record<GasFeesTier, string>> = {
  Ambire: { slow: 'slow', medium: 'medium', fast: 'fast' },
  MetaMask: { slow: 'low', medium: 'medium', fast: 'high' },
  Rabby: { slow: 'slow', medium: 'normal', fast: 'fast' },
  Rainbow: { slow: 'normal', medium: 'fast', fast: 'urgent' },
  'Ledger Live': { slow: 'low', medium: 'medium', fast: 'high' },
  Brave: { slow: 'low', medium: 'optimal', fast: 'high' },
  Enkrypt: { slow: 'economy', medium: 'recommended', fast: 'higher priority' },
  Taho: { slow: 'regular', medium: 'express', fast: 'instant' },
}

/** The live mock's tips over ours as the median, with spreads that market-read wallets have and fixed ones don't */
export function getMockWalletScores(now: UnixTime): GasFeesWalletScores {
  return {
    from: UnixTime(now - 30 * UnixTime.DAY),
    to: now,
    wallets: (Object.keys(MOCK_WALLETS) as GasFeesWallet[]).map((wallet) => ({
      wallet,
      tiers: Object.fromEntries(
        GAS_FEES_TIERS.map((tier) => {
          const median = MOCK_WALLETS[wallet][tier] / MOCK_TIERS[tier]
          const spread = wallet === 'Taho' ? 2 : 4
          return [
            tier,
            {
              option: OPTIONS[wallet][tier],
              reads: 8_640,
              medianMultiple: median,
              p10Multiple: median / spread,
              p90Multiple: median * spread,
              belowShare: median < 1 ? 0.62 : median < 4 ? 0.12 : 0,
            },
          ]
        }),
      ),
    })),
  }
}
