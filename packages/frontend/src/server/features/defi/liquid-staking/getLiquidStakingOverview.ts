import { getLiquidStakingLatestValuesRange } from '@l2beat/shared-pure'
import { getLiquidStakingCharts } from './getLiquidStakingCharts'
import {
  type LiquidStakingStatsEntry,
  loadLiquidStakingEntries,
} from './getLiquidStakingEntries'
import {
  getStakingCompanies,
  type StakingCompanies,
} from './getStakingCompanies'

export interface LiquidStakingOverview {
  entries: LiquidStakingStatsEntry[]
  /** ETH staked network-wide, absent when the range has no value. */
  ethStaked?: { value: number; valueUsd: number | null; timestamp: number }
  /** The largest stakers outside these protocols; absent when stale. */
  stakingCompanies?: StakingCompanies
}

/** The protocols' latest numbers, without the risk comparison. */
export async function getLiquidStakingOverview(): Promise<LiquidStakingOverview> {
  const { entries, charts } = await loadLiquidStakingEntries(() =>
    getLiquidStakingCharts({ range: getLiquidStakingLatestValuesRange() }),
  )
  // The yield chart draws it in the background, so it is already read.
  const latest = charts.yield.findLast((point) => point.ethStaked != null)

  return {
    entries: entries.map(({ risks: _, ...entry }) => entry),
    ethStaked:
      latest?.ethStaked != null
        ? {
            value: latest.ethStaked,
            valueUsd: latest.ethStakedUsd,
            timestamp: latest.timestamp,
          }
        : undefined,
    stakingCompanies: await getStakingCompanies(entries),
  }
}
