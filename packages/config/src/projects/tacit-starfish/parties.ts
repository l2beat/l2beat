import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { defineParties } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import type {
  PartySource,
  PrivacyAdviceStep,
  ProjectPrivacyReferenceApp,
} from '../../types'

export const TACIT_REPOSITORY = 'https://github.com/z0r0z/tacit'
// html() of the reviewed page equals the file that build/tacit-v2-dapp/build.mjs
// makes at this commit, byte for byte, and its wasm core rebuilds from
// contracts/starfish/wallet.
export const TACIT_COMMIT = '623bb29f62b0f6029f15a47416fa394b94ec3301'
const SRC = `${TACIT_REPOSITORY}/blob/${TACIT_COMMIT}/`
const APP = SRC + 'build/tacit-v2-dapp/src/'
const WALLET = SRC + 'dapp/starfish/wallet/'

// Generation 3 of the tacit.wei page, which the name resolved to at review.
export const REFERENCE_PAGE = 'eth:0x00000009DaFf44d0496AA5E2C3c0eF133B2E4Abb'
// The link goes to html() of the pinned contract (F20 in Etherscan's ABI order),
// not tacit.wei.limo, whose name Tacit can point at another page.
export const REFERENCE_APP = {
  name: 'tacit.wei',
  icon: 'tacit-starfish',
  url: `https://etherscan.io/address/${REFERENCE_PAGE.replace('eth:', '')}#readContract#F20`,
  since: '2026-12-23',
  source: { repository: TACIT_REPOSITORY, commit: TACIT_COMMIT },
  delivery: {
    type: 'pinned',
    pin: { type: 'contract', address: ChainSpecificAddress(REFERENCE_PAGE) },
    rebuild: `${SRC}build/tacit-v2-dapp/README.md#build-and-verify`,
  },
  checkedApps: [
    {
      name: 'tacit.finance',
      icon: 'tacit-finance',
      finding:
        'Opens an account only from a wallet signature. A withdrawal then connects the depositing wallet, whose address its RPC provider sees. Only a gift link pays out without a wallet.',
      fix: 'Offer an account from 24 words, as tacit.wei does.',
      source: WALLET + 'remember.js#L45-L60',
    },
  ],
} satisfies ProjectPrivacyReferenceApp

// A public web3:// gateway that serves html() of the page contract unchanged.
const PAGE_LINK = `https://${REFERENCE_PAGE.replace('eth:', '').toLowerCase()}.w4eth.io/`

/** IPFS Desktop's CID of the reviewed page, which holds the file's sha256. */
const PAGE_CID = 'bafkreicoszxvezp3h4j5h4b2xtte2266g72s7jpcjfu3tpndc6bbn5ghky'

