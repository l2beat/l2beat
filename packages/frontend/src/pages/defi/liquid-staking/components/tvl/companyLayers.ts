// PREVIEW ONLY, not to be merged: the companies as layers of the chart, from
// the weekly Stakalytics history.
import type { StakingCompanyShare } from '~/server/features/defi/liquid-staking/getStakingCompanies'
import type { TvlBreakdown } from '~/server/features/defi/liquid-staking/liquidStakingTvlBreakdown'
import { generateAccessibleColors } from '~/utils/generateColors'
import { formatCompanyName } from '../../liquidStakingMetrics'
import type { TvlLayer } from './liquidStakingTvlLayers'
import { PREVIEW_STAKING_COMPANIES_HISTORY as HISTORY } from './previewStakingCompaniesHistory'

const TOKENS_BY_ISSUER: Record<string, string> = {
  coinbase: 'cbeth',
  binance: 'wbeth',
}

/**
 * With the protocols drawn, greys: darkest for the largest, each a step
 * lighter, all above Rest's grey. With only the other stakers drawn, the
 * protocols' palette, from its start.
 */
export function getCompanyColors(
  companies: StakingCompanyShare[],
  colored: boolean,
): Record<string, string> {
  if (colored) {
    const colors = generateAccessibleColors(companies.length)
    return Object.fromEntries(
      companies.map((company, i) => [
        company.id,
        colors[i] ?? 'var(--secondary)',
      ]),
    )
  }
  const steps = Math.max(companies.length - 1, 1)
  return Object.fromEntries(
    companies.map((company, i) => [
      company.id,
      `color-mix(in oklab, var(--secondary) ${Math.round(100 - (i / steps) * 58)}%, transparent)`,
    ]),
  )
}

/** The series on the day, between the weekly frames. */
function at(series: number[], timestamp: number): number {
  const times = HISTORY.timestamps
  const next = times.findIndex((time) => time >= timestamp)
  if (next === -1) return series.at(-1) ?? 0
  const after = series[next] ?? 0
  if (next === 0) return after
  const before = series[next - 1] ?? 0
  const t0 = times[next - 1] ?? 0
  const t1 = times[next] ?? 0
  return before + ((after - before) * (timestamp - t0)) / (t1 - t0)
}

/**
 * Its share of all stake that day, applied to our stake as the snapshot is,
 * without the ETH of its token the chart lists. In the row's unit.
 */
function companyValue(
  company: StakingCompanyShare,
  row: TvlBreakdown,
): number | null {
  if (row.others === null || row.staked === null) return null
  const total = at(HISTORY.totalEth, row.timestamp)
  if (total <= 0) return null
  const share = at(HISTORY.companies[company.id] ?? [], row.timestamp) / total
  const token = TOKENS_BY_ISSUER[company.id]
  const tokenValue = token ? (row.projects[token] ?? 0) : 0
  return Math.max(share * row.staked - tokenValue, 0)
}

export function getCompanyLayers(
  companies: StakingCompanyShare[],
  othersLayer: TvlLayer,
  colors: Record<string, string>,
): { companies: TvlLayer[]; rest: TvlLayer } {
  const companyLayers = companies.map(
    (company): TvlLayer => ({
      key: `company:${company.id}`,
      role: 'company',
      // The chart stacks only its part outside the token, drawn on its own.
      label: company.token
        ? `${formatCompanyName(company)} excl. ${company.token.name}`
        : formatCompanyName(company),
      fill: colors[company.id] ?? 'var(--secondary)',
      // A hairline between the greys, so neighbours stay apart.
      stroke: 'var(--surface-primary)',
      value: (row) => companyValue(company, row),
    }),
  )
  const rest: TvlLayer = {
    ...othersLayer,
    label: 'Rest of other stakers',
    value: (row) => {
      if (row.others === null) return null
      let left = row.others
      for (const company of companies) {
        left -= companyValue(company, row) ?? 0
      }
      return Math.max(left, 0)
    },
  }
  return { companies: companyLayers, rest }
}
