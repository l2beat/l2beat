// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const zkmoneyv6Parties = defineParties({
  public: {
    see: {
      sentiment: 'warning',
      text: "A withdrawal hides among its own portal's depositors.",
    },
  },
  app: {
    see: {
      sentiment: 'good',
      text: 'The Desktop release rebuilds from public source.',
    },
    take: {
      sentiment: 'good',
      text: 'It has no updater, so its code changes only when you install another release.',
    },
  },
  servers: {
    see: {
      sentiment: 'warning',
      text: "Aztec Labs' default node and Alchemy tie deposits and withdrawals per session. Own nodes for both chains avoid it.",
    },
    stop: {
      sentiment: 'warning',
      text: 'Predicate can block a withdrawal recipient, and the relayer can delay a withdrawal.',
    },
    take: {
      sentiment: 'warning',
      text: 'The app takes the portal and deposit factory from a manifest Aztec Labs serves unsigned.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'warning',
      text: 'The registered enclave signers read every operation they co-sign. The registry admits only the attested image, which rebuilds.',
    },
    stop: {
      sentiment: 'warning',
      text: 'The enclave signers can refuse to co-sign. Anyone can register another from the approved image.',
    },
    take: {
      sentiment: 'warning',
      text: "Aztec Labs' deployer key can set the code of future deposit addresses at once, and redirect later payments to a name.",
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'Whoever breaks elliptic curves decrypts the notes and events published to Ethereum.',
    },
    take: {
      sentiment: 'good',
      text: 'The trusted setup is rated green.',
    },
  },
})
