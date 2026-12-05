// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const moneroCakeWalletParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Only amount and timing can pair the two swaps.',
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Cake Labs, or whoever holds its release key or store accounts, ships the build, which does not rebuild from source.',
    },
    take: {
      sentiment: 'bad',
      text: 'That build holds your seed.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: 'Each swap service can hold funds until you pass identity checks, and the two services together match your legs.',
    },
    stop: {
      sentiment: 'warning',
      text: 'Deposit and payout both depend on a swap service.',
    },
    take: {
      sentiment: 'warning',
      text: 'Each swap pays the deposit address the service returns, and the service holds the funds until it pays out.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'Nobody holds a key into Monero.',
    },
    stop: {
      sentiment: 'good',
      text: 'Monero has no admin key.',
    },
    take: {
      sentiment: 'good',
      text: 'XMR between swaps sits under your own seed.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'Whoever breaks elliptic curves sees the real spend of every ring.',
    },
    take: {
      sentiment: 'good',
      text: 'No trusted setup.',
    },
  },
})
