import {
  ADVICE_SNIPPETS as A,
  definePrivacyAdversaries,
  PRIVACY_ADVERSARY_SNIPPETS as S,
  toolLink,
} from '../../common/privacyAdversaries'
import type { ProjectPrivacyReferenceApp } from '../../types'

export const TACIT_REPOSITORY = 'https://github.com/z0r0z/tacit'
// The files tacit.finance served for /starfish/ and /starfish/wallet/ at
// review equal the dapp/ tree of this commit, and the wallet's wasm core
// rebuilds from contracts/starfish/wallet byte for byte.
export const TACIT_COMMIT = 'a956fa4ee9c221f31c1aaa9e451611e6c346001e'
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
      exposureContinued: `${S.entryExitPublic()} A forced spend, the way past a censoring leader, and the exodus of a stalled chain publish the link with the user's address.`,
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
        'Amounts are free and no wait is enforced, so amount and timing can pair a withdrawal with its deposit among 73 TAC depositors.',
      exposureContinued:
        'TAC is the most used asset: ETH has 38 depositors, wstETH 15 and DAI 6. The leader pays out every exit, so no wallet of the user pays gas for the receiving address.',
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
            'Refund addresses of Deposited events since the deployment, per asset: 75 for TAC, 39 for ETH, 15 for wstETH and 6 for DAI, of which 3 withdrew what they deposited',
          checked: '2026-12-17',
          url: 'https://etherscan.io/address/0x000000000000001a8f86d612db457d7c0252a282#events',
        },
        {
          title: 'Amounts are typed freely, to eight decimals',
          url: WALLET + 'starfish-v2.js#L559',
        },
        {
          title:
            'The leader builds a block for a lone spend after a short wait',
          url: SRC + 'starfish-leader/leader.mjs#L161',
        },
        {
          title: 'The leader pays out exits',
          url: SRC + 'starfish-leader/leader.mjs#L546-L549',
        },
      ],
    },
    networkObserver: {
      sentiment: 'warning',
      exposureShort:
        "An exit needs the depositing wallet connected, so that wallet's RPC provider gets its address minutes before the withdrawal lands.",
      exposureContinued:
        "The app seals every call that names notes, addresses or recipients to Tacit's servers, and third parties serve only block logs by height. When the sealed route fails, reads that name the connected wallet go to public nodes in the clear.",
      interior: {
        sender: 'private',
        recipient: 'private',
        amount: 'private',
        asset: 'private',
        linkage: {
          verdict: 'atRisk',
          note: "Private only with the user's own Ethereum node in the wallet and all traffic through an IP-hiding route.",
        },
      },
      sources: [
        {
          title:
            'The kept key opens only while the wallet gives the same account',
          url: WALLET + 'remember.js#L45-L60',
        },
        {
          title: 'Node calls and chain reads go sealed through the forwarders',
          url: SRC + 'dapp/private-route.js#L14-L19',
        },
        {
          title: 'Block logs come from public nodes in a plain request',
          url: WALLET + 'page.js#L55',
        },
        {
          title: 'The hosts the page may call',
          url: WALLET + 'index.html#L6',
        },
      ],
    },
    privilegedInsider: {
      sentiment: 'warning',
      exposureShort:
        'Tacit holds no key to any note, but it serves the app at each visit and its leader node receives every spend whole.',
      exposureContinued:
        "Each call carries a client token for the user's network and UTC day, which ties a same-day deposit and withdrawal from one network. Its servers also answer the name lookup before a private send, which shows them the payee.",
      interior: {
        sender: 'private',
        recipient: {
          verdict: 'exposed',
          note: "Tacit's servers resolve the payee's name or short address right before the send.",
        },
        amount: 'private',
        asset: 'exposed',
        linkage: {
          verdict: 'atRisk',
          note: 'Private only when deposit and withdrawal come over an IP-hiding route, on different days or circuits.',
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
          url: WALLET + 'starfish-v2-wallet.js#L1049-L1102',
        },
        {
          title: 'One module script per page, no integrity hash',
          url: WALLET + 'index.html#L60',
        },
      ],
    },
    futureAdversary: {
      sentiment: 'warning',
      exposureShort:
        'An elliptic-curve break recovers the key of each sign-in wallet that sent a transaction, which repeats the sign-in signature and opens its notes and links.',
      exposureContinued: `${S.walletSignatureAccounts()} That signature is the only sign-in. A deposit, a box completed from the wallet and a .wei name each send a transaction from it, which publishes its key. A move from a Tornado Cash note or from Tacit V1 reaches the chain through Tacit's relay, so the wallet sends nothing.`,
      interior: {
        sender: 'atRisk',
        recipient: 'atRisk',
        amount: 'atRisk',
        asset: 'atRisk',
        linkage: {
          verdict: 'atRisk',
          note: 'Private only for a user whose sign-in wallet never sends a transaction, so funds come in by a move.',
        },
      },
      sources: [
        {
          title: 'The sign-in message',
          url: SRC + 'dapp/identity-message.js#L20-L33',
        },
        {
          title: 'The key is a hash of that one signature',
          url: SRC + 'dapp/evm-wallet.js#L60-L77',
        },
        {
          title: "A signature root is as safe as the wallet's own key",
          url: SRC + 'contracts/starfish/wallet/src/keys.rs#L104-L109',
        },
        {
          title: 'Memos take ML-KEM-768 and secp256k1 together',
          url: SRC + 'contracts/starfish/wallet/src/memo.rs#L1-L64',
        },
        {
          title: 'A box completed from the card is sent by the wallet',
          url: WALLET + 'starfish-v2-wallet.js#L1470',
        },
        {
          title: 'A Tornado Cash note moves in without any wallet sending',
          url: WALLET + 'tornado.js#L1-L3',
        },
        {
          title: 'TAC moves in from Tacit V1 without the wallet sending',
          url: WALLET + 'move.js#L1-L3',
        },
        {
          title: 'Both moves are open to everyone',
          url: WALLET + 'config.js#L3-L4',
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
      text: 'Sign in with a new wallet that never sends a transaction. Bring funds in only by a move from a Tornado Cash note or from Tacit V1, and publish no .wei name.',
      against: ['futureAdversary'],
      outside: true,
    },
    {
      name: 'Wallet',
      text: `Connect a wallet whose only Ethereum RPC is your own ${toolLink('ethereumNode')}, so no provider sees your address online before a withdrawal.`,
      against: ['networkObserver'],
      outside: true,
    },
    {
      name: 'Deposit',
      text: `${A.largestPool} Deposit a common amount.`,
      against: ['chainAnalyst'],
    },
    {
      name: 'Wait',
      text: A.wait,
      against: ['chainAnalyst'],
      randomWait: true,
    },
    {
      name: 'Withdraw',
      text: `Withdraw on a later UTC day or from another network, such as a new Tor circuit, so Tacit's node sees another client token. ${A.freshAddress} ${A.commonAmounts}`,
      against: ['publicObserver', 'chainAnalyst', 'privilegedInsider'],
    },
  ],
})
