import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const OZ =
  'https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/blob/23ba15402346027f2416667acbb1e741179f8485/contracts/token/ERC7984/'
const WRAPPER =
  'https://github.com/zama-ai/protocol-apps/blob/85eef95c797da20875fe7eeae7f8d212d760486f/contracts/confidential-wrapper/contracts/ConfidentialWrapper.sol'
const SDK =
  'https://github.com/zama-ai/sdk/blob/62722240e80cb22af80e88894b8da4eba0616ed0/packages/sdk/src/'

export function zamaCwParties(v: {
  kmsKeyThreshold: number
  kmsThreshold: number
  kmsSignerCount: number
  coprocessorThreshold: number
  coprocessorSignerCount: number
}) {
  return defineParties({
    public: {
      see: {
        sentiment: 'warning',
        text: "An account's balance is bounded by its public wraps and unwraps.",
        sources: [
          {
            title: 'Wrap event carries the clear amount',
            url: `${OZ}extensions/ERC7984ERC20Wrapper.sol#L256`,
          },
          {
            title: 'Unwrap makes the burned amount publicly decryptable',
            url: `${OZ}extensions/ERC7984ERC20Wrapper.sol#L262-L268`,
          },
          {
            title: 'Either party can disclose a transfer amount',
            url: `${OZ}ERC7984.sol#L202-L209`,
          },
          {
            contract: 'SteakcUSDCDepositBatcher',
            title:
              'Batchers log every depositor and unwrap each batch total publicly',
          },
          {
            title:
              'ERC-7984: public sender, recipient and encrypted amount per transfer',
            url: 'https://eips.ethereum.org/EIPS/eip-7984',
          },
          {
            title:
              'Explorer linking unwraps to their wraps: 95% link to a single wrap (October 2026)',
            url: 'https://sekuba.github.io/zama-graph/',
          },
          {
            contract: 'ConfidentialSwap',
            title:
              'Market makers decrypt each order and its decoys through a shared delegation',
          },
        ],
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: 'Zama, or whoever controls app.zama.org, serves closed code at each visit that reads amounts before encryption.',
        sources: [
          {
            title: 'Served app, deployment dpl_8nxK5TFwZggVq61MJ5AzJorbdsYe',
            checked: '2026-11-11',
            url: 'https://app.zama.org',
          },
          {
            title: 'Inputs are encrypted on the device',
            url: `${SDK}worker/encrypt.worker.ts#L118-L134`,
          },
          {
            title: 'Balance reads use a device ML-KEM key pair',
            url: `${SDK}credentials/keypair-vault.ts#L118-L133`,
          },
          {
            title: 'Sharing vault balances with Merkl is on by default',
            url: 'https://www.zama.org/post/confidential-rewards-with-merkl-are-now-available-to-claim',
          },
        ],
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
        sources: [
          {
            title:
              'The key is secret-shared among the operators and holds while at most a third collude',
            url: 'https://docs.zama.org/protocol/protocol/overview/kms',
          },
          {
            title: 'Observer gets a wildcard delegation without expiration',
            url: `${WRAPPER}#L395-L403`,
          },
          {
            contract: 'ConfidentialSwap',
            title:
              'The compliance address decrypts every intent, quote and settlement',
          },
        ],
      },
      stop: {
        sentiment: 'warning',
        text: `Each encrypted input needs signatures from ${v.coprocessorThreshold} of ${v.coprocessorSignerCount} coprocessors. The token owner can block users. A wrapper can also enforce the underlying token’s blacklist.`,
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
        sources: [
          {
            contract: 'Decryption',
            title:
              'A wallet signature authorizes a user decryption request and names the key the reply is encrypted to',
          },
          {
            contract: 'ACL',
            title: 'Permissions on past ciphertexts have no expiry',
          },
          {
            title: 'Coprocessor ciphertext store (public listing)',
            url: 'https://coprocessor-1.mainnet.zama.org/',
            checked: '2026-12-04',
          },
          {
            title: 'Observer gets a wildcard delegation without expiration',
            url: `${WRAPPER}#L395-L403`,
          },
        ],
      },
      take: NO_TRUSTED_SETUP,
    },
  })
}

export const zamaCwAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: 'Reject the analytics prompt, so Google Analytics and Sentry receive nothing.',
  },
  {
    name: 'Pay',
    text: 'Pay and get paid inside the confidential token, since wraps and unwraps show their amounts. Transfer often, even zero amounts, so your balance stops matching your wraps. Skip swaps for amounts that must stay hidden.',
  },
  {
    name: 'Unwrap',
    text: `Unwrap only what you need and only after a while. ${A.commonAmounts}`,
  },
]
