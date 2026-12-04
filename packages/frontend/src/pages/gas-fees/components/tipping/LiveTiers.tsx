import type { GasFeesWallet } from '@l2beat/database'
import { TipTiers } from './TipTiers'
import type { LiveTips } from './useLiveTips'

/** Our tiers and the wallets' suggestions while the estimate is live */
export function LiveTiers({
  live,
  walletIcons,
}: {
  live: LiveTips
  walletIcons: Record<GasFeesWallet, string>
}) {
  if (live.status === 'loading') {
    return (
      <div
        aria-hidden
        className="h-[400px] animate-pulse rounded-lg bg-surface-secondary"
      />
    )
  }
  if (live.status !== 'live') return null
  return (
    <TipTiers
      tips={live.estimate.tips}
      wallets={live.wallets}
      usdPerGwei={live.estimate.usdPerGwei}
      walletIcons={walletIcons}
    />
  )
}
