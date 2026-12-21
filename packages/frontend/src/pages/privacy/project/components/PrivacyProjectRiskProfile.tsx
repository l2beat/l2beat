import type {
  PrivacyExitWindow,
  PrivacySummaryValue,
  PrivacyWalkawayTest,
} from '@l2beat/config'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { ProjectRiskTooltipContent } from '~/components/projects/ProjectRiskTooltipContent'
import { ProjectSummaryStat } from '~/components/projects/ProjectSummaryStat'
import {
  type TrustedSetupRisk,
  TrustedSetupRiskDot,
} from '~/pages/zk-catalog/v2/components/TrustedSetupRiskDot'
import type { PrivacyAdversariesSummary } from '~/server/features/privacy/types'
import type { PrivacyTrustedSetupSummary } from '~/server/features/privacy/utils/getPrivacyTrustedSetup'
import { cn } from '~/utils/cn'
import {
  PrivacyWalkawayTestIcon,
  PrivacyWalkawayTestTooltipContent,
} from '../../PrivacyWalkawayTestIcon'
import { PRIVACY_ASSESSMENT } from '../../privacyAssessment'
import {
  PRIVACY_COLUMN_DESCRIPTIONS,
  PRIVACY_COLUMN_SECTION_IDS,
} from '../../privacySummaryColumns'
import { PrivacyProjectRosette } from '../../rosette/PrivacyProjectRosette'
import { sentimentToRiskDot } from '../../sentimentToRiskDot'
import { MOBILE_SUMMARY_ROWS } from './PrivacyProjectStats'

interface Props {
  /** Left out when the summary shows it with the proof system. */
  trustedSetup?: PrivacyTrustedSetupSummary
  exitWindow: PrivacyExitWindow
  adversaries: PrivacyAdversariesSummary
  /** This project's page, which the adversary rosette links into. */
  href: string
  isUnderReview: boolean
  reproducibility: PrivacySummaryValue
  /** When the small rosette hides, see `PrivacyProjectRosette`. */
  hideIconClassName?: string
  className?: string
}

export function PrivacyProjectRiskProfile({
  trustedSetup,
  exitWindow,
  adversaries,
  href,
  isUnderReview,
  reproducibility,
  hideIconClassName,
  className,
}: Props) {
  return (
    <div
      className={cn(
        'grid md:gap-4',
        trustedSetup ? 'md:grid-cols-4' : 'md:grid-cols-3',
        MOBILE_SUMMARY_ROWS,
        className,
      )}
    >
      <PrivacyAssessmentStat
        adversaries={adversaries}
        href={href}
        isUnderReview={isUnderReview}
        hideIconClassName={hideIconClassName}
      />
      {trustedSetup && (
        <PrivacyTrustedSetupStat trustedSetup={trustedSetup} href={href} />
      )}
      <PrivacyExitWindowStat exitWindow={exitWindow} href={href} />
      <PrivacyReproducibilityStat reproducibility={reproducibility} />
    </div>
  )
}

/** The privacy level, with a small rosette of the adversaries. */
function PrivacyAssessmentStat({
  adversaries,
  href,
  isUnderReview,
  hideIconClassName,
}: Pick<Props, 'adversaries' | 'href' | 'isUnderReview'> & {
  hideIconClassName?: string
}) {
  return (
    <ProjectSummaryStat
      title={PRIVACY_ASSESSMENT.title}
      tooltip={PRIVACY_ASSESSMENT.tooltip}
      value={
        <PrivacyProjectRosette
          adversaries={adversaries}
          href={href}
          isUnderReview={isUnderReview}
          hideIconClassName={hideIconClassName}
        />
      }
    />
  )
}

export function PrivacyTrustedSetupStat({
  trustedSetup,
  href,
}: {
  trustedSetup: PrivacyTrustedSetupSummary
  href: string
}) {
  return (
    <ProjectSummaryStat
      title="Trusted setup"
      tooltip={PRIVACY_COLUMN_DESCRIPTIONS.trustedSetup}
      value={
        <RiskValue
          value={trustedSetup}
          risk={trustedSetup.risk}
          dotOnly={trustedSetup.label === undefined}
          // A project without a setup has no such section.
          href={
            trustedSetup.risk === 'None'
              ? undefined
              : `${href}#${PRIVACY_COLUMN_SECTION_IDS.trustedSetup}`
          }
        />
      }
    />
  )
}

function PrivacyExitWindowStat({
  exitWindow,
  href,
}: Pick<Props, 'exitWindow' | 'href'>) {
  return (
    <ProjectSummaryStat
      title="Exit window"
      tooltip={PRIVACY_COLUMN_DESCRIPTIONS.exitWindow}
      value={
        <RiskValue
          value={exitWindow}
          risk={sentimentToRiskDot(exitWindow.sentiment)}
          walkawayTest={exitWindow.walkawayTest}
          href={`${href}#${PRIVACY_COLUMN_SECTION_IDS.exitWindow}`}
        />
      }
    />
  )
}

function PrivacyReproducibilityStat({
  reproducibility,
}: Pick<Props, 'reproducibility'>) {
  return (
    <ProjectSummaryStat
      title="Reproducibility"
      tooltip={PRIVACY_COLUMN_DESCRIPTIONS.reproducibility}
      value={
        <RiskValue
          value={reproducibility}
          risk={sentimentToRiskDot(reproducibility.sentiment)}
        />
      }
    />
  )
}

function RiskValue({
  value,
  risk,
  walkawayTest,
  dotOnly,
  href,
}: {
  value: PrivacyExitWindow | PrivacySummaryValue
  risk: TrustedSetupRisk
  walkawayTest?: PrivacyWalkawayTest
  /** Leaves the value to the tooltip. */
  dotOnly?: boolean
  /** The section of this page that explains the value. A tap only follows it, like the rosette. */
  href?: string
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        asChild={!!href}
        disabledOnTouch={!!href}
        className={cn(
          'flex w-fit items-center gap-2 text-left',
          // A lone 16px dot is too small to tap; the padding grows the
          // target without moving the dot.
          dotOnly && 'max-md:-m-2 max-md:p-2',
        )}
        aria-label={value.value}
      >
        <OptionalLink href={href}>
          {/* Text height on phones, where the dots sit in rows of text. */}
          <TrustedSetupRiskDot
            risk={risk}
            size={null}
            className="size-4 shrink-0 md:size-6"
          />
          {!dotOnly && <span>{value.value}</span>}
          {walkawayTest && (
            <PrivacyWalkawayTestIcon
              passed={walkawayTest.passed}
              className="max-md:size-4"
            />
          )}
        </OptionalLink>
      </TooltipTrigger>
      <TooltipContent className="max-w-[320px]">
        <ProjectRiskTooltipContent risk={value} variant="table" />
        {walkawayTest && (
          <PrivacyWalkawayTestTooltipContent walkawayTest={walkawayTest} />
        )}
      </TooltipContent>
    </Tooltip>
  )
}

/** A link when given an href, so a tooltip trigger can render as one. */
function OptionalLink({ href, children, ...props }: React.ComponentProps<'a'>) {
  return href ? (
    <a href={href} {...props}>
      {children}
    </a>
  ) : (
    children
  )
}
