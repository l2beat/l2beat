import type { EconomicsSectionProps } from '~/components/projects/sections/economics/EconomicsSection'
import { formatYield } from '~/pages/defi/liquid-staking/formatLiquidStaking'
import { ETH_STAKED_TOOLTIP } from '~/pages/defi/liquid-staking/liquidStakingMetrics'
import {
  getSupplyAtEnd,
  sliceRange,
  summarize,
} from '~/server/features/eth-supply/supplyWindow'
import type {
  EthSupplyDay,
  EthSupplyRecordDay,
  EthSupplyStaking,
} from '~/server/features/eth-supply/types'
import { formatMonthYear, formatTimestamp } from '~/utils/dates'
import {
  formatEth,
  formatSignedEth,
  formatUsdPrice,
} from '~/utils/economicsFormat'
import { formatShare, formatSignedShare } from '~/utils/formatShare'
import { bulletList, formatUsd, heading, joinBlocks, link } from './markdown'
import { renderLiquidStakingSection } from './renderSectionLiquidStaking'
import { htmlPagePointer } from './renderSectionParts'

/** The headline numbers; the charts stay on the HTML page. */
export function renderEconomicsSection(
  {
    id,
    ethSupply,
    liquidStaking,
  }: Pick<EconomicsSectionProps, 'id' | 'ethSupply' | 'liquidStaking'>,
  level: number,
) {
  const { days, anchor, records, staking } = ethSupply
  const last = days.at(-1)
  const past30d = summarize(sliceRange(days, '30d'))
  return joinBlocks([
    htmlPagePointer(
      'Charts of ETH supply, issuance, burn and staking are shown',
      id,
    ),
    last
      ? bulletList([
          `Daily data through: ${formatTimestamp(last.timestamp)} UTC${ethSupply.isStale ? ' (delayed)' : ''}`,
          `Total supply: ${formatEth(getSupplyAtEnd(last))} ETH (end of ${formatTimestamp(last.timestamp)} UTC)`,
          `Past ${past30d.days} days: ${formatEth(past30d.issued)} ETH issued, ${formatEth(past30d.burned)} ETH burned, net ${formatSignedEth(past30d.net)} ETH (${formatSignedShare(past30d.annualizedRate)} per year)`,
          `Burn offset, past ${past30d.days} days: ${formatShare(past30d.burnOffset)} of issuance burned`,
          `Burn rate, past ${past30d.days} days: ${formatEth(past30d.burnPerDay)} ETH per day on average`,
          ...renderPrice(days.findLast((d) => d.ethPriceUsd !== null)),
          ...renderRecord('Most burned day', records.mostBurned),
          ...renderRecord('Most issued day', records.mostIssued),
          ...renderStaking(staking),
          `Supply anchor: ${formatEth(anchor.totalSupply)} ETH at the start of ${formatTimestamp(anchor.timestamp)} UTC, from ${link(anchor.source.name, anchor.source.url)}`,
        ])
      : '',
    liquidStaking
      ? joinBlocks([
          heading(level, 'Liquid staking'),
          renderLiquidStakingSection({ entries: liquidStaking.entries }),
        ])
      : '',
  ])
}

function renderRecord(label: string, record: EthSupplyRecordDay | undefined) {
  if (!record) return []
  return [
    `${label} since ${formatMonthYear(record.since)}: ${formatEth(record.value)} ETH on ${formatTimestamp(record.timestamp)}`,
  ]
}

function renderPrice(day: EthSupplyDay | undefined) {
  if (!day || day.ethPriceUsd === null) return []
  return [
    `ETH price: ${formatUsdPrice(day.ethPriceUsd)} (${formatTimestamp(day.timestamp)})`,
    `ETH market cap: ${formatUsd(day.ethPriceUsd * day.supplyAtStart)} (${formatTimestamp(day.timestamp)})`,
  ]
}

function renderStaking(staking: EthSupplyStaking | undefined) {
  if (!staking) return []
  const usd =
    staking.ethStakedUsd !== null ? `, ${formatUsd(staking.ethStakedUsd)}` : ''
  return [
    `Staked: ${formatEth(staking.ethStaked)} ETH${usd} (${formatTimestamp(staking.timestamp)}). ${ETH_STAKED_TOOLTIP}`,
    ...(staking.networkYield !== null
      ? [`Network yield: ${formatYield(staking.networkYield)} per year`]
      : []),
  ]
}
