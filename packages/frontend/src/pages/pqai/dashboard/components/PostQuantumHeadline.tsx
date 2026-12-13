import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { VerticalSeparator } from '~/components/core/VerticalSeparator'
import type {
  PostQuantumMigratedEntry,
  PostQuantumSummary,
} from '~/server/features/post-quantum/getPostQuantumPageData'
import { formatTimestamp } from '~/utils/dates'
import {
  POST_QUANTUM_KIND_COLORS,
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

const LABEL = 'font-semibold text-label-value-12 text-primary uppercase'

/** Compact horizontal summary strip matching ETHBEAT summary pages:
 *  affected projects, migrated count, and a 100% stacked bar of affected contracts. */
export function PostQuantumHeadline({
  summary,
  migrated,
}: {
  summary: PostQuantumSummary
  migrated: PostQuantumMigratedEntry[]
}) {
  const total =
    summary.contracts.notUpgradeable +
    summary.contracts.upgradeable +
    summary.contracts.safe
  const safeTotal = Math.max(total, 1)
  const everAffected = summary.affectedProjects + summary.migratedProjects

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
        <div className="flex items-start gap-6 lg:shrink-0">
          <div className="flex flex-col gap-1">
            <span className={LABEL}>Affected projects</span>
            <Tooltip>
              <TooltipTrigger className="flex items-baseline gap-1.5 text-left">
                <span className="font-bold text-heading-24 tabular-nums leading-none">
                  {summary.affectedProjects}
                </span>
                <span className="text-label-value-13 text-secondary underline decoration-dotted underline-offset-4">
                  of {summary.reviewedProjects} reviewed
                </span>
              </TooltipTrigger>
              <TooltipContent className="max-w-[280px]">
                {summary.reviewedProjects} of {summary.trackedProjects}{' '}
                ETHBEAT-listed projects have been reviewed so far.
                {summary.reviewedProjects < summary.trackedProjects
                  ? ' Unreviewed projects are not counted as unaffected.'
                  : ''}
              </TooltipContent>
            </Tooltip>
          </div>
          <VerticalSeparator className="h-10 self-center" />
          <div className="flex flex-col gap-1">
            <span className={LABEL}>Migrated</span>
            <Tooltip>
              <TooltipTrigger className="flex items-baseline gap-1.5 text-left">
                <span className="font-bold text-heading-24 tabular-nums leading-none">
                  {migrated.length}
                </span>
                <span className="text-label-value-13 text-secondary">
                  of {everAffected}
                </span>
              </TooltipTrigger>
              <TooltipContent className="max-w-[280px]">
                {migrated.length === 0
                  ? 'No project has replaced its non-post-quantum contract cryptography yet. Projects that do will appear here.'
                  : 'Projects that were tracked here and now have no affected contracts left.'}
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        <HorizontalSeparator className="lg:hidden" />
        <VerticalSeparator className="h-10 self-center max-lg:hidden" />

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-baseline gap-2">
            <span className={LABEL}>Affected contracts</span>
            <span className="font-bold text-label-value-14 tabular-nums">
              {total}
            </span>
          </div>
          <div
            className="flex h-2.5 w-full gap-px overflow-hidden rounded-sm bg-surface-secondary"
            role="img"
            aria-label={`Affected contracts (${total}): ${KINDS.map((k) => `${k.label} ${summary.contracts[k.key]}`).join(', ')}`}
          >
            {KINDS.map((kind) => {
              const count = summary.contracts[kind.key]
              if (count === 0) return null
              return (
                <div
                  key={kind.key}
                  className="h-full min-w-0.5"
                  style={{
                    width: `${(count / safeTotal) * 100}%`,
                    background: kind.color,
                  }}
                  title={`${kind.label}: ${count} (${formatShare(count, total)})`}
                />
              )
            })}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-label-value-13">
            {KINDS.map((kind) => {
              const count = summary.contracts[kind.key]
              return (
                <Tooltip key={kind.key}>
                  <TooltipTrigger className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden
                      className="size-2.5 shrink-0 rounded-[2px]"
                      style={{ background: kind.color }}
                    />
                    <span className="underline decoration-dotted underline-offset-4">
                      {kind.label}
                    </span>
                    <span className="font-semibold tabular-nums">{count}</span>
                    <span className="text-secondary tabular-nums">
                      ({formatShare(count, total)})
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>
                    {POST_QUANTUM_KIND_TOOLTIPS[kind.key]}
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </div>
        </div>
      </div>

      {migrated.length > 0 && (
        <>
          <HorizontalSeparator />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className={LABEL}>Migrated projects</span>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {migrated.map((project) => (
                <li key={project.slug} className="flex items-center gap-2">
                  <img
                    src={project.icon}
                    width={18}
                    height={18}
                    alt={`${project.name} logo`}
                  />
                  {project.href ? (
                    <a className="font-semibold underline" href={project.href}>
                      {project.name}
                    </a>
                  ) : (
                    <span className="font-semibold">{project.name}</span>
                  )}
                  <span className="text-label-value-13 text-secondary">
                    {formatTimestamp(project.migratedAt)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}

function formatShare(count: number, total: number) {
  return total === 0 ? '0%' : `${((count / total) * 100).toFixed(1)}%`
}
