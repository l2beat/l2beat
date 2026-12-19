Cake Wallet lets you swap an Ethereum asset for XMR and later swap back to another Ethereum address. Monero hides the path between the swaps. Both Ethereum transfers are public.

Cake Labs distributes the wallet and chooses which services it offers. Each service holds your deposit until it pays out or refunds you. It can require identity checks before releasing funds. Anyone with records of both swaps can try to link them.

### Architecture

Monero hides which output a transaction spends with ring signatures. Each input names 16 outputs, the real one and 15 decoys the wallet picks, and proves that one of them is spent. The rings stay public forever. This protects against observers who see only the chain.

### Flow

1. **Quote.** Choose an Ethereum asset and XMR. Cake polls every enabled exchange and picks the best rate unless you choose one yourself.
2. **Deposit.** The service receives the amount, Monero payout address, Ethereum refund address and Cake’s API key. Some quotes include a markup. Your transfer to the service’s deposit address is public.
3. **Into Monero.** The service sends XMR to the payout address. The transaction hides sender, recipient and amount.
4. **Inside Monero.** You can transfer XMR between your own addresses. Outputs unlock after ten blocks.
5. **Back to Ethereum.** The service receives your Ethereum payout address and a Monero refund subaddress unused in previous swaps. You send XMR to its deposit address. Its hot wallet pays your Ethereum address.

### App

Cake sends Ethereum deposits to Blink Labs’ private mempool by default. If Blink fails, Cake submits through the RPC.

An EVM wallet in Cake has one address. It is sent as refund address on entry, and an exit to the same wallet pays the very address that deposited. On entry, picking an in-app Monero wallet pays to its primary address every time, so a service can tie a user's entries together.

### Network

[Built-in Tor](https://docs.cakewallet.com/features/privacy-and-security/built-in-tor) is off by default. Without it, the swap services, Blink, Etherscan, the nodes, Cake's price API and Moralis see the user's IP. A custom node replaces the defaults, PublicNode for Ethereum and Cake's own for Monero, but Moralis, Etherscan and the price API stay. With Tor on, every call shares one circuit for up to ten minutes, so each leg needs its own app session. Two requests skip it: the WalletConnect relay and Cake Pay's card images. An IP-hiding route that carries all of the app's traffic covers them too.

### Swap services

The entry service knows the output it created. The exit service receives the Monero transaction and sees its rings. With both records, a service can look for its payout in the exit transaction’s rings. If all of the XMR is paid back, the received amount also matches the payout minus the public fee. Each intermediate self-transfer widens the search by about 30 times. The swap screen lets the user pick a different exchange for each leg. Cake Labs holds no user funds, and the app talks to each service directly.

### Compliance

Services can freeze a deposit automatically and hold it for identity and compliance checks, as [ChangeNOW documents](https://changenow.io/faq/kyc-aml).

### Fees

Cake ships its API keys, and for some providers a markup, as build secrets, so its share of the fee is set outside the source.
