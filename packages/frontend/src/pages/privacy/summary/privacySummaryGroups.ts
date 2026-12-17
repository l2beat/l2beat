import type { PrivacyField } from '@l2beat/config'
import { assert } from '@l2beat/shared-pure'
import groupBy from 'lodash/groupBy'
import { ANONYMITY_SET_TOOLTIPS } from '~/server/features/privacy/anonymity-set/anonymitySetTooltips'
import type { PrivacyAnonymitySetType } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSeries'
import type { PrivacySummaryEntry } from '~/server/features/privacy/getPrivacySummaryEntries'

/** Ids of the summary table columns that only some groups show. */
export const PRIVACY_SUMMARY_OPTIONAL_COLUMNS = {
  tvl: 'totalValueLockedUsd',
  volume30d: 'totalValueDeposited30dUsd',
  anonymitySet: 'anonymitySet',
} as const

export type PrivacySummaryOptionalColumn =
  (typeof PRIVACY_SUMMARY_OPTIONAL_COLUMNS)[keyof typeof PRIVACY_SUMMARY_OPTIONAL_COLUMNS]

interface PrivacySummaryGroupConfig {
  field: PrivacyField | 'anonymousAccess' | 'secretBallot'
  label: string
  description: string
  hiddenColumns: PrivacySummaryOptionalColumn[]
  /** Unset where the anonymity set column is hidden. */
  anonymitySetType?: PrivacyAnonymitySetType
}

export interface PrivacySummaryGroup extends PrivacySummaryGroupConfig {
  anonymitySetTooltip: string | undefined
  entries: PrivacySummaryEntry[]
}

const COLUMNS = PRIVACY_SUMMARY_OPTIONAL_COLUMNS

// A ballot and an API request also hide links, but neither is a payment.
const GROUPS: PrivacySummaryGroupConfig[] = [
  {
    field: 'linkage',
    label: 'Link privacy',
    description:
      'Hides which deposit became which withdrawal. Both stay public.',
    hiddenColumns: [COLUMNS.volume30d],
    anonymitySetType: 'deposits',
  },
  {
    field: 'recipient',
    label: 'Recipient privacy',
    description:
      'Hides who is paid. Each payment lands at a fresh one-time address.',
    // Stealth payments have no pooled balance to track.
    hiddenColumns: [COLUMNS.tvl],
    // Stealth payments have no pool to hide in; the crowd is everyone who
    // registered keys.
    anonymitySetType: 'key-registrations',
  },
  {
    field: 'amount',
    label: 'Amount privacy',
    description: 'Hides how much moves. Balances and transfers are encrypted.',
    // A depositor count does not measure how well an amount is hidden.
    hiddenColumns: [COLUMNS.volume30d, COLUMNS.anonymitySet],
  },
  {
    field: 'anonymousAccess',
    label: 'Anonymous access',
    description: 'Hides which payment funded a request.',
    hiddenColumns: [COLUMNS.volume30d, COLUMNS.anonymitySet, COLUMNS.tvl],
  },
  {
    field: 'secretBallot',
    label: 'Secret ballots',
    description: 'Hides how each voter voted.',
    hiddenColumns: [COLUMNS.volume30d, COLUMNS.anonymitySet, COLUMNS.tvl],
  },
]

/** Keeps the entries' order, so each group stays ranked by Sovereignty. */
export function getPrivacySummaryGroups(
  entries: PrivacySummaryEntry[],
): PrivacySummaryGroup[] {
  const byField = groupBy(entries, (entry) => {
    const { id } = entry.category
    return id === 'anonymousAccess' || id === 'secretBallot'
      ? id
      : entry.promise.protects
  })
  const unsupported = Object.keys(byField).filter(
    (field) => !GROUPS.some((group) => group.field === field),
  )
  assert(
    unsupported.length === 0,
    `No privacy summary table for protocols protecting ${unsupported.join(', ')}`,
  )

  return GROUPS.flatMap((group) => {
    const groupEntries = byField[group.field]
    if (!groupEntries) {
      return []
    }
    return {
      ...group,
      anonymitySetTooltip:
        group.anonymitySetType &&
        ANONYMITY_SET_TOOLTIPS[group.anonymitySetType],
      entries: groupEntries,
    }
  })
}
