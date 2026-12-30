import type {
  PrivacySummaryValue,
  ProjectZkCatalogInfo,
  TrustedSetup,
} from '@l2beat/config'
import { formatCount } from '@l2beat/shared-pure'
import uniqBy from 'lodash/uniqBy'
import type { TrustedSetupRisk } from '~/pages/zk-catalog/v2/components/TrustedSetupRiskDot'
import { compareTrustedSetups } from '~/utils/project/compareTrustedSetups'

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

/**
 * The trusted setup that decides for the whole project. One forged proof is
 * enough, so that is the weakest setup, unless every proof is required.
 */
export function getPrivacyTrustedSetup(
  trustedSetups: ProjectZkCatalogInfo['trustedSetups'],
  allProofsRequired = false,
): PrivacyTrustedSetup {
  // A proof system is only as strong as its weakest setup.
  const weakestFirst = uniqBy(
    [...trustedSetups].sort(compareTrustedSetups),
    ({ proofSystem }) => `${proofSystem.type}-${proofSystem.id}`,
  )
  const trustedSetup = allProofsRequired ? weakestFirst.at(-1) : weakestFirst[0]
  if (!trustedSetup) {
    return { ...NO_SETUP, label: getTrustedSetupLabel(NO_SETUP) }
  }

  const { proofSystem: _proofSystem, ...result } = trustedSetup
  return {
    ...result,
    shortDescription: allProofsRequired
      ? describeRequiredProofs(weakestFirst)
      : result.shortDescription,
    label: getTrustedSetupLabel(result),
  }
}

/**
 * Says why the strongest setup is shown. Its own description would be untrue of
 * the other proof systems.
 */
function describeRequiredProofs(
  weakestFirst: ProjectZkCatalogInfo['trustedSetups'],
): string {
  const names = weakestFirst.map((setup) => setup.proofSystem.name).reverse()
  const list = new Intl.ListFormat('en', { type: 'conjunction' }).format(names)
  const strongestRisk = weakestFirst.at(-1)?.risk
  return [
    `${list} proofs are ${names.length === 2 ? 'both' : 'all'} required.`,
    'Forging one is not enough, so the strongest setup counts.',
    ...weakestFirst
      .filter((setup) => setup.risk !== strongestRisk)
      .map(
        (setup) =>
          `${setup.proofSystem.name} alone would be rated ${setup.risk}.`,
      ),
  ].join(' ')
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
  return {
    value: trustedSetup.label ?? trustedSetup.name,
    sentiment: TRUSTED_SETUP_RISK_TO_SENTIMENT[trustedSetup.risk],
    description: `${trustedSetup.name}: ${trustedSetup.shortDescription}`,
    risk: trustedSetup.risk,
    label: trustedSetup.label,
  }
}
