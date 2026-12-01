import { GAS_FEES_TIERS, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { FrontendInMemoryCache } from '~/utils/FrontendInMemoryCache'
import {
  compareTips,
  type HourlyTip,
  type SentTx,
  type TipComparison,
} from './compareTips'
import { getMockOverpayInputs } from './mockOverpay'
import { readSentTxs, type SentTxs } from './readSentTxs'

export const AddressOverpayParams = v.object({
  address: v.string().check((a) => /^0x[0-9a-fA-F]{40}$/.test(a)),
  tier: v.enum(GAS_FEES_TIERS),
})
export type AddressOverpayParams = v.infer<typeof AddressOverpayParams>

export type AddressOverpay =
  | ({
      status: 'checked'
      /** The year the lookup covers, unix seconds */
      since: number
      /** Sent transactions read, ordinary or not */
      sentCount: number
      /** The address sent more in the year than one lookup reads */
      more: boolean
    } & TipComparison)
  /** Its transactions in its own blocks pay itself, so their tips aren't overpaid */
  | { status: 'blockProducer' }

/** The same year as the page's yearly figure */
const LOOKBACK_SECONDS = 365 * UnixTime.DAY
const CACHE_SECONDS = 5 * 60

const cache = new FrontendInMemoryCache('getAddressOverpay')

export async function getAddressOverpay({
  address,
  tier,
}: AddressOverpayParams): Promise<AddressOverpay> {
  // Cached without the tier, so switching it reads nothing again
  const { since, sent, hourly } = await cache.get(
    { key: ['gas-fees-overpay', address.toLowerCase()], ttl: CACHE_SECONDS },
    () => readOverpayInputs(address.toLowerCase()),
  )
  if (sent.isBlockProducer) return { status: 'blockProducer' }
  return {
    status: 'checked',
    since,
    sentCount: sent.txs.length,
    more: sent.more,
    ...compareTips(sent.txs, hourly, tier),
  }
}

async function readOverpayInputs(
  address: string,
): Promise<{ since: number; sent: SentTxs; hourly: HourlyTip[] }> {
  const since = UnixTime.now() - LOOKBACK_SECONDS
  if (env.MOCK) return { since, ...getMockOverpayInputs(since) }
  const sent = await readSentTxs(address, since)
  return { since, sent, hourly: await readHourlyTips(sent.txs) }
}

/** Our hours from the oldest transaction's to the one after the newest's */
function readHourlyTips(txs: SentTx[]): Promise<HourlyTip[]> {
  if (txs.length === 0) return Promise.resolve([])
  const times = txs.map((t) => t.timestamp)
  const from = UnixTime.toStartOf(UnixTime(Math.min(...times)), 'hour')
  const to = UnixTime.toStartOf(UnixTime(Math.max(...times)), 'hour')
  return getDb().gasFeesTipHourly.getInRange(from, UnixTime(to + UnixTime.HOUR))
}
