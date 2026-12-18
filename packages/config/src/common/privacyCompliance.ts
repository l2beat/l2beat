import type {
  PrivacyComplianceConfig,
  PrivacyComplianceHolder,
  PrivacyComplianceLayer,
  PrivacyCompliancePower,
  PrivacyComplianceRung,
  PrivacyComplianceStanding,
  ProjectPrivacyCompliance,
} from '../types'

/**
 * The compliance framework. A lens is worse than a gate: with a gate the
 * user knows and can go elsewhere, with a lens they don't. Privacy rates
 * only who can see. Forcing funds already inside to leave in public is a
 * gate, rated on the funds ladder. Scope, reach and holder never move a rung.
 * A power sets a rung only if a user of the reference app cannot avoid it:
 * one the app lets them route around is described, not graded. It must also
 * be able to target a chosen user or chosen funds: pausing or rewriting
 * everything at once is a governance risk, which the risk summary covers.
 * A power is the app's, not the protocol's, when the protocol's contracts
 * accept the action without it, so an app that anyone could build avoids it.
 * Its ladder then shows the protocol and the reference app apart. Where the
 * project cannot be used without the app, the app's powers are the protocol's.
 */

interface Rung {
  label: string
  /** Takes the holders of the rung's powers, which the best rung has none of. */
  describe: (holders: string) => string
}

/** The best rung first, so a power's rung is its place here, counted from 1. */
const PRIVACY: Rung[] = [
  {
    label: 'Nobody can see',
    describe: () => "No one can view users' activity without their consent.",
  },
  {
    label: 'Logged admin view key',
    describe: (holders) =>
      `${holders} can let someone view users' activity without their consent, and the code records each access.`,
  },
  {
    label: 'Admin view key',
    describe: (holders) =>
      `${holders} can view users' activity without their consent and without a record the user can check.`,
  },
]

const FUNDS: Rung[] = [
  {
    label: 'Nobody can stop an exit',
    describe: () => 'No one can block or hold a withdrawal.',
  },
  {
    label: 'Refused at entry, or public exit only',
    describe: (holders) =>
      `${holders} can refuse a deposit, or block the private exit while the user can always withdraw publicly. No funds get stuck. The public exit shows where the funds came from and may need a tool other than the reference app.`,
  },
  {
    label: 'Frozen',
    describe: (holders) =>
      `${holders} can stop a user's funds from leaving, and no route gets them out without that party.`,
  },
  {
    label: 'Seized',
    describe: (holders) => `${holders} can take users' funds.`,
  },
]

/** The level that discloses the least first, as a disclosure counts them from 1. */
const DISCLOSURE: PrivacyComplianceStanding[] = [
  {
    label: 'One payment',
    description:
      'The user can reveal a single payment, or one withdrawal with its deposit, and nothing else.',
  },
  {
    label: 'One account, bounded',
    description:
      "The user can reveal one account's activity for a limited time, or revocably.",
  },
  {
    label: 'Whole history',
    description: "The user must reveal the account's whole past activity.",
  },
  {
    label: 'History and future',
    description:
      "The user must irrevocably reveal the account's whole past and future activity.",
  },
]

/**
 * Turns the powers found into what the page shows: every rung each ladder
 * reaches, in a sentence that names the holders of the powers on it.
 */
export function definePrivacyCompliance({
  description,
  privacy,
  funds,
  disclosure,
}: PrivacyComplianceConfig): ProjectPrivacyCompliance {
  return {
    description,
    ladders: [
      { label: 'Privacy', layers: getLayers(PRIVACY, privacy) },
      { label: 'Funds', layers: getLayers(FUNDS, funds) },
    ],
    disclosure: disclosure && {
      ...disclosure,
      ...DISCLOSURE[disclosure.level - 1],
    },
  }
}

/** The protocol and the reference app apart, if the app adds a power. */
function getLayers(
  ladder: Rung[],
  powers: PrivacyCompliancePower<number>[],
): PrivacyComplianceLayer[] {
  const app = powers.filter((power) => power.layer === 'app')
  const protocol = powers.filter((power) => power.layer !== 'app')
  if (app.length === 0) return [{ rungs: getRungs(ladder, protocol) }]
  if (protocol.length === 0) {
    throw new Error('An app power needs a protocol power beside it')
  }
  return [
    { id: 'protocol', rungs: getRungs(ladder, protocol) },
    { id: 'app', rungs: getRungs(ladder, app) },
  ]
}

/** The rungs that a layer's powers reach, the worst first: rung 1 without any. */
function getRungs(
  ladder: Rung[],
  powers: PrivacyCompliancePower<number>[],
): PrivacyComplianceRung[] {
  for (const { rung, holders = [] } of powers) {
    if (rung === 1 && powers.length > 1) {
      throw new Error('A rung 1 power says its layer has no other power')
    }
    if ((rung === 1) !== (holders.length === 0)) {
      throw new Error('A power names its holders, unless it is on rung 1')
    }
  }
  const reached = uniq(powers.map((power) => power.rung)).sort((a, b) => b - a)
  return (reached.length > 0 ? reached : [1]).map((rung) => {
    const onRung = powers.filter((power) => power.rung === rung)
    const { label, describe } = ladder[rung - 1]
    return {
      label,
      description: describe(
        nameHolders(onRung.flatMap((power) => power.holders ?? [])),
      ),
      powers: onRung.map(({ text, source }) => ({ text, source })),
    }
  })
}

/**
 * "0xbow (ASP)" where the entity is known, "The screener key (role-holding
 * entity unknown)" where it is not. An entity is named once, with all its
 * roles.
 */
function nameHolders(holders: PrivacyComplianceHolder[]) {
  const entities = uniq(holders.flatMap(({ entity }) => entity ?? []))
  const unnamed = holders.filter(({ entity }) => !entity)
  const names = [
    ...entities.map((entity) => {
      const roles = holders.filter((holder) => holder.entity === entity)
      return `${entity} (${uniq(roles.map(({ role }) => role)).join(', ')})`
    }),
    ...uniq(unnamed.map(({ role }) => role)).map(
      (role) => `the ${role} (role-holding entity unknown)`,
    ),
  ]
  const subject = [names.slice(0, -1).join(', '), ...names.slice(-1)]
    .filter((part) => part !== '')
    .join(' and ')
  return subject.charAt(0).toUpperCase() + subject.slice(1)
}

function uniq<T>(values: T[]) {
  return [...new Set(values)]
}
