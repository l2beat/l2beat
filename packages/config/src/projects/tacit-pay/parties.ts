import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { curvePower, defineParties, futureBreak } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep, ProjectPrivacyReferenceApp } from '../../types'

export const REFERENCE_PAGE = 'eth:0x0000000d42137547140b0812E1178F025e08bc49'
export const REFERENCE_APP = {
  name: 'anon.wei',
  url: `https://etherscan.io/address/${REFERENCE_PAGE.replace('eth:', '')}#readContract#F15`,
  since: '2026-11-09',
  delivery: {
    type: 'pinned',
    pin: { type: 'contract', address: ChainSpecificAddress(REFERENCE_PAGE) },
    rebuild:
      'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-pay/verificationSteps-app.md#rebuild-the-page',
  },
  source: {
    repository: 'https://github.com/ERC8244/dapps',
    commit: 'bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986',
  },
  checkedApps: [
    {
      name: 'tacit.finance',
      icon: 'tacit-finance',
      finding:
        "At every sign-in it sends Tacit's relay your deposit addresses, ten in one request. No setting lets you use your own node.",
      fix: 'Read each deposit address in its own request and offer an own-node setting, as anon.wei does.',
      source: 'https://tacit.finance/pay/eth/',
      checked: '2026-12-21',
    },
  ],
} satisfies ProjectPrivacyReferenceApp
const PAGE = `${REFERENCE_APP.source.repository}/blob/${REFERENCE_APP.source.commit}/tacit-pay/dapp/page.html`
export const TACIT_REPOSITORY = 'https://github.com/src-company/tacit'
export const TACIT_COMMIT = '389dd680cf18541eca1c0de922368fde2f5596f5'
const TACIT = `${TACIT_REPOSITORY}/blob/${TACIT_COMMIT}/`

const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-pay/'
// The CID IPFS Desktop shows for html() of the reviewed page, saved as one file.
const PAGE_CID = 'bafkreib3ssvzqaywi4dvmnc525km2ijn3zlqm7qo7fo44fjr7sxm7xu4ba'

// Servers of the deposit session. anon.wei and its registries use neither, so
// the withdrawal session never reaches them.
const DEPOSIT_NODE = 'public-eth.nownodes.io'
const DEPOSIT_MIRROR = 'gateway.pinata.cloud'
// Folder with the proving key and the witness program. The page checks both.
const KEY_CID = 'bafybeia4yvn2zoggvgpjwg5vpwpt6aivjbcm6tgzxoxsukao2nm5yyypfy'

const REVIEWED_PAGE = {
  section: 'reference-app',
  title: 'Reviewed page and rebuild',
} as const

