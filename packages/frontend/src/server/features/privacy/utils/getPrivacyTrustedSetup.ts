import type {
  PrivacySummaryValue,
  ProjectZkCatalogInfo,
  TrustedSetup,
} from '@l2beat/config'
import { formatCount } from '@l2beat/shared-pure'
import type { TrustedSetupRisk } from '~/pages/zk-catalog/v2/components/TrustedSetupRiskDot'

/** A trusted setup, or the 'None' placeholder for projects without a ZK system. */
export type PrivacyTrustedSetup = Omit<TrustedSetup, 'risk'> & {
  risk: TrustedSetupRisk
  /** Shown beside the dot, see getTrustedSetupLabel. */
  label: string | undefined
}

export type PrivacyTrustedSetupSummary = PrivacySummaryValue &
  Pick<PrivacyTrustedSetup, 'risk' | 'label'>

const TRUSTED_SETUP_RISK_TO_SENTIMENT = {
  green: 'good',
  yellow: 'warning',
  red: 'bad',
  'N/A': 'neutral',
  None: 'neutral',
} as const satisfies Record<
  TrustedSetupRisk,
  NonNullable<PrivacySummaryValue['sentiment']>
>

const NO_SETUP: Omit<PrivacyTrustedSetup, 'label'> = {
  id: 'NoSetup',
  name: 'No setup',
  risk: 'None',
  shortDescription:
    'This project does not have a ZK system and thus no setup-related trust assumptions.',
  longDescription:
    'This project does not have a ZK system and thus no setup-related trust assumptions.',
}

export function getPrivacyTrustedSetup(
  trustedSetups: ProjectZkCatalogInfo['trustedSetups'],
): PrivacyTrustedSetup {
  const trustedSetup = trustedSetups[0]
  if (!trustedSetup) {
    return { ...NO_SETUP, label: getTrustedSetupLabel(NO_SETUP) }
  }

  const { proofSystem: _proofSystem, ...result } = trustedSetup
  return { ...result, label: getTrustedSetupLabel(result) }
}

/**
 * Label the published metric with its own unit. Contribution totals can include
 * repeated contributors. The no-setup and transparent-setup dots are named
 * instead, and a ceremony without a published count is left unlabelled.
 */
function getTrustedSetupLabel(
  trustedSetup: Pick<
    PrivacyTrustedSetup,
    'name' | 'risk' | 'participantCount' | 'contributionCount'
  >,
): string | undefined {
  if (trustedSetup.participantCount !== undefined) {
    return formatCount(trustedSetup.participantCount, 'participant')
  }
  if (trustedSetup.contributionCount !== undefined) {
    return formatCount(trustedSetup.contributionCount, 'contribution')
  }
  return trustedSetup.risk === 'None' || trustedSetup.risk === 'N/A'
    ? trustedSetup.name
    : undefined
}

export function toTrustedSetupSummaryValue(
  trustedSetup: PrivacyTrustedSetup,
): PrivacyTrustedSetupSummary {
  // Some ceremonies publish several counts. Only attribute the summary
  // count to a phase when both the unit and the number match uniquely.
  const unit =
    trustedSetup.participantCount !== undefined
      ? 'participants'
      : 'contributions'
  const count = trustedSetup.participantCount ?? trustedSetup.contributionCount
  const phases = [trustedSetup.phases?.phase1, trustedSetup.phases?.phase2]
  const matches = phases.map(
    (phase) =>
      count !== undefined && phase?.unit === unit && phase.count === count,
  )
  const label = trustedSetup.label
  const value =
    label && matches[0] !== matches[1]
      ? `${label} (phase ${matches[0] ? 1 : 2})`
      : (label ?? trustedSetup.name)
  return {
    value,
    sentiment: TRUSTED_SETUP_RISK_TO_SENTIMENT[trustedSetup.risk],
    description: `${trustedSetup.name}: ${trustedSetup.shortDescription}`,
    risk: trustedSetup.risk,
    label: trustedSetup.label,
  }
}
