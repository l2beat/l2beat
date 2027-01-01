import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { defineParties, futureBreak } from '../../common/parties'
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
export const TACIT_COMMIT = '14a7d928a515a985a41998ef601b5827820ed89b'
const SRC = `${TACIT_REPOSITORY}/blob/${TACIT_COMMIT}/`
const APP = SRC + 'build/tacit-v2-dapp/src/'
const WALLET = SRC + 'dapp/starfish/wallet/'

// Generation 4 of the tacit.wei page, which the name resolved to at review.
export const REFERENCE_PAGE = 'eth:0x000000007B0abD51C00a2f8ECfC625d983FD1eCA'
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
    rebuild:
      'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-starfish/verificationSteps-build.md',
  },
  checkedApps: [
    {
      name: 'tacit.finance',
      icon: 'tacit-finance',
      finding:
        'Opens an account only from a wallet signature. A withdrawal then connects the depositing wallet, whose address its RPC provider sees. Only a gift link pays out without a wallet.',
      fix: 'Offer an account from 24 words, as tacit.wei does.',
      source: WALLET + 'page.js#L27',
    },
  ],
} satisfies ProjectPrivacyReferenceApp

// A public web3:// gateway that serves html() of the page contract unchanged.
const PAGE_LINK = `https://${REFERENCE_PAGE.replace('eth:', '').toLowerCase()}.w4eth.io/`

/** IPFS Desktop's CID of the reviewed page, which holds the file's sha256. */
const PAGE_CID = 'bafkreiayr7g6fyqjqlgalauvlqfxjjkie54nx5poevhaxlxs5u22m6l6qq'

const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-starfish/'

