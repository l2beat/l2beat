## Your own prover

On 25 December 2026 we built StarkWare's [transaction prover](https://github.com/starkware-libs/sequencer/tree/2601eb9e4b122e9263332a0bdc236e83cd2df91d/crates/starknet_transaction_prover) from the tag `PRIVACY-0.14.4-RC.2` and proved a mainnet transaction with it. The PC has an Intel Core i9-11900K with 16 threads and 24 GB of memory.

1. Run `docker build -f crates/starknet_transaction_prover/Dockerfile --build-arg TARGET_CPU=rocketlake -t prover .` in the repository. It took 11 minutes. Name your own processor type.
2. Start it with `docker run -p 127.0.0.1:3000:3000 -e RPC_URL=<Starknet RPC with storage proofs> -e SKIP_FEE_FIELD_VALIDATION=true prover`. The second setting is needed only to prove a public transaction again. The RPC must still serve storage proofs for block 20,039,259. Two of three public nodes refused them.
3. Remove `transaction_hash` from [transaction `0x5b0d…fa69`](https://voyager.online/tx/0x5b0dd8f06381ef37a725a1f040367699ecc3544d4f766773a3fcc1c9e5ffa69) of block 20,039,260. Send it to `starknet_proveTransaction` with block 20,039,259 as `block_id`.

| Memory | Time |
| --- | --- |
| no limit, 17 GB used | 22 and 16 seconds |
| limited to 14 GB | 43 seconds |

Bramble [stops waiting after 30 seconds](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/sdk/official-sdk-budget.ts#L46). It [repeats a request only when the prover is busy](https://github.com/starkware-libs/starknet-privacy/blob/b40bf109c8e5b97d9d6e8ec6db48b16b9d10a106/sdk/src/internal/proving-service.ts#L318-L326).

StarkWare builds its images for [AMD Zen 5 and ARM Neoverse V2 processors](https://github.com/starkware-libs/sequencer/blob/2601eb9e4b122e9263332a0bdc236e83cd2df91d/.github/workflows/starknet_transaction_prover_docker_publish.yml#L26-L32). The [image it recommends](https://github.com/starkware-libs/starknet-privacy/blob/efa0e6a2b873d87925ce21b5847c38147d07a734/README.md?plain=1#L46), `PRIVACY-0.14.4-RC.2`, stopped on this PC with an illegal instruction (`extrq`). The newer `PRIVACY-0.14.4-RC.3` stopped at its first proof with exit code 132, an illegal instruction too, on 31 December 2026.

We did not prove a private payment or connect Bramble to this prover.

## A busy prover

We ran Bramble 0.10.13 offline on 31 December 2026 with its released SDK and mock servers. The mock prover answered each request with HTTP 429, and the mock discovery service then listed another note. One confirmed payment gave three signatures over three different notes for the same recipient. We did not run this on Starknet.

1. A busy prover answers with [a rate limit error such as HTTP 429](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/sdk/official-sdk-errors.ts#L187-L213).
2. Bramble then [prepares the payment from the start](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/sdk/official-sdk-preparation.ts#L240-L262). It [reads the notes again and builds a new request](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/sdk/official-sdk-preparation.ts#L191-L201).
3. The account [signs the calls of each new request](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/policy/call-set-signer.ts#L83-L91).
4. Bramble [stops after three tries](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/packages/features/privacy/src/sdk/official-sdk-retry.ts#L7-L12).

StarkWare's own prover reports that it is busy with the code −32005. The app then [repeats the same request](https://github.com/starkware-libs/starknet-privacy/blob/b40bf109c8e5b97d9d6e8ec6db48b16b9d10a106/sdk/src/internal/proving-service.ts#L261-L270) without a new signature.

## Discovery service

The discovery service finds your notes. We built it from StarkWare's [source](https://github.com/starkware-libs/starknet-privacy/tree/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/deploy/discovery-service) with its Dockerfile on 25 December 2026 and ran it against Starknet mainnet.

1. Set `RPC_URL` and `WS_URL` to a node with RPC version 0.10. The service stopped with an encrypted `wss://` address and worked with `ws://`, as a node on the same computer offers.
2. `/health` returned the newest block after 15 seconds.
3. A made-up address returned an empty list. A registered address with a wrong viewing key was refused, since the service compares the key with the one onchain.

We did not hold a registered account and found no real note.

## Payments without the paymaster

In blocks 19,441,977 to 20,041,977, 926 transactions contain a withdrawal from the pool. In 175 of them, sent by 15 accounts, the account called the pool directly. [One example](https://voyager.online/tx/0x1737fc296d44a0d33ca1a4b384fa5e7bc3d387aaae15a3adfd521aa488cea3e). The other 751 went through AVNU's forwarder, which [accepts only its own relayers](https://github.com/avnu-labs/paymaster/blob/e0f6ea71469fd44bf2f1ab8cd0800a87e80428c6/contracts/src/forwarder.cairo#L184-L192).

Bramble [requires a paymaster for transfers and withdrawals](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/docs/STRK20_PRIVACY.md?plain=1#L85-L88). The direct route takes a client of your own. We did not run a whole payment this way.

## The discovery service behind the gateway

Bramble does not name the company that runs the discovery service behind its gateway. On 27 October 2026 we asked the gateway and StarkWare's public service for their status in the same second. Both returned the same block, the same hash and the same delay. We infer that the gateway passes requests on to StarkWare. Each request from Bramble to the gateway carries the same [random ID](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/docs/OPERATIONS.md?plain=1#L97-L110), unless you turn off Product analytics.

```
curl -s https://wallet.nodes.starknet.org/api/strk20/discovery/health
curl -s https://discovery-service.alpha-mainnet.sw-dev.io/health
```
