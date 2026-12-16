import { formatCurrency } from '@l2beat/shared-pure'
import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import type { ChartMeta } from '~/components/core/chart/ChartContext'
import {
  ChartTooltipRow,
  ChartTooltipTitle,
  ChartTooltipValue,
  ChartTooltipWrapper,
} from '~/components/core/chart/ChartTooltip'
import { TimeSeriesChart } from '~/components/core/chart/TimeSeriesChart'
import { tinted } from '~/components/core/chart/tint'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { InfoIcon } from '~/icons/Info'
import {
  POST_QUANTUM_CATEGORY_LABELS,
  POST_QUANTUM_CHART_CLASS_NAME,
  POST_QUANTUM_MILESTONE,
  POST_QUANTUM_TVS_DISCLAIMER,
  type PostQuantumCategory,
} from '~/pages/pqai/dashboard/postQuantumConstants'
import { BN254_ADVISORY_MILESTONE } from '~/pages/privacy/bn254-flows/bn254Advisory'
import { PrivacyTvlBreakdownChart } from '~/pages/privacy/summary/components/PrivacyTvlBreakdownChart'
import type { PostQuantumTvsChartData } from '~/server/features/post-quantum/getPostQuantumTvsChart'
import { useTRPC } from '~/trpc/React'
import { formatSnapshotTimestamp } from '~/utils/dates'
import {
  type ChartRange,
  type ChartResolution,
  rangeToResolution,
} from '~/utils/range/range'
import { getPostQuantumTvsStats, sumValues } from '../getPostQuantumTvsStats'

const MILESTONES = [POST_QUANTUM_MILESTONE, BN254_ADVISORY_MILESTONE]

type Scope = 'all' | PostQuantumCategory

/** Per view, the affected projects and how many of them have tracked TVS. */
export type PostQuantumTvsCoverage = Record<
  Scope,
  { covered: number; affected: number }
>

export function PostQuantumTvsChart({
  range,
  categories,
  coverage,
}: {
  range: ChartRange
  /** The categories with value to show, each one a view of its projects. */
  categories: PostQuantumCategory[]
  coverage: PostQuantumTvsCoverage
}) {
  const trpc = useTRPC()
  const [scope, setScope] = useState<Scope>('all')
  const { data, isLoading, isPlaceholderData } = useQuery(
    trpc.tvs.postQuantumChart.queryOptions({
      range,
      category: scope === 'all' ? undefined : scope,
    }),
  )

  const series = useMemo(
    () =>
      data?.series.map((s) => ({ id: s.id, name: s.name, hasTvl: true })) ?? [],
    [data],
  )
  const chartData = useMemo(
    () =>
      data?.chart.map(
        ([timestamp, values]) =>
          [timestamp, values ?? {}] satisfies [
            number,
            Record<string, number | null>,
          ],
      ),
    [data],
  )
  const stats = getPostQuantumTvsStats(data?.chart ?? [])
  const { covered, affected } = coverage[scope]
  const subtitleText =
    covered < affected
      ? `${covered} of ${affected} affected projects`
      : `${affected} affected projects`
  const infoText = `${POST_QUANTUM_TVS_DISCLAIMER}.${
    covered < affected
      ? ` Covers the ${covered} of ${affected} affected projects with tracked TVS.`
      : ''
  } L2/L3 canonical overlap is counted once.`

  return (
    // Side by side, the header and the chart fill the card's shared rows.
    <div className="flex h-full flex-col gap-3 lg:contents">
      <ChartCardHeader
        className="lg:contents"
        title="Value secured"
        // Opposite the title, which stays the same in every view, so the
        // switch keeps its place when the view changes.
        accessory={
          categories.length > 1 && (
            <RadioGroup
              name="postQuantumTvsScope"
              aria-label="Break value secured down by"
              className="max-md:gap-0.5"
              value={scope}
              onValueChange={(value) => setScope(value as Scope)}
            >
              <RadioGroupItem value="all" className="max-md:px-1.5">
                All
              </RadioGroupItem>
              {categories.map((category) => (
                <RadioGroupItem
                  key={category}
                  value={category}
                  className="max-md:px-1.5"
                >
                  {POST_QUANTUM_CATEGORY_LABELS[category]}
                </RadioGroupItem>
              ))}
            </RadioGroup>
          )
        }
        meta={
          <span className="inline-flex items-center gap-1 text-label-value-13 text-secondary">
            {subtitleText}
            <Tooltip>
              <TooltipTrigger
                aria-label="About this chart"
                className="inline-flex"
              >
                <InfoIcon className="size-3.5 fill-link" />
              </TooltipTrigger>
              <TooltipContent className="max-w-[300px] whitespace-normal">
                {infoText}
              </TooltipContent>
            </Tooltip>
          </span>
        }
        value={stats && formatCurrency(stats.usd, 'usd')}
        change={stats?.change?.ratio}
        rangeLabel={stats?.change?.rangeLabel}
        isLoading={isLoading}
        isPlaceholderData={isPlaceholderData}
      />
      {/* At the card's foot, so its axis is level with the chart beside it
          whatever the two headers' heights. */}
      <div className="mt-auto lg:row-start-3">
        {scope === 'all' ? (
          <TotalChart
            data={data}
            isLoading={isLoading}
            isPlaceholderData={isPlaceholderData}
            resolution={rangeToResolution(range)}
          />
        ) : (
          <PrivacyTvlBreakdownChart
            // The legend keeps which series are shown, so a view with other
            // series starts afresh with all of them.
            key={series.map((s) => s.id).join()}
            data={chartData}
            projects={series}
            syncedUntil={data?.syncedUntil}
            isLoading={isLoading}
            isPlaceholderData={isPlaceholderData}
            resolution={rangeToResolution(range)}
            milestones={MILESTONES}
            ariaLabel={`Value secured by affected ${POST_QUANTUM_CATEGORY_LABELS[scope]} projects`}
            // The total's height, legend included, so the card keeps its size.
            className={POST_QUANTUM_CHART_CLASS_NAME}
            // Its hint's row would make the plot shorter than the one beside it.
            disableLegendOnboarding
          />
        )}
      </div>
    </div>
  )
}

