import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { ADVICE_SNIPPETS as A, adviceLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const INTENTS =
  'https://github.com/near/intents/blob/fa44ede9e874931c39a6c4246de82bc40f4f8d99/'
const BRIDGE =
  'https://github.com/Near-One/btc-bridge/blob/66d239120981ba58ae92f73dc6860e0369b4ad28/contracts/satoshi-bridge/src/'
const VIZOR =
  'https://github.com/chainapsis/vizor-wallet/blob/52dd6a584176e8b7ea5ff02796f1bdc21138d3fd/'
const WALLET_LIBRARIES =
  'https://github.com/zakura-core/wallet-libraries/blob/0074b990a635a3e53258c298ad976043a8d42c3e/'
const RESERVATIONS =
  'https://github.com/zakura-core/wallet-libraries/blob/d441c8490e5fa4c0fa101d93f6e73206ad2555ca/librustzcash/zcash_client_sqlite/src/wallet/one_time_ivk/swap'
const DOCS = 'https://docs.near-intents.org/'

export const zcashNearIntentsParties = defineParties({
  scope:
    'Swap an Ethereum asset for shielded ZEC and back to a fresh Ethereum address. Use a Vizor software account on Linux with Enhance swap privacy enabled.',
  public: {
    see: {
      sentiment: 'good',
      text: 'The bridge publishes the Zcash payout. A similar amount returning soon afterwards can link the two swaps.',
      sources: [
        {
          title:
            'Custodial bridge mint carries the Ethereum transaction hash in its memo',
          url: 'https://nearblocks.io/address/eth.omft.near',
        },
        {
          title: 'Withdrawal message names the target Zcash address',
          url: BRIDGE + 'api/token_receiver.rs#L12-L18',
        },
        {
          title: 'Payouts are encrypted to an all-zero outgoing viewing key',
          url: BRIDGE + 'zcash_utils/orchard_policy.rs#L11-L64',
        },
        {
          title: 'Vizor reserves separate addresses for payouts and refunds',
          url: VIZOR + 'rust/src/api/one_time_ivk.rs#L175-L211',
        },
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
  },
  app: {
    see: {
      sentiment: 'good',
      text: "Vizor's Linux release rebuilds from public source.",
      sources: [
        {
          section: 'reference-app',
          title: 'Linux release and build instructions',
        },
      ],
    },
    take: {
      sentiment: 'good',
      text: 'You choose when to install a new release.',
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: 'Intents Technology receives both addresses and the amount for each quote. It can link requests when Vizor reuses an unpaid payout address.',
      sources: [
        {
          title: 'Quotes include the destination and refund address',
          url:
            VIZOR +
            'lib/src/features/swap/domain/swap_address_plan.dart#L72-L84',
        },
        {
          title: 'Payout addresses can repeat after unpaid quotes expire',
          url: RESERVATIONS + '/tests/reservations.rs#L84-L103',
        },
        {
          title: 'Private queries keep transparent lookups from lightwalletd',
          url:
            VIZOR +
            'rust/src/wallet/sync_engine/enhancement/README.md#L354-L366',
        },
        {
          title: 'Each PIR request takes its own Tor circuit',
          url:
            VIZOR +
            'rust/src/wallet/sync_engine/enhancement/transport/mod.rs#L186-L187',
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
        {
          title: '1Click terms: IP and wallet data, screening, custody',
          checked: '2026-10-30',
          url: DOCS + 'security-compliance/terms-of-service',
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
    stop: {
      sentiment: 'bad',
      text: 'Intents Technology can refuse a swap in either direction. You can still spend ZEC you already hold.',
      sources: [
        {
          title: 'Vizor swap service',
          url:
            VIZOR +
            'lib/src/features/swap/providers/swap_provider_config.dart#L6-L15',
        },
        {
          title: '1Click custody and refunds',
          url: DOCS + 'security-compliance/terms-of-service',
          checked: '2026-10-30',
        },
      ],
    },
    take: {
      sentiment: 'warning',
      text: 'Vizor’s server supplies the deposit address. Intents Technology holds the funds during each swap.',
      sources: [
        {
          title: 'Vizor swap service',
          url:
            VIZOR +
            'lib/src/features/swap/providers/swap_provider_config.dart#L6-L15',
        },
        {
          title: '1Click custody and refunds',
          url: DOCS + 'security-compliance/terms-of-service',
          checked: '2026-10-30',
        },
      ],
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'Bridge operators have no viewing key for your other shielded payments.',
      sources: [
        {
          title: 'Orchard viewing keys',
          url: 'https://zips.z.cash/protocol/protocol.pdf#concreteorchardkeyagreement',
        },
      ],
    },
    stop: {
      sentiment: 'bad',
      text: 'Single keys can immediately lock any Verifier account or pause all swaps. Relaying Zcash headers requires staking 1,000 NEAR and waiting seven days. The Rainbow Bridge multisig can reject applicants.',
      sources: [{ section: 'upgrades-and-governance' }],
    },
    take: {
      sentiment: 'warning',
      text: 'NEAR multisigs can replace the bridge contracts immediately and take funds in transit. Their authority ends once you receive shielded ZEC.',
      sources: [
        { section: 'upgrades-and-governance' },
        {
          title: 'Any account can be locked by the multisig or a locker',
          url: INTENTS + 'defuse/src/contract/accounts/force.rs#L19-L33',
        },
        {
          title: 'Owner-only mint of the wrapped Ethereum assets',
          url: INTENTS + 'poa-token/src/contract.rs#L79-L81',
        },
      ],
    },
  },
  codebreaker: {
    see: {
      sentiment: 'UnderReview',
      text: 'Breaking elliptic curves links swaps that share a viewing key. We have not established whether Vizor’s one-time keys prevent this link.',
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
          title: 'Software accounts can opt into one-time addresses',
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
    take: NO_TRUSTED_SETUP,
  },
})

export const zcashNearIntentsAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Turn on Tor and Private queries in Vizor before its first sync. For a restore or a large download (256 MiB or more), use a system-wide ${adviceLink('IP-hiding route', 'routes')}.`,
  },
  {
    name: 'Swap in',
    text: 'Turn on Enhance swap privacy before requesting a quote. Check for the One-time address label beside the ZEC payout. Hardware accounts use regular addresses.',
  },
  {
    name: 'Hold',
    text: 'Hold the ZEC in the pool for days, and split or merge it with other shielded funds.',
  },
  {
    name: 'Swap back',
    text: `Check the available Ironwood balance. Choose an amount that differs from your ZEC payout. ${A.freshAddress}`,
  },
]
