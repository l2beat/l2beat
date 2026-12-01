import type { GasFeesWallet } from '@l2beat/database'

/** How we get a wallet's suggestion, so anyone can check the number */
export interface WalletSource {
  kind: 'api' | 'rule'
  /** Where the number comes from, in a few words */
  label: string
  url: string
  /** When we last checked the API's answer or the rule's code */
  asOf: string
  /** Each option's name in the wallet, and what the wallet tells its user it gets, in its own words */
  options: Record<string, { name: string; promise?: string }>
  /** What a reader must know to judge the number */
  caveat?: string
}

export const WALLET_SOURCES: Record<GasFeesWallet, WalletSource> = {
  MetaMask: {
    kind: 'api',
    label: 'MetaMask’s fee API',
    url: 'https://gas.api.cx.metamask.io/networks/1/suggestedGasFees',
    asOf: 'Dec 2026',
    options: {
      low: { name: 'Low' },
      medium: { name: 'Market' },
      high: {
        name: 'Aggressive',
        promise: 'High probability, even in volatile markets',
      },
    },
  },
  Rabby: {
    kind: 'api',
    label: 'Rabby’s fee API',
    url: 'https://api.rabby.io/v1/wallet/gas_market?chain_id=eth',
    asOf: 'Dec 2026',
    options: {
      slow: { name: 'Slow' },
      normal: { name: 'Normal' },
      fast: { name: 'Fast' },
    },
  },
  Rainbow: {
    kind: 'api',
    label: 'Rainbow’s fee API',
    url: 'https://metadata.p.rainbow.me/meteorology/v1/gas/mainnet',
    asOf: 'Dec 2026',
    options: {
      normal: { name: 'Normal' },
      fast: { name: 'Fast' },
      urgent: { name: 'Urgent' },
    },
  },
  'Ledger Live': {
    kind: 'api',
    label: 'Ledger’s fee API',
    url: 'https://explorers.api.live.ledger.com/blockchain/v4/eth/gastracker/barometer?display=eip1559',
    asOf: 'Dec 2026',
    options: {
      low: { name: 'Slow' },
      medium: { name: 'Medium' },
      high: { name: 'Fast' },
    },
    caveat:
      'Read from Ledger’s published npm package; its source repository is private',
  },
  Ambire: {
    kind: 'rule',
    label: 'Ambire’s rule, on our node',
    url: 'https://github.com/AmbireTech/ambire-common/blob/12730d44/src/libs/gasPrice/gasPrice.ts',
    asOf: 'Oct 2026',
    options: {
      slow: { name: 'Slow' },
      medium: { name: 'Medium' },
      fast: { name: 'Fast' },
    },
  },
  Brave: {
    kind: 'rule',
    label: 'Brave’s rule, on our node',
    url: 'https://github.com/brave/brave-core/blob/6cab091b/components/brave_wallet/browser/eth_gas_utils.cc',
    asOf: 'Dec 2026',
    options: {
      low: { name: 'Low' },
      optimal: { name: 'Optimal' },
      high: { name: 'High' },
    },
  },
  Enkrypt: {
    kind: 'rule',
    label: 'Enkrypt’s rule, on our node',
    url: 'https://github.com/enkryptcom/enKrypt/blob/c5434c2d/packages/extension/src/providers/ethereum/libs/transaction/gas-utils.ts',
    asOf: 'Dec 2026',
    options: {
      economy: { name: 'Economy', promise: '5 mins' },
      recommended: { name: 'Recommended', promise: '2 mins' },
      'higher priority': { name: 'Higher priority', promise: '1 min' },
    },
    caveat: 'Its fourth option, Highest priority, has no tier beside it',
  },
  Taho: {
    kind: 'rule',
    label: 'Taho’s fixed tips',
    url: 'https://github.com/tahowallet/extension/blob/a0555fdd/background/lib/gas.ts',
    asOf: 'Dec 2026',
    options: {
      regular: { name: 'Regular', promise: '~5 min, 70% confidence' },
      express: { name: 'Express', promise: '~1 min, 95% confidence' },
      instant: { name: 'Instant', promise: '~30 sec, 99% confidence' },
    },
    caveat: 'Fixed in its code, not read from the market',
  },
}

/** Wallets we looked at and can't score, with the reason, so their absence is not a verdict */
export const SKIPPED_WALLETS: { wallet: string; reason: string }[] = [
  {
    wallet: 'Coinbase Wallet, Phantom, Trust Wallet, Exodus',
    reason: 'closed source, and no public fee API',
  },
  { wallet: 'OKX Wallet', reason: 'its fee API needs a key' },
  {
    wallet: 'Zerion',
    reason: 'its fee API blocks scripts, and the rule runs on its server',
  },
  {
    wallet: 'Uniswap Wallet',
    reason: 'sends its settings to a server whose rule isn’t published',
  },
  {
    wallet: 'Safe{Wallet}',
    reason: 'uses Etherscan’s gas oracle, whose rule isn’t published',
  },
  { wallet: 'Frame', reason: 'archived in March 2025' },
]