const totalMeta = {
  value: {
    label: 'Value secured',
    color: 'var(--chart-pink)',
    indicatorType: { shape: 'line' },
  },
} satisfies ChartMeta

/** Every affected project's value as one line: the types are in the switch. */
function TotalChart({
  data,
  isLoading,
  isPlaceholderData,
  resolution,
}: {
  data: PostQuantumTvsChartData | undefined
  isLoading: boolean
  isPlaceholderData: boolean
  resolution: ChartResolution
}) {
  const chartData = useMemo(
    () =>
      data?.chart.map(([timestamp, values]) => ({
        timestamp,
        value: values === null ? null : sumValues(values),
      })),
    [data],
  )
  return (
    <ChartContainer
      isPlaceholderData={isPlaceholderData}
      meta={totalMeta}
      data={chartData}
      isLoading={isLoading}
      milestones={MILESTONES}
      className={POST_QUANTUM_CHART_CLASS_NAME}
      // As tall as the breakdowns' legends, so every view's plot is the
      // same height.
      legend
    >
      <TimeSeriesChart
        data={chartData}
        ariaLabel="Value secured by affected projects"
        series={[{ key: 'value', ...tinted(totalMeta.value.color) }]}
        yAxis={{
          domain: 'autoIfSingle',
          format: (value: number) => formatCurrency(value, 'usd'),
        }}
        syncedUntil={data?.syncedUntil}
        renderTooltip={(row) => (
          <ChartTooltipWrapper>
            <div className="flex w-45 flex-col gap-2">
              <ChartTooltipTitle>
                {formatSnapshotTimestamp(row.timestamp, resolution)}
              </ChartTooltipTitle>
              <ChartTooltipRow name="value" gap="gap-x-1">
                <ChartTooltipValue
                  value={row.value}
                  format={(value) => formatCurrency(value, 'usd')}
                />
              </ChartTooltipRow>
            </div>
          </ChartTooltipWrapper>
        )}
      />
    </ChartContainer>
  )
}
