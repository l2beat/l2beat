import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import type { ProjectDetailsSection } from '~/components/projects/sections/types'
import type { PrivacySummary } from '~/server/features/privacy/project/getPrivacyProjectEntry'
import { getPrivacyAdversariesSummary } from '~/server/features/privacy/utils/toPrivacyAdversariesSummary'
import { cn } from '~/utils/cn'
import { PrivacyProjectRiskProfile } from '../../../privacy/project/components/PrivacyProjectRiskProfile'
import { MOBILE_SUMMARY_ROWS } from '../../../privacy/project/components/PrivacyProjectStats'
import {
  getPrivacySummaryStats,
  PrivacySummaryRosette,
} from '../../../privacy/project/components/PrivacyProjectSummaryCard'
import type { MergedSummary } from './L2ProjectSummary'

/**
 * What the summary of a scaling project that is also a privacy protocol adds.
 * Its exit window is not the scaling rosette's: it also counts the app and the
 * servers, so the two can disagree. The desktop rosette switch covers the
 * privacy rosette from `lg` up.
 */
export function getPrivacyMergedSummary(
  privacy: PrivacySummary,
  sections: ProjectDetailsSection[],
): MergedSummary {
  const adversaries = getPrivacyAdversariesSummary(sections)
  return {
    label: 'Privacy',
    rows: (
      <>
        <HorizontalSeparator className="max-md:my-2 md:mt-4" />
        <PrivacyProjectRiskProfile
          adversaries={adversaries}
          exitWindow={privacy.exitWindow}
          reproducibility={privacy.reproducibility}
          href={privacy.href}
          isUnderReview={privacy.isUnderReview}
          hideIconClassName="lg:hidden"
          className="md:mt-4"
        />
        <HorizontalSeparator className="max-md:my-2 md:mt-4" />
        <div
          className={cn(
            'flex flex-col md:mt-4 md:flex-row md:flex-wrap md:justify-between md:gap-4',
            MOBILE_SUMMARY_ROWS,
          )}
        >
          {getPrivacySummaryStats(privacy)}
        </div>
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
