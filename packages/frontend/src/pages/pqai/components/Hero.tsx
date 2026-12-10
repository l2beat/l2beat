import { Callout } from '~/components/Callout'
import { Markdown } from '~/components/markdown/Markdown'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import { cn } from '~/utils/cn'
import type { CensusSnapshot } from '../census/types'
import { BN254_WARNING, INTRO, PQAI_TOC } from '../content/prose'
import { SCOPE_DECISION_DATE } from '../content/tracker'
import { getCosts } from '../costs/getCosts'
import { POST_QUANTUM_ACTIVITY_ID } from '../dashboard/postQuantumConstants'
import { formatDayMonth, formatShare, formatSpan } from '../format'
import { InlineProse } from './InlineProse'

export function Hero({ census }: { census: CensusSnapshot }) {
  const { transactions, coverage } = census
  const scanned = coverage.complete
    ? `last ${coverage.targetDays} days`
    : `${formatSpan(coverage.toTimestamp - coverage.fromTimestamp)} scanned`
  const signature = getCosts()[0]

  return (
    <PrimaryCard className="md:p-8">
      <h2 className="text-balance font-semibold text-heading-28 md:text-heading-36">
        Moving Ethereum off elliptic curves
      </h2>
      <Markdown
        ignoreGlossary
        className="mt-3 space-y-3 text-pretty text-paragraph-16 md:text-paragraph-18"
      >
        {INTRO}
      </Markdown>
      <Callout
        color="yellow"
        className="mt-5 p-3.5"
        icon={
          <RoundedWarningIcon
            className="mt-0.5 size-5 shrink-0"
            sentiment="warning"
          />
        }
        body={
          <p className="text-paragraph-14 md:text-paragraph-15">
            <InlineProse text={BN254_WARNING} />
          </p>
        }
      />
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
        <Stat
          value={formatShare(transactions.withPreQuantum, transactions.total)}
          label="of transactions verify elliptic curves or RSA in the EVM"
          detail={scanned}
          href={`#${POST_QUANTUM_ACTIVITY_ID}`}
        />
        {signature && (
          <Stat
            value={signature.withPq}
            label="per post-quantum signature in the leanSPHINCS draft"
            detail={`up from ${signature.today} today`}
            href="#costs"
          />
        )}
        <Stat
          value={formatDayMonth(SCOPE_DECISION_DATE)}
          label="target date to finalize Hegotá’s scope"
          detail="no mainnet date yet"
          href="#core-development"
          className="max-lg:col-span-2"
        />
      </div>
      <nav aria-label="On this page" className="mt-5">
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {PQAI_TOC.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-label-value-14 text-link hover:underline"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </PrimaryCard>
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
