import { ChainSpecificAddress } from '@l2beat/shared-pure'
import {
  ADVICE_SNIPPETS as A,
  definePrivacyAdversaries,
  PRIVACY_ADVERSARY_SNIPPETS as S,
  toolLink,
} from '../../common/privacyAdversaries'
import type { ProjectPrivacyReferenceApp } from '../../types'

export const TACIT_REPOSITORY = 'https://github.com/z0r0z/tacit'
// html() of the reviewed page equals the file that build/tacit-v2-dapp/build.mjs
// makes at this commit, byte for byte, and its wasm core rebuilds from
// contracts/starfish/wallet.
export const TACIT_COMMIT = '14a7d928a515a985a41998ef601b5827820ed89b'
const SRC = `${TACIT_REPOSITORY}/blob/${TACIT_COMMIT}/`
const APP = SRC + 'build/tacit-v2-dapp/src/'
const WALLET = SRC + 'dapp/starfish/wallet/'
const CHAIN = SRC + 'contracts/starfish/src/TacitBlocksV2.sol'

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
    rebuild: `${SRC}build/tacit-v2-dapp/README.md#build-and-verify`,
  },
  checkedApps: [
    {
      name: 'tacit.finance',
      icon: 'tacit-finance',
      finding:
        'Opens an account only from a wallet signature, so a withdrawal without a gift link needs the depositing wallet connected, and its RPC provider sees that address.',
      fix: 'Offer an account from 24 words, as tacit.wei does.',
      source: WALLET + 'remember.js#L49-L65',
    },
  ],
} satisfies ProjectPrivacyReferenceApp

// The least fee of each note spend stays in its asset's pool, so a block's
// totals give the exact number of spends per asset.
const PUBLIC_ASSET = {
  verdict: 'exposed',
  note: "Each block publishes every asset's pool and share totals, which show how many spends each asset had.",
} as const