export const tacitPayParties = defineParties({
  scope:
    'Deposit ETH on Ethereum with a saved copy of anon.wei into an account from a random key. Withdraw 0.1 ETH to a fresh address.',
  start: { party: 'public', property: 'privacy' },
  public: {
    privacy: {
      sentiment: 'bad',
      text: 'About 10 users (12 addresses) could have made the same 0.1 ETH withdrawal. Transactions from anon.wei look different onchain from those of tacit.finance.',
      improvement: {
        to: 'warning',
        text: 'Let tacit.finance fill every unused output with a note of zero value, as anon.wei does. Reach 50 users with at least 0.1 ETH. Deposits that return to their own address do not count.',
      },
      sources: [
        {
          title: 'Depositors by pattern to block 26,746,549',
          checked: '2026-12-31',
          url: VERIFICATION + 'verificationSteps-anonymity.md',
        },
        {
          title: 'anon.wei fills an unused output with a note of zero value',
          url: PAGE + '#L2685-L2691',
        },
        {
          title: 'The wallet code of tacit.finance leaves it empty',
          url: TACIT + 'dapp/evm-pool-wallet.js#L934',
        },
      ],
    },
  },
  app: {
    who: 'The Z DAO, which picks the version shown at anon.wei',
    privacy: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. The page is contract code that no one can change.',
      sources: [
        REVIEWED_PAGE,
        {
          title: 'Check the saved page by its hash',
          checked: '2026-12-24',
          url: VERIFICATION + 'verificationSteps-app.md',
        },
        {
          contract: 'TacitPay8244',
          title: 'The page is fixed when the contract is deployed',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. The Z DAO can point the name anon.wei at another page. Your saved copy stays the same.',
      sources: [REVIEWED_PAGE, { section: 'upgrades-and-governance' }],
    },
  },
  servers: {
    who: "Tacit's relay, which the Z DAO can swap, and public RPC endpoints",
    privacy: {
      sentiment: 'warning',
      text: 'Each request shows that it comes from a local copy, which few people run. Together, the servers of your deposit and of your withdrawal could match the two. The steps keep them apart with a blocking rule in the browser and a raw 64-character key from the command line.',
      improvement: {
        to: 'good',
        text: 'Offer an account from 24 words, as tacit.wei does. Let anon.wei and tacit.finance send the same requests to the same servers from a sandboxed frame, so that no server can tell a saved copy from the website.',
      },
      sources: [
        {
          title: 'Requests of the deposit and of the withdrawal',
          checked: '2026-12-31',
          url: VERIFICATION + 'verificationSteps-app.md#quiet-deposit',
        },
      ],
    },
    liveness: {
      sentiment: 'good',
      text: `If the relay refuses, the page can send the withdrawal from another wallet of yours without a link to the deposit. For that, open the page in Tor Browser from your own IPFS node, which takes [one changed setting](${VERIFICATION}verificationSteps-app.md#limits-of-a-wallet-account). If another payment lands first, the page proves yours again, up to eight times in all.`,
      sources: [
        {
          title: "Withdrawal without Tacit's servers",
          url: VERIFICATION + 'verificationSteps-recovery.md',
          checked: '2026-12-31',
        },
        {
          title: 'Wallets on a saved file and on a local copy',
          url:
            VERIFICATION +
            'verificationSteps-app.md#limits-of-a-wallet-account',
          checked: '2026-12-24',
        },
        {
          contract: 'TacitEvmPool',
          title: 'transact accepts a proof from any sender',
        },
        {
          title: 'The page proves again after another payment',
          url: PAGE + '#L2723-L2729',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'After you confirm, the page accepts a relay fee up to 20% higher than shown. Your proof then fixes recipient, amount and fee.',
      improvement: {
        to: 'good',
        text: 'Show the highest relay fee the page accepts before the user confirms.',
      },
      sources: [
        {
          title: 'The page accepts a higher fee by itself',
          url: PAGE + '#L2771-L2779',
        },
        {
          contract: 'TacitEvmPool',
          title: 'transact checks recipient, amount and fee against the proof',
        },
      ],
    },
  },
  keyholders: {
    who: 'No one, since the contracts have no owner',
    privacy: {
      sentiment: 'good',
      text: 'Only the owner of a note can open it. The pool has no administrator.',
      sources: [
        { contract: 'TacitEvmPool', title: 'No owner and no view key' },
      ],
    },
    liveness: {
      sentiment: 'good',
      text: 'No one can pause the pool.',
      sources: [{ contract: 'TacitEvmPool', title: 'No pause function' }],
    },
    safety: {
      sentiment: 'good',
      text: 'No key can change the contracts.',
      sources: [{ section: 'upgrades-and-governance' }],
    },
  },
  codebreaker: {
    privacy: futureBreak({
      text: 'Breaking the curve secp256k1 opens accounts made from a wallet signature. Your account from a random key stays closed, but at most 12 depositing addresses would remain to hide you.',
      improvement:
        'Open new accounts only from a random key. Reach 1,000 depositors with such accounts.',
      sources: [
        {
          title: 'The key is a hash of one wallet signature',
          url: TACIT + 'dapp/identity-message.js#L1-L7',
        },
        {
          title: 'Sign-in also takes a 64-character key',
          url: PAGE + '#L4447-L4451',
        },
        {
          title: 'Depositors by pattern to block 26,746,549',
          checked: '2026-12-31',
          url: VERIFICATION + 'verificationSteps-anonymity.md',
        },
      ],
    }),
    safety: curvePower(
      'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the pool. The trusted setup is weak too, since one party could have made 175 of its 176 contributions.',
      { immutable: true },
    ),
  },
})

export const tacitPayAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Load',
    text: `Open the [reviewed page](https://${REFERENCE_PAGE.replace('eth:', '').toLowerCase()}.w4eth.io/) in ${toolLink('torBrowser')} and save it as "Web Page, HTML only". Set up ${toolLink('ipfsDesktop')} as its entry says and import the file. Its CID must be \`${PAGE_CID}\`.`,
    outside: true,
  },
  {
    name: 'Account key',
    text: 'Make a random key of 64 characters from 0-9 and a-f, for example with `openssl rand -hex 32`. If you lose it, the funds are lost. Save it together with the two [proving files](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-pay/verificationSteps-recovery.md#sources-of-the-proving-key), which every withdrawal needs.',
    outside: true,
  },
  {
    name: 'Account',
    text: `Open the saved file in ${toolLink('torBrowser')}. Choose "Sign in", then "Paste a key instead", enter the key and choose "open". Click the account button at the top right and choose "Copy address". The red warning on the page concerns wallet signatures.`,
  },
  {
    name: 'Block servers',
    text: `Install ${toolLink('ublockOrigin')} in Firefox and add \`*$3p,from=127.0.0.1,to=~${DEPOSIT_NODE}|~${DEPOSIT_MIRROR}\` under My filters, then choose Apply changes. Otherwise the servers that see your withdrawal also see your deposit.`,
    outside: true,
  },
  {
    name: 'Endpoints',
    text: `Open \`http://127.0.0.1:8080/ipfs/${PAGE_CID}\` in Firefox and choose Endpoints at the bottom. Enter \`https://${DEPOSIT_NODE}\` in the field "Ethereum · your own node" and \`none\` as Ethereum relay. Enter \`https://${DEPOSIT_MIRROR}/ipfs/${KEY_CID}/\` as "Another mirror for the proving key" and save.`,
  },
  {
    name: 'Shield',
    text: "On the same page choose Ethereum at the top and connect a wallet extension without signing in. Enter a little more ETH than you will withdraw to cover the relay's fee. Paste your account's address under For and choose Shield.",
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Open the saved file in ${toolLink('torBrowser')} again with your key and choose Ethereum. If your balance is missing, open "Rebuild from the chain" under Activity and choose "Rebuild". Withdraw a common amount such as 0.1 ETH through the relay. ${A.freshAddress}`,
  },
]
