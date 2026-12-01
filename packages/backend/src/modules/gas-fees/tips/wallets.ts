import type { GasFeesWallet, GasFeesWalletTipRecord } from '@l2beat/database'
import { v } from '@l2beat/validate'

export type WalletTip = Omit<GasFeesWalletTipRecord, 'readAt'>

export const METAMASK_FEES =
  'https://gas.api.cx.metamask.io/networks/1/suggestedGasFees'
export const RABBY_FEES =
  'https://api.rabby.io/v1/wallet/gas_market?chain_id=eth'
/** Rainbow's app and extension both read this, rainbow-me/rainbow src/features/gas/utils/meteorology.ts */
export const RAINBOW_FEES =
  'https://metadata.p.rainbow.me/meteorology/v1/gas/mainnet'
/** Ledger Live's EVM module reads this, @ledgerhq/coin-evm lib/network/gasTracker/ledger.js */
export const LEDGER_FEES =
  'https://explorers.api.live.ledger.com/blockchain/v4/eth/gastracker/barometer?display=eip1559'

const MetaMaskOption = v.object({ suggestedMaxPriorityFeePerGas: v.string() })
const MetaMaskFees = v.object({
  low: MetaMaskOption,
  medium: MetaMaskOption,
  high: MetaMaskOption,
})

/** MetaMask's fee service answers in gwei */
export function parseMetaMask(json: unknown): WalletTip[] {
  const fees = MetaMaskFees.parse(json)
  return withWallet('MetaMask', [
    { option: 'low', tier: 'slow', tipGwei: gwei(fees.low) },
    { option: 'medium', tier: 'medium', tipGwei: gwei(fees.medium) },
    { option: 'high', tier: 'fast', tipGwei: gwei(fees.high) },
  ])
}

function gwei(option: v.infer<typeof MetaMaskOption>) {
  const tip = Number(option.suggestedMaxPriorityFeePerGas)
  if (!Number.isFinite(tip)) {
    throw new Error('Wallet tip malformed', { cause: { option } })
  }
  return tip
}

const RabbyLevels = v.array(
  v.object({ level: v.string(), priority_price: v.number().optional() }),
)

/** Rabby's fee service answers in wei */
export function parseRabby(json: unknown): WalletTip[] {
  const levels = RabbyLevels.parse(json)
  const tip = (level: string) => {
    const wei = levels.find((row) => row.level === level)?.priority_price
    if (wei === undefined) {
      throw new Error('Wallet option missing', { cause: { level } })
    }
    return wei / 1e9
  }
  return withWallet('Rabby', [
    { option: 'slow', tier: 'slow', tipGwei: tip('slow') },
    { option: 'normal', tier: 'medium', tipGwei: tip('normal') },
    { option: 'fast', tier: 'fast', tipGwei: tip('fast') },
  ])
}

const RainbowFees = v.object({
  data: v.object({
    maxPriorityFeeSuggestions: v.object({
      normal: v.string(),
      fast: v.string(),
      urgent: v.string(),
    }),
  }),
})

/** Rainbow's fee service answers in wei. Its `lowest` suggestion is not offered in the app */
export function parseRainbow(json: unknown): WalletTip[] {
  const fees = RainbowFees.parse(json).data.maxPriorityFeeSuggestions
  return withWallet('Rainbow', [
    { option: 'normal', tier: 'slow', tipGwei: weiToGwei(fees.normal) },
    { option: 'fast', tier: 'medium', tipGwei: weiToGwei(fees.fast) },
    { option: 'urgent', tier: 'fast', tipGwei: weiToGwei(fees.urgent) },
  ])
}

const LedgerFees = v.object({
  low: v.string(),
  medium: v.string(),
  high: v.string(),
})

/** Ledger's fee service answers in wei; the wallet uses each as the tip as is */
export function parseLedger(json: unknown): WalletTip[] {
  const fees = LedgerFees.parse(json)
  return withWallet('Ledger Live', [
    { option: 'low', tier: 'slow', tipGwei: weiToGwei(fees.low) },
    { option: 'medium', tier: 'medium', tipGwei: weiToGwei(fees.medium) },
    { option: 'high', tier: 'fast', tipGwei: weiToGwei(fees.high) },
  ])
}

function weiToGwei(wei: string) {
  const tip = Number(wei) / 1e9
  if (!Number.isFinite(tip) || wei.trim() === '') {
    throw new Error('Wallet tip malformed', { cause: { wei } })
  }
  return tip
}

/** From brave-core components/brave_wallet/browser/eth_gas_utils.cc and json_rpc_service.cc, as of Dec 2026 */
export const BRAVE_BLOCKS = 40
export const BRAVE_PERCENTILES = [20, 50, 80]

