import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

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
      text: 'Desktop stops if Predicate refuses a recipient or fails to answer. Direct submission bypasses screening.',
    },
    take: {
      sentiment: 'warning',
      text: 'Aztec Labs can redirect new deposits by changing the unsigned lists that supply the portal and deposit factory.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'warning',
      text: 'The registered enclave signers read every operation they co-sign. The registry admits only the attested image, which rebuilds.',
    },
    stop: {
      sentiment: 'warning',
      text: 'An enclave can refuse withdrawals. Replacing it requires running and registering the approved image on AWS Nitro.',
    },
    take: {
      sentiment: 'warning',
      text: 'Aztec Labs’ deployer can redirect future payments by changing the name resolver or approving new code for the previous deposit factory.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'An elliptic-curve break opens notes sent to published Aztec addresses. Encrypted sweeps and withdrawals then link both ends.',
    },
    take: setupPower(
      TRUSTED_SETUPS.AztecIgnition,
      'The proofs rely on the public Aztec Ignition ceremony.',
    ),
  },
})
