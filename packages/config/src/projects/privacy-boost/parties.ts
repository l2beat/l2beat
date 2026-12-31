import { curvePower, defineParties, futureBreak } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const PROTOCOL =
  'https://github.com/sunnyside-io/privacy-boost-protocol/blob/5792c139b9529ed80643262d75b5489055be11b0/'
const ANONYMITY =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-anonymity.md'

const RELEASE = {
  to: 'good',
  text: 'Publish the source with a build recipe that gives the same hash. Put each release on IPFS, including the vault page that holds your keys.',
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
        text: 'Only 13 addresses could have made the same 0.1 WETH withdrawal.',
        improvement: {
          to: 'warning',
          text: 'Reach 50 depositors of at least 0.1 WETH. Deposits that return to their own address do not count.',
        },
        sources: [
          {
            title: 'Count of depositors at Base block 77,424,121',
            url: ANONYMITY,
            checked: '2026-12-31',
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
          text: 'Keep the nullifying key inside an enclave whose code anyone can rebuild. Encrypt sign-in and recipients to it and let users set their own RPC.',
        },
        sources: [
          {
            title: 'The server holds the nullifying key of every account',
            url: 'https://app.unpkg.com/@sunnyside-io/privacy-boost@1.3.8/files/dist/keyvault/types.d.ts#L107-L115',
            checked: '2026-12-31',
          },
          {
            title: 'A server call names each recipient',
            url: 'https://app.unpkg.com/@sunnyside-io/privacy-boost@1.3.8/files/dist/api/indexer-client.js#L303-L327',
            checked: '2026-12-31',
          },
          {
            title: 'Data Alchemy receives',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-wallet.md',
            checked: '2026-12-31',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        verdict: 'lock funds',
        text: "The wallet works only while Sunnyside Labs' server and Alchemy answer, with no setting to replace either. Leaving without them takes your own software and a proving key that we found only on the company's server. It also publishes your account.",
        improvement: {
          to: 'good',
          text: 'Let anyone submit epochs to the pool, for example through a forwarder contract on its relay list. Publish a release on IPFS that ships the proving keys and syncs, proves and submits through any RPC.',
        },
        sources: [
          {
            title: 'Server and RPC addresses are fixed in the page',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-wallet.md',
            checked: '2026-12-31',
          },
          {
            title: 'The SDK builds no proof for a forced withdrawal',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-wallet.md#forced-withdrawal',
            checked: '2026-12-31',
          },
          {
            title: 'A forced withdrawal publishes account and notes',
            url:
              PROTOCOL + 'contracts/src/interfaces/IPrivacyBoost.sol#L582-L591',
          },
          {
            title: 'Forced withdrawal on a fork with a saved proving key',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-recovery.md',
            checked: '2026-12-31',
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: "Sunnyside Labs' server names the keys behind your payee's wallet address. It can name its own keys and receive one payment before your payee notices. A withdrawal to a public address goes where you typed.",

        improvement: {
          to: 'good',
          text: "Show each user the full address that contains their keys. Fix the pool's address in the app.",
        },
        sources: [
          {
            title: 'The server answers a wallet address with the keys to pay',
            url: 'https://app.unpkg.com/@sunnyside-io/privacy-boost@1.3.8/files/dist/api/indexer-client.js#L303-L327',
            checked: '2026-12-31',
          },
          {
            contract: 'PrivacyBoost',
            title: 'The signed digest covers every output and the withdrawal',
          },
        ],
      },
    },
    keyholders: {
      who: `Sunnyside Labs' enclave and relay, ${v.adminMultisig} admin and ${v.operatorMultisig} operator multisigs, Base's council`,
      privacy: {
        sentiment: 'bad',
        text: `Sunnyside Labs' enclave, whose code is unpublished, reads every transfer and note. The contracts accept transfers only from the company's relay. The ${v.adminMultisig} multisig can appoint auditors who can read past payments too.`,

        improvement: {
          to: 'warning',
          text: 'Publish enclave code that anyone can rebuild, prove that it runs and create a new key inside it. Delay every admin multisig change by 7 days and let new versions and auditors read only payments made 7 days after their announcement.',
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
        verdict: 'lock funds',
        text: `The relay can refuse your payment or withdrawal, as can the ${v.operatorMultisig} multisig by removing the relay. A forced withdrawal publishes your account and needs a proof that no released tool builds. The ${v.adminMultisig} multisig can close every exit with an upgrade.`,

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
            checked: '2026-12-31',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The ${v.adminMultisig} multisig can upgrade the pool at once and take the pooled funds. The security council of the rollup Base could do the same through a change of the chain. Without the relay you leave only with your own software, after ${v.delay}.`,

        improvement: {
          to: 'warning',
          text: 'Release a tool that builds the proof for a forced withdrawal. Delay every change by the admin multisig by 14 days, twice the wait of a forced withdrawal.',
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
            checked: '2026-12-31',
          },
        ],
      },
    },
    codebreaker: {
      privacy: futureBreak({
        text: 'Breaking secp256k1, the curve behind Ethereum signatures, links past payments. It opens every note except those from portal deposits.',
        improvement:
          'Protect notes, sign-in and the phrase backup with post-quantum keys that no wallet signature opens. Reach 1,000 depositors who use them.',
        sources: [
          {
            title: 'Notes are encrypted on chain with secp256k1 keys',
            url:
              PROTOCOL +
              'docs/specs/privacy-boost-protocol/10-encryption-message-formats.md?plain=1#L242-L248',
          },
          {
            title: 'A portal note carries no ciphertext',
            url: PROTOCOL + 'contracts/src/interfaces/IStructs.sol#L134-L141',
          },
        ],
      }),
      safety: curvePower(
        'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the pool. The trusted setup is weak too, with only 16 contributions to each withdrawal circuit.',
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
    name: 'Back up',
    text: "Save the [proving keys](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-recovery.md#file-to-save) (430 MB) from Sunnyside Labs' server. With them and your phrase you can withdraw in public with [your own software](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-boost/verificationSteps-recovery.md#withdraw) if that server stops.",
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
    text: `Check on [Basescan](https://basescan.org/address/0x71A0fD3C76E3E937d8275A3cb6a467b70123bD40) that the pool has new transactions since your deposit. Choose Unshield, then Another wallet, since the app preselects the wallet you deposited from. Withdraw a common amount such as 0.1 WETH. To spend it, the address needs ETH for gas from a source without a link to you. ${A.freshAddress}`,
  },
]
