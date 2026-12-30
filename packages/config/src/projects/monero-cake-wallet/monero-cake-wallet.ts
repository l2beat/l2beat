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
import { moneroCakeWalletAdversaries } from './adversaries'
import { moneroCakeWalletCompliance } from './compliance'
import { moneroCakeWalletRiskSummary } from './riskSummary'

export const moneroCakeWallet: BaseProject = {
  id: ProjectId('monero-cake-wallet'),
  slug: 'monero-cake-wallet',
  name: 'Monero via Cake Wallet',
  shortName: undefined,
  addedAt: UnixTime.fromDate(new Date('2026-09-24')),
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
      "A shielded ledger round trip: Cake Wallet's swap screen moves Ethereum funds into Monero and back, handing each leg to a centralized instant exchange.",
    detailedDescription: readProjectMarkdown(
      'monero-cake-wallet',
      'detailedDescription',
    ),
    links: {
      websites: ['https://cakewallet.com', 'https://www.getmonero.org'],
      documentation: [
        'https://docs.cakewallet.com/features/basic/swap',
        'https://docs.cakewallet.com/support/swap',
        'https://docs.cakewallet.com/features/privacy-and-security/privacy-settings',
        'https://www.getmonero.org/library/Zero-to-Monero-2-0-0.pdf',
      ],
      explorers: [],
      repositories: [
        'https://github.com/cake-tech/cake_wallet',
        'https://github.com/monero-project/monero',
      ],
      socialMedia: ['https://x.com/cakewallet', 'https://x.com/monero'],
      other: [
        'https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/PRIVACY.md',
        'https://changenow.io/faq/kyc-aml',
        'https://kycnot.me/service/trocador',
      ],
    },
    badges: [],
  },
  privacyInfo: {
    category: PRIVACY_CATEGORIES.shieldedLedger,
    referenceApp: {
      name: 'Cake Wallet',
      url: 'https://cakewallet.com',
      since: '2026-09-29',
      delivery: {
        type: 'pinned',
        pin: {
          type: 'sha256',
          file: 'Cake_Wallet_v6.7.0-arm64-v8a.apk',
          hash: 'cf0f85fd1f4d1bd2bd288cec46b522b575a23f4cee5c87e5df263bc5eee9dede',
        },
      },
      version: '6.7.0',
      source: {
        repository: 'https://github.com/cake-tech/cake_wallet',
        commit: '4d7e5174139b25f47b0b2f2c86e8078b867e6c32',
      },
      checkedApps: [
        {
          name: 'Unstoppable Wallet',
          icon: 'unstoppable',
          finding:
            "Routes every swap through Unstoppable's own server, which records each leg's payout and refund addresses and deposit transaction hash.",
          fix: 'Request quotes and create orders with each swap service directly.',
          source:
            'https://github.com/horizontalsystems/unstoppable-wallet-android/blob/70f0e2e2f0f45a7ce84d9413af8c85b07a029f8b/walletkit/src/main/java/io/horizontalsystems/walletkit/modules/multiswap/providers/USwapProvider.kt#L1375-L1399',
        },
        {
          name: 'Coin Wallet',
          icon: 'coin-wallet',
          finding:
            "Creates every swap on Coin Wallet's server, signed by the wallet's device key, so Coin Wallet can link the deposit and exit addresses.",
          fix: 'Create swap orders with each service directly, without the device key.',
          source:
            'https://github.com/CoinSpace/CoinSpace/blob/360dd36d5712e48af97a8dd7d758b567bf76bc18/web/src/lib/exchanges/BaseExchange.js#L168-L182',
        },
        {
          name: 'Stack Wallet',
          icon: 'stack-wallet',
          finding:
            "Its built-in Tor skips Ethereum, so Stack's Ethereum node gets every balance lookup with the user's IP.",
          fix: 'Route the Ethereum client through the built-in Tor, like its other coins.',
          source:
            'https://github.com/cypherstack/stack_wallet/blob/7ce7b34f260f7bb481ee50e2ebebebfb42c2ed1c/lib/wallets/wallet/impl/ethereum_wallet.dart#L144-L151',
        },
        {
          name: 'Edge',
          icon: 'edge-wallet',
          finding:
            "Its Nym mixnet setting covers wallet sync only, so swap services get the payout and refund addresses with the user's IP.",
          fix: 'Send swap quotes and orders through the mixnet when it is on.',
          source:
            'https://github.com/EdgeApp/edge-exchange-plugins/blob/95cc660b865e36528083959816856f790471a86b/src/swap/central/changenow.ts#L196-L215',
        },
        {
          name: 'Atomic Wallet',
          icon: 'atomic-wallet',
          finding:
            "Has no Tor or proxy option, so Atomic's servers get the user's IP with every wallet address they sync.",
          fix: 'Add built-in Tor that carries every request.',
          source: 'https://atomicwallet.io/downloads',
          checked: '2026-12-29',
        },
      ],
    },
    trackedOn: ['ethereum'],
    tokens: [],
    anonymitySet: {
      type: 'not-applicable',
      description:
        'Each Monero spend hides among the 16 members of its ring, and each self-transfer multiplies the candidates by at least 16.',
    },
    exitWindow: definePrivacyExitWindow({
      channels: {
        onchain: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description:
            "Monero has no admin key, and XMR between swaps sits under the user's own seed.",
        },
        app: {
          ...PRIVACY_EXIT_WINDOW.none,
          description:
            "Cake builds the APK that holds the user's seed, and it does not rebuild from the source.",
        },
        servers: {
          ...PRIVACY_EXIT_WINDOW.noneOnAction,
          description:
            'Each swap pays the deposit address the swap service returns, and the confirm screen shows only the payout address.',
        },
      },
      walkawayTest: {
        passed: false,
        reason:
          'Deposit and payout both depend on the swap service. If it stops, funds in transit are lost or refunded at its discretion.',
      },
    }),
    reproducibility: {
      ...PRIVACY_REPRODUCIBILITY.partial,
      description:
        'Cake Wallet and Monero are open source, but Cake states that its release builds do not reproduce from that source.',
    },
    attributes: [
      PRIVACY_ATTRIBUTES.bridged,
      PRIVACY_ATTRIBUTES.transfers,
      PRIVACY_ATTRIBUTES.anyAmount,
    ],
    adversaries: moneroCakeWalletAdversaries,
    riskSummary: moneroCakeWalletRiskSummary,
    compliance: moneroCakeWalletCompliance,
    upgradesAndGovernance: {
      content: readProjectMarkdown(
        'monero-cake-wallet',
        'upgradesAndGovernance',
      ),
    },
  },
}
