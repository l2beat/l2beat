import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { curvePower, defineParties } from '../../common/parties'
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
      'https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/deploy/repin.sh',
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

const REVIEWED_PAGE = {
  section: 'reference-app',
  title: 'Reviewed page and rebuild',
} as const

export const tacitPayParties = defineParties({
  scope:
    'Deposit ETH on Ethereum with a saved copy of anon.wei. Send it to a second account of yours and withdraw 0.1 ETH to a fresh address.',
  public: {
    privacy: {
      sentiment: 'bad',
      text: 'Only 12 addresses could have made the same 0.1 ETH withdrawal. Transactions from anon.wei look different onchain from those of tacit.finance. With one format for all wallets there would be about 55.',
      improvement: {
        to: 'warning',
        text: 'Let tacit.finance fill every unused output with a note of zero value, as anon.wei does.',
      },
      sources: [
        {
          title: 'Depositors by pattern to block 26,696,515',
          checked: '2026-12-24',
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
      text: 'You run a fixed release that matches its public source. The Z DAO can point the name anon.wei at another page, which leaves your saved copy unchanged.',
      sources: [REVIEWED_PAGE, { section: 'upgrades-and-governance' }],
    },
  },
  servers: {
    who: "Tacit's relay, which the Z DAO can swap, and public RPC endpoints",
    privacy: {
      sentiment: 'bad',
      text: 'Each request shows that it comes from a saved copy, which few people run. The RPC endpoints can guess that your withdrawal belongs to one of the few deposits made from such a copy. The second account in the steps hides the direct link but not this clue.',
      improvement: {
        to: 'good',
        text: 'Offer an account from 24 words, as tacit.wei, the app of Tacit Starfish, does. Let anon.wei and tacit.finance send all requests over the same route from a sandboxed frame. Servers then no longer see which app or copy sends a request (Origin header).',
      },
      sources: [
        {
          title: 'Requests of each session',
          checked: '2026-12-24',
          url:
            VERIFICATION +
            'verificationSteps-app.md#second-account-in-tor-browser',
        },
      ],
    },
    liveness: {
      sentiment: 'good',
      text: `If the relay refuses, the page can send the withdrawal from another wallet of yours without a link to the deposit. For that, open the page in Tor Browser from your own IPFS node, which takes [one changed setting](${VERIFICATION}verificationSteps-app.md#limits-of-a-wallet-account).`,
      sources: [
        { title: 'Switch to your own wallet', url: PAGE + '#L5564-L5575' },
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
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'Your proof fixes recipient, amount and fee. After you confirm, the page accepts a relay fee up to 20% higher than shown.',
      improvement: {
        to: 'good',
        text: 'Ask the user again before the page accepts a higher fee.',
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
    privacy: {
      sentiment: 'bad',
      text: 'Breaking elliptic curves opens the notes of every account made by signing with a wallet that has sent a transaction. Accounts from a random key still hide among only 12 addresses.',

      improvement: {
        to: 'warning',
        text: 'Open new accounts only from a random key and let every wallet fill unused outputs. Reach 50 new depositors of at least 0.1 ETH.',
      },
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
          title: 'Depositors by pattern to block 26,696,515',
          checked: '2026-12-24',
          url: VERIFICATION + 'verificationSteps-anonymity.md',
        },
      ],
    },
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
    name: 'Second key',
    text: 'Make a random key of 64 characters from 0-9 and a-f, for example with `openssl rand -hex 32`. If you lose it, the funds are lost.',
    outside: true,
  },
  {
    name: 'Second account',
    text: `Open the saved file in ${toolLink('torBrowser')}. Choose "Sign in", then "Paste a key instead", and copy the address from the account button at the top right. The red warning on the page concerns wallet signatures.`,
    outside: true,
  },
  {
    name: 'Sign in',
    text: `In your usual browser open \`http://127.0.0.1:8080/ipfs/${PAGE_CID}\` and sign in with your wallet. The page says to sign only on anon.wei.limo or tacit.finance. This address is safe too, since your IPFS node serves only the file with this hash.`,
  },
  {
    name: 'Shield',
    text: "Choose Ethereum at the top, since the page opens on Base. Shield ETH with the For field empty, a little more than you will withdraw to cover the relay's fees. Then choose Send and paste the second account's address under For.",
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Open the saved file in ${toolLink('torBrowser')} again with the second key and choose Ethereum. Withdraw a common amount such as 0.1 ETH through the relay. ${A.freshAddress}`,
  },
]
