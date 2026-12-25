import { defineParties } from '../../common/parties'

import type { PrivacyAdviceStep } from '../../types'

const RECOVERY =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zama-cw/verificationSteps-recovery.md'
const HOSTED_CLIENT = RECOVERY + '#check-the-hosted-client'
const OZ =
  'https://github.com/OpenZeppelin/openzeppelin-confidential-contracts/blob/23ba15402346027f2416667acbb1e741179f8485/contracts/token/ERC7984/'
const SDK =
  'https://github.com/zama-ai/sdk/blob/08b97711e611cc7d555b2fdb1cdeff80e5b90164/packages/sdk/src/'

const RELEASE = {
  to: 'good',
  text: 'Publish the source. Put each release on IPFS with a build recipe that gives the same hash.',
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
  gatewayMultisig: string
}) {
  return defineParties({
    scope:
      'Wrap USDC, transfer cUSDC privately and unwrap it on Ethereum. The ratings exclude swaps and yield vaults.',
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'The amounts you wrap and unwrap are public and limit what you can have paid. A new address that wraps 100 USDC and receives nothing pays at most 100 cUSDC.',

        improvement: {
          to: 'good',
          text: 'Let users wrap and unwrap through a shared pool that hides which cUSDC account an amount belongs to. Reach 1,000 users in it.',
        },
        sources: [
          {
            title: 'Wrap event carries the clear amount',
            url: OZ + 'extensions/ERC7984ERC20Wrapper.sol#L256',
          },
          {
            title: 'Unwrap makes the burned amount publicly decryptable',
            url: OZ + 'extensions/ERC7984ERC20Wrapper.sol#L262-L268',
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
          { section: 'reference-app', title: 'Hosted web app' },
          {
            title: 'Inputs are encrypted on the device',
            url: SDK + 'worker/encrypt.worker.ts#L118-L134',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'A changed page can change the amount before encryption. Your wallet shows an opaque value and cannot check how much leaves your balance.',
        improvement: RELEASE,
        sources: [
          { section: 'reference-app', title: 'Hosted web app' },
          {
            contract: 'ConfidentialUSDCWrapper',
            title: 'confidentialTransfer takes an encrypted amount',
          },
        ],
      },
    },
    servers: {
      who: "Zama's relay and address screening, blockchain read providers",
      privacy: {
        sentiment: 'UnderReview',
        text: "The app encrypts the amount on your device with files that Zama's relay names. It checks them against Ethereum. We have not confirmed whose server answers that check.",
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
        text: 'Zama screens your address and can refuse it. Your own client can send requests straight to the Gateway, the blockchain Zama uses for them, and pay the fees in ETH and ZAMA.',
        improvement: {
          to: 'good',
          text: "Release an app that skips Zama's screening and relay and submits to the Gateway itself.",
        },
        sources: [
          {
            title: 'One address paid the Gateway itself and withdrew 10 USDC',
            url: RECOVERY + '#check-a-caller-paid-withdrawal',
          },
          {
            title: 'Wallet screening and the built-in relay address',
            url: HOSTED_CLIENT,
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
      who: `${v.kmsSignerCount} decryption operators, ${v.coprocessorSignerCount} coprocessors, ${v.multisigA}, ${v.multisigB} and ${v.gatewayMultisig} multisigs, Circle`,
      privacy: {
        sentiment: 'bad',
        text: `Any ${v.kmsKeyThreshold} of the ${v.kmsSignerCount} decryption operators can decrypt every amount. Either governance multisig can also let an observer read all amounts without notice.`,
        improvement: {
          to: 'warning',
          text: 'Accept only decryption operators that prove they run an enclave image users can rebuild. Delay every governance change by 7 days and keep governance from opening earlier amounts.',
        },
        sources: [
          {
            contract: 'ProtocolConfig',
            title: 'Five shares decrypt, one more than getMpcThreshold',
          },
          {
            contract: 'ConfidentialUSDCWrapper',
            title: 'addObserver: the owner opens every amount to an address',
          },
          { section: 'upgrades-and-governance' },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: `Any one of ${v.pauserCount} pausers can halt all tokens at once. Transfers need signatures from ${v.coprocessorThreshold} of ${v.coprocessorSignerCount} coprocessors, unwraps from ${v.kmsThreshold} of ${v.kmsSignerCount} decryption operators. Circle can block a payout after your cUSDC is burned.`,
        improvement: {
          to: 'warning',
          text: 'Let anyone who runs the rebuildable enclave join as coprocessor or decryption operator. Let every pause work once and end within 30 days. Give users 7 days without a pause before any other change. Make WETH, which no issuer can freeze, the default token.',
        },
        sources: [
          { contract: 'ConfidentialUSDCWrapper' },
          {
            contract: 'GatewayConfig',
            title: 'Thresholds of coprocessors and decryption operators',
          },
          { section: 'upgrades-and-governance' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `Either governance multisig can upgrade the tokens at once and take the deposits. Any ${v.kmsThreshold} of the ${v.kmsSignerCount} decryption operators can sign a false payout. Any ${v.coprocessorThreshold} of the ${v.coprocessorSignerCount} coprocessors can falsify balances.`,
        improvement: {
          to: 'warning',
          text: 'Delay every governance change by 7 days. Accept only decryption operators and coprocessors that prove they run an enclave image users can rebuild.',
        },
        sources: [
          {
            contract: 'InputVerifier',
            title:
              '3 of 5 coprocessor signatures make an encrypted amount valid',
          },
          { contract: 'KMSVerifier' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'Breaking elliptic curves reveals your wallet key and the governance keys. With either, an attacker can ask the operators to decrypt your past amounts.',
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
            contract: 'ConfidentialUSDCWrapper',
            title: 'addObserver: the owner opens every amount to an address',
          },
        ],
      },
      // The 13 KMS nodes built the reference string for input proofs in turn
      // and publish no transcript. The coprocessors only drop the carries of an
      // input, so a forged one can hold values that break the balance check.
      safety: {
        sentiment: 'bad',
        text: 'At most 13 operators ran the trusted setup of the proofs behind encrypted amounts. Whoever holds all their secrets can unwrap more cUSDC than they own and drain the USDC.',
        improvement: {
          to: 'good',
          text: 'Hold an announced, open ceremony with at least 150 contributions by publicly identified people. Publish every contribution.',
        },
        sources: [
          {
            title: 'From a forged input to an oversized payout',
            url: RECOVERY + '#effect-of-a-forged-input',
            checked: '2026-12-25',
          },
        ],
      },
    },
  })
}

export const zamaCwAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: 'Choose Reject on the prompt "Help us improve the app", which shares analytics with Google Analytics and Sentry. Sign in with an address that has past transactions on Ethereum, since the screening by Zama refuses unused ones.',
  },
  {
    name: 'Pay',
    text: 'Send and receive cUSDC directly to avoid public wrap and unwrap amounts. Skip swaps, since the app sends Zama the amount in clear text to get a quote. Before a vault deposit, turn off "Eligible for ZAMA rewards", which shares your balance with Merkl.',
  },
  {
    name: 'Unwrap',
    text: 'Choose Unshield (unwrap) for only a part of what you hold, after several payments have arrived. An unwrap after a single payment can reveal its amount. Splitting does not help, since anyone can add up the unwraps of an address.',
  },
]
