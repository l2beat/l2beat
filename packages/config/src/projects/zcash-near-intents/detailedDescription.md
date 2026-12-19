Vizor lets you swap Ethereum assets for shielded ZEC and later swap back to a different Ethereum address. Zcash hides the link between the two swaps. Both Ethereum transfers and the swaps on NEAR are public.

Intents Technology runs the 1Click swap service. It holds the Ethereum funds, screens each swap and can freeze balances. Two NEAR multisigs can upgrade the contracts immediately. NEAR’s multiparty computation (MPC) network signs Zcash payouts. You can spend shielded ZEC without the operator, but you need it to return through this bridge.

### Flow

1. **Deposit.** Send ETH or an ERC-20 to the address in your 1Click quote. The operator moves it to its [treasury](https://etherscan.io/address/0x2CfF890f0378a11913B6129B2E97417a2c302680) and mints a wrapped token on NEAR. The [mint memo](https://nearblocks.io/address/eth.omft.near) identifies your Ethereum transaction.
2. **Swap to ZEC.** Market makers quote through the operator’s relay. The winning quote settles in the [Verifier](https://nearblocks.io/address/intents.near), where balances and swaps are public.
3. **Receive ZEC.** The [connector](https://nearblocks.io/address/zcash-connector.bridge.near) burns the wrapped ZEC. The burn message names your shielded address. The connector requires an all-zero outgoing viewing key, so anyone can read the payout address and amount.
4. **Hold or spend.** Shielded transfers hide the sender, recipient and amount. The amounts entering and leaving the pool are public.
5. **Return to Ethereum.** Pay ZEC to the connector’s transparent deposit address. A relayer proves the deposit to `zcash-client.bridge.near`. The wrapped ZEC is minted and swapped. The operator pays your Ethereum address from its treasury.

### App

The ratings cover Vizor 0.0.69 for Linux with Tor, Private queries and Enhance swap privacy enabled. All three settings default to off. Vizor’s server handles quotes, deposits and status checks. Vizor’s mobile builds have no published source pin.

### Swap addresses

Enhance swap privacy reserves a Zcash [payout address when buying ZEC and a refund address when selling it](https://github.com/chainapsis/vizor-wallet/blob/52dd6a584176e8b7ea5ff02796f1bdc21138d3fd/lib/src/features/swap/domain/swap_address_plan.dart#L38-L58). The setting works independently of Private queries. If a reservation [fails](https://github.com/chainapsis/vizor-wallet/blob/52dd6a584176e8b7ea5ff02796f1bdc21138d3fd/lib/src/features/swap/providers/swap_zec_staging_address_service.dart#L186-L215), Vizor stops the quote.

Vizor can [reuse a payout address](https://github.com/zakura-core/wallet-libraries/blob/d441c8490e5fa4c0fa101d93f6e73206ad2555ca/librustzcash/zcash_client_sqlite/src/wallet/one_time_ivk/swap.rs#L88-L107) after an unfunded quote expires. For refunds, the wallet [allocates the next index](https://github.com/zakura-core/wallet-libraries/blob/d441c8490e5fa4c0fa101d93f6e73206ad2555ca/librustzcash/zcash_client_sqlite/src/wallet/one_time_ivk/swap.rs#L54-L68) after checking its funding history. Only funds in Zcash’s [Ironwood pool](https://github.com/chainapsis/vizor-wallet/blob/52dd6a584176e8b7ea5ff02796f1bdc21138d3fd/rust/src/wallet/sync/send.rs#L1333-L1349) can fund a swap with a one-time refund address. The change carries the information needed to recover a refund.

### Network

Private queries use Valar Group’s experimental private information retrieval (PIR) service. It hides which transparent address or transaction the wallet looks up. Vizor gets blocks and broadcasts transactions through a lightwalletd server chosen from a public list. Each PIR request and 1Click call uses a separate Tor circuit.

With both Tor and Private queries enabled, Vizor [downloads blocks directly](https://github.com/chainapsis/vizor-wallet/blob/52dd6a584176e8b7ea5ff02796f1bdc21138d3fd/rust/src/wallet/sync_engine/mod.rs#L684-L696) when at least 256 MiB are pending, roughly seven months of blocks. The server then sees your IP address.

### Custody

The operator controls the Ethereum deposit and treasury accounts and mints the corresponding tokens on NEAR. The Verifier lets the NEAR Intents multisig and a single key freeze any account.

A quorum of MPC signers can move the connector’s ZEC. Relayers post Zcash headers, credit deposits and request withdrawals. Becoming a relayer takes 1,000 NEAR and a seven-day wait. The Rainbow Bridge multisig can reject applicants. See [upgrades and governance](#upgrades-and-governance).

### Compliance

Intents Technology Ltd. (British Virgin Islands) screens every quote against the NEAR Intents AML portal, Binance AML, AMLBot, PureFi and TRM Labs. Its [terms](https://docs.near-intents.org/security-compliance/terms-of-service) let it delay, block or freeze bridged funds and collect IP and wallet addresses. Market makers pass KYB, end users swap without an account.

### Fees

The Verifier charges 1 pip (0.0001%) per swap. Vizor's server adds a 0.67% app fee to each quote, which Vizor [shares with the 1Click API](https://docs.near-intents.org/resources/fees). Each leg also pays a bridge withdrawal fee, 0.000035 ETH on Ethereum and 0.00047 ZEC on Zcash on 2026-10-08.