const REVIEWED_PAGE: PartySource = {
  section: 'reference-app',
  title: 'Reviewed page and rebuild',
}
export const tacitStarfishParties = defineParties({
  scope:
    'Deposit ETH, pay another user and withdraw on Ethereum with a saved copy of tacit.wei and an account from 24 words.',
  start: { party: 'servers', power: 'privacy' },
  public: {
    privacy: {
      sentiment: 'warning',
      text: 'About 70 users (69 addresses) could have made the same 0.1 ETH withdrawal. Each deposited at least that much in one transaction and did not take it back. An unusual amount or a quick exit narrows the set further.',
      improvement: {
        to: 'good',
        text: 'Reach 1,000 depositors of at least 0.1 ETH. Deposits that return to their own address do not count.',
      },
      sources: [
        {
          title:
            '69 depositors of at least 0.1 ETH, returned deposits left out',
          url: VERIFICATION + 'verificationSteps-anonymity.md',
          checked: '2027-01-01',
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
      text: 'You run a fixed release that matches its public source. The 2/5 Tacit Operations Multisig can point the name tacit.wei at another page. Your saved copy stays the same.',
      sources: [REVIEWED_PAGE, { section: 'upgrades-and-governance' }],
    },
  },
  servers: {
    who: "Tacit's leader and forwarders, and the Ethereum endpoints the page lists",
    privacy: {
      sentiment: 'bad',
      text: 'Few people use a local copy of the page. Tacit can match your withdrawal to one of the few deposits made from such copies. Its forwarders see which copy sends a request. Its leader reads the content. Your notes stay on your device.',
      improvement: {
        to: 'good',
        text: 'Let tacit.wei and tacit.finance send the same requests from a sandboxed frame. Every app and copy then shows Tacit the same Origin header.',
      },
      sources: [
        {
          title: "Requests to Tacit's leader go through Tacit's forwarders",
          url: SRC + 'build/tacit-v2-dapp/README.md?plain=1#L74',
        },
        {
          title: "A forwarder run by the receiver's operator hides nothing",
          url: SRC + 'docs/EVM-POOL.md?plain=1#L310-L311',
        },
        {
          title: 'Requests from a saved copy',
          url:
            VERIFICATION +
            'verificationSteps-network.md#two-copies-of-one-file',
          checked: '2026-12-31',
        },
        {
          title: 'The wallet scans every block in the browser',
          url: WALLET + 'starfish-v2-wallet.js#L1855-L1888',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'Tacit can refuse your deposit. The page first asks a leader, who builds the blocks, and lists only the one Tacit runs. You can run your own on a large server.',
      improvement: {
        to: 'good',
        text: 'Let the page deposit when no leader accepts and post the deposit to Ethereum, as it does for payments.',
      },
      sources: [
        {
          title: 'A deposit waits for a leader',
          url: WALLET + 'starfish-v2-wallet.js#L2258-L2263',
        },
        {
          title: "Tacit's leader is the only one listed, you can add your own",
          url: SRC + 'build/tacit-v2-dapp/README.md?plain=1#L71',
        },
        {
          title: "Tacit's leader proves on 96 cores and a GPU",
          url: SRC + 'dapp/starfish/leaders/index.html#L464-L468',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'The page asks public Ethereum servers how much your private balance is worth. If all of them answer too low, one payment can take most of it. The steps ask your own node instead, which takes the command line. A payment shown as refused can still land. A second try with other notes then pays twice.',
      improvement: {
        to: 'good',
        text: 'Let the page check the share value itself, for example with a light client, and show the most a payment can take. Let a second try spend the same notes as the refused payment.',
      },
      sources: [
        {
          title: 'A false pool rate under test',
          url: VERIFICATION + 'verificationSteps-network.md#false-pool-rate',
          checked: '2026-12-31',
        },
        {
          title: 'How a payment picks its notes',
          url: SRC + 'contracts/starfish/wallet/src/wallet.rs#L639-L656',
        },
      ],
    },
  },
  keyholders: {
    who: 'Leaders who hold a seat and the 2/5 Tacit Operations Multisig',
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
      text: "If leaders skip your payment, you can post it to Ethereum from the page. After 80 minutes anyone with a server like Tacit's, with 96 processor cores and a large GPU, can produce the block that includes it. The 2/5 multisig can end new deposits.",
      improvement: {
        to: 'good',
        text: 'In the next chain, let users settle an overdue payment, deposit or withdrawal on Ethereum with the proof from their own device. Give no one the power to end deposits.',
      },
      sources: [
        {
          contract: 'TacitBlocksV2',
          title: 'backlogged: FORCE_DELAY (1 hour) plus WINDOW (20 minutes)',
        },
        {
          title: 'A posted withdrawal and a new leader, tested without proofs',
          url: VERIFICATION + 'verificationSteps-recovery.md',
          checked: '2026-12-31',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'No key can change the contracts or move your ETH. The 2/5 multisig can drop the SP1 proof after 7 days. The Ziren proof still refuses every false block.',
      sources: [
        { contract: 'TacitBlocksV2' },
        { section: 'upgrades-and-governance' },
      ],
    },
  },
  codebreaker: {
    privacy: futureBreak({
      text: 'Breaking the curve secp256k1 opens accounts made from a wallet signature. Your account from 24 words stays closed, but at most 41 of the 69 depositors would remain to hide you.',
      improvement:
        'Open new accounts only from 24 words. Green takes 1,000 depositors with such accounts.',
      sources: [
        {
          title: 'The key is a hash of one wallet signature',
          url: SRC + 'dapp/evm-wallet.js#L72-L90',
        },
        {
          title: 'A note opens only with both ML-KEM-768 and secp256k1',
          url: SRC + 'contracts/starfish/wallet/src/memo.rs#L63-L65',
        },
        {
          title: 'The 24 words are random and hold the account key',
          url: APP + 'phrase.js#L1-L10',
        },
        {
          title: 'Depositors before and after the 24 words',
          url:
            VERIFICATION +
            'verificationSteps-anonymity.md#after-a-break-of-elliptic-curves',
          checked: '2026-12-31',
        },
      ],
    }),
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
    text: `Run an ${toolLink('ethereumNode')} against false values of your balance. It has to accept requests from both copies of the page, in Geth with \`--http\` and \`--http.corsdomain "null,http://127.0.0.1:8080"\`. In ${toolLink('torBrowser')} open \`about:config\` and set \`network.proxy.no_proxies_on\` to \`127.0.0.1:8545\`. In the preferences of its NoScript extension tick LAN under Default, again after each start of the browser.`,
    outside: true,
  },
  {
    name: 'Page settings',
    text: `Open the saved file in ${toolLink('torBrowser')} and replace all addresses under Ethereum endpoints in its settings with \`http://127.0.0.1:8545\`. Tick "Trust only my own node", choose Save and then "Save to file". Each time you open the page, wait for "Verified" and ten more seconds. Then choose "Load from file" and wait for "Verified by your node".`,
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
