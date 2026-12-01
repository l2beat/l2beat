import type {
  EthereumStakingDailyRecord,
  EthereumSupplyDailyRecord,
} from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { getDb } from '~/server/database'
import {
  computeYieldChart,
  toEth,
} from '~/server/features/defi/liquid-staking/computeLiquidStakingCharts'
import { getRecordDay, isStale, toSupplyDays } from './computeEthSupply'
import type { EthSupplyOverview } from './types'

const DAY = UnixTime.DAY

/** EthereumSupplyIndexer's anchor day; its staking and supply rows start here. */
const DATA_START = UnixTime.fromDate(new Date('2024-01-01T00:00:00Z'))

/** Where EthereumSupplyIndexer's anchor supply comes from. */
const ANCHOR_SOURCE = {
  name: 'ultrasound.money',
  url: 'https://ultrasound.money',
}

/** Undefined until the supply indexer has stored a day with its flows. */
export async function getEthSupplyOverview(): Promise<
  EthSupplyOverview | undefined
> {
  const now = UnixTime.now()
  if (env.MOCK) return getMockEthSupplyOverview(now)

  const db = getDb()
  const [supplyRows, stakingDays, prices] = await Promise.all([
    db.ethereumSupplyDaily.getInRange(DATA_START, now),
    db.ethereumStakingDaily.getInRange(DATA_START, now),
    db.tvsPrice.getPricesInRangeByPriceId('ethereum', DATA_START, now),
  ])
  const ethPrices = new Map(
    prices
      .filter((p) => p.timestamp === UnixTime.toStartOf(p.timestamp, 'day'))
      .map((p) => [p.timestamp, p.priceUsd]),
  )
  return toOverview(
    supplyRows,
    ethPrices,
    now,
    getStaking(stakingDays, supplyRows),
  )
}

function toOverview(
  supplyRows: EthereumSupplyDailyRecord[],
  ethPrices: Map<number, number>,
  now: UnixTime,
  staking: EthSupplyOverview['staking'],
): EthSupplyOverview | undefined {
  const anchor = supplyRows[0]
  const days = toSupplyDays(supplyRows, ethPrices)
  const last = days.at(-1)
  if (!anchor || !last) return undefined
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
    staking,
  }
}

/** Each snapshot is taken as its day starts, so it pairs with that row's supply. */
function getStaking(
  stakingDays: EthereumStakingDailyRecord[],
  supplyRows: EthereumSupplyDailyRecord[],
): EthSupplyOverview['staking'] {
  const latest = stakingDays.at(-1)
  if (!latest) return undefined
  const [staking] = computeYieldChart({
    days: [latest.timestamp],
    projectIds: [],
    snapshots: [],
    network: stakingDays,
    ethPrices: new Map(),
  })
  if (staking?.ethStaked == null) return undefined

  const supplyByDay = new Map(supplyRows.map((r) => [r.timestamp, r.supply]))
  return {
    timestamp: staking.timestamp,
    ethStaked: staking.ethStaked,
    networkYield: staking.network,
    stakedShareHistory: stakingDays.flatMap((d) => {
      const totalSupply = supplyByDay.get(d.timestamp)
      return totalSupply
        ? [
            {
              timestamp: d.timestamp,
              share: toEth(d.activeBalance) / totalSupply,
              totalSupply,
            },
          ]
        : []
    }),
  }
}

/**
 * Made-up, deterministic rows over the real date range, as the indexer
 * stores them: the last row is yesterday's start, which ends the day before.
 */
function getMockEthSupplyOverview(
  now: UnixTime,
): EthSupplyOverview | undefined {
  const lastRow = UnixTime.toStartOf(now, 'day') - DAY
  const rows: EthereumSupplyDailyRecord[] = [
    {
      timestamp: DATA_START,
      supply: 120_181_893.908,
      issuance: null,
      burn: null,
    },
  ]
  const ethPrices = new Map<number, number>()
  for (let day = DATA_START + DAY; day <= lastRow; day += DAY) {
    const i = (day - DATA_START) / DAY
    const issuance = 2_700 + 150 * Math.sin(i / 30)
    const burn = 900 + 700 * Math.cos(i / 60)
    const previous = rows.at(-1)?.supply ?? 0
    rows.push({
      timestamp: UnixTime(day),
      supply: previous + issuance - burn,
      issuance,
      burn,
    })
    ethPrices.set(day - DAY, 3_000 + 800 * Math.sin(i / 90))
  }
  const ethStaked = 36_000_000
  const latest = rows.at(-1)
  return toOverview(
    rows,
    ethPrices,
    now,
    latest && {
      timestamp: latest.timestamp,
      ethStaked,
      networkYield: 0.03,
      stakedShareHistory: rows.map((r) => ({
        timestamp: r.timestamp,
        share: ethStaked / r.supply,
        totalSupply: r.supply,
      })),
    },
  )
}
