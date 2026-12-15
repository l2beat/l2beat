import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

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
      text: 'Starknet Holdings can read viewing keys through Bramble updates that Chrome installs automatically.',
    },
    take: {
      sentiment: 'bad',
      text: 'New code gets the account key at the next unlock.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: 'Bramble sends your viewing key to the gateway by default. Even with local discovery, a screened deposit gives it to the prover.',
    },
    stop: {
      sentiment: 'warning',
      text: 'Bramble needs a prover with screening credentials for deposits from Starknet addresses.',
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
      sentiment: 'warning',
      text: 'The screener can refuse a deposit from a Starknet address. The same account can still receive payments and withdraw.',
    },
    take: {
      sentiment: 'bad',
      text: "The governance multisig can upgrade the pool at once, and nobody exits without StarkWare's sequencer.",
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'An elliptic-curve break recovers each viewing key directly from the public key stored beside the account, revealing its history.',
    },
    take: NO_TRUSTED_SETUP,
  },
})
