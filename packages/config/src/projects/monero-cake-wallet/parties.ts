import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const CAKE =
  'https://github.com/cake-tech/cake_wallet/blob/aca188cc41874c86157f5bfa88364626188861b5/'
const MONERO =
  'https://github.com/monero-project/monero/blob/4f92268d7c16741cfb41e5bbe2aa46cc260a9ea5/'

export const moneroCakeWalletParties = defineParties({
  scope:
    'Swap an Ethereum asset for XMR in Cake Wallet on Android, hold it and swap back to a fresh Ethereum address.',
  public: {
    see: {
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
    see: {
      sentiment: 'bad',
      text: 'Cake Wallet handles your viewing keys. No independent rebuild confirms the Android release matches the public source.',
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
        {
          title: 'Wallet access to the Monero seed and keys',
          url: CAKE + 'cw_monero/lib/monero_wallet.dart#L206-L224',
        },
      ],
    },
    take: {
      sentiment: 'bad',
      text: 'A modified Android release could copy the wallet seed and spend your funds.',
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
    see: {
      sentiment: 'bad',
      text: 'Either swap service can demand identification before paying out. A service handling both swaps can match the identities.',
      sources: [
        {
          title: 'Built-in Tor is off unless the user enables it',
          url: CAKE + 'lib/store/settings_store.dart#L1654',
        },
        {
          title:
            'Opening a wallet connects its node and adds the tokens Moralis reports for its address',
          url: CAKE + 'lib/reactions/on_current_wallet_change.dart#L94-L113',
        },
        {
          title: 'Embedded Tor config: one SocksPort, no isolation flags',
          url: CAKE + 'cw_core/lib/utils/tor/torch.dart#L65-L70',
        },
        {
          title: 'The Ethereum client binds its proxy setting once',
          url: CAKE + 'cw_evm/lib/clients/evm_chain_client.dart#L25',
        },
        {
          title:
            'Breaking Monero: poisoned outputs, the attack by a counterparty on both sides',
          url: 'https://www.monerooutreach.org/breaking-monero/poisoned-outputs.html',
        },
      ],
    },
    stop: {
      sentiment: 'bad',
      text: 'You can switch exchange services. If all refuse, you cannot complete the round trip.',
      sources: [
        {
          title: 'Exchange providers in Cake Wallet',
          url: CAKE + 'lib/exchange/provider/',
        },
      ],
    },
    take: {
      sentiment: 'warning',
      text: 'The service holds the entire swap amount until it pays or refunds you. You cannot force either outcome.',
      sources: [
        {
          title: 'Exchange providers in Cake Wallet',
          url: CAKE + 'lib/exchange/provider/',
        },
        {
          title:
            'ChangeNOW: automated AML holds, KYC through SumSub, refund minus fees',
          url: 'https://changenow.io/faq/kyc-aml',
        },
      ],
    },
  },
  keyholders: {
    see: {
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
    stop: {
      sentiment: 'good',
      text: 'No administrator can pause transfers of the XMR you hold between swaps.',
      sources: [
        {
          title: 'Monero transaction validation',
          url: MONERO + 'src/cryptonote_core/blockchain.cpp',
        },
      ],
    },
    take: {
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
    see: {
      sentiment: 'bad',
      text: 'An elliptic-curve break identifies the real spend in each Monero ring, revealing the path between swap services.',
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
        },
      ],
    },
    take: NO_TRUSTED_SETUP,
  },
})

export const moneroCakeWalletAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Install the APK of the [6.6.1 release](https://github.com/cake-tech/cake_wallet/releases/tag/v6.6.1) and check its hash, not the Google Play build, which updates itself. ${A.ipHidingRoute('Cake')}`,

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
