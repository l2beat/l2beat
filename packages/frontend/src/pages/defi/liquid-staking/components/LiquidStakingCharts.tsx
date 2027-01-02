import type { Milestone } from '@l2beat/config'
import {
  formatCurrency,
  formatNumber,
  formatNumberWithCommas,
} from '@l2beat/shared-pure'
import { scaleSymlog } from 'd3-scale'
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import {
  ChartRangeControls,
  type ChartRangeOptionValue,
  rangeToOption,
} from '~/components/core/chart/ChartRangeControls'
import { ChartTimeRange } from '~/components/core/chart/ChartTimeRange'
import { useChartQuery } from '~/components/core/chart/useChartQuery'
import {
  type ChartTimeRangeValue,
  getChartTimeRangeFromData,
} from '~/components/core/chart/utils/getChartTimeRangeFromData'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { useBreakpoint } from '~/hooks/useBreakpoint'
import { InfoIcon } from '~/icons/Info'
import type { LiquidStakingEntry } from '~/server/features/defi/liquid-staking/getLiquidStakingEntries'
import type { StakingCompanies } from '~/server/features/defi/liquid-staking/getStakingCompanies'
import type { CompleteTvlBreakdown } from '~/server/features/defi/liquid-staking/liquidStakingTvlBreakdown'
import { useTRPC } from '~/trpc/React'
import { cn } from '~/utils/cn'
import type { ChartRange } from '~/utils/range/range'
import { ALL_ROUTES_COST_OF_EXIT } from '../costOfExitDescription'
import type { HeatmapSeries } from '../costOfExitHeatmap'
import { formatDays, formatYield } from '../formatLiquidStaking'
import {
  COST_OF_EXIT_METRIC,
  ETH_STAKED_TITLE,
  formatEthStaked,
  formatMetricDate,
  YIELD_METRIC,
} from '../liquidStakingMetrics'
import { getProtocolMilestones } from '../liquidStakingMilestones'
import { getProjectColors } from '../projectColors'
import { CostOfExitHeatmap } from './CostOfExitHeatmap'
import {
  type LiquidStakingChartBackground,
  type LiquidStakingChartData,
  type LiquidStakingChartSeries,
  LiquidStakingLineChart,
} from './LiquidStakingLineChart'
import { LiquidStakingTvlChart } from './tvl/LiquidStakingTvlChart'

export type LiquidStakingChartProject = Pick<
  LiquidStakingEntry,
  'id' | 'name' | 'shortName' | 'icon'
>

const NETWORK_KEY = 'network'
/**
 * The cost of exit chart draws no higher than this, so a thin pool or a yield
 * near zero, at thousands of days, can't squash the other lines. The tooltip
 * keeps the real value.
 */
const MAX_DRAWN_DAYS = 365
const ETH_STAKED_KEY = 'ethStaked'

export const LIQUID_STAKING_RANGE_OPTIONS: {
  value: ChartRangeOptionValue
  label: string
}[] = [
  { value: '30d', label: '30D' },
  { value: '90d', label: '90D' },
  { value: '180d', label: '180D' },
  { value: '1y', label: '1Y' },
  { value: 'max', label: 'MAX' },
]

export function LiquidStakingCharts({
  projects,
  tvlLatest,
  stakingCompanies,
  defaultRange,
}: {
  projects: (LiquidStakingChartProject &
    Pick<
      LiquidStakingEntry,
      'risks' | 'hasTrackedExit' | 'hiddenInCharts' | 'milestones'
    >)[]
  tvlLatest: CompleteTvlBreakdown | undefined
  stakingCompanies: StakingCompanies | undefined
  defaultRange: ChartRange
}) {
  const [range, setRange] = useState<ChartRange>(defaultRange)
  const projectSeries = useMemo(() => getProjectSeries(projects), [projects])
  // As in the table, the protocols research hasn't reviewed start hidden,
  // and so do those their config hides.
  const hiddenKeys = useMemo(
    () =>
      projects
        .filter(
          (project) => project.risks === undefined || project.hiddenInCharts,
        )
        .map((project) => project.id),
    [projects],
  )
  // Marked with their protocol's icon, and shown while its line is.
  const milestones = useMemo(() => getProtocolMilestones(projects), [projects])
  const heatmapSeries = useMemo(
    () =>
      projects.map(
        (project): HeatmapSeries<ReactNode> => ({
          key: project.id,
          label: <ProjectLabel project={project} />,
          untracked: !project.hasTrackedExit,
        }),
      ),
    [projects],
  )
  const rangePreset = useMemo(
    () =>
      rangeToOption(
        range,
        LIQUID_STAKING_RANGE_OPTIONS.map((option) => option.value),
      ),
    [range],
  )

  return (
    <div className="flex flex-col">
      <RangeBar>
        <ChartRangeControls
          name="liquid-staking"
          value={range}
          setValue={setRange}
          options={LIQUID_STAKING_RANGE_OPTIONS}
          fullWidth
        />
      </RangeBar>
      {/* Isolated so the charts' loading and empty overlays (z-30, z-40)
          stay under the stuck range bar as they scroll beneath it. */}
      <div className="@container isolate">
        <div className="grid @4xl:grid-cols-2 max-md:divide-y max-md:divide-divider md:gap-4">
          <LiquidStakingTvlChart
            projects={projects}
            projectSeries={projectSeries}
            latest={tvlLatest}
            stakingCompanies={stakingCompanies}
            range={range}
            rangePreset={rangePreset}
          />
          <YieldChart
            projectSeries={projectSeries}
            hiddenKeys={hiddenKeys}
            range={range}
            milestones={milestones}
            frame={ChartCard}
          />
          <CostOfExitHeatmapCard series={heatmapSeries} range={range} />
        </div>
      </div>
    </div>
  )
}

