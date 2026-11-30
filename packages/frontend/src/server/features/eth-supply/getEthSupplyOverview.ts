import type { EthereumStakingDailyRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { env } from '~/env'
import { getDb } from '~/server/database'
import {
  computeYieldChart,
  toEth,
} from '~/server/features/defi/liquid-staking/computeLiquidStakingCharts'
import {
  buildSupplyDays,
  getDailyBurn,
  getDailyIssuance,
  getRecordDay,
  isStale,
} from './computeEthSupply'
import type { EthSupplyAnchor, EthSupplyDay, EthSupplyOverview } from './types'

const DAY = UnixTime.DAY

/** London, the first day with a base fee burn */
const BURN_START = UnixTime.fromDate(new Date('2021-08-05T00:00:00Z'))

/** EthereumStakingDaily, which the issuance is measured from, starts here. */
const ISSUANCE_START = UnixTime.fromDate(new Date('2024-01-01T00:00:00Z'))

/**
 * Total supply at the end of 2026-11-15 UTC (block 26,417,557), from
 * ethsupply.fyi's Erigon + Prysm supply ledger.
 */
const SUPPLY_ANCHOR: EthSupplyAnchor = {
  timestamp: UnixTime.fromDate(new Date('2026-11-15T00:00:00Z')),
  totalSupply: 122_221_782.82,
  block: 26_417_557,
  source: { name: 'ethsupply.fyi', url: 'https://ethsupply.fyi' },
}

export async function getEthSupplyOverview(): Promise<EthSupplyOverview> {
  const now = UnixTime.now()
  if (env.MOCK) return getMockEthSupplyOverview(now)

  const db = getDb()
  const [stakingDays, fees, prices] = await Promise.all([
    db.ethereumStakingDaily.getInRange(ISSUANCE_START, now),
    db.gasFeesDaily.getBurnedFeesInRange('ethereum', BURN_START, now),
    db.tvsPrice.getPricesInRangeByPriceId('ethereum', ISSUANCE_START, now),
  ])

  const issuance = getDailyIssuance(stakingDays)
  const burn = getDailyBurn(fees)
  const days = buildSupplyDays({
    issuance,
    burn,
    ethPrices: new Map(
      prices
        .filter((p) => p.timestamp === UnixTime.toStartOf(p.timestamp, 'day'))
        .map((p) => [p.timestamp, p.priceUsd]),
    ),
    anchor: SUPPLY_ANCHOR,
  })

  return {
    ...summarizeSupply({ days, issuance, burn, now }),
    staking: getStaking(stakingDays, days),
  }
}

function summarizeSupply({
  days,
  issuance,
  burn,
  now,
}: {
  days: EthSupplyDay[]
  issuance: Map<number, number>
  burn: Map<number, number>
  now: UnixTime
}): Omit<EthSupplyOverview, 'staking'> {
  return {
    days,
    isStale: isStale(days.at(-1)?.timestamp ?? 0, now),
    anchor: SUPPLY_ANCHOR,
    records: {
      mostBurned: getRecordDay(burn),
      mostIssued: getRecordDay(issuance),
    },
  }
}

function getStaking(
  stakingDays: EthereumStakingDailyRecord[],
  days: EthSupplyDay[],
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

  const supplyByDay = new Map(days.map((d) => [d.timestamp, d.totalSupply]))
  return {
    timestamp: staking.timestamp,
    ethStaked: staking.ethStaked,
    networkYield: staking.network,
    stakedShareHistory: stakingDays.flatMap((d) => {
      const supply = supplyByDay.get(d.timestamp)
      return supply
        ? [{ timestamp: d.timestamp, share: toEth(d.activeBalance) / supply }]
        : []
    }),
  }
}

/** Made-up, deterministic flows over the real date ranges, up to yesterday. */
function getMockEthSupplyOverview(now: UnixTime): EthSupplyOverview {
  const lastDay = UnixTime.toStartOf(now, 'day') - DAY
  const burn = new Map<number, number>()
  const issuance = new Map<number, number>()
  const ethPrices = new Map<number, number>()
  for (let day = BURN_START; day <= lastDay; day += DAY) {
    const i = (day - BURN_START) / DAY
    burn.set(day, 900 + 700 * Math.cos(i / 60))
    // The issuance trails the burn by a day, as the real one does.
    if (day >= ISSUANCE_START && day < lastDay) {
      issuance.set(day, 2_700 + 150 * Math.sin(i / 30))
      ethPrices.set(day, 3_000 + 800 * Math.sin(i / 90))
    }
  }
  const days = buildSupplyDays({
    issuance,
    burn,
    ethPrices,
    anchor: SUPPLY_ANCHOR,
  })
  const last = days.at(-1)
  const ethStaked = 36_000_000
  return {
    ...summarizeSupply({ days, issuance, burn, now }),
    staking: last && {
      timestamp: last.timestamp + DAY,
      ethStaked,
      networkYield: 0.03,
      stakedShareHistory: days.map((d) => ({
        timestamp: d.timestamp,
        share: ethStaked / d.totalSupply,
      })),
    },
  }
}
