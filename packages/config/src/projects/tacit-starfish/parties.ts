import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { defineParties } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep, ProjectPrivacyReferenceApp } from '../../types'

export const TACIT_REPOSITORY = 'https://github.com/z0r0z/tacit'
// html() of the reviewed page equals the file that build/tacit-v2-dapp/build.mjs
// makes at this commit, byte for byte, and its wasm core rebuilds from
// contracts/starfish/wallet.
export const TACIT_COMMIT = '623bb29f62b0f6029f15a47416fa394b94ec3301'
const SRC = `${TACIT_REPOSITORY}/blob/${TACIT_COMMIT}/`
const APP = SRC + 'build/tacit-v2-dapp/src/'
const WALLET = SRC + 'dapp/starfish/wallet/'
const CHAIN = SRC + 'contracts/starfish/src/TacitBlocksV2.sol'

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
        'Opens an account only from a wallet signature, so a withdrawal without a gift link needs the depositing wallet connected, and its RPC provider sees that address.',
      fix: 'Offer an account from 24 words, as tacit.wei does.',
      source: WALLET + 'remember.js#L45-L60',
    },
  ],
} satisfies ProjectPrivacyReferenceApp

export const tacitStarfishParties = defineParties({
  scope:
    'Deposit ETH, pay another user and withdraw on Ethereum using a local copy of tacit.wei and an account made from 24 words.',
  public: {
    privacy: {
      sentiment: 'warning',
      text: 'A withdrawal hides among fewer than 1,000 ETH depositors. An unusual amount or a quick exit narrows the set further.',
      improvement: {
        to: 'good',
        text: 'Reach 1,000 ETH depositors who keep their funds in the pool.',
      },
      sources: [
        {
          contract: 'TacitBlocksV2',
          title: 'Deposited names the address, asset and amount',
        },
        {
          title:
            '130 ETH depositors, 99 without those who received at least 90% back',
          url: 'https://etherscan.io/address/0x000000000000001a8f86d612db457d7c0252a282#events',
          checked: '2026-12-23',
        },
        {
          title: 'Note commitment and nullifier in the spend relation',
          url: SRC + 'contracts/starfish/spend/src/lib.rs#L115-L165',
        },
        {
          title: 'Amounts are typed freely, to eight decimals',
          url: WALLET + 'starfish-v2.js#L948',
        },
      ],
    },
  },
  app: {
    privacy: {
      sentiment: 'good',
      text: 'The page is contract code that no one can change. IPFS Desktop loads the same file by its hash, and it rebuilds from public source.',
      sources: [
        {
          contract: 'TacitV2Page8244',
          title: 'html(): the page, fixed per version',
        },
        { section: 'reference-app', title: 'Reviewed page and rebuild' },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'Your saved copy fixes the code that holds your 24 words. Tacit can point the name tacit.wei at another page.',
      sources: [
        {
          contract: 'TacitV2Page8244',
          title: 'html(): the page, fixed per version',
        },
        { section: 'reference-app', title: 'Reviewed page and rebuild' },
      ],
    },
  },
  servers: {
    privacy: {
      sentiment: 'good',
      text: "Tacit's leader and the Ethereum endpoints see your deposit and your withdrawal. With 24 words and Tor Browser, no wallet or IP address connects the two.",
      sources: [
        {
          title: 'An account from 24 words asks for a wallet only to deposit',
          url: APP + 'entry.js#L267-L300',
        },
        {
          title: 'The node keeps each pending spend whole, with its client',
          url: SRC + 'contracts/starfish/node/src/serve.rs#L210-L229',
        },
        {
          title: 'The withdrawal address is compared on the device',
          url: WALLET + 'starfish-v2-wallet.js#L1618-L1624',
        },
        {
          title: 'A short address or name is looked up at the node',
          url: WALLET + 'starfish-v2-wallet.js#L1809-L1862',
        },
      ],
    },
    liveness: {
      sentiment: 'good',
      text: 'Your own node can replace every Ethereum endpoint. You can add any leader by its URL.',
      sources: [
        {
          title: "The page's own endpoints and those of the onchain registry",
          url: APP + 'entry.js#L42-L66',
        },
        { section: 'reference-app', title: 'Settings of the reviewed page' },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'Your proof binds recipient and amount, so no leader can change them. A pasted address needs no lookup that a server could falsify.',
      sources: [
        {
          contract: 'TacitBlocksV2',
          title: 'Each block pays the exits its proofs name',
        },
        {
          title: 'A short address or name is looked up at the node',
          url: WALLET + 'starfish-v2-wallet.js#L1809-L1862',
        },
      ],
    },
  },
  keyholders: {
    privacy: {
      sentiment: 'good',
      text: "Only the recipient's keys open a note. No contract role or leader holds a viewing key.",
      sources: [
        {
          title: "A memo is sealed to the recipient's keys alone",
          url: SRC + 'contracts/starfish/wallet/src/memo.rs#L82-L100',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'If leaders skip your payment, you can force it through Ethereum, where all of it is public. If no one produces blocks, anyone can start one on a large server, or users leave publicly after 30 days or more.',
      improvement: {
        to: 'good',
        text: 'Let users prove a block on their own computer, or leave a frozen chain without linking their payments.',
      },
      sources: [
        {
          title: 'A forced spend is public as a whole',
          url: CHAIN + '#L934-L942',
        },
        {
          title: 'The exodus reveals the bind key and the nullifier key',
          url: CHAIN + '#L1421-L1432',
        },
        {
          contract: 'TacitSeatsV2',
          title: 'Taking a seat is permissionless',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'No one can upgrade or pause the contracts or move your ETH. The multisig can drop one of the two proof systems after 7 days.',
      sources: [
        { contract: 'TacitBlocksV2' },
        { section: 'upgrades-and-governance' },
      ],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'warning',
      text: 'An elliptic-curve break opens no account made from 24 words. Withdrawals still hide among fewer than 1,000 depositors.',
      improvement: {
        to: 'good',
        text: 'The Public change above covers this too.',
      },
      sources: [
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
    safety: {
      sentiment: 'good',
      text: 'Every block needs two proofs. Only one rests on a trusted setup, so a compromised ceremony alone cannot forge a block.',
      sources: [
        { section: 'trusted-setups' },
        {
          contract: 'TacitBlocksV2',
          title: 'A block lands only when both verifiers accept it',
        },
      ],
    },
  },
})

export const tacitStarfishAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Load',
    text: `Open the reviewed page by its CID in ${toolLink('ipfsDesktop')} and save the file, as the App section describes. A copy from tacit.wei.limo needs its hash checked.`,
    outside: true,
  },
  {
    name: 'Account',
    text: 'Choose "Use a recovery phrase instead" and make a new account from 24 words, not from your wallet. Move the balance of an older account there with a private send.',
  },
  {
    name: 'Deposit',
    text: 'Connect a wallet and deposit a common amount of ETH, the rated asset with the most depositors.',
  },
  {
    name: 'Pay',
    text: `Open the saved file in ${toolLink('torBrowser')} and enter your 24 words with no wallet connected. Paste the payee's full Tacit V2 address instead of a name or short address.`,
    outside: true,
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Open the saved file in ${toolLink('torBrowser')}, enter your 24 words with no wallet connected, and withdraw without a swap. ${A.freshAddress} ${A.commonAmounts}`,
    outside: true,
  },
]
