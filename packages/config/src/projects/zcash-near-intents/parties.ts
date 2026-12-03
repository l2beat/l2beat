// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const zcashNearIntentsParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Only the amount and timing of a round trip can pair payout and deposit.',
    },
  },
  app: {
    see: {
      sentiment: 'good',
      text: "Vizor's Linux release rebuilds from public source.",
    },
    take: {
      sentiment: 'good',
      text: 'Its code changes only when you install a release by hand.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "The bridge operator gets each quote's addresses and amount and can hold a swap for a compliance review.",
    },
    stop: {
      sentiment: 'warning',
      text: 'Every entry from Ethereum and exit to it needs Intents Technology.',
    },
    take: {
      sentiment: 'warning',
      text: "During a swap Intents Technology holds the funds, and the app pays the deposit address Vizor's server returns.",
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'Nobody holds a key into the shielded pool.',
    },
    stop: {
      sentiment: 'warning',
      text: 'Single keys can lock any account in the Verifier or pause all swaps, at once.',
    },
    take: {
      sentiment: 'warning',
      text: 'NEAR multisigs can upgrade the bridge contracts at once, which reaches funds inside a swap.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'Whoever breaks elliptic curves recovers your viewing key from any payout address.',
    },
    take: {
      sentiment: 'good',
      text: 'No trusted setup.',
    },
  },
})
