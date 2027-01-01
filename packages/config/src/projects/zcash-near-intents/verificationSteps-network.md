# What each server alone can match

Counted on 1 January 2027 for Vizor 0.0.75, with the steps on the project page followed and for completed swaps. Release 0.0.76 [changes only](https://github.com/chainapsis/vizor-wallet/compare/release/v0.0.75...release/v0.0.76) how hardware wallets merge their notes.

## What each server receives

| Server | Swap in | Swap back | What ties the two |
| --- | --- | --- | --- |
| Swap service, through Vizor's server | Both addresses, amount, deposit address | The same | Nothing but amount and time. Each call uses its own Tor circuit and each swap its own Zcash address |
| Private query server | [A second query as soon as your payout is found](https://github.com/zakura-core/wallet-libraries/blob/a0f1e6781da9660137ef4c70d59f963cb15faaa3/docs/receiver-pir.md) | [A lookup of the refund address after you pay](https://github.com/chainapsis/vizor-wallet/blob/0f881918f5c7eb2aa99c77a77effe52fe7e0b906/docs/near-swap-receiving.md#detection) | [The first block your wallet still needs](https://github.com/chainapsis/vizor-wallet/blob/0f881918f5c7eb2aa99c77a77effe52fe7e0b906/rust/src/wallet/sync_engine/swap_private.rs#L1325-L1329) |
| Block server | That your wallet is open | [The payment itself](https://github.com/chainapsis/vizor-wallet/blob/0f881918f5c7eb2aa99c77a77effe52fe7e0b906/rust/src/wallet/sync/send.rs#L7238-L7247) | [The first block your wallet still needs](https://github.com/chainapsis/vizor-wallet/blob/0f881918f5c7eb2aa99c77a77effe52fe7e0b906/rust/src/wallet/sync_engine/lwd.rs#L1296-L1317) |

Zcash made 3,464 blocks in the last day (`blocks_24h` in [Blockchair's API](https://api.blockchair.com/zcash/stats)). Desktop copies of Vizor fetched the three update files of version 0.0.74 about 570 times a day. The files are `appcast.xml`, `releases.win-x64-mainnet.json` and `linux-update.json`. We divided their `download_count` in [GitHub's API](https://api.github.com/repos/chainapsis/vizor-wallet/releases/tags/release/v0.0.74) by the days until release 0.0.75. Few wallets therefore stop at the same block.

## Settings that change what they receive

By default Vizor picks the block server and the private query server by speed. Zcash Labs can then hold both roles. A custom endpoint [fixes the block server](https://github.com/chainapsis/vizor-wallet/blob/0f881918f5c7eb2aa99c77a77effe52fe7e0b906/lib/src/core/config/rpc_endpoint_config.dart#L353-L362).

Each private query and each call to Vizor's swap server takes its own route through Tor. With both Tor and Private queries enabled, Vizor [skips Tor for blocks](https://github.com/chainapsis/vizor-wallet/blob/0f881918f5c7eb2aa99c77a77effe52fe7e0b906/rust/src/wallet/sync_engine/mod.rs#L688-L700) when at least 256 MiB are pending, roughly seven months of blocks. The block server then sees your IP address.

## Count the swaps

1. Take Vizor's completed swaps [from the public explorer](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zcash-near-intents/verificationSteps-anonymity.md#vizors-swaps-in-the-public-explorer) since 29 July 2026.
2. Swap service: for each December swap back to Ethereum of at least 0.2 ZEC, count the senders who had received at least 0.2 ZEC more than a day earlier.
3. Private query server: take a real swap in and draw later sessions at random within ten days. Count the swaps back that started while the wallet was open.
4. Block server: count the swaps in that started while the same wallet was open. The session of the swap itself lasts 30 minutes.

Steps 3 and 4 count swaps of every size and chain. The swap in that starts each draw has at least 0.2 ZEC. Write 0x addresses in lower case before you count senders. December ends on the 30th.

| Server alone | Candidates | Median | Lowest | Highest |
| --- | --- | ---: | ---: | ---: |
| Swap service | senders | 527 | 447 | 576 |
| Private query server, lookup within 5 minutes of the payment | swaps back | 1 | 1 | 5 |
| Private query server, 5 sessions of 20 minutes | swaps back | 3 | 0 | 13 |
| Private query server, 20 sessions of an hour | swaps back | 33 | 9 | 73 |
| Block server, 5 sessions of 20 minutes | swaps in | 3 | 1 | 13 |
| Block server, 20 sessions of an hour | swaps in | 16 | 3 | 40 |

The session rows use swaps into ZEC from 11 November to 20 December 2026, with three draws each. The two session rows of the private query server leave out your own swap back. Its 5-minute row counts it, so 1 means yours alone. The rows of the block server include your swap in. Swaps back go to fresh addresses, and ten of them count as one user.

## Limits

The requests come from the source and from a trace of version 0.0.73. A second person repeated the counts on 1 January 2027 and ran 0.0.75 with an empty wallet: with Tor on, only Tor relays appeared. No funded swap was traced. The explorer shows no ZEC that reached Vizor another way, which adds candidates for the swap service. A swap back of a large or unusual amount leaves fewer.
