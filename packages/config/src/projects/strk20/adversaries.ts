import {
  ADVICE_SNIPPETS as A,
  definePrivacyAdversaries,
  PRIVACY_ADVERSARY_SNIPPETS as S,
} from '../../common/privacyAdversaries'

// PRIVACY-0.14.3-RC.8. The deployed pool and shadow account anonymizer rebuild from it.
const SNP =
  'https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/'
// SDK release PRIVACY-0.14.3-RC.8.
const SDK =
  'https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/sdk/src/'
// Bramble v0.10.11, whose store build matches a rebuild of this commit.
const BRAMBLE =
  'https://github.com/starknet-innovation/bramble/blob/898879ff5007d5b9e7c387205341f597de635f09/'
const WALLET_API =
  'https://github.com/starknet-io/types-js/blob/0b483f51f4bc33c7253b209a25136d9d6ec1bc41/src/wallet-api/methods.ts'
const POOL =
  'https://voyager.online/contract/0x040337b1af3c663e86e333bab5a4b28da8d4652a15a69beee2b677776ffe812a'

export const strk20Adversaries = definePrivacyAdversaries({
  promise: {
    protects: 'linkage',
    text: 'Hides amounts, senders and the link between deposit and withdrawal inside the pool. The first payment to each new contact is public.',
  },
  cells: {
    publicObserver: {
      sentiment: 'warning',
      exposureShort:
        "Transfers inside the pool are encrypted, but the first payment to each new contact writes the recipient's address in cleartext.",
      exposureContinued: `${S.entryExitPublic()} DeFi actions name their target contract, and a shadow account shows its funding, calls and positions.`,
      interior: {
        sender: 'private',
        recipient: {
          verdict: 'exposed',
          note: 'Only at the first payment to each new contact.',
        },
        amount: 'private',
        asset: {
          verdict: 'atRisk',
          note: 'The relay fee names the token sent whenever the app can price it.',
        },
        linkage: 'private',
      },
      sources: [
        { title: 'PrivacyPool contract on Voyager', url: POOL },
        {
          title: 'Channel opening carries the recipient address',
          url: SNP + 'packages/privacy/src/actions.cairo#L329-L334',
        },
        {
          title:
            'Deposit and withdrawal events carry address, token and amount',
          url: SNP + 'packages/privacy/src/events.cairo#L17-L40',
        },
      ],
    },
    chainAnalyst: {
      sentiment: 'warning',
      exposureShort:
        'Every token except STRK has fewer than 1,000 depositors to hide among.',
      exposureContinued: `A channel opened in the same transaction as a deposit ties the two together, and most withdrawal addresses have also deposited. ${S.walletFingerprint('paymaster')}`,
      interior: {
        sender: {
          verdict: 'atRisk',
          note: 'A channel opened in the same transaction as a deposit names the depositor.',
        },
        recipient: 'exposed',
        amount: 'private',
        asset: 'atRisk',
        linkage: {
          verdict: 'atRisk',
          note: 'Most withdrawal addresses have also deposited, which pairs the two ends.',
        },
      },
      sources: [
        { title: 'PrivacyPool contract on Voyager', url: POOL },
        {
          title:
            'Deposit and withdrawal events carry address, token and amount',
          url: SNP + 'packages/privacy/src/events.cairo#L17-L40',
        },
      ],
    },
    networkObserver: {
      sentiment: 'good',
      exposureShort:
        "Every pool request goes through Starknet Holdings' gateway, so AVNU and StarkWare's discovery service see only the gateway.",
      exposureContinued:
        'The gateway answers over Tor, and Bramble runs only in Chromium, not in Tor Browser.',
      interior: {
        sender: 'private',
        recipient: 'exposed',
        amount: 'private',
        asset: {
          verdict: 'atRisk',
          note: 'Each private balance check sends CoinGecko every privately held token except STRK.',
        },
        linkage: {
          verdict: 'atRisk',
          note: "Private only over an IP-hiding route and for common tokens, since CoinGecko's requests single out holders of rare ones.",
        },
      },
      sources: [
        {
          title: "Default routes go through the operator's gateway",
          url: BRAMBLE + 'packages/features/privacy/src/config.ts#L17-L19',
        },
        {
          title: 'Token prices come from CoinGecko',
          url:
            BRAMBLE +
            'packages/features/portfolio/src/tokens/prices-feed.ts#L22',
        },
      ],
    },
    privilegedInsider: {
      sentiment: 'bad',
      exposureShort:
        "Every user's viewing key is escrowed onchain, encrypted to one auditor key that a role holder can replace at any time with no delay.",
      exposureContinued:
        "Starknet Holdings' gateway gets the account and viewing key at every unlock, and each proof carries the viewing key. Apps that drive a shadow account or a swap through the pool get the user's main address from the wallet connection. The holder of the screener key can block any screened depositor.",
      interior: {
        sender: 'exposed',
        recipient: 'exposed',
        amount: 'exposed',
        asset: 'exposed',
        linkage: 'exposed',
      },
      sources: [
        {
          title: 'Viewing key escrowed to the auditor key onchain',
          url: SNP + 'packages/privacy/src/objects.cairo#L43-L53',
        },
        {
          title: "Default routes go through the operator's gateway",
          url: BRAMBLE + 'packages/features/privacy/src/config.ts#L106-L123',
        },
        {
          title: 'Proving request carries the viewing key',
          url: SDK + 'internal/proof-invocation-factory.ts#L132-L136',
        },
        {
          title: 'Deposits require a screening attestation',
          url: SNP + 'packages/privacy/src/interface.cairo#L530-L545',
        },
        {
          title: 'The wallet API hands the connected account to the app',
          url: WALLET_API + '#L42-L51',
        },
      ],
    },
    futureAdversary: {
      sentiment: 'bad',
      exposureShort:
        'Whoever breaks elliptic-curve cryptography recovers the auditor key from its onchain public key, and with it every escrowed viewing key and the whole history.',
      exposureContinued: `The pool also stores each user's viewing public key next to their address, so every viewing key can be recovered without the auditor key. Amounts and tokens are hidden under channel keys, which are encrypted to the recipient's viewing public key. ${S.walletSignatureAccounts()}`,
      interior: {
        sender: 'exposed',
        recipient: 'exposed',
        amount: 'exposed',
        asset: 'exposed',
        linkage: 'exposed',
      },
      sources: [
        {
          title: 'Viewing key escrowed under the onchain auditor public key',
          url: SNP + 'packages/privacy/src/objects.cairo#L43-L53',
        },
        {
          title: 'A viewing public key is stored for each user address',
          url: SNP + 'packages/privacy/src/privacy.cairo#L315-L357',
        },
        {
          title:
            "The channel key is encrypted to the recipient's viewing public key",
          url: SNP + 'packages/privacy/src/utils.cairo#L187-L200',
        },
        {
          title: 'Amounts are masked with a hash of the channel key',
          url: SNP + 'packages/privacy/src/utils.cairo#L281-L287',
        },
        { title: 'Auditor public key in pool storage', url: POOL },
      ],
    },
  },
  advice: [
    {
      name: 'Set up',
      text: A.ipHidingRoute('Bramble'),
      against: ['networkObserver'],
      outside: true,
    },
    {
      name: 'Deposit',
      text: 'Hold STRK or USDC. Deposit in its own transaction, and pay a new contact only afterwards.',
      against: ['chainAnalyst', 'networkObserver'],
    },
    {
      name: 'Pay',
      text: 'Submit every private action through a paymaster. Treat the first payment to a new contact, and any DeFi action, as public.',
      against: ['publicObserver'],
    },
    {
      name: 'Wait',
      text: A.wait,
      against: ['chainAnalyst'],
      randomWait: true,
    },
    {
      name: 'Withdraw',
      text: `Withdraw amounts that match no deposit. ${A.freshAddress}`,
      against: ['chainAnalyst'],
    },
  ],
})
