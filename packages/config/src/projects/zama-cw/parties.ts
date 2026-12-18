import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const OZ =
  'https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/blob/23ba15402346027f2416667acbb1e741179f8485/contracts/token/ERC7984/'
const WRAPPER =
  'https://github.com/zama-ai/protocol-apps/blob/85eef95c797da20875fe7eeae7f8d212d760486f/contracts/confidential-wrapper/contracts/ConfidentialWrapper.sol'
const SDK =
  'https://github.com/zama-ai/sdk/blob/08b97711e611cc7d555b2fdb1cdeff80e5b90164/packages/sdk/src/'

export function zamaCwParties(v: {
  kmsKeyThreshold: number
  kmsThreshold: number
  kmsSignerCount: number
  coprocessorThreshold: number
  coprocessorSignerCount: number
}) {
  return defineParties({
    scope:
      'Wrap USDC, transfer cUSDC privately and unwrap it on Ethereum. The ratings exclude swaps and yield vaults.',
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
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
          { contract: 'ConfidentialUSDCWrapper' },
        ],
      },
    },
    servers: {
      see: {
        sentiment: 'good',
        text: 'The app encrypts the transfer amount on your device. The relay receives the encrypted input and its proof.',
        sources: [
          {
            title: 'Encryption in the browser',
            url: SDK + 'worker/encrypt.worker.ts#L118-L134',
          },
          {
            title: 'Transfer input sent to the relay',
            url: 'https://app.zama.org/_next/static/immutable/chunks/2ib079qtygbl0.js',
            checked: '2026-12-16',
          },
        ],
      },
      stop: {
        sentiment: 'UnderReview',
        text: 'The app requires Zama’s screening and relay. The Gateway accepts direct requests for a fee. Completing a transfer without the relay remains unverified.',
        sources: [
          {
            contract: 'ProtocolPayment',
            title: 'ZAMA fees charged to the sender',
          },
          {
            title: 'The relay address is fixed in the app',
            url: 'https://app.zama.org/_next/static/immutable/chunks/1fuixkinxkmy-.js',
            checked: '2026-12-16',
          },
          {
            title: 'The app screens the connected address',
            url: 'https://app.zama.org/_next/static/immutable/chunks/2qr3bc5e4-xfl.js',
            checked: '2026-12-16',
          },
          {
            contract: 'InputVerification',
            title:
              'verifyProofRequest takes inputs from any sender that pays the ZAMA fee',
          },
          {
            contract: 'Decryption',
            title:
              'Decryption requests come from any sender that pays the ZAMA fee',
          },
        ],
      },
      take: {
        sentiment: 'good',
        text: 'The app computes an identifier for each encrypted input and rejects any mismatch in the relay’s reply. The relay cannot substitute another amount.',
        sources: [
          {
            title:
              'The bundled SDK checks each returned handle against the local ciphertext',
            url: 'https://app.zama.org/_next/static/immutable/chunks/2ib079qtygbl0.js',
            checked: '2026-12-16',
          },
        ],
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
        sentiment: 'bad',
        text: `Encrypted inputs need ${v.coprocessorThreshold} of ${v.coprocessorSignerCount} coprocessor signatures. The cUSDC wrapper enforces USDC’s blacklist. Any Gateway pauser can halt transfers.`,
        sources: [
          { contract: 'ConfidentialUSDCWrapper' },
          { contract: 'InputVerification' },
          { section: 'upgrades-and-governance' },
        ],
      },
      take: {
        sentiment: 'bad',
        text: `Governance can upgrade wrappers immediately. Any ${v.kmsThreshold} of ${v.kmsSignerCount} KMS signers can authorize an incorrect payout. Without a quorum, you cannot unwrap.`,
        sources: [
          { contract: 'KMSVerifier' },
          { contract: 'ConfidentialUSDCWrapper' },
          { section: 'upgrades-and-governance' },
        ],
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
    text: 'Decline the prompt to share analytics with Google Analytics and Sentry.',
  },
  {
    name: 'Pay',
    text: 'Pay and get paid inside the confidential token, since wraps and unwraps show their amounts. Skip swaps and vaults. Swap quotes disclose the amount to Zama and set the minimum payout. Vaults share balances with Merkl by default.',
  },
  {
    name: 'Unwrap',
    text: `Unwrap only what you need and only after a while. ${A.commonAmounts}`,
  },
]
