import { badgeVariants } from '~/components/badge/Badge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { CustomLink } from '~/components/link/CustomLink'
import { Markdown } from '~/components/markdown/Markdown'
import { ScrollWithGradient } from '~/components/ScrollWithGradient'
import { InfoIcon } from '~/icons/Info'
import type {
  PostQuantumProgressEntry,
  PostQuantumStatus,
} from '~/server/features/post-quantum/getPostQuantumProgress'
import { cn } from '~/utils/cn'
import { formatDate } from '~/utils/dates'
import {
  formatProgressCount,
  POST_QUANTUM_EVIDENCE_LABELS,
  POST_QUANTUM_PROGRESS_DESCRIPTION,
  POST_QUANTUM_STATUS_LABELS,
} from '../postQuantumConstants'

/** A feed of the steps projects took off the cryptography, newest first,
 *  that scrolls within its card once it outgrows it. */
export function PostQuantumProgress({
  progress,
}: {
  progress: PostQuantumProgressEntry[]
}) {
  return (
    <>
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h2 className="flex items-center gap-1 font-semibold text-label-value-12 text-primary uppercase">
          Progress
          <Tooltip>
            <TooltipTrigger
              aria-label="What counts as progress"
              className="inline-flex"
            >
              <InfoIcon className="size-3 fill-link" />
            </TooltipTrigger>
            <TooltipContent className="max-w-[300px]">
              {POST_QUANTUM_PROGRESS_DESCRIPTION}
            </TooltipContent>
          </Tooltip>
        </h2>
        <span className="text-label-value-13 text-secondary">
          {formatProgressCount(progress)}
        </span>
      </div>
      {/* Focusable, so the keyboard scrolls it too. */}
      <ScrollWithGradient
        role="region"
        aria-label="Progress by project"
        tabIndex={0}
        className="-mr-3 mt-4 max-h-[420px] pr-3 lg:max-h-[300px]"
      >
        <ul className="flex flex-col divide-y divide-divider">
          {progress.map((step) => (
            <ProgressStep
              key={`${step.slug}-${step.date}-${step.title}`}
              step={step}
            />
          ))}
        </ul>
      </ScrollWithGradient>
    </>
  )
}

/** The status sits under the project's name and not beside the step: it is
 *  the project's state today, not what the step achieved. Below `lg` the date
 *  and the evidence sit across from them, so neither takes a line of its own. */
function ProgressStep({ step }: { step: PostQuantumProgressEntry }) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5 py-4 first:pt-0 last:pb-0 lg:grid-cols-[208px_minmax(0,1fr)_auto] lg:gap-x-6 lg:py-3.5">
      <div className="row-span-2 flex items-center gap-3">
        <img
          src={step.icon}
          width={32}
          height={32}
          alt=""
          className="shrink-0"
        />
        <div className="flex min-w-0 flex-col items-start gap-1.5">
          {step.href ? (
            <a
              className="font-bold text-label-value-15 hover:underline"
              href={step.href}
            >
              {step.name}
            </a>
          ) : (
            <span className="font-bold text-label-value-15">{step.name}</span>
          )}
          <StatusBadge status={step.status} />
        </div>
      </div>
      <time
        dateTime={step.date}
        className="whitespace-nowrap font-medium text-brand-deep text-label-value-12 uppercase max-lg:text-right lg:self-end"
      >
        {formatDate(step.date.slice(0, 'YYYY-MM-DD'.length))}
      </time>
      <div className="flex min-w-0 flex-col gap-1 max-lg:col-span-2 max-lg:row-start-3 lg:col-start-2 lg:self-start">
        <p className="font-medium text-label-value-15 leading-5">
          {step.title}
        </p>
        {step.description && (
          <Markdown
            inline
            ignoreGlossary
            className="line-clamp-2 text-paragraph-13 text-secondary"
          >
            {step.description}
          </Markdown>
        )}
      </div>
      <CustomLink
        href={step.evidence.href}
        className="whitespace-nowrap text-label-value-14 max-lg:col-start-2 max-lg:row-start-2 max-lg:text-label-value-13 lg:col-start-3 lg:row-span-2 lg:row-start-1"
      >
        {POST_QUANTUM_EVIDENCE_LABELS[step.evidence.type]}
      </CustomLink>
    </li>
  )
}

/** Vulnerable in the table's yellow for the cryptography itself. */
function StatusBadge({ status }: { status: PostQuantumStatus }) {
  return (
    <span
      className={cn(
        badgeVariants({
          size: 'extraSmall',
          type:
            status === 'migrated'
              ? 'green'
              : status === 'unconfirmed'
                ? 'gray'
                : undefined,
        }),
        'uppercase lg:whitespace-nowrap',
        status === 'vulnerable' &&
          'border border-icon-warning bg-icon-warning/20 text-warning',
      )}
    >
      {POST_QUANTUM_STATUS_LABELS[status]}
    </span>
  )
}
