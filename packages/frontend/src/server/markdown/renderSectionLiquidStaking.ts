import type { LiquidStakingSectionProps } from '~/components/projects/sections/defi/LiquidStakingSection'
import {
  ETH_STAKED_TITLE,
  formatCompanyName,
  formatEthStaked,
  formatEthStakedWithUsd,
  formatLatestValue,
  formatStakedEthShare,
  INFERRED_STAKE_NOTE,
  LIQUID_STAKING_METRICS,
  STAKALYTICS_CREDIT,
  STAKALYTICS_URL,
} from '~/pages/defi/liquid-staking/liquidStakingMetrics'
import {
  formatUsd,
  joinBlocks,
  link,
  NO_DATA,
  table,
  withRegularSpaces,
} from './markdown'
import { formatUtcDateOrDay, formatUtcDateTime } from './renderSectionParts'

/** The same rows as the HTML table, each reviewed protocol linked to its page. */
export function renderLiquidStakingSection({
  entries,
  ethStaked,
  stakingCompanies,
}: Pick<
  LiquidStakingSectionProps,
  'entries' | 'ethStaked' | 'stakingCompanies'
>) {
  return joinBlocks([
    ethStaked
      ? `${ETH_STAKED_TITLE}: ${withRegularSpaces(formatEthStakedWithUsd(ethStaked.value, ethStaked.valueUsd))} (as of ${formatUtcDateTime(ethStaked.timestamp)})`
      : '',
    renderCompanies(stakingCompanies),
    table(
      [
        'Name',
        'Tokens',
        'TVL',
        ...LIQUID_STAKING_METRICS.map((metric) => metric.title),
      ],
      entries.map((entry) => [
        `${entry.href ? link(entry.name, entry.href) : `${entry.name} (not reviewed)`}${entry.isUnderReview ? ' (under review)' : ''}`,
        entry.tokens
          .map((token) =>
            token.href ? link(token.symbol, token.href) : token.symbol,
          )
          .join(', '),
        formatTvl(entry),
        ...LIQUID_STAKING_METRICS.map((metric) => {
          const latest = entry[metric.key]
          return latest
            ? `${formatLatestValue(metric, latest)} (${formatUtcDateOrDay(latest.timestamp, metric.dailyBuckets)})`
            : NO_DATA
        }),
      ]),
    ),
    `${link('Compare the risks of liquid staking protocols', '/defi/liquid-staking')}.`,
  ])
}

function formatTvl(entry: LiquidStakingSectionProps['entries'][number]) {
  if (entry.totalValueLockedUsd === undefined) return NO_DATA
  const details = [
    entry.totalValueLockedEth !== undefined
      ? withRegularSpaces(formatEthStaked(entry.totalValueLockedEth))
      : undefined,
    entry.stakedEthShare
      ? formatStakedEthShare(entry.stakedEthShare.value)
      : undefined,
  ].filter((detail) => detail !== undefined)
  return details.length > 0
    ? `${formatUsd(entry.totalValueLockedUsd)} (${details.join(', ')})`
    : formatUsd(entry.totalValueLockedUsd)
}

/** The largest stakers outside the protocols, as the page lists them. */
function renderCompanies(
  stakingCompanies: LiquidStakingSectionProps['stakingCompanies'],
): string {
  if (!stakingCompanies) return ''
  const hasInferred = stakingCompanies.companies.some(
    (company) => company.inferredEth > 0,
  )
  return [
    `Largest companies that stake, from ${link(STAKALYTICS_CREDIT, STAKALYTICS_URL)} (CC BY 4.0) with data to ${formatUtcDateTime(stakingCompanies.timestamp)}${hasInferred ? ` (\\* ${INFERRED_STAKE_NOTE})` : ''}:`,
    ...stakingCompanies.companies.map((company) => {
      const details = [
        withRegularSpaces(formatEthStaked(company.eth)),
        formatStakedEthShare(company.stakedEthShare),
        company.inferredEth > 0 &&
          `${withRegularSpaces(formatEthStaked(company.inferredEth))} of it inferred`,
        company.token &&
          `${withRegularSpaces(formatEthStaked(company.token.eth))} of it behind ${company.token.name}`,
      ].filter(Boolean)
      return `- ${formatCompanyName(company, '\\*')} (${company.kind}): ${details.join(', ')}`
    }),
  ].join('\n')
}
