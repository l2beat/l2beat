import type { Milestone } from '@l2beat/config'
import { formatInteger } from '@l2beat/shared-pure'
import { Fragment, useMemo, useState } from 'react'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import {
  type ChartInteractiveLegend,
  type ChartMeta,
  type ChartProject,
  useChart,
} from '~/components/core/chart/ChartContext'
import { ChartDataIndicator } from '~/components/core/chart/ChartDataIndicator'
import { ChartLegendToggleAll } from '~/components/core/chart/ChartLegendToggleAll'
import {
  ChartTooltipRow,
  ChartTooltipRows,
  ChartTooltipTitle,
  ChartTooltipWrapper,
  getTooltipEntries,
} from '~/components/core/chart/ChartTooltip'
import { useChartDataKeys } from '~/components/core/chart/hooks/useChartDataKeys'
import {
  type ChartSeries,
  TimeSeriesChart,
} from '~/components/core/chart/TimeSeriesChart'
import type { PrivacyAnonymitySetChartResponse } from '~/server/features/privacy/getPrivacyAnonymitySetChart'
import { formatSnapshotTimestamp } from '~/utils/dates'

export type AnonymitySetMode = 'today' | 'compare' | 'elliptic-curve-break'

const COLORS = [
  'var(--chart-emerald)',
  'var(--chart-pink)',
  'var(--chart-cyan)',
  'var(--chart-yellow)',
  'var(--chart-sky)',
  'var(--chart-fuchsia)',
  'var(--chart-lime)',
  'var(--chart-orange)',
  'var(--chart-stacked-blue)',
  'var(--chart-yellow-lime)',
  'var(--chart-stacked-purple)',
]

const BROKEN_SUFFIX = ':ec-break'
const BAND_SUFFIX = ':ec-band'
const brokenKey = (id: string) => `${id}${BROKEN_SUFFIX}`
const bandKey = (id: string) => `${id}${BAND_SUFFIX}`

type Series = PrivacyAnonymitySetChartResponse['series'][number]
type Point = [number, ...number[]]
type ChartPoint = { timestamp: number } & Record<string, number>

type Props = {
  data: Point[] | undefined
  ellipticCurveBreakData?: Point[]
  mode?: AnonymitySetMode
  series: Series[] | undefined
  isLoading: boolean
  isPlaceholderData: boolean
  project: ChartProject
} & (
  | { type: 'history'; milestones: Milestone[]; syncedUntil?: number }
  | { type: 'holding-duration'; durationLabel: string }
)

export function PrivacyAnonymitySetChart(props: Props) {
  const {
    data,
    ellipticCurveBreakData,
    mode = 'today',
    series = [],
    isLoading,
    isPlaceholderData,
    project,
  } = props
  const hasBreakScenario = ellipticCurveBreakData !== undefined
  const [hoveredKey, setHoveredKey] = useState<string | undefined>(undefined)
  const meta = useMemo(() => getChartMeta(series, mode), [series, mode])
  // Project the active single-line mode directly onto `item.id` so
  // TimeSeriesChart's `usePlotted` recomputes whenever `mode` changes.
  const chartData = useMemo(
    () => buildChartData(data, ellipticCurveBreakData, series, mode),
    [data, ellipticCurveBreakData, mode, series],
  )
  const { dataKeys, toggleDataKey, showAllSelected, toggleAllDataKeys } =
    useChartDataKeys(meta)
  const interactiveLegend: ChartInteractiveLegend = useMemo(
    () => ({
      dataKeys,
      onItemClick: toggleDataKey,
      ...(hasBreakScenario && { onItemHover: setHoveredKey }),
    }),
    [dataKeys, toggleDataKey, hasBreakScenario],
  )
  const chartSeries = useMemo(
    () =>
      buildChartSeries(
        series,
        meta,
        mode,
        dataKeys,
        hasBreakScenario ? hoveredKey : undefined,
      ),
    [series, meta, mode, dataKeys, hasBreakScenario, hoveredKey],
  )
  const formatTooltipTitle =
    props.type === 'history'
      ? (timestamp: number) => formatSnapshotTimestamp(timestamp, 'day')
      : (days: number) => `${days}-day ${props.durationLabel}`
  const hasData = (chartData?.length ?? 0) > 1 && series.length > 0

  return (
    <ChartContainer
      isPlaceholderData={isPlaceholderData}
      data={chartData}
      meta={meta}
      isLoading={isLoading}
      project={project}
      milestones={props.type === 'history' ? props.milestones : undefined}
      interactiveLegend={interactiveLegend}
      legend
      legendLeading={
        hasBreakScenario && series.length > 4 ? (
          <ChartLegendToggleAll
            showAllSelected={showAllSelected}
            onToggleAll={toggleAllDataKeys}
          />
        ) : undefined
      }
      legendSecondary={
        mode === 'compare' && hasData ? (
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-medium text-2xs text-primary leading-none">
            <span className="inline-flex items-center gap-1.5">
              <ChartDataIndicator
                type={{ shape: 'line' }}
                backgroundColor="var(--secondary)"
              />
              Today
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ChartDataIndicator
                type={{ shape: 'line', strokeDasharray: '5 2' }}
                backgroundColor="var(--secondary)"
              />
              If elliptic curves break
            </span>
          </div>
        ) : undefined
      }
    >
      <TimeSeriesChart
        data={chartData}
        ariaLabel="Anonymity set"
        series={chartSeries}
        syncedUntil={props.type === 'history' ? props.syncedUntil : undefined}
        yAxis={{
          domain: 'zero',
          integer: true,
          format: formatInteger,
        }}
        xAxis={
          props.type === 'holding-duration'
            ? {
                // No 7d: it sits on the plot's left edge and would overflow.
                ticks: [30, 90, 180, 365],
                format: (value) => `${value}d`,
              }
            : undefined
        }
        renderTooltip={(row, keys) => (
          <AnonymitySetTooltip
            row={row}
            keys={keys}
            mode={mode}
            formatTitle={formatTooltipTitle}
          />
        )}
      />
    </ChartContainer>
  )
}

