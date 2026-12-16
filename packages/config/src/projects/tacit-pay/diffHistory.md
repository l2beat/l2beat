Generated with discovered.json: 0xc8f8692d310959364b20f39bb934c772601737b8

# Diff at Mon, 14 Dec 2026 17:53:22 GMT:

- id: 5b217d22
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796886495
- current timestamp: 1796886495

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886495 (main branch discovery), not current.

```diff
    contract TacitPay8244 (eth:0x0000000d42137547140b0812E1178F025e08bc49) [tacit-pay/TacitPay8244] {
    +++ description: One version of the anon.wei web app stored as contract code (ERC-8244). html() returns the page from immutable chunk contracts and checks it against PAGE_HASH. The steward can append one successor version, which latest() follows.
      values.$bytecodeAddresses:
+        ["eth:0x000000BC9db0D5091853bFBf6D062C1410Bc3745"]
    }
```

```diff
    contract zEndpoints (eth:0x00000051F365d898132f4ebF345Cd3968e02F288) [tacit-pay/zEndpoints] {
    +++ description: Owner-curated registry of service URLs per key and chain, which apps read at load to find their RPC nodes, relays and file mirrors.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract TacitEvmPoolRouter (eth:0x0000006C96Afa6f1cD4DF8FE19bc0d8B6A6Cd7B5) [tacit-pay/TacitEvmPoolRouter] {
    +++ description: Periphery of one pool. It derives deposit and receive boxes, addresses anyone can pay and anyone can sweep into the pool as notes the owner fixed in advance, and runs withdrawals that call other contracts in the same transaction.
      values.$bytecodeAddresses:
+        ["eth:0x000000c2A20657CE25f2Ba99737933D031AFBEE9","eth:0x4618B85d52F0d5b4a5540961F98b180b4313a0ea","eth:0x555333f3f677Ca3930Bf7c56ffc75144c51D9767"]
    }
```

```diff
    contract TacitEvmPoolZap (eth:0x0000008EbBF2323f95c4fBc18254f3D65C53998c) [tacit-pay/TacitEvmPoolZap] {
    +++ description: Swaps the caller's token for ETH through zRouter and deposits it into the pool with the caller's proof, in one transaction. It holds nothing between transactions.
      values.$bytecodeAddresses:
+        ["eth:0x000000c2A20657CE25f2Ba99737933D031AFBEE9"]
    }
```

```diff
    contract TransactVerifier (eth:0x000000b1c0e84CEc8AdF8278B90c4d6400DfB153) [tacit-pay/TransactVerifier] {
    +++ description: Groth16 verifier for the transact circuit, with the verification key of its trusted setup hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract TacitEvmPool (eth:0x000000c2A20657CE25f2Ba99737933D031AFBEE9) [tacit-pay/TacitEvmPool] {
    +++ description: Shielded pool for one asset. Each transaction carries one Groth16 proof that deposits, transfers inside the pool or withdraws, and inserts its new notes into a Poseidon tree the proof updates. It stores every root it has held and the spent nullifiers.
      values.$bytecodeAddresses:
+        ["eth:0x000000b1c0e84CEc8AdF8278B90c4d6400DfB153"]
    }
```

```diff
    contract Shares (eth:0x00a6bA94BBb5474725515De88fE04F854f2dCb12) [majeur/Shares] {
    +++ description: Voting token of a Majeur DAO with delegation and vote snapshots.
      values.$bytecodeAddresses:
+        ["eth:0x71E9b38d301b5A58cb998C1295045FE276Acf600"]
    }
```

```diff
    contract TacitBox (eth:0x4618B85d52F0d5b4a5540961F98b180b4313a0ea) [tacit-pay/TacitBox] {
    +++ description: Implementation behind the router's boxes: clones at addresses fixed by each intent, which hold payments and release them only when the router instructs.
      values.$bytecodeAddresses:
+        ["eth:0x0000006C96Afa6f1cD4DF8FE19bc0d8B6A6Cd7B5"]
    }
```

```diff
    contract PoseidonT5 (eth:0x555333f3f677Ca3930Bf7c56ffc75144c51D9767) [tacit-pay/PoseidonT5] {
    +++ description: Four-input Poseidon hash from poseidon-solidity. The router computes the note of each receive box sweep with it.
      values.$bytecodeAddresses:
+        ["eth:0x555333f3f677Ca3930Bf7c56ffc75144c51D9767"]
      values.$stateless:
+        true
    }
```

