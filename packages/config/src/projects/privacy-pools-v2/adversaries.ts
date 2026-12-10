import {
  ADVICE_SNIPPETS as A,
  definePrivacyAdversaries,
  PRIVACY_ADVERSARY_SNIPPETS as S,
  toolLink,
} from '../../common/privacyAdversaries'
import type { ProjectPrivacyReferenceApp } from '../../types'

// The v1.9.0 release bundle of the web app, loaded by its CID. It differs
// from privacypools.com in its build env: no Alchemy key, public endpoints.
export const REFERENCE_APP = {
  name: 'Privacy Pools release bundle',
  url: 'https://github.com/0xbow-io/privacy-pools-website-v2/releases/tag/v1.9.0',
  since: '2026-11-18',
  version: '1.9.0',
  delivery: {
    type: 'pinned',
    pin: {
      type: 'ipfs',
      cid: 'bafybeihu7msdqt7b2rt7fi3l5gm73u7rv2v3qfeb454huswghozu3lk6jq',
    },
    rebuild:
      'https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/docs/static-releases.md',
  },
  source: {
    repository: 'https://github.com/0xbow-io/privacy-pools-website-v2',
    commit: 'b04611f6388424a2bf82442952dc0ff3ec4a6c9f',
  },
  checkedApps: [
    {
      name: 'Casberi',
      finding:
        "The Mac app names the user's account to 0xbow's relayer in a fee quote when the send screen opens, before the relay names the recipient.",
      fix: 'Quote fees without naming an account until the recipient is set, as the release bundle does.',
      source:
        'https://github.com/alexanderchopan/casberi/blob/095e43840070f5c4fcb0264d1c701ba68111c9db/Casberi/Casberi/Model/PrivateMove.swift#L367-L372',
    },
  ],
} satisfies ProjectPrivacyReferenceApp
const WEBSITE = `${REFERENCE_APP.source.repository}/blob/${REFERENCE_APP.source.commit}/`
// v1.0.2 of the monorepo: the circuits behind the live verifiers. The app
// vendors the released SDK 1.2.0 as a tarball.
export const MONOREPO_REPOSITORY =
  'https://github.com/0xbow-io/privacy-pools-v2-monorepo'
export const MONOREPO_COMMIT = '61fac03acd1fc306164ddc234f7fac4147d04493'
const MONOREPO = `${MONOREPO_REPOSITORY}/blob/${MONOREPO_COMMIT}/`
const DOCS = 'https://docs.privacypools.com/'