export function buildChartData(
  data: Point[] | undefined,
  ellipticCurveBreakData: Point[] | undefined,
  series: Series[],
  mode: AnonymitySetMode,
): ChartPoint[] | undefined {
  return data?.map(([timestamp, ...values], rowIndex) => {
    const point: ChartPoint = { timestamp }
    const brokenRow = ellipticCurveBreakData?.[rowIndex]
    for (const [index, item] of series.entries()) {
      const todayValue = values[index] ?? 0
      const brokenValue = brokenRow?.[index + 1] ?? 0
      point[item.id] =
        mode === 'elliptic-curve-break' && brokenRow !== undefined
          ? brokenValue
          : todayValue
      if (brokenRow !== undefined) {
        point[brokenKey(item.id)] = brokenValue
      }
    }
    return point
  })
}

export function buildChartSeries(
  series: Series[],
  meta: ChartMeta,
  mode: AnonymitySetMode,
  dataKeys: string[],
  hoveredKey: string | undefined,
): ChartSeries<string, ChartPoint>[] {
  const selected = new Set(dataKeys)
  const activeHoveredKey =
    hoveredKey !== undefined && selected.has(hoveredKey)
      ? hoveredKey
      : undefined

  if (mode === 'today') {
    return series.map((item) => ({
      key: item.id,
      curve: 'monotone',
      stroke: meta[item.id]?.color,
      strokeWidth: 2,
      strokeOpacity:
        activeHoveredKey !== undefined && activeHoveredKey !== item.id
          ? 0.16
          : 1,
    }))
  }

  if (mode === 'elliptic-curve-break') {
    return series.map((item) => ({
      key: item.id,
      curve: 'monotone',
      stroke: meta[item.id]?.color,
      strokeWidth: 2,
      strokeDasharray: '5 4',
      strokeOpacity:
        activeHoveredKey !== undefined && activeHoveredKey !== item.id
          ? 0.16
          : 1,
    }))
  }

  const focusedKey =
    activeHoveredKey ?? (dataKeys.length === 1 ? dataKeys[0] : undefined)
  const result: ChartSeries<string, ChartPoint>[] = []

  if (focusedKey !== undefined) {
    const color = meta[focusedKey]?.color
    if (color !== undefined) {
      result.push({
        key: bandKey(focusedKey),
        value: (row) => row[focusedKey],
        value0: (row) => row[brokenKey(focusedKey)],
        curve: 'monotone',
        fill: color,
        fillOpacity: 0.13,
        activeDot: false,
      })
    }
  }

  for (const item of series) {
    const color = meta[item.id]?.color
    const isDimmed =
      activeHoveredKey !== undefined && activeHoveredKey !== item.id
    const isFocused = focusedKey === item.id

    if (selected.has(item.id)) {
      result.push({
        key: brokenKey(item.id),
        curve: 'monotone',
        stroke: color,
        strokeWidth: isFocused ? 2 : 1.75,
        strokeDasharray: '5 4',
        strokeOpacity: isDimmed ? 0.14 : isFocused ? 1 : 0.9,
      })
    }

    result.push({
      key: item.id,
      curve: 'monotone',
      stroke: color,
      strokeWidth: 2,
      strokeOpacity: isDimmed ? 0.16 : 1,
    })
  }

  return result
}

