import { Callout } from '~/components/Callout'
import { Markdown } from '~/components/markdown/Markdown'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import { cn } from '~/utils/cn'
import { getFullDayTotals } from '../census/getCensus'
import type { CensusSnapshot } from '../census/types'
import {
  BN254_FLOWS_PATH,
  BN254_TRACKER_CTA,
  BN254_WARNING,
  INTRO,
} from '../content/prose'
import { SCOPE_DECISION_DATE } from '../content/tracker'
import { getCosts } from '../costs/getCosts'
import { POST_QUANTUM_ACTIVITY_ID } from '../dashboard/postQuantumConstants'
import {
  formatDayMonth,
  formatEventDate,
  formatShare,
  formatSpan,
} from '../format'
import { InlineProse } from './InlineProse'

export function Hero({ census }: { census: CensusSnapshot }) {
  const { transactions, coverage } = census
  const fullDay = getFullDayTotals(census)
  const useFullDays = fullDay.transactions > 0
  const shareValue = useFullDays
    ? formatShare(fullDay.withPreQuantum, fullDay.transactions)
    : formatShare(transactions.withPreQuantum, transactions.total)
  const scanned =
    useFullDays && fullDay.firstDay && fullDay.lastDay
      ? `${formatEventDate(fullDay.firstDay)} to ${formatEventDate(fullDay.lastDay)}`
      : `${formatSpan(coverage.toTimestamp - coverage.fromTimestamp)} scanned`
  const signature = getCosts()[0]

  return (
    <div>
      <Markdown
        ignoreGlossary
        className="space-y-4 text-pretty text-paragraph-16 md:text-paragraph-18"
      >
        {INTRO}
      </Markdown>
      <Callout
        color="yellow"
        className="mt-6 p-3.5"
        icon={
          <RoundedWarningIcon
            className="mt-0.5 size-5 shrink-0"
            sentiment="warning"
          />
        }
        body={
          <>
            <p className="text-paragraph-14 md:text-paragraph-15">
              <InlineProse text={BN254_WARNING} />
            </p>
            <a
              href={BN254_FLOWS_PATH}
              // Inline, so the arrow follows the last word when it wraps.
              className="mt-2.5 inline-block text-pretty font-semibold text-label-value-15 text-link hover:underline"
            >
              {BN254_TRACKER_CTA}
              <ArrowRightIcon className="ml-1.5 inline size-3.5 fill-current align-[-0.1em]" />
            </a>
          </>
        }
      />
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Stat
          value={shareValue}
          label="of transactions verify elliptic curves or RSA in the EVM"
          detail={scanned}
          href={`#${POST_QUANTUM_ACTIVITY_ID}`}
        />
        {signature && (
          <Stat
            value={signature.withPq}
            label="per post-quantum signature in leanSPHINCS"
            detail={`up from ${signature.today} today`}
            href="#costs"
          />
        )}
        <Stat
          value={formatDayMonth(SCOPE_DECISION_DATE)}
          label="target date to finalize Hegotá’s scope"
          detail="no mainnet date yet"
          href="#core-development"
          className="sm:max-lg:col-span-2"
        />
      </div>
    </div>
  )
}

function Stat({
  value,
  label,
  detail,
  href,
  className,
}: {
  value: string
  label: string
  detail: string
  href: string
  className?: string
}) {
  return (
    <a
      href={href}
      className={cn(
        'flex flex-col rounded-lg bg-surface-secondary p-3 transition-colors hover:bg-surface-tertiary md:p-4',
        className,
      )}
    >
      <span className="font-semibold text-heading-24 md:text-heading-32">
        {value}
      </span>
      <span className="mt-1 font-medium text-label-value-14 text-primary">
        {label}
      </span>
      <span className="mt-auto pt-1 text-label-value-12 text-secondary">
        {detail}
      </span>
    </a>
  )
}
