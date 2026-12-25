import { defineParties } from '../../common/parties'

import { ADVICE_SNIPPETS as A, adviceLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const BRIDGE =
  'https://github.com/Near-One/btc-bridge/blob/de9e030b33864fc4fafd0d645ba553e366a4bb1f/contracts/satoshi-bridge/src/'
const VIZOR =
  'https://github.com/chainapsis/vizor-wallet/blob/47c382a86b2cddc2c477e7f412b41a81984ff298/'
const WALLET_LIBRARIES =
  'https://github.com/zakura-core/wallet-libraries/blob/a0f1e6781da9660137ef4c70d59f963cb15faaa3/'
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
      text: 'In the past year 111,000 transfers of at least 0.26 ZEC, now about 200 dollars, entered the shielded pool. Your Ethereum payout could come from any of them. If you swap back a similar amount soon after, the amounts can still link both swaps.',
      sources: [
        {
          title: '110,765 transfers in a year, block rewards left out',
          url: 'https://api.blockchair.com/zcash/transactions?a=count()&q=time(2025-12-24..2026-12-23),is_coinbase(false),shielded_value_delta(26000000..)',
          checked: '2026-12-25',
        },
        {
          title:
            'Kappos et al.: equal amounts in and out link a round trip (heuristic 5)',
          url: 'https://arxiv.org/pdf/1805.03180#page=11',
        },
      ],
    },
  },
  app: {
    who: 'Chainapsis, the developer of Vizor',
    privacy: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. Its publisher cannot change your copy.',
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
        {
          title: 'Vizor for Linux has no updater of its own',
          url: VIZOR + 'lib/src/providers/linux_update_provider.dart#L28-L45',
        },
      ],
    },
  },
  servers: {
    who: "Intents Technology, Vizor's server, a lightwalletd server and Valar Group",
    privacy: {
      sentiment: 'bad',
      text: "Vizor's server and Intents Technology see the addresses and amounts of both swaps. The lightwalletd server, your source of Zcash blocks, and Valar Group see when your wallet last synced. Together these servers can match your swap into ZEC with your swap back.",
      improvement: {
        to: 'warning',
        text: "Start every wallet's block download and swap payment checks at the same weekly height. Send private queries and status checks on a fixed schedule.",
      },
      sources: [
        {
          title: 'Quotes include the destination and refund address',
          url:
            VIZOR +
            'lib/src/features/swap/domain/swap_address_plan.dart#L72-L84',
        },
        {
          title: 'Each block request names its start height',
          url: VIZOR + 'rust/src/wallet/sync_engine/lwd.rs#L1296-L1317',
        },
        {
          title: 'Each check for swap payments names the blocks it still needs',
          url:
            VIZOR + 'rust/src/wallet/sync_engine/swap_private.rs#L1239-L1304',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'If Intents Technology refuses you, the way back to Ethereum leads through a service such as ChangeNOW. It can demand identification. You can still spend your ZEC.',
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
          title: '1Click terms, 7.7: the bridge can block a swap',
          url: DOCS + 'security-compliance/terms-of-service',
          checked: '2026-12-24',
        },
        {
          title: 'ChangeNOW can put a swap on hold for identity verification',
          url: 'https://changenow.io/faq',
          checked: '2026-12-25',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: "Vizor's server tells the wallet how to convert your ZEC amount. With a false number the wallet sends 10 or 100 times the amount it shows. Intents Technology holds each swap until it pays you.",
      improvement: {
        to: 'warning',
        text: 'Convert ZEC amounts with the 8 decimals the app already defines.',
      },
      sources: [
        {
          title: 'The amount sent uses decimals from the server',
          url:
            VIZOR +
            'lib/src/features/swap/integrations/near_intents/near_intents_one_click_swap_adapter.dart#L72-L84',
        },
        {
          title:
            'The amount sent and the amount shown come from separate fields',
          url:
            VIZOR +
            'lib/src/features/swap/integrations/near_intents/near_intents_one_click_swap_adapter.dart#L465-L467',
        },
        {
          title: '1Click terms, 7.7: the bridge holds funds in transit',
          url: DOCS + 'security-compliance/terms-of-service',
          checked: '2026-12-24',
        },
      ],
    },
  },
  keyholders: {
    who: 'Two 3/5 NEAR multisigs, 11/16 MPC signers and eight pauser accounts',
    privacy: {
      sentiment: 'good',
      text: 'No keyholder can read what you do with your shielded ZEC. The payout that brings it to you is public.',
      sources: [
        {
          title: "Orchard viewing keys derive from the wallet's spending key",
          url: 'https://zips.z.cash/protocol/protocol.pdf#orchardkeycomponents',
        },
        {
          title:
            'The bridge publishes each payout with an all-zero viewing key',
          url: BRIDGE + 'zcash_utils/orchard_policy.rs#L11-L65',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'Any of seven single keys can halt all swaps at once. One of them and one more account can each pause the Zcash connector. Only the two 3/5 multisigs can resume them.',
      // Miners of Zcash could still skip a transaction, as on the Monero page.
      improvement: {
        to: 'warning',
        text: `${ATOMIC_SETTLEMENT.text} Zcash's miners then remain, a role open to anyone.`,
      },
      sources: [
        {
          title: 'The role holders and how to read them',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zcash-near-intents/verificationSteps-roles.md',
          checked: '2026-12-24',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'Either multisig or the MPC signers can take funds in transit without notice. The risk is limited to one swap at a time. None of them can reach the shielded ZEC in your wallet.',
      improvement: ATOMIC_SETTLEMENT,
      sources: [{ section: 'upgrades-and-governance' }],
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
          url: WALLET_LIBRARIES + 'zakura/one-time-ivk/README.md?plain=1#L1-L8',
        },
        {
          title:
            'The bridge publishes each payout with an all-zero viewing key',
          url: BRIDGE + 'zcash_utils/orchard_policy.rs#L11-L65',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: "Zcash's proofs (Halo 2) need no trusted setup and do not use the BN254 curve.",
      sources: [
        {
          title: 'Halo 2 in the current shielded pool (Ironwood)',
          url: 'https://zips.z.cash/zip-0229',
          checked: '2026-12-25',
        },
        {
          title: 'Halo 2 replaced a proof system with a trusted setup',
          url: 'https://zips.z.cash/zip-0224',
          checked: '2026-12-25',
        },
      ],
    },
  },
})

export const zcashNearIntentsAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Install',
    text: 'Download `Vizor-linux-x86_64.AppImage` from the [Vizor 0.0.73 release](https://github.com/chainapsis/vizor-wallet/releases/tag/release/v0.0.73) and check it against the hash under [Reference app](#reference-app).',
    outside: true,
  },
  {
    name: 'Set up',
    text: `On the first screen open the gear and turn on Use Tor and Private queries. Then choose Get started and write down the secret passphrase under Settings. If you restore a wallet or pause for about seven months, add a system-wide ${adviceLink('IP-hiding route', 'routes')}, since Vizor downloads that many blocks outside Tor.`,
  },
  {
    name: 'Swap in',
    text: 'In Settings turn on Enhance swap privacy. Swap ETH into ZEC and enter the address you pay from as refund address. Check for the One-time address label beside the ZEC payout, which hardware accounts do not get.',
  },
  {
    name: 'Hold',
    text: 'Hold the ZEC for days. Open Vizor on other days too, since the lightwalletd server and Valar Group see when it last synced.',
  },
  {
    name: 'Swap back',
    text: `Swap back only a part of your ZEC or several payouts together, since a similar amount can link both swaps. ${A.freshAddress} Check that the recipient field shows it.`,
  },
]
