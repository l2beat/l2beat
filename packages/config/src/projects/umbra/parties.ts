// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const umbraParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Any registered recipient could be behind a stealth address.',
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'ScopeLift, or whoever controls its Netlify site, serves the app at each visit and can change it.',
    },
    take: {
      sentiment: 'bad',
      text: 'The served app signs withdrawals with keys it derives, without a wallet prompt.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "ScopeLift's indexer gets your wallet on every scan, and the same session reads and withdraws the matched stealth addresses.",
    },
    stop: {
      sentiment: 'warning',
      text: "ScopeLift's relayer can refuse a token withdrawal. The exported key with gas sent to the stealth address links them.",
    },
    take: {
      sentiment: 'warning',
      text: "The payer's RPC answers the payee's stealth keys, and the payer pays whatever address they give.",
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'Only you hold your viewing key, and the contracts are immutable.',
    },
    stop: {
      sentiment: 'warning',
      text: 'The owner can raise the toll on payments at once, which has no cap.',
    },
    take: {
      sentiment: 'good',
      text: 'The owner sets only the toll.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'Whoever breaks elliptic curves matches every past payment to its registered recipient.',
    },
    take: {
      sentiment: 'good',
      text: 'No trusted setup.',
    },
  },
})
