// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export const tacitPayParties = defineParties({
  public: {
    see: {
      sentiment: 'warning',
      text: "anon.wei's withdrawals hide only among its own deposits.",
    },
  },
  app: {
    see: {
      sentiment: 'warning',
      text: 'The page in the pinned contract cannot change. Loading a saved copy with its hash checked takes command-line work.',
    },
    take: {
      sentiment: 'warning',
      text: 'Through anon.wei.limo the gateway serves unchecked bytes, and a Z DAO vote can repoint the name.',
    },
  },
  servers: {
    see: {
      sentiment: 'warning',
      text: "Tacit's relay sees each exit's recipient with the IP that asked, and each deposit address you view in the app.",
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
      text: "Whoever breaks elliptic curves recovers each signed-in wallet's key, which opens its notes.",
    },
    take: {
      sentiment: 'bad',
      text: 'The trusted setup is rated red.',
    },
  },
})
