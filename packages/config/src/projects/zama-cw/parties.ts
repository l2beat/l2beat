import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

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
        sentiment: 'bad',
        text: 'Zama can change the amount before encryption. Your wallet signs an opaque value and cannot check how much leaves your balance.',
      },
    },
    servers: {
      see: {
        sentiment: 'warning',
        text: 'Zama receives each swap amount in cleartext. Ordinary confidential transfers keep their amounts from the quote service.',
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
        text: `Any ${v.kmsKeyThreshold} of ${v.kmsSignerCount} KMS operators can decrypt every amount. Governance can also appoint an observer immediately.`,
      },
      stop: {
        sentiment: 'warning',
        text: 'The token owner can block users. A wrapper can also enforce its underlying token’s blacklist.',
      },
      take: {
        sentiment: 'bad',
        text: `Governance can upgrade wrappers immediately. Any ${v.kmsThreshold} of ${v.kmsSignerCount} KMS signers can release funds, and without a quorum no unwrap finishes.`,
      },
    },
    codebreaker: {
      see: {
        sentiment: 'bad',
        text: 'An elliptic-curve break recovers wallet and governance keys. While the KMS answers, those keys authorize decryption of past amounts.',
      },
      take: NO_TRUSTED_SETUP,
    },
  })
}
