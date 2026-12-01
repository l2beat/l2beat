import type { Logger } from '@l2beat/backend-tools'
import type { Database, GasFeesWallet } from '@l2beat/database'
import type { IRpcClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { TimeLoop } from '../../../tools/TimeLoop'
import { type FetchText, fetchText } from '../fetchText'
import { readBlockTips } from './readBlockTips'
import {
  AMBIRE_BLOCKS,
  AMBIRE_PERCENTILES,
  BRAVE_BLOCKS,
  BRAVE_PERCENTILES,
  computeAmbire,
  computeBrave,
  computeEnkrypt,
  computeTaho,
  ENKRYPT_BLOCKS,
  ENKRYPT_PERCENTILES,
  LEDGER_FEES,
  METAMASK_FEES,
  parseLedger,
  parseMetaMask,
  parseRabby,
  parseRainbow,
  RABBY_FEES,
  RAINBOW_FEES,
  type WalletTip,
} from './wallets'

/** Wallet suggestions sit beside ours for comparison, so minutes old is fine, and fee services rate limit */
export const WALLET_INTERVAL_MS = 5 * 60_000
/** A wallet with no good read for this long is deleted */
const WALLET_KEEP_SECONDS = 30 * 60
/** A fee service that answers 429 is not asked again for this long */
const WALLET_BACKOFF_SECONDS = 30 * 60
/** Reads for the scorecard are kept this long: it ranks wallets over 30 days, and history beyond shows drift */
const SCORECARD_KEEP_SECONDS = 90 * UnixTime.DAY
/** A read is compared with our tip only if ours is this fresh: a few blocks, not a different market */
const OUR_TIP_MAX_AGE_SECONDS = 60

export type WalletRpc = Pick<
  IRpcClient,
  'getLatestBlockNumber' | 'getFeeHistory' | 'getMaxPriorityFeePerGas'
>

interface WalletSource {
  wallet: GasFeesWallet
  read: () => Promise<WalletTip[]>
}

export class WalletTipsLoop extends TimeLoop {
  private readonly sources: WalletSource[]
  /** When each wallet may be asked again after a 429 */
  private readonly retryAt = new Map<GasFeesWallet, UnixTime>()

  constructor(
    private readonly $: {
      db: Database
      rpc: WalletRpc
      /** Whether to poll MetaMask's, Rabby's, Rainbow's and Ledger's fee services */
      walletServices: boolean
      fetchText?: FetchText
    },
    protected logger: Logger,
  ) {
    super({ intervalMs: WALLET_INTERVAL_MS })
    this.logger = logger.for(this)
    this.sources = [
      ...($.walletServices
        ? [
            {
              wallet: 'MetaMask' as const,
              read: () => this.readService(METAMASK_FEES, parseMetaMask),
            },
            {
              wallet: 'Rabby' as const,
              read: () => this.readService(RABBY_FEES, parseRabby),
            },
            {
              wallet: 'Rainbow' as const,
              read: () => this.readService(RAINBOW_FEES, parseRainbow),
            },
            {
              wallet: 'Ledger Live' as const,
              read: () => this.readService(LEDGER_FEES, parseLedger),
            },
          ]
        : []),
      { wallet: 'Ambire', read: () => this.computeAmbire() },
      { wallet: 'Brave', read: () => this.computeBrave() },
      { wallet: 'Enkrypt', read: () => this.computeEnkrypt() },
      { wallet: 'Taho', read: async () => computeTaho() },
    ]
  }

  async run(): Promise<void> {
    const now = UnixTime.now()
    const reads = await Promise.all(
      this.sources.map((source) => this.readWallet(source, now)),
    )
    const tips = reads.flat()
    await this.$.db.gasFeesWalletTip.upsertMany(
      tips.map((tip) => ({ ...tip, readAt: now })),
    )
    await this.$.db.gasFeesWalletTip.deleteReadBefore(
      UnixTime(now - WALLET_KEEP_SECONDS),
    )
    await this.keepForScorecard(tips, now)
  }

  /** Each read beside our tip for its tier at the same moment, so the scorecard ranks wallets over weeks */
  private async keepForScorecard(tips: WalletTip[], now: UnixTime) {
    const ours = await this.$.db.gasFeesLiveTips.find()
    if (ours && now - ours.updatedAt <= OUR_TIP_MAX_AGE_SECONDS) {
      const ourTips = {
        slow: ours.slowTipGwei,
        medium: ours.mediumTipGwei,
        fast: ours.fastTipGwei,
      }
      await this.$.db.gasFeesWalletTipRead.insertMany(
        tips.map((tip) => ({
          ...tip,
          readAt: now,
          ourTipGwei: ourTips[tip.tier],
          blockNumber: ours.blockNumber,
        })),
      )
    }
    await this.$.db.gasFeesWalletTipRead.deleteReadBefore(
      UnixTime(now - SCORECARD_KEEP_SECONDS),
    )
  }

  /** A failed read stores nothing, so the last good one stays until it's too old */
  private async readWallet(
    source: WalletSource,
    now: UnixTime,
  ): Promise<WalletTip[]> {
    if (now < (this.retryAt.get(source.wallet) ?? 0)) return []
    try {
      return await source.read()
    } catch (error) {
      if (error instanceof RateLimited) {
        this.retryAt.set(source.wallet, UnixTime(now + WALLET_BACKOFF_SECONDS))
        this.logger.warn('Wallet fee service rate limited', {
          wallet: source.wallet,
        })
      } else {
        this.logger.error('Wallet tips read failed', {
          wallet: source.wallet,
          error,
        })
      }
      return []
    }
  }

  private async readService(
    url: string,
    parse: (json: unknown) => WalletTip[],
  ): Promise<WalletTip[]> {
    const { status, text } = await (this.$.fetchText ?? fetchText)(url)
    if (status === 429) throw new RateLimited()
    if (status !== 200) {
      throw new Error('Wallet fee service error', { cause: { url, status } })
    }
    return parse(JSON.parse(text))
  }

  private async computeAmbire(): Promise<WalletTip[]> {
    const head = await this.$.rpc.getLatestBlockNumber()
    const [rewards, nodeTip] = await Promise.all([
      readBlockTips(
        this.$.rpc,
        head - AMBIRE_BLOCKS + 1,
        head,
        AMBIRE_PERCENTILES,
      ),
      this.$.rpc.getMaxPriorityFeePerGas(),
    ])
    return computeAmbire(rewards, Number(nodeTip) / 1e9)
  }

  private async computeBrave(): Promise<WalletTip[]> {
    const head = await this.$.rpc.getLatestBlockNumber()
    const rewards = await readBlockTips(
      this.$.rpc,
      head - BRAVE_BLOCKS + 1,
      head,
      BRAVE_PERCENTILES,
    )
    return computeBrave(rewards)
  }

  /** Enkrypt skips blocks that used no gas, so this needs eth_feeHistory's gas ratios too */
  private async computeEnkrypt(): Promise<WalletTip[]> {
    const head = await this.$.rpc.getLatestBlockNumber()
    const history = await this.$.rpc.getFeeHistory(
      ENKRYPT_BLOCKS,
      head,
      ENKRYPT_PERCENTILES,
    )
    const rewards = (history.reward ?? []).map((row) =>
      row.map((wei) => Number(wei) / 1e9),
    )
    if (
      rewards.length !== ENKRYPT_BLOCKS ||
      rewards.some((row) => row.length !== ENKRYPT_PERCENTILES.length)
    ) {
      throw new Error('Fee history malformed', { cause: { head } })
    }
    return computeEnkrypt(rewards, history.gasUsedRatio)
  }
}

class RateLimited extends Error {
  constructor() {
    super('Wallet fee service rate limited')
  }
}
