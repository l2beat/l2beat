import { assert, UnixTime } from '@l2beat/shared-pure'
import type {
  PartiesConfig,
  PartyCell,
  PartyId,
  PartyImprovement,
  PartySentiment,
  PartySlice,
  PartyVerb,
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

/** A slice names the verb of its worst cell, in this order on a tie. */
const VERB_PRIORITY: Record<PartyVerb, number> = { take: 3, see: 2, stop: 1 }
/** The order the cells are listed in. */
const VERB_ORDER: PartyVerb[] = ['see', 'stop', 'take']

const SEVERITY: Record<PartySentiment, number> = {
  neutral: -1,
  good: 0,
  // Above good, so one unread cell keeps a slice from showing green.
  UnderReview: 0.5,
  warning: 1,
  bad: 2,
}

export function getPartyValue(
  id: PartyId,
  sentiment: PartySentiment,
  verb: PartyVerb,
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
      if (verb === 'stop')
        return sentiment === 'bad' ? 'Can stop' : 'Can disrupt'
      if (verb === 'see')
        return sentiment === 'bad' ? 'Can see' : 'Privacy at risk'
      if (id === 'codebreaker') return 'Setup risk'
      return sentiment === 'bad' ? 'Can take' : 'Funds at risk'
  }
}

/** Derives each slice from its cells: the worst colour and the verb it names. */
export function defineParties(config: PartiesConfig): ProjectParties {
  // Breaking cryptography can only add to the public record.
  const archived = config.codebreaker.see?.sentiment
  const present = config.public.see.sentiment
  if (archived && archived !== 'UnderReview' && present !== 'UnderReview') {
    assert(
      SEVERITY[archived] >= SEVERITY[present],
      'Codebreaker must account for what Public can already see',
    )
  }
  return {
    scope: config.scope,
    slices: PARTY_ORDER.map((id): PartySlice => {
      const byVerb: Partial<Record<PartyVerb, PartyCell>> = config[id]
      const cells = VERB_ORDER.flatMap((verb) => {
        const cell = byVerb[verb]
        if (!cell) return []
        assert(
          !cell.improvement ||
            (cell.sentiment !== 'UnderReview' &&
              SEVERITY[cell.improvement.to] < SEVERITY[cell.sentiment]),
          `${id} ${verb}: the improvement must name a better colour`,
        )
        return [{ ...cell, verb }]
      })
      const { sentiment, verb, verdict } = cells.reduce((a, b) => {
        if (a.sentiment === b.sentiment) {
          return VERB_PRIORITY[a.verb] > VERB_PRIORITY[b.verb] ? a : b
        }
        return SEVERITY[a.sentiment] > SEVERITY[b.sentiment] ? a : b
      })
      return {
        id,
        ...PARTIES[id],
        sentiment,
        verb:
          sentiment === 'good' || sentiment === 'neutral' ? undefined : verb,
        value: verdict ?? getPartyValue(id, sentiment, verb),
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
