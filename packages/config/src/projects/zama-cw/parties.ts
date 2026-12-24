import { defineParties } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const RECOVERY =
  'https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zama-cw/verificationSteps-recovery.md'
const HOSTED_CLIENT = RECOVERY + '#check-the-hosted-client'
const OZ =
  'https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/blob/23ba15402346027f2416667acbb1e741179f8485/contracts/token/ERC7984/'
const WRAPPER =
  'https://github.com/zama-ai/protocol-apps/blob/85eef95c797da20875fe7eeae7f8d212d760486f/contracts/confidential-wrapper/contracts/ConfidentialWrapper.sol'
const SDK =
  'https://github.com/zama-ai/sdk/blob/08b97711e611cc7d555b2fdb1cdeff80e5b90164/packages/sdk/src/'

const RELEASE = {
  to: 'good',
  text: 'Publish the source and a release that users can rebuild and load by its hash.',
} as const

export function zamaCwParties(v: {
  kmsKeyThreshold: number
  kmsThreshold: number
  kmsSignerCount: number
  coprocessorThreshold: number
  coprocessorSignerCount: number
  pauserCount: number
  multisigA: string
  multisigB: string
}) {
  return defineParties({
    scope:
      'Wrap USDC, transfer cUSDC privately and unwrap it on Ethereum. The ratings exclude swaps and yield vaults.',
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'The amounts you wrap and unwrap are public. They cap what you can have paid. A new address that wraps 100 USDC pays at most 100 cUSDC.',
        improvement: {
          to: 'good',
          text: 'Let users wrap and unwrap through a shared pool that hides which cUSDC account an amount belongs to.',
        },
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
            title:
              'ERC-7984: public sender, recipient and encrypted amount per transfer',
            url: 'https://eips.ethereum.org/EIPS/eip-7984',
          },
          {
            title: 'Explore the public amounts at wrapping and unwrapping',
            url: 'https://sekuba.github.io/zama-graph/',
            checked: '2026-12-19',
          },
        ],
      },
    },
    app: {
      who: 'Zama, which hosts the app',
      privacy: {
        sentiment: 'bad',
        text: 'Zama can change the page at any visit and read your amounts before encryption.',
        improvement: RELEASE,
        sources: [
          {
            title: 'Reviewed deployment and delivery',
            section: 'reference-app',
          },
          {
            title: 'Inputs are encrypted on the device',
            url: `${SDK}worker/encrypt.worker.ts#L118-L134`,
          },
          {
            title: 'Balance reads use a device ML-KEM key pair',
            url: `${SDK}credentials/keypair-vault.ts#L118-L133`,
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'The same page can change the amount before encryption. Your wallet shows an opaque value and cannot check how much leaves your balance.',
        improvement: RELEASE,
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
      who: "Zama's relay and address screening, blockchain read providers",
      privacy: {
        sentiment: 'good',
        text: "Zama's relay cannot see how much you send. The app encrypts the amount on your device.",
        sources: [
          {
            title: 'Encryption in the browser',
            url: SDK + 'worker/encrypt.worker.ts#L118-L134',
          },
          {
            title: 'Transfer input sent to the relay',
            url: HOSTED_CLIENT,
          },
        ],
      },
      liveness: {
        sentiment: 'warning',
        text: 'Zama can refuse your address or your requests. A separate client can send them straight to the Gateway, the blockchain Zama uses for these requests, and pay the fees in ETH and ZAMA.',
        improvement: {
          to: 'good',
          text: "Release an app that skips Zama's screening and relay and submits to the Gateway itself.",
        },
        sources: [
          {
            title: 'Caller-paid withdrawal and three-signature transfer checks',
            url: RECOVERY,
          },
          {
            title: 'Wallet screening and the built-in relay address',
            url: HOSTED_CLIENT,
          },
          {
            contract: 'ProtocolPayment',
            title: 'The Gateway collects ZAMA from the caller',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'The relay cannot change the amount. The app computes the identifier of each encrypted amount itself and rejects a different one.',
        sources: [
          {
            title:
              'The bundled SDK checks each returned handle against the local ciphertext',
            url: HOSTED_CLIENT,
          },
        ],
      },
    },
    keyholders: {
      who: `${v.kmsSignerCount} decryption operators, ${v.coprocessorSignerCount} coprocessors, a ${v.multisigA} and a ${v.multisigB} multisig`,
      privacy: {
        sentiment: 'bad',
        text: `Any ${v.kmsKeyThreshold} of the ${v.kmsSignerCount} decryption operators can decrypt every amount. Either governance multisig can also let an observer read all amounts without notice.`,
        improvement: {
          to: 'warning',
          text: 'Accept only decryption operators that prove they run an enclave image users can rebuild. Delay every governance change by 7 days and keep earlier amounts closed to new observers.',
        },
        sources: [
          {
            title:
              'The key is secret-shared among the operators and holds while at most a third collude',
            url: 'https://docs.zama.org/protocol/protocol/overview/kms',
            checked: '2026-12-19',
          },
          {
            title: 'Observer gets a wildcard delegation without expiration',
            url: `${WRAPPER}#L395-L403`,
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: `Any one of ${v.pauserCount} pausers can halt all tokens at once. Each transfer also needs signatures from ${v.coprocessorThreshold} of ${v.coprocessorSignerCount} coprocessors, which check encrypted amounts. Circle can block a payout after your cUSDC is burned.`,
        improvement: {
          to: 'warning',
          text: 'Let anyone join the coprocessors and decryption operators, let every pause end by itself and delay other changes by 7 days. Make WETH the default token, because Circle can freeze USDC.',
        },
        sources: [
          { contract: 'ConfidentialUSDCWrapper' },
          { contract: 'InputVerification' },
          { section: 'upgrades-and-governance' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `Either governance multisig can upgrade the tokens without notice and take the deposits. Any ${v.kmsThreshold} of the ${v.kmsSignerCount} decryption operators can sign a false payout, and any ${v.coprocessorThreshold} of the ${v.coprocessorSignerCount} coprocessors can falsify balances.`,
        improvement: {
          to: 'warning',
          text: 'Delay every governance change by 7 days. Accept only decryption operators and coprocessors that prove they run an enclave image users can rebuild.',
        },
        sources: [
          { contract: 'KMSVerifier' },
          { contract: 'ConfidentialUSDCWrapper' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'Breaking elliptic curves recovers wallet and governance keys. While the decryption operators answer, those keys open past amounts.',
        improvement: {
          to: 'warning',
          text: 'Let each permission to decrypt a past amount expire. Keep governance from granting new ones for past amounts.',
        },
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
      // The 13 KMS nodes built the reference string for input proofs in turn
      // (threshold-fhe ceremony, all 13 signed its digest on KMSGeneration).
      // Inputs are bound to their sender and cleaned on expansion, so a forged
      // proof reaches no funds. It lets the forger read other users' inputs.
      safety: {
        sentiment: 'good',
        text: 'A forged input proof cannot take your funds or act in your name. It can reveal the amounts other users encrypted. Forging needs the setup secrets of all 13 decryption operators, or an elliptic-curve break.',
        sources: [
          {
            title: 'The 13 operators build the reference string in turn',
            url: 'https://github.com/zama-ai/threshold-fhe/blob/c668fdd32a33270fc3ad2fd92b49267b734463dd/src/execution/zk/ceremony.rs#L704-L745',
          },
          {
            title: 'Every encrypted input is cleaned before use',
            url: 'https://github.com/zama-ai/tfhe-rs/blob/638f4c8bab899659374b98df766ea7eb8acfc55f/tfhe/src/integer/ciphertext/compact_list.rs#L37-L80',
          },
          {
            contract: 'InputVerification',
            title: 'The Gateway publishes every encrypted input',
          },
          {
            title: 'Zama: the input proof is not post-quantum',
            url: 'https://docs.zama.org/protocol/zama-protocol-litepaper',
            checked: '2026-12-24',
          },
        ],
      },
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
    text: 'Send and receive cUSDC directly to avoid public wrap and unwrap amounts. Skip swaps because quotes disclose the amount to Zama. Avoid vaults that share balances with Merkl by default.',
  },
  {
    name: 'Unwrap',
    text: `Unwrap only what you need and only after a while. ${A.commonAmounts}`,
  },
]
