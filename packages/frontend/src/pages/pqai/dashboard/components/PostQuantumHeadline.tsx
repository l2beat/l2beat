import { formatCurrency } from '@l2beat/shared-pure'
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
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { formatPercent } from '../formatShare'
import {
  POST_QUANTUM_ACTION_ORDER,
  POST_QUANTUM_KIND_COLORS,
  POST_QUANTUM_KIND_LABELS,
  POST_QUANTUM_KIND_TOOLTIPS,
  POST_QUANTUM_TIER_LABELS,
  POST_QUANTUM_TIER_TOOLTIPS,
} from '../postQuantumConstants'

const KINDS = POST_QUANTUM_ACTION_ORDER.map((key) => ({
  key,
  label: POST_QUANTUM_KIND_LABELS[key],
  tierLabel: POST_QUANTUM_TIER_LABELS[key],
  color: POST_QUANTUM_KIND_COLORS[key],
}))

const LABEL = 'font-semibold text-label-value-12 text-primary uppercase'

/** Compact horizontal summary strip matching ETHBEAT summary pages:
 *  affected projects, migrated count, current TVS split by highest-friction
 *  blocker, and a 100% stacked bar of affected contracts and signers. */
export function PostQuantumHeadline({
  summary,
  migrated,
}: {
  summary: PostQuantumSummary
  migrated: PostQuantumMigratedEntry[]
}) {
  const totalContracts = POST_QUANTUM_ACTION_ORDER.reduce(
    (sum, k) => sum + summary.contracts[k],
    0,
  )
  const safeContractsTotal = Math.max(totalContracts, 1)

  const totalTvs = POST_QUANTUM_ACTION_ORDER.reduce(
    (sum, k) => sum + summary.tvsByTier[k],
    0,
  )
  const safeTvsTotal = Math.max(totalTvs, 1)
  // What keeps the sum from being every project's current value
  const tvsCaveats = [
    summary.staleTvsProjects > 0 && `${summary.staleTvsProjects} not synced`,
    summary.unavailableTvsProjects > 0 &&
      `${summary.unavailableTvsProjects} without data`,
  ].filter((caveat) => caveat !== false)
  // Without a sum the caveats still show: they are why there is none
  const hasTvsNote = totalTvs > 0 || tvsCaveats.length > 0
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
                  ? 'No project has replaced all of its non-post-quantum contract cryptography yet. Projects that do will appear here.'
                  : 'Projects that were tracked here and now have no affected contracts left.'}
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        <HorizontalSeparator className="lg:hidden" />
        <VerticalSeparator className="h-10 self-center max-lg:hidden" />

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className={LABEL}>Projects &amp; TVS by migration path</span>
            <span className="font-bold text-label-value-14 tabular-nums">
              {summary.affectedProjects}
              {/* The separator stays with the count, so the sum never wraps
                  onto a line that starts with it. */}
              {hasTvsNote && (
                <span className="font-normal text-label-value-13 text-secondary">
                  {DOT_SEPARATOR.trimEnd()}
                </span>
              )}
            </span>
            {hasTvsNote && (
              <span className="text-label-value-13 tabular-nums">
                {totalTvs > 0
                  ? `${formatCurrency(totalTvs, 'usd')} project TVS sum`
                  : 'no project TVS sum'}
                {tvsCaveats.length > 0 && (
                  <span className="text-secondary">
                    {` (${tvsCaveats.join(', ')})`}
                  </span>
                )}
              </span>
            )}
          </div>
          <div
            className="flex h-2.5 w-full gap-px overflow-hidden rounded-sm bg-surface-secondary"
            role="img"
            aria-label={
              totalTvs > 0
                ? `TVS by migration path: ${KINDS.map((k) => `${k.tierLabel} ${formatCurrency(summary.tvsByTier[k.key], 'usd')} across ${summary.projectsByTier[k.key]} projects`).join(', ')}`
                : `Projects by migration path: ${KINDS.map((k) => `${k.tierLabel} ${summary.projectsByTier[k.key]}`).join(', ')}`
            }
          >
            {KINDS.map((kind) => {
              const value =
                totalTvs > 0
                  ? summary.tvsByTier[kind.key]
                  : summary.projectsByTier[kind.key]
              const denom =
                totalTvs > 0
                  ? safeTvsTotal
                  : Math.max(summary.affectedProjects, 1)
              if (value === 0) return null
              return (
                <div
                  key={kind.key}
                  className="h-full min-w-0.5"
                  style={{
                    width: `${(value / denom) * 100}%`,
                    background: kind.color,
                  }}
                  title={
                    totalTvs > 0
                      ? `${kind.tierLabel}: ${formatCurrency(summary.tvsByTier[kind.key], 'usd')} (${summary.projectsByTier[kind.key]} projects)`
                      : `${kind.tierLabel}: ${summary.projectsByTier[kind.key]} projects`
                  }
                />
              )
            })}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-label-value-13">
            {KINDS.map((kind) => {
              const projectsCount = summary.projectsByTier[kind.key]
              const tierTvs = summary.tvsByTier[kind.key]
              return (
                <Tooltip key={kind.key}>
                  <TooltipTrigger className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden
                      className="size-2.5 shrink-0 rounded-[2px]"
                      style={{ background: kind.color }}
                    />
                    <span className="underline decoration-dotted underline-offset-4">
                      {kind.tierLabel}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {totalTvs > 0
                        ? formatCurrency(tierTvs, 'usd')
                        : projectsCount}
                    </span>
                    <span className="text-secondary tabular-nums">
                      ({projectsCount})
                    </span>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-[300px]">
                    <p>{POST_QUANTUM_TIER_TOOLTIPS[kind.key]}</p>
                    <p className="mt-1.5 text-secondary">
                      {projectsCount}{' '}
                      {projectsCount === 1 ? 'project' : 'projects'}
                      {totalTvs > 0
                        ? `${DOT_SEPARATOR}${formatCurrency(tierTvs, 'usd')} (${formatPercent(tierTvs, totalTvs)})`
                        : ''}
                    </p>
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </div>
        </div>
      </div>

      <HorizontalSeparator />

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {/* One line of text, so on a phone "migration path" and the count
            wrap together, the count on the label's last line. */}
        <div className="leading-4">
          <span className={LABEL}>
            Affected contracts &amp; signers by migration&nbsp;path
          </span>
          {/* No space before it: a margin keeps it on the label's line. */}
          <span className="ml-2 font-bold text-label-value-14 tabular-nums">
            {totalContracts}
          </span>
        </div>
        <div
          className="flex h-2.5 w-full gap-px overflow-hidden rounded-sm bg-surface-secondary"
          role="img"
          aria-label={`Affected contracts and signers by migration path (${totalContracts}): ${KINDS.map((k) => `${k.label} ${summary.contracts[k.key]}`).join(', ')}`}
        >
          {KINDS.map((kind) => {
            const count = summary.contracts[kind.key]
            if (count === 0) return null
            return (
              <div
                key={kind.key}
                className="h-full min-w-0.5"
                style={{
                  width: `${(count / safeContractsTotal) * 100}%`,
                  background: kind.color,
                }}
                title={`${kind.label}: ${count} (${formatPercent(count, totalContracts)})`}
              />
            )
          })}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-label-value-13">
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
                    ({formatPercent(count, totalContracts)})
                  </span>
                </TooltipTrigger>
                <TooltipContent className="max-w-[300px]">
                  {POST_QUANTUM_KIND_TOOLTIPS[kind.key]}
                </TooltipContent>
              </Tooltip>
            )
          })}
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
