import { ChartDataIndicator } from '~/components/core/chart/ChartDataIndicator'
import type { WindowSummary } from '~/server/features/eth-supply/supplyWindow'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { formatEth, formatSignedEthMillions } from '~/utils/economicsFormat'
import { formatShare } from '~/utils/formatShare'
import { COLORS } from './economics'
import { Figure, Tile, type TileArea, TYPE } from './ui'

const RING = 88
const STROKE = 10
const ISSUANCE_OPACITY = 0.25

/**
 * The window's issuance as a full ring and its burn as an arc over it, so
 * the share of the issuance the burn offset reads as the arc's length. A
 * burn larger than the issuance laps onto an inner ring.
 */
export function OffsetTile({
  area,
  summary,
  rangeLabel,
}: {
  area: TileArea
  summary: WindowSummary
  rangeLabel: string
}) {
  const share = summary.burnOffset
  const r = (RING - STROKE) / 2
  const inner = r - STROKE + 1
  const circumference = 2 * Math.PI * r
  const firstLap = Math.min(1, share)
  const secondLap = Math.min(1, Math.max(0, share - 1))

  return (
    <Tile area={area} title="Burn offset" meta={rangeLabel}>
      <div className="flex items-center justify-between gap-4">
        <Figure value={formatShare(share)} sub="of issuance burned" />
        <svg
          width={RING}
          height={RING}
          viewBox={`0 0 ${RING} ${RING}`}
          role="img"
          aria-label={`Burn offset ${formatShare(share)} of issuance`}
          className="-rotate-90 shrink-0"
        >
          <circle
            cx={RING / 2}
            cy={RING / 2}
            r={r}
            fill="none"
            stroke={COLORS.issuance}
            strokeOpacity={ISSUANCE_OPACITY}
            strokeWidth={STROKE}
          />
          {firstLap > 0 && (
            <circle
              cx={RING / 2}
              cy={RING / 2}
              r={r}
              fill="none"
              stroke={COLORS.burn}
              strokeWidth={STROKE}
              strokeLinecap={firstLap < 1 ? 'round' : 'butt'}
              strokeDasharray={`${firstLap * circumference} ${circumference}`}
            />
          )}
          {secondLap > 0 && (
            <circle
              cx={RING / 2}
              cy={RING / 2}
              r={inner}
              fill="none"
              stroke={COLORS.burn}
              strokeWidth={4}
              strokeLinecap="round"
              strokeDasharray={`${secondLap * 2 * Math.PI * inner} ${2 * Math.PI * inner}`}
            />
          )}
        </svg>
      </div>
      <dl className="mt-auto flex flex-col gap-2.5">
        <Line
          label="Issued"
          value={formatSignedEthMillions(summary.issued)}
          color={COLORS.issuance}
          opacity={ISSUANCE_OPACITY}
        />
        <Line
          label="Burned"
          value={formatSignedEthMillions(-summary.burned)}
          color={COLORS.burn}
        />
        <div className="border-divider border-t pt-2.5">
          <Line
            label="Net"
            value={formatSignedEthMillions(summary.net)}
            strong
          />
        </div>
      </dl>
    </Tile>
  )
}

function Line({
  label,
  value,
  color,
  opacity,
  strong,
}: {
  label: string
  value: string
  color?: string
  opacity?: number
  strong?: boolean
}) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="flex items-center gap-1.5 font-medium text-label-value-14 text-primary">
        {color && (
          <span style={{ opacity }}>
            <ChartDataIndicator
              type={{ shape: 'square' }}
              backgroundColor={color}
            />
          </span>
        )}
        {label}
      </dt>
      <dd
        className={cn(
          TYPE.value,
          'whitespace-nowrap',
          strong && 'font-semibold',
        )}
      >
        {value} <span className="text-secondary">ETH</span>
      </dd>
    </div>
  )
}

/** The window's average burn per day, with per hour and minute under it. */
export function BurnRateTile({
  area,
  summary,
  rangeLabel,
}: {
  area: TileArea
  summary: WindowSummary
  rangeLabel: string
}) {
  const perDay = summary.burnPerDay
  return (
    <Tile area={area} title="Burn rate" meta={`average, ${rangeLabel}`}>
      <Figure
        value={formatEth(perDay)}
        unit="ETH / day"
        sub={`${formatEth(perDay / 24)} ETH / hour${DOT_SEPARATOR}${formatEth(perDay / 1440)} ETH / min`}
      />
    </Tile>
  )
}
