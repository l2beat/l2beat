# Swap services in Cake Wallet

Tested on 31 December 2026 in an Android 14 emulator with the pre-release [6.7.2](https://github.com/cake-tech/cake_wallet/releases/tag/v6.7.2). The wallets held no funds. We created no order. The code that asks ChangeNOW, XOSwap, Trocador, SwapTrade and WhyNot for a quote is [identical](https://github.com/cake-tech/cake_wallet/compare/v6.7.0...v6.7.2) in 6.7.0. `git diff v6.7.0 v6.7.2 -- lib/exchange/provider` lists only Flashnet. The emulator needs the `x86_64` APK.

## Services that trade ETH and XMR

1. Open Swap in the Ethereum wallet and enter 0.1 ETH to XMR. Open Swap in the Monero wallet and enter 0.4 XMR, with ETH chosen under Receive.
2. The app asks every service that is on by default for a quote. `adb logcat -s flutter` prints the reason when a service gives none. A tap on the service above the Swap button lets you pick one.

| Service | ETH to XMR | XMR to ETH |
| --- | --- | --- |
| ChangeNOW | quote | quote |
| XOSwap | quote | quote |
| Trocador | quote | quote |
| SwapTrade | below its minimum of about 31 ETH, no price at 32 ETH | no price |
| WhyNot | XMR not available | XMR not available |
| Near Intents, Chainflip, Jupiter | pair not supported | pair not supported |
| Flashnet | route unavailable | route unavailable |

The app forgets the picked service when you close Swap. The next swap starts with the best rate again.

To switch an exchange off in Trocador, tap the icon at the top right of Swap. Open Swap providers and tap Trocador.

Trocador lets you [switch single exchanges off](https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/lib/exchange/provider/trocador/trocador_exchange_provider.dart#L239-L242) and [names the chosen one](https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/lib/new-ui/widgets/swap_page/swap_confirm_sheet.dart#L213-L222) on the last screen.

## Who sees your IP address in 6.7.0

Cake sends Ethereum deposits to Blink Labs' private mempool by default. If Blink fails, Cake submits through the RPC.

[Built-in Tor](https://docs.cakewallet.com/features/privacy-and-security/built-in-tor) is off by default. Without it, the swap services, Blink, Etherscan, the nodes, Cake's price API and the data provider [Moralis](https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/lib/reactions/on_current_wallet_change.dart#L94-L113) see your IP address. With Tor on, requests can [share a circuit](https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/cw_core/lib/utils/tor/torch.dart#L65-L70) for up to ten minutes.

## Atomic Wallet

On 27 October 2026 we ran version [1.45.3](https://releases.atomicwallet.io/atomicwallet-1.45.3.apk) for Android in an emulator. Its APK had the SHA-256 `fadee1cf86dbd2244a9cd55d2feca742f39c03524b040da35cf941434ab01597`, the same as in Atomic's `sha256sum.txt` on that day. On 1 January 2027 [Atomic's link list](https://releases.atomicwallet.io/download/latest-android.txt) still named this version. Its settings, security and Monero screens offer no Tor, proxy or node setting. The app bundle holds no code for Tor or SOCKS proxies.

We created a wallet, asked for a quote from ETH to XMR and opened the Monero wallet. Every connection went out directly, most of them to servers under atomicwallet.io.
