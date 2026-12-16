import type {
  PrivacyAdversarySentiment,
  PrivacyComplianceConfig,
  PrivacyComplianceLadder,
  PrivacyComplianceLadderId,
  PrivacyComplianceLadderItem,
  PrivacyComplianceLayer,
  PrivacyCompliancePower,
  PrivacyComplianceRungInfo,
  PrivacyDisclosureLevel,
  PrivacyDisclosureLevelInfo,
  ProjectPrivacyCompliance,
} from '../types'

/**
 * The compliance framework. A lens is worse than a gate: with a gate the
 * user knows and can go elsewhere, with a lens they don't. Privacy rates
 * only who can see. Forcing funds already inside to leave in public is a
 * gate, rated on the funds ladder. Each ladder's
 * headline is its worst rung; scope, reach and holder never move a rung.
 * A power sets a rung only if a user of the reference app cannot avoid it:
 * one the app lets them route around is described, not graded. It must also
 * be able to target a chosen user or chosen funds: pausing or rewriting
 * everything at once is a governance risk, which the risk summary covers.
 * A power is the app's, not the protocol's, when the protocol's contracts
 * accept the action without it, so an app that anyone could build avoids it.
 * Its ladder then shows the protocol and the reference app apart. Where the
 * project cannot be used without the app, the app's powers are the protocol's.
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
        label: 'Nobody can see',
        description: "No one can view users' activity without their consent.",
        sentiment: 'good',
      },
      {
        rung: 2,
        label: 'Logged lens',
        description:
          "Someone can view users' activity without their consent, and the code records each access. Red when it reaches activity from before access was granted.",
        sentiment: 'warning',
      },
      {
        rung: 3,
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

/**
 * Derives each ladder's rung from its worst power, so the headline can't
 * contradict the powers behind it. Every power is shown under its own rung,
 * whose sentence names the holders of its powers.
 * A ladder with an app power shows the protocol and the reference app apart.
 */
export function definePrivacyCompliance(
  config: PrivacyComplianceConfig,
): ProjectPrivacyCompliance {
  // One link a reader can check beats several they skip.
  if (config.powers.some((power) => power.sources.length !== 1)) {
    throw new Error('Each power takes exactly one source')
  }
  for (const { rung, holders = [] } of config.powers) {
    if ((rung === 1) !== (holders.length === 0)) {
      throw new Error('A power names its holders, unless it is on rung 1')
    }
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
  }
}

function getLadder(
  id: PrivacyComplianceLadderId,
  powers: PrivacyCompliancePower[],
): PrivacyComplianceLadder {
  const { label, rungs } = PRIVACY_COMPLIANCE_LADDERS[id]
  const onLadder = powers.filter((p) => p.ladder === id)
  for (const { rung } of onLadder) {
    if (!rungs[rung - 1])
      throw new Error(`The ${id} ladder has no rung ${rung}`)
  }
  const app = onLadder.filter((p) => p.layer === 'app')
  const protocol = onLadder.filter((p) => p.layer !== 'app')
  for (const layer of [protocol, app]) {
    if (layer.some((p) => p.rung === 1) && layer.length > 1) {
      throw new Error(`A rung 1 ${id} power says its layer has no other power`)
    }
  }
  if (app.length > 0 && protocol.length === 0) {
    throw new Error(`An app ${id} power needs a protocol power beside it`)
  }

  // One item for each rung the layer reaches, worst first.
  const getItems = (
    layerPowers: PrivacyCompliancePower[],
    layer?: PrivacyComplianceLayer,
  ): PrivacyComplianceLadderItem[] =>
    rungs
      .filter((info) =>
        layerPowers.length === 0
          ? info.rung === 1
          : layerPowers.some((p) => p.rung === info.rung),
      )
      .map(({ sentiment: _, ...info }) => {
        const onRung = layerPowers.filter((p) => p.rung === info.rung)
        return {
          ...info,
          description: nameHolders(info.description, onRung),
          layer,
          powers: onRung,
        }
      })
      .reverse()

  const worst = getWorst(onLadder)
  const rung = worst?.rung ?? 1
  return {
    id,
    label,
    rung,
    sentiment:
      rung === 2 && id === 'privacy' && worst?.reachesPastHistory
        ? 'bad'
        : rungs[rung - 1].sentiment,
    items:
      app.length > 0
        ? [...getItems(protocol, 'protocol'), ...getItems(app, 'app')]
        : getItems(protocol),
  }
}

const SOMEONE = 'Someone'

/**
 * Puts the holders of a rung's powers in place of "Someone": "0xbow (ASP)"
 * where the entity is known, "The screener key, holder not identified," where
 * it is not. An entity is named once, with all its roles.
 */
function nameHolders(description: string, powers: PrivacyCompliancePower[]) {
  const holders = powers.flatMap((p) => p.holders ?? [])
  if (holders.length === 0) return description
  if (!description.startsWith(SOMEONE)) {
    throw new Error(`No "${SOMEONE}" to name the holders in: ${description}`)
  }
  const names: string[] = []
  const entities = uniq(holders.flatMap((h) => (h.entity ? [h.entity] : [])))
  for (const entity of entities) {
    const roles = holders.filter((h) => h.entity === entity).map((h) => h.role)
    names.push(`${entity} (${uniq(roles).join(', ')})`)
  }
  const unnamed = holders.filter((h) => !h.entity).map((h) => h.role)
  for (const role of uniq(unnamed)) {
    names.push(`the ${role}, holder not identified,`)
  }
  const last = names.pop()
  const subject = names.length > 0 ? `${names.join(', ')} and ${last}` : last
  if (!subject) return description
  return (
    subject.charAt(0).toUpperCase() +
    subject.slice(1) +
    description.slice(SOMEONE.length)
  )
}

function uniq(values: string[]) {
  return [...new Set(values)]
}

function getWorst(powers: PrivacyCompliancePower[]) {
  return powers.reduce<PrivacyCompliancePower | undefined>(
    (worst, p) => (worst === undefined || p.rung > worst.rung ? p : worst),
    undefined,
  )
}

export function getPrivacyDisclosureLevel(
  level: PrivacyDisclosureLevel,
): PrivacyDisclosureLevelInfo {
  return PRIVACY_DISCLOSURE_LEVELS[level - 1]
}
