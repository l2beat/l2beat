import { Markdown } from '~/components/markdown/Markdown'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import type { ChartRange } from '~/utils/range/range'
import type { CensusSnapshot } from '../census/types'
import { INTRO, PQAI_TOC } from '../content/prose'
import { SCOPE_DECISION_DATE, TRACKER_UPDATED_AT } from '../content/tracker'
import { getCosts } from '../costs/getCosts'
import { POST_QUANTUM_ACTIVITY_ID } from '../dashboard/postQuantumConstants'
import {
  formatDayMonth,
  formatEventDate,
  formatShare,
  formatSpan,
} from '../format'
import { Bn254AdvisoryPanel } from './Bn254AdvisoryPanel'
import { GuideCard } from './GuideSection'

/**
 * Opens the guide under the dashboard: what it covers and where each part
 * is, the case in brief with its key figures beside it, and the BN254
 * advisory with what our tracker has counted since.
 */
export function Hero({
  census,
  bn254Tracker,
  bn254Range,
}: {
  census: CensusSnapshot
  bn254Tracker: Bn254Tracker | undefined
  bn254Range: ChartRange
}) {
  const { transactions, coverage } = census
  const scanned = coverage.complete
    ? `last ${coverage.targetDays} days`
    : `${formatSpan(coverage.toTimestamp - coverage.fromTimestamp)} scanned`
  const signature = getCosts()[0]

  return (
    <GuideCard id="overview">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div>
          <p className="text-brand-deep text-subtitle-12 uppercase">
            Guide • Updated {formatEventDate(TRACKER_UPDATED_AT)}
          </p>
          <h2 className="mt-1 text-balance font-semibold text-heading-24 md:text-heading-28">
            Moving Ethereum off elliptic curves
          </h2>
        </div>
        <nav aria-label="In this guide">
          <ul className="flex flex-wrap gap-2">
            {PQAI_TOC.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="block rounded-md bg-surface-secondary px-2.5 py-1 font-medium text-label-value-13 text-primary transition-colors hover:bg-surface-tertiary"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="mt-6 grid gap-6 border-divider border-t pt-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
        <Markdown
          ignoreGlossary
          className="space-y-4 text-pretty text-paragraph-16"
        >
          {INTRO}
        </Markdown>
        <ul className="flex flex-col divide-y divide-divider lg:border-divider lg:border-l lg:pl-10">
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
          />
        </ul>
      </div>

      <div className="mt-6">
        <Bn254AdvisoryPanel tracker={bn254Tracker} range={bn254Range} />
      </div>
    </GuideCard>
  )
}

/** A key figure, linking to the part of the page it comes from. */
function Stat({
  value,
  label,
  detail,
  href,
}: {
  value: string
  label: string
  detail: string
  href: string
}) {
  return (
    <li className="py-3 first:pt-0 last:pb-0">
      <a href={href} className="group flex flex-col gap-1">
        <span className="font-bold text-heading-32 tabular-nums leading-none">
          {value}
        </span>
        <span className="font-medium text-paragraph-14 text-primary group-hover:underline">
          {label}
        </span>
        <span className="text-label-value-12 text-secondary">{detail}</span>
      </a>
    </li>
  )
}
