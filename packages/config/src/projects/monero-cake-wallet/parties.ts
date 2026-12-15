import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

export const moneroCakeWalletParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Monero hides the path between swaps. Matching amounts and timing can still give you away.',
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Cake Labs’ Android release holds your viewing keys. No independent rebuild confirms it matches the public source.',
    },
    take: {
      sentiment: 'bad',
      text: 'The same release holds the seed that controls your funds.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: 'Either swap service can demand identification before paying out. A service handling both swaps can match the identities.',
    },
    stop: {
      sentiment: 'warning',
      text: 'Cake offers several providers, but you need a willing swap service on each leg.',
    },
    take: {
      sentiment: 'warning',
      text: 'Each swap pays the deposit address the service returns, and the service holds the funds until it pays out.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'Nobody holds a key into Monero.',
    },
    stop: {
      sentiment: 'good',
      text: 'Monero has no admin key.',
    },
    take: {
      sentiment: 'good',
      text: 'XMR between swaps sits under your own seed.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'An elliptic-curve break identifies the real spend in each Monero ring, revealing the path between swap services.',
    },
    take: NO_TRUSTED_SETUP,
  },
})
