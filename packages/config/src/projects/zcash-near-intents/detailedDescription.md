Vizor, a Zcash wallet, lets you swap Ethereum assets for a private (shielded) balance in ZEC, the coin of Zcash. You can later swap back to a different Ethereum address. Zcash hides the path between the two swaps.

Intents Technology runs 1Click, the swap service of NEAR Intents. It holds the Ethereum funds, screens each swap and can freeze balances. Swaps settle on NEAR's private shard, a separate blockchain that a small set of validators runs. NEAR's multiparty computation (MPC) network signs the Zcash payouts.

### Flow

1. **Deposit**: Send ETH or an ERC-20 to the address in your 1Click quote. Intents Technology moves it to its [treasury](https://etherscan.io/address/0x2CfF890f0378a11913B6129B2E97417a2c302680) and mints a wrapped token on NEAR. The [mint memo](https://nearblocks.io/address/eth.omft.near) identifies your Ethereum transaction.
2. **Swap to ZEC**: Market makers quote through Intents Technology's relay. Inside the [swap contract](https://nearblocks.io/address/intents.near) your tokens move to the [private shard's treasury](https://nearblocks.io/address/51e8f94d77b5e90dc9852ca6113771e11e8382ce69473a75e313e41665de7cbe). The winning quote [settles on the shard](https://docs.near-intents.org/changelog/entries/2026-10-27-1click-confidential), which the public cannot read. The default route still lists the swap in a [public explorer](https://explorer.near-intents.org/).
3. **Receive ZEC**: The [connector](https://nearblocks.io/address/zcash-connector.bridge.near), a bridge contract on NEAR, burns the wrapped ZEC. The burn message names your shielded address. Anyone can read the address and amount of this payout, because the connector encrypts them to [a key everyone knows](https://github.com/Near-One/btc-bridge/blob/de9e030b33864fc4fafd0d645ba553e366a4bb1f/contracts/satoshi-bridge/src/zcash_utils/orchard_policy.rs#L11-L65).
4. **Hold or spend**: Shielded transfers hide the sender, recipient and amount. The amounts entering and leaving the pool are public.
5. **Return to Ethereum**: Pay ZEC to the connector's transparent (public) deposit address. A relayer proves the deposit to `zcash-client.bridge.near`, a contract that checks Zcash blocks. The connector mints wrapped ZEC, which is swapped as in step 2. Intents Technology pays your Ethereum address from its treasury.

### App

Tor, Private queries and Enhance swap privacy are off by default. Vizor's server handles quotes, deposits and status checks. The mobile apps are not reviewed.

### Confidential swaps

The swap settings offer a route called Confidential. It is [off by default](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/lib/src/features/swap/models/swap_state.dart#L51-L58) and [resets](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/lib/app.dart#L702-L708) when you leave the swap screens. Vizor says it [keeps deposits and payouts from being linked](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/release_notes/v0.0.65.md) through NEAR Intents.

NEAR Intents [warns](https://docs.near-intents.org/integration/distribution-channels/1click-api/quickstart/confidential-swaps) that deposit and payout stay public on their own chains. Observers can often pair them by time and amount. Intents Technology [still sees the swap](https://docs.near-intents.org/security-compliance/terms-of-service) and can disclose it. The ratings assume the default route. We have tried neither with funds.

### Swap addresses

With Enhance swap privacy, each swap uses a one-time Zcash address with its own viewing key. Vizor reserves [a payout address when you buy ZEC and a refund address when you sell it](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/lib/src/features/swap/domain/swap_address_plan.dart#L38-L58). A swap back spends only funds in Zcash's newest shielded pool, [Ironwood](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/rust/src/wallet/sync/send.rs#L1280-L1296).

The library that creates these addresses warns that its method [still needs a cryptographic review](https://github.com/zakura-core/wallet-libraries/blob/a0f1e6781da9660137ef4c70d59f963cb15faaa3/zakura/one-time-ivk/README.md?plain=1#L1-L8) before live use.

### Refunds

Vizor gives each swap [two hours](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/lib/src/features/swap/integrations/near_intents/near_intents_one_click_swap_adapter.dart#L22) from the quote. If it is not done by then, [the refund starts](https://docs.near-intents.org/api-reference/oneclick/request-a-swap-quote). ZEC returns to the reserved address, other assets to the refund address you entered. If ZEC is missing, open Learn more under Enhance swap privacy in the settings and run Check swap history. If the money is still missing, write to support@vizor.cash.

### Recovery

Save the secret passphrase of 24 words and the [Birthday block height](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/lib/src/features/settings/screens/settings_seed_phrase_screen.dart#L1247) shown with it. Other Zcash wallets, such as [Zkool](https://github.com/hhanh00/zkool2/blob/7cb233f6/README.md?plain=1#L13), restore your normal address from them.

Swap payouts go to one-time addresses. Those wallets find such ZEC only after you send it to your own address under Receive in Vizor. We have not checked whether that transfer helps Vizor's servers link your swaps. Vizor finds the payouts only through a [private query server](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/docs/near-swap-receiving.md?plain=1#L50) of Valar Group or Zcash Labs. If both stop, someone has to run the [public code](https://github.com/valargroup/wallet-pir) and you enter that server under PIR endpoint as Custom endpoint. After a restore, turn on Enhance swap privacy or run Check swap history, or such payouts [can stay missing](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/docs/near-swap-receiving.md?plain=1#L28).

### Network

A block server (lightwalletd) sends Vizor the blocks and broadcasts your payments. Private queries go to a second server, run by [Valar Group or Zcash Labs](https://github.com/valargroup/wallet-pir-config/blob/0d7f1ff2cea1a5c2760f6c59ea55b1b42ac000de/prod/dynamic-wallet-pir-config.json). Its experimental private information retrieval (PIR) hides the transparent address or transaction you look up. By default Vizor picks both servers by speed. Zcash Labs can then hold both roles. A custom endpoint [fixes the block server](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/lib/src/core/config/rpc_endpoint_config.dart#L353-L362).

### Tor

Each private query and each call to Vizor's swap server takes its own route through Tor. With both Tor and Private queries enabled, Vizor [skips Tor for blocks](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/rust/src/wallet/sync_engine/mod.rs#L688-L700) when at least 256 MiB are pending, roughly seven months of blocks. The block server then sees your IP address.

### Relayers

Relayers post Zcash headers, credit deposits and request withdrawals. New relayers stake 1,000 NEAR and wait seven days, during which the Rainbow Bridge multisig can reject them. See [upgrades and governance](#upgrades-and-governance).

### Fees

Vizor's server adds a 0.67% app fee to each quote. By default Intents Technology [keeps half of such a fee](https://docs.near-intents.org/resources/fees). If a swap fills at a better price than quoted, NEAR Intents keeps half of the gain. Each swap also pays a bridge withdrawal fee, 0.000035 ETH on Ethereum or 0.00032 ZEC on Zcash. We read the app fee and the bridge fees from quotes on 2026-12-31.
