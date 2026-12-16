import type { ProjectPrivacyApprovedList } from '@l2beat/config'
import { formatNumberWithCommas } from '@l2beat/shared-pure'
import type { GardenListing } from '~/components/garden/crops'
import type { PrivacyAnonymitySetCoverage } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetCoverage'
import type { PrivacyAnonymitySetType } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSeries'

/*
 * Text the project page sections show and their markdown versions repeat,
 * kept in one place so the two cannot drift apart.
 */

export const STAGES_DISCLAIMER =
  'Please keep in mind that these stages do not reflect project security, this is an opinionated assessment of project maturity based on subjective criteria, created with a goal of incentivizing projects to push toward better decentralization. Each team may have taken different paths to achieve this goal.'

/** The verdict is shown bold, then the explanation after a colon. */
export const WALKAWAY_TEST = {
  passed: {
    verdict: 'The project passes the walkaway test',
    explanation:
      'users can exit in the presence of malicious operators even if the Security Council disappears.',
  },
  'not-passed': {
    verdict: 'The project does not pass the walkaway test',
    explanation:
      'users are not able to exit in the presence of malicious operators if the Security Council disappears.',
  },
} as const

/** Split around the emphasized words, which the page shows bold. */
export const APPCHAIN_STAGE_RISK = {
  before: 'Rollup operators cannot compromise the system, but being',
  emphasized: 'application-specific',
  after: 'might bring additional risk.',
} as const

export const APPCHAIN_STAGES_NOTE =
  "We're still in the process of formalizing how to properly integrate appchains in the Stages framework."

export const LIVENESS_DESCRIPTION =
  'This section shows how "live" the project\'s operators are by displaying how frequently they submit transactions of the selected type. It also highlights anomalies — significant deviations from their typical schedule.'

export const LAST_30_DAY_ANOMALIES_DESCRIPTION =
  'All liveness anomalies detected for this project in the last 30 days, helping you review recent downtime and availability issues.'

export const TRACKED_CONTRACTS_CHANGED_WARNING =
  'There are implementation changes to tracked contracts, anomaly data might be inaccurate.'

export function trackedTxsOutageText(scope: 'page' | 'section') {
  return `Data ${scope === 'page' ? 'on this page' : 'in this section'} may be temporarily out of date due to third-party provider issues. We're working to resolve this.`
}

export const COSTS_DESCRIPTION =
  'The section shows the operating costs that L2s pay to Ethereum.'

/** The page continues the sentence with the DA layers the project posts to. */
export const DATA_POSTED_DESCRIPTION =
  'This section shows how much data the project publishes to Ethereum over time. It leaves out data posted to other data-availability (DA) layers.'

export const THROUGHPUT_DESCRIPTION =
  'The chart shows the actual size of data posted to the DA layer per day for the selected time period, as well as the maximum possible throughput per day.'

export const L3_RISKS_DESCRIPTION =
  'The L3 risks depend on the individual properties of L3 and those of the host chain combined.'

export const PAST_UPGRADES_DESCRIPTION =
  'The metrics include upgrades on the currently used proxy contracts. Historical proxy contracts and changes of such are not included.'

export const NO_EXTERNAL_DEPENDENCIES =
  'This project has no external dependencies: no oracle, bridge, or other third-party contract is required for its contracts to operate.'

export const WHY_LISTED_IN_OTHERS_HEADING =
  'Why is the project listed in others?'

/** Continued by the host chain link. */
export function hostChainRisksText(riskCount: number | undefined) {
  return riskCount
    ? `There are ${riskCount} additional risks coming from the host chain`
    : 'The section considers only the L3 properties. For more details please refer to'
}

/** One sentence per line on the page. */
export const UNDER_REVIEW_DESCRIPTION = [
  'The information in the section might be incomplete or outdated.',
  'The ETHBEAT Team is working to research & validate the content before publishing.',
] as const

/** Shown after a bold "Note:". */
export const SECTION_INCOMPLETE_NOTE =
  'This section requires more research and might not present accurate information.'

/** Shown after a bold "Note:". */
export const CONTRACTS_UPDATED_NOTE =
  'Contracts presented in this section had their implementations updated since the last time our team looked at this project. The information presented may be inaccurate.'

export function impactfulChangesWarning(kind: 'contracts' | 'permissions') {
  return `There are impactful changes to the following ${kind}, and part of the information might be outdated.`
}

export const ESCROW_ALL_TOKENS_INCLUDED =
  'All supported tokens in this escrow are included in the value secured calculation.'

/** Continued by the tokens. */
export const ESCROW_TOKENS_INCLUDED =
  'The following tokens are included in the value secured calculation:'

