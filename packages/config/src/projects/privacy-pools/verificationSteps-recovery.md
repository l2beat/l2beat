# Recovery without a relayer

These checks cover an approved ETH deposit in Privacy Pools v1. Ambire 7.3.2 [selects the signature scheme and 0xbow’s list service](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/controllers/privacyPools/protocolRegistry.ts#L94-L115). Its [history reader](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/libs/privacyPools/dataService.ts#L45-L85) can fall back to Ethereum logs.

## Both trees on Ethereum

On 20 December 2026 we rebuilt the pool tree from Ethereum logs alone. We obtained the approved list separately from IPFS. Ethereum authenticates the list but does not supply its contents.

Pin every read to [block 26,670,654](https://etherscan.io/block/26670654). On 1 January 2027 `https://public-eth.nownodes.io` served the logs in ranges of 200,000 blocks and `https://rpc.mevblocker.io` the old contract state. Use a LeanIMT for each tree, for example `@zk-kit/lean-imt` with `poseidon2` from `poseidon-lite`. Hash ordered pairs with Poseidon and carry an unpaired node unchanged to the next level.

1. Read the last [RootUpdated](https://etherscan.io/tx/0xe092e06c8f993d97fb2851b99c2834b1c009353b21218368999b691f56bbcf34#eventlog) from the [Entrypoint](https://etherscan.io/address/0x6818809EefCe719E480a7526D76bD3e561526b46#readProxyContract). Fetch the [file](https://gateway.pinata.cloud/ipfs/bafybeihszz5mqgibuw26hrnim3i773xo37eicsmp564b7aifx2h6zgn6ni) by its IPFS identifier. Run `ipfs init` once, then `ipfs add --offline --only-hash --cid-version=1 -Q list.json` on the unchanged bytes. The identifier must match the event.
2. Parse the first JSON row as 7,482 decimal integers in file order. Rebuild the tree from that row alone. Compare the root with the event and `latestRoot()`. All three must equal `16546127668950497703635144735874076016457134863094226607516047393204581020131`.
3. Read [ETH pool](https://etherscan.io/address/0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB#code) logs from block 22,153,714. Merge `Deposited._commitment` and `Withdrawn._newCommitment` in block and log order. Check that the sequence matches `LeafInserted._leaf` with indices starting at one. Count each leaf once.
4. Check each deposit against `Poseidon(value, label, precommitmentHash)`. The label is `keccak256(abi.encodePacked(SCOPE, nonce))` reduced modulo the circuit field, with deposit nonces starting at one.
5. Expect 6,642 deposits and 8,207 withdrawals. Compare the 14,849 leaves with `currentTreeSize()` and their root with `currentRoot()`. The root must equal `4284605865868720625325377742867292917575215487422099384940159389951845496169`.

## Check the withdrawal locally

For this separate test use the 18 December list `bafybeid7rpxeeabk4cda5j6l45cund3zo7keuvykl3onj6b4sntlguldai` with its [root and contracts at block 26,659,296](https://github.com/l2beat/l2beat/blob/0c86b613eff449d96bf43b8b29de0aa4d74ca298/packages/config/src/projects/privacy-pools/verificationSteps-recovery.md#both-trees-on-ethereum). Use disposable phrases on an isolated Anvil chain with empty storage. Copy the runtime bytecode at block 26,659,296 to the same addresses with `anvil_setCode`. The list root there is `8248273557626230098075798183189644568777658557140986123204689334451301545702`.

- The pool above and its [withdrawal verifier](https://etherscan.io/address/0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d#code)
- The linked libraries at [0x8ffd…](https://etherscan.io/address/0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5#code) and [0xe393…](https://etherscan.io/address/0xe393dd7287Db9982e6f845824854Baf8b8e823AF#code)

1. For each of two phrases, use Kohaku’s [SignatureSecretManager](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/account/signature-keys.ts) with Ethereum chain ID 1, the Entrypoint address, account zero and deposit index zero. Derive the signing key at `m/28784'/1'/0'`.
2. Call the local pool’s `deposit` as the Entrypoint (`anvil_impersonateAccount`) with each depositor, 0.1 ETH and the corresponding precommitment. For the withdrawals set the Entrypoint's code to `0x7f<root>5f5260205ff3`, which answers every call with that root. Write the root as 64 hex digits. Use the verified list root. The first two pool nonces reproduce labels present in that list because labels depend only on scope and nonce.
3. Before each withdrawal, create a new secret manager from the phrase. [Match the deposit by precommitment and follow spent nullifiers](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/state/thunks/discoverUserSecretsThunk.ts#L30-L65). Subtract each matching withdrawal and derive the next secrets by incrementing the withdrawal index.
4. Find `Poseidon(remainingValue, label, precommitment)` in the local state tree and the label in the published list. Use [proofFromTree](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/utils/proof.util.ts#L68-L92) for both paths, with depth 32.
5. Set the withdrawal tuple to the fresh caller and empty bytes. Reduce `keccak256(abi.encode(withdrawal, SCOPE))` modulo the circuit field for the context. Generate the [withdrawal proof](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/state/thunks/withdrawThunk.ts#L42-L122) with snarkjs and the [Ambire release](https://github.com/AmbireTech/extension/releases/tag/v7.3.2) files `privacy-pools-circuits/withdraw.{wasm,zkey}` in `ambire-extension-v7.3.2-webkit.zip`.
6. Change the returned approval root by one. Expect `withdraw` to revert with `IncorrectASPRoot()`. Restore the root and submit the same proof from the bound caller.
7. Withdraw the first deposit in full. Withdraw 0.05 ETH twice from the second deposit, using a different caller each time. Check each balance increase plus gas against the requested amount. The pool should finish empty.

The local pool accepted all three proofs, including the spend of change. This exercises the released key derivation and proving files against synthetic deposits. It does not establish that a future list will remain available or that a sender can fund gas privately.

## Hosts of the approved list

On 31 December 2026 we asked the public IPFS router who serves the three latest lists of the Entrypoint. A check of two other lists on 24 December gave the same answer.

1. Read the last `RootUpdated` events up to block 26,751,900. The three latest name `bafybeiexn5xkn2jqnp5bqmuy7e3hdglsnmixsdbcc4dfwcpwndmdtbeyja`, `bafybeihm2dvtfc337gagg7snbquz4peg5zixsebpopmtydyomltjvufeie` and `bafybeibs2ii6kcf763ab3x2alxvqru5c4nix3fv2chmikg2hsjqt2y7qw4`.
2. Open `https://delegated-ipfs.dev/routing/v1/providers/<CID>` for each identifier. Each answer named two nodes of Pinata and no one else.

A withdrawal must prove against the latest root. The root does not reveal which deposits the list holds. An older copy stops working with the next update.
