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
import {
  ChartUpgradeOverlay,
  flagsHeight,
  usePlotRect,
} from '~/components/core/chart/ChartUpgradeOverlay'
import { TimeSeriesChart } from '~/components/core/chart/TimeSeriesChart'
import { TooltipRow } from '~/components/core/tooltip/TooltipParts'
import { getSupplyAtEnd } from '~/server/features/eth-supply/supplyWindow'
import type { EthSupplyDay } from '~/server/features/eth-supply/types'
import { NETWORK_UPGRADES } from '~/server/features/ethereum/networkUpgrades'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { formatEth, formatSignedEth } from '~/utils/economicsFormat'
import { formatSignedShare } from '~/utils/formatShare'
import { COLORS } from './economics'
import { Figure, Tile, type TileArea, TileChart, TileTitle, TYPE } from './ui'

const TITLE = 'Total supply'

const META = {
  supply: {
    label: TITLE,
    color: COLORS.issuance,
    indicatorType: { shape: 'line' },
  },
} satisfies ChartMeta

const FLAG_LANES = 2

const UPGRADES = NETWORK_UPGRADES.map((u) => ({ ...u, labelled: true }))

/** The supply at an instant, and the net of the day that starts there */
interface SupplyPoint {
  timestamp: number
  supply: number
  /** Undefined at the last day's end, where no day starts */
  net: number | undefined
}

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
    <Tile area={area} title={TITLE} ownHeading className="gap-5">
      <div className="flex @md:flex-row flex-col @md:items-start @md:justify-between gap-5">
        <div className="flex min-w-0 flex-col gap-4">
          <TileTitle>{TITLE}</TileTitle>
          <div>
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span className={TYPE.hero}>
                {formatEth(getSupplyAtEnd(last))}
              </span>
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
  const points = useMemo(() => toSupplyPoints(days), [days])
  const first = points[0]
  const last = points.at(-1)
  const upgrades =
    first && last
      ? UPGRADES.filter(
          (u) =>
            u.timestamp >= first.timestamp && u.timestamp <= last.timestamp,
        )
      : []

  return (
    <TileChart className="min-h-[260px]">
      <ChartContainer
        meta={META}
        data={points}
        isPlaceholderData={false}
        size="fill"
      >
        <TimeSeriesChart
          data={points}
          series={[{ key: 'supply', stroke: COLORS.issuance }]}
          ariaLabel={TITLE}
          margin={
            upgrades.length > 0 ? { top: flagsHeight(FLAG_LANES) } : undefined
          }
          yAxis={{ domain: 'auto', format: formatSupplyTick }}
          onPlotRect={onPlotRect}
          referenceDots={
            last && [
              {
                x: last.timestamp,
                y: last.supply,
                r: 4,
                fill: COLORS.issuance,
                stroke: 'var(--surface-primary)',
                strokeWidth: 2,
              },
            ]
          }
          renderTooltip={(row) => <SupplyTooltip row={row} />}
        />
        {plot && upgrades.length > 0 && (
          <ChartUpgradeOverlay
            upgrades={upgrades}
            plot={plot}
            lanes={FLAG_LANES}
          />
        )}
      </ChartContainer>
    </TileChart>
  )
}

/** Each day's start, and the last day's end */
function toSupplyPoints(days: EthSupplyDay[]): SupplyPoint[] {
  const points: SupplyPoint[] = days.map((d) => ({
    timestamp: d.timestamp,
    supply: d.supplyAtStart,
    net: d.issuance - d.burn,
  }))
  const last = days.at(-1)
  if (last) {
    points.push({
      timestamp: last.timestamp + UnixTime.DAY,
      supply: getSupplyAtEnd(last),
      net: undefined,
    })
  }
  return points
}

function SupplyTooltip({ row }: { row: SupplyPoint }) {
  return (
    <ChartTooltipWrapper>
      <ChartTooltipTitle className="mb-3">
        {row.net === undefined
          ? `End of ${formatTimestamp(row.timestamp - UnixTime.DAY)} UTC`
          : `Start of ${formatTimestamp(row.timestamp)} UTC`}
      </ChartTooltipTitle>
      <div className="flex flex-col gap-2">
        <ChartTooltipRow name="supply">
          <ChartTooltipValue
            value={row.supply}
            format={(v) => `${formatEth(v)} ETH`}
          />
        </ChartTooltipRow>
        {row.net !== undefined && (
          <TooltipRow label="Net that day">
            <ChartTooltipValue
              value={row.net}
              format={(v) => `${formatSignedEth(v)} ETH`}
            />
          </TooltipRow>
        )}
      </div>
    </ChartTooltipWrapper>
  )
}

/** 120.5M · 120.52M · 120.515M: the digits that tell the ticks apart. */
function formatSupplyTick(value: number) {
  return `${(value / 1e6).toFixed(3)}M`
}
