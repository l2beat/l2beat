import type { EconomicsSectionProps } from '~/components/projects/sections/economics/EconomicsSection'
import {
  sliceRange,
  summarize,
} from '~/components/projects/sections/economics/economics'
import {
  formatEth,
  formatMonthYear,
  formatShare,
  formatSignedEth,
  formatSignedShare,
} from '~/components/projects/sections/economics/format'
import { formatYield } from '~/pages/defi/liquid-staking/formatLiquidStaking'
import type { EthSupplyRecordDay } from '~/server/features/eth-supply/types'
import { formatTimestamp } from '~/utils/dates'
import { bulletList, joinBlocks, link } from './markdown'
import { renderLiquidStakingSection } from './renderSectionLiquidStaking'
import { htmlPagePointer } from './renderSectionParts'

/** The headline numbers; the charts stay on the HTML page. */
export function renderEconomicsSection({
  id,
  ethSupply,
  liquidStaking,
}: Pick<EconomicsSectionProps, 'id' | 'ethSupply' | 'liquidStaking'>) {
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
          `Total supply: ${formatEth(last.totalSupply)} ETH (end of ${formatTimestamp(last.timestamp)} UTC)`,
          `Past ${past30d.days} days: ${formatEth(past30d.issued)} ETH issued, ${formatEth(past30d.burned)} ETH burned, net ${formatSignedEth(past30d.net)} ETH (${formatSignedShare(past30d.annualizedRate)} per year)`,
          `Burn offset, past ${past30d.days} days: ${formatShare(past30d.burnOffset)} of issuance burned`,
          ...renderRecord('Most burned day', records.mostBurned),
          ...renderRecord('Most issued day', records.mostIssued),
          ...(staking
            ? [
                `Staked: ${formatEth(staking.ethStaked)} ETH (${formatTimestamp(staking.timestamp)})`,
                ...renderStakedShare(staking.stakedShareHistory.at(-1)),
                ...(staking.networkYield !== null
                  ? [
                      `Network yield: ${formatYield(staking.networkYield)} per year`,
                    ]
                  : []),
              ]
            : []),
          `Supply anchor: ${formatEth(anchor.totalSupply)} ETH at the end of ${formatTimestamp(anchor.timestamp)} UTC (block ${anchor.block.toLocaleString('en-US')}), from ${link(anchor.source.name, anchor.source.url)}`,
        ])
      : '',
    liquidStaking ? renderLiquidStakingSection(liquidStaking) : '',
  ])
}

function renderRecord(label: string, record: EthSupplyRecordDay | undefined) {
  if (!record) return []
  return [
    `${label} since ${formatMonthYear(record.since)}: ${formatEth(record.value)} ETH on ${formatTimestamp(record.timestamp)}`,
  ]
}

function renderStakedShare(
  point: { timestamp: number; share: number } | undefined,
) {
  if (!point) return []
  return [
    `Share of supply staked: ${formatShare(point.share)} (${formatTimestamp(point.timestamp)})`,
  ]
}
