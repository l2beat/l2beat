import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { PRIVACY_ATTRIBUTES } from '../../common/privacyAttributes'
import { PRIVACY_CATEGORIES } from '../../common/privacyCategories'
import {
  definePrivacyExitWindow,
  PRIVACY_EXIT_WINDOW,
  PRIVACY_REPRODUCIBILITY,
} from '../../common/privacySummaryValues'
import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import { zcashNearIntentsAdversaries } from './adversaries'
import { zcashNearIntentsCompliance } from './compliance'
import { zcashNearIntentsRiskSummary } from './riskSummary'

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
      'A shielded ledger round trip: Vizor swaps Ethereum funds into shielded ZEC and back through NEAR Intents, which custodies the Ethereum side.',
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
        'https://mpc-operators.nearone.org/',
      ],
    },
    badges: [],
  },
  privacyInfo: {
    category: PRIVACY_CATEGORIES.shieldedLedger,
    referenceApp: {
      name: 'Vizor for Linux',
      url: 'https://github.com/chainapsis/vizor-wallet/releases/tag/release/v0.0.69',
      since: '2026-11-18',
      delivery: {
        type: 'pinned',
        pin: {
          type: 'sha256',
          file: 'Vizor-linux-x86_64.AppImage',
          hash: '4d3b295d0f27b4b9175ff954a7b680e8449b4909ca2517604348b2bae78ec4b7',
        },
        rebuild:
          'https://github.com/chainapsis/vizor-wallet/blob/52dd6a584176e8b7ea5ff02796f1bdc21138d3fd/fastlane/linux/Fastfile',
      },
      version: '0.0.69',
      source: {
        repository: 'https://github.com/chainapsis/vizor-wallet',
        commit: '52dd6a584176e8b7ea5ff02796f1bdc21138d3fd',
      },
      checkedApps: [
        {
          name: 'Zodl',
          icon: 'zodl',
          finding:
            "Each sync sends the account's transparent addresses to its lightwalletd, Zodl's own by default, which can tie the payout and exit to the account.",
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
            'Every swap runs through an account named after the connected wallet, whose one ZEC deposit address links all its round trips publicly.',
          fix: 'Swap through a fresh 1Click deposit address per quote, as Vizor does.',
          source:
            'https://github.com/defuse-protocol/defuse-frontend/blob/594085d3c7e60ce912fb62b768b12f46c4917510/src/components/DefuseSDK/features/deposit/components/DepositUIMachineProvider.tsx#L112-L121',
        },
        {
          name: 'Cake Wallet',
          icon: 'monero-cake-wallet',
          finding:
            "Its built-in Tor skips the Zcash wallet, so the lightwalletd server gets each transaction it sends with the user's IP.",
          fix: "Route the Zcash wallet's lightwalletd connections through the built-in Tor.",
          source:
            'https://github.com/cake-tech/cake_wallet/blob/aca188cc41874c86157f5bfa88364626188861b5/cw_zcash/lib/src/zcash_wallet.dart#L171-L195',
        },
        {
          name: 'Brave Wallet',
          icon: 'brave',
          finding:
            "The wallet is disabled in Tor windows and has no Tor setting, so Brave's Zcash and swap servers get the user's IP.",
          fix: "Offer a Tor setting that covers the wallet's Zcash sync and swap requests.",
          source:
            'https://github.com/brave/brave-core/blob/7bfa200812971b7811541ae6e5b72620abebe3a7/browser/brave_wallet/brave_wallet_context_utils.cc#L17-L20',
        },
        {
          name: 'Unstoppable Wallet',
          icon: 'unstoppable',
          finding:
            "Pays NEAR swaps into ZEC only to a transparent address, by default the account's own, which links its swaps publicly.",
          fix: 'Pay each swap to a fresh shielded address, as Vizor does.',
          source:
            'https://github.com/horizontalsystems/unstoppable-wallet-android/blob/70f0e2e2f0f45a7ce84d9413af8c85b07a029f8b/walletkit/src/main/java/io/horizontalsystems/walletkit/modules/multiswap/providers/USwapProvider.kt#L754-L767',
        },
        {
          name: 'Zkool',
          icon: 'zkool',
          finding:
            "Pays swaps only to the account's transparent address, which adds a public shielding step.",
          fix: 'Pay each swap to a fresh shielded address.',
          source:
            'https://github.com/hhanh00/zkool2/blob/59a558fb7383c03b3633f015b33ef120cfbc3bdc/lib/services/swap_quote.dart#L37-L41',
        },
      ],
    },
    trackedOn: ['ethereum'],
    tokens: [],
    zkCatalogId: ProjectId('zcash'),
    anonymitySet: {
      type: 'not-applicable',
      description:
        "The set is Zcash's shielded pool, outside the chains ETHBEAT indexes. Amounts are public at the pool edge, so an exit hides among the pool entries that could match it in amount and time.",
    },
    exitWindow: definePrivacyExitWindow({
      channels: {
        onchain: {
          ...PRIVACY_EXIT_WINDOW.noneOnAction,
          description:
            "ZEC in the shielded pool sits under the user's seed, while NEAR multisigs can instantly upgrade the bridge contracts each swap crosses.",
        },
        app: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description:
            'The Linux app only links to new releases, so its code changes when the user installs one.',
        },
        servers: {
          ...PRIVACY_EXIT_WINDOW.noneOnAction,
          description:
            "During a swap Intents Technology holds the funds in its own accounts, and the app pays the deposit address Vizor's server returns.",
        },
      },
      walkawayTest: {
        passed: false,
        reason:
          'The custodial bridge operator executes every Ethereum deposit and withdrawal offchain. For the Zcash light client on NEAR, anyone staking 1,000 NEAR can relay after seven days, unless the Rainbow Bridge multisig rejects them.',
      },
    }),
    reproducibility: {
      ...PRIVACY_REPRODUCIBILITY.full,
      description:
        "The Verifier, the Zcash bridge, its light client, the ZEC token, the ETH, USDC and USDT bridge tokens and Vizor's Linux release rebuild from public source and match what runs.",
    },
    attributes: [
      PRIVACY_ATTRIBUTES.bridged,
      PRIVACY_ATTRIBUTES.zk,
      PRIVACY_ATTRIBUTES.transfers,
      PRIVACY_ATTRIBUTES.anyAmount,
    ],
    adversaries: zcashNearIntentsAdversaries,
    riskSummary: zcashNearIntentsRiskSummary,
    compliance: zcashNearIntentsCompliance,
    upgradesAndGovernance: {
      content: readProjectMarkdown(
        'zcash-near-intents',
        'upgradesAndGovernance',
      ),
    },
  },
}