/**
 * The range bar drives every chart below it, so it heads them. It sticks while
 * any chart is on screen, so readers can change the range without scrolling
 * back up. On phones it is a full-width strip in the cards' colour, as the
 * cards there span the screen too. Wider, only the options stick, floating at
 * the right, since a full-width band would hide the chart beside them. Stuck
 * over a card, they lift off it like a popover and move in to the card's
 * content edge, so they don't read as part of the card's corner.
 */
function RangeBar({ children }: { children: ReactNode }) {
  const breakpoint = useBreakpoint()
  const isPhone = breakpoint === 'xs' || breakpoint === 'sm'
  const ref = useRef<HTMLDivElement>(null)
  useMarkStuck(ref, breakpoint)
  return (
    <div
      ref={ref}
      className={cn(
        'sticky top-0 z-20 mt-4 border-divider border-b bg-surface-primary px-4 py-2',
        // The page description above ends in 12px of padding, so 4px more
        // gives 16px above the options, matching the 16px below.
        'md:top-4 md:mt-1 md:mb-4 md:w-max md:self-end md:border-0 md:bg-transparent md:p-0',
        // 24px is a card's side padding from md up. A margin, not a
        // translate: a transform here would become the containing block of
        // the calendar popover, which is fixed-positioned and not portalled,
        // and throw it off screen.
        'md:transition-[margin] md:duration-150 md:ease-out md:motion-reduce:transition-none md:data-stuck:mr-6',
        // Over a card, the track takes the in-card colour. Only the first
        // child is the track; the calendar popover mounts after it.
        'md:*:first:transition-colors md:*:first:duration-150 md:data-stuck:*:first:bg-surface-secondary',
        // The shadow fades in on its own layer, as fading opacity is cheaper
        // than animating a shadow. Whole, it darkens light cards too much;
        // dark mode keeps it whole for its hairline edge.
        'md:before:-z-10 md:before:pointer-events-none md:before:absolute md:before:inset-0 md:before:rounded-lg md:before:opacity-0 md:before:shadow-popover md:before:transition-opacity md:before:duration-150 md:data-stuck:before:opacity-60 md:dark:data-stuck:before:opacity-100',
        // The strip is card-coloured, so the options take a card's track.
        isPhone && 'primary-card',
      )}
    >
      {children}
    </div>
  )
}

/**
 * Sets `data-stuck` on a sticky element while it is pinned. The attribute is
 * toggled directly, so scrolling past the threshold never re-renders React.
 * The element's `top` can differ per breakpoint, so the observer is rebuilt
 * when the breakpoint changes.
 */
function useMarkStuck(
  ref: RefObject<HTMLElement | null>,
  breakpoint: ReturnType<typeof useBreakpoint>,
) {
  useEffect(() => {
    const element = ref.current
    if (!element || !breakpoint) return
    const stickyTop = Number.parseFloat(getComputedStyle(element).top) || 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        element.toggleAttribute(
          'data-stuck',
          entry.intersectionRatio < 1 &&
            entry.boundingClientRect.top <= stickyTop + 1,
        )
      },
      // Cut the root just below where the element pins, so pinning drops the
      // visible ratio under 1.
      { rootMargin: `-${stickyTop + 1}px 0px 0px 0px`, threshold: 1 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, breakpoint])
}

