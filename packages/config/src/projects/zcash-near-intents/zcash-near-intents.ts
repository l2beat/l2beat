import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { PRIVACY_ATTRIBUTES } from '../../common/privacyAttributes'
import { PRIVACY_CATEGORIES } from '../../common/privacyCategories'

import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import { zcashNearIntentsCompliance } from './compliance'
import { zcashNearIntentsAdvice, zcashNearIntentsParties } from './parties'

// The route has no Ethereum contracts: the custodial bridge holds funds in plain
// accounts, so there is nothing for discovery to track. Governance and
// custody live on NEAR and Zcash and are documented in the markdown files.
export const zcashNearIntents: BaseProject = {
  id: ProjectId('zcash-near-intents'),
  slug: 'zcash-near-intents',
  name: 'Zcash via NEAR Intents',
  shortName: undefined,
  aliases: ['Vizor', 'Zodl', 'Zashi'],
  addedAt: UnixTime.fromDate(new Date('2026-09-15')),
  statuses: {
    yellowWarning:
      'This route has no Ethereum contracts. Real-time monitoring is not supported.',
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      'Vizor swaps Ethereum assets into shielded ZEC and back through NEAR Intents.',
    detailedDescription: readProjectMarkdown(
      'zcash-near-intents',
      'detailedDescription',
    ),
    links: {
      websites: [
        'https://near-intents.org',
        'https://z.cash',
        'https://vizor.cash',
      ],
      documentation: [
        'https://docs.near-intents.org',
        'https://zips.z.cash/protocol/protocol.pdf',
      ],
      explorers: [
        'https://nearblocks.io/address/intents.near',
        'https://nearblocks.io/address/zcash-connector.bridge.near',
        'https://etherscan.io/address/0x2CfF890f0378a11913B6129B2E97417a2c302680',
      ],
      repositories: [
        'https://github.com/near/intents',
        'https://github.com/Near-One/btc-bridge',
        'https://github.com/Near-One/btc-light-client-contract',
        'https://github.com/defuse-protocol/defuse-frontend',
        'https://github.com/chainapsis/vizor-wallet',
      ],
      socialMedia: ['https://x.com/near_intents'],
      other: [
        'https://docs.near-intents.org/security-compliance/terms-of-service',
        'https://docs.near-intents.org/security-compliance/risk-and-compliance',
        'https://mpc.nearone.org/',
      ],
    },
    badges: [],
  },
  milestones: [
    {
      title: 'Attacker drains $3.8M from the swap contract',
      url: 'https://primexbt.com/news/near-intents-postmortem-traces-3-8-million-exploit-to-deposit-notification-bug/',
      date: '2026-10-01T00:00:00Z',
      description:
        'A bug credits refunded deposits. The service halts that day. The attacker returns the funds.',
      type: 'incident',
    },
    {
      title: "1Click moves its swaps to NEAR's private shard",
      url: 'https://docs.near-intents.org/changelog/entries/2026-10-27-1click-confidential',
      date: '2026-10-27T00:00:00Z',
      description:
        '1Click now settles its swaps there. Its public explorer still lists them.',
      type: 'general',
    },
  ],
  parties: zcashNearIntentsParties,
  privacyInfo: {
    category: PRIVACY_CATEGORIES.shieldedLedger,
    referenceApp: {
      name: 'Vizor for Linux',
      url: 'https://github.com/chainapsis/vizor-wallet/releases/tag/release/v0.0.76',
      since: '2026-11-18',
      delivery: {
        type: 'pinned',
        pin: {
          type: 'sha256',
          file: 'Vizor-linux-x86_64.AppImage',
          hash: 'eac91b537a5d1496c62697aaf83a381ee0fe4a0bfb67773a763b40de1314a674',
        },
        rebuild:
          'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zcash-near-intents/verificationSteps-build.md',
      },
      version: '0.0.76',
      source: {
        repository: 'https://github.com/chainapsis/vizor-wallet',
        commit: '0f881918f5c7eb2aa99c77a77effe52fe7e0b906',
      },
      checkedApps: [
        {
          name: 'Zodl',
          icon: 'zodl',
          finding:
            "Each sync sends your transparent addresses to a block server (lightwalletd), by default Zodl's own. It can link your payout and your exit.",
          fix: 'Fetch account records through private information retrieval, as Vizor does.',
          source:
            'https://github.com/zodl-inc/slipstream/blob/923bc7c84e4f013d2922fda603cfdad36022f677/core/src/engine.rs#L360-L392',
        },
        // Next finding once this one is fixed: Mixpanel gets the wallet address,
        // deposit tx hashes and withdrawal intent hashes, and Sentry tags each
        // user with the wallet address (defuse-frontend 594085d,
        // src/hooks/useSignInLogger.ts#L15-L19, src/hooks/useSetSentry.ts#L71-L76,
        // src/hooks/useMixpanelBus.ts#L9-L20).
        {
          name: 'NEAR Intents web app',
          icon: 'near-intents',
          finding:
            'Every swap runs through an account named after your connected wallet. Its one ZEC deposit address publicly links all your swaps.',
          fix: 'Swap through a fresh 1Click deposit address per quote, as Vizor does.',
          source:
            'https://github.com/defuse-protocol/defuse-frontend/blob/594085d3c7e60ce912fb62b768b12f46c4917510/src/components/DefuseSDK/features/deposit/components/DepositUIMachineProvider.tsx#L112-L121',
        },
        {
          name: 'Cake Wallet',
          icon: 'monero-cake-wallet',
          finding:
            'Its built-in Tor skips the Zcash wallet. The block server gets each transaction with your IP address.',
          fix: "Route the Zcash wallet's lightwalletd connections through the built-in Tor.",
          source:
            'https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/cw_zcash/lib/src/zcash_wallet.dart#L172-L196',
        },
        {
          name: 'Brave Wallet',
          icon: 'brave',
          finding:
            "It does not run in Tor windows and has no Tor setting. Brave's Zcash and swap servers get your IP address.",
          fix: "Offer a Tor setting that covers the wallet's Zcash sync and swap requests.",
          source:
            'https://github.com/brave/brave-core/blob/7bfa200812971b7811541ae6e5b72620abebe3a7/browser/brave_wallet/brave_wallet_context_utils.cc#L17-L20',
        },
        {
          name: 'Unstoppable Wallet',
          icon: 'unstoppable',
          finding:
            "Pays NEAR swaps into ZEC only to a transparent address, by default your account's own. That publicly links your swaps.",
          fix: 'Pay each swap to a fresh shielded address, as Vizor does.',
          source:
            'https://github.com/horizontalsystems/unstoppable-wallet-android/blob/70f0e2e2f0f45a7ce84d9413af8c85b07a029f8b/walletkit/src/main/java/io/horizontalsystems/walletkit/modules/multiswap/providers/USwapProvider.kt#L754-L767',
        },
        {
          name: 'Zkool',
          icon: 'zkool',
          finding:
            "Pays swaps only to your account's transparent address. Moving the ZEC into the shielded pool is then public.",
          fix: 'Pay each swap to a fresh shielded address.',
          source:
            'https://github.com/hhanh00/zkool2/blob/59a558fb7383c03b3633f015b33ef120cfbc3bdc/lib/services/swap_quote.dart#L37-L41',
        },
      ],
    },
    trackedOn: ['ethereum'],
    tokens: [],
    zkCatalogIds: [ProjectId('zcash')],
    anonymitySet: {
      type: 'not-applicable',
      description:
        "The set is Zcash's shielded pool, outside the chains ETHBEAT indexes. Amounts entering and leaving the pool are public.",
    },
    software:
      'Public source reproduces the swap contract, Zcash connector, light client and the app files of Vizor for Linux, without its bundled system libraries. It also matches the ZEC, ETH, USDC and USDT bridge tokens.',
    attributes: [
      PRIVACY_ATTRIBUTES.bridged,
      PRIVACY_ATTRIBUTES.zk,
      PRIVACY_ATTRIBUTES.transfers,
      PRIVACY_ATTRIBUTES.anyAmount,
    ],
    promise: {
      protects: 'linkage',
      text: 'Hides which Ethereum deposit belongs to which later payout. Both Ethereum transfers are public. The swap service lists both swaps in a public explorer.',
    },
    advice: zcashNearIntentsAdvice,
    compliance: zcashNearIntentsCompliance,
    upgradesAndGovernance: {
      content: readProjectMarkdown(
        'zcash-near-intents',
        'upgradesAndGovernance',
      ),
    },
  },
}