/**
 * Brave's open source rule, run on our node. Each speed takes its percentile
 * column over the last BRAVE_BLOCKS blocks, sorted, at index 40% of the way
 * up. Low then steps down, and high up, until it differs from the middle.
 */
export function computeBrave(rewards: number[][]): WalletTip[] {
  const columns = BRAVE_PERCENTILES.map((_, column) =>
    rewards.map((row) => row[column] ?? 0).sort((a, b) => a - b),
  )
  const start = Math.floor(rewards.length * 0.4)
  const [lows = [], avgs = [], highs = []] = columns
  const medium = avgs[start] ?? 0
  let index = start
  let slow = lows[index] ?? 0
  while (index >= 1 && slow === medium) slow = lows[--index] ?? 0
  index = start
  let fast = highs[index] ?? 0
  while (index < highs.length - 1 && fast === medium) fast = highs[++index] ?? 0
  return withWallet('Brave', [
    { option: 'low', tier: 'slow', tipGwei: slow },
    { option: 'optimal', tier: 'medium', tipGwei: medium },
    { option: 'high', tier: 'fast', tipGwei: fast },
  ])
}

/** From enKrypt packages/extension/src/providers/ethereum/libs/transaction/gas-utils.ts, as of Dec 2026 */
export const ENKRYPT_BLOCKS = 6
export const ENKRYPT_PERCENTILES = [25, 50, 75, 90]
const ENKRYPT_MIN_TIP_GWEI = 1

/**
 * Enkrypt's open source rule, run on our node: each speed is the mean of its
 * percentile over the last ENKRYPT_BLOCKS blocks that used gas, or 1 gwei if
 * that is 0. Its fourth speed, "Highest priority", has no tier to sit beside.
 */
export function computeEnkrypt(
  rewards: number[][],
  gasUsedRatio: number[],
): WalletTip[] {
  const used = rewards.filter((_, i) => gasUsedRatio[i] !== 0)
  const mean = (column: number) => {
    if (used.length === 0) return ENKRYPT_MIN_TIP_GWEI
    const fee =
      used.reduce((sum, row) => sum + (row[column] ?? 0), 0) / used.length
    return fee === 0 ? ENKRYPT_MIN_TIP_GWEI : fee
  }
  return withWallet('Enkrypt', [
    { option: 'economy', tier: 'slow', tipGwei: mean(0) },
    { option: 'recommended', tier: 'medium', tipGwei: mean(1) },
    { option: 'higher priority', tier: 'fast', tipGwei: mean(2) },
  ])
}

/**
 * Taho's tips on Ethereum are fixed, not read from the market. From
 * tahowallet/extension background/lib/gas.ts, as of Dec 2026
 */
export function computeTaho(): WalletTip[] {
  return withWallet('Taho', [
    { option: 'regular', tier: 'slow', tipGwei: 1.1 },
    { option: 'express', tier: 'medium', tipGwei: 1.5 },
    { option: 'instant', tier: 'fast', tipGwei: 2.5 },
  ])
}

/** From ambire-common src/libs/gasPrice/gasPrice.ts, as of Oct 2026 */
export const AMBIRE_BLOCKS = 3
export const AMBIRE_PERCENTILES = [25, 50, 72]
const AMBIRE_MIN_TIP_GWEI = 0.0001
const AMBIRE_MIN_STEP = 1.25

/**
 * Ambire's open source rule, run on our node. `rewards` holds the last
 * AMBIRE_BLOCKS blocks' tips at AMBIRE_PERCENTILES, gwei; `nodeTipGwei` is the
 * node's eth_maxPriorityFeePerGas. Each speed is at least 25% above the last.
 */
export function computeAmbire(
  rewards: number[][],
  nodeTipGwei: number,
): WalletTip[] {
  const medians = AMBIRE_PERCENTILES.map((_, column) =>
    median(rewards.map((row) => row[column] ?? 0).filter((tip) => tip > 0)),
  )
  const slow = Math.max(medians[0] ?? 0, nodeTipGwei, AMBIRE_MIN_TIP_GWEI)
  const medium = Math.max(medians[1] ?? 0, slow * AMBIRE_MIN_STEP)
  const fast = Math.max(medians[2] ?? 0, medium * AMBIRE_MIN_STEP)
  return withWallet('Ambire', [
    { option: 'slow', tier: 'slow', tipGwei: slow },
    { option: 'medium', tier: 'medium', tipGwei: medium },
    { option: 'fast', tier: 'fast', tipGwei: fast },
  ])
}

function median(values: number[]) {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2
    ? (sorted[middle] ?? 0)
    : ((sorted[middle - 1] ?? 0) + (sorted[middle] ?? 0)) / 2
}

function withWallet(
  wallet: GasFeesWallet,
  tips: Omit<WalletTip, 'wallet'>[],
): WalletTip[] {
  return tips.map((tip) => ({ ...tip, wallet }))
}
