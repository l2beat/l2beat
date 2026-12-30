import {
  ADVICE_SNIPPETS as A,
  adviceLink,
  definePrivacyAdversaries,
} from '../../common/privacyAdversaries'
import type { PrivacyFieldExposure } from '../../types'

const INTENTS =
  'https://github.com/near/intents/blob/fa44ede9e874931c39a6c4246de82bc40f4f8d99/'
const BRIDGE =
  'https://github.com/Near-One/btc-bridge/blob/de9e030b33864fc4fafd0d645ba553e366a4bb1f/contracts/satoshi-bridge/src/'
const VIZOR =
  'https://github.com/chainapsis/vizor-wallet/blob/faab1b47042ee31fd528cef1068a154f709b3398/'
const WALLET_LIBRARIES =
  'https://github.com/zakura-core/wallet-libraries/blob/0074b990a635a3e53258c298ad976043a8d42c3e/'
const DOCS = 'https://docs.near-intents.org/'

const PAYOUT_RECIPIENT: PrivacyFieldExposure = {
  verdict: 'atRisk',
  note: 'Payout notes are decryptable by anyone, so a reused address ties payouts together.',
}

export const zcashNearIntentsAdversaries = definePrivacyAdversaries({
  promise: {
    protects: 'linkage',
    text: "Hides which funds leaving Ethereum come back as which, by passing through Zcash's shielded pool. Everything on Ethereum and NEAR is public.",
  },
  cells: {
    publicObserver: {
      sentiment: 'good',
      exposureShort:
        "Zcash's shielded pool hides which payout into it funds which later exit.",
      exposureContinued:
        'Everything up to the pool edge is public: the Ethereum deposit and the NEAR entries that credit, swap and withdraw it. The bridge encrypts each payout so that anyone can decrypt its Zcash address and amount.',
      interior: {
        sender: 'private',
        recipient: PAYOUT_RECIPIENT,
        amount: 'private',
        asset: {
          verdict: 'exposed',
          note: 'Only ZEC exists inside the pool, and the assets swapped from and to are public on NEAR.',
        },
        linkage: 'private',
      },
      sources: [
        {
          title:
            'Custodial bridge mint carries the Ethereum transaction hash in its memo',
          url: 'https://nearblocks.io/address/eth.omft.near',
        },
        {
          title: 'Withdrawal message names the target Zcash address',
          url: BRIDGE + 'api/token_receiver.rs#L13-L19',
        },
        {
          title: 'Payouts are encrypted to an all-zero outgoing viewing key',
          url: BRIDGE + 'zcash_utils/orchard_policy.rs#L11-L65',
        },
        {
          title: 'Vizor creates a fresh shielded address for every quote',
          url:
            VIZOR +
            'lib/src/features/swap/providers/swap_zec_staging_address_service.dart#L186-L205',
        },
      ],
    },
    chainAnalyst: {
      sentiment: 'good',
      exposureShort:
        'Only the amount and timing of a round trip can pair a payout into the pool with a later deposit to the bridge.',
      exposureContinued:
        'Deposit addresses are fresh per quote and spent together with the bridge change address, which marks every exit as NEAR Intents.',
      interior: {
        sender: 'private',
        recipient: PAYOUT_RECIPIENT,
        amount: 'private',
        asset: 'exposed',
        linkage: {
          verdict: 'atRisk',
          note: 'Round-trip amount and timing across the pool edge pair a payout with a later deposit.',
        },
      },
      sources: [
        {
          title:
            'Kappos et al., An Empirical Analysis of Anonymity in Zcash (USENIX 2018)',
          url: 'https://arxiv.org/abs/1805.03180',
        },
        {
          title: 'Deposit address derived per quote from the deposit message',
          url: BRIDGE + 'deposit_msg.rs#L50-L53',
        },
        {
          title: 'Bridge change address and UTXO set',
          url: 'https://nearblocks.io/address/zcash-connector.bridge.near',
        },
      ],
    },
    networkObserver: {
      sentiment: 'warning',
      exposureShort:
        'Private queries show a PIR server the block ranges where the wallet has activity, which can tie its payout and exit together.',
      exposureContinued:
        "With Tor and Private queries on, lightwalletd receives no address or transaction id of the account. By default both are off, and lightwalletd gets the transparent addresses with the user's IP.",
      interior: {
        sender: 'private',
        recipient: 'private',
        amount: 'private',
        asset: 'exposed',
        linkage: {
          verdict: 'atRisk',
          note: "The PIR server sees the wallet's active block ranges, and lightwalletd its addresses unless Tor and Private queries are on.",
        },
      },
      sources: [
        {
          title: 'Private queries keep transparent lookups from lightwalletd',
          url:
            VIZOR +
            'rust/src/wallet/sync_engine/enhancement/README.md#L382-L394',
        },
        {
          title: 'Each PIR request takes its own Tor circuit',
          url:
            VIZOR +
            'rust/src/wallet/sync_engine/enhancement/transport/mod.rs#L283-L284',
        },
        {
          title: 'PIR leaks: active block ranges and status timing',
          url: WALLET_LIBRARIES + 'docs/pir-remaining-leaks-plan.md#L22-L36',
        },
        {
          title: 'Tor is off by default',
          url:
            VIZOR + 'lib/src/providers/network_privacy_provider.dart#L92-L95',
        },
      ],
    },
    privilegedInsider: {
      sentiment: 'bad',
      exposureShort:
        "The operator custodies both legs in transit and can freeze any account or deposit, setting the terms on which the user's funds return.",
      exposureContinued:
        "Its 1Click API receives each quote's addresses and amount through Vizor's server, with a fresh shielded address per swap. It holds no key into the shielded pool.",
      interior: {
        sender: 'private',
        recipient: 'private',
        amount: 'private',
        asset: 'exposed',
        linkage: {
          verdict: 'atRisk',
          note: 'The operator can freeze either leg and set the terms of its release.',
        },
      },
      sources: [
        {
          title: '1Click terms: IP and wallet data, screening, custody',
          checked: '2026-10-30',
          url: DOCS + 'security-compliance/terms-of-service',
        },
        {
          title: 'Any account can be locked by the multisig or a locker',
          url: INTENTS + 'defuse/src/contract/accounts/force.rs#L19-L33',
        },
        {
          title: 'Owner-only mint of the wrapped Ethereum assets',
          url: INTENTS + 'poa-token/src/contract.rs#L79-L81',
        },
        {
          title:
            "1Click calls go through Vizor's server, which adds its referral",
          url:
            VIZOR +
            'lib/src/features/swap/providers/swap_provider_config.dart#L6-L15',
        },
      ],
    },
    futureAdversary: {
      sentiment: 'warning',
      exposureShort:
        "An elliptic-curve break recovers the incoming viewing key behind an account's payout and refund addresses unless Vizor's Enhance swap privacy option, off by default, is on.",
      exposureContinued:
        "Those addresses are public on NEAR and share the key with all of the account's rotated addresses, so it decrypts every payment to them and ties each exit's refund address to the payouts. With the option on, each swap address has its own one-time key, at the cost of lookups whose timing and count the PIR server sees. Hardware wallet accounts cannot turn it on. ZIP 2005's quantum recoverability protects only funds.",
      interior: {
        sender: {
          verdict: 'atRisk',
          note: 'Exits show through their refund address unless Enhance swap privacy is on, and other spends stay hidden.',
        },
        recipient: {
          verdict: 'atRisk',
          note: 'With Enhance swap privacy off, the recovered key shows every payment the account received.',
        },
        amount: {
          verdict: 'atRisk',
          note: 'With Enhance swap privacy off, the recovered key shows the amount of every payment the account received.',
        },
        asset: 'exposed',
        linkage: {
          verdict: 'atRisk',
          note: 'Refund addresses tie exits to payouts unless Enhance swap privacy is on, and round-trip amount and timing can still pair them.',
        },
      },
      sources: [
        {
          title: 'Orchard key agreement on the Pallas curve',
          url: 'https://zips.z.cash/protocol/protocol.pdf#concreteorchardkeyagreement',
        },
        {
          title: 'ZIP 2005: quantum recoverability of funds',
          url: 'https://zips.z.cash/zip-2005',
        },
        {
          title: "Each exit's refund goes to a wallet address",
          url:
            VIZOR +
            'lib/src/features/swap/domain/swap_address_plan.dart#L43-L44',
        },
        {
          title: 'The deposit message carries the refund address',
          url: BRIDGE + 'deposit_msg.rs#L26-L28',
        },
        {
          title: 'Enhance swap privacy gives swaps one-time addresses',
          url:
            VIZOR +
            'lib/src/features/swap/providers/swap_zec_staging_address_service.dart#L12-L20',
        },
        {
          title: 'Enhance swap privacy is off until the user turns it on',
          url: VIZOR + 'lib/src/app_bootstrap.dart#L852-L863',
        },
        {
          title: "A one-time key is hashed from the account's secret key",
          url:
            WALLET_LIBRARIES + 'zakura/one-time-ivk/README.md?plain=1#L46-L59',
        },
        {
          title: 'One-time address lookups show their timing and count',
          url: WALLET_LIBRARIES + 'docs/receiver-pir.md?plain=1#L199',
        },
      ],
    },
  },
  advice: [
    {
      name: 'Set up',
      text: `Turn on Tor and Private queries in Vizor before its first sync. In Vizor's settings, enter a custom endpoint run by neither Valar Group nor Zcash Labs, so lightwalletd and the PIR server have different operators. Run any sync that catches up more than seven months of blocks, such as a restore, through an ${adviceLink('IP-hiding route', 'routes')}.`,
      against: ['networkObserver'],
    },
    {
      name: 'Swap in',
      text: 'Turn on Enhance swap privacy in Vizor before the first swap, which gives each swap a one-time Zcash address. Its key derivation still awaits cryptographic review. Hardware wallet accounts cannot use it.',
      against: ['futureAdversary'],
    },
    {
      name: 'Hold',
      text: 'Hold the ZEC in the pool for days, and split or merge it with other shielded funds.',
      against: ['chainAnalyst'],
    },
    {
      name: 'Swap back',
      text: `Swap back amounts that match no payout. ${A.freshAddress}`,
      against: ['chainAnalyst'],
    },
  ],
})
