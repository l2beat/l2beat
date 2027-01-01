# Monero accounts after a restore

On 1 January 2027 we restored a Monero wallet with several accounts from its 25 words. We used Monero 0.18.5.5 on a local chain without network access.

1. Start `monerod --regtest --offline --fixed-difficulty 1` and `monero-wallet-rpc` next to it. Create one wallet and mine 120 blocks to it.
2. Create a second wallet with four more accounts. Send 1 XMR each to accounts 1, 2 and 4. Create 56 more accounts and send 1 XMR to account 60.
3. Read the 25 words with `query_key` and `key_type` set to `mnemonic`. Restore them under a new name with `restore_deterministic_wallet` and refresh.
4. Accounts 1, 2 and 4 show their XMR. Their names are gone. Account 60 is missing, since a new wallet [looks 50 accounts ahead](https://github.com/monero-project/monero/blob/618450bc/src/wallet/wallet2.cpp#L128).
5. Create 56 accounts and call `rescan_blockchain`. Account 60 shows its XMR.

We did not type a phrase made by Cake into another wallet.
