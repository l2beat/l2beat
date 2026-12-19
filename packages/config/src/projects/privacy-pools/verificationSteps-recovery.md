# Recovering an Ambire note without a relayer

These checks cover an approved ETH deposit in Privacy Pools v1. Ambire 7.2.2 [selects the signature scheme and 0xbow’s list service](https://github.com/AmbireTech/ambire-common/blob/0cb1b753775b312c6e670ef5ffbf719725c17f85/src/controllers/privacyPools/protocolRegistry.ts#L94-L115). Its [history reader](https://github.com/AmbireTech/ambire-common/blob/0cb1b753775b312c6e670ef5ffbf719725c17f85/src/libs/privacyPools/dataService.ts#L45-L94) can fall back to Ethereum logs.

## Check the two trees on Ethereum

Pin every read to [block 26,659,296](https://etherscan.io/block/26659296) on 18 December 2026. Use a LeanIMT for each tree. Hash ordered pairs with Poseidon and carry an unpaired node unchanged to the next level.

1. Read the last [RootUpdated](https://etherscan.io/tx/0xa482ba4051096538ec263e7b30944b70d482b368918bbb968190613b3426cd1e#eventlog) from the [Entrypoint](https://etherscan.io/address/0x6818809EefCe719E480a7526D76bD3e561526b46#readProxyContract). Fetch the [file](https://gateway.pinata.cloud/ipfs/bafybeid7rpxeeabk4cda5j6l45cund3zo7keuvykl3onj6b4sntlguldai) by its IPFS identifier. Run `ipfs add --offline --only-hash --cid-version=1 -Q list.json` on the unchanged bytes. The identifier must match the event.
2. Parse the first JSON row as 7,477 decimal integers in file order. Rebuild the tree from that row alone. Compare the root with the event and `latestRoot()`. All three must equal `8248273557626230098075798183189644568777658557140986123204689334451301545702`.
3. Read [ETH pool](https://etherscan.io/address/0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB#code) logs from block 22,153,714. Merge `Deposited._commitment` and `Withdrawn._newCommitment` in block and log order. Each commitment already appears in `LeafInserted`, so use just one of these two representations.
4. Check each deposit against `Poseidon(value, label, precommitmentHash)`. The label is `keccak256(abi.encodePacked(SCOPE, nonce))` reduced modulo the circuit field, with deposit nonces starting at one.
5. Expect 6,640 deposits and 8,206 withdrawals. Compare the 14,846 leaves with `currentTreeSize()` and their root with `currentRoot()`. The root must equal `13998471591488368594645340958422037469872254300922782881001155875545168918524`.

The replay used Ambire’s signed snapshot through block 26,655,535 and Ethereum logs thereafter. The onchain root checks the commitment sequence. A full download from an Ethereum node alone remains untested. The list must remain available somewhere after publication. Its root alone cannot supply a membership proof.

## Check the withdrawal locally

Use disposable phrases on an isolated Anvil chain with empty storage. Copy the runtime bytecode at the pinned block to the same addresses with `anvil_setCode`.

- The pool above and its [withdrawal verifier](https://etherscan.io/address/0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d#code)
- The linked libraries at [0x8ffd…](https://etherscan.io/address/0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5#code) and [0xe393…](https://etherscan.io/address/0xe393dd7287Db9982e6f845824854Baf8b8e823AF#code)

1. For each of two phrases, use Kohaku’s [SignatureSecretManager](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/account/signature-keys.ts) with Ethereum chain ID 1, the Entrypoint address, account zero and deposit index zero. Derive the signing key at `m/28784'/1'/0'`.
2. Call the local pool’s `deposit` as the Entrypoint with each depositor, 0.1 ETH and the corresponding precommitment. Stub only the Entrypoint’s root response for withdrawals. Use the verified list root. The first two pool nonces reproduce labels present in that list because labels depend only on scope and nonce.
3. Before each withdrawal, create a new secret manager from the phrase. [Match the deposit by precommitment and follow spent nullifiers](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/state/thunks/discoverUserSecretsThunk.ts#L30-L65). Subtract each matching withdrawal and derive the next secrets by incrementing the withdrawal index.
4. Find `Poseidon(remainingValue, label, precommitment)` in the local state tree and the label in the published list. Use [proofFromTree](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/utils/proof.util.ts#L68-L92) for both paths, with depth 32.
5. Set the withdrawal tuple to the fresh caller and empty bytes. Reduce `keccak256(abi.encode(withdrawal, SCOPE))` modulo the circuit field for the context. Generate the [withdrawal proof](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/state/thunks/withdrawThunk.ts#L42-L122) with snarkjs and the [Ambire release](https://github.com/AmbireTech/extension/releases/tag/v7.2.2) files `privacy-pools-circuits/withdraw.{wasm,zkey}`.
6. Change the returned approval root by one. Expect `withdraw` to revert with `IncorrectASPRoot()`. Restore the root and submit the same proof from the bound caller.
7. Withdraw the first deposit in full. Withdraw 0.05 ETH twice from the second deposit, using a different caller each time. Check each balance increase plus gas against the requested amount. The pool should finish empty.

The local pool accepted all three proofs, including the spend of change. This exercises the released key derivation and proving files against synthetic deposits. It does not establish that a future list will remain available or that a sender can fund gas privately.
