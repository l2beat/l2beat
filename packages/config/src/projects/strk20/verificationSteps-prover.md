## Your own prover

On 25 December 2026 we built StarkWare's [transaction prover](https://github.com/starkware-libs/sequencer/tree/2601eb9e4b122e9263332a0bdc236e83cd2df91d/crates/starknet_transaction_prover) from the tag `PRIVACY-0.14.4-RC.2` and proved a mainnet transaction with it. The PC has an Intel Core i9-11900K with 16 threads and 24 GB of memory.

1. Run `docker build -f crates/starknet_transaction_prover/Dockerfile --build-arg TARGET_CPU=rocketlake -t prover .` in the repository. It took 11 minutes. Name your own processor type.
2. Start it with `docker run -p 127.0.0.1:3000:3000 -e RPC_URL=<Starknet RPC with storage proofs> -e SKIP_FEE_FIELD_VALIDATION=true prover`. The second setting is needed only to prove a public transaction again.
3. Send [transaction `0x5b0d…fa69`](https://voyager.online/tx/0x5b0dd8f06381ef37a725a1f040367699ecc3544d4f766773a3fcc1c9e5ffa69) of block 20,039,260 to `starknet_proveTransaction` with block 20,039,259 as `block_id`.

| Memory | Time |
| --- | --- |
| no limit, 17 GB used | 22 and 16 seconds |
| limited to 14 GB | 43 seconds |

Bramble [gives up after 30 seconds](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/sdk/official-sdk-budget.ts#L46).

The [published image](https://github.com/starkware-libs/starknet-privacy/blob/main/README.md) of the same tag stopped on this PC with an illegal instruction (`extrq`), which only AMD processors know.

We did not prove a private payment or connect Bramble to this prover.

## A busy prover

We read this in the source of Bramble 0.10.13 on 25 December 2026. We did not trigger a second try.

1. A busy prover answers with [a rate limit error such as HTTP 429](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/sdk/official-sdk-errors.ts#L187-L213).
2. Bramble then [prepares the payment from the start](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/sdk/official-sdk-preparation.ts#L240-L262). It [reads the notes again and builds a new request](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/sdk/official-sdk-preparation.ts#L191-L201).
3. The account [signs the calls of each new request](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/policy/call-set-signer.ts#L83-L91).
4. Bramble [stops after three tries](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/sdk/official-sdk-retry.ts#L7-L12).

## Discovery service

The discovery service finds your notes. We built it from StarkWare's [source](https://github.com/starkware-libs/starknet-privacy/tree/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/deploy/discovery-service) with its Dockerfile on 25 December 2026 and ran it against Starknet mainnet.

1. Set `RPC_URL` and `WS_URL` to a node with RPC version 0.10. The service stopped with an encrypted `wss://` address and worked with `ws://`, as a node on the same computer offers.
2. `/health` returned the newest block after 15 seconds.
3. A made-up address returned an empty list. A registered address with a wrong viewing key was refused, since the service compares the key with the one onchain.

We did not hold a registered account and found no real note.

## Payments without the paymaster

In blocks 19,441,977 to 20,041,977, 80 accounts sent 277 transactions with a withdrawal from the pool themselves. [One example](https://voyager.online/tx/0x1737fc296d44a0d33ca1a4b384fa5e7bc3d387aaae15a3adfd521aa488cea3e). Bramble refuses to send without a paymaster, which leaves this route to a client of your own. We did not run a whole payment this way.
