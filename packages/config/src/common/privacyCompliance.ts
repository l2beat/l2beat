import type {
  PrivacyAdversarySentiment,
  PrivacyComplianceConfig,
  PrivacyComplianceLadder,
  PrivacyComplianceLadderId,
  PrivacyCompliancePower,
  PrivacyComplianceRequirementId,
  PrivacyComplianceRung,
  PrivacyComplianceRungInfo,
  PrivacyDisclosureLevel,
  PrivacyDisclosureLevelInfo,
  ProjectPrivacyCompliance,
} from '../types'

/**
 * The compliance framework. A lens is worse than a gate: with a gate the
 * user knows and can go elsewhere, with a lens they don't. Each ladder's
 * headline is its worst rung; scope, reach and holder never move a rung.
 * A power sets a rung only if a user of the reference app cannot avoid it:
 * one the app lets them route around is described, not graded. It must also
 * be able to target a chosen user or chosen funds: pausing or rewriting
 * everything at once is a governance risk, which the risk summary covers.
 */
export const PRIVACY_COMPLIANCE_LADDERS: Record<
  PrivacyComplianceLadderId,
  {
    label: string
    rungs: (PrivacyComplianceRungInfo & {
      sentiment: PrivacyAdversarySentiment
    })[]
  }
> = {
  privacy: {
    label: 'Privacy',
    rungs: [
      {
        rung: 1,
        label: 'Nobody can see or revoke',
        description:
          "No one can take privacy away from funds inside or view them without the user's consent.",
        sentiment: 'good',
      },
      {
        rung: 2,
        label: 'Revoked after entry, with notice',
        description:
          'Someone can take privacy away from funds already inside, in a way the user can see.',
        sentiment: 'warning',
      },
      {
        rung: 3,
        label: 'Logged lens',
        description:
          "Someone can view users' activity without their consent, and the code records each access. Red when it reaches activity from before access was granted.",
        sentiment: 'warning',
      },
      {
        rung: 4,
        label: 'Silent lens',
        description:
          "Someone can view users' activity without their consent and without a record the user can check.",
        sentiment: 'bad',
      },
    ],
  },
  funds: {
    label: 'Funds',
    rungs: [
      {
        rung: 1,
        label: 'Nobody can stop exit',
        description: 'No one can block or hold a withdrawal.',
        sentiment: 'good',
      },
      {
        rung: 2,
        label: 'Refused at entry, or public exit only',
        description:
          'Someone can refuse a deposit, or block the private exit while the user can always withdraw publicly. No funds get stuck. The public exit shows where the funds came from and may need a tool other than the reference app.',
        sentiment: 'warning',
      },
      {
        rung: 3,
        label: 'Frozen',
        description:
          "Someone can stop a user's funds from leaving, and no route gets them out without that party.",
        sentiment: 'bad',
      },
      {
        rung: 4,
        label: 'Seized',
        description: "Someone can take users' funds.",
        sentiment: 'bad',
      },
    ],
  },
}

export const PRIVACY_COMPLIANCE_LADDER_ORDER: PrivacyComplianceLadderId[] = [
  'privacy',
  'funds',
]

/** Ranked by how much a user must reveal to prove anything at all. */
export const PRIVACY_DISCLOSURE_LEVELS: PrivacyDisclosureLevelInfo[] = [
  {
    level: 1,
    label: 'One payment',
    description:
      'The user can reveal a single payment, or one withdrawal with its deposit, and nothing else.',
    sentiment: 'good',
  },
  {
    level: 2,
    label: 'One account, bounded',
    description:
      "The user can reveal one account's activity for a limited time, or revocably.",
    sentiment: 'warning',
  },
  {
    level: 3,
    label: 'Whole history',
    description: "The user must reveal the account's whole past activity.",
    sentiment: 'bad',
  },
  {
    level: 4,
    label: 'History and future',
    description:
      "The user must reveal the account's whole past and future activity, and cannot take it back.",
    sentiment: 'bad',
  },
]

