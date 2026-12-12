import { formatCurrency } from '@l2beat/shared-pure'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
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
import { type ChartRange, rangeToResolution } from '~/utils/range/range'

const MILESTONES = [POST_QUANTUM_MILESTONE, BN254_ADVISORY_MILESTONE]

type Scope = 'all' | PostQuantumCategory

export function PostQuantumTvsChart({
  range,
  rangeLabel,
  categories,
}: {
  range: ChartRange
  /** Written after the change, e.g. "1y". */
  rangeLabel: string
  /** The categories with value to show, each one a view of its projects. */
  categories: PostQuantumCategory[]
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

  return (
    <div className="flex flex-col gap-3">
      <ChartCardHeader
        title="Value secured"
        // The switch already names the type shown.
        subtitle="affected projects"
        accessory={
          <>
            {categories.length > 1 && (
              <RadioGroup
                name="postQuantumTvsScope"
                aria-label="Break value secured down by"
                // As tall as the title, so the header matches the card beside it.
                className="-my-1"
                value={scope}
                onValueChange={(value) => setScope(value as Scope)}
              >
                <RadioGroupItem value="all">All</RadioGroupItem>
                {categories.map((category) => (
                  <RadioGroupItem key={category} value={category}>
                    {POST_QUANTUM_CATEGORY_LABELS[category]}
                  </RadioGroupItem>
                ))}
              </RadioGroup>
            )}
            <Tooltip>
              <TooltipTrigger aria-label="About this chart">
                <InfoIcon className="size-4 fill-link" />
              </TooltipTrigger>
              <TooltipContent className="max-w-[300px]">
                {POST_QUANTUM_TVS_DISCLAIMER}
              </TooltipContent>
            </Tooltip>
          </>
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
        ariaLabel={
          scope === 'all'
            ? 'Value secured by affected projects, by type'
            : `Value secured by affected ${POST_QUANTUM_CATEGORY_LABELS[scope]} projects`
        }
      />
    </div>
  )
}

/** The summed value at the first and last synced points. */
function getTotals(data: PostQuantumTvsChartData | undefined) {
  const synced = data?.chart.filter((point) => point[1] !== null) ?? []
  const sum = (values: Record<string, number> | null | undefined) =>
    values ? Object.values(values).reduce((a, b) => a + b, 0) : undefined
  return { oldest: sum(synced.at(0)?.[1]), newest: sum(synced.at(-1)?.[1]) }
}
