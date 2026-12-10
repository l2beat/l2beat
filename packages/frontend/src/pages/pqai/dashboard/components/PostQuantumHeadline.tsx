import type { ChartMeta } from '~/components/core/chart/ChartContext'
import { DonutChart } from '~/components/core/chart/DonutChart'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { VerticalSeparator } from '~/components/core/VerticalSeparator'
import type { PostQuantumSummary } from '~/server/features/post-quantum/getPostQuantumPageData'
import { cn } from '~/utils/cn'
import {
  POST_QUANTUM_KIND_COLORS,
  POST_QUANTUM_KIND_COLORS_CLASS,
  POST_QUANTUM_KIND_LABELS,
  POST_QUANTUM_KIND_TOOLTIPS,
} from '../postQuantumConstants'

const KINDS = (['notUpgradeable', 'upgradeable', 'safe'] as const).map(
  (key) => ({
    key,
    label: POST_QUANTUM_KIND_LABELS[key],
    color: POST_QUANTUM_KIND_COLORS[key],
  }),
)

const chartMeta = Object.fromEntries(
  KINDS.map((kind) => [
    kind.label,
    {
      label: kind.label,
      color: kind.color,
      indicatorType: { shape: 'square' },
    },
  ]),
) as ChartMeta

const LABEL = 'font-semibold text-xs uppercase'

export function PostQuantumHeadline({
  summary,
}: {
  summary: PostQuantumSummary
}) {
  const total =
    summary.contracts.notUpgradeable +
    summary.contracts.upgradeable +
    summary.contracts.safe

  return (
    <div
      className={cn(
        'flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6',
        POST_QUANTUM_KIND_COLORS_CLASS,
      )}
    >
      <div className="flex flex-col gap-1 lg:w-44 lg:shrink-0">
        <div className={LABEL}>Affected projects</div>
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-bold text-[40px] leading-none">
            {summary.affectedProjects}
          </span>
          <span className="text-base">
            of {summary.trackedProjects} ETHBEAT-tracked projects
          </span>
        </div>
      </div>
      <HorizontalSeparator className="lg:hidden" />
      <VerticalSeparator className="h-auto self-stretch max-lg:hidden" />
      <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
        <div className="flex flex-col gap-4">
          <div className={LABEL}>Affected contracts</div>
          <div className="flex justify-center">
            <DonutChart
              ariaLabel="Affected contracts by the redeploys a fix needs"
              meta={chartMeta}
              data={KINDS.map((kind) => ({
                name: kind.label,
                value: summary.contracts[kind.key],
              }))}
              className="aspect-square h-41 min-h-41"
              innerRadius={56}
              outerRadius={82}
              formatValue={(value) => String(value)}
              centerLabel={{ lines: ['Contracts'], value: total }}
            />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2 sm:max-w-sm">
          {KINDS.map((kind) => (
            <div key={kind.key} className="flex items-center gap-2 text-sm">
              <span
                aria-hidden
                className="size-3 shrink-0 rounded"
                style={{ background: kind.color }}
              />
              <Tooltip>
                <TooltipTrigger className="flex-1 whitespace-nowrap text-left underline decoration-dotted underline-offset-4">
                  {kind.label}
                </TooltipTrigger>
                <TooltipContent>
                  {POST_QUANTUM_KIND_TOOLTIPS[kind.key]}
                </TooltipContent>
              </Tooltip>
              <span className="font-bold">{summary.contracts[kind.key]}</span>
              <span className="w-13 text-right">
                {formatShare(summary.contracts[kind.key], total)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function formatShare(count: number, total: number) {
  return total === 0 ? '0%' : `${((count / total) * 100).toFixed(1)}%`
}