/** Follows the percentage of TVS it applies to. */
export const ADDITIONAL_TRUST_ASSUMPTIONS_COMPARISON =
  "with additional trust assumptions compared to the tokens involved and the Stage assigned to the project's canonical messaging bridge"

export const PROJECT_UNVERIFIED_CONTRACTS_WARNING =
  'This project includes unverified contracts.'

export const BRIDGE_UNVERIFIED_CONTRACTS_WARNING =
  'This bridge includes unverified contracts.'

export const DEPLOYMENT_RISKS_INTRO =
  'The current deployment carries some associated risks:'

export function l3RisksShownText(isCombined: boolean) {
  return `The information below reflects ${isCombined ? 'combined L2 & L3' : 'individual L3'} risks.`
}

export interface AnonymitySetCopy {
  indexingNote: string
  historicDescription: string
  looksBackwardsNote: string
  durationTitle: string
  durationDescription: string
  /** Names the duration chart's x-axis, as in "30-day holding duration". */
  durationLabel: string
  /** Closes the duration description with the last counted day. */
  countedUntil: (date: string) => string
}

const ANONYMITY_SET_COPY: Record<
  PrivacyAnonymitySetType,
  (windowDays: number) => AnonymitySetCopy
> = {
  deposits: (windowDays) => ({
    indexingNote:
      'Historical anonymity-set data is still being indexed. Charts will appear once at least one configured token has complete history.',
    historicDescription: `How many unique depositors you could have blended in with if you withdrew on a particular day after depositing during the previous ${windowDays} days. This metric is a proxy for the historic anonymity set and shows how it developed over time.`,
    looksBackwardsNote:
      'The metric looks backwards: it counts deposits that already happened, including from addresses that have since withdrawn. Your real anonymity also depends on deposits made after yours, which cannot be known in advance.',
    durationTitle: 'Estimated anonymity set by holding duration',
    durationDescription: `An estimate of how many unique depositors you blend in with, depending on how long you leave your deposit in the pool. It is based on historic data of past deposits: each point counts depositors from the preceding period, so holding for up to ${windowDays} days effectively means blending in with everyone who deposited during the last ${windowDays} days.`,
    durationLabel: 'holding duration',
    countedUntil: (date) => `Counted over deposits up to ${date}.`,
  }),
  'key-registrations': (windowDays) => ({
    indexingNote:
      'Historical anonymity-set data is still being indexed. Charts will appear once the key registration history is complete.',
    historicDescription: `How many unique registrants you could have blended in with if you received a stealth address transfer on a particular day after registering keys during the previous ${windowDays} days. This metric is a proxy for the historic anonymity set and shows how it developed over time.`,
    looksBackwardsNote:
      'The metric looks backwards: it counts key registrations that already happened, and a registered address has not necessarily received any transfers. Your real anonymity also depends on registrations made after yours, which cannot be known in advance.',
    durationTitle: 'Estimated anonymity set by waiting time',
    durationDescription: `An estimate of how many unique registrants you blend in with, depending on how long you wait between registering keys and receiving a stealth address transfer. It is based on historic data of past registrations: each point counts registrants from the preceding period, so waiting for up to ${windowDays} days effectively means blending in with everyone who registered during the last ${windowDays} days.`,
    durationLabel: 'waiting time',
    countedUntil: (date) => `Counted over registrations up to ${date}.`,
  }),
}

export function anonymitySetCopy(
  type: PrivacyAnonymitySetType,
  windowDays: number,
): AnonymitySetCopy {
  return ANONYMITY_SET_COPY[type](windowDays)
}

export function anonymitySetCoverageNote(
  coverage: PrivacyAnonymitySetCoverage | undefined,
  windowDays: number,
) {
  if (coverage === undefined || coverage.total === 0) return undefined

  const percentage = Math.round((100 * coverage.attributed) / coverage.total)
  return `Depositors were identified for ${formatNumberWithCommas(coverage.attributed)} of ${formatNumberWithCommas(coverage.total)} deposits (${percentage}%) during the last ${windowDays} complete UTC days. The remaining deposits are not counted.`
}

interface ApprovedListStatCopy {
  label: string
  tooltip: string
}

interface ApprovedListCopy {
  indexingNote: string
  chartTitle: string
  removalsTitle: string
  noRemovals: string
  description: readonly string[]
  chartDescription: string
  removalsDescription: string
  /** Only where an entry cannot be matched to its deposit. */
  sourceNote?: string
  stats: {
    removed: ApprovedListStatCopy
    /** Only where every entry stands for a deposit. */
    notApproved?: ApprovedListStatCopy
    /** Both only where the list can hold decoys. */
    decoys?: ApprovedListStatCopy
    singleDeposit?: ApprovedListStatCopy
    depositToUpdate: ApprovedListStatCopy
  }
}

