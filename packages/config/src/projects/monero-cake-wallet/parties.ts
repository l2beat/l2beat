import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const CAKE =
  'https://github.com/cake-tech/cake_wallet/blob/ae2765659afce6b353d20504830b81198b2fc5e2/'
const MONERO =
  'https://github.com/monero-project/monero/blob/4f92268d7c16741cfb41e5bbe2aa46cc260a9ea5/'

export const moneroCakeWalletParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Monero hides the path between swaps. Matching amounts and timing can still give you away.',
      sources: [
        {
          title:
            'The deposit is a plain transfer from the wallet to the address the service returned',
          url:
            CAKE +
            'lib/view_model/exchange/exchange_trade_view_model.dart#L205-L211',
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
      text: 'Cake Labs’ Android release holds your viewing keys. No independent rebuild confirms it matches the public source.',
    },
    take: {
      sentiment: 'bad',
      text: 'The same release holds the seed that controls your funds.',
    },
  },
  servers: {
    see: {
      sentiment: 'bad',
      text: 'Either swap service can demand identification before paying out. A service handling both swaps can match the identities.',
      sources: [
        {
          title: 'Built-in Tor is off unless the user enables it',
          url: CAKE + 'lib/store/settings_store.dart#L1627',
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
      text: 'Cake offers several providers. If all refuse, you cannot swap between Ethereum and Monero.',
    },
    take: {
      sentiment: 'warning',
      text: 'The swap service chooses the deposit address and holds your funds until payout. If it stops, only the service can refund you.',
      sources: [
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
      text: 'Nobody holds a key into Monero.',
    },
    stop: {
      sentiment: 'good',
      text: 'Monero has no admin key.',
    },
    take: {
      sentiment: 'good',
      text: 'XMR between swaps sits under your own seed.',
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
    text: `Install the APK of the [6.5.4 release](https://github.com/cake-tech/cake_wallet/releases/tag/v6.5.4) and check its hash, not the Google Play build, which updates itself. ${A.ipHidingRoute('Cake')}`,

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