/** A line per project, each in its own colour. */
export function getProjectSeries(
  projects: LiquidStakingChartProject[],
): LiquidStakingChartSeries[] {
  const colorOf = getProjectColors(projects)
  return projects.map((project) => ({
    key: project.id,
    label: <ProjectLabel project={project} />,
    color: colorOf(project.id),
  }))
}

export interface LiquidStakingChartFrameProps {
  title: string
  /** What the chart measures and where the data comes from. */
  description: string
  timeRange: ChartTimeRangeValue
  isPlaceholderData: boolean
  children: ReactNode
}

interface ChartProps {
  projectSeries: LiquidStakingChartSeries[]
  /** Lines that start hidden; the legend shows them. */
  hiddenKeys?: string[]
  range: ChartRange
  /** Only this project's line, for its own page. */
  projectId?: string
  milestones?: Milestone[]
  /** Lays out the title, description and time range around the chart. */
  frame: (props: LiquidStakingChartFrameProps) => ReactNode
}

export function YieldChart({
  projectSeries,
  hiddenKeys,
  range,
  projectId,
  milestones,
  frame,
}: ChartProps) {
  const trpc = useTRPC()
  const { data, isLoading, isPlaceholderData } = useChartQuery(
    trpc.defi.liquidStakingYieldChart,
    { range, projectId },
  )

  const series = useMemo(
    () => [
      ...projectSeries,
      {
        key: NETWORK_KEY,
        label: 'Network average',
        color: 'var(--chart-ethereum)',
        dashed: true,
      },
    ],
    [projectSeries],
  )
  const chartData = useMemo<LiquidStakingChartData | undefined>(
    () =>
      withProjectValues(
        data?.map((point) => ({
          timestamp: point.timestamp,
          ...point.projects,
          [NETWORK_KEY]: point.network,
          [ETH_STAKED_KEY]: point.ethStaked,
        })),
        projectSeries,
      ),
    [data, projectSeries],
  )
  const ethStaked = useMemo<LiquidStakingChartBackground>(() => {
    const usd = new Map(
      data?.map((point) => [point.timestamp, point.ethStakedUsd]),
    )
    return {
      key: ETH_STAKED_KEY,
      label: ETH_STAKED_TITLE,
      color: 'var(--chart-ethereum-secondary)',
      formatAxisLabel: (value) => `${formatNumber(value, 0)} ETH`,
      formatTooltipValue: formatEthStaked,
      formatTooltipSubValue: (timestamp) => {
        const value = usd.get(timestamp)
        return value != null ? formatCurrency(value, 'usd') : undefined
      },
    }
  }, [data])

  return frame({
    title: 'Rate-implied yield',
    description: [
      YIELD_METRIC.tooltip,
      'Network average is the return of active Ethereum validators before any protocol fee: consensus rewards plus what proposers earn from blocks, over their balance, for the same 30 days.',
      'The shaded area is the ETH staked.',
    ].join(' '),
    timeRange: getChartTimeRangeFromData(chartData),
    isPlaceholderData,
    children: (
      <LiquidStakingLineChart
        series={series}
        data={chartData}
        isLoading={isLoading}
        isPlaceholderData={isPlaceholderData}
        ariaLabel="Rate-implied yield"
        hiddenKeys={hiddenKeys}
        milestones={milestones}
        formatYAxisLabel={(value) => formatYield(value, 1)}
        formatTooltipValue={(value) => formatYield(value, 2)}
        formatTooltipDate={(timestamp) =>
          formatMetricDate(YIELD_METRIC, timestamp)
        }
        background={ethStaked}
      />
    ),
  })
}

