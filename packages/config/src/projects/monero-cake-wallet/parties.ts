import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const CAKE =
  'https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/'
const CHANGE_NOW = {
  title:
    'Cake sends the payout and refund addresses to ChangeNOW and receives a deposit address',
  url:
    CAKE +
    'lib/exchange/provider/changenow/changenow_exchange_provider.dart#L122-L165',
}
const MONERO =
  'https://github.com/monero-project/monero/blob/4f92268d7c16741cfb41e5bbe2aa46cc260a9ea5/'

const RELEASE = {
  to: 'good',
  text: 'Make the Android release reproducible, so anyone can match it to the public source.',
} as const
const ATOMIC_SWAPS =
  'Offer atomic swaps, which settle or refund by themselves and which anyone can serve.'

export const moneroCakeWalletParties = defineParties({
  scope:
    'Swap an Ethereum asset for XMR in Cake Wallet on Android, hold it and swap back to a fresh Ethereum address.',
  public: {
    privacy: {
      sentiment: 'good',
      text: 'Monero hides the path between swaps. Matching amounts and timing can still give you away.',
      sources: [
        {
          title:
            'The deposit is a plain transfer from the wallet to the address the service returned',
          url:
            CAKE + 'lib/new-ui/viewmodels/swap/bloc/swap_bloc.dart#L843-L866',
        },
        {
          title: 'An EVM wallet has a single address',
          url: CAKE + 'cw_evm/lib/evm_chain_wallet_addresses.dart#L11-L38',
        },
        {
          title: 'Every input names 16 ring members',
          url: MONERO + 'src/cryptonote_core/blockchain.cpp#L3268',
        },
        {
          title: 'Amounts are encrypted to the recipient',
          url: MONERO + 'src/ringct/rctOps.cpp#L672-L720',
        },
      ],
    },
  },
  app: {
    privacy: {
      sentiment: 'bad',
      text: 'Cake Wallet handles your viewing keys. No independent rebuild confirms the Android release matches the public source.',
      improvement: RELEASE,
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
        {
          title: 'Wallet access to the Monero seed and keys',
          url: CAKE + 'cw_monero/lib/monero_wallet.dart#L206-L224',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'A modified Android release could copy the wallet seed and spend your funds.',
      improvement: RELEASE,
      sources: [
        {
          title: 'Wallet access to the Monero seed and keys',
          url: CAKE + 'cw_monero/lib/monero_wallet.dart#L206-L224',
        },
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
    },
  },
  servers: {
    privacy: {
      sentiment: 'bad',
      text: 'A swap service can ask for identification before paying you. Using the same service twice can link both swaps to your identity.',
      improvement: {
        to: 'warning',
        text: ATOMIC_SWAPS,
      },
      sources: [
        {
          title: 'ChangeNOW can put a swap on hold for identity verification',
          url: 'https://changenow.io/faq',
          checked: '2026-12-19',
        },
        CHANGE_NOW,
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'You can switch exchange services. If all refuse, you cannot complete the round trip.',
      improvement: {
        to: 'warning',
        text: ATOMIC_SWAPS,
      },
      sources: [
        {
          title: 'Exchange providers in Cake Wallet',
          url: CAKE.replace('/blob/', '/tree/') + 'lib/exchange/provider/',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'The service holds the entire swap amount until it pays or refunds you. You cannot force either outcome.',
      improvement: {
        to: 'good',
        text: ATOMIC_SWAPS,
      },
      sources: [
        CHANGE_NOW,
        {
          title:
            'ChangeNOW can hold swaps for identity checks and deduct fees from refunds',
          url: 'https://changenow.io/faq',
          checked: '2026-12-19',
        },
      ],
    },
  },
  keyholders: {
    privacy: {
      sentiment: 'good',
      text: 'No Monero administrator holds a viewing key for your wallet.',
      sources: [
        {
          title: 'Wallet access to the Monero seed and keys',
          url: CAKE + 'cw_monero/lib/monero_wallet.dart#L206-L224',
        },
        {
          title: 'Monero transaction validation',
          url: MONERO + 'src/cryptonote_core/blockchain.cpp',
        },
      ],
    },
    liveness: {
      sentiment: 'good',
      text: 'No administrator can pause transfers of the XMR you hold between swaps.',
      sources: [
        {
          title: 'Monero transaction validation',
          url: MONERO + 'src/cryptonote_core/blockchain.cpp',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'Your wallet holds the keys to XMR between swaps. The exchange services have no authority over that balance.',
      sources: [
        {
          title: 'Wallet access to the Monero seed and keys',
          url: CAKE + 'cw_monero/lib/monero_wallet.dart#L206-L224',
        },
      ],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'bad',
      text: 'An elliptic-curve break identifies the real spend in each Monero ring, revealing the path between swap services.',
      improvement: {
        to: 'warning',
        text: 'Adopt a Monero upgrade that hides the spent output even after an elliptic-curve break.',
      },
      sources: [
        {
          title:
            'A key image is the output key hashed to a point times its private key',
          url: MONERO + 'src/crypto/crypto.cpp#L621-L628',
        },
        {
          title:
            'Zero to Monero: one-time addresses, amount encryption and key images (chapters 4 to 6)',
          url: 'https://www.getmonero.org/library/Zero-to-Monero-2-0-0.pdf',
          checked: '2026-12-19',
        },
      ],
    },
    safety: NO_TRUSTED_SETUP,
  },
})

export const moneroCakeWalletAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Install the APK of the [6.7.0 release](https://github.com/cake-tech/cake_wallet/releases/tag/v6.7.0) and check its hash, not the Google Play build, which updates itself. ${A.ipHidingRoute('Cake')}`,

    outside: true,
  },
  {
    name: 'Deposit',
    text: `Exchange from your Ethereum wallet into XMR. ${A.commonAmounts}`,
  },
  {
    name: 'Wait',
    text: 'Hold the XMR for days, and exit at a different time of day than you deposited.',
  },
  {
    name: 'Exit',
    text: "Reconnect the route. Back up the deposit wallet's seed and delete the wallet from Cake. Then exchange the XMR into a new Ethereum wallet made with Create New Recovery Phrase, a fresh address with its own seed.",
  },
]
