// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export function interfoldParties(v: {
  decryptionThreshold: number
  members: number
}) {
  return defineParties({
    public: {
      see: {
        sentiment: 'warning',
        text: 'Totals per option can reveal how a voter with outsized weight voted.',
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: 'Interfold, or whoever controls its governance site, serves code at each visit that can send the choice before encryption.',
      },
      take: {
        sentiment: 'warning',
        text: 'The served app can ask the wallet to approve or lock FOLD for another spender, which the wallet shows.',
      },
    },
    servers: {
      see: {
        sentiment: 'good',
        text: 'The ballot leaves the browser only as ciphertext with its proof.',
      },
      stop: {
        sentiment: 'good',
        text: 'No finding in the powers table.',
      },
      take: {
        sentiment: 'good',
        text: 'A ballot carries no value.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'bad',
        text: `Any ${v.decryptionThreshold} of a vote's ${v.members} ciphernodes can decrypt every ballot, and the Interfold Safes can shrink future committees at once.`,
      },
      stop: {
        sentiment: 'warning',
        text: 'The CRISP signer fixed in the contract can refuse the attestation every ballot needs.',
      },
      take: {
        sentiment: 'bad',
        text: 'The Interfold Safes can upgrade VotingEscrow, which holds the locked FOLD, or raise the exit fee to its maximum, at once.',
      },
    },
    codebreaker: {
      see: {
        sentiment: 'warning',
        text: 'Whoever breaks elliptic curves learns at least what the totals already show.',
      },
      take: {
        sentiment: 'good',
        text: 'The trusted setup is rated green.',
      },
    },
  })
}