export function CostOfExitChart({
  projectSeries,
  hiddenKeys,
  range,
  projectId,
  milestones,
  description,
  frame,
}: ChartProps & { description: string }) {
  const trpc = useTRPC()
  const { data, isLoading, isPlaceholderData } = useChartQuery(
    trpc.defi.liquidStakingCostOfExitChart,
    { range, projectId },
  )

  const chartData = useMemo<LiquidStakingChartData | undefined>(
    () =>
      withProjectValues(
        data?.map((point) => ({
          timestamp: point.timestamp,
          ...capDays(point.projects),
        })),
        projectSeries,
      ),
    [data, projectSeries],
  )
  const pointsByTimestamp = useMemo(
    () => new Map(data?.map((point) => [point.timestamp, point])),
    [data],
  )

  return frame({
    title: 'Cost of exit',
    description,
    // A point is a day, so the range runs to the end of the last one.
    timeRange: getChartTimeRangeFromData(chartData, { bucket: 'day' }),
    isPlaceholderData,
    children: (
      <LiquidStakingLineChart
        series={projectSeries}
        data={chartData}
        isLoading={isLoading}
        isPlaceholderData={isPlaceholderData}
        ariaLabel="Cost of exit"
        hiddenKeys={hiddenKeys}
        milestones={milestones}
        // Exits range from free to a year, which a linear axis flattens
        // into the floor. The axis always spans that, so every tick shows.
        yAxis={{
          scale: scaleSymlog,
          domain: [0, MAX_DRAWN_DAYS],
          ticks: [0, 1, 10, 100, MAX_DRAWN_DAYS],
        }}
        formatYAxisLabel={(value) =>
          value >= MAX_DRAWN_DAYS
            ? `${MAX_DRAWN_DAYS}d+`
            : `${formatNumberWithCommas(value, { maximumFractionDigits: 0 })}d`
        }
        // ~ marks a value that counts requests still queued.
        formatTooltipValue={(value, key, timestamp) => {
          const point = pointsByTimestamp.get(timestamp)
          const days = point?.projects[key] ?? value
          return `${point?.estimated.includes(key) ? '~' : ''}${formatDays(days)}`
        }}
        formatTooltipDate={(timestamp) =>
          formatMetricDate(COST_OF_EXIT_METRIC, timestamp)
        }
      />
    ),
  })
}

/** At most MAX_DRAWN_DAYS, where the axis reads 365d+. */
function capDays(
  values: Record<string, number | null>,
): Record<string, number | null> {
  return Object.fromEntries(
    Object.entries(values).map(([key, days]) => [
      key,
      days === null ? null : Math.min(days, MAX_DRAWN_DAYS),
    ]),
  )
}

/**
 * Empty when no project has a value in the range, so the chart shows its
 * no-data state instead of empty axes (the API returns a row per day anyway).
 */
function withProjectValues(
  data: LiquidStakingChartData | undefined,
  projectSeries: LiquidStakingChartSeries[],
): LiquidStakingChartData | undefined {
  if (!data) return
  const hasValue = data.some((point) =>
    projectSeries.some((series) => point[series.key] != null),
  )
  return hasValue ? data : []
}

function CostOfExitHeatmapCard({
  series,
  range,
}: {
  series: HeatmapSeries<ReactNode>[]
  range: ChartRange
}) {
  const trpc = useTRPC()
  const { data, isLoading, isPlaceholderData } = useChartQuery(
    trpc.defi.liquidStakingCostOfExitChart,
    { range },
  )
  return (
    <ChartCard
      title="Cost of exit"
      description={ALL_ROUTES_COST_OF_EXIT.chart}
      // A cell is a day, so the range runs to the end of the last one.
      timeRange={getChartTimeRangeFromData(data, { bucket: 'day' })}
      isPlaceholderData={isPlaceholderData}
    >
      {/* As tall as the yield chart beside it, however many protocols: the
          rows scroll inside instead of growing the card. */}
      <div className="relative min-h-[228px] flex-1 2xl:min-h-[258px]">
        <CostOfExitHeatmap
          className="absolute inset-0"
          series={series}
          data={data}
          isLoading={isLoading}
          isPlaceholderData={isPlaceholderData}
        />
      </div>
    </ChartCard>
  )
}

function ChartCard({
  title,
  description,
  timeRange,
  isPlaceholderData,
  children,
}: LiquidStakingChartFrameProps) {
  return (
    // A column, so a body that fills the card's height can.
    <PrimaryCard className="flex flex-col">
      <ChartCardHeader
        title={title}
        subtitle={
          <Tooltip>
            <TooltipTrigger className="translate-y-px">
              <InfoIcon className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent>{description}</TooltipContent>
          </Tooltip>
        }
        meta={
          <ChartTimeRange
            timeRange={timeRange}
            isPlaceholderData={isPlaceholderData}
          />
        }
      />
      <div className="mt-4 flex flex-1 flex-col">{children}</div>
    </PrimaryCard>
  )
}

function ProjectLabel({ project }: { project: LiquidStakingChartProject }) {
  return (
    // The icon centres on the name's first line, by the swatch, when it wraps.
    <span className="inline-flex items-start gap-1">
      <span className="flex h-lh shrink-0 items-center">
        <img
          src={project.icon}
          alt=""
          width={14}
          height={14}
          className="size-3.5 rounded-full"
        />
      </span>
      <span>{project.shortName ?? project.name}</span>
    </span>
  )
}
