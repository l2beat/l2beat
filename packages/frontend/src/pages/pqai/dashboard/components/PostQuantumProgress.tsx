import { badgeVariants } from '~/components/badge/Badge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { CustomLink } from '~/components/link/CustomLink'
import { ScrollWithGradient } from '~/components/ScrollWithGradient'
import { InfoIcon } from '~/icons/Info'
import type { PostQuantumProgressEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { cn } from '~/utils/cn'
import { formatDate } from '~/utils/dates'
import { getProgressLink } from '../getProgressLink'
import {
  getProgressTotal,
  POST_QUANTUM_PROGRESS_DESCRIPTION,
  POST_QUANTUM_STATUS_LABELS,
  type PostQuantumStatus,
} from '../postQuantumConstants'

/** A feed of the steps projects took off the cryptography, newest first, that
 *  scrolls within its card: each as its milestone describes it, with where the
 *  project stands today and the update that shows the step onchain. */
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
          {getProgressTotal(progress.length)}
        </span>
      </div>
      {/* As tall as its steps until there are more than about four. Focusable,
          so it scrolls with the keyboard too. */}
      <ScrollWithGradient
        role="region"
        aria-label="Progress by project"
        tabIndex={0}
        className="-mr-3 mt-5 max-h-[420px] pr-3 lg:max-h-[300px]"
      >
        <ul className="flex flex-col divide-y divide-divider">
          {progress.map((step) => (
            <ProgressStep key={`${step.slug}-${step.url}`} step={step} />
          ))}
        </ul>
      </ScrollWithGradient>
    </>
  )
}

/** One row from lg, in columns that line up across the steps. */
function ProgressStep({ step }: { step: PostQuantumProgressEntry }) {
  const link = getProgressLink(step)
  return (
    <li className="flex flex-col gap-3 py-5 first:pt-0 last:pb-0 lg:grid lg:grid-cols-[176px_1fr_184px_104px] lg:items-center lg:gap-6">
      <div className="flex items-center gap-3">
        <img
          src={step.icon}
          width={32}
          height={32}
          alt=""
          className="shrink-0"
        />
        <div className="flex min-w-0 flex-col gap-1">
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
          <span className="font-medium text-brand-deep text-label-value-13">
            {formatDate(step.date.slice(0, 10))}
          </span>
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-1.5">
        <p className="font-medium text-label-value-15">{step.title}</p>
        {step.description && (
          <p className="text-paragraph-13 text-secondary">{step.description}</p>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 lg:contents">
        <StatusBadge status={step.status} />
        <CustomLink
          href={link.href}
          className="whitespace-nowrap text-label-value-14 lg:justify-self-end"
        >
          {link.label}
        </CustomLink>
      </div>
    </li>
  )
}

/** In the table's yellow for cryptography a quantum computer could break. */
function StatusBadge({ status }: { status: PostQuantumStatus }) {
  return (
    <span
      className={cn(
        badgeVariants({
          size: 'extraSmall',
          type: status === 'migrated' ? 'green' : undefined,
        }),
        'w-fit whitespace-nowrap uppercase',
        status === 'vulnerable' &&
          'border border-icon-warning bg-icon-warning/20 text-warning',
      )}
    >
      {POST_QUANTUM_STATUS_LABELS[status]}
    </span>
  )
}
