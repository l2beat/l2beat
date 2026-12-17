import { UnixTime } from '@l2beat/shared-pure'
import type { StakingCompanyShare } from '~/server/features/defi/liquid-staking/getStakingCompanies'
import type { StakingCompaniesHistory } from '~/server/features/defi/liquid-staking/getStakingCompaniesHistory'
import type { TvlBreakdown } from '~/server/features/defi/liquid-staking/liquidStakingTvlBreakdown'
import { generateAccessibleColors } from '~/utils/generateColors'
import { formatCompanyName } from '../../liquidStakingMetrics'
import { OTHERS_LAYER, type TvlLayer } from './liquidStakingTvlLayers'

/** Other stakers on a day: each company's part, and what is left of them. */
export interface OthersSplit {
  /** By company id, in the row's unit. */
  companies: Record<string, number>
  rest: number
}

/**
 * Other stakers split on each day that has them, by the day's timestamp. A
 * company's part is its share of all stake in the dataset's frame of that
 * day, applied to our stake, without the ETH behind a token of its own that
 * the chart draws as a protocol. The largest first, each cut to what is
 * still left of the other stakers, as their data and ours are not read at
 * the same moment.
 */
export function splitOthers(
  rows: TvlBreakdown[],
  companies: StakingCompanyShare[],
  history: StakingCompaniesHistory,
): Map<number, OthersSplit> {
  const split = new Map<number, OthersSplit>()
  const frameDays = history.timestamps.map((timestamp) =>
    UnixTime.toStartOf(UnixTime(timestamp), 'day'),
  )
  for (const row of rows) {
    if (row.others === null || row.staked === null) continue
    const frame = getFrameOf(frameDays, row.timestamp)
    const total = history.totalEth[frame] ?? 0
    const parts: Record<string, number> = {}
    let left = row.others
    for (const company of companies) {
      const series = history.companies[company.id]
      if (!series || total <= 0) continue
      const stake = ((series[frame] ?? 0) / total) * row.staked
      const token = company.token ? (row.projects[company.token.id] ?? 0) : 0
      const part = Math.min(Math.max(stake - token, 0), left)
      parts[company.id] = part
      left -= part
    }
    split.set(row.timestamp, { companies: parts, rest: left })
  }
  return split
}

/**
 * The frame read on a day, as an index. A day without one, as the latest
 * days are until their release, has the last frame before it; a day before
 * every frame has the first.
 */
function getFrameOf(frameDays: number[], day: number): number {
  return Math.max(
    frameDays.findLastIndex((frameDay) => frameDay <= day),
    0,
  )
}

/**
 * The companies with a part of the other stakers on any of the days. One
 * whose stake is all behind its own token has none: the chart draws it as
 * the protocol.
 */
export function getDrawnCompanies(
  companies: StakingCompanyShare[],
  split: Map<number, OthersSplit>,
): StakingCompanyShare[] {
  const drawn = new Set<string>()
  for (const { companies: parts } of split.values()) {
    for (const [id, part] of Object.entries(parts)) {
      if (part > 0) drawn.add(id)
    }
  }
  return companies.filter((company) => drawn.has(company.id))
}

/**
 * With the protocols drawn, greys: the darkest for the largest, each a step
 * lighter, all above the rest's grey. With only the other stakers drawn, the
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

/** A layer per company, then the rest of the other stakers. */
export function getCompanyLayers(
  companies: StakingCompanyShare[],
  split: Map<number, OthersSplit>,
  colors: Record<string, string>,
): { companies: TvlLayer[]; rest: TvlLayer } {
  return {
    companies: companies.map((company) => ({
      key: `company:${company.id}`,
      role: 'company',
      // The chart stacks only its part outside the token, drawn on its own.
      label: company.token
        ? `${formatCompanyName(company)} excl. ${company.token.name}`
        : formatCompanyName(company),
      fill: colors[company.id] ?? 'var(--secondary)',
      // A hairline between the greys, so neighbours stay apart.
      stroke: 'var(--surface-primary)',
      value: (row) => split.get(row.timestamp)?.companies[company.id] ?? null,
      // Part of Other stakers, shown and hidden with it.
      toggleScope: OTHERS_LAYER.toggleScope,
    })),
    rest: {
      ...OTHERS_LAYER,
      label: 'Rest of other stakers',
      value: (row) => split.get(row.timestamp)?.rest ?? null,
    },
  }
}