/** Each label completes "Compliance requirements it can meet:". */
export const PRIVACY_COMPLIANCE_REQUIREMENTS: Record<
  PrivacyComplianceRequirementId,
  string
> = {
  entryScreening: 'Screening at entry',
  locationBlocking: 'Location blocking',
  exclusionAfterEntry: 'Exclusion after entry',
  freeze: 'Freezing funds',
  seizure: 'Seizing funds',
  authorityView: 'Viewing users without their consent',
  userProof: 'Proofs made by the user',
  identityAtEntry: 'Identity checks at entry',
}

const REQUIREMENT_ORDER: PrivacyComplianceRequirementId[] = [
  'entryScreening',
  'locationBlocking',
  'exclusionAfterEntry',
  'freeze',
  'seizure',
  'authorityView',
  'userProof',
  'identityAtEntry',
]

/**
 * Derives each ladder's rung from its worst power and the requirements the
 * powers meet, so the headline can't contradict the powers behind it.
 */
export function definePrivacyCompliance(
  config: PrivacyComplianceConfig,
): ProjectPrivacyCompliance {
  const hasPower = (
    ladder: PrivacyComplianceLadderId,
    test: (rung: PrivacyComplianceRung) => boolean,
  ) => config.powers.some((p) => p.ladder === ladder && test(p.rung))

  const met: Record<PrivacyComplianceRequirementId, boolean> = {
    entryScreening: config.entryScreening === true,
    locationBlocking: config.locationBlocking === true,
    exclusionAfterEntry: hasPower('privacy', (rung) => rung === 2),
    freeze: hasPower('funds', (rung) => rung >= 3),
    seizure: hasPower('funds', (rung) => rung === 4),
    authorityView: hasPower('privacy', (rung) => rung >= 3),
    userProof: config.disclosure !== undefined,
    identityAtEntry: config.identityAtEntry === true,
  }

  const ladders = PRIVACY_COMPLIANCE_LADDER_ORDER.map((id) =>
    getLadder(id, config.powers),
  )
  // A screener at the door puts funds on rung 2 at least, so it needs its power there.
  if (
    config.entryScreening &&
    ladders.some((ladder) => ladder.id === 'funds' && ladder.rung === 1)
  ) {
    throw new Error('Entry screening needs a funds power on rung 2 or worse')
  }

  return {
    description: config.description,
    ladders,
    disclosureLevels: PRIVACY_DISCLOSURE_LEVELS,
    disclosure: config.disclosure,
    requirements: REQUIREMENT_ORDER.map((id) => ({
      id,
      label: PRIVACY_COMPLIANCE_REQUIREMENTS[id],
      met: met[id],
    })),
  }
}

function getLadder(
  id: PrivacyComplianceLadderId,
  powers: PrivacyCompliancePower[],
): PrivacyComplianceLadder {
  const { label, rungs } = PRIVACY_COMPLIANCE_LADDERS[id]
  const onLadder = powers.filter((p) => p.ladder === id)
  if (onLadder.some((p) => p.rung === 1) && onLadder.length > 1) {
    throw new Error(`A rung 1 ${id} power says there is no other power`)
  }
  const power = onLadder.reduce<PrivacyCompliancePower | undefined>(
    (worst, p) => (worst === undefined || p.rung > worst.rung ? p : worst),
    undefined,
  )
  const rung = power?.rung ?? 1
  const info = rungs[rung - 1]
  if (!info) throw new Error(`The ${id} ladder has no rung ${rung}`)
  return {
    id,
    label,
    rungs: rungs.map(({ sentiment: _, ...rest }) => rest),
    rung,
    sentiment:
      rung === 3 && id === 'privacy' && power?.reachesPastHistory
        ? 'bad'
        : info.sentiment,
    power,
  }
}

export function getPrivacyDisclosureLevel(
  level: PrivacyDisclosureLevel,
): PrivacyDisclosureLevelInfo {
  return PRIVACY_DISCLOSURE_LEVELS[level - 1]
}
