import {
  ADVICE_SNIPPETS as A,
  definePrivacyAdversaries,
  PRIVACY_ADVERSARY_SNIPPETS as S,
} from '../../common/privacyAdversaries'

// The ambire-common submodule of Ambire 7.2.3 (tag v7.2.3 at 4eb3704), whose
// release zip a rebuild matches.
const AMBIRE_COMMON =
  'https://github.com/AmbireTech/ambire-common/blob/b6449e735fd48165674ea1f810e3cb930e308cae/'
// @kohaku-eth/privacy-pools 0.1.0-alpha.41, the SDK Ambire 7.2.3 bundles.
const KOHAKU =
  'https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/'
// v1.2.1, the circuits behind the verified verifiers.
const CIRCUITS =
  'https://github.com/0xbow-io/privacy-pools-core/blob/a80836a47451e662f127af17e11430ffa976c234/packages/circuits/circuits/'

export const privacyPoolsAdversaries = definePrivacyAdversaries({
  promise: {
    protects: 'linkage',
    text: 'Hides which deposit funds which withdrawal, for deposits the ASP approves. Everything else is public.',
  },
  cells: {
    publicObserver: {
      sentiment: 'good',
      exposureShort:
        'A zero-knowledge proof hides which approved deposit a withdrawal spends.',
      exposureContinued:
        'Partial withdrawals leave a change note and look like full ones.',
      sources: [
        { contract: 'PrivacyPoolsEntrypoint' },
        { title: 'Withdrawal circuit', url: CIRCUITS + 'withdraw.circom' },
        {
          contract: 'PrivacyPoolETH',
          title: 'ragequit: only the depositing address, in public',
        },
      ],
    },
    chainAnalyst: {
      sentiment: 'good',
      exposureShort:
        'A relayed withdrawal of a common amount hides among all approved deposits of its pool.',
      exposureContinued: `The approved list at any block is public. Any amount is allowed, so an unusual one pairs a deposit with its withdrawal. ${S.walletFingerprint('relayer')}`,
      sources: [
        {
          contract: 'PrivacyPoolsEntrypoint',
          title: 'relay: anyone can relay, the fee comes from the withdrawal',
        },
        {
          title: 'Blockchain Privacy and Regulatory Compliance (design paper)',
          url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4563364',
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
        'In a browser profile of its own, the private account syncs every pool whole and matches notes locally, revealing no deposit to third parties.',
      exposureContinued:
        "Cloaked Relay gets recipient and amount with every quote. The providers behind Ambire's RPC get each recipient as the user types it.",
      sources: [
        {
          title:
            'Max privacy turns off every other service and every network but Ethereum',
          url: AMBIRE_COMMON + 'src/controllers/main/main.ts#L3032-L3046',
        },
        {
          title:
            "Pools read whole from fatlabs' signed copy, then from the RPC",
          url: AMBIRE_COMMON + 'src/libs/privacyPools/dataService.ts#L45-L74',
        },
        {
          title: 'Depositor checks ask about all new depositors at once',
          url:
            AMBIRE_COMMON +
            'src/controllers/privacyPools/privacyPools.ts#L397-L432',
        },
        {
          title: 'Every listed relayer gets recipient and amount with a quote',
          url: KOHAKU + 'state/thunks/quoteThunk.ts#L124-L135',
        },
      ],
    },
    privilegedInsider: {
      sentiment: 'warning',
      exposureShort:
        'The ASP postman can publish a new approved list at any time with no delay, and withdrawals must prove against the latest one.',
      exposureContinued:
        "It can deny the user a private exit or publish a list containing only their deposit, reducing their anonymity set to one. 0xbow's ASP feed gets each sync's IP and its Fast Relay every recipient and amount, so 0xbow can pair deposit and exit sessions by IP. With the defaults, Ambire's RPC gets the depositing account and each recipient in one profile.",
      sources: [
        {
          contract: 'PrivacyPoolsEntrypoint',
          title: 'updateRoot: the postman sets a new root with no delay',
        },
        {
          contract: 'PrivacyPoolETH',
          title: 'validWithdrawal: only the latest ASP root is accepted',
        },
        {
          title: "Ambire's own RPC is the wallet's default for Ethereum",
          url: AMBIRE_COMMON + 'src/consts/networks.ts#L12-L13',
        },
        {
          title: "0xbow's v2 app lists Fast Relay as its own relayer",
          url: 'https://github.com/0xbow-io/privacy-pools-website-v2/blob/6fd83a092004ab7123613abff2b0ca319a2106ce/components/withdraw-modal-provider.tsx#L386-L389',
        },
      ],
    },
    futureAdversary: {
      sentiment: 'good',
      exposureShort:
        'An elliptic-curve break recovers nothing, since commitments are Poseidon hashes and the key behind the notes never signs a transaction.',
      exposureContinued: 'Nothing is encrypted onchain.',
      sources: [
        {
          title: 'Commitment circuit (Poseidon)',
          url: CIRCUITS + 'commitment.circom',
        },
        {
          title: 'Note secrets are signatures of a key used for nothing else',
          url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L22-L37',
        },
        { section: 'trusted-setups' },
      ],
    },
  },
  advice: [
    {
      name: 'Deposit',
      text: `In Ambire, give the private account a recovery phrase of its own and deposit from your usual account. ${A.largestPool}`,
      against: ['chainAnalyst', 'networkObserver'],
    },
    {
      name: 'Wait',
      text: A.wait,
      against: ['chainAnalyst'],
      randomWait: true,
    },
    {
      name: 'Separate',
      text: `Once the deposit shows as approved, check the [7.2.3 release zip](https://github.com/AmbireTech/extension/releases/tag/v7.2.3) against its hash and load it unpacked in a new browser profile. Turn on max privacy and import only the private account's phrase. ${A.ipHidingRoute('Ambire')}`,
      against: ['networkObserver', 'privilegedInsider'],
      outside: true,
    },
    {
      name: 'Check',
      text: 'Before withdrawing, find the latest RootUpdated event of the Entrypoint contract and open the list it names on IPFS. Withdraw only if the list holds many deposits.',
      against: ['privilegedInsider'],
      outside: true,
    },
    {
      name: 'Withdraw',
      text: `${A.relayer('relayer')} ${A.commonAmounts} ${A.freshAddress}`,
      against: ['publicObserver', 'chainAnalyst'],
    },
    {
      name: 'Ragequit',
      text: 'Ragequit only deposits you never withdrew from, since ragequitting a change note reveals the withdrawal that left it.',
      against: ['publicObserver'],
    },
  ],
})
