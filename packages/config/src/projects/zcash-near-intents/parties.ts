import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { ADVICE_SNIPPETS as A, adviceLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const INTENTS =
  'https://github.com/near/intents/blob/fa44ede9e874931c39a6c4246de82bc40f4f8d99/'
const BRIDGE =
  'https://github.com/Near-One/btc-bridge/blob/de9e030b33864fc4fafd0d645ba553e366a4bb1f/contracts/satoshi-bridge/src/'
const VIZOR =
  'https://github.com/chainapsis/vizor-wallet/blob/c4724921633f784a6086babc045b03a83a8d8d75/'
const WALLET_LIBRARIES =
  'https://github.com/zakura-core/wallet-libraries/blob/3304b833d31d2a8a52ed52eeaad5a5bdc09d87eb/'
const DOCS = 'https://docs.near-intents.org/'

const ATOMIC_SETTLEMENT = {
  to: 'good',
  text: 'Offer atomic swaps, which need no bridge, signer committee or pausable contract.',
} as const
const ATOMIC_SWAPS =
  'Offer atomic swaps that anyone can serve. Each must settle or refund both sides.'

export const zcashNearIntentsParties = defineParties({
  scope:
    'Swap an Ethereum asset for shielded ZEC and back to a fresh Ethereum address. Use a Vizor software account on Linux with Enhance swap privacy enabled.',
  public: {
    privacy: {
      sentiment: 'good',
      text: 'Within a year 111,000 transfers of at least 0.26 ZEC, now 200 dollars, entered the shielded pool. Your payout could come from any of them. A similar amount returning soon after yours can still link both swaps.',
      sources: [
        {
          title: '111,392 transfers in a year, block rewards left out',
          url: 'https://api.blockchair.com/zcash/transactions?a=count()&q=time(2025-12-24..2026-12-24),is_coinbase(false),shielded_value_delta(26000000..)',
          checked: '2026-12-24',
        },
        {
          title: 'Payouts are encrypted to an all-zero outgoing viewing key',
          url: BRIDGE + 'zcash_utils/orchard_policy.rs#L11-L65',
        },
        {
          title:
            'Kappos et al., An Empirical Analysis of Anonymity in Zcash (USENIX 2018)',
          url: 'https://arxiv.org/abs/1805.03180',
        },
      ],
    },
  },
  app: {
    who: 'Chainapsis, the developer of Vizor',
    privacy: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source.',
      sources: [
        {
          section: 'reference-app',
          title: 'Linux release and build instructions',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. An update reaches you only when you install it.',
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
    },
  },
  servers: {
    who: "Intents Technology, Vizor's server, a lightwalletd server and Valar Group",
    privacy: {
      sentiment: 'bad',
      text: "Intents Technology sees the addresses and amounts of both swaps. When you return, the block server sees where your wallet's last download stopped. Together they can match the two.",
      improvement: {
        to: 'warning',
        text: "Start every wallet's block download at the same weekly height. Send private queries and status checks on a fixed schedule.",
      },
      sources: [
        {
          title: 'Quotes include the destination and refund address',
          url:
            VIZOR +
            'lib/src/features/swap/domain/swap_address_plan.dart#L72-L84',
        },
        {
          title: 'The block server sees the height a scan resumes from',
          url: VIZOR + 'rust/src/wallet/sync_engine/mod.rs#L255-L259',
        },
        {
          title: 'Private queries leak active block ranges and status timing',
          url: WALLET_LIBRARIES + 'docs/pir-remaining-leaks-plan.md#L22-L36',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'If Intents Technology refuses you, you cannot return to Ethereum. You can still spend your ZEC.',
      improvement: {
        to: 'warning',
        text: ATOMIC_SWAPS,
      },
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
          checked: '2026-12-24',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: "Vizor's server says how many decimals a ZEC has. With a false number the wallet sends 10 or 100 times the amount it shows. Intents Technology holds each swap until it pays you.",
      improvement: {
        to: 'warning',
        text: 'Fix ZEC at 8 decimals in the app.',
      },
      sources: [
        {
          title: 'The amount sent uses decimals from the server',
          url:
            VIZOR +
            'lib/src/features/swap/integrations/near_intents/near_intents_one_click_swap_adapter.dart#L84',
        },
        {
          title: 'Vizor swap service',
          url:
            VIZOR +
            'lib/src/features/swap/providers/swap_provider_config.dart#L6-L15',
        },
        {
          title: '1Click custody and refunds',
          url: DOCS + 'security-compliance/terms-of-service',
          checked: '2026-12-24',
        },
      ],
    },
  },
  keyholders: {
    who: 'Two 3/5 NEAR multisigs, 11/16 MPC signers and seven single-key pausers',
    privacy: {
      sentiment: 'good',
      text: 'Bridge operators hold no key to your shielded payments.',
      sources: [
        {
          title: 'Orchard viewing keys',
          url: 'https://zips.z.cash/protocol/protocol.pdf#concreteorchardkeyagreement',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'Any of seven single keys can halt all swaps at once. Only the 3/5 NEAR Intents multisig can resume them.',
      improvement: ATOMIC_SETTLEMENT,
      sources: [
        {
          title: 'Role holders: acl_get_permissioned_accounts on intents.near',
          url: 'https://nearblocks.io/address/intents.near?tab=contract',
          checked: '2026-12-24',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'Either multisig or the MPC signers can take funds in transit without notice. The risk is limited to one swap at a time and ends once you hold shielded ZEC.',
      improvement: ATOMIC_SETTLEMENT,
      sources: [
        { section: 'upgrades-and-governance' },
        {
          title: 'The multisig or a locker can lock any account',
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
    privacy: {
      sentiment: 'good',
      text: 'Each swap uses a Zcash address with its own viewing key. Breaking elliptic curves opens only the payments to that address, which the bridge publishes anyway.',
      sources: [
        {
          title: 'Vizor selects the payout or refund key',
          url: VIZOR + 'rust/src/api/one_time_ivk.rs#L175-L208',
        },
        {
          title: 'Each address has its own incoming viewing key',
          url: WALLET_LIBRARIES + 'zakura/one-time-ivk/README.md#L1-L8',
        },
        {
          title:
            'The bridge publishes each payout with an all-zero viewing key',
          url: BRIDGE + 'zcash_utils/orchard_policy.rs#L11-L65',
        },
      ],
    },
    safety: NO_TRUSTED_SETUP,
  },
})

export const zcashNearIntentsAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Install',
    text: 'Download the AppImage of [Vizor 0.0.72](https://github.com/chainapsis/vizor-wallet/releases/tag/release/v0.0.72) and check it against the hash under [Reference app](#reference-app).',
    outside: true,
  },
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
    text: 'Hold the ZEC for days. Split or merge it with other shielded funds. Open Vizor on other days too, which moves the point where its last download stopped.',
  },
  {
    name: 'Swap back',
    text: `Check the available Ironwood balance. Choose an amount that differs from your ZEC payout. ${A.freshAddress}`,
  },
]