const STILL_OFF_TOOLTIP =
  '“Still off” counts entries missing from the latest verified list.'

const DEPOSIT_TO_UPDATE_COPY = {
  label: 'Median deposit to next update',
  tooltip:
    'The median time from a deposit to the next list update, whether or not it includes that deposit.',
}

const APPROVED_LIST_SHARED_COPY = {
  indexingNote:
    'The published lists are still being indexed. The section fills once the first one is read.',
  chartTitle: 'List entries and deposits',
  removalsTitle: 'Removals',
  noRemovals: 'No removals detected in the verified lists.',
}

/**
 * The approved list section of a privacy project, shared with its markdown.
 * The kinds of list differ in whether an entry shows the deposit it stands for.
 */
export const APPROVED_LIST_COPY: Record<
  ProjectPrivacyApprovedList['extractor'],
  ApprovedListCopy
> = {
  privacyPoolsRootUpdated: {
    ...APPROVED_LIST_SHARED_COPY,
    description: [
      'An association set provider (ASP) decides which deposits can be withdrawn privately.',
      'Each deposit has a public label, and the list holds the labels of the approved deposits. Anyone can match an entry to its deposit. The ASP controls the root, a hash of the list. Every private withdrawal must prove its label is approved under the latest root.',
    ],
    chartDescription:
      'The gap between the lines is the minimum number of deposits missing from the list.',
    removalsDescription:
      'Removing a label blocks private withdrawal of what is left of its deposit.',
    stats: {
      removed: {
        label: 'Entries removed',
        tooltip: `An update removes an entry to ban its deposit from private withdrawal. ${STILL_OFF_TOOLTIP}`,
      },
      notApproved: {
        label: 'Not approved',
        tooltip:
          'Deposits (up to the latest list update) that were not approved. A future list may still approve the newest ones.',
      },
      depositToUpdate: DEPOSIT_TO_UPDATE_COPY,
    },
  },
  privacyPoolsV2AspRootUpdated: {
    ...APPROVED_LIST_SHARED_COPY,
    description: [
      'An association set provider (ASP) decides which deposits can be withdrawn or spent privately.',
      "Every private transfer gives the recipient the original deposit's label. They can check past lists to see when its hash first appeared. Often only one deposit falls between updates, making it the likely source.",
      'Each deposit includes encrypted data that lets the ASP derive its label. The ASP controls the root, a hash of the approved list. Every private spend must prove its label is approved under the latest root. By listing just one real label among decoys, the ASP could link every successful withdrawal to that deposit, for example.',
    ],
    chartDescription:
      'Where list entries outnumber deposits, the gap shows the minimum number of decoys.',
    removalsDescription:
      'Removing a label blocks private withdrawal of all funds carrying it, even after they change hands.',
    sourceNote:
      'Public data does not show whether a removed entry belongs to a deposit or is a decoy.',
    stats: {
      removed: {
        label: 'Entries removed',
        tooltip: `An update usually removes an entry to ban a deposit and its descendants from the anonymous pool. ${STILL_OFF_TOOLTIP}`,
      },
      decoys: {
        label: 'Minimum decoys',
        tooltip:
          'Decoys are entries that belong to no deposit. They are added to make it harder to publicly link labels to their deposit. Each deposit has one label, so any entries beyond the number of deposits must be decoys.',
      },
      singleDeposit: {
        label: 'Updates after one deposit',
        tooltip:
          'The share of list updates with exactly one deposit since the previous update. The ASP may approve that deposit later.',
      },
      depositToUpdate: DEPOSIT_TO_UPDATE_COPY,
    },
  },
}

export function gardenVerdictText(listing: GardenListing) {
  switch (listing) {
    case 'listed':
      return 'Listed in the CROPS guide.'
    case 'ratedBad':
      return 'Not listed in the CROPS guide: a property is rated bad.'
    case 'noOssificationScore':
      return 'Not listed in the CROPS guide yet: it has no ossification score.'
  }
}

/** Split around the stage, which the page shows as a badge. */
export const STAGE_DOWNGRADE_PENDING = {
  title: 'New requirements coming soon',
  before: 'The project will be downgraded to',
  stage: 'Stage 0',
  after: 'because it does not satisfy upcoming Stage 1 requirements.',
  learnMore: 'Learn more about the new requirements',
} as const
