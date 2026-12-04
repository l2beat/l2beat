import type { GasFeesWallet } from '@l2beat/database'
import type { Manifest } from '~/utils/Manifest'

export function getWalletIcons(
  manifest: Manifest,
): Record<GasFeesWallet, string> {
  return {
    Ambire: manifest.getUrl('/icons/ambire.png'),
    MetaMask: manifest.getUrl('/icons/metamask.png'),
    Rabby: manifest.getUrl('/icons/rabby.png'),
  }
}
