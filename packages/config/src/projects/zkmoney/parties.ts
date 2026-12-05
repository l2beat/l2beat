// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const zkmoneyParties = defineParties({
  public: {
    see: {
      sentiment: 'warning',
      text: "In practice the crowd is zk.money's users on Aztec.",
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Aztec Labs publishes the Desktop bundle, which nobody has rebuilt from its source.',
    },
    take: {
      sentiment: 'bad',
      text: 'That bundle holds your keys.',
    },
  },
  servers: {
    see: {
      sentiment: 'warning',
      text: "Alchemy, under Aztec Labs' key, sees deposit addresses and withdrawals in one session without your own node.",
    },
    stop: {
      sentiment: 'good',
      text: 'No finding in the powers table.',
    },
    take: {
      sentiment: 'good',
      text: 'The reviewed release takes no transaction from a server.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'warning',
      text: 'The registered enclave signers, run by Aztec Labs, read each refund they co-sign.',
    },
    stop: {
      sentiment: 'warning',
      text: 'The DAI signers can refuse to co-sign. Anyone can register another from the public image.',
    },
    take: {
      sentiment: 'bad',
      text: "For sUSDS only Aztec Labs' signers can co-sign a refund, since the approved image is unpublished.",
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'Whoever breaks elliptic curves decrypts the notes and payment events published to Ethereum.',
    },
    take: {
      sentiment: 'good',
      text: 'The trusted setup is rated green.',
    },
  },
})
