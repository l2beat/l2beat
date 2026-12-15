import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

export const tacitPayParties = defineParties({
  public: {
    see: {
      sentiment: 'warning',
      text: 'The app’s unused outputs distinguish its withdrawals from other clients’ withdrawals, leaving about 50 possible depositors.',
    },
  },
  app: {
    see: {
      sentiment: 'warning',
      text: 'The page in the pinned contract cannot change. Loading a saved copy with its hash checked takes command-line work.',
    },
    take: {
      sentiment: 'warning',
      text: 'A saved copy checked against the contract fixes the spending code. The gateway can change it on every visit.',
    },
  },
  servers: {
    see: {
      sentiment: 'warning',
      text: 'Keeping deposit lookups and exits apart takes a local node in both wallets and a separate route that hides your IP.',
    },
    stop: {
      sentiment: 'warning',
      text: 'Tacit, the only relay the page uses, can refuse a spend. Self-submitting shows your public wallet.',
    },
    take: {
      sentiment: 'good',
      text: 'The relay cannot change recipient, amount or fee, which your spend signature binds.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'No contract role holds a key to any note.',
    },
    stop: {
      sentiment: 'good',
      text: 'The pool cannot be paused, and anyone can submit a proof.',
    },
    take: {
      sentiment: 'good',
      text: 'Pool, router and verifier are immutable.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'warning',
      text: 'An elliptic-curve break exposes notes derived from a wallet that has sent transactions. An independent secret avoids that link.',
    },
    take: setupPower(
      TRUSTED_SETUPS.TacitPay,
      'The final contributions are anonymous. One party could control them all and retain the ability to forge spends.',
    ),
  },
})
