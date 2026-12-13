import { formatCurrency } from '@l2beat/shared-pure'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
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

const MILESTONES = [POST_QUANTUM_MILESTONE, BN254_ADVISORY_MILESTONE]

type Scope = 'all' | PostQuantumCategory

export function PostQuantumTvsChart({
  range,
  rangeLabel,
  categories,
  coveredProjects,
  affectedProjects,
}: {
  range: ChartRange
  /** Written after the change, e.g. "1y". */
  rangeLabel: string
  /** The categories with value to show, each one a view of its projects. */
  categories: PostQuantumCategory[]
  coveredProjects: number
  affectedProjects: number
}) {
  const trpc = useTRPC()
  const [scope, setScope] = useState<Scope>('all')
  const { data, isLoading, isPlaceholderData } = useQuery(
    trpc.tvs.postQuantumChart.queryOptions(
      { range, category: scope === 'all' ? undefined : scope },
      { placeholderData: keepPreviousData },
    ),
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
  const { oldest, newest } = getTotals(data)
  const subtitleText =
    scope === 'all' && coveredProjects < affectedProjects
      ? `${coveredProjects} of ${affectedProjects} affected projects`
      : 'affected projects'
  const infoText = `${POST_QUANTUM_TVS_DISCLAIMER}.${
    coveredProjects < affectedProjects
      ? ` Covers the ${coveredProjects} of ${affectedProjects} affected projects with tracked TVS.`
      : ''
  } L2/L3 canonical overlap is counted once.`

  return (
    <div className="flex flex-col gap-3">
      <ChartCardHeader
        title="Value secured"
        // The switch already names the type shown.
        subtitle={
          <span className="inline-flex items-center gap-1">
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
        subtitleBelowOnMobile
        accessory={
          categories.length > 1 && (
            <RadioGroup
              name="postQuantumTvsScope"
              aria-label="Break value secured down by"
              // As tall as the title, so the header matches the card beside it.
              // Tighter on phones, to fit beside the title.
              className="-my-1 max-md:gap-0.5"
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
        value={newest !== undefined ? formatCurrency(newest, 'usd') : undefined}
        change={
          newest !== undefined && oldest !== undefined && oldest > 0
            ? newest / oldest - 1
            : undefined
        }
        rangeLabel={rangeLabel}
        isLoading={isLoading}
        isPlaceholderData={isPlaceholderData}
      />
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
        />
      )}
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
        value: sumValues(values),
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
      clickableMilestones
      className="h-[172px] min-h-[172px] md:h-[196px] md:min-h-[196px] 2xl:h-[210px] 2xl:min-h-[210px]"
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

function sumValues(values: Record<string, number> | null | undefined) {
  return values ? Object.values(values).reduce((a, b) => a + b, 0) : null
}

/** The summed value at the first and last synced points. */
function getTotals(data: PostQuantumTvsChartData | undefined) {
  const synced = data?.chart.filter((point) => point[1] !== null) ?? []
  return {
    oldest: sumValues(synced.at(0)?.[1]) ?? undefined,
    newest: sumValues(synced.at(-1)?.[1]) ?? undefined,
  }
}
