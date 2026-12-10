import type { EthereumSupplyDailyRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { getDb } from '~/server/database'
import {
  getNetworkStaking,
  type NetworkStaking,
} from '../ethereum/staking/getNetworkStaking'
import { getRecordDay, isStale, toSupplyDays } from './computeEthSupply'
import type { EthSupplyOverview } from './types'

const DAY = UnixTime.DAY

/** EthereumSupplyIndexer's anchor day; its supply rows start here. */
const DATA_START = UnixTime.fromDate(new Date('2024-01-01T00:00:00Z'))

/** Where EthereumSupplyIndexer's anchor supply comes from. */
const ANCHOR_SOURCE = {
  name: 'ultrasound.money',
  url: 'https://ultrasound.money',
}

interface SupplyData {
  rows: EthereumSupplyDailyRecord[]
  /** At the start of each day */
  ethPrices: Map<number, number>
}

/** Undefined until the supply indexer has stored a day with its flows. */
export async function getEthSupplyOverview(): Promise<
  EthSupplyOverview | undefined
> {
  const now = UnixTime.now()
  const [supply, staking] = await Promise.all([
    env.MOCK ? getMockSupplyData(now) : getSupplyData(now),
    getNetworkStaking(),
  ])
  return toOverview(supply, now, staking)
}

async function getSupplyData(now: UnixTime): Promise<SupplyData> {
  const db = getDb()
  const [rows, prices] = await Promise.all([
    db.ethereumSupplyDaily.getInRange(DATA_START, now),
    db.tvsPrice.getPricesInRangeByPriceId('ethereum', DATA_START, now),
  ])
  const ethPrices = new Map(
    prices
      .filter((p) => p.timestamp === UnixTime.toStartOf(p.timestamp, 'day'))
      .map((p) => [p.timestamp, p.priceUsd]),
  )
  return { rows, ethPrices }
}

function toOverview(
  { rows, ethPrices }: SupplyData,
  now: UnixTime,
  staking: NetworkStaking | undefined,
): EthSupplyOverview | undefined {
  const anchor = rows[0]
  const days = toSupplyDays(rows, ethPrices)
  const last = days.at(-1)
  if (!anchor || !last) return undefined
  const stakingPrice = staking && ethPrices.get(staking.timestamp)
  return {
    days,
    isStale: isStale(last.timestamp, now),
    anchor: {
      timestamp: anchor.timestamp,
      totalSupply: anchor.supply,
      source: ANCHOR_SOURCE,
    },
    records: {
      mostBurned: getRecordDay(days, (d) => d.burn),
      mostIssued: getRecordDay(days, (d) => d.issuance),
    },
    staking: staking && {
      ...staking,
      ethStakedUsd:
        stakingPrice !== undefined ? staking.ethStaked * stakingPrice : null,
    },
  }
}

/** Made-up, deterministic rows over the real date range, up to yesterday's. */
function getMockSupplyData(now: UnixTime): SupplyData {
  const today = UnixTime.toStartOf(now, 'day')
  const rows: EthereumSupplyDailyRecord[] = [
    {
      timestamp: DATA_START,
      supply: 120_181_893.908,
      previousDayIssuance: null,
      previousDayBurn: null,
    },
  ]
  const ethPrices = new Map<number, number>()
  for (let day = DATA_START; day <= today; day += DAY) {
    const i = (day - DATA_START) / DAY
    ethPrices.set(day, 3_000 + 800 * Math.sin(i / 90))
    if (day === DATA_START || day === today) continue
    const issuance = 2_700 + 150 * Math.sin(i / 30)
    const burn = 900 + 700 * Math.cos(i / 60)
    const previous = rows.at(-1)?.supply ?? 0
    rows.push({
      timestamp: UnixTime(day),
      supply: previous + issuance - burn,
      previousDayIssuance: issuance,
      previousDayBurn: burn,
    })
  }
  return { rows, ethPrices }
}
