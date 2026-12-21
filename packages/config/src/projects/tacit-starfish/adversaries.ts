import {
  ADVICE_SNIPPETS as A,
  definePrivacyAdversaries,
  PRIVACY_ADVERSARY_SNIPPETS as S,
} from '../../common/privacyAdversaries'
import type { ProjectPrivacyReferenceApp } from '../../types'

export const TACIT_REPOSITORY = 'https://github.com/z0r0z/tacit'
// The files tacit.finance served for /starfish/ and /starfish/wallet/ at
// review equal the dapp/ tree of this commit, and the wallet's wasm core
// rebuilds from contracts/starfish/wallet byte for byte.
export const TACIT_COMMIT = '325279ec219b088961bd7b96c12acd99e16b36a4'
const SRC = `${TACIT_REPOSITORY}/blob/${TACIT_COMMIT}/`
const WALLET = SRC + 'dapp/starfish/wallet/'
const CHAIN = SRC + 'contracts/starfish/src/TacitBlocksV2.sol'

// The card on /starfish/ and the page /starfish/wallet/ are one hosted app:
// same vendor, same wallet core, same kept key.
export const REFERENCE_APP = {
  name: 'tacit.finance',
  icon: 'tacit-finance',
  url: 'https://tacit.finance/starfish/',
  since: '2026-12-17',
  source: { repository: TACIT_REPOSITORY, commit: TACIT_COMMIT },
  delivery: { type: 'hosted' },
} satisfies ProjectPrivacyReferenceApp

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
      exposureContinued: `${S.entryExitPublic()} A forced spend against a censoring leader and the exodus of a stalled chain publish the link with the user's address.`,
      interior: {
        sender: 'private',
        recipient: 'private',
        amount: 'private',
        asset: {
          verdict: 'atRisk',
          note: 'A block pays its leader a tip in each asset spent, so a block with one spend shows that asset.',
        },
        linkage: {
          verdict: 'atRisk',
          note: 'Private only on the ordinary path, since a forced spend and the exodus publish the link.',
        },
      },
      sources: [
        { contract: 'TacitBlocksV2' },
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
      ],
    },
    chainAnalyst: {
      sentiment: 'warning',
      exposureShort:
        'With any amount and no enforced wait, amount and timing can pair a withdrawal with its deposit among fewer than 1,000 ETH depositors.',
      exposureContinued:
        "wstETH and DAI have fewer than 50 depositors each. Exits are paid inside the leader's block, so no wallet of the user signs or pays gas for them.",
      interior: {
        sender: 'private',
        recipient: 'private',
        amount: 'private',
        asset: {
          verdict: 'atRisk',
          note: 'A block pays its leader a tip in each asset spent, so a block with one spend shows that asset.',
        },
        linkage: {
          verdict: 'atRisk',
          note: 'Private only with a common amount and a wait, among few depositors.',
        },
      },
      sources: [
        {
          title:
            'Depositors are the refund addresses of Deposited events, per asset',
          checked: '2026-12-21',
          url: 'https://etherscan.io/address/0x000000000000001a8f86d612db457d7c0252a282#events',
        },
        {
          title: 'Amounts are typed freely, to eight decimals',
          url: WALLET + 'starfish-v2.js#L584',
        },
        {
          title:
            'The leader builds a block for a lone spend after a short wait',
          url: SRC + 'starfish-leader/leader.mjs#L161',
        },
        {
          title: "The leader's block pays out exits",
          url: SRC + 'starfish-leader/leader.mjs#L546-L549',
        },
      ],
    },
    networkObserver: {
      sentiment: 'good',
      exposureShort:
        'A gift link lets a user withdraw with no wallet connected, so no third party sees the depositing address near the withdrawal.',
      exposureContinued:
        "The default withdrawal needs the depositing wallet connected, and that wallet's RPC provider gets its address minutes before the withdrawal lands. The app encrypts every node call and chain read for Tacit's servers, block logs included. When that route fails, chain reads go to public nodes in the clear, including those that name the connected wallet.",
      interior: {
        sender: 'private',
        recipient: 'private',
        amount: 'private',
        asset: 'private',
        linkage: {
          verdict: 'atRisk',
          note: 'Private only when the withdrawal goes through a gift link opened with no wallet connected, over an IP-hiding route.',
        },
      },
      sources: [
        {
          title:
            'The kept key opens only while the wallet gives the same account',
          url: WALLET + 'remember.js#L45-L60',
        },
        {
          title:
            'Node calls and chain reads go encrypted through the forwarders',
          url: SRC + 'dapp/private-route.js#L14-L19',
        },
        {
          title: 'Block logs take the encrypted route too',
          url: WALLET + 'page.js#L16',
        },
        {
          title: 'When the route fails, a chain read goes to the node directly',
          url: SRC + 'dapp/private-route.js#L123-L145',
        },
        {
          title: 'The hosts the page may call',
          url: WALLET + 'index.html#L6',
        },
        {
          title: 'A gift link is claimed to any address without a wallet',
          url: WALLET + 'gift-ui.js#L439-L449',
        },
      ],
    },
    privilegedInsider: {
      sentiment: 'warning',
      exposureShort:
        'Tacit holds no key to any note, but it serves the app at each visit and sees each spend before a block mixes it with others.',
      exposureContinued:
        "Each spend comes with a client token for the user's IP range and UTC day, which ties a same-day deposit and withdrawal from one IP range. Its servers also answer the name lookup before a private send, which shows them the payee.",
      interior: {
        sender: 'private',
        recipient: {
          verdict: 'exposed',
          note: "Tacit's servers resolve the payee's .wei name right before the send.",
        },
        amount: 'private',
        asset: 'exposed',
        linkage: {
          verdict: 'atRisk',
          note: 'Private only over an IP-hiding route, with deposit and withdrawal on different UTC days.',
        },
      },
      sources: [
        {
          title: 'The node keeps each pending spend whole, with its client',
          url: SRC + 'contracts/starfish/node/src/serve.rs#L210-L229',
        },
        {
          title: 'The client token: network prefix and day',
          url: SRC + 'worker-relay/src/lib/evm-pool-forwarder.js#L41-L47',
        },
        {
          title: 'A short address or name is looked up at the node',
          url: WALLET + 'starfish-v2-wallet.js#L1150-L1203',
        },
        {
          title: 'One module script per page, no integrity hash',
          url: WALLET + 'index.html#L85',
        },
      ],
    },
    futureAdversary: {
      sentiment: 'warning',
      exposureShort:
        'An elliptic-curve break recovers every sign-in wallet key that a transaction published, and with it the notes and links of that account.',
      exposureContinued: `${S.walletSignatureAccounts()} A deposit, a .wei name and a deposit box the wallet deposits itself each send such a transaction.`,
      interior: {
        sender: 'atRisk',
        recipient: 'atRisk',
        amount: 'atRisk',
        asset: 'atRisk',
        linkage: {
          verdict: 'atRisk',
          note: 'Private only for a user whose sign-in wallet never sends a transaction, so funds come in from a Tornado Cash note or a gift link.',
        },
      },
      sources: [
        {
          title: 'The key is a hash of that one signature',
          url: SRC + 'dapp/evm-wallet.js#L60-L77',
        },
        {
          title: 'A box deposited from the card is sent by the wallet',
          url: WALLET + 'starfish-v2-wallet.js#L1597',
        },
        {
          title: 'A Tornado Cash note moves in without any wallet sending',
          url: WALLET + 'tornado.js#L1-L3',
        },
        {
          title: 'A gift link is a private send the receiver sweeps',
          url: WALLET + 'gift.js#L3-L9',
        },
      ],
    },
  },
  advice: [
    {
      name: 'Route',
      text: A.torBrowser,
      against: ['networkObserver', 'privilegedInsider'],
      outside: true,
    },
    {
      name: 'Sign in',
      text: 'Sign in with a new wallet that never sends a transaction, and publish no .wei name.',
      against: ['futureAdversary'],
      outside: true,
    },
    {
      name: 'Deposit',
      text: 'Use ETH, the rated asset with the most depositors. Bring in a common amount from a Tornado Cash note or by a gift link, so the sign-in wallet sends no transaction.',
      against: ['chainAnalyst', 'futureAdversary'],
    },
    {
      name: 'Wait',
      text: A.wait,
      against: ['chainAnalyst'],
      randomWait: true,
    },
    {
      name: 'Gift link',
      text: "Send a gift link to yourself on a later UTC day than the deposit, so Tacit's node sees another client token. Open it later with no wallet connected.",
      against: ['networkObserver', 'privilegedInsider'],
    },
    {
      name: 'Withdraw',
      text: `Claim the gift to an Ethereum address. ${A.freshAddress} ${A.commonAmounts}`,
      against: ['publicObserver', 'chainAnalyst'],
    },
  ],
})
