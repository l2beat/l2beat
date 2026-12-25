import { curvePower, defineParties } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const PROTOCOL =
  'https://github.com/sunnyside-io/privacy-boost-protocol/blob/5792c139b9529ed80643262d75b5489055be11b0/'
const ANONYMITY =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-anonymity.md'

const RELEASE = {
  to: 'good',
  text: 'Publish the source. Put each release on IPFS, with the vault that holds your keys, and publish a build recipe that gives the same hash.',
} as const

/**
 * @param multisig threshold and size of the admin multisig
 * @param delay wait of a forced withdrawal
 */
export function privacyBoostParties(v: {
  adminMultisig: string
  operatorMultisig: string
  delay: string
}) {
  return defineParties({
    scope:
      'Deposit WETH with the hosted Privacy Boost wallet, pay another user and withdraw WETH to a fresh address on Base.',
    public: {
      privacy: {
        sentiment: 'bad',
        text: 'Only 11 addresses could have made the same 0.1 WETH withdrawal.',
        improvement: {
          to: 'warning',
          text: 'Reach 50 depositors of at least 0.1 WETH. Deposits that return to their own address do not count.',
        },
        sources: [
          {
            title: 'Count of depositors at Base block 74,400,121',
            url: ANONYMITY,
            checked: '2026-12-24',
          },
        ],
      },
    },
    app: {
      who: 'Sunnyside Labs, which hosts the wallet',
      privacy: {
        sentiment: 'bad',
        text: 'Sunnyside Labs can change the page at any visit and read your notes.',
        improvement: RELEASE,
        sources: [{ section: 'reference-app', title: 'Hosted wallet' }],
      },
      safety: {
        sentiment: 'bad',
        text: 'A changed page can copy the recovery phrase that controls your funds.',
        improvement: RELEASE,
        sources: [{ section: 'reference-app', title: 'Hosted wallet' }],
      },
    },
    servers: {
      who: 'Sunnyside Labs and its RPC provider Alchemy',
      privacy: {
        sentiment: 'bad',
        text: "Sunnyside Labs' server holds one of your keys, the nullifying key, and recognises every note you spend. It also learns the recipient of each private payment. Alchemy sees your wallet and account each time you connect.",
        improvement: {
          to: 'warning',
          text: 'Prove payments on the device with a new nullifying key that never leaves it. Keep the account and recipients from the server. Let users set their own RPC.',
        },
        sources: [
          {
            title: 'The server holds the nullifying key of every account',
            url: 'https://app.unpkg.com/@sunnyside-io/privacy-boost@1.3.8/files/dist/keyvault/types.d.ts#L107-L115',
          },
          {
            title: 'A server call names each recipient',
            url: 'https://app.unpkg.com/@sunnyside-io/privacy-boost@1.3.8/files/dist/api/indexer-client.js#L303-L327',
          },
          {
            title: 'Data Alchemy receives',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-wallet.md',
            checked: '2026-12-25',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: "The wallet works only while Sunnyside Labs' server and Alchemy answer. It has no setting to replace either. Leaving without them takes software you write yourself and publishes your account.",
        improvement: {
          to: 'good',
          text: "Let the app sync, prove and submit through any RPC without Sunnyside Labs' server.",
        },
        sources: [
          {
            title: 'Server and RPC addresses are fixed in the page',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-wallet.md',
            checked: '2026-12-25',
          },
          {
            title: 'The SDK builds no proof for a forced withdrawal',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-wallet.md#forced-withdrawal',
            checked: '2026-12-25',
          },
          {
            title: 'A forced withdrawal publishes account and notes',
            url:
              PROTOCOL + 'contracts/src/interfaces/IPrivacyBoost.sol#L582-L591',
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: "Sunnyside Labs' server names the keys behind your payee's wallet address. It can name its own keys and receive one payment before your payee notices. A withdrawal to a public address goes where you typed.",

        improvement: {
          to: 'good',
          text: 'Show each user the full address that contains their keys. A payment to it skips the server.',
        },
        sources: [
          {
            title: 'The server answers a wallet address with the keys to pay',
            url: 'https://app.unpkg.com/@sunnyside-io/privacy-boost@1.3.8/files/dist/api/indexer-client.js#L303-L327',
          },
          {
            contract: 'PrivacyBoost',
            title: 'The signed digest covers every output and the withdrawal',
          },
        ],
      },
    },
    keyholders: {
      who: `Sunnyside Labs' enclave and relay, ${v.adminMultisig} admin and ${v.operatorMultisig} operator multisigs`,
      privacy: {
        sentiment: 'bad',
        text: `Sunnyside Labs' enclave, whose code is unpublished, reads every transfer and note. The contracts accept transfers only from the company's relay. The ${v.adminMultisig} multisig can appoint auditors who can read past payments too.`,

        improvement: {
          to: 'warning',
          text: 'Let users prove and submit private payments and withdrawals themselves at any time, without sharing keys with the enclave. Delay every change by the admin and operator multisigs by 7 days.',
        },
        sources: [
          {
            title: 'Every transfer carries a key for the enclave',
            url: PROTOCOL + 'contracts/src/interfaces/IStructs.sol#L47-L52',
          },
          { contract: 'PrivacyBoost', title: 'allowedRelays has one entry' },
          {
            contract: 'AuditGateway',
            title: 'Only the owner can appoint auditors',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: `The relay can refuse your payment or withdrawal, as can the ${v.operatorMultisig} multisig by removing the relay. A forced withdrawal publishes your account and needs a proof that no released tool builds. The ${v.adminMultisig} multisig can block every exit with an upgrade.`,

        improvement: {
          to: 'warning',
          text: 'Let users prove and submit private payments and withdrawals themselves at any time. Delay every change by the admin and operator multisigs by 7 days.',
        },
        sources: [
          {
            title: 'A forced withdrawal publishes account and notes',
            url:
              PROTOCOL + 'contracts/src/interfaces/IPrivacyBoost.sol#L582-L591',
          },
          { section: 'upgrades-and-governance' },
          {
            title: 'The SDK builds no proof for a forced withdrawal',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-wallet.md#forced-withdrawal',
            checked: '2026-12-25',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The ${v.adminMultisig} multisig can upgrade the pool at once and take the pooled funds. Without the relay you leave only with your own software, after ${v.delay}.`,

        improvement: {
          to: 'warning',
          text: 'Let users prove and submit private payments and withdrawals themselves at any time. Delay every change by the admin and operator multisigs by 7 days.',
        },
        sources: [
          { section: 'upgrades-and-governance' },
          {
            contract: 'PrivacyBoost',
            title: 'forcedWithdrawalDelay is 3,024,000 blocks of 200 ms',
          },
          {
            title: 'The SDK builds no proof for a forced withdrawal',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-wallet.md#forced-withdrawal',
            checked: '2026-12-25',
          },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'Breaking elliptic curves links past payments. It opens every note except those from portal deposits.',
        improvement: {
          to: 'warning',
          text: 'Encrypt notes to post-quantum keys. Let no wallet signature open the backup or the account history. Reach 50 depositors who use them.',
        },
        sources: [
          {
            title: 'Each output carries keys for its receiver and the enclave',
            url: PROTOCOL + 'contracts/src/interfaces/IStructs.sol#L33-L56',
          },
          {
            title: 'A portal note carries no ciphertext',
            url: PROTOCOL + 'contracts/src/interfaces/IStructs.sol#L134-L141',
          },
        ],
      },
      safety: curvePower(
        'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the pool. The trusted setup is weak too, with only 16 contributions per circuit.',
      ),
    },
  })
}

export const privacyBoostAdvice = (v: {
  /** The pool that deposits go to. */
  pool: string
}): PrivacyAdviceStep[] => [
  {
    name: 'Deposit',
    text: 'Open the [personal wallet](https://app.privacyboost.io/personal), since the start page opens an app for companies. Write down the recovery phrase it creates. Choose Shield and enter a common amount of WETH such as 0.1.',
  },
  {
    name: 'Check the contract',
    text: `Sunnyside Labs' server tells the app where to deposit. In MetaMask, click the name beside Spender in the allowance request and beside Interacting with in the deposit. Confirm only if both show \`${v.pool}\`.`,
  },
  {
    name: 'Pay',
    text: "Enter your payee's wallet address under Send. Continue only if the review shows the method Private, since a payee without an account gets a payment link. Start small and ask your payee on another channel whether each payment arrived.",
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Choose Unshield, then Another wallet, since the app preselects the wallet you deposited from. Withdraw a common amount such as 0.1 WETH, which arrives without ETH for gas. ${A.freshAddress}`,
  },
]
