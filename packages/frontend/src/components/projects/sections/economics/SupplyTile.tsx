import { ChartContainer } from '~/components/core/chart/ChartContainer'
import type { ChartMeta } from '~/components/core/chart/ChartContext'
import {
  ChartTooltipRow,
  ChartTooltipTitle,
  ChartTooltipValue,
  ChartTooltipWrapper,
} from '~/components/core/chart/ChartTooltip'
import {
  ChartUpgradeOverlay,
  flagsHeight,
  usePlotRect,
} from '~/components/core/chart/ChartUpgradeOverlay'
import { TimeSeriesChart } from '~/components/core/chart/TimeSeriesChart'
import { TooltipRow } from '~/components/core/tooltip/TooltipParts'
import type { EthSupplyDay } from '~/server/features/eth-supply/types'
import { NETWORK_UPGRADES } from '~/server/features/gas-fees/getGasFeesUpgrades'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { COLORS } from './economics'
import { formatEth, formatSignedEth, formatSignedShare } from './format'
import { Figure, Tile, type TileArea, TileChart, TileTitle, TYPE } from './ui'

const META = {
  totalSupply: {
    label: 'Total supply',
    color: COLORS.issuance,
    indicatorType: { shape: 'line' },
  },
} satisfies ChartMeta

const FLAG_LANES = 2

export function SupplyTile({
  area,
  days,
  netIssuance,
}: {
  area: TileArea
  days: EthSupplyDay[]
  /** Annualised, each over the window its label names */
  netIssuance: { label: string; rate: number }[]
}) {
  const last = days.at(-1)
  if (!last) return null

  return (
    <Tile area={area} label="Total supply" className="gap-5">
      <div className="flex @md:flex-row flex-col @md:items-start @md:justify-between gap-5">
        <div className="flex min-w-0 flex-col gap-4">
          <TileTitle>Total supply</TileTitle>
          <div>
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span className={TYPE.hero}>{formatEth(last.totalSupply)}</span>
              <span className={cn(TYPE.unit, '@xl:text-label-value-16')}>
                ETH
              </span>
            </div>
            <div className={cn(TYPE.label, 'mt-2.5')}>
              End of {formatTimestamp(last.timestamp)} UTC
            </div>
          </div>
        </div>
        <div className="grid @md:grid-cols-1 grid-cols-2 gap-x-6 @md:gap-y-4 @md:text-right">
          {netIssuance.map(({ label, rate }) => (
            <Figure
              key={label}
              label={label}
              value={formatSignedShare(rate)}
              unit="/ yr"
              className="@md:[&>div]:justify-end"
            />
          ))}
        </div>
      </div>
      <SupplyChart days={days} />
    </Tile>
  )
}

function SupplyChart({ days }: { days: EthSupplyDay[] }) {
  const [plot, onPlotRect] = usePlotRect()
  const first = days[0]
  const last = days.at(-1)
  const upgrades =
    first && last
      ? NETWORK_UPGRADES.filter(
          (u) =>
            u.timestamp >= first.timestamp && u.timestamp <= last.timestamp,
        )
      : []

  return (
    <TileChart className="min-h-[260px]">
      <ChartContainer
        meta={META}
        data={days}
        isPlaceholderData={false}
        size="fill"
      >
        <TimeSeriesChart
          data={days}
          series={[{ key: 'totalSupply', stroke: COLORS.issuance }]}
          ariaLabel="Total supply"
          margin={
            upgrades.length > 0 ? { top: flagsHeight(FLAG_LANES) } : undefined
          }
          yAxis={{ domain: 'auto', format: formatSupplyTick }}
          onPlotRect={onPlotRect}
          referenceDots={
            last && [
              {
                x: last.timestamp,
                y: last.totalSupply,
                r: 4,
                fill: COLORS.issuance,
                stroke: 'var(--surface-primary)',
                strokeWidth: 2,
              },
            ]
          }
          renderTooltip={(row) => <SupplyTooltip row={row} />}
        />
        {plot && first && last && upgrades.length > 0 && (
          <ChartUpgradeOverlay
            upgrades={upgrades}
            plot={plot}
            domain={[first.timestamp, last.timestamp]}
            lanes={FLAG_LANES}
          />
        )}
      </ChartContainer>
    </TileChart>
  )
}

function SupplyTooltip({ row }: { row: EthSupplyDay }) {
  return (
    <ChartTooltipWrapper>
      <ChartTooltipTitle className="mb-3">
        {formatTimestamp(row.timestamp)}
      </ChartTooltipTitle>
      <div className="flex flex-col gap-2">
        <ChartTooltipRow name="totalSupply">
          <ChartTooltipValue
            value={row.totalSupply}
            format={(v) => `${formatEth(v)} ETH`}
          />
        </ChartTooltipRow>
        <TooltipRow label="Net that day">
          <ChartTooltipValue
            value={row.issuance - row.burn}
            format={(v) => `${formatSignedEth(v)} ETH`}
          />
        </TooltipRow>
      </div>
    </ChartTooltipWrapper>
  )
}

/** 120.5M · 120.52M · 120.515M: the digits that tell the ticks apart. */
function formatSupplyTick(value: number) {
  return `${(value / 1e6).toFixed(3)}M`
}
