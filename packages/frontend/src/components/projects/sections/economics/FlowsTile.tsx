import { UnixTime } from '@l2beat/shared-pure'
import { useMemo } from 'react'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import type { ChartMeta } from '~/components/core/chart/ChartContext'
import {
  ChartTooltipRow,
  ChartTooltipTitle,
  ChartTooltipValue,
  ChartTooltipWrapper,
} from '~/components/core/chart/ChartTooltip'
import { TimeSeriesChart } from '~/components/core/chart/TimeSeriesChart'
import { getTimeTicks } from '~/components/core/chart/utils/xAxisTicks'
import {
  type FlowRow,
  getFlowRows,
} from '~/server/features/eth-supply/supplyWindow'
import type { EthSupplyDay } from '~/server/features/eth-supply/types'
import { formatRange, formatTimestamp } from '~/utils/dates'
import { COLORS } from './economics'
import { formatEth, formatEthShort, formatSignedEth } from './format'
import { Tile, type TileArea, TileChart, TileTitle } from './ui'

const META = {
  issuance: {
    label: 'Issued',
    color: COLORS.issuance,
    indicatorType: { shape: 'square' },
  },
  burn: {
    label: 'Burned',
    color: COLORS.burn,
    indicatorType: { shape: 'square' },
  },
  net: { label: 'Net', color: COLORS.net, indicatorType: { shape: 'line' } },
} satisfies ChartMeta

/**
 * Issuance stands above the zero line and the burn hangs below it, one
 * column per day (week beyond 120 days), with the net as a line through
 * them.
 */
export function FlowsTile({
  area,
  days,
  rangeLabel,
}: {
  area: TileArea
  days: EthSupplyDay[]
  rangeLabel: string
}) {
  const rows = useMemo(() => getFlowRows(days), [days])
  const weekly = (rows[1]?.days ?? 1) > 1
  // Calendar ticks over the days, which the weeks' middles rarely fall on
  const xAxis = useMemo(() => {
    const ticks = getTimeTicks(days.map((d) => d.timestamp))
    return { ticks: ticks.values, format: ticks.format }
  }, [days])

  return (
    <Tile area={area} label="Issuance and burn">
      <TileTitle
        meta={`ETH per day${weekly ? ', weekly average' : ''}, ${rangeLabel}`}
      >
        Issuance and burn
      </TileTitle>
      <TileChart className="min-h-[280px]">
        <ChartContainer
          meta={META}
          data={rows}
          isPlaceholderData={false}
          size="fill"
          legend
        >
          <TimeSeriesChart
            data={rows}
            // A leftover first week of fewer days sits as a full one, so
            // every column is as wide
            x={weekly ? (r) => r.until - 3 * UnixTime.DAY : undefined}
            xAxis={xAxis}
            series={[
              { key: 'issuance', bar: true, fill: COLORS.issuance },
              {
                key: 'burn',
                bar: true,
                fill: COLORS.burn,
                value: (r) => -r.burn,
              },
              { key: 'net', stroke: COLORS.net },
            ]}
            ariaLabel="Issuance and burn per day, with the net"
            yAxis={{
              domain: 'fit',
              headroom: 0.04,
              tickCount: 5,
              format: formatEthShort,
            }}
            renderTooltip={(row) => <FlowsTooltip row={row} />}
          />
        </ChartContainer>
      </TileChart>
    </Tile>
  )
}

function FlowsTooltip({ row }: { row: FlowRow }) {
  return (
    <ChartTooltipWrapper>
      <ChartTooltipTitle className="mb-3">
        {row.days > 1
          ? formatRange(row.timestamp, row.until)
          : formatTimestamp(row.timestamp)}
      </ChartTooltipTitle>
      <div className="flex flex-col gap-2">
        <ChartTooltipRow name="issuance">
          <ChartTooltipValue value={row.issuance} format={formatEth} />
        </ChartTooltipRow>
        <ChartTooltipRow name="burn">
          <ChartTooltipValue value={row.burn} format={formatEth} />
        </ChartTooltipRow>
        <ChartTooltipRow name="net">
          <ChartTooltipValue value={row.net} format={formatSignedEth} />
        </ChartTooltipRow>
      </div>
      {row.days > 1 && (
        <div className="mt-2 text-label-value-12 text-secondary">
          ETH per day, {row.days}-day average
        </div>
      )}
    </ChartTooltipWrapper>
  )
}
