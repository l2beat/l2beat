// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export function zamaCwParties(v: {
  kmsKeyThreshold: number
  kmsThreshold: number
  kmsSignerCount: number
}) {
  return defineParties({
    public: {
      see: {
        sentiment: 'warning',
        text: "An account's balance is bounded by its public wraps and unwraps.",
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: 'Zama, or whoever controls app.zama.org, serves closed code at each visit that reads amounts before encryption.',
      },
      take: {
        sentiment: 'warning',
        text: 'The served app can ask the wallet to sign a confidential transfer to another address, and no wallet can show its amount.',
      },
    },
    servers: {
      see: {
        sentiment: 'warning',
        text: "Zama's quote endpoint gets each typed swap amount in cleartext.",
      },
      stop: {
        sentiment: 'warning',
        text: "Zama's screening endpoint can block an address, and the app then refuses writes. Another client skips it.",
      },
      take: {
        sentiment: 'warning',
        text: "A swap's minimum output comes from Zama's quote, so a low quote lets the market maker settle low.",
      },
    },
    keyholders: {
      see: {
        sentiment: 'bad',
        text: `Any ${v.kmsKeyThreshold} of ${v.kmsSignerCount} KMS operators can decrypt every balance, and the protocol multisigs can appoint an observer at once.`,
      },
      stop: {
        sentiment: 'warning',
        text: 'The protocol multisigs can block a user on a wrapper at once.',
      },
      take: {
        sentiment: 'bad',
        text: `The protocol multisigs can upgrade every wrapper at once, and ${v.kmsThreshold} of ${v.kmsSignerCount} KMS signers can release any amount. An issuer's blacklist passes through the wrapper.`,
      },
    },
    codebreaker: {
      see: {
        sentiment: 'bad',
        text: 'Whoever breaks elliptic curves recovers your wallet key, and the KMS then decrypts your history.',
      },
      take: {
        sentiment: 'good',
        text: 'No trusted setup.',
      },
    },
  })
}
