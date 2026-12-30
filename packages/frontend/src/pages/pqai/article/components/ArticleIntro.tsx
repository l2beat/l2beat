import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { Callout } from '~/components/Callout'
import { Markdown } from '~/components/markdown/Markdown'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import { BN254_FLOWS_PATH } from '~/pages/privacy/bn254-flows/bn254Advisory'
import type { CurveVerifyingTxs } from '~/server/features/post-quantum/getCurveVerifyingTxs'
import { cn } from '~/utils/cn'
import { formatActivityPeriod, formatShare } from '../../dashboard/formatShare'
import { POST_QUANTUM_ACTIVITY_CHART_ID } from '../../dashboard/postQuantumConstants'
import { SIGNATURE_SIZE } from '../content/costs'
import {
  ARTICLE_SECTIONS,
  BN254_TRACKER_CTA,
  BN254_WARNING,
  INTRO,
} from '../content/prose'
import { SCOPE_DECISION_DATE } from '../content/tracker'
import { formatGuideDayMonth } from '../formatGuideDate'
import { Prose } from './ArticleParts'

export function ArticleIntro({
  activity,
}: {
  /** Undefined when it could not be read: its figure is left out. */
  activity: CurveVerifyingTxs | undefined
}) {
  const total = activity?.total
  return (
    <div>
      <Markdown
        ignoreGlossary
        className="space-y-4 text-pretty text-paragraph-15 md:text-paragraph-16"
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
            <div className="text-paragraph-14 md:text-paragraph-15">
              <Prose>{BN254_WARNING}</Prose>
            </div>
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
        {total && (
          <Figure
            value={formatShare(
              total.curveVerifyingTransactions,
              total.transactions,
            )}
            label="of Ethereum transactions use a selected elliptic-curve or RSA precompile"
            detail={formatActivityPeriod(total.completeDays)}
            href={`#${POST_QUANTUM_ACTIVITY_CHART_ID}`}
          />
        )}
        <Figure
          value={`${formatNumberWithCommas(SIGNATURE_SIZE.withPq)} ${SIGNATURE_SIZE.unit}`}
          label="per leanSPHINCS post-quantum signature"
          detail={`up from ${SIGNATURE_SIZE.today} ${SIGNATURE_SIZE.unit} for secp256k1`}
          href={`#${ARTICLE_SECTIONS.newStack.id}`}
        />
        <Figure
          value={formatGuideDayMonth(SCOPE_DECISION_DATE)}
          label="target cutoff for Bogotá spec freeze"
          detail="before Jan 16 to 18 Lisbon interop, no mainnet date yet"
          href={`#${ARTICLE_SECTIONS.roadmap.id}`}
          className={cn(total && 'sm:max-lg:col-span-2')}
        />
      </div>
    </div>
  )
}

/** A headline figure, linking to the section or chart it comes from. */
function Figure({
  value,
  label,
  detail,
  href,
  className,
}: {
  value: string
  label: string
  detail: string
  href?: string
  className?: string
}) {
  const Comp = href ? 'a' : 'div'
  return (
    <Comp
      href={href}
      className={cn(
        'flex flex-col rounded-lg bg-surface-secondary p-3 md:p-4',
        href && 'transition-colors hover:bg-surface-tertiary',
        className,
      )}
    >
      <span className="font-bold text-heading-24 tabular-nums md:text-heading-28">
        {value}
      </span>
      <span className="mt-1 font-medium text-label-value-14 text-primary">
        {label}
      </span>
      <span className="mt-auto pt-1 text-label-value-12 text-secondary">
        {detail}
      </span>
    </Comp>
  )
}
