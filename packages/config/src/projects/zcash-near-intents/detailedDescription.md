Vizor lets you swap Ethereum assets for shielded ZEC and later swap back to a different Ethereum address. Zcash hides the path between the two swaps. Both Ethereum transfers and both swaps on NEAR are public.

Intents Technology runs the 1Click swap service. It holds the Ethereum funds, screens each swap and can freeze balances. NEAR’s multiparty computation (MPC) network signs the Zcash payouts. You can spend shielded ZEC without either. Returning to Ethereum from Vizor needs Intents Technology and the contracts on NEAR.

### Flow

1. **Deposit**: Send ETH or an ERC-20 to the address in your 1Click quote. Intents Technology moves it to its [treasury](https://etherscan.io/address/0x2CfF890f0378a11913B6129B2E97417a2c302680) and mints a wrapped token on NEAR. The [mint memo](https://nearblocks.io/address/eth.omft.near) identifies your Ethereum transaction.
2. **Swap to ZEC**: Market makers quote through Intents Technology’s relay. The winning quote settles in the [Verifier](https://nearblocks.io/address/intents.near), where balances and swaps are public.
3. **Receive ZEC**: The [connector](https://nearblocks.io/address/zcash-connector.bridge.near) burns the wrapped ZEC. The burn message names your shielded address. Anyone can read the address and amount of this payout, because the connector encrypts them to an all-zero key.
4. **Hold or spend**: Shielded transfers hide the sender, recipient and amount. The amounts entering and leaving the pool are public.
5. **Return to Ethereum**: Pay ZEC to the connector’s transparent deposit address. A relayer proves the deposit to `zcash-client.bridge.near`. The wrapped ZEC is minted and swapped. Intents Technology pays your Ethereum address from its treasury.

### App

The ratings cover Vizor 0.0.73 for Linux with Tor, Private queries and Enhance swap privacy enabled. All three settings default to off. Vizor’s server handles quotes, deposits and status checks. Vizor does not publish which source its mobile builds come from.

### Swap addresses

With Enhance swap privacy, each swap uses a one-time Zcash address with its own viewing key. Vizor reserves [a payout address when you buy ZEC and a refund address when you sell it](https://github.com/chainapsis/vizor-wallet/blob/47c382a86b2cddc2c477e7f412b41a81984ff298/lib/src/features/swap/domain/swap_address_plan.dart#L38-L58). If it [cannot reserve one](https://github.com/chainapsis/vizor-wallet/blob/47c382a86b2cddc2c477e7f412b41a81984ff298/lib/src/features/swap/providers/swap_zec_staging_address_service.dart#L186-L215), it stops the quote. A swap back spends only funds in Zcash’s newest shielded pool, [Ironwood](https://github.com/chainapsis/vizor-wallet/blob/47c382a86b2cddc2c477e7f412b41a81984ff298/rust/src/wallet/sync/send.rs#L1377-L1393).

If a swap is not done two hours after the quote, [the refund starts](https://docs.near-intents.org/api-reference/oneclick/request-a-swap-quote). ZEC returns to the reserved address, other assets to the refund address you entered. If ZEC is missing, run Check swap history under Enhance swap privacy in the settings. Otherwise write to support@vizor.cash.

The authors of the address library say that its derivation [still needs a cryptographic review](https://github.com/zakura-core/wallet-libraries/blob/a0f1e6781da9660137ef4c70d59f963cb15faaa3/zakura/one-time-ivk/README.md?plain=1#L1-L8) before live use.

### Network

Private queries use Valar Group’s experimental private information retrieval (PIR) service. It hides which transparent address or transaction the wallet looks up. Each check for new swap payments names the last block your wallet read. Vizor gets blocks and broadcasts transactions through a lightwalletd server chosen from a public list. Each PIR request and each call to Vizor's swap server uses a separate Tor circuit.

With both Tor and Private queries enabled, Vizor [skips Tor for blocks](https://github.com/chainapsis/vizor-wallet/blob/47c382a86b2cddc2c477e7f412b41a81984ff298/rust/src/wallet/sync_engine/mod.rs#L686-L698) when at least 256 MiB are pending, roughly seven months of blocks. The server then sees your IP address.

### Custody

Intents Technology controls the Ethereum deposit and treasury accounts and mints the corresponding tokens on NEAR.

A quorum of MPC signers can move the connector’s ZEC. Relayers post Zcash headers, credit deposits and request withdrawals. New relayers stake 1,000 NEAR and wait seven days, during which the Rainbow Bridge multisig can reject them. See [upgrades and governance](#upgrades-and-governance).

### Fees

The Verifier charges 1 pip (0.0001%) per swap. Vizor's server adds a 0.67% app fee to each quote. Vizor [splits it with Intents Technology](https://docs.near-intents.org/resources/fees). Each leg also pays a bridge withdrawal fee, 0.000035 ETH on Ethereum (2026-10-08) and 0.00032 ZEC on Zcash (2026-12-25).
