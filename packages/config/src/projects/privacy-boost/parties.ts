// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const privacyBoostParties = defineParties({
  public: {
    see: {
      sentiment: 'bad',
      text: 'The anonymity set is very small.',
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Sunnyside Labs, or whoever controls its hosted vault, serves closed code at each visit.',
    },
    take: {
      sentiment: 'bad',
      text: 'The vault holds your recovery phrase, and every path serves the latest vault.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "The operator's server gets the login wallet and each private send's recipient, and Alchemy the wallet that submits a withdrawal.",
    },
    stop: {
      sentiment: 'good',
      text: 'No finding in the powers table.',
    },
    take: {
      sentiment: 'good',
      text: 'The enclave can drop or delay a spend, not redirect it.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'bad',
      text: "The operator's enclave, the only relay the contracts allow, decrypts every transfer and note. Its code is closed.",
    },
    stop: {
      sentiment: 'warning',
      text: 'That enclave can refuse a transfer or stop settling. A forced withdrawal still leaves, in public.',
    },
    take: {
      sentiment: 'bad',
      text: 'The admin multisig can upgrade the pool at once, also while a forced withdrawal waits.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: "Whoever breaks elliptic curves decrypts every note through the enclave's long-lived key.",
    },
    take: {
      sentiment: 'bad',
      text: 'The trusted setup is rated red.',
    },
  },
})
