import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

export const umbraParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Any registered recipient could be behind a stealth address.',
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'ScopeLift, or whoever controls its Netlify site, serves the app at each visit and can change it.',
    },
    take: {
      sentiment: 'bad',
      text: 'The served app signs withdrawals with keys it derives, without a wallet prompt.',
    },
  },
  servers: {
    see: {
      sentiment: 'warning',
      text: 'The hosted indexer can link scans to withdrawals. Avoiding it takes a local build, your own node and an IP-hiding route.',
    },
    stop: {
      sentiment: 'warning',
      text: 'ScopeLift can refuse token withdrawals. Funding the stealth address for a direct withdrawal publicly links it to the gas payer.',
    },
    take: {
      sentiment: 'warning',
      text: 'The payer’s RPC can substitute the recipient’s stealth keys and redirect that payment.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'Only you hold your viewing key, and the contracts are immutable.',
    },
    stop: {
      sentiment: 'warning',
      text: 'The owner can raise the toll enough to stop new payments. Existing funds can still leave.',
    },
    take: {
      sentiment: 'good',
      text: 'The owner sets only the toll.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'An elliptic-curve break decrypts each announcement and matches past payments to their recipients from public data alone.',
    },
    take: NO_TRUSTED_SETUP,
  },
})
