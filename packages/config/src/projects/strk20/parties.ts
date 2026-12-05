// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const strk20Parties = defineParties({
  public: {
    see: {
      sentiment: 'warning',
      text: 'Every token except STRK has fewer than 1,000 depositors to hide among.',
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: "Chrome installs Bramble's updates by itself, through Starknet Holdings' store account.",
    },
    take: {
      sentiment: 'bad',
      text: 'New code gets the account key at the next unlock.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "Starknet Holdings' gateway gets the account and viewing key at every unlock, by default.",
    },
    stop: {
      sentiment: 'warning',
      text: "Deposits need a prover with screening credentials, today the gateway's.",
    },
    take: {
      sentiment: 'good',
      text: 'The account signs only calls the app built, and the app rebuilds the paymaster data before signing.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'bad',
      text: 'The auditor key decrypts every escrowed viewing key, and the governance multisig can replace it at once.',
    },
    stop: {
      sentiment: 'good',
      text: 'The screener key blocks only deposits from a screened address.',
    },
    take: {
      sentiment: 'bad',
      text: "The governance multisig can upgrade the pool at once, and nobody exits without StarkWare's sequencer.",
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'Whoever breaks elliptic curves recovers the auditor key, and with it every viewing key.',
    },
    take: {
      sentiment: 'good',
      text: 'No trusted setup.',
    },
  },
})
