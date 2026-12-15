import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

export const zcashNearIntentsParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Only the amount and timing of a round trip can pair payout and deposit.',
    },
  },
  app: {
    see: {
      sentiment: 'good',
      text: "Vizor's Linux release rebuilds from public source.",
    },
    take: {
      sentiment: 'good',
      text: 'Its code changes only when you install a release by hand.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "The bridge operator gets each quote's addresses and amount and can hold a swap for a compliance review.",
    },
    stop: {
      sentiment: 'warning',
      text: 'Every entry from Ethereum and exit to it needs Intents Technology.',
    },
    take: {
      sentiment: 'warning',
      text: "During a swap Intents Technology holds the funds, and the app pays the deposit address Vizor's server returns.",
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'Nobody holds a key into the shielded pool.',
    },
    stop: {
      sentiment: 'warning',
      text: 'Single keys can lock any account in the Verifier or pause all swaps, at once.',
    },
    take: {
      sentiment: 'warning',
      text: 'NEAR multisigs can upgrade the bridge contracts at once, which reaches funds inside a swap.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'warning',
      text: 'An elliptic-curve break links swaps sharing a viewing key. Vizor’s Enhance swap privacy uses one-time keys whose derivation still awaits review.',
    },
    take: NO_TRUSTED_SETUP,
  },
})
