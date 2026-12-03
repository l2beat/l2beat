import type {
  PartiesConfig,
  PartyCell,
  PartyId,
  PartySentiment,
  PartySlice,
  PartyVerb,
  ProjectParties,
} from '../types'

/**
 * The five positions of the rosette proposal: three a user's action passes
 * (the code they run, the servers it calls, the contracts' key holders) and
 * two who stand outside. Each description completes its label: "App: whoever
 * can change the code you run…".
 */
export const PARTIES: Record<PartyId, { label: string; description: string }> =
  {
    app: {
      label: 'App',
      description:
        'whoever can change the code you run: its publisher, host, store or update channel.',
    },
    servers: {
      label: 'Servers',
      description:
        "whoever answers the app's requests, and the network path there: RPCs, relayers, indexers and swap services.",
    },
    keyholders: {
      label: 'Keyholders',
      description:
        'whoever the deployed contracts give a power: admins, voters, committees and sequencers.',
    },
    public: {
      label: 'Public',
      description:
        'anyone who reads public data and correlates timing, amounts, gas payments and addresses.',
    },
    codebreaker: {
      label: 'Codebreaker',
      description:
        'whoever holds no role and breaks the code or its cryptography: a bug, a leaked setup secret or a quantum attack on archived data.',
    },
  }

/**
 * Today's adversary order with the app in the chain analyst's place, so four
 * slices of the rosette keep the position readers know.
 */
export const PARTY_ORDER: PartyId[] = [
  'public',
  'app',
  'servers',
  'keyholders',
  'codebreaker',
]

/** A slice names the verb of its worst cell, in this order on a tie. */
const VERB_PRIORITY: PartyVerb[] = ['take', 'see', 'stop']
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

const VALUES: Record<'bad' | 'warning', Partial<Record<PartyVerb, string>>> = {
  bad: { take: 'Can take', see: 'Sees' },
  warning: { take: 'Can take, limited', see: 'Sees part', stop: 'Can stop' },
}

const CODEBREAKER_VALUES: typeof VALUES = {
  bad: { take: 'Can forge proofs', see: 'Decrypts the record' },
  warning: { take: 'Setup at risk', see: 'Decrypts part' },
}

/** Derives each slice from its cells: the worst colour and the verb it names. */
export function defineParties(config: PartiesConfig): ProjectParties {
  return {
    slices: PARTY_ORDER.map((id): PartySlice => {
      const byVerb: Partial<Record<PartyVerb, PartyCell>> = config[id]
      const worst = VERB_PRIORITY.reduce<
        { verb: PartyVerb; cell: PartyCell } | undefined
      >((worst, verb) => {
        const cell = byVerb[verb]
        if (!cell) return worst
        return !worst ||
          SEVERITY[cell.sentiment] > SEVERITY[worst.cell.sentiment]
          ? { verb, cell }
          : worst
      }, undefined)
      const sentiment = worst?.cell.sentiment ?? 'good'
      const graded = sentiment === 'bad' || sentiment === 'warning'
      const verb = graded ? worst?.verb : undefined
      const values = id === 'codebreaker' ? CODEBREAKER_VALUES : VALUES
      return {
        id,
        ...PARTIES[id],
        sentiment,
        verb,
        value:
          graded && verb
            ? (values[sentiment][verb] ?? 'Clear')
            : sentiment === 'neutral'
              ? 'Public by design'
              : sentiment === 'UnderReview'
                ? 'Not reviewed'
                : 'Clear',
        cells: VERB_ORDER.flatMap((verb) => {
          const cell = byVerb[verb]
          return cell ? [{ ...cell, verb }] : []
        }),
      }
    }),
  }
}
