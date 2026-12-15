import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

export const zkmoneyParties = defineParties({
  public: {
    see: {
      sentiment: 'warning',
      text: 'Only zk.money users on Aztec v5 provide cover. Refunds publish amounts that can identify individual deposits.',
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
      sentiment: 'warning',
      text: 'Desktop relies on Aztec Labs for its contract lists, even with custom nodes.',
    },
    take: {
      sentiment: 'UnderReview',
      text: 'The rated Desktop release cannot refund. Whether a server can redirect refunds in later releases remains unverified.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'bad',
      text: 'Registered enclaves read the refunds they sign. The approved sUSDS image is unpublished, so its handling of plaintext cannot be checked.',
    },
    stop: {
      sentiment: 'warning',
      text: 'Aztec Labs can refuse DAI refunds. Another operator can register an enclave using the published DAI image.',
    },
    take: {
      sentiment: 'bad',
      text: 'Only Aztec Labs’ registered signers can authorize sUSDS refunds. Without them, the funds stay locked.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'Whoever breaks elliptic curves decrypts the notes and payment events published to Ethereum.',
    },
    take: setupPower(
      TRUSTED_SETUPS.AztecIgnition,
      'The proofs rely on the public Aztec Ignition ceremony.',
    ),
  },
})
