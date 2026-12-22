import type { Milestone } from '@l2beat/config'
import { formatCurrency } from '@l2beat/shared-pure'
import { useMemo } from 'react'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import type {
  ChartMeta,
  ChartProject,
} from '~/components/core/chart/ChartContext'
import {
  ChartTooltipRow,
  ChartTooltipTitle,
  ChartTooltipWrapper,
  getTooltipEntries,
} from '~/components/core/chart/ChartTooltip'
import { TimeSeriesChart } from '~/components/core/chart/TimeSeriesChart'
import { tinted } from '~/components/core/chart/tint'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import { formatStakedEthShare } from '~/pages/defi/liquid-staking/liquidStakingMetrics'
import { formatSnapshotTimestamp } from '~/utils/dates'
import type { ChartResolution } from '~/utils/range/range'
import type { ChartUnit } from '../types'

interface TvsValueChartDataPoint {
  timestamp: number
  value: number | null
  /** Value of the ETH staked network-wide, drawn behind the TVL. */
  ethStaked?: number | null
  /** The TVL at the protocol's rate, as a fraction of the ETH staked. */
  stakedEthShare?: number | null
}

interface Props {
  data: TvsValueChartDataPoint[] | undefined
  syncedUntil: number | undefined
  isLoading: boolean
  isPlaceholderData: boolean
  resolution: ChartResolution
  project?: ChartProject
  milestones?: Milestone[]
  /** What the value is called, e.g. "TVL" on DeFi pages. */
  valueLabel?: string
  /** Draws `ethStaked`, which the TVL is a part of. */
  withEthStaked?: boolean
  unit?: ChartUnit
}

type Key = 'value' | 'ethStaked'

const COLORS: Record<Key, string> = {
  value: 'var(--chart-pink)',
  ethStaked: 'var(--chart-ethereum-secondary)',
}

export function TvsValueChart({
  data,
  syncedUntil,
  isLoading,
  isPlaceholderData,
  resolution,
  project,
  milestones,
  valueLabel = 'Value secured',
  withEthStaked,
  unit = 'usd',
}: Props) {
  // The total first, so the TVL is drawn over it
  const keys: Key[] = withEthStaked ? ['ethStaked', 'value'] : ['value']
  const meta = useMemo(
    () => getMeta(valueLabel, withEthStaked),
    [valueLabel, withEthStaked],
  )
  return (
    <ChartContainer
      isPlaceholderData={isPlaceholderData}
      data={data}
      meta={meta}
      isLoading={isLoading}
      project={project}
      milestones={milestones}
      legend
    >
      <TimeSeriesChart
        data={data}
        ariaLabel={valueLabel}
        series={keys.map((key) => ({
          key,
          ...tinted(COLORS[key]),
        }))}
        yAxis={{
          tickCount: 4,
          format: (value) => formatCurrency(value, unit),
        }}
        syncedUntil={syncedUntil}
        renderTooltip={(row, keys) => (
          <TvsValueChartTooltip
            row={row}
            keys={keys}
            resolution={resolution}
            unit={unit}
          />
        )}
      />
    </ChartContainer>
  )
}

function getMeta(valueLabel: string, withEthStaked = false): ChartMeta {
  const value: ChartMeta = {
    value: {
      label: valueLabel,
      color: COLORS.value,
      indicatorType: { shape: 'line' },
    },
  }
  if (!withEthStaked) return value
  return {
    ...value,
    ethStaked: {
      label: 'Total ETH staked',
      color: COLORS.ethStaked,
      indicatorType: { shape: 'line' },
    },
  }
}

function TvsValueChartTooltip({
  row,
  keys,
  resolution,
  unit,
}: {
  row: TvsValueChartDataPoint
  keys: Key[]
  resolution: ChartResolution
  unit: ChartUnit
}) {
  // The TVL first, then the total it is a part of
  const payload = getTooltipEntries(row, keys).reverse()
  const share = keys.includes('ethStaked') ? row.stakedEthShare : undefined

  return (
    <ChartTooltipWrapper>
      <ChartTooltipTitle>
        {formatSnapshotTimestamp(row.timestamp, resolution)}
      </ChartTooltipTitle>
      <HorizontalSeparator className="my-2" />
      <div className="flex flex-col gap-2">
        {payload.map((entry) => (
          <ChartTooltipRow
            key={entry.name}
            name={entry.name}
            gap="gap-x-6"
            wrapLabel={false}
          >
            <span className="font-medium text-label-value-15 text-primary tabular-nums">
              {entry.value === null
                ? 'No data'
                : formatCurrency(entry.value, unit)}
              {entry.name === 'value' &&
                entry.value !== null &&
                share != null && (
                  <span className="text-secondary">
                    {' '}
                    ({formatStakedEthShare(share)})
                  </span>
                )}
            </span>
          </ChartTooltipRow>
        ))}
      </div>
    </ChartTooltipWrapper>
  )
}
