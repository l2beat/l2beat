import { defineParties, futureBreak } from '../../common/parties'

import type { PrivacyAdviceStep } from '../../types'

const RECOVERY =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zama-cw/verificationSteps-recovery.md'
const HOSTED_CLIENT = RECOVERY + '#check-the-hosted-client'
const KEY_CHECK = RECOVERY + '#check-of-the-encryption-key'
const WRAPPER =
  'https://github.com/zama-ai/protocol-apps/blob/85eef95c797da20875fe7eeae7f8d212d760486f/contracts/confidential-wrapper/contracts/extensions/ERC7984ERC20WrapperUpgradeable.sol'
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
    start: { party: 'servers', property: 'privacy' },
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
            url: WRAPPER + '#L116',
          },
          {
            title: 'Unwrap makes the burned amount publicly decryptable',
            url: WRAPPER + '#L249-L255',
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
      who: 'Zama, for the relay, blockchain reads and address screening',
      privacy: {
        sentiment: 'bad',
        text: "Zama can give your browser a false encryption key and read the amount you send. The app checks the key against Ethereum only through Zama's own server.",
        improvement: {
          to: 'good',
          text: "Read the hashes of the key through the user's wallet, which the SDK already supports, or fix them in the app's code.",
        },
        sources: [
          {
            title: "Zama's server names the key and answers its check",
            url: KEY_CHECK,
            checked: '2026-12-31',
          },
          {
            title: 'The SDK reads through the connection the app chooses',
            url: SDK + 'relayer/fhevm-relayer.ts#L117-L130',
          },
        ],
      },
      liveness: {
        sentiment: 'warning',
        text: 'Zama screens your address and can refuse it. Your own client can skip Zama and submit to the Gateway, the blockchain that takes the requests.',
        improvement: {
          to: 'good',
          text: 'Publish a desktop app on IPFS that submits to the Gateway without the relay and skips the screening. Let it bring ETH and ZAMA there, run a Gateway node and read Ethereum and Arbitrum through nodes the user sets.',
        },
        sources: [
          {
            title: 'One address paid the Gateway itself and withdrew 10 USDC',
            url: RECOVERY + '#check-a-caller-paid-withdrawal',
          },
          {
            title: 'Wallet screening and the built-in relay address',
            url: HOSTED_CLIENT,
            checked: '2026-12-31',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: "Zama's relay cannot swap in another amount, since the app checks the identifier of each encrypted amount. Zama's server could name a false payee for an ENS name or report a sent payment as failed. You enter an address and check a failed payment in your wallet, which avoids both.",
        sources: [
          {
            title:
              'The bundled SDK checks each returned handle against the local ciphertext',
            url: HOSTED_CLIENT,
          },
          {
            title:
              'The app believes the first receipt, from its own endpoint or the wallet',
            url: 'https://github.com/zama-ai/sdk/blob/08b97711e611cc7d555b2fdb1cdeff80e5b90164/packages/react-sdk/src/wagmi/wagmi-provider.ts#L111-L138',
          },
          {
            title: "ENS lookups go to Zama's server",
            url: KEY_CHECK,
            checked: '2026-12-31',
          },
        ],
      },
    },
    keyholders: {
      who: `${v.kmsSignerCount} decryption operators, ${v.coprocessorSignerCount} coprocessors, ${v.multisigA}, ${v.multisigB} and ${v.gatewayMultisig} multisigs, ${v.pauserCount} pausers, Circle`,
      privacy: {
        sentiment: 'bad',
        text: `Any ${v.kmsKeyThreshold} of the ${v.kmsSignerCount} decryption operators can decrypt every amount. Either governance multisig can also at once appoint an observer of all amounts.`,
        improvement: {
          to: 'warning',
          text: 'Accept only operators and coprocessors that prove they run an enclave whose code anyone can rebuild, with new key shares that never leave such enclaves. Let only a security council of at least 8 named members, 75% of whom must sign, change contracts, signers and observers.',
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
        verdict: 'lock funds',
        text: `Any one of ${v.pauserCount} pausers can halt all tokens at once. Transfers need ${v.coprocessorThreshold} of ${v.coprocessorSignerCount} coprocessors. Unwraps need them and ${v.kmsThreshold} of ${v.kmsSignerCount} decryption operators. Circle can stop a payout after your cUSDC is burned.`,
        improvement: {
          to: 'warning',
          text: 'Let anyone who runs the enclave image join without approval, as coprocessor or as decryption operator whose enclave gets a key share. Allow a single 30-day pause, default to WETH and let only a security council of at least 8 named members, 75% of whom must sign, change contracts or remove signers.',
        },
        sources: [
          {
            title: 'An unwrap without the operators stops at the payout',
            url: RECOVERY + '#unwrap-without-the-operators',
            checked: '2026-12-31',
          },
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
          text: "Let only a security council of at least 8 named members, 75% of whom must sign, change contracts and signers. Accept only operators and coprocessors whose signing keys were made inside an enclave whose code anyone can rebuild. Default to WETH, since Circle can replace USDC's code at once.",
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
      privacy: futureBreak({
        text: 'Breaking secp256k1, the curve of Ethereum wallets, reveals your key and the governance keys. With either, an attacker can ask the operators to decrypt your past amounts.',
        improvement:
          'Let each permission to decrypt a past amount expire. Keep governance from granting new ones for past amounts.',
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
      }),
      // The 13 KMS nodes built the reference string for input proofs in turn
      // and publish no transcript. The coprocessors only drop the carries of an
      // input, so a forged one can hold values that break the balance check.
      safety: {
        sentiment: 'bad',
        text: 'At most 13 operators ran the trusted setup of the proofs behind encrypted amounts. Whoever holds all their secrets could unwrap more cUSDC than they own and drain the USDC. We simulated this with public code, not with the deployed coprocessors.',
        improvement: {
          to: 'warning',
          text: "Repeat the setup as an announced, open ceremony with at least 30 contributions by publicly identified people. Publish the client's source and every contribution.",
        },
        sources: [
          { section: 'trusted-setups' },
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
    text: 'Reject the prompt "Help us improve the app". It shares how you use the app with Google Analytics.',
  },
  {
    name: 'Wrap',
    text: 'If you hold no cUSDC yet, wrap a round amount well above your first payment.',
  },
  {
    name: 'Pay',
    text: "Send and receive cUSDC directly to avoid public wrap and unwrap amounts. Enter the recipient's address instead of an ENS name. If a payment shows as failed, do not send it again while your wallet shows it as pending or confirmed. Check that your balance fell by the amount, since a transfer above your balance sends nothing and still succeeds. Skip swaps, since the app [sends Zama the amount in clear text](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zama-cw/verificationSteps-recovery.md#amount-of-a-swap) for a reference price.",
  },
  {
    name: 'Unwrap',
    text: 'Choose Unshield (unwrap) for only a part of what you hold, after several payments have arrived. An unwrap after a single payment can reveal its amount. Keep a rest, since anyone can add up all unwraps of an address.',
  },
]
