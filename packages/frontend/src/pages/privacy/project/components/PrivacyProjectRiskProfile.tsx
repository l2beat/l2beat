import type { PrivacyExitWindow, PrivacySummaryValue } from '@l2beat/config'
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
  PrivacyExitWindowLabel,
  PrivacyExitWindowTooltipContent,
} from '../../PrivacyExitWindow'
import { PrivacyWalkawayTestIcon } from '../../PrivacyWalkawayTestIcon'
import { PRIVACY_ASSESSMENT } from '../../privacyAssessment'
import { PRIVACY_COLUMN_DESCRIPTIONS } from '../../privacySummaryColumns'
import { PrivacyProjectRosette } from '../../rosette/PrivacyProjectRosette'
import { sentimentToRiskDot } from '../../sentimentToRiskDot'
import { MOBILE_SUMMARY_ROWS } from './PrivacyProjectStats'

interface Props {
  trustedSetup: PrivacyTrustedSetupSummary
  exitWindow: PrivacyExitWindow
  adversaries: PrivacyAdversariesSummary
  /** This project's page, which the adversary rosette links into. */
  href: string
  isUnderReview: boolean
  reproducibility: PrivacySummaryValue
  className?: string
}

export function PrivacyProjectRiskProfile({
  trustedSetup,
  exitWindow,
  adversaries,
  href,
  isUnderReview,
  reproducibility,
  className,
}: Props) {
  return (
    <div
      className={cn(
        'grid md:grid-cols-4 md:gap-4',
        MOBILE_SUMMARY_ROWS,
        className,
      )}
    >
      <ProjectSummaryStat
        title={PRIVACY_ASSESSMENT.title}
        tooltip={PRIVACY_ASSESSMENT.tooltip}
        value={
          <PrivacyProjectRosette
            adversaries={adversaries}
            href={href}
            isUnderReview={isUnderReview}
          />
        }
      />
      <ProjectSummaryStat
        title="Trusted setup"
        tooltip={PRIVACY_COLUMN_DESCRIPTIONS.trustedSetup}
        value={
          <RiskValue
            value={trustedSetup}
            risk={trustedSetup.risk}
            dotOnly={trustedSetup.label === undefined}
          />
        }
      />
      <ProjectSummaryStat
        title="Exit window"
        tooltip={PRIVACY_COLUMN_DESCRIPTIONS.exitWindow}
        value={<ExitWindowValue exitWindow={exitWindow} />}
      />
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
    </div>
  )
}

/** The exit window as in the summary table: "None · APP", then the walkaway icon. */
function ExitWindowValue({ exitWindow }: { exitWindow: PrivacyExitWindow }) {
  return (
    <Tooltip>
      <TooltipTrigger
        className="flex items-center gap-2 text-left"
        aria-label={exitWindow.value}
      >
        <TrustedSetupRiskDot
          risk={sentimentToRiskDot(exitWindow.sentiment)}
          size={null}
          className="size-4 shrink-0 md:size-6"
        />
        <span>
          <PrivacyExitWindowLabel exitWindow={exitWindow} />
        </span>
        <PrivacyWalkawayTestIcon
          passed={exitWindow.walkawayTest.passed}
          className="max-md:size-4"
        />
      </TooltipTrigger>
      <TooltipContent className="max-w-[320px]">
        <PrivacyExitWindowTooltipContent exitWindow={exitWindow} />
      </TooltipContent>
    </Tooltip>
  )
}

function RiskValue({
  value,
  risk,
  dotOnly,
}: {
  value: PrivacySummaryValue
  risk: TrustedSetupRisk
  /** Leaves the value to the tooltip. */
  dotOnly?: boolean
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        className={cn(
          'flex items-center gap-2 text-left',
          // A lone 16px dot is too small to tap; the padding grows the
          // target without moving the dot.
          dotOnly && 'max-md:-m-2 max-md:p-2',
        )}
        aria-label={value.value}
      >
        {/* Text height on phones, where the dots sit in rows of text. */}
        <TrustedSetupRiskDot
          risk={risk}
          size={null}
          className="size-4 shrink-0 md:size-6"
        />
        {!dotOnly && <span>{value.value}</span>}
      </TooltipTrigger>
      <TooltipContent className="max-w-[320px]">
        <ProjectRiskTooltipContent risk={value} variant="table" />
      </TooltipContent>
    </Tooltip>
  )
}
