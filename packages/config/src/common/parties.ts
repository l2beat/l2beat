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
      description:
        'anyone comparing public records, timing, amounts and addresses.',
    },
    app: {
      label: 'App',
      description: 'whoever controls the code you run or its updates.',
    },
    servers: {
      label: 'Servers',
      description:
        'whoever carries your traffic, answers requests or holds funds in transit.',
    },
    keyholders: {
      label: 'Keyholders',
      description:
        'people the protocol authorises to act, including voters, signers and sequencers.',
    },
    codebreaker: {
      label: 'Codebreaker',
      description:
        'whoever breaks elliptic curves or RSA, or recovers trusted setup secrets. This rating excludes software bugs.',
    },
  }

export const NO_TRUSTED_SETUP = {
  sentiment: 'neutral',
  text: 'No trusted setup.',
} as const

/** What the next colour of the Trusted Setups Risk Framework requires. */
const SETUP_IMPROVEMENT: Partial<
  Record<TrustedSetup['risk'], PartyImprovement>
> = {
  yellow: {
    to: 'good',
    text: 'Collect at least 150 contributions in each phase, or use proofs without a trusted setup.',
  },
  red: {
    to: 'warning',
    text: 'Hold an announced, open ceremony with at least 30 publicly identified contributors. Publish its software and every contribution.',
  },
}

export function setupPower(setup: TrustedSetup, text: string): PartyCell {
  const sentiment = {
    green: 'good',
    yellow: 'warning',
    red: 'bad',
    'N/A': 'neutral',
  } as const
  return {
    sentiment: sentiment[setup.risk],
    text,
    improvement: SETUP_IMPROVEMENT[setup.risk],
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
  privacy: { warning: 'Limited privacy', bad: 'Privacy at risk' },
  liveness: { warning: 'Limited liveness', bad: 'Liveness at risk' },
  safety: { warning: 'Limited safety', bad: 'Safety at risk' },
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
      // Yellow can mean limited reach, advance notice or a costly workaround.
      // Neither the extent of disclosure nor the amount exposed follows from it.
      if (id === 'codebreaker' && property === 'safety') return 'Setup risk'
      return PROPERTY_VALUE[property][sentiment]
  }
}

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
      const byProperty: Partial<Record<PartyProperty, PartyCell>> = config[id]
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

/** Time left to start a unilateral exit, after any forced wait. */
export function noticeSentiment(seconds: number, reach: 'holdings' | 'action') {
  if (seconds >= NOTICE_DAYS.green * UnixTime.DAY) return 'good'
  if (seconds >= NOTICE_DAYS.yellow * UnixTime.DAY) {
    return reach === 'action' ? 'good' : 'warning'
  }
  return reach === 'action' ? 'warning' : 'bad'
}
