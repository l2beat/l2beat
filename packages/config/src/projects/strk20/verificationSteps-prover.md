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
