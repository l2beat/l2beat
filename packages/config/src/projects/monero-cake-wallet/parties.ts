import { defineParties, futureBreak } from '../../common/parties'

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
  text: "Publish a recipe that rebuilds the release byte for byte once Cake's signature is copied into it.",
} as const
const ATOMIC_SWAPS =
  'Offer atomic swaps that anyone can serve. Each must settle or refund both sides.'

export const moneroCakeWalletParties = defineParties({
  scope:
    'Swap an Ethereum asset for XMR in Cake Wallet on Android, hold it and swap back to a fresh Ethereum address.',
  start: { party: 'app', property: 'safety' },
  public: {
    privacy: {
      sentiment: 'good',
      text: 'The blockchains do not show which Monero transaction belongs to your payout. More than 1,000 users pay in Monero each day, if we count ten transactions as one user. If you skip the wait, a similar amount returning soon after your deposit can link both swaps.',
      sources: [
        {
          title: 'What the blockchains show, and transactions a day',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/monero-cake-wallet/verificationSteps-anonymity.md',
          checked: '2026-12-24',
        },
      ],
    },
  },
  app: {
    who: 'Cake Labs, which builds the Android release',
    privacy: {
      sentiment: 'bad',
      text: 'Cake Labs can take your keys through a hidden change in its Android release. No one can rebuild the release from its public source.',
      improvement: RELEASE,
      sources: [
        {
          title: 'Cake: release builds are not yet reproducible',
          url: CAKE + 'docs/VERIFY.md?plain=1#L232',
        },
        {
          title: 'Wallet access to the Monero seed and keys',
          url: CAKE + 'cw_monero/lib/monero_wallet.dart#L206-L224',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'A hidden change in the release can copy your seed and spend your funds.',
      improvement: RELEASE,
      sources: [
        {
          title: 'Wallet access to the Monero seed and keys',
          url: CAKE + 'cw_monero/lib/monero_wallet.dart#L206-L224',
        },
      ],
    },
  },
  servers: {
    who: "Swap services such as ChangeNOW, and Cake's default nodes",
    privacy: {
      sentiment: 'bad',
      text: 'Each swap service receives your addresses and the amount. Two services that share their data can match both swaps, and you cannot check whether one company fills both. ChangeNOW can demand identification before it pays you.',
      improvement: {
        to: 'warning',
        text: 'Offer two swap services that fill their own orders and have different, publicly named owners, and let users fix one for each direction. Or offer atomic swaps that at least 50 users make within 30 days with similar amounts.',
      },
      sources: [
        CHANGE_NOW,
        {
          title: 'Every service gets both addresses and the amount',
          url: CAKE + 'lib/exchange/trade_request.dart#L5-L26',
        },
        {
          title: 'ChangeNOW can put a swap on hold for identity verification',
          url: 'https://changenow.io/faq',
          checked: '2026-12-31',
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'If every swap service refuses you, the app offers no way back to Ethereum. You can still spend your XMR.',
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
      text: 'A swap service holds the funds of one swap until it pays or refunds you. It sets the amount you send and the Monero node sets the network fee. The last screen shows both.',
      improvement: {
        to: 'good',
        text: "Offer atomic swaps that settle or refund both sides. Let the app read each lock from the user's own Ethereum and Monero nodes.",
      },
      sources: [
        {
          title: 'The last screen shows the amount and the network fee',
          url:
            CAKE +
            'lib/new-ui/widgets/swap_page/swap_confirm_sheet.dart#L121-L144',
        },
        {
          title: "Amount and address come from the service's reply",
          url:
            CAKE + 'lib/new-ui/viewmodels/swap/bloc/swap_bloc.dart#L843-L866',
        },
        {
          title: 'The wallet takes the base fee from the node',
          url: 'https://github.com/monero-project/monero/blob/22578c3f7d7b4b6dd85ff7daa42a827d97cc53d0/src/wallet/node_rpc_proxy.cpp#L244-L277',
        },
      ],
    },
  },
  keyholders: {
    who: "Monero's miners. No one holds an administrator key.",
    privacy: {
      sentiment: 'good',
      text: 'No key in Monero opens your wallet or its history.',
      sources: [
        {
          title:
            'Zero to Monero 4.1 and 4.2: only your view key finds your outputs',
          url: 'https://www.getmonero.org/library/Zero-to-Monero-2-0-0.pdf#page=45',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'Miners can leave out your transactions. Anyone can mine and include them.',
      improvement: {
        to: 'good',
        text: "Monero's developers can add a consensus rule that forces miners to include waiting transactions.",
      },
      sources: [
        {
          title: 'Nodes accept any block with enough proof of work',
          url: MONERO + 'src/cryptonote_core/blockchain.cpp#L4154-L4164',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'Only your spend key can move your XMR between swaps.',
      sources: [
        {
          title: 'Zero to Monero 4.1 and 4.2: only the spend key spends',
          url: 'https://www.getmonero.org/library/Zero-to-Monero-2-0-0.pdf#page=45',
        },
      ],
    },
  },
  codebreaker: {
    privacy: futureBreak({
      text: 'Breaking Curve25519, the elliptic curve behind Monero, reveals which coin each payment spent and links both swaps.',
      improvement:
        "Support Monero's FCMP++ and Carrot upgrade once it activates. Spends of coins received after it stay hidden even if elliptic curves break.",
      sources: [
        {
          title:
            'How the mark of a spend (key image) follows from the private key',
          url: MONERO + 'src/crypto/crypto.cpp#L621-L628',
        },
      ],
    }),
    safety: {
      sentiment: 'good',
      text: "Monero's proofs (Bulletproofs+) need no trusted setup. They rest on Curve25519, which no known attack breaks today.",
      sources: [
        {
          title: 'The public parameters come from a hash',
          url: MONERO + 'src/ringct/bulletproofs_plus.cc#L109-L119',
        },
      ],
    },
  },
})

export const moneroCakeWalletAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Check the arm64-v8a APK of the [6.7.0 release](https://github.com/cake-tech/cake_wallet/releases/tag/v6.7.0) against the hash under [Reference app](#reference-app) and install it. The ratings do not cover the Google Play build or the App Store build. ${A.ipHidingRoute('Cake')}`,

    outside: true,
  },
  {
    name: 'Create wallets',
    text: 'Create an Ethereum wallet and a Monero wallet in Cake and write down the recovery phrase of each. Then open the Monero wallet and choose Add Account under Settings, Monero Settings, Accounts, once for each swap.',
  },
  {
    name: 'Pick ChangeNOW',
    text: 'Check first whether [its terms](#detailed-description) exclude you or ask for identification. They also forbid hiding your IP address. In the Ethereum wallet, enter an amount under Swap, then tap the service above the Swap button and pick ChangeNOW. Pick it again for every deposit. After an exit, tick it under Swap providers first.',
  },
  {
    name: 'Deposit',
    text: `${A.commonAmounts} Swap into XMR, to a new Monero account under Select Receiver. Check the amount on the last screen before you swipe.`,
  },
  {
    name: 'Wait',
    text: 'Hold the XMR for days. In that time send it three times, at least 20 minutes apart, to the address under Receive of the same Monero account. Each transfer adds decoys between your two swaps. Exit at a different time of day than you deposited.',
  },
  {
    name: 'Separate',
    text: "Open the Monero wallet, tap the pencil beside the Ethereum wallet you deposited from and choose Delete. Its recovery phrase restores it later. Otherwise Cake's Ethereum servers see both of your addresses. Swipe Cake out of the recent apps and reconnect the IP-hiding route until your IP address changes.",
    outside: true,
  },
  {
    name: 'Exit',
    text: 'Swap one Monero account at a time, into a new Ethereum wallet made with Create New Recovery Phrase. Tap the icon at the top right of Swap and open Swap providers. Untick ChangeNOW, since it could match both swaps. Tap Trocador, turn ChangeNOW off there too and pick Trocador above the Swap button. On the last screen, check the amount, the network fee and that Trocador did not pick ChangeNOW.',
  },
]
