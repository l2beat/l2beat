import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { ADVICE_SNIPPETS as A, adviceLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const INTENTS =
  'https://github.com/near/intents/blob/fa44ede9e874931c39a6c4246de82bc40f4f8d99/'
const BRIDGE =
  'https://github.com/Near-One/btc-bridge/blob/66d239120981ba58ae92f73dc6860e0369b4ad28/contracts/satoshi-bridge/src/'
const VIZOR =
  'https://github.com/chainapsis/vizor-wallet/blob/09ae37ae906bdac3b43d113f7ed7cdfcc4d9fcff/'
const WALLET_LIBRARIES =
  'https://github.com/zakura-core/wallet-libraries/blob/0074b990a635a3e53258c298ad976043a8d42c3e/'
const DOCS = 'https://docs.near-intents.org/'

export const zcashNearIntentsParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Only the amount and timing of a round trip can pair payout and deposit.',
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
          title: 'Vizor creates a fresh shielded address for every quote',
          url:
            VIZOR +
            'lib/src/features/swap/providers/swap_zec_staging_address_service.dart#L186-L205',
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
    },
    take: {
      sentiment: 'good',
      text: 'Its code changes only when you install a release by hand.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: "The bridge operator gets each quote's addresses and amount and can hold a swap for a compliance review.",
      sources: [
        {
          title: 'Private queries keep transparent lookups from lightwalletd',
          url:
            VIZOR +
            'rust/src/wallet/sync_engine/enhancement/README.md#L335-L347',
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
      sentiment: 'warning',
      text: 'Every Ethereum deposit and withdrawal depends on Intents Technology processing it offchain.',
    },
    take: {
      sentiment: 'warning',
      text: "During a swap Intents Technology holds the funds, and the app pays the deposit address Vizor's server returns.",
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'Nobody holds a key into the shielded pool.',
    },
    stop: {
      sentiment: 'warning',
      text: 'Single keys can immediately lock any Verifier account or pause all swaps. Relaying Zcash headers requires staking 1,000 NEAR and waiting seven days. The Rainbow Bridge multisig can reject applicants.',
    },
    take: {
      sentiment: 'warning',
      text: 'NEAR multisigs can upgrade the bridge contracts at once, which reaches funds inside a swap.',
      sources: [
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
      sentiment: 'warning',
      text: 'An elliptic-curve break links swaps sharing a viewing key. Vizor’s Enhance swap privacy uses one-time keys whose derivation still awaits review.',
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
          url: VIZOR + 'lib/src/app_bootstrap.dart#L871-L882',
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
    text: `Turn on Tor and Private queries in Vizor before its first sync. Run any sync that catches up more than seven months of blocks, such as a restore, through an ${adviceLink('IP-hiding route', 'routes')}.`,
  },
  {
    name: 'Swap in',
    text: 'Turn on Enhance swap privacy in Vizor before the first swap, which gives each swap a one-time Zcash address. Its key derivation still awaits cryptographic review. Hardware wallet accounts cannot use it.',
  },
  {
    name: 'Hold',
    text: 'Hold the ZEC in the pool for days, and split or merge it with other shielded funds.',
  },
  {
    name: 'Swap back',
    text: `Swap back amounts that match no payout. ${A.freshAddress}`,
  },
]
