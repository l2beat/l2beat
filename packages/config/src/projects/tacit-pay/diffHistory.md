Generated with discovered.json: 0xf99077731882145fe2464a6cdfc2b51832e19632

# Diff at Mon, 21 Dec 2026 20:58:59 GMT:

- id: 9f417b8a
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@190a858fda2900ca46e0b90e492e350256aa7da6 block: 1797414801
- current timestamp: 1797886677

## Description

New signaling proposal on how to split yield and buybacks. It executes no call and leaves the pool untouched.

## Watched changes

```diff
    contract Moloch (eth:0x5E58BA0e06ED0F5558f83bE732a4b899a674053E) [majeur/Moloch] {
    +++ description: DAO of the Majeur framework. Holders of its shares vote on arbitrary calls, which the contract executes after the timelock. A proposal passes as soon as the quorum has voted with more votes for than against. Members can burn shares or loot for a pro-rata part of the treasury while ragequit is on.
      values.getProposalCount:
-        26
+        27
    }
```

Generated with discovered.json: 0x19e101aee1d34b49ab485fed53b6084f48cc28a7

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

# Diff at Fri, 11 Dec 2026 12:33:24 GMT:

- id: 662766c5
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0a0c502df43843a1e0e6f05c089543fe70de1f41
- current timestamp: 1796992403

## Description

Start monitoring the app page source

## Offchain changes

