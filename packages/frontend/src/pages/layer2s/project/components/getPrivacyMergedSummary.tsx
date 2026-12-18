import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import type { ProjectDetailsSection } from '~/components/projects/sections/types'
import type { PrivacySummary } from '~/server/features/privacy/project/getPrivacyProjectEntry'
import { getPrivacyAdversariesSummary } from '~/server/features/privacy/utils/toPrivacyAdversariesSummary'
import { cn } from '~/utils/cn'
import {
  PrivacyAssessmentStat,
  PrivacyExitWindowStat,
  PrivacyReproducibilityStat,
} from '../../../privacy/project/components/PrivacyProjectRiskProfile'
import { MOBILE_SUMMARY_ROWS } from '../../../privacy/project/components/PrivacyProjectStats'
import {
  getPrivacySummaryStats,
  PrivacySummaryRosette,
} from '../../../privacy/project/components/PrivacyProjectSummaryCard'
import type { MergedSummary } from './L2ProjectSummary'

/**
 * What the summary of a scaling project that is also a privacy protocol adds.
 * Keeps the privacy risk profile (adversaries, multi-channel exit window and
 * reproducibility) and deployment/app details clearly grouped under Privacy.
 */
export function getPrivacyMergedSummary(
  privacy: PrivacySummary,
  sections: ProjectDetailsSection[],
): MergedSummary {
  const adversaries = getPrivacyAdversariesSummary(sections)
  return {
    label: 'Privacy',
    rows: (isRosetteSelected) => (
      <>
        <HorizontalSeparator className="mt-4 mb-3 md:mt-5 md:mb-4" />
        <h2 className="mb-3 font-semibold text-primary text-subtitle-12 uppercase">
          Privacy
        </h2>
        <div
          className={cn('grid md:grid-cols-3 md:gap-4', MOBILE_SUMMARY_ROWS)}
        >
          <PrivacyAssessmentStat
            adversaries={adversaries}
            href={privacy.href}
            isUnderReview={privacy.isUnderReview}
            hideIconClassName={isRosetteSelected ? 'lg:hidden' : ''}
          />
          <PrivacyExitWindowStat
            exitWindow={privacy.exitWindow}
            href={privacy.href}
          />
          <PrivacyReproducibilityStat
            reproducibility={privacy.reproducibility}
          />
        </div>
        <HorizontalSeparator className="my-2 md:my-4" />
        <ul
          className={cn(
            'flex flex-col md:flex-row md:flex-wrap md:justify-between md:gap-x-6 md:gap-y-4',
            MOBILE_SUMMARY_ROWS,
          )}
        >
          {getPrivacySummaryStats(privacy)}
        </ul>
      </>
    ),
    rosette: (
      <PrivacySummaryRosette
        adversaries={adversaries}
        isUnderReview={privacy.isUnderReview}
      />
    ),
  }
}
