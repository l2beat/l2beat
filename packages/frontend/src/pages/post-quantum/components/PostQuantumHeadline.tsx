import type { ChartMeta } from '~/components/core/chart/ChartContext'
import { DonutChart } from '~/components/core/chart/DonutChart'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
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
        'flex h-full flex-col gap-4',
        POST_QUANTUM_KIND_COLORS_CLASS,
      )}
    >
      <div className="flex flex-col gap-1">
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
      <HorizontalSeparator />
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
      <div className="flex flex-col gap-2">
        {KINDS.map((kind) => (
          <div key={kind.key} className="flex items-center gap-2 text-sm">
            <span
              aria-hidden
              className="size-3 shrink-0 rounded"
              style={{ background: kind.color }}
            />
            <Tooltip>
              <TooltipTrigger className="flex-1 text-left underline decoration-dotted underline-offset-4">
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
  )
}

function formatShare(count: number, total: number) {
  return total === 0 ? '0%' : `${((count / total) * 100).toFixed(1)}%`
}
