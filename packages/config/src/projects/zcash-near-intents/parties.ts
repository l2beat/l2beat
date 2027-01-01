import { defineParties } from '../../common/parties'

import { ADVICE_SNIPPETS as A, adviceLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const BRIDGE =
  'https://github.com/Near-One/btc-bridge/blob/de9e030b33864fc4fafd0d645ba553e366a4bb1f/contracts/satoshi-bridge/src/'
const VIZOR =
  'https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/'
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
  start: { party: 'servers', power: 'safety' },
  public: {
    privacy: {
      sentiment: 'good',
      text: 'Your Ethereum payout could come from most of the 84,000 transfers above 0.2 ZEC (200 dollars) that entered shielded pools in five months. A sample points to at least 12,000 sending addresses. We count ten addresses as one user. If you skip the wait and swap back a similar amount, the amounts can link both swaps.',
      sources: [
        {
          title: 'Transfers and senders, counted from 29 July',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zcash-near-intents/verificationSteps-anonymity.md',
          checked: '2026-12-31',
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
          title: 'The update notice opens the release page in your browser',
          url: VIZOR + 'lib/app.dart#L3463-L3480',
        },
      ],
    },
  },
  servers: {
    who: "Intents Technology, Vizor's server, a block server and a private query server",
    privacy: {
      sentiment: 'bad',
      text: 'The private query server alone can narrow your swap back to a few candidates, often to yours alone. It sees when your ZEC arrives and when you swap back. Each check for new payments names the first block your wallet still needs, which can identify the wallet. The swap service also publishes each Vizor swap in its explorer, with your Ethereum address, amount and time.',
      improvement: {
        to: 'warning',
        text: "Start each session's block download and private queries at heights that at least 50 wallets share. Publish how many do.",
      },
      sources: [
        {
          title: 'Candidates for each server alone',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zcash-near-intents/verificationSteps-network.md',
          checked: '2027-01-01',
        },
        {
          title: "Vizor's swaps in the public explorer",
          url: 'https://explorer.near-intents.org/?referral=vizor',
          checked: '2027-01-01',
        },
        {
          title: 'A payout address waits for a private lookup of its history',
          url: VIZOR + 'rust/src/api/one_time_ivk.rs#L175-L178',
        },
        {
          title: 'The block server broadcasts each payment',
          url: VIZOR + 'rust/src/wallet/sync/send.rs#L7238-L7247',
        },
        {
          title: 'Each block request names its start height',
          url: VIZOR + 'rust/src/wallet/sync_engine/lwd.rs#L1296-L1317',
        },
        {
          title: 'Each check for swap payments names the first block it needs',
          url:
            VIZOR + 'rust/src/wallet/sync_engine/swap_private.rs#L1325-L1329',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'If Intents Technology refuses you, Vizor offers no way back to Ethereum. You can still spend your ZEC.',
      improvement: {
        to: 'warning',
        text: ATOMIC_SWAPS,
      },
      sources: [
        {
          title: "Vizor's only swap service",
          url:
            VIZOR +
            'lib/src/features/swap/providers/swap_provider_config.dart#L6-L15',
        },
        {
          title: '1Click terms, 7.7: the bridge can reject or freeze a swap',
          url: DOCS + 'security-compliance/terms-of-service',
          checked: '2026-12-31',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: "Vizor's server can make the wallet send 10 or 100 times the ZEC it shows. The wallet takes the number of decimals from that server. Intents Technology holds each swap until it pays you.",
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
            'The app checks both amounts with the decimals from the server',
          url:
            VIZOR +
            'lib/src/features/swap/integrations/near_intents/near_intents_one_click_swap_adapter.dart#L865-L871',
        },
        {
          title: '1Click terms, 7.7: the bridge holds funds in transit',
          url: DOCS + 'security-compliance/terms-of-service',
          checked: '2026-12-31',
        },
      ],
    },
  },
  keyholders: {
    who: "Two 3/5 multisigs, 11/16 signers of NEAR's MPC network, eleven single accounts, the validators of NEAR's private shard",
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
      text: "Any of seven single keys can halt all swaps at once, as can the validators of NEAR's private shard. Two keys can each lock any account in the swap contract until a 3/5 multisig opens it again. Between swaps you can still spend your ZEC.",
      // Yellow at best: Zcash's miners, a role open to anyone, can still skip a transaction.
      improvement: {
        to: 'warning',
        text: `${ATOMIC_SETTLEMENT.text} Miners can then still leave out your transactions, which keeps this yellow.`,
      },
      sources: [
        {
          title: 'The role holders and how to read them',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zcash-near-intents/verificationSteps-roles.md',
          checked: '2026-12-31',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: "Either multisig, 11 of the 16 MPC signers or the single key of the private shard's treasury can at once take funds in transit. The risk is limited to one swap at a time. None of them can reach the shielded ZEC in your wallet.",
      improvement: ATOMIC_SETTLEMENT,
      sources: [{ section: 'upgrades-and-governance' }],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'good',
      text: 'Breaking Pallas, the elliptic curve behind shielded ZEC, shows what a published address received. The bridge already publishes that for your swap addresses. Which coins you or other users spent stays hidden.',
      sources: [
        {
          title: 'Each swap address has its own viewing key',
          url:
            WALLET_LIBRARIES + 'zakura/one-time-ivk/README.md?plain=1#L44-L59',
        },
        {
          title:
            'The bridge publishes each payout with an all-zero viewing key',
          url: BRIDGE + 'zcash_utils/orchard_policy.rs#L11-L65',
        },
        {
          title: 'The mark of a spend (nullifier) needs a secret key',
          url: 'https://zips.z.cash/protocol/protocol.pdf#rhoandnullifiers',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: "Zcash's proofs (Halo 2) need no trusted setup. They rest on the curves Pallas and Vesta, which no known attack breaks today.",
      sources: [
        {
          title: 'Halo 2 in the current shielded pool (Ironwood)',
          url: 'https://zips.z.cash/zip-0229',
          checked: '2026-12-31',
        },
        {
          title: 'Halo 2 replaced a proof system with a trusted setup',
          url: 'https://zips.z.cash/zip-0224',
          checked: '2026-12-31',
        },
      ],
    },
  },
})

export const zcashNearIntentsAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Install',
    text: 'Download `Vizor-linux-x86_64.AppImage` from the [Vizor 0.0.75 release](https://github.com/chainapsis/vizor-wallet/releases/tag/release/v0.0.75) and check it against the hash under [Reference app](#reference-app).',
    outside: true,
  },
  {
    name: 'Set up',
    text: `On the first screen open the gear and turn on Use Tor and Private queries. Enter a Custom endpoint that neither Valar Group nor Zcash Labs runs, such as \`zec.rocks:443\`, and choose Update endpoint. If you restore a wallet or pause for about seven months, add a system-wide ${adviceLink('IP-hiding route', 'routes')}, since Vizor downloads that many blocks outside Tor.`,
  },
  {
    name: 'Back up',
    text: 'After Get started, open Secret passphrase under Settings and write down the words and the Birthday block height. Turn on Enhance swap privacy there too.',
  },
  {
    name: 'Swap in',
    text: 'Swap ETH into ZEC and enter the address you pay from as refund address. Check for the One-time address label beside the ZEC payout, which hardware accounts do not get. Then send the ETH from your other wallet to the address Vizor shows.',
  },
  {
    name: 'Hold',
    text: 'Hold the ZEC for days. Open Vizor on other days too. Its servers then also see you on days without a swap.',
  },
  {
    name: 'Swap back',
    text: `Swap back only a part of your ZEC, or combine the ZEC of several swaps, since a similar amount can link both swaps. ${A.freshAddress} Check that the recipient field shows it.`,
  },
]