const REVIEWED_PAGE: PartySource = {
  section: 'reference-app',
  title: 'Reviewed page and rebuild',
}
export const tacitStarfishParties = defineParties({
  scope:
    'Deposit ETH, pay another user and withdraw on Ethereum with a saved copy of tacit.wei and an account from 24 words.',
  public: {
    privacy: {
      sentiment: 'bad',
      text: 'About 40 addresses could have made the same 0.1 ETH withdrawal. An unusual amount or a quick exit narrows the set further.',
      improvement: {
        to: 'warning',
        text: 'Reach 50 depositors of at least 0.1 ETH. Deposits that return to their own address do not count.',
      },
      sources: [
        {
          title:
            '43 depositors of at least 0.1 ETH, returned deposits left out',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-starfish/verificationSteps-anonymity.md',
          checked: '2026-12-24',
        },
        {
          contract: 'TacitBlocksV2',
          title: 'Each deposit shows address, asset and amount',
        },
      ],
    },
  },
  app: {
    who: 'Tacit, which publishes the page',
    privacy: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. The page is contract code that no one can change.',
      sources: [REVIEWED_PAGE, { contract: 'TacitV2Page8244' }],
    },
    safety: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. The 2/5 Tacit Operations Multisig can point the name tacit.wei at another page, which leaves your saved copy unchanged.',
      sources: [REVIEWED_PAGE, { section: 'upgrades-and-governance' }],
    },
  },
  servers: {
    who: "Tacit's node and the Ethereum endpoints the page lists",
    privacy: {
      sentiment: 'bad',
      text: 'Each request to the leader shows that it comes from a saved copy, which few people run. Tacit can guess that your withdrawal belongs to one of the few deposits made from such a copy. Your notes stay on your device.',
      improvement: {
        to: 'good',
        text: 'Let tacit.wei and tacit.finance send all requests over the same route from a sandboxed frame. Every app and copy then sends the same Origin header.',
      },
      sources: [
        {
          title: 'The wallet scans every block in the browser',
          url: WALLET + 'starfish-v2-wallet.js#L1396-L1406',
        },
        {
          title: 'Requests from a local copy',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-starfish/verificationSteps-network.md#two-copies-of-one-file',
          checked: '2026-12-24',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'The page sends a deposit only after a leader, who builds the blocks, accepts it. Tacit runs the only one it lists. If Tacit refuses, you have to run a leader yourself on a large server.',

      improvement: {
        to: 'good',
        text: 'Let the page deposit when no leader accepts and post the deposit to Ethereum, as it does for payments.',
      },
      sources: [
        {
          title: 'A deposit waits for a leader',
          url: WALLET + 'starfish-v2-wallet.js#L1283-L1291',
        },
        {
          title: "Tacit's leader is the only one listed, you can add your own",
          url: SRC + 'build/tacit-v2-dapp/README.md?plain=1#L57',
        },
        {
          title: 'A leader needs provers on large machines',
          url: SRC + 'docs/STARFISH-SELF-HOST.md?plain=1#L179-L183',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'Your balance counts shares of a pool, whose price the page takes from Ethereum endpoints by default. If all understate it, one payment can spend most of your balance. The steps use your own node instead, which takes a command line option and changed settings in Tor Browser.',
      improvement: {
        to: 'good',
        text: 'Let the page refuse a share value below 1 and show the most a payment can take. Warn before a second try while a refused payment can still land.',
      },
      sources: [
        {
          title: 'A false pool rate under test',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-starfish/verificationSteps-network.md#false-pool-rate',
          checked: '2026-12-24',
        },
      ],
    },
  },
  keyholders: {
    who: 'Two leaders and the 2/5 Tacit Operations Multisig',
    privacy: {
      sentiment: 'good',
      text: "Only the recipient's keys open a note. No leader or contract role holds a viewing key.",
      sources: [
        {
          title: "A memo is sealed to the recipient's keys",
          url: SRC + 'contracts/starfish/wallet/src/memo.rs#L82-L100',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'If leaders skip your payment, you can post it to Ethereum from the page. After 80 minutes anyone with a large server can produce the block that includes it. The 2/5 multisig can end new deposits.',
      improvement: {
        to: 'good',
        text: 'In the next chain, let users settle an overdue payment on Ethereum with the proof from their own device. Give no one the power to end deposits.',
      },
      sources: [
        {
          contract: 'TacitBlocksV2',
          title: 'backlogged: FORCE_DELAY (1 hour) plus WINDOW (20 minutes)',
        },
        {
          title: 'The page posts a payment that no leader takes',
          url: SRC + 'docs/STARFISH-SELF-HOST.md?plain=1#L118-L121',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'No key can change the contracts or move your ETH. The 2/5 multisig can drop one of the two proof systems after 7 days. The other still checks every block and suffices to refuse a false one.',
      sources: [
        { contract: 'TacitBlocksV2' },
        { section: 'upgrades-and-governance' },
      ],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'bad',
      text: 'Breaking elliptic curves opens no note of an account made from 24 words. Your withdrawal still hides among only about 40 addresses.',

      improvement: {
        to: 'warning',
        text: 'Open new accounts only from 24 words. Reach 50 new depositors of at least 0.1 ETH.',
      },
      sources: [
        {
          title: 'A note opens only with both ML-KEM-768 and secp256k1',
          url: SRC + 'contracts/starfish/wallet/src/memo.rs#L63-L65',
        },
        {
          title: 'The 24 words are random and hold the account key',
          url: APP + 'phrase.js#L1-L10',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'Every block needs two independent proofs today. Only the SP1 proof rests on a trusted setup and on elliptic curves.',
      sources: [
        {
          contract: 'TacitBlocksV2',
          title: 'A block lands only when both verifiers accept it',
        },
        {
          contract: 'ZirenBlockVerifier',
          title: 'The Ziren proof uses hashes and no curve',
        },
        { section: 'trusted-setups' },
      ],
    },
  },
})

export const tacitStarfishAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Load',
    text: `Open the [reviewed page](${PAGE_LINK}) in ${toolLink('torBrowser')} and save it as "Web Page, HTML only". Set up ${toolLink('ipfsDesktop')} as its entry says and import the file. Its CID must be \`${PAGE_CID}\`.`,
    outside: true,
  },
  {
    name: 'Own node',
    text: `Run an ${toolLink('ethereumNode')} that accepts requests from both copies of the page, in Geth with \`--http --http.corsdomain "null,http://127.0.0.1:8080"\`. In ${toolLink('torBrowser')} open \`about:config\` and set \`network.proxy.no_proxies_on\` to \`127.0.0.1:8545\`. In the preferences of its NoScript extension tick LAN under Default, again after each start of the browser.`,
    outside: true,
  },
  {
    name: 'Page settings',
    text: `Open the saved file in ${toolLink('torBrowser')} and replace all addresses under Ethereum endpoints in its settings with \`http://127.0.0.1:8545\`. Tick "Trust only my own node", choose Save and then "Save to file". Whenever you load that file, wait until the page shows "Verified by your node".`,
  },
  {
    name: 'Account',
    text: `In your usual browser open \`http://127.0.0.1:8080/ipfs/${PAGE_CID}\` and load your settings file. Choose "Use a recovery phrase instead", then "Make new words instead", and write down the 24 words. If you lose them, the funds are lost.`,
  },
  {
    name: 'Deposit',
    text: 'On the same page enter the ETH you plan to use and a little more for fees. Choose Deposit and pick your wallet in the window that opens.',
  },
  {
    name: 'Pay',
    text: `Open the saved file in ${toolLink('torBrowser')}, load your settings file and enter your 24 words with no wallet connected. Paste the payee's full Tacit V2 address. A name or short address would tell Tacit whom you pay.`,
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Open the saved file and your settings in ${toolLink('torBrowser')} again and withdraw ETH with no wallet connected. ${A.freshAddress} ${A.commonAmounts}`,
  },
]
