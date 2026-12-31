# Swap services in Cake Wallet

Tested on 31 December 2026 in an Android 14 emulator with the pre-release [6.7.2](https://github.com/cake-tech/cake_wallet/releases/tag/v6.7.2). The wallets held no funds. We created no order. The code that asks ChangeNOW, XOSwap, Trocador, SwapTrade and WhyNot for a quote is [identical](https://github.com/cake-tech/cake_wallet/compare/v6.7.0...v6.7.2) in 6.7.0.

## Services that trade ETH and XMR

1. Open Swap in the Ethereum wallet and enter 0.1 ETH to XMR. Open Swap in the Monero wallet and enter 0.4 XMR to ETH.
2. The app asks every service that is on by default for a quote. `adb logcat -s flutter` prints the reason when a service gives none. A tap on the service above the Swap button lets you pick one.

| Service | ETH to XMR | XMR to ETH |
| --- | --- | --- |
| ChangeNOW | quote | quote |
| XOSwap | quote | quote |
| Trocador | quote | quote |
| SwapTrade | below its minimum of about 31 ETH | no price |
| WhyNot | XMR not available | XMR not available |
| Near Intents, Chainflip, Jupiter | pair not supported | pair not supported |
| Flashnet | route unavailable | route unavailable |

The app forgets the picked service when you close Swap. The next swap starts with the best rate again.

To switch an exchange off in Trocador, tap the icon at the top right of Swap. Open Swap providers and tap Trocador.