export const privacyPoolsV2Adversaries = definePrivacyAdversaries({
  promise: {
    protects: 'linkage',
    text: 'Hides which deposit funds which withdrawal and who pays whom inside the pool, for deposits the ASP approves. Deposits and withdrawals are public.',
  },
  cells: {
    publicObserver: {
      sentiment: 'good',
      exposureShort:
        'A zero-knowledge proof hides which approved notes a withdrawal or transfer spends, and a transfer publishes only encrypted notes.',
      exposureContinued:
        'A relayed transfer pays its fee as a public withdrawal to the relayer, so transfers are visible as events. A ragequit publishes the owner, the amount, the label and the commitment, which names the transaction that created the note. Claiming a payment to an unregistered address registers that wallet.',
      interior: {
        sender: 'private',
        recipient: 'private',
        amount: 'private',
        asset: 'private',
        linkage: {
          verdict: 'atRisk',
          note: 'A ragequit names the transaction that created the note.',
        },
      },
      sources: [
        { contract: 'PoolVault' },
        {
          title: 'Transact circuit',
          url:
            MONOREPO + 'packages/circuits/circuits/templates/Transact.circom',
        },
        {
          title: 'Relayed transfers pay the fee as a public output',
          checked: '2026-10-30',
          url: DOCS + 'operations/transfer',
        },
        {
          title: 'Ragequit publishes the label and owner',
          checked: '2026-10-30',
          url: DOCS + 'operations/ragequit',
        },
      ],
    },
    chainAnalyst: {
      sentiment: 'warning',
      exposureShort:
        "A note's label passes to every later payee, and the ASP update that first approved it often leaves one candidate deposit.",
      exposureContinued: `The ASP adds ten labels per update, decoys included, so an update that follows a single deposit names it. Without a payee, a relayed exit of a common amount hides among every approved deposit of its asset. Any amount is allowed, so an unusual amount, or a share count only one deposit day produces, pairs a deposit with its withdrawal. ${S.walletFingerprint('relayer')}`,
      interior: {
        sender: 'private',
        recipient: 'private',
        amount: 'private',
        asset: 'private',
        linkage: {
          verdict: 'atRisk',
          note: "A received note's label, an unusual amount or a share count only one deposit day produces can pair the two ends.",
        },
      },
      sources: [
        {
          title: 'Every output note inherits the label of an input',
          url:
            MONOREPO +
            'packages/circuits/circuits/templates/helpers/ValueConservation.circom',
        },
        {
          contract: 'ASPRegistry',
          title: 'Each root update links its list on IPFS',
        },
        {
          title: 'Share counts encode the exchange rate at deposit',
          checked: '2026-10-30',
          url: DOCS + 'concepts/yield-shares',
        },
        {
          title: 'Tutela (arXiv:2201.06811)',
          url: 'https://arxiv.org/abs/2201.06811',
        },
      ],
    },
    networkObserver: {
      sentiment: 'good',
      exposureShort:
        "No request names the account, so over an IP-hiding route no third party can link the user's deposit and withdrawal.",
      exposureContinued:
        "A connected wallet's address reaches the default RPC, PublicNode on Ethereum, through the deposit screen's balance reads.",
      interior: {
        sender: 'private',
        recipient: 'private',
        amount: 'private',
        asset: 'private',
        linkage: {
          verdict: 'atRisk',
          note: 'Private only over an IP-hiding route, in a private window that never connected a wallet.',
        },
      },
      sources: [
        {
          title: 'Account reads come only from the local registry',
          url: WEBSITE + 'services/keystore-registry-reads.ts#L29-L33',
        },
        {
          title: 'Public node when the build has no Alchemy key',
          url: WEBSITE + 'config/prod-deployments.ts#L99-L105',
        },
        {
          title: "The deposit screen polls a connected wallet's balances",
          url: WEBSITE + 'components/home/action-hub.tsx#L2412-L2427',
        },
      ],
    },
    privilegedInsider: {
      sentiment: 'warning',
      exposureShort:
        'The ASP postman can publish a new approved list at any time with no delay, and every private spend must prove against the latest one.',
      exposureContinued:
        "A list without a deposit's label freezes every note descending from it, and a list with few labels narrows the set to them. The app takes each recipient's viewing key from 0xbow's ASP feed unchecked, so a swapped key lets 0xbow read that transfer. 0xbow's ASP feeds see every session's IP and its relayer every exit's IP and recipient, so 0xbow can pair deposit and exit sessions. A multisig can upgrade the four core contracts without delay.",
      interior: {
        sender: 'private',
        recipient: {
          verdict: 'atRisk',
          note: 'The relayer sees the recipient of every exit, with the IP that asked.',
        },
        amount: {
          verdict: 'atRisk',
          note: "A swapped viewing key from 0xbow's ASP feed opens a transfer's amount.",
        },
        asset: {
          verdict: 'atRisk',
          note: "A swapped viewing key from 0xbow's ASP feed opens a transfer's token.",
        },
        linkage: {
          verdict: 'atRisk',
          note: "The ASP can narrow the approved list, and 0xbow can pair sessions or swap a recipient's viewing key.",
        },
      },
      sources: [
        {
          contract: 'ASPRegistry',
          title: 'updateASPRoot: the postman sets a new root with no delay',
        },
        {
          contract: 'PoolVault',
          title: 'transact: only the latest ASP root is accepted',
        },
        {
          title: 'Viewing keys from the ASP feed are used unchecked',
          url: WEBSITE + 'services/viewing-key-cache.ts#L276-L312',
        },
        {
          title: 'What the relayer receives, the IP included',
          checked: '2026-10-30',
          url: DOCS + 'introduction/threat-model',
        },
      ],
    },
    futureAdversary: {
      sentiment: 'bad',
      exposureShort:
        "An elliptic-curve break decrypts every note to a registered account, showing its value, token and deposit lineage, since the account's viewing public key sits in the Keystore.",
      exposureContinued: `Deposit and change notes go to the sender's own key, so depositors and senders open as well as recipients. ${S.walletSignatureAccounts()} Breaking the ASP's key the same way decrypts the data that ties each deposit to its label.`,
      interior: {
        sender: 'exposed',
        recipient: 'exposed',
        amount: 'exposed',
        asset: 'exposed',
        linkage: 'exposed',
      },
      sources: [
        {
          contract: 'Keystore',
          title: 'viewingKeys: X25519 public key per account',
        },
        {
          title: 'Notes encrypted with X25519 ECDH and XChaCha20',
          url:
            MONOREPO +
            'packages/core-sdk/src/services/NoteComputationService.ts#L242-L260',
        },
        {
          title: "Change notes go to the sender's own viewing key",
          url:
            MONOREPO +
            'packages/core-sdk/src/services/poolSessions/TransactOrchestrator.ts#L439-L462',
        },
        {
          title: 'Account keys come from a wallet signature',
          url:
            MONOREPO +
            'packages/evm-sdk/src/services/CryptoService.ts#L119-L154',
        },
        {
          title: "Each deposit encrypts its note data to the ASP's public key",
          url:
            MONOREPO +
            'packages/core-sdk/src/services/poolSessions/PoolSessionDeposit.ts#L656-L674',
        },
      ],
    },
  },
  advice: [
    {
      name: 'Load',
      text: `Install ${toolLink('ipfsDesktop')}, set it up as its entry says, and use Import CAR on \`site.car\` from the [v${REFERENCE_APP.version} release](${REFERENCE_APP.url}). Open the app at \`http://localhost:8080/ipfs/${REFERENCE_APP.delivery.pin.cid}\`. A [rebuild](${REFERENCE_APP.delivery.rebuild}) from the reviewed source gives the same CID.`,
      against: ['privilegedInsider'],
      outside: true,
    },
    {
      name: 'Set up',
      text: `Turn on ${toolLink('nymVpn')} with the Random profile, an IP-hiding route for all of the computer's traffic, and reconnect it before each session. 0xbow's relayer refuses Tor exits on the app's default settings.`,
      against: ['networkObserver', 'privilegedInsider'],
      outside: true,
    },
    {
      name: 'Deposit',
      text: "Deposit one of the suggested amounts into ppETH or ppUSDC, the pools with the most depositors. Pay with ETH or USDC on the pool's chain, since a conversion deposits an uncommon amount.",
      against: ['chainAnalyst'],
    },
    {
      name: 'Pay',
      text: 'Reshield into another asset before paying someone who should not learn the deposit, since the reshield deposits the funds again under a new label.',
      against: ['chainAnalyst'],
    },
    {
      name: 'Wait',
      text: A.wait,
      against: ['chainAnalyst'],
      randomWait: true,
    },
    {
      name: 'Check',
      text: "Before withdrawing, find the ASPRegistry's latest root and open the list it names on IPFS. Withdraw only if the list holds many deposits.",
      against: ['privilegedInsider'],
      outside: true,
    },
    {
      name: 'Withdraw',
      text: `Sign in with the account key in a private window instead of with a wallet, and withdraw common amounts rather than everything at once. ${A.relayer('relayer')} ${A.freshAddress}`,
      against: ['publicObserver', 'chainAnalyst', 'networkObserver'],
    },
    {
      name: 'Ragequit',
      text: 'Ragequit only notes you deposited and never spent from.',
      against: ['publicObserver'],
    },
  ],
})
