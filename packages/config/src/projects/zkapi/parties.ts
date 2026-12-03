// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const zkapiParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Authorizations never reach the chain.',
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Open Anonymity, or whoever controls its chat site, serves the app at each visit.',
    },
    take: {
      sentiment: 'bad',
      text: 'The served code reads the note secret and the funding key from browser storage.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "The operator ties a request to its deposit, since few active notes cover the default model's tier.",
    },
    stop: {
      sentiment: 'good',
      text: 'No finding in the powers table.',
    },
    take: {
      sentiment: 'good',
      text: 'The app signs only the one vault call each button authorizes.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'No contract role reads a note.',
    },
    stop: {
      sentiment: 'good',
      text: 'A pause blocks the exit, so it counts as take.',
    },
    take: {
      sentiment: 'bad',
      text: 'The owner can pause the vault at once, and expired notes then go to a treasury it sets. The operator can cancel an escape.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'good',
      text: 'Notes and nullifiers are hashes, and nothing encrypted is onchain.',
    },
    take: {
      sentiment: 'bad',
      text: 'One party made the trusted setup. Its secrets forge withdrawal proofs.',
    },
  },
})
