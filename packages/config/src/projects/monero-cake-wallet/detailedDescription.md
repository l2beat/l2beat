Cake Wallet lets you swap an Ethereum asset for XMR, Monero's coin, and later swap back to another Ethereum address. Monero hides the path between the two swaps.

Cake Labs builds the wallet. Companies such as ChangeNOW carry out each swap.

### Architecture

Monero uses ring signatures. Each spend names 16 coins (outputs), the real one and 15 decoys that the wallet picks. The rings stay public forever. They protect you against observers who see only the chain.

### Flow

1. **Quote**: Cake polls every enabled service and picks the best rate unless you choose one yourself.
2. **Deposit**: Your transfer to the service's deposit address is public.
3. **Into Monero**: The service sends XMR to the Monero payout address. The transaction hides sender, recipient and amount.
4. **Back to Ethereum**: You send XMR to the service's deposit address. Its hot wallet pays your Ethereum address.

### App

An Ethereum wallet in Cake has one address. If you swap back into that wallet, the payout lands on the address that deposited and links both swaps in public. Every swap into the same Monero account pays the same address. A service that handles two such swaps knows that both are yours.

### Network

By default Cake reads Ethereum through PublicNode and Monero through its own node. You can set your own node for both.

[Built-in Tor](https://docs.cakewallet.com/features/privacy-and-security/built-in-tor) is off by default. The WalletConnect relay and the [card images](https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/lib/cake_pay/src/widgets/card_item.dart#L40) of Cake's gift card shop skip Tor. An IP-hiding route that carries all of the app's traffic covers them.

### Swap services

ChangeNOW, XOSwap and Trocador [trade ETH for XMR and back](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/monero-cake-wallet/verificationSteps-app.md). [XOSwap](https://www.xoswap.com) and [Trocador](https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/lib/exchange/provider/trocador/trocador_exchange_provider.dart#L28-L51) pass orders to other exchanges, whose terms apply.

### ChangeNOW's terms

[ChangeNOW](https://changenow.io/terms-of-use/changenow-terms) bars people in the UK, India, Russia and countries under UN sanctions or crypto bans. It also bars residents and citizens of the UK and India, and residents of the others. People in the US, its residents and its citizens need an account with ChangeNOW first. Residents of the EU, the US, Canada, Japan, South Korea, Singapore, Hong Kong, the UAE and Australia must identify themselves first. That ties their name to the deposit and its Monero address.

The terms also forbid hiding your IP address, which the steps on this page do.

### Recovery

Save the recovery phrase of every wallet you create, also of the Ethereum wallet you swap back into.

With Create New Recovery Phrase, a new Monero wallet gets 16 words, which [Feather](https://github.com/feather-wallet/feather/blob/ec3ae00e/src/wizard/PageWalletRestoreSeed.cpp#L95-L110) accepts. Monero's own wallet needs the 25 words and the restore height that Cake shows on its [Legacy tab](https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/lib/view_model/wallet_keys_view_model.dart#L90-L103). Accounts that received XMR [come back](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/monero-cake-wallet/verificationSteps-recovery.md) without their names. The Ethereum words work in every wallet that uses the [standard path](https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/cw_evm/lib/evm_chain_wallet_service.dart#L112-L113).

### Fees

You pay through the rate. ChangeNOW, for example, [builds its fee into it](https://changenow.io/faq). Cake can add a markup to quotes from [Trocador](https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/lib/exchange/provider/trocador/trocador_exchange_provider.dart#L56). The public source does not show its size.