export const tacitStarfishAdversaries = definePrivacyAdversaries({
  promise: {
    protects: 'linkage',
    text: 'Hides which deposit funds which withdrawal, and who pays whom and how much inside the chain. Deposits and withdrawals show address, token and amount.',
  },
  cells: {
    publicObserver: {
      sentiment: 'good',
      exposureShort:
        'Notes are hash commitments and a spend publishes only nullifiers that no one can match to a note, so no withdrawal points to its deposit.',
      exposureContinued: `${S.entryExitPublic()} A forced spend publishes the whole spend with the address that posts it, and the exodus links all of the user's spends.`,
      interior: {
        sender: 'private',
        recipient: 'private',
        amount: 'private',
        asset: PUBLIC_ASSET,
        linkage: {
          verdict: 'atRisk',
          note: 'Private only on the ordinary path, since the exodus publishes the link, as does a forced spend or swap sent from the depositing wallet.',
        },
      },
      sources: [
        {
          title: 'A swap on withdrawal is finished by a wallet, in public',
          url: APP + 'app.js#L337',
        },
        {
          title: 'Note commitment and nullifier in the spend relation',
          url: SRC + 'contracts/starfish/spend/src/lib.rs#L115-L165',
        },
        {
          title: 'A forced spend is public as a whole',
          url: CHAIN + '#L934-L942',
        },
        {
          title: 'The exodus reveals the bind key and the nullifier key',
          url: CHAIN + '#L1421-L1432',
        },
        {
          title: "Each block publishes every asset's pool and share totals",
          url: CHAIN + '#L1144-L1151',
        },
      ],
    },
    chainAnalyst: {
      // Young protocol: rated on the design. The header warning names the set.
      sentiment: 'good',
      exposureShort:
        'A withdrawal of a common amount hides among all earlier deposits of that asset.',
      exposureContinued:
        "Any amount is allowed and no wait is enforced, so an unusual amount or a quick exit pairs a withdrawal with its deposit. A withdrawal without a swap is paid inside the leader's block, so no wallet of the user signs or pays gas for it.",
      interior: {
        sender: 'private',
        recipient: 'private',
        amount: 'private',
        asset: PUBLIC_ASSET,
        linkage: {
          verdict: 'atRisk',
          note: 'Private only with a common amount and a wait, among few depositors.',
        },
      },
      sources: [
        {
          title:
            'Depositors are the refund addresses of Deposited events, per asset',
          checked: '2026-12-23',
          url: 'https://etherscan.io/address/0x000000000000001a8f86d612db457d7c0252a282#events',
        },
        {
          title: 'Amounts are typed freely, to eight decimals',
          url: WALLET + 'starfish-v2.js#L1086',
        },
        {
          title:
            'The leader builds a block for a lone spend after a short wait',
          url: SRC + 'starfish-leader/leader.mjs#L161',
        },
        {
          title: 'The block pays out withdrawals as it lands',
          url: CHAIN + '#L1186-L1199',
        },
      ],
    },
    networkObserver: {
      sentiment: 'good',
      exposureShort:
        'An account from 24 words withdraws without a wallet, so over an IP-hiding route no third party can link the withdrawal to its deposit.',
      exposureContinued:
        "On a deposit, the app's default Ethereum endpoints all receive the depositing address. They also receive any name the user pays or withdraws to. An ETH withdrawal gives at least one of them the recipient address, which a shared IP can tie to the deposit.",
      interior: {
        sender: 'private',
        recipient: {
          verdict: 'atRisk',
          note: "Private only when the payer pastes the payee's full Tacit V2 address, since a name is looked up at the endpoints.",
        },
        amount: 'private',
        asset: PUBLIC_ASSET,
        linkage: {
          verdict: 'atRisk',
          note: 'Private only for an account opened with 24 words, with the withdrawal in a new session over an IP-hiding route.',
        },
      },
      sources: [
        {
          title: 'An account from 24 words asks for a wallet only to deposit',
          url: APP + 'entry.js#L379-L411',
        },
        {
          title: "The page's own endpoints and those of the onchain registry",
          url: APP + 'entry.js#L44-L65',
        },
        {
          title: "The depositing wallet's balance is read from every endpoint",
          url: WALLET + 'starfish-v2-wallet.js#L2183-L2190',
        },
        {
          title:
            'The page asks an endpoint whether the recipient address runs code',
          url: APP + 'entry.js#L431-L432',
        },
      ],
    },
    privilegedInsider: {
      sentiment: 'warning',
      exposureShort:
        'Tacit holds no key to any note, but its leader can leave out a spend, which then needs another leader or a public forced spend.',
      exposureContinued:
        "The leader's node sees each deposit and spend whole. Tacit also runs the forwarders in front of it, which see the user's IP, and together they can tie a spend to the depositing address. The node also looks up the payee's full address when the payer enters a name or short address.",
      interior: {
        sender: {
          verdict: 'atRisk',
          note: 'Private only when payments go over an IP-hiding route, in a separate session from the deposit.',
        },
        recipient: {
          verdict: 'atRisk',
          note: "Private only when the payer pastes the payee's full Tacit V2 address, which needs no lookup.",
        },
        amount: 'private',
        asset: 'exposed',
        linkage: {
          verdict: 'atRisk',
          note: 'Private only over an IP-hiding route, with the deposit and the withdrawal in separate sessions.',
        },
      },
      sources: [
        {
          contract: 'TacitV2Page8244',
          title: 'html(): the page, fixed per version',
        },
        {
          title: 'The node keeps each pending spend whole',
          url: SRC + 'contracts/starfish/node/src/serve.rs#L210-L229',
        },
        {
          title: "Requests to Tacit's leader go through Tacit's forwarders",
          url: SRC + 'build/tacit-v2-dapp/README.md#L74',
        },
        {
          title: 'The leader gets a deposit before Ethereum does',
          url: WALLET + 'starfish-v2-wallet.js#L2258-L2263',
        },
        {
          title: 'A short address or name is looked up at the node',
          url: WALLET + 'starfish-v2-wallet.js#L2513-L2559',
        },
      ],
    },
    futureAdversary: {
      sentiment: 'good',
      exposureShort:
        'An elliptic-curve break opens no account made from 24 words, since its notes are hashes and its memos also need a break of ML-KEM-768.',
      exposureContinued: `${S.walletSignatureAccounts()} The break recovers that key once the wallet has sent a transaction, and with it the notes and links of the account.`,
      interior: {
        sender: 'atRisk',
        recipient: 'atRisk',
        amount: 'atRisk',
        asset: PUBLIC_ASSET,
        linkage: {
          verdict: 'atRisk',
          note: 'Private only for an account opened with 24 words.',
        },
      },
      sources: [
        {
          title: 'The key is a hash of one wallet signature',
          url: SRC + 'dapp/evm-wallet.js#L72-L90',
        },
        {
          title: 'The 24 words are random and hold the account key itself',
          url: APP + 'phrase.js#L1-L10',
        },
        {
          title: "A memo's secret takes both ML-KEM-768 and secp256k1",
          url: SRC + 'contracts/starfish/wallet/src/memo.rs#L63-L65',
        },
      ],
    },
  },
  advice: [
    {
      name: 'Load',
      text: `Open the reviewed page by its CID in ${toolLink('ipfsDesktop')} and save the file, as the App section describes. A copy from tacit.wei.limo needs its hash checked.`,
      against: ['privilegedInsider'],
      outside: true,
    },
    {
      name: 'Account',
      text: 'Choose "Use a recovery phrase instead" and make a new account from 24 words, not from your wallet. Move the balance of an older account there with a private send.',
      against: ['networkObserver', 'futureAdversary'],
    },
    {
      name: 'Deposit',
      text: 'Connect a wallet and deposit a common amount of ETH, the rated asset with the most depositors.',
      against: ['chainAnalyst'],
    },
    {
      name: 'Pay',
      text: `Open the saved file in ${toolLink('torBrowser')} and enter your 24 words with no wallet connected. Paste the payee's full Tacit V2 address instead of a name or short address.`,
      against: ['networkObserver', 'privilegedInsider'],
      outside: true,
    },
    {
      name: 'Wait',
      text: A.wait,
      against: ['chainAnalyst'],
      randomWait: true,
    },
    {
      name: 'Withdraw',
      text: `Open the saved file in ${toolLink('torBrowser')}, enter your 24 words with no wallet connected, and withdraw without a swap. ${A.freshAddress} ${A.commonAmounts}`,
      against: [
        'publicObserver',
        'chainAnalyst',
        'networkObserver',
        'privilegedInsider',
      ],
      outside: true,
    },
  ],
})