```diff
    page {
+     ERC8244/dapps:tacit-pay/dapp/page.html: {"sha":"493c42db10ef9e60048bfe9bc928df7fa08c532f","size":735839}
+     ERC8244/dapps:tacit-pay/dapp/page.min.html: {"sha":"1407f7c7f018cf54f8932aec941617a2cda46a3f","size":415902}
+     ERC8244/dapps:tacit-pay/deploy/ARTIFACT-BACKUP.md: {"sha":"6b80029157ded2921e051365a493006e1d87fba1","size":2203}
+     ERC8244/dapps:tacit-pay/deploy/DEVICE-PROOFS.md: {"sha":"159ce70f6302f96b2a043e963ee719ddc829f004","size":7957}
+     ERC8244/dapps:tacit-pay/deploy/TACIT-PAY-8244.deployed.md: {"sha":"067b50d262c168a558dfa576e090cd7ebf975c04","size":3306}
+     ERC8244/dapps:tacit-pay/deploy/TACIT-PAY-8244.md: {"sha":"f7cf600ebd914d85581ef199835e190041ff07fa","size":35462}
+     ERC8244/dapps:tacit-pay/deploy/artifact-backup.mjs: {"sha":"595cfaa766fb04c2f205d75aae4bd88add4ae01e","size":7979}
+     ERC8244/dapps:tacit-pay/deploy/artifact-read.mjs: {"sha":"5bde3e3e48afe60f5ba1197ed9380e10c94dadfa","size":4156}
+     ERC8244/dapps:tacit-pay/deploy/check-deployment.mjs: {"sha":"aa82da979e08d23e0fe318c1e41cfdc81dd1adf5","size":2134}
+     ERC8244/dapps:tacit-pay/deploy/deploy-helper.mjs: {"sha":"326afa43d48e0ff592cb45abe33163b426352375","size":23554}
+     ERC8244/dapps:tacit-pay/deploy/deploy-next-helper.mjs: {"sha":"3074f7d1e116e50522496c65451d498f1fb324bc","size":37801}
+     ERC8244/dapps:tacit-pay/deploy/registry-admin.html: {"sha":"0251c53bf7b891a747a717d1d244523af2119fcc","size":27398}
+     ERC8244/dapps:tacit-pay/deploy/repin.sh: {"sha":"8d9e487c04ba7aeca46943e137caf7dbbf430b89","size":3463}
+     ERC8244/dapps:tacit-pay/deploy/vanity/.gitignore: {"sha":"ea8c4bf7f35f6f77f75d92ad8ce8349f6e81ddba","size":8}
+     ERC8244/dapps:tacit-pay/deploy/vanity/Cargo.lock: {"sha":"0f5e899366aa4142a00bdbd16ce0729f59c65753","size":3795}
+     ERC8244/dapps:tacit-pay/deploy/vanity/Cargo.toml: {"sha":"2b392b2c916a8657c19711da75318d93f678f06c","size":181}
+     ERC8244/dapps:tacit-pay/deploy/vanity/src/bin/vanity2.rs: {"sha":"39daee35af36ff09a7e0d9b781eb7349ee818a74","size":2806}
+     ERC8244/dapps:tacit-pay/deploy/vanity/src/main.rs: {"sha":"a102e1d5953797de23a64854983d68b987cad18b","size":3074}
+     ERC8244/dapps:tacit-pay/foundry.toml: {"sha":"6d346b0bfbd6c1cd37e63141b8e92bdbef80e748","size":287}
+     ERC8244/dapps:tacit-pay/manifest.json: {"sha":"31ceb1644924d7f9934bdc748bf967180e01006c","size":2395}
+     ERC8244/dapps:tacit-pay/src/TacitArtifacts.sol: {"sha":"b1c5f4d196e9ea2b1add2e106f4dd4d3e43d6115","size":4361}
+     ERC8244/dapps:tacit-pay/src/TacitPay8244.sol: {"sha":"bd1679cc2318db8a9dd30d7ed9e1debdd98976ec","size":16501}
+     ERC8244/dapps:tacit-pay/test/TacitArtifacts.t.sol: {"sha":"c080dbbc3a734568f54ffdead69e407f3179114c","size":1999}
+     ERC8244/dapps:tacit-pay/test/TacitPay8244.t.sol: {"sha":"d9a92e560465565a006813614dc9ff652389f3ed","size":10798}
+     ERC8244/dapps:tacit-pay/test/dapp/engine-mock.mjs: {"sha":"d7c01c55f279d9f002d0e188d53e634f2c0ee9bd","size":16057}
+     ERC8244/dapps:tacit-pay/test/dapp/fork-lib.mjs: {"sha":"bd351aaa3e207b4446f5671e2ae57f18c99fd046","size":24466}
+     ERC8244/dapps:tacit-pay/test/dapp/forms-lib.mjs: {"sha":"e2ea7d26c6a757e6560fe89688dbdd13ce78f09f","size":24088}
+     ERC8244/dapps:tacit-pay/test/dapp/page-config.mjs: {"sha":"040c948646aabab09598b0e7fa2651655b55e462","size":1332}
+     ERC8244/dapps:tacit-pay/test/dapp/relay-mock.mjs: {"sha":"1816c437e76c15a279711b6eec06f1202960ecbc","size":2670}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.ahead.mjs: {"sha":"c3ab384a2ae3226a703b78bf6032796f38d0a6a0","size":9475}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.artifacts.mjs: {"sha":"133d793311950b4766d8746f08e5ee7e66bf57a8","size":15119}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.boxes.mjs: {"sha":"6b69a2af066a75be0e3c2eeb068115e2c3f738bb","size":5665}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.canary.mjs: {"sha":"1f9fc37e84584664a82b561a132d788f6476f87f","size":14321}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.chains.mjs: {"sha":"bb7f6b77b8eaaf7923c12789b901b587340e4d98","size":8950}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.engine.mjs: {"sha":"afcd17b8bd856cfff17596d12e654b7bdf3b0db9","size":17245}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.ens.mjs: {"sha":"af8f973d840c3ac71336101c1c38649af63791b6","size":6547}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.feesay.mjs: {"sha":"28254f7f85be506f9e073d30ece2e434bb198e5c","size":3074}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.fork.mjs: {"sha":"e12590504e954a1bf305c13c35e7bb262577c81f","size":7989}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.forms.mjs: {"sha":"8c73eedb06eb1fc1a3e48e94eeedbb07664477f3","size":19005}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.getlogs.mjs: {"sha":"ded59ee817f97138e1e3693496b52b31419eeb98","size":6633}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.holds.mjs: {"sha":"2d2af8444dddd9f152b88d2e9bb5eecd5c4c8196","size":10935}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.index.mjs: {"sha":"a7bea82516e51b60a095226ed98d82676fd6b83a","size":2190}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.keeper.mjs: {"sha":"c812f69cbdc92a181bb0d05173008d04b6eebc6a","size":9140}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.links.mjs: {"sha":"376c6aa25629496690de00c2ad338627bc549c24","size":13765}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.live.mjs: {"sha":"11df7427e4b875bcc6a25b986af757ccec030f11","size":3688}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.move.mjs: {"sha":"771a038af0fdf00e9f9e07057c41cb73010ac742","size":6346}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.movefork-rh.mjs: {"sha":"00d29ce0a17416329e375de5e9cdac4bb45e248f","size":6131}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.movefork.mjs: {"sha":"38b15b2e48f4e5f156b1433757f5a75a4eb03696","size":7627}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.moveretry.mjs: {"sha":"b73ea016574d63807ff1f9ef1b20dd30bb7b4cff","size":3711}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.page.mjs: {"sha":"0ce6a4cd24502737e360d86728e48a08791548c8","size":50142}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.points-ui.mjs: {"sha":"147df4339fa3fa72910d93efc3c9551504020305","size":7937}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.points.mjs: {"sha":"0531221455ec03fff4ecc3d443c57af5e46e397a","size":20359}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.polish.mjs: {"sha":"0a24ddc3c835e3cfdfe611d4b83e3f57846c1e5c","size":22934}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.privacy.mjs: {"sha":"0f73aa88afc37fe5f8e9b4706ee422d3ecda4927","size":21416}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.privateswap.mjs: {"sha":"ba1cfa4bccbb39a3af80ab9b495871e22f577df7","size":13181}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.refunds.mjs: {"sha":"49ee0dbb490d02cea4bdd426d55312503efafe77","size":10494}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.relay.mjs: {"sha":"4c523532eebe0a547210a615f3d72766c8e80701","size":14575}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.review-ui.mjs: {"sha":"f95f41af163aa00c3105a098936253b99f5d7087","size":16922}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.review.mjs: {"sha":"e57d8a45130d8512709f3da4a8fe40bf79ed7dcc","size":19482}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.routes.mjs: {"sha":"d7ade5967dad90281a9783f584126a77372c9a62","size":6628}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.scan.mjs: {"sha":"fa60ac75063f68daa38b6cb52e7bc6fc79c89cb5","size":4879}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.sendx.mjs: {"sha":"40c4652a1bd5fd8f7f4b520e058536ff7ea14fc0","size":6450}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.shieldtoken.mjs: {"sha":"6a6a362c66eeb0667729c6cc5210664d48647a1f","size":13637}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.sig.mjs: {"sha":"3080216fd2c70fd9378e24d2dd44cfa40704f23c","size":3801}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.strip.mjs: {"sha":"3c13eb5bfea96d9bfc9494db0f60f2b98fb56eae","size":4129}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.swapfork.mjs: {"sha":"edb0e929e3863327505e859b0661eb7473bfebf5","size":9774}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.tokenpools.mjs: {"sha":"ee03a02e38bb37c30edbb58f19c30412d57708cb","size":21399}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.unconfirmed.mjs: {"sha":"16121cedc28181b3cd93aab5d8ccf8f0d09217e9","size":9387}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.units.mjs: {"sha":"78ec655028a1b07dd179da90539a4b0ac65fe987","size":12834}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.untrusted.mjs: {"sha":"35d5b7ceecde54e6384713a524ff885e4be05419","size":6596}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.ux.mjs: {"sha":"854b638fc13d61fbb9df07af31a43ff9fbb934cc","size":27708}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.walletconnect.mjs: {"sha":"a2888a492138a474f3fb0f0eb9b683574d9a4e1f","size":28177}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.wallets.mjs: {"sha":"1da2a3e6d8466dbfc407e8fed9929b0f624e7428","size":22018}
+     ERC8244/dapps:tacit-pay/test/dapp/tacit-pay.wcrelay.mjs: {"sha":"b8581851654e4e8cf54d7d044bf9141cfdce403e","size":9563}
+     ERC8244/dapps:tacit-pay/test/dapp/wc-fake-relay.mjs: {"sha":"0515320a4fa14f36c9b4bf84b5807282d2c21221","size":6600}
+     ERC8244/dapps:tacit-pay/test/dapp/wc-relay-mock.mjs: {"sha":"cbba09200cf5eca10942ae98bab21ac7725e2e80","size":4506}
+     ERC8244/dapps:tacit-pay/test/dapp/zap.json: {"sha":"e201694e8e9fb951781f2fdb5f00265b19b42836","size":6790}
    }
```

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