function getChartMeta(series: Series[], mode: AnonymitySetMode): ChartMeta {
  return Object.fromEntries(
    series.map((item, index) => [
      item.id,
      {
        label: <SeriesLabel iconUrl={item.iconUrl} text={item.label} />,
        legendLabel: (
          <SeriesLabel iconUrl={item.iconUrl} text={item.compactLabel} />
        ),
        color: COLORS[index % COLORS.length] ?? 'var(--chart-emerald)',
        indicatorType:
          mode === 'elliptic-curve-break'
            ? { shape: 'line' as const, strokeDasharray: '5 2' }
            : { shape: 'line' as const },
      },
    ]),
  )
}

function SeriesLabel({
  iconUrl,
  text,
}: {
  iconUrl: string | undefined
  text: string
}) {
  if (iconUrl === undefined) return text
  return (
    <span className="inline-flex items-center gap-1">
      <img
        src={iconUrl}
        alt=""
        width={14}
        height={14}
        className="size-3.5 shrink-0 rounded-full"
      />
      {text}
    </span>
  )
}

function AnonymitySetTooltip({
  row,
  keys,
  mode,
  formatTitle,
}: {
  row: ChartPoint
  keys: string[]
  mode: AnonymitySetMode
  formatTitle: (label: number) => string
}) {
  const { meta } = useChart()
  const poolKeys = keys.filter((key) => meta[key] !== undefined)

  if (mode === 'compare') {
    const entries = poolKeys
      .map((name) => ({
        name,
        today: row[name] ?? 0,
        broken: row[brokenKey(name)] ?? 0,
      }))
      .toSorted((a, b) => b.today - a.today)
    const activeEntries = entries.filter(
      (entry) => entry.today > 0 || entry.broken > 0,
    )
    const shownEntries = activeEntries.length > 0 ? activeEntries : entries
    const emptyCount = entries.length - shownEntries.length

    return (
      <ChartTooltipWrapper>
        <ChartTooltipTitle className="mb-2">
          {formatTitle(row.timestamp)}
        </ChartTooltipTitle>
        {/* Keyed by point, so each new point opens at its largest sets. */}
        <ChartTooltipRows key={row.timestamp}>
          <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-4 gap-y-1.5 tabular-nums">
            <span className="border-divider border-b pb-1 font-semibold text-2xs text-primary uppercase tracking-wide">
              Pool
            </span>
            <span className="border-divider border-b pb-1 text-right font-semibold text-2xs text-primary uppercase tracking-wide">
              Today
            </span>
            <span className="whitespace-nowrap border-divider border-b pb-1 text-right font-semibold text-2xs text-primary uppercase tracking-wide">
              If curves break
            </span>
            {shownEntries.map((entry) => {
              const config = meta[entry.name]
              if (!config) return null
              return (
                <Fragment key={entry.name}>
                  <span className="flex items-center gap-1.5 whitespace-nowrap font-medium text-label-value-14 text-primary">
                    <ChartDataIndicator
                      backgroundColor={config.color}
                      type={config.indicatorType}
                    />
                    {config.label}
                  </span>
                  <span className="text-right font-medium text-label-value-14 text-primary">
                    {formatInteger(entry.today)}
                  </span>
                  <span className="text-right font-medium text-label-value-14 text-primary">
                    {formatInteger(entry.broken)}
                  </span>
                </Fragment>
              )
            })}
          </div>
          {emptyCount > 0 && (
            <div className="pt-2 text-label-value-12 text-secondary">
              {emptyCount} {emptyCount === 1 ? 'pool' : 'pools'} with 0
              depositors
            </div>
          )}
        </ChartTooltipRows>
      </ChartTooltipWrapper>
    )
  }

  return (
    <ChartTooltipWrapper>
      <ChartTooltipTitle className="mb-2">
        {formatTitle(row.timestamp)}
      </ChartTooltipTitle>
      {/* Keyed by point, so each new point opens at its largest sets. */}
      <ChartTooltipRows key={row.timestamp} className="flex flex-col gap-2">
        {getTooltipEntries(row, poolKeys, { skipNull: true })
          .toSorted((a, b) => b.value - a.value)
          .map((entry) => {
            return (
              <ChartTooltipRow
                key={entry.name}
                name={entry.name}
                gap="gap-x-6"
                wrapLabel={false}
              >
                <span className="font-medium text-label-value-15 tabular-nums">
                  {formatInteger(entry.value)}
                </span>
              </ChartTooltipRow>
            )
          })}
      </ChartTooltipRows>
    </ChartTooltipWrapper>
  )
}
