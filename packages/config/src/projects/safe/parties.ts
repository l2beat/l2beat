// Prototype of the rosette proposal. Rated by the draft framework for the
// Safe{Wallet} web app at web-v1.110.0 (commit 59e5ff41), read in source.
// The page is hosted and a separate wallet holds the keys.

import { defineParties } from '../../common/parties'

export const safeParties = defineParties({
  public: {
    see: {
      sentiment: 'neutral',
      text: 'Owners, thresholds and transactions are public by design.',
    },
  },
  app: {
    take: {
      sentiment: 'warning',
      text: 'Safe Labs serves the page at each visit and can change it at once. A changed page can ask your wallet to sign another transaction, so read the fields your wallet shows.',
    },
  },
  servers: {
    stop: {
      sentiment: 'warning',
      text: "The app loads only through Safe's Client Gateway, which also collects the signatures. Eternal Safe and safe-cli work with a node alone.",
    },
    take: {
      sentiment: 'warning',
      text: "Safe's Client Gateway supplies the fields a co-signer signs and their decoded view. A swapped transaction shows only in the raw fields, on screen and in your wallet.",
    },
  },
  keyholders: {
    stop: {
      sentiment: 'good',
      text: 'No contract role stands between an account and its owners.',
    },
    take: {
      sentiment: 'good',
      text: 'The implementations, factories and fallback handlers are immutable and have no owner.',
    },
  },
  codebreaker: {
    take: {
      sentiment: 'good',
      text: 'No trusted setup. A bug in an implementation would reach every account that uses it.',
    },
  },
})