```diff
    contract Moloch (eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E) [majeur/Moloch] {
    +++ description: DAO of the Majeur framework. Holders of its shares vote on arbitrary calls, which the contract executes after the timelock. A proposal passes as soon as the quorum has voted with more votes for than against. Members can burn shares or loot for a pro-rata part of the treasury while ragequit is on.
      values.$bytecodeAddresses:
+        ["eth:0x643A45B599D81be3f3A68F37EB3De55fF10673C1"]
    }
```

```diff
    contract zRpcList (eth:0x8C7348D039f58C4e9cfA936EF410eec759213b12) [tacit-pay/zRpcList] {
    +++ description: Owner-curated list of Ethereum RPC URLs that apps read at load.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x731045c170899d8ad244f98a13cbd0978431620f

# Diff at Mon, 07 Dec 2026 10:12:08 GMT:

- id: ec11724e
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1794558482
- current timestamp: 1794558482

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794558482 (main branch discovery), not current.

```diff
    contract TransactVerifier (eth:0x000000b1c0e84CEc8AdF8278B90c4d6400DfB153) [tacit-pay/TransactVerifier] {
    +++ description: Groth16 verifier for the transact circuit, with the verification key of its trusted setup hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

Generated with discovered.json: 0x1e1940d4ad17c0792828ce6dbb57bc0d20096cd4

# Diff at Fri, 13 Nov 2026 13:04:12 GMT:

- id: c96373cd
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ced572b97485e6dc1fc02f958ee2a731593430e block: 1794391460
- current timestamp: 1794558482

## Description

The Majeur DAO accepts the app's steward role and both registries, and the previous app owner transfers the name anon.wei to it. The name still resolves to the reviewed page. The DAO's proposals wait 1 day in its timelock. The previous app owner holds 20% of the votes against a 10% quorum and passed the handover as the only voter.

## Watched changes

```diff
    contract TacitPay8244 (eth:0x0000000d42137547140b0812E1178F025e08bc49) [tacit-pay/TacitPay8244] {
    +++ description: One version of the anon.wei web app stored as contract code (ERC-8244). html() returns the page from immutable chunk contracts and checks it against PAGE_HASH. The steward can append one successor version, which latest() follows.
+++ description: Owner of the name anon.wei in WNS.
      values.anonWeiOwner:
-        "eth:0x1C0Aa8cCD568d90d61659F060D1bFb1e6f855A20"
+        "eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E"
      values.pendingSteward:
-        "eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E"
+        "eth:0x0000000000000000000000000000000000000000"
      values.steward:
-        "eth:0x1C0Aa8cCD568d90d61659F060D1bFb1e6f855A20"
+        "eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E"
    }
```

```diff
    contract zEndpoints (eth:0x00000051F365d898132f4ebF345Cd3968e02F288) [tacit-pay/zEndpoints] {
    +++ description: Owner-curated registry of service URLs per key and chain, which apps read at load to find their RPC nodes, relays and file mirrors.
      values.owner:
-        "eth:0x1C0Aa8cCD568d90d61659F060D1bFb1e6f855A20"
+        "eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E"
      values.pendingOwner:
-        "eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E"
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
-   Status: DELETED
    EOA (eth:0x1C0Aa8cCD568d90d61659F060D1bFb1e6f855A20)
    +++ description: None
```

```diff
    contract Moloch (eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E) [majeur/Moloch] {
    +++ description: DAO of the Majeur framework. Holders of its shares vote on arbitrary calls, which the contract executes after the timelock. A proposal passes as soon as the quorum has voted with more votes for than against. Members can burn shares or loot for a pro-rata part of the treasury while ragequit is on.
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x0000000d42137547140b0812E1178F025e08bc49","description":"append the successor version of the app, which latest() then returns.","role":".steward"},{"permission":"interact","from":"eth:0x0000000d42137547140b0812E1178F025e08bc49","description":"point the name anon.wei at any contract, which anon.wei.limo then serves.","role":".anonWeiOwner"},{"permission":"interact","from":"eth:0x00000051F365d898132f4ebF345Cd3968e02F288","description":"replace the URLs apps read from this registry, such as their RPC nodes, relay host and file mirrors, effective at their next read.","role":".owner"},{"permission":"interact","from":"eth:0x8C7348D039f58C4e9cfA936EF410eec759213b12","description":"replace the RPC URLs apps read from this list, effective at their next read.","role":".owner"}]
    }
```

```diff
    contract zRpcList (eth:0x8C7348D039f58C4e9cfA936EF410eec759213b12) [tacit-pay/zRpcList] {
    +++ description: Owner-curated list of Ethereum RPC URLs that apps read at load.
      values.owner:
-        "eth:0x1C0Aa8cCD568d90d61659F060D1bFb1e6f855A20"
+        "eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E"
      values.pendingOwner:
-        "eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E"
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794391460 (main branch discovery), not current.

```diff
    contract Shares (eth:0x00a6bA94BBb5474725515De88fE04F854f2dCb12) [majeur/Shares] {
    +++ description: Voting token of a Majeur DAO with delegation and vote snapshots.
      fieldMeta:
+        {"previousAppOwnerVotes":{"description":"Votes of the account that held the anon.wei app's roles before the DAO."}}
    }
```

```diff
    EOA (eth:0x1C0Aa8cCD568d90d61659F060D1bFb1e6f855A20) {
    +++ description: None
      values.getSeq:
+        [0,0,0,0,0]
      values.nonceSequenceNumber:
+        [0,0,0,0,0]
      errors:
+        {"getSeq":"Processing error occurred.","nonceSequenceNumber":"Processing error occurred."}
    }
```

```diff
    contract Moloch (eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E) [majeur/Moloch] {
    +++ description: DAO of the Majeur framework. Holders of its shares vote on arbitrary calls, which the contract executes after the timelock. A proposal passes as soon as the quorum has voted with more votes for than against. Members can burn shares or loot for a pro-rata part of the treasury while ragequit is on.
+++ description: Terms on which anyone mints shares by paying ZAMM: price per share, remaining cap (0 for none), minting, active, loot instead of shares.
      values.zammSale:
+        {"pricePerShare":1,"cap":0,"minting":true,"active":true,"isLoot":false}
      fieldMeta.zammSale:
+        {"description":"Terms on which anyone mints shares by paying ZAMM: price per share, remaining cap (0 for none), minting, active, loot instead of shares."}
    }
```

Generated with discovered.json: 0xd42410eda11ae39436bd26f9cdd0e76e0de3cf74

# Diff at Wed, 11 Nov 2026 10:05:27 GMT:

- id: da31b378
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3e7f80c2eb530702e907f902d428416a31e27855 block: 1794215772
- current timestamp: 1794391460

## Description

The app owner starts a two-step handover of the app's steward role and of both registries to a Majeur DAO, which has not accepted yet. The registry's Ethereum history nodes drop Tenderly and add PublicNode.

## Watched changes

```diff
    contract TacitPay8244 (eth:0x0000000d42137547140b0812E1178F025e08bc49) [tacit-pay/TacitPay8244] {
    +++ description: One version of the anon.wei web app stored as contract code (ERC-8244). html() returns the page from immutable chunk contracts and checks it against PAGE_HASH. The steward can append one successor version, which latest() follows.
      values.pendingSteward:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E"
    }
```

```diff
    contract zEndpoints (eth:0x00000051F365d898132f4ebF345Cd3968e02F288) [tacit-pay/zEndpoints] {
    +++ description: Owner-curated registry of service URLs per key and chain, which apps read at load to find their RPC nodes, relays and file mirrors.
+++ description: RPC nodes the anon.wei page asks first for Ethereum history.
      values.logNodesEthereum.0:
-        "https://mainnet.gateway.tenderly.co"
+++ description: RPC nodes the anon.wei page asks first for Ethereum history.
      values.logNodesEthereum.1:
-        "https://gateway.tenderly.co/public/mainnet"
+++ description: RPC nodes the anon.wei page asks first for Ethereum history.
      values.logNodesEthereum.1:
+        "https://ethereum-rpc.publicnode.com"
      values.pendingOwner:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E"
    }
```

```diff
    contract zRpcList (eth:0x8C7348D039f58C4e9cfA936EF410eec759213b12) [tacit-pay/zRpcList] {
    +++ description: Owner-curated list of Ethereum RPC URLs that apps read at load.
      values.pendingOwner:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E"
    }
```

```diff
+   Status: CREATED
    contract Shares (eth:0x00a6bA94BBb5474725515De88fE04F854f2dCb12) [majeur/Shares]
    +++ description: Voting token of a Majeur DAO with delegation and vote snapshots.
```

```diff
+   Status: CREATED
    contract Moloch (eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E) [majeur/Moloch]
    +++ description: DAO of the Majeur framework. Holders of its shares vote on arbitrary calls, which the contract executes after the timelock. A proposal passes as soon as the quorum has voted with more votes for than against. Members can burn shares or loot for a pro-rata part of the treasury while ragequit is on.
```

## Source code changes

```diff
.../src/projects/tacit-pay/.flat/Moloch.sol        | 2050 ++++++++++++++++++++
 .../src/projects/tacit-pay/.flat/Shares.sol        | 2050 ++++++++++++++++++++
 2 files changed, 4100 insertions(+)
```

Generated with discovered.json: 0x8d659fb34b3dc4c0d1df99b4afaf63dd8686e55f

# Diff at Mon, 09 Nov 2026 11:16:30 GMT:

- id: f46f560c
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1794215772

## Description

Initial discovery of Tacit Pay on Ethereum: the ETH pool, its router, zap, Groth16 verifier, box implementation and Poseidon hasher, and the anon.wei page contract with the two registries the page reads its endpoints from.

## Initial discovery

```diff
+   Status: CREATED
    contract TacitPay8244 (eth:0x0000000d42137547140b0812E1178F025e08bc49) [tacit-pay/TacitPay8244]
    +++ description: One version of the anon.wei web app stored as contract code (ERC-8244). html() returns the page from immutable chunk contracts and checks it against PAGE_HASH. The steward can append one successor version, which latest() follows.
```

```diff
+   Status: CREATED
    contract zEndpoints (eth:0x00000051F365d898132f4ebF345Cd3968e02F288) [tacit-pay/zEndpoints]
    +++ description: Owner-curated registry of service URLs per key and chain, which apps read at load to find their RPC nodes, relays and file mirrors.
```

```diff
+   Status: CREATED
    contract TacitEvmPoolRouter (eth:0x0000006C96Afa6f1cD4DF8FE19bc0d8B6A6Cd7B5) [tacit-pay/TacitEvmPoolRouter]
    +++ description: Periphery of one pool. It derives deposit and receive boxes, addresses anyone can pay and anyone can sweep into the pool as notes the owner fixed in advance, and runs withdrawals that call other contracts in the same transaction.
```

```diff
+   Status: CREATED
    contract TacitEvmPoolZap (eth:0x0000008EbBF2323f95c4fBc18254f3D65C53998c) [tacit-pay/TacitEvmPoolZap]
    +++ description: Swaps the caller's token for ETH through zRouter and deposits it into the pool with the caller's proof, in one transaction. It holds nothing between transactions.
```

```diff
+   Status: CREATED
    contract TransactVerifier (eth:0x000000b1c0e84CEc8AdF8278B90c4d6400DfB153) [tacit-pay/TransactVerifier]
    +++ description: Groth16 verifier for the transact circuit, with the verification key of its trusted setup hard-coded.
```

```diff
+   Status: CREATED
    contract TacitEvmPool (eth:0x000000c2A20657CE25f2Ba99737933D031AFBEE9) [tacit-pay/TacitEvmPool]
    +++ description: Shielded pool for one asset. Each transaction carries one Groth16 proof that deposits, transfers inside the pool or withdraws, and inserts its new notes into a Poseidon tree the proof updates. It stores every root it has held and the spent nullifiers.
```

```diff
+   Status: CREATED
    EOA (eth:0x1C0Aa8cCD568d90d61659F060D1bFb1e6f855A20)
    +++ description: None
```

```diff
+   Status: CREATED
    contract TacitBox (eth:0x4618B85d52F0d5b4a5540961F98b180b4313a0ea) [tacit-pay/TacitBox]
    +++ description: Implementation behind the router's boxes: clones at addresses fixed by each intent, which hold payments and release them only when the router instructs.
```

```diff
+   Status: CREATED
    contract PoseidonT5 (eth:0x555333f3f677Ca3930Bf7c56ffc75144c51D9767) [tacit-pay/PoseidonT5]
    +++ description: Four-input Poseidon hash from poseidon-solidity. The router computes the note of each receive box sweep with it.
```

```diff
+   Status: CREATED
    contract zRpcList (eth:0x8C7348D039f58C4e9cfA936EF410eec759213b12) [tacit-pay/zRpcList]
    +++ description: Owner-curated list of Ethereum RPC URLs that apps read at load.
```
