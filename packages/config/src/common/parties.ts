import { assert, UnixTime } from '@l2beat/shared-pure'
import type {
  PartiesConfig,
  PartyCell,
  PartyId,
  PartyImprovement,
  PartyProperty,
  PartySentiment,
  PartySlice,
  ProjectParties,
  TrustedSetup,
} from '../types'

/** One company can hold several positions. Classify each power by its source. */
export const PARTIES: Record<PartyId, { label: string; description: string }> =
  {
    public: {
      label: 'Public',
      description: 'anyone who reads the blockchain.',
    },
    app: {
      label: 'App',
      description: 'whoever controls the code you run and its updates.',
    },
    servers: {
      label: 'Servers',
      description:
        'whoever answers your requests, relays your transactions or holds funds in transit.',
    },
    keyholders: {
      label: 'Keyholders',
      description:
        'whoever the protocol lets act: multisigs, voters, signers and sequencers.',
    },
    codebreaker: {
      label: 'Codebreaker',
      description:
        'whoever breaks elliptic curves or kept the secret of a trusted setup.',
    },
  }

export const NO_TRUSTED_SETUP = {
  sentiment: 'neutral',
  text: 'No trusted setup.',
} as const

/**
 * What the next colour of the Trusted Setups Risk Framework requires.
 * Contracts that no one can change need a new version to earn it.
 */
function getSetupImprovement(
  risk: TrustedSetup['risk'],
  immutable: boolean,
): PartyImprovement | undefined {
  if (risk === 'yellow') {
    return {
      to: 'good',
      text: immutable
        ? 'Deploy a new version whose proofs need no trusted setup, or one on a stronger curve with at least 150 publicly identified contributors. Offer it in the app next to the old one.'
        : 'Use proofs that need no trusted setup, or hold an open ceremony on a stronger curve with at least 150 publicly identified contributors.',
    }
  }
  if (risk === 'red') {
    return {
      to: 'warning',
      text: immutable
        ? 'Deploy a new version after an announced, open ceremony on a stronger curve with at least 30 publicly identified contributors. Publish every contribution.'
        : 'Hold an announced, open ceremony on a stronger curve with at least 30 publicly identified contributors. Publish every contribution and put the new keys into the contracts.',
    }
  }
}

/** The number that decides the colour, in the same words on every page. */
export function getForgingCost(setup: TrustedSetup, forged: string): string {
  const { phase1, phase2 } = setup.phases ?? {}
  const counts = [phase1?.count, phase2?.count].flatMap((count) =>
    count === undefined ? [] : [typeof count === 'number' ? count : count.min],
  )
  const count =
    counts.length > 0
      ? Math.min(...counts)
      : (setup.participantCount ?? setup.contributionCount)
  assert(count, `${setup.id}: the setup names no number of contributions`)
  const setupName =
    counts.length > 1
      ? 'the weaker phase of the trusted setup'
      : 'the trusted setup'
  const text = `Whoever holds the secrets of all ${count} contributions to ${setupName} can forge ${forged}.`
  return count < 30 ? `${text} We ask for at least 30 contributions.` : text
}

export function setupPower(
  setup: TrustedSetup,
  text: string,
  { immutable = false } = {},
): PartyCell {
  const sentiment = {
    green: 'good',
    yellow: 'warning',
    red: 'bad',
    'N/A': 'neutral',
  } as const
  return {
    sentiment: sentiment[setup.risk],
    text,
    improvement: getSetupImprovement(setup.risk, immutable),
    sources: [{ section: 'trusted-setups' }],
  }
}

export const PARTY_ORDER: PartyId[] = [
  'public',
  'app',
  'servers',
  'keyholders',
  'codebreaker',
]

/** A slice names the property of its worst cell, in this order on a tie. */
const PROPERTY_PRIORITY: Record<PartyProperty, number> = {
  safety: 3,
  privacy: 2,
  liveness: 1,
}
/** The order the cells are listed in. */
const PROPERTY_ORDER: PartyProperty[] = ['privacy', 'liveness', 'safety']

const SEVERITY: Record<PartySentiment, number> = {
  neutral: -1,
  good: 0,
  // Above good, so one unread cell keeps a slice from showing green.
  UnderReview: 0.5,
  warning: 1,
  bad: 2,
}

const PROPERTY_VALUE: Record<
  PartyProperty,
  Record<'warning' | 'bad', string>
> = {
  privacy: { warning: 'Limited privacy', bad: 'Can expose you' },
  liveness: { warning: 'Limited liveness', bad: 'Can stop you' },
  safety: { warning: 'Limited safety', bad: 'Can take funds' },
}

export function getPartyValue(
  id: PartyId,
  sentiment: PartySentiment,
  property: PartyProperty,
) {
  switch (sentiment) {
    case 'neutral':
      return id === 'public' ? 'Public by design' : 'No trusted setup'
    case 'UnderReview':
      return 'Not reviewed'
    case 'good':
      return 'Low risk'
    case 'bad':
    case 'warning':
      return PROPERTY_VALUE[property][sentiment]
  }
}

type PartyConfig = Partial<Record<PartyProperty, PartyCell>> & { who?: string }

/** Derives each slice from its cells: the worst colour and the property it names. */
export function defineParties(config: PartiesConfig): ProjectParties {
  // Breaking cryptography can only add to the public record.
  const archived = config.codebreaker.privacy?.sentiment
  const present = config.public.privacy.sentiment
  if (archived && archived !== 'UnderReview' && present !== 'UnderReview') {
    assert(
      SEVERITY[archived] >= SEVERITY[present],
      'Codebreaker must account for what Public can already see',
    )
  }
  return {
    scope: config.scope,
    slices: PARTY_ORDER.map((id): PartySlice => {
      const { who, ...byProperty }: PartyConfig = config[id]
      const cells = PROPERTY_ORDER.flatMap((property) => {
        const cell = byProperty[property]
        if (!cell) return []
        assert(
          !cell.improvement ||
            (cell.sentiment !== 'UnderReview' &&
              SEVERITY[cell.improvement.to] < SEVERITY[cell.sentiment]),
          `${id} ${property}: the improvement must name a better colour`,
        )
        return [{ ...cell, property }]
      })
      const { sentiment, property, verdict } = cells.reduce((a, b) => {
        if (a.sentiment === b.sentiment) {
          return PROPERTY_PRIORITY[a.property] > PROPERTY_PRIORITY[b.property]
            ? a
            : b
        }
        return SEVERITY[a.sentiment] > SEVERITY[b.sentiment] ? a : b
      })
      return {
        id,
        ...PARTIES[id],
        who,
        sentiment,
        property:
          sentiment === 'good' || sentiment === 'neutral'
            ? undefined
            : property,
        value: verdict ?? getPartyValue(id, sentiment, property),
        cells,
      }
    }),
  }
}

export const NOTICE_DAYS = { green: 30, yellow: 7 } as const

/** Plausible users a private action hides among. */
export const CROWD = { green: 1000, yellow: 50 } as const

/** Time left to leave without help, after any forced wait. */
export function noticeSentiment(seconds: number) {
  if (seconds >= NOTICE_DAYS.green * UnixTime.DAY) return 'good'
  return seconds >= NOTICE_DAYS.yellow * UnixTime.DAY ? 'warning' : 'bad'
}
