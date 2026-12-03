// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export function hinkalParties(v: { upgradeDelay: string }) {
  return defineParties({
    public: {
      see: {
        sentiment: 'warning',
        text: 'A withdrawal hides among fewer than 1,000 depositors of its token.',
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: "Chrome installs the closed extension's updates by itself, through Hinkal's store account.",
      },
      take: {
        sentiment: 'bad',
        text: 'New code gets the recovery phrase at the next unlock.',
      },
    },
    servers: {
      see: {
        sentiment: 'bad',
        text: "Every note is also sealed to Hinkal's enclave key, and its server gets the nullifying key seconds after wallet creation.",
      },
      stop: {
        sentiment: 'warning',
        text: "Hinkal's relayers can refuse a spend, and the extension sends only through them. Only the SDK relays itself.",
      },
      take: {
        sentiment: 'warning',
        text: "A NEAR Intents bridge pays the deposit address Hinkal's quote returns, unchecked.",
      },
    },
    keyholders: {
      see: {
        sentiment: 'good',
        text: 'No contract role reads a note.',
      },
      stop: {
        sentiment: 'good',
        text: 'The pool has no pause.',
      },
      take: {
        sentiment: 'bad',
        text: `One Safe signer can spend leftover approvals and upgrade the deposit-address factory at once. A verifier that accepts any proof takes ${v.upgradeDelay}.`,
      },
    },
    codebreaker: {
      see: {
        sentiment: 'bad',
        text: "Whoever breaks elliptic curves recovers the enclave's note key and opens every note.",
      },
      take: {
        sentiment: 'bad',
        text: "One contribution made a circuit's setup. Whoever kept its secret forges proofs.",
      },
    },
  })
}
