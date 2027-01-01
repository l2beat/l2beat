import { assert, UnixTime } from '@l2beat/shared-pure'
import type {
  PartiesConfig,
  PartyCell,
  PartyId,
  PartyProperty,
  PartySentiment,
  PartySlice,
  PartySource,
  ProjectParties,
} from '../types'
import { BN254_ADVISORY_SOURCE } from './bn254Advisory'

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
        'whoever answers your requests, relays your transactions or holds your funds offchain.',
    },
    keyholders: {
      label: 'Keyholders',
      description:
        'whoever the protocol or its chain lets act, such as multisigs, voters, signers, sequencers and miners.',
    },
    codebreaker: {
      label: 'Codebreaker',
      description:
        'whoever breaks the cryptography, uses a flaw in the proof check or kept the secret of the trusted setup.',
    },
  }

/** For apps where no one can forge anything. Name the contract behind it. */
export function noProofs(source: PartySource): PartyCell<'good'> {
  return {
    sentiment: 'good',
    text: 'Your funds do not depend on zero-knowledge proofs or a trusted setup. No known attack breaks the keys of your wallet today.',
    sources: [source],
  }
}

/**
 * Funds behind proofs on BN254 alone. Whoever breaks the curve needs no secret
 * of the setup, so the size of the ceremony no longer limits the power. An
 * upgradeable pool gets the shorter path, a second check.
 */
export function curvePower(
  text: string,
  { immutable = false } = {},
): PartyCell<'bad'> {
  return {
    sentiment: 'bad',
    text,
    improvement: immutable
      ? {
          to: 'good',
          text: 'Deploy a new version with a second independent proof without BN254, or with proofs on hashes alone. Offer it in the app next to the old one. A stronger curve also counts if our [framework for trusted setups](/publications/privacy-methodology#trusted-setup) rates its setup green.',
        }
      : {
          to: 'warning',
          text: 'Check every step that creates or spends funds in the pool a second time without BN254, for example in an enclave whose code anyone can rebuild and run. Green takes a second independent proof without BN254, or proofs on hashes alone. A stronger curve also counts, as far as our [framework for trusted setups](/publications/privacy-methodology#trusted-setup) rates its setup yellow or green.',
        },
    sources: [BN254_ADVISORY_SOURCE, { section: 'trusted-setups' }],
  }
}

/**
 * What the public record reveals once elliptic curves break. No one can do that
 * today and no one can withdraw the record, so the power is limited. `text`
 * names the curve and what it protects.
 */
export function futureBreak({
  text,
  improvement,
  sources,
}: {
  text: string
  /** Archived projects name none. */
  improvement?: string
  sources: PartySource[]
}): PartyCell<'warning'> {
  return {
    sentiment: 'warning',
    text: `${text} No known attack does this today.`,
    improvement: improvement ? { to: 'good', text: improvement } : undefined,
    sources,
  }
}

export const PARTY_ORDER: PartyId[] = [
  'public',
  'app',
  'servers',
  'keyholders',
  'codebreaker',
]

/** On a tie, the cell that explains a slice in a tooltip. */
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

/** What a party without a limit does, completing "Can". */
const HARM: Record<PartyProperty, string> = {
  privacy: 'expose you',
  liveness: 'stop you',
  safety: 'take funds',
}

const LIST = new Intl.ListFormat('en-GB', { type: 'conjunction' })

/** Names every power in the colour of the slice. */
export function getPartyValue(
  sentiment: PartySentiment,
  cells: Pick<PartySlice['cells'][number], 'property' | 'verdict'>[],
) {
  switch (sentiment) {
    case 'neutral':
      return 'Public by design'
    case 'UnderReview':
      return 'Not reviewed'
    case 'good':
      return 'Low risk'
    case 'warning':
      return `Limited ${LIST.format(cells.map(({ property }) => property))}`
    case 'bad':
      return `Can ${LIST.format(
        cells.map(({ property, verdict }) => verdict ?? HARM[property]),
      )}`
  }
}

type PartyConfig = Partial<Record<PartyProperty, PartyCell>> & { who?: string }

/** Derives each slice from its cells: the worst colour and the powers behind it. */
export function defineParties(config: PartiesConfig): ProjectParties {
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
        if (config.start?.party !== id || config.start.power !== property) {
          return [{ ...cell, property }]
        }
        assert(
          cell.improvement,
          `${id} ${property}: the change to start with is missing`,
        )
        const improvement = { ...cell.improvement, start: true }
        return [{ ...cell, improvement, property }]
      })
      const { sentiment, property } = cells.reduce((a, b) => {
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
        value: getPartyValue(
          sentiment,
          cells.filter((cell) => cell.sentiment === sentiment),
        ),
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
