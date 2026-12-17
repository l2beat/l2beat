Generated with discovered.json: 0x6a797cf7b594485a265fa85349286778bd584350

# Diff at Tue, 15 Dec 2026 11:50:00 GMT:

- id: 66df1abb
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e0a2dddca01af07540114e2475dfd1aac059cc6 block: 1796919961
- current timestamp: 1797335338

## Description

FastExternalBridge is a Solady ERC1967Factory proxy. Its admin in the factory is the zero address, so the implementation set on 2026-11-12 is final.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796919961 (main branch discovery), not current.

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) [facet/FacetEtherBridgeShutdown] {
    +++ description: Settlement implementation of the Facet ETH fast bridge after its shutdown. Deposits are closed and, once locked, signed withdrawals are rejected too: ETH leaves the bridge only through admin-submitted payout batches, each paid at most once, to strictly increasing addresses taken from an offchain payout list. The bridge has no unlock function.
      proxyType:
-        "EIP1967 proxy"
+        "ERC1967Factory proxy"
      values.$adminProvenance:
-        "zero"
      values.$pastUpgrades.0:
+        ["2024-12-20T13:32:59.000Z","0xc49cbcb42ab1522fbde6dffc00542ffef5fb8f27478c5f47cbf39d8301d0cc13",["eth:0x100524b68fe88035623F1309Bb3Db9b64e924724"]]
      values.$pastUpgrades.1:
+        ["2025-01-20T18:56:47.000Z","0x0343fc5db0f45af45200f25fe5e204bbb5b78a7ce46b8a1728a203be2c387491",["eth:0x68c56f4D88846A4Cdce966d92D92a0636baf40FE"]]
      values.$pastUpgrades.2:
+        ["2026-11-12T20:09:47.000Z","0x4fdfcf90351732d241ac496ba9a0f2dc920dfdabffc5ba51866b7d32dbcbdacb",["eth:0x0490244C989b73952DeaF2AE075DE2E72e877570"]]
      values.$upgradeCount:
-        0
+        3
      values.$factory:
+        "eth:0x0000000000006396FF2a80c067f99B3d2Ab4Df24"
    }
```

Generated with discovered.json: 0x0940ff9008636c9e42baacd0106a960efa2c7fd3

# Diff at Mon, 14 Dec 2026 17:52:52 GMT:

- id: 2b634a05
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796919961
- current timestamp: 1796919961

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796919961 (main branch discovery), not current.

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) [facet/FacetEtherBridgeShutdown] {
    +++ description: Settlement implementation of the Facet ETH fast bridge after its shutdown. Deposits are closed and, once locked, signed withdrawals are rejected too: ETH leaves the bridge only through admin-submitted payout batches, each paid at most once, to strictly increasing addresses taken from an offchain payout list. The bridge has no unlock function.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x0490244C989b73952DeaF2AE075DE2E72e877570","eth:0x0B39aa0121f3c9D873BE01C6A54422477fa926E7","eth:0x1673540243E793B0e77C038D4a88448efF524DcE","eth:0x314d660b083675f415cCAA9c545FeedF377d1006","eth:0x70DdEe29E1f8FbF9A0c67f2726A3fdEBBa1F391d","eth:0xE4ddF79B5FbFF2A7c862c2783f9ac585842eecEb","eth:0xe4DDf79B5abFf2a7c862c2783F9ac585842eeceb"]
    }
```

```diff
    contract Rollup (eth:0x026902EF5a0931F25cbB78b5dd7a72EE998569AE) [facet/Rollup] {
    +++ description: Core rollup contract that manages the state of the rollup and its ZK fault proof system.
      values.$bytecodeAddresses:
+        ["eth:0xa236E6E31d94b613923d18313f534CE5b6b98eE1"]
    }
```

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract FacetSafeModule (eth:0x3235AdE33cF7013f5b5A51089390396e931e6BCF) [facet/FacetSafeModule] {
    +++ description: Module that allows the Safe to send Facet transactions.
      values.$bytecodeAddresses:
+        ["eth:0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25"]
    }
```

```diff
    contract L1Bridge (eth:0x4E2eBa30a786c0643699b92234d74a71e958C08E) [facet/L1ETHBridge] {
    +++ description: ETH bridge built on top of a Rollup contract. Deposits are forwarded to the L2 bridge as Facet transactions, which mint the L2 token. Withdrawals are proven with a Merkle proof against the L2ToL1MessagePasser storage root committed in a canonical proposal of the Rollup, and can be finalized after the withdrawal delay. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1.
      values.$bytecodeAddresses:
+        ["eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959"]
    }
```

```diff
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RollupDeprecated (eth:0x686E7d01C7BFCB563721333A007699F154C04eb4) [facet/Rollup] {
    +++ description: Core rollup contract that manages the state of the rollup and its ZK fault proof system.
      values.$bytecodeAddresses:
+        ["eth:0x70C7FdB9e543bD15cd392df04e6d4BD05AfD8A66"]
    }
```

```diff
    contract SP1VerifierGatewayDeprecated (eth:0x70C7FdB9e543bD15cd392df04e6d4BD05AfD8A66) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1ETHLockbox (eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SP1VerifierGateway (eth:0xa236E6E31d94b613923d18313f534CE5b6b98eE1) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1NoAdminEtherBridge (eth:0xaE00fb77048Af97E40b01aA812c6B4827cca1E71) [facet/L1ETHBridge] {
    +++ description: ETH bridge built on top of a Rollup contract. Deposits are forwarded to the L2 bridge as Facet transactions, which mint the L2 token. Withdrawals are proven with a Merkle proof against the L2ToL1MessagePasser storage root committed in a canonical proposal of the Rollup, and can be finalized after the withdrawal delay. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1.
      values.$bytecodeAddresses:
+        ["eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959"]
    }
```

```diff
    contract Facet Multisig (eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract FacetSafeProxy (eth:0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25) [facet/FacetSafeProxy] {
    +++ description: Helper of the Safe Module that allows to send Facet transactions.
      values.$bytecodeAddresses:
+        ["eth:0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25"]
    }
```

```diff
    contract L2ToL1MessagePasser (facet:0x4200000000000000000000000000000000000016) [facet/L2ToL1MessagePasser] {
    +++ description: L2 -> L1 message passer at the OP Stack predeploy address, used by L1Bridge-style canonical bridges to relay withdrawal requests from L2 to L1.
      values.$adminProvenance:
+        "slot"
    }
```

Generated with discovered.json: 0xd43edbeaabf7b335f4524a2a735937a6ece65db9

# Diff at Thu, 10 Dec 2026 16:27:03 GMT:

- id: aee68504
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@7587c94f3de785ce237bdb563abe42cb4bb6a2da block: 1795535453
- current timestamp: 1796919961

## Description

No onchain change: the FastExternalBridge proxy is now reported with the FacetEtherBridgeV6Shutdown source. The implementation is unchanged.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795535453 (main branch discovery), not current.

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) [facet/FacetEtherBridgeShutdown] {
    +++ description: Settlement implementation of the Facet ETH fast bridge after its shutdown. Deposits are closed and, once locked, signed withdrawals are rejected too: ETH leaves the bridge only through admin-submitted payout batches, each paid at most once, to strictly increasing addresses taken from an offchain payout list. The bridge has no unlock function.
      sourceHashes.0:
-        "0xa37509935c83abacb0dddca1d4c9d7e5a0c6b014bae5fc0cb709a93581202cd5"
+        "0x97d9122c66a2045a07c8c163882895fb9a24992eae1d46dd20f4c59be49a275d"
      implementationNames.eth:0x0000000000000b07ED001607f5263D85bf28Ce4C:
-        "FacetEtherBridgeV6"
+        "FacetEtherBridgeV6Shutdown"
    }
```

Generated with discovered.json: 0xbe9f4426b293cdce5d0d8b217b85669e7bb18a91

# Diff at Mon, 07 Dec 2026 10:10:43 GMT:

- id: 50a20345
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1795535453
- current timestamp: 1795535453

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795535453 (main branch discovery), not current.

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) [facet/FacetEtherBridgeShutdown] {
    +++ description: Settlement implementation of the Facet ETH fast bridge after its shutdown. Deposits are closed and, once locked, signed withdrawals are rejected too: ETH leaves the bridge only through admin-submitted payout batches, each paid at most once, to strictly increasing addresses taken from an offchain payout list. The bridge has no unlock function.
      sourceHashes.0:
-        "0x97d9122c66a2045a07c8c163882895fb9a24992eae1d46dd20f4c59be49a275d"
+        "0xa37509935c83abacb0dddca1d4c9d7e5a0c6b014bae5fc0cb709a93581202cd5"
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
      implementationNames.eth:0x0000000000000b07ED001607f5263D85bf28Ce4C:
-        "FacetEtherBridgeV6Shutdown"
+        "FacetEtherBridgeV6"
    }
```

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract L1Bridge (eth:0x4E2eBa30a786c0643699b92234d74a71e958C08E) [facet/L1ETHBridge] {
    +++ description: ETH bridge built on top of a Rollup contract. Deposits are forwarded to the L2 bridge as Facet transactions, which mint the L2 token. Withdrawals are proven with a Merkle proof against the L2ToL1MessagePasser storage root committed in a canonical proposal of the Rollup, and can be finalized after the withdrawal delay. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract L1NoAdminEtherBridge (eth:0xaE00fb77048Af97E40b01aA812c6B4827cca1E71) [facet/L1ETHBridge] {
    +++ description: ETH bridge built on top of a Rollup contract. Deposits are forwarded to the L2 bridge as Facet transactions, which mint the L2 token. Withdrawals are proven with a Merkle proof against the L2ToL1MessagePasser storage root committed in a canonical proposal of the Rollup, and can be finalized after the withdrawal delay. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Facet Multisig (eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract FacetSafeProxy (eth:0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25) [facet/FacetSafeProxy] {
    +++ description: Helper of the Safe Module that allows to send Facet transactions.
      values.$precompilesIncomplete:
+        true
    }
```

Generated with discovered.json: 0x82165d8209e51f8bc89149ed67bbbc108936ebfc

# Diff at Tue, 24 Nov 2026 15:53:22 GMT:

- id: 313e17cb
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@1fd305e2eea77e7ec760c2c26c012938135cdee0 block: 1795177510
- current timestamp: 1795535453

## Description

Added the No Admin Ether bridge (L1NoAdminEtherBridge, L2NoAdminEtherBridge), an ownerless ETH bridge bound to the current Rollup and linked from facet.org. Extended the facet/L1ETHBridge and facet/L2ERC20Bridge templates with owner permissions, blacklisted roots and field descriptions.

## Watched changes

```diff
    contract L1NoAdminEtherBridge (eth:0xaE00fb77048Af97E40b01aA812c6B4827cca1E71) [facet/L1ETHBridge] {
    +++ description: ETH bridge built on top of a Rollup contract. Deposits are forwarded to the L2 bridge as Facet transactions, which mint the L2 token. Withdrawals are proven with a Merkle proof against the L2ToL1MessagePasser storage root committed in a canonical proposal of the Rollup, and can be finalized after the withdrawal delay. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "facet/L1ETHBridge"
      sourceHashes:
+        ["0x99096204d217f8cbae9eafc6fc9668dd2a6b8ce373e7a4bdc1b7f4e710be8e4f"]
      description:
+        "ETH bridge built on top of a Rollup contract. Deposits are forwarded to the L2 bridge as Facet transactions, which mint the L2 token. Withdrawals are proven with a Merkle proof against the L2ToL1MessagePasser storage root committed in a canonical proposal of the Rollup, and can be finalized after the withdrawal delay. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1."
      deployerAddress:
+        "eth:0xcbd1081Eb833a93ACC49CC9633E0A60a79dEae74"
      sinceTimestamp:
+        1795206131
      sinceBlock:
+        26458664
      values:
+        {"$immutable":true,"blacklistedRoots":[],"depositNonce":2,"l2Bridge":"facet:0x4859513aC3026eA49a86e5D1c73194FC69206013","owner":"eth:0x0000000000000000000000000000000000000000","paused":false,"rollup":"eth:0x026902EF5a0931F25cbB78b5dd7a72EE998569AE","withdrawalDelay":0}
      fieldMeta:
+        {"rollup":{"severity":"HIGH","description":"Rollup contract whose canonical proposals withdrawals are proven against. It fixes the Facet state transition rules the bridge follows."},"paused":{"severity":"HIGH"},"withdrawalDelay":{"severity":"MEDIUM","description":"Seconds a proven withdrawal waits before it can be finalized, on top of the Rollup challenge period."},"blacklistedRoots":{"severity":"HIGH","description":"State roots that cannot be used to prove or finalize withdrawals."}}
      implementationNames:
+        {"eth:0xaE00fb77048Af97E40b01aA812c6B4827cca1E71":"L1Bridge"}
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"facet"}}]
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
+   Status: CREATED
    contract L2NoAdminEtherBridge (facet:0x4859513aC3026eA49a86e5D1c73194FC69206013) [facet/L2ERC20Bridge]
    +++ description: ERC20 minter counterpart to an L1 bridge. Mints new ERC20 tokens on L2 once a token deposit is made on L1, and burns them to initiate a withdrawal through the L2ToL1MessagePasser. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1.
```

## Source code changes

```diff
.../projects/facet/.flat/L1NoAdminEtherBridge.sol  | 4518 ++++++++++++++++++++
 .../projects/facet/.flat/L2NoAdminEtherBridge.sol  | 4518 ++++++++++++++++++++
 2 files changed, 9036 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795177510 (main branch discovery), not current.

```diff
    contract L1Bridge (eth:0x4E2eBa30a786c0643699b92234d74a71e958C08E) [facet/L1ETHBridge] {
    +++ description: ETH bridge built on top of a Rollup contract. Deposits are forwarded to the L2 bridge as Facet transactions, which mint the L2 token. Withdrawals are proven with a Merkle proof against the L2ToL1MessagePasser storage root committed in a canonical proposal of the Rollup, and can be finalized after the withdrawal delay. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1.
      description:
-        "An immutable ETH bridge built on top of a Rollup contract. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1."
+        "ETH bridge built on top of a Rollup contract. Deposits are forwarded to the L2 bridge as Facet transactions, which mint the L2 token. Withdrawals are proven with a Merkle proof against the L2ToL1MessagePasser storage root committed in a canonical proposal of the Rollup, and can be finalized after the withdrawal delay. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1."
+++ description: State roots that cannot be used to prove or finalize withdrawals.
+++ severity: HIGH
      values.blacklistedRoots:
+        []
      fieldMeta:
+        {"rollup":{"severity":"HIGH","description":"Rollup contract whose canonical proposals withdrawals are proven against. It fixes the Facet state transition rules the bridge follows."},"paused":{"severity":"HIGH"},"withdrawalDelay":{"severity":"MEDIUM","description":"Seconds a proven withdrawal waits before it can be finalized, on top of the Rollup challenge period."},"blacklistedRoots":{"severity":"HIGH","description":"State roots that cannot be used to prove or finalize withdrawals."}}
    }
```

```diff
    contract L2Bridge (facet:0x016bE6d77b783aBdDccaF3fea49ffa9c1CA660D4) [facet/L2ERC20Bridge] {
    +++ description: ERC20 minter counterpart to an L1 bridge. Mints new ERC20 tokens on L2 once a token deposit is made on L1, and burns them to initiate a withdrawal through the L2ToL1MessagePasser. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1.
      description:
-        "ERC20 minter counterpart to an L1 bridge. Mints new ERC20 tokens on L2 once a token deposit is made on L1. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1."
+        "ERC20 minter counterpart to an L1 bridge. Mints new ERC20 tokens on L2 once a token deposit is made on L1, and burns them to initiate a withdrawal through the L2ToL1MessagePasser. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1."
    }
```

Generated with discovered.json: 0xa82a78ec86eac3ee4def640b8e9a061c1b203a57

# Diff at Fri, 20 Nov 2026 13:39:03 GMT:

- id: ea449017
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@70eb482e73c71d6052a8738548d44b628a0ca452 block: 1795086039
- current timestamp: 1795177510

## Description

Facet admins dennounced some more permissions. Disabled immutable contracts removed from the FE.

## Watched changes

```diff
    EOA (eth:0x615452db5467849689E98a8C5C242A96cF768a94) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0x686E7d01C7BFCB563721333A007699F154C04eb4","description":"Can propose state roots optimistically without a ZK proof. Note that anyone can propose with a ZK proof, and anyone can propose optimistically after the fallback timeout.","role":".whitelistedProposers"}
    }
```

```diff
    contract RollupDeprecated (eth:0x686E7d01C7BFCB563721333A007699F154C04eb4) [facet/Rollup] {
    +++ description: Core rollup contract that manages the state of the rollup and its ZK fault proof system.
      values.owner:
-        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0x0000000000000000000000000000000000000000"
      values.whitelistedProposers.0:
-        "eth:0x615452db5467849689E98a8C5C242A96cF768a94"
    }
```

```diff
    contract Facet Multisig (eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0x686E7d01C7BFCB563721333A007699F154C04eb4","description":"can set the whitelisted proposers.","role":".owner"}
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795086039 (main branch discovery), not current.

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) [facet/FacetEtherBridgeShutdown] {
    +++ description: Settlement implementation of the Facet ETH fast bridge after its shutdown. Deposits are closed and, once locked, signed withdrawals are rejected too: ETH leaves the bridge only through admin-submitted payout batches, each paid at most once, to strictly increasing addresses taken from an offchain payout list. The bridge has no unlock function.
      sourceHashes.0:
-        "0xa37509935c83abacb0dddca1d4c9d7e5a0c6b014bae5fc0cb709a93581202cd5"
+        "0x97d9122c66a2045a07c8c163882895fb9a24992eae1d46dd20f4c59be49a275d"
      implementationNames.eth:0x0000000000000b07ED001607f5263D85bf28Ce4C:
-        "FacetEtherBridgeV6"
+        "FacetEtherBridgeV6Shutdown"
      category.name:
-        "External Bridges"
+        "Spam"
      category.priority:
-        1
+        -1
    }
```

```diff
    contract L1ETHLockbox (eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909) [N/A] {
    +++ description: None
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0xf8785b342cbc1296c01aa7e9a869ee0fbedc38f4

# Diff at Thu, 19 Nov 2026 11:01:42 GMT:

- id: 15f8cb3b
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@02998afad1f17af256a214e44025afa398e72148 block: 1795007625
- current timestamp: 1795086039

## Description

The Facet Multisig finalized the bridge shutdown in one transaction (https://etherscan.io/tx/0x12ec4350da6dfde4a5e4ce513744baa48163b4b1632e01927bf3ee3df01ce185): it moved the fast bridge's FCT on Facet to itself, then set both the logic admin and the upgrade admin of the locked `FastExternalBridge` to the zero address, so the bridge can no longer be unlocked or upgraded. The deprecated `L1ETHLockbox` proxy had its implementation and admin set to zero; it holds no funds.

## Watched changes

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) [facet/FacetEtherBridgeShutdown] {
    +++ description: Settlement implementation of the Facet ETH fast bridge after its shutdown. Deposits are closed and, once locked, signed withdrawals are rejected too: ETH leaves the bridge only through admin-submitted payout batches, each paid at most once, to strictly increasing addresses taken from an offchain payout list. The bridge has no unlock function.
+++ description: Upgrade admin of the proxy, read from Solady's ERC1967Factory.
+++ severity: HIGH
      values.$admin:
-        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Admin of the bridge logic, set in contract storage separately from the upgrade admin.
+++ severity: HIGH
      values.getAdmin:
-        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1ETHLockbox (eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909) [N/A] {
    +++ description: None
      template:
-        "opstack/L1StandardBridge_facet"
      sourceHashes.1:
-        "0xeca66935543c04d116a438354d91852c6523107a304469f9e5d88dbcad8643a1"
      proxyType:
-        "EIP1967 proxy"
+        "immutable"
      description:
-        "Deprecated entry point to deposit ERC20 tokens from host chain to this chain. Currently just holds ETH that the Facet multisig can withdraw."
      critical:
-        true
      values.$admin:
-        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      values.$implementation:
-        "eth:0x77764Bdf2B52C4B2635A73927945541B65DF74E9"
      values.$pastUpgrades:
-        []
      values.$upgradeCount:
-        0
      values.paused:
-        false
      values.version:
-        "2.2.0"
      values.$immutable:
+        true
      fieldMeta:
-        {"$admin":{"severity":"MEDIUM"}}
      implementationNames.eth:0x77764Bdf2B52C4B2635A73927945541B65DF74E9:
-        "PausedL1StandardBridge"
      category:
-        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract Facet Multisig (eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x0000000000000b07ED001607f5263D85bf28Ce4C","description":"send any ETH held by the bridge to addresses and amounts of its choice in payout batches, transfer the bridge's FCT on Facet, mark withdrawals as completed, close deposits, lock the bridge and change the admin.","role":".getAdmin"}
      receivedPermissions.3:
-        {"permission":"upgrade","from":"eth:0x0000000000000b07ED001607f5263D85bf28Ce4C","description":"upgrade the bridge implementation, which can reopen deposits or withdrawals and change how ETH held by the bridge can be moved.","role":".$admin"}
    }
```

## Source code changes

```diff
.../PausedL1StandardBridge.sol => /dev/null        | 9147 --------------------
 .../L1ETHLockbox.sol}                              |    0
 2 files changed, 9147 deletions(-)
```

Generated with discovered.json: 0x6c6006c930d345497fc50d4cf511ffc6b5e18c25

# Diff at Wed, 18 Nov 2026 13:41:50 GMT:

- id: 17e0c259
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@3dfa2521afaa0ee629ab37834547459cfd2fa49a block: 1780407005
- current timestamp: 1795007625

## Description

Facet shut down its ETH fast bridge (snapshot at L1 block 26,401,162, see https://github.com/0xFacet/facet-bridge-claims). The bridge is upgraded to `FacetEtherBridgeV6Shutdown`: deposits are closed, the bridge is locked (withdrawals disabled, no unlock), the admin ETH sweep is removed and ETH is paid out only through admin `disburse` batches from an offchain payout list. All ETH has been paid out in 47 batches. The Facet Multisig remains both the logic admin and the upgrade admin (via Solady's ERC1967Factory, now read into `$admin`).

## Watched changes

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) [facet/FacetEtherBridgeShutdown] {
    +++ description: Settlement implementation of the Facet ETH fast bridge after its shutdown. Deposits are closed and, once locked, signed withdrawals are rejected too: ETH leaves the bridge only through admin-submitted payout batches, each paid at most once, to strictly increasing addresses taken from an offchain payout list. The bridge has no unlock function.
      template:
-        "facet/FacetEtherBridge"
+        "facet/FacetEtherBridgeShutdown"
      sourceHashes.1:
-        "0xa37509935c83abacb0dddca1d4c9d7e5a0c6b014bae5fc0cb709a93581202cd5"
+        "0x97d9122c66a2045a07c8c163882895fb9a24992eae1d46dd20f4c59be49a275d"
      description:
-        "A Facet implementation of the ETH Bridge. This bridge is also called \"fast bridge\" as it uses a permissioned EOA as operator for faster withdrawal processing."
+        "Settlement implementation of the Facet ETH fast bridge after its shutdown. Deposits are closed and, once locked, signed withdrawals are rejected too: ETH leaves the bridge only through admin-submitted payout batches, each paid at most once, to strictly increasing addresses taken from an offchain payout list. The bridge has no unlock function."
      values.$implementation:
-        "eth:0x68c56f4D88846A4Cdce966d92D92a0636baf40FE"
+        "eth:0x0490244C989b73952DeaF2AE075DE2E72e877570"
      values.eip712Domain:
-        {"fields":"0x0f","name":"Facet Ether Bridge","version":"1","chainId":1,"verifyingContract":"eth:0x0000000000000b07ED001607f5263D85bf28Ce4C","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]}
+++ description: Whether deposits are refused (also true once the bridge is locked).
      values.depositsClosed:
+        true
+++ description: Admin of the bridge logic, set in contract storage separately from the upgrade admin.
+++ severity: HIGH
      values.getAdmin:
+        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+++ description: Whether withdrawals and deposits are disabled. Only an upgrade can unlock the bridge.
      values.isLocked:
+        true
      fieldMeta.getAdmin:
+        {"severity":"HIGH","description":"Admin of the bridge logic, set in contract storage separately from the upgrade admin."}
      fieldMeta.depositsClosed:
+        {"description":"Whether deposits are refused (also true once the bridge is locked)."}
      fieldMeta.isLocked:
+        {"description":"Whether withdrawals and deposits are disabled. Only an upgrade can unlock the bridge."}
      implementationNames.eth:0x68c56f4D88846A4Cdce966d92D92a0636baf40FE:
-        "FacetEtherBridgeV6"
      implementationNames.eth:0x0490244C989b73952DeaF2AE075DE2E72e877570:
+        "FacetEtherBridgeV6Shutdown"
    }
```

```diff
    contract Facet Multisig (eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x0000000000000b07ED001607f5263D85bf28Ce4C","description":"send any ETH held by the bridge to addresses and amounts of its choice in payout batches, transfer the bridge's FCT on Facet, mark withdrawals as completed, close deposits, lock the bridge and change the admin.","role":".getAdmin"}
    }
```

## Source code changes

```diff
.../FacetEtherBridgeV6Shutdown.sol}                | 243 ++++++++++++++-------
 1 file changed, 161 insertions(+), 82 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780407005 (main branch discovery), not current.

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) [facet/FacetEtherBridge] {
    +++ description: A Facet implementation of the ETH Bridge. This bridge is also called "fast bridge" as it uses a permissioned EOA as operator for faster withdrawal processing.
+++ description: Upgrade admin of the proxy, read from Solady's ERC1967Factory.
+++ severity: HIGH
      values.$admin:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      fieldMeta:
+        {"$admin":{"severity":"HIGH","description":"Upgrade admin of the proxy, read from Solady's ERC1967Factory."}}
    }
```

```diff
    contract Facet Multisig (eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0x0000000000000b07ED001607f5263D85bf28Ce4C","description":"upgrade the bridge implementation, which can reopen deposits or withdrawals and change how ETH held by the bridge can be moved.","role":".$admin"}
    }
```

Generated with discovered.json: 0x278bbbd5f2ebbc8b091cc41ffa1e521c6fc59fa2

# Diff at Tue, 20 Oct 2026 12:39:57 GMT:

- id: d5a9ebb6
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@be85c00e808a33e3ed3c0a5da0c480a9a9a5bd26 block: 1780407005
- current timestamp: 1780407005

## Description

Undo the L2 alias of L1 addresses

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780407005 (main branch discovery), not current.

```diff
    contract L2Bridge (facet:0x016bE6d77b783aBdDccaF3fea49ffa9c1CA660D4) [facet/L2ERC20Bridge] {
    +++ description: ERC20 minter counterpart to an L1 bridge. Mints new ERC20 tokens on L2 once a token deposit is made on L1. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1.
      values.aliasedL1Bridge:
-        "facet:0x5F3fbA30A786C0643699b92234d74A71E958D19F"
+        "eth:0x4E2eBa30a786c0643699b92234d74a71e958C08E"
    }
```

Generated with discovered.json: 0xf612a0cf850ceb202243a948c3d304d497abf760

# Diff at Tue, 20 Oct 2026 07:51:29 GMT:

- id: 77120d8b
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8c721560f0ca14f66f76a097eef3c5dac22be9d6 block: 1780407005
- current timestamp: 1780407005

## Description

Format cross-chain counterpart addresses with the chain they live on

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780407005 (main branch discovery), not current.

```diff
    contract L1Bridge (eth:0x4E2eBa30a786c0643699b92234d74a71e958C08E) [facet/L1ETHBridge] {
    +++ description: An immutable ETH bridge built on top of a Rollup contract. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1.
      values.l2Bridge:
-        "eth:0x016bE6d77b783aBdDccaF3fea49ffa9c1CA660D4"
+        "facet:0x016bE6d77b783aBdDccaF3fea49ffa9c1CA660D4"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"facet"}}]
    }
```

```diff
    contract L2Bridge (facet:0x016bE6d77b783aBdDccaF3fea49ffa9c1CA660D4) [facet/L2ERC20Bridge] {
    +++ description: ERC20 minter counterpart to an L1 bridge. Mints new ERC20 tokens on L2 once a token deposit is made on L1. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1.
      values.l1Bridge:
-        "facet:0x4E2eBa30a786c0643699b92234d74a71e958C08E"
+        "eth:0x4E2eBa30a786c0643699b92234d74a71e958C08E"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

Generated with discovered.json: 0x89f8d5e5be2f982ccfc191ca7579aced4b1a87b7

# Diff at Fri, 16 Oct 2026 05:36:49 GMT:

- id: 8030d6f9
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1780407005
- current timestamp: 1780407005

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780407005 (main branch discovery), not current.

```diff
    contract SP1VerifierGatewayDeprecated (eth:0x70C7FdB9e543bD15cd392df04e6d4BD05AfD8A66) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L1ETHLockbox (eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909) [opstack/L1StandardBridge_facet] {
    +++ description: Deprecated entry point to deposit ERC20 tokens from host chain to this chain. Currently just holds ETH that the Facet multisig can withdraw.
      fieldMeta:
+        {"$admin":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SP1VerifierGateway (eth:0xa236E6E31d94b613923d18313f534CE5b6b98eE1) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0x3ec26781dbf54d7bfb411ca1095626dd09d5846b

# Diff at Sun, 04 Oct 2026 05:55:32 GMT:

- id: 41040763
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1780407005
- current timestamp: 1780407005

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780407005 (main branch discovery), not current.

```diff
    contract SP1VerifierGatewayDeprecated (eth:0x70C7FdB9e543bD15cd392df04e6d4BD05AfD8A66) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

```diff
    contract SP1VerifierGateway (eth:0xa236E6E31d94b613923d18313f534CE5b6b98eE1) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x7a480452db4660fd1e361fab2497864609d5fa37

# Diff at Wed, 23 Sep 2026 05:46:23 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1780407005
- current timestamp: 1780407005

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780407005 (main branch discovery), not current.

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x215e90064918b8ca606ecdf543e654e81803af4e

# Diff at Mon, 21 Sep 2026 11:24:00 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1780407005
- current timestamp: 1780407005

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780407005 (main branch discovery), not current.

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xd7d61ed002c2094614305ad7de7bad5ec9a00420

# Diff at Fri, 18 Sep 2026 10:24:49 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1780407005
- current timestamp: 1780407005

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780407005 (main branch discovery), not current.

```diff
    contract SP1VerifierGatewayDeprecated (eth:0x70C7FdB9e543bD15cd392df04e6d4BD05AfD8A66) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1ETHLockbox (eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909) [opstack/L1StandardBridge_facet] {
    +++ description: Deprecated entry point to deposit ERC20 tokens from host chain to this chain. Currently just holds ETH that the Facet multisig can withdraw.
      critical:
+        true
    }
```

```diff
    contract SP1VerifierGateway (eth:0xa236E6E31d94b613923d18313f534CE5b6b98eE1) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x704cf48ea77b2b28c71d73c7aa18955c6b8e7870

# Diff at Tue, 09 Jun 2026 12:43:33 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780407005
- current timestamp: 1780407005

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780407005 (main branch discovery), not current.

```diff
    EOA  (eth:0x615452db5467849689E98a8C5C242A96cF768a94) {
    +++ description: None
      receivedPermissions.0.permission:
-        "propose"
+        "interact"
      receivedPermissions.1.permission:
-        "propose"
+        "interact"
    }
```

Generated with discovered.json: 0x2937c5adb4735f376f431904a3a8d8cbe08eef5a

# Diff at Tue, 02 Jun 2026 13:31:08 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1769601687
- current timestamp: 1780407005

## Description

This Rollup redeploy resolves the red trusted-setup risk: the new SP1VerifierGateway routes only to the Aztec-Ignition Plonk verifier (green), with ownership renounced so no other route can be added. Add the new Rollup contract (eth:0x026902ef…, deployed 2026-05-18) that took over state-root proposals on 2026-05-19, and rename the previous Rollup (eth:0x686E7d01…) to `RollupDeprecated`. Pulls in the new SP1VerifierGateway (eth:0xa236E6E3…) referenced by the new Rollup. The pre-existing `L1Bridge` is immutable and remains bound to `RollupDeprecated`; it is dropped from `escrows` since it can no longer track live L2 state and no canonical bridge has been redeployed against the new Rollup.

## Watched changes

```diff
    contract Rollup (eth:0x026902EF5a0931F25cbB78b5dd7a72EE998569AE) [facet/Rollup] {
    +++ description: Core rollup contract that manages the state of the rollup and its ZK fault proof system.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "facet/Rollup"
      sourceHashes:
+        ["0x18a889e730255386b3ecf5a44ea1cdcc2a4ecbd02908aa838976646eb02a9681"]
      description:
+        "Core rollup contract that manages the state of the rollup and its ZK fault proof system."
      deployerAddress:
+        "eth:0x23B0caA3782b5CE6Be7A54655A5DD2791335EAFC"
      sinceTimestamp:
+        1779135407
      sinceBlock:
+        25124426
      values:
+        {"$immutable":true,"AGG_VKEY":"0x0083a8b50160475a7a5911c03dfdee30f6c8a83112a71c5c1125cfb96148b8c2","anchorL2BlockNumber":3829060,"anchorProposalId":59,"anchorRoot":"0x24652ac280fdf6eab6f0ba68a8da7163bae727773da815a3864e724de5d21c7e","canonicalProposalFor":[],"canonicalProposalIdFor":[],"CHALLENGER_BOND":"10000000000000000000","computeL2Timestamp":[],"FALLBACK_TIMEOUT_SECS":1209600,"getProposalsLength":88,"isInFallbackWindow":[],"L2_BLOCK_TIME":12,"L2_START_TIMESTAMP":1778518859,"l2BlockAge":[],"MAX_CHALLENGE_SECS":604800,"MAX_PROVE_SECS":604800,"owner":"eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525","PROPOSAL_INTERVAL":1800,"PROPOSER_BOND":5000000000000000,"RANGE_VKEY_COMMITMENT":"0x43f01f7522e77ddc0bea30de6cb8075608a0d0c906660e4f5f430a1e5e170829","renouncedOwner":"eth:0xdeaddeaddeaddeaddeaddeaddeaddeaddead0001","ROLLUP_CONFIG_HASH":"0x9554c3fe04d8bd05d2dff01471781e1d9fbbdcfa58bda686ad883fe5451fd97c","sequencerInbox":"eth:0x00000000000000000000000000000000000face7","VERIFIER":"eth:0xa236E6E31d94b613923d18313f534CE5b6b98eE1","version":"1.0.0","whitelistedProposers":["eth:0x615452db5467849689E98a8C5C242A96cF768a94"]}
      implementationNames:
+        {"eth:0x026902EF5a0931F25cbB78b5dd7a72EE998569AE":"Rollup"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    EOA  (eth:0x615452db5467849689E98a8C5C242A96cF768a94) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"propose","from":"eth:0x026902EF5a0931F25cbB78b5dd7a72EE998569AE","description":"Can propose state roots optimistically without a ZK proof. Note that anyone can propose with a ZK proof, and anyone can propose optimistically after the fallback timeout.","role":".whitelistedProposers"}
    }
```

```diff
    contract Facet Multisig (eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x026902EF5a0931F25cbB78b5dd7a72EE998569AE","description":"can set the whitelisted proposers.","role":".owner"}
    }
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (eth:0xa236E6E31d94b613923d18313f534CE5b6b98eE1) [succinct/SP1VerifierGateway]
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

## Source code changes

```diff
/dev/null => ./src/projects/facet/.flat/Rollup.sol | 1260 ++++++++++++++++++++
 .../projects/facet/.flat/SP1VerifierGateway.sol    |  271 +++++
 2 files changed, 1531 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769601687 (main branch discovery), not current.

```diff
    contract L1Bridge (eth:0x4E2eBa30a786c0643699b92234d74a71e958C08E) [facet/L1ETHBridge] {
    +++ description: An immutable ETH bridge built on top of a Rollup contract. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1.
      description:
-        "L1Bridge is an ETH bridge built on top of Rollup contract. It is the selected canonical bridge for this risk analysis. It used to bridge ETH from L1 to L2. Note that the token received on L2 has a different ticker/symbol than the token sent on L1."
+        "An immutable ETH bridge built on top of a Rollup contract. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 has a different ticker/symbol than the token sent on L1."
    }
```

```diff
    contract RollupDeprecated (eth:0x686E7d01C7BFCB563721333A007699F154C04eb4) [facet/Rollup] {
    +++ description: Core rollup contract that manages the state of the rollup and its ZK fault proof system.
      name:
-        "Rollup"
+        "RollupDeprecated"
    }
```

```diff
    contract SP1VerifierGatewayDeprecated (eth:0x70C7FdB9e543bD15cd392df04e6d4BD05AfD8A66) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      name:
-        "SP1VerifierGateway"
+        "SP1VerifierGatewayDeprecated"
    }
```

```diff
    contract L2Bridge (facet:0x016bE6d77b783aBdDccaF3fea49ffa9c1CA660D4) [facet/L2ERC20Bridge] {
    +++ description: ERC20 minter counterpart to an L1 bridge. Mints new ERC20 tokens on L2 once a token deposit is made on L1. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1.
      description:
-        "L2Bridge is an ERC20 minter counterpart to an L1 bridge. This contract is used to mint new ERC20 tokens on the L2 once a token deposit is made on the L1. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1."
+        "ERC20 minter counterpart to an L1 bridge. Mints new ERC20 tokens on L2 once a token deposit is made on L1. Facet does not designate any single canonical bridge — multiple bridges of this kind can exist in parallel against a given Rollup, and each must be assessed independently. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1."
    }
```

```diff
    contract L2ToL1MessagePasser (facet:0x4200000000000000000000000000000000000016) [facet/L2ToL1MessagePasser] {
    +++ description: L2 -> L1 message passer at the OP Stack predeploy address, used by L1Bridge-style canonical bridges to relay withdrawal requests from L2 to L1.
      description:
-        "L2ToL1MessagePasser is a contract that allows messages to be sent from the L2 to the L1, used to send withdrawal requests from the L2 to the L1."
+        "L2 -> L1 message passer at the OP Stack predeploy address, used by L1Bridge-style canonical bridges to relay withdrawal requests from L2 to L1."
    }
```

Generated with discovered.json: 0x8fa700c2ab0f3eb491cffa4821c27b49e7e1f456

# Diff at Fri, 08 May 2026 07:51:19 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1769601687
- current timestamp: 1769601687

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769601687 (main branch discovery), not current.

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) [facet/FacetEtherBridge] {
    +++ description: A Facet implementation of the ETH Bridge. This bridge is also called "fast bridge" as it uses a permissioned EOA as operator for faster withdrawal processing.
      sourceHashes.0:
-        "0xa8b34ebf808e75f97d6309614717af3f10929ff9f0824ab86cb5501f257a32a2"
+        "0xa37509935c83abacb0dddca1d4c9d7e5a0c6b014bae5fc0cb709a93581202cd5"
      sourceHashes.1:
-        "0xa8b34ebf808e75f97d6309614717af3f10929ff9f0824ab86cb5501f257a32a2"
+        "0xa37509935c83abacb0dddca1d4c9d7e5a0c6b014bae5fc0cb709a93581202cd5"
    }
```

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      sourceHashes.0:
-        "0x3ffef9f4f4cd24743e4612a4c1011ca13c0b983c52bbe8f4a6d40a58e5eeae42"
+        "0x2844ea9f19c8d87b0e033bd0b25983f2503dcc86aceaacbf4785f0f2507f2278"
    }
```

```diff
    contract L1Bridge (eth:0x4E2eBa30a786c0643699b92234d74a71e958C08E) [facet/L1ETHBridge] {
    +++ description: L1Bridge is an ETH bridge built on top of Rollup contract. It is the selected canonical bridge for this risk analysis. It used to bridge ETH from L1 to L2. Note that the token received on L2 has a different ticker/symbol than the token sent on L1.
      sourceHashes.0:
-        "0x2428a7345462c1359eba9d5cf1d2749c05cb9419787b7e2914c411bb0c244867"
+        "0x99096204d217f8cbae9eafc6fc9668dd2a6b8ce373e7a4bdc1b7f4e710be8e4f"
    }
```

```diff
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      sourceHashes.0:
-        "0x3a6132d983fd1e502fe3b75fbf74f0debc0d183b404d144b5220d8d5b3645582"
+        "0x3430123e1fec5a2451a38fcf0a62fdd0cc482b69740ab632ef580e1a44122702"
    }
```

```diff
    contract Rollup (eth:0x686E7d01C7BFCB563721333A007699F154C04eb4) [facet/Rollup] {
    +++ description: Core rollup contract that manages the state of the rollup and its ZK fault proof system.
      sourceHashes.0:
-        "0xd5ecfadcad80a6370fcf20fd9285959bf3452352c79ba06748998ea55cad3732"
+        "0x18a889e730255386b3ecf5a44ea1cdcc2a4ecbd02908aa838976646eb02a9681"
    }
```

```diff
    contract SP1VerifierGateway (eth:0x70C7FdB9e543bD15cd392df04e6d4BD05AfD8A66) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      sourceHashes.0:
-        "0xc651adcd746b8794c5b6c418aeb146f1b13b207cc9d2712ba66a42bd4b29af37"
+        "0xf67f0dc1760fe9589909a16bfef47f76d6dfa71427e034d759a3d8da88a42645"
    }
```

```diff
    contract L1ETHLockbox (eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909) [opstack/L1StandardBridge_facet] {
    +++ description: Deprecated entry point to deposit ERC20 tokens from host chain to this chain. Currently just holds ETH that the Facet multisig can withdraw.
      sourceHashes.1:
-        "0x9060db4f3f7bf996f9a1db86c049a15d8a68dff34b2e9bdd31e9e53ba3e79c8f"
+        "0xeca66935543c04d116a438354d91852c6523107a304469f9e5d88dbcad8643a1"
    }
```

```diff
    contract Facet Multisig (eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract L2Bridge (facet:0x016bE6d77b783aBdDccaF3fea49ffa9c1CA660D4) [facet/L2ERC20Bridge] {
    +++ description: L2Bridge is an ERC20 minter counterpart to an L1 bridge. This contract is used to mint new ERC20 tokens on the L2 once a token deposit is made on the L1. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1.
      sourceHashes.0:
-        "0x414ac7953be12604a6d533900a5bdffa100737e6f29bd553d88d5631817d37b5"
+        "0x421f4fa282bab7812077918e0a2469a81dc1f6998cd5d4bd31955dcba0cd4472"
    }
```

```diff
    contract L2ToL1MessagePasser (facet:0x4200000000000000000000000000000000000016) [facet/L2ToL1MessagePasser] {
    +++ description: L2ToL1MessagePasser is a contract that allows messages to be sent from the L2 to the L1, used to send withdrawal requests from the L2 to the L1.
      sourceHashes.1:
-        "0x6b028499b0f22cef9cbca4b978fff42eab473a6826e795939827875790a562b2"
+        "0x5989564a862a8e6c46c5ccf513d8403018f00399884c6a7faf126b49f909676d"
    }
```

Generated with discovered.json: 0xf3f69f817289709e81ec7e4bc3dd22f78e070b7f

# Diff at Tue, 05 May 2026 10:22:10 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1769601687
- current timestamp: 1769601687

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769601687 (main branch discovery), not current.

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: A Facet implementation of the ETH Bridge. This bridge is also called "fast bridge" as it uses a permissioned EOA as operator for faster withdrawal processing.
      deployerAddress:
+        "eth:0xD66Cb98865181a890ffee5654fAe1D6b4D1827a7"
    }
```

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
+        "eth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract FacetSafeModule (eth:0x3235AdE33cF7013f5b5A51089390396e931e6BCF) {
    +++ description: Module that allows the Safe to send Facet transactions.
      deployerAddress:
+        "eth:0x23B0caA3782b5CE6Be7A54655A5DD2791335EAFC"
    }
```

```diff
    contract L1Bridge (eth:0x4E2eBa30a786c0643699b92234d74a71e958C08E) {
    +++ description: L1Bridge is an ETH bridge built on top of Rollup contract. It is the selected canonical bridge for this risk analysis. It used to bridge ETH from L1 to L2. Note that the token received on L2 has a different ticker/symbol than the token sent on L1.
      deployerAddress:
+        "eth:0x23B0caA3782b5CE6Be7A54655A5DD2791335EAFC"
    }
```

```diff
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
+        "eth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract Rollup (eth:0x686E7d01C7BFCB563721333A007699F154C04eb4) {
    +++ description: Core rollup contract that manages the state of the rollup and its ZK fault proof system.
      deployerAddress:
+        "eth:0x23B0caA3782b5CE6Be7A54655A5DD2791335EAFC"
    }
```

```diff
    contract SP1VerifierGateway (eth:0x70C7FdB9e543bD15cd392df04e6d4BD05AfD8A66) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      deployerAddress:
+        "eth:0x23B0caA3782b5CE6Be7A54655A5DD2791335EAFC"
    }
```

```diff
    contract L1ETHLockbox (eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909) {
    +++ description: Deprecated entry point to deposit ERC20 tokens from host chain to this chain. Currently just holds ETH that the Facet multisig can withdraw.
      deployerAddress:
+        "eth:0x23B0caA3782b5CE6Be7A54655A5DD2791335EAFC"
    }
```

```diff
    contract Facet Multisig (eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525) {
    +++ description: None
      deployerAddress:
+        "eth:0xC2172a6315c1D7f6855768F843c420EbB36eDa97"
    }
```

```diff
    contract FacetSafeProxy (eth:0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25) {
    +++ description: Helper of the Safe Module that allows to send Facet transactions.
      deployerAddress:
+        "eth:0x23B0caA3782b5CE6Be7A54655A5DD2791335EAFC"
    }
```

```diff
    contract L2Bridge (facet:0x016bE6d77b783aBdDccaF3fea49ffa9c1CA660D4) {
    +++ description: L2Bridge is an ERC20 minter counterpart to an L1 bridge. This contract is used to mint new ERC20 tokens on the L2 once a token deposit is made on the L1. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1.
      deployerAddress:
+        "facet:0x23B0caA3782b5CE6Be7A54655A5DD2791335EAFC"
    }
```

```diff
    contract L2ToL1MessagePasser (facet:0x4200000000000000000000000000000000000016) {
    +++ description: L2ToL1MessagePasser is a contract that allows messages to be sent from the L2 to the L1, used to send withdrawal requests from the L2 to the L1.
      deployerAddress:
+        "facet:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x2e49a358ceac669737803c14c9c48c60a0ca71bc

# Diff at Wed, 28 Jan 2026 12:02:52 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c9622efccc03e90f3e3da4283b4873ee6b8197d6 block: 1768391906
- current timestamp: 1769601687

## Description

Discovery rerun after cache override.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768391906 (main branch discovery), not current.

```diff
    contract L2ToL1MessagePasser (facet:0x4200000000000000000000000000000000000016) {
    +++ description: L2ToL1MessagePasser is a contract that allows messages to be sent from the L2 to the L1, used to send withdrawal requests from the L2 to the L1.
      sourceHashes.0:
-        "0xdb44b7e73254e0314f233ca790b4d44a2f9e3cebc019945c0ef84b9e3579c77a"
+        "0x702c17f55cd06de3274ea8306900257e19dc09f5ffeb15cd67a6efb43a2354b6"
    }
```

Generated with discovered.json: 0xdfede5fbc20b528757dcdbb1dee395cf6882af37

# Diff at Fri, 09 Jan 2026 13:09:04 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@dd6e980809c2759dbed94d65285ec8dc56d0e9c9 block: 1767717465
- current timestamp: 1767717465

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767717465 (main branch discovery), not current.

```diff
    EOA  (eth:0x615452db5467849689E98a8C5C242A96cF768a94) {
    +++ description: None
      receivedPermissions.0.description:
+        "Can propose state roots optimistically without a ZK proof. Note that anyone can propose with a ZK proof, and anyone can propose optimistically after the fallback timeout."
    }
```

```diff
    contract Rollup (eth:0x686E7d01C7BFCB563721333A007699F154C04eb4) {
    +++ description: Core rollup contract that manages the state of the rollup and its ZK fault proof system.
      description:
-        "Rollup contract for Facet. This is the core contract that manages the state of the rollup and its proof system."
+        "Core rollup contract that manages the state of the rollup and its ZK fault proof system."
    }
```

Generated with discovered.json: 0x03fdb537b5c34b130611311a139a3f72c06f05c7

# Diff at Mon, 24 Nov 2025 11:36:54 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a7f22580fca8d48e9cc5f7f28da38d6b8725e891 block: 1756809496
- current timestamp: 1763984140

## Description

predeploy source hash changed. there is no diff between the code on disco.l2beat.com and local latest ver.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756809496 (main branch discovery), not current.

```diff
    contract L2ToL1MessagePasser (facet:0x4200000000000000000000000000000000000016) {
    +++ description: L2ToL1MessagePasser is a contract that allows messages to be sent from the L2 to the L1, used to send withdrawal requests from the L2 to the L1.
      sourceHashes.0:
-        "0x6a90057e0a817ce81f9ed4b565f5efdbf1ebf76d5f59f3ce62f2994455e8199d"
+        "0xdb44b7e73254e0314f233ca790b4d44a2f9e3cebc019945c0ef84b9e3579c77a"
    }
```

Generated with discovered.json: 0x6e72e8999769d8491f81dc867356b9f578232874

# Diff at Tue, 04 Nov 2025 11:32:41 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1756809496
- current timestamp: 1756809496

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756809496 (main branch discovery), not current.

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: A Facet implementation of the ETH Bridge. This bridge is also called "fast bridge" as it uses a permissioned EOA as operator for faster withdrawal processing.
      sourceHashes.0:
-        "0xd5a977325a2b053491581c54141a59a425e2fe510cdfa1cd3b85ab45ca437a7e"
+        "0xa8b34ebf808e75f97d6309614717af3f10929ff9f0824ab86cb5501f257a32a2"
      sourceHashes.1:
-        "0xd5a977325a2b053491581c54141a59a425e2fe510cdfa1cd3b85ab45ca437a7e"
+        "0xa8b34ebf808e75f97d6309614717af3f10929ff9f0824ab86cb5501f257a32a2"
    }
```

Generated with discovered.json: 0x88f5fa6d952d7ee313819a598a64aab568f50506

# Diff at Tue, 02 Sep 2025 10:39:32 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1144aeaf984988c003c97be3791eeda76896f8ca block: 1756118684
- current timestamp: 1756809496

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756118684 (main branch discovery), not current.

```diff
    contract FastExternalBridge (eth:0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: A Facet implementation of the ETH Bridge. This bridge is also called "fast bridge" as it uses a permissioned EOA as operator for faster withdrawal processing.
      sourceHashes.0:
-        "0x64951d7e399d4852270a3959b8d5a2e1cab268e252375816e78ad88ab3d971e2"
+        "0xd5a977325a2b053491581c54141a59a425e2fe510cdfa1cd3b85ab45ca437a7e"
      implementationNames.eth:0x0000000000000b07ED001607f5263D85bf28Ce4C:
-        "ERC1967Factory"
+        "FacetEtherBridgeV6"
    }
```

Generated with discovered.json: 0x526590413c899973fab888bed315640dee3834a0

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x72e48c1f62cde6fef47fb657fb8f93735cca9c5e

# Diff at Mon, 25 Aug 2025 14:09:32 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@ad220cb66b2845d84a69889aeb34f71bc5a0a6b0 block: 1755605791
- current timestamp: 1756118684

## Description

Cache issue, name FacetEtherBridgeV6 is correct.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755605791 (main branch discovery), not current.

```diff
    contract FastExternalBridge (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: A Facet implementation of the ETH Bridge. This bridge is also called "fast bridge" as it uses a permissioned EOA as operator for faster withdrawal processing.
      sourceHashes.0:
-        "0x64951d7e399d4852270a3959b8d5a2e1cab268e252375816e78ad88ab3d971e2"
+        "0xd5a977325a2b053491581c54141a59a425e2fe510cdfa1cd3b85ab45ca437a7e"
      implementationNames.eth:0x0000000000000b07ED001607f5263D85bf28Ce4C:
-        "ERC1967Factory"
+        "FacetEtherBridgeV6"
    }
```

Generated with discovered.json: 0x7cb73d0e4c2b1ba9ed45474e55f4b8d60fc9f787

# Diff at Fri, 22 Aug 2025 09:01:47 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@515ea2f778e0acc901831f9413259d8fb41219ff block: 1755605791
- current timestamp: 1755605791

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755605791 (main branch discovery), not current.

```diff
    contract FastExternalBridge (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: A Facet implementation of the ETH Bridge. This bridge is also called "fast bridge" as it uses a permissioned EOA as operator for faster withdrawal processing.
      sourceHashes.0:
-        "0xd5a977325a2b053491581c54141a59a425e2fe510cdfa1cd3b85ab45ca437a7e"
+        "0x64951d7e399d4852270a3959b8d5a2e1cab268e252375816e78ad88ab3d971e2"
      implementationNames.eth:0x0000000000000b07ED001607f5263D85bf28Ce4C:
-        "FacetEtherBridgeV6"
+        "ERC1967Factory"
    }
```

Generated with discovered.json: 0x8353bceb9d6213c536f528dfb173ae38f2251a06

# Diff at Tue, 19 Aug 2025 12:17:22 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@67e41f566326dea91dc3f12a1b8947109f00301c block: 1755000507
- current timestamp: 1755605791

## Description

Ignore anchor values.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755000507 (main branch discovery), not current.

```diff
    contract Rollup (0x686E7d01C7BFCB563721333A007699F154C04eb4) {
    +++ description: Rollup contract for Facet. This is the core contract that manages the state of the rollup and its proof system.
      values.getAnchorRoot:
-        ["0x88b54f3a73b2cbb7f29caae53a780a8b4974c5e0bd157ad3c7bb122b72939bcc",1721260]
    }
```

Generated with discovered.json: 0x4d37c193d5468f98a75add8a6ac62b91e7bf21c5

# Diff at Tue, 12 Aug 2025 12:08:32 GMT:

- chain: facet
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@32a723ac08d08671a14307e26f7e27a0b92d39e7 block: 1754566470
- current timestamp: 1755000507

## Description

Silenced discovery.

## Watched changes

```diff
    contract L2Bridge (0x016bE6d77b783aBdDccaF3fea49ffa9c1CA660D4) {
    +++ description: L2Bridge is an ERC20 minter counterpart to an L1 bridge. This contract is used to mint new ERC20 tokens on the L2 once a token deposit is made on the L1. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1.
      values.totalSupply:
-        1000000000000000
+        "52000000000000000"
    }
```

```diff
    contract L2ToL1MessagePasser (0x4200000000000000000000000000000000000016) {
    +++ description: L2ToL1MessagePasser is a contract that allows messages to be sent from the L2 to the L1, used to send withdrawal requests from the L2 to the L1.
      values.messageNonce:
-        "1766847064778384329583297500742918515827483896875618958121606201292619931"
+        "1766847064778384329583297500742918515827483896875618958121606201292619932"
    }
```

Generated with discovered.json: 0xe4aff01914f343654cdb84cac31b608f1dc388c6

# Diff at Tue, 12 Aug 2025 12:08:32 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@32a723ac08d08671a14307e26f7e27a0b92d39e7 block: 1754566470
- current timestamp: 1755000507

## Description

Whitelisted Proposer changed. Config changes only (our side) for the bridge.

## Watched changes

```diff
    contract Rollup (0x686E7d01C7BFCB563721333A007699F154C04eb4) {
    +++ description: Rollup contract for Facet. This is the core contract that manages the state of the rollup and its proof system.
      values.whitelistedProposers.0:
-        "eth:0x23B0caA3782b5CE6Be7A54655A5DD2791335EAFC"
+        "eth:0x615452db5467849689E98a8C5C242A96cF768a94"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1754566470 (main branch discovery), not current.

```diff
    contract FastExternalBridge (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: A Facet implementation of the ETH Bridge. This bridge is also called "fast bridge" as it uses a permissioned EOA as operator for faster withdrawal processing.
      sourceHashes.0:
-        "0x64951d7e399d4852270a3959b8d5a2e1cab268e252375816e78ad88ab3d971e2"
+        "0xd5a977325a2b053491581c54141a59a425e2fe510cdfa1cd3b85ab45ca437a7e"
      implementationNames.eth:0x0000000000000b07ED001607f5263D85bf28Ce4C:
-        "ERC1967Factory"
+        "FacetEtherBridgeV6"
    }
```

Generated with discovered.json: 0xca546f7391c1b283064ce820a034d0aabfe882cb

# Diff at Thu, 07 Aug 2025 11:34:38 GMT:

- chain: facet
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- current timestamp: 1754566470

## Description

Initial discovery.

## Initial discovery

```diff
+   Status: CREATED
    contract L2Bridge (0x016bE6d77b783aBdDccaF3fea49ffa9c1CA660D4)
    +++ description: L2Bridge is an ERC20 minter counterpart to an L1 bridge. This contract is used to mint new ERC20 tokens on the L2 once a token deposit is made on the L1. Note that the token received on L2 could have a different ticker/symbol than the token sent on L1.
```

```diff
+   Status: CREATED
    contract L2ToL1MessagePasser (0x4200000000000000000000000000000000000016)
    +++ description: L2ToL1MessagePasser is a contract that allows messages to be sent from the L2 to the L1, used to send withdrawal requests from the L2 to the L1.
```

Generated with discovered.json: 0x8361ccb69ced4641e0e08f8a12cba6d6d81cee10

# Diff at Thu, 07 Aug 2025 11:34:38 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@3b461c4e9ab6af411ff23d3e19ddd42c0b1c052d block: 1745840699
- current timestamp: 1754566470

## Description

Discovery rerun on the same block number with only config-related changes.

## Watched changes

```diff
    contract L1Bridge (0x4E2eBa30a786c0643699b92234d74a71e958C08E) {
    +++ description: L1Bridge is an ETH bridge built on top of Rollup contract. It is the selected canonical bridge for this risk analysis. It used to bridge ETH from L1 to L2. Note that the token received on L2 has a different ticker/symbol than the token sent on L1.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "facet/L1ETHBridge"
      sourceHashes:
+        ["0x2428a7345462c1359eba9d5cf1d2749c05cb9419787b7e2914c411bb0c244867"]
      description:
+        "L1Bridge is an ETH bridge built on top of Rollup contract. It is the selected canonical bridge for this risk analysis. It used to bridge ETH from L1 to L2. Note that the token received on L2 has a different ticker/symbol than the token sent on L1."
      sinceTimestamp:
+        1754512679
      sinceBlock:
+        23084460
      values:
+        {"$immutable":true,"depositNonce":1,"l2Bridge":"eth:0x016bE6d77b783aBdDccaF3fea49ffa9c1CA660D4","owner":"eth:0x0000000000000000000000000000000000000000","paused":false,"rollup":"eth:0x686E7d01C7BFCB563721333A007699F154C04eb4","withdrawalDelay":0}
      implementationNames:
+        {"eth:0x4E2eBa30a786c0643699b92234d74a71e958C08E":"L1Bridge"}
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract Rollup (0x686E7d01C7BFCB563721333A007699F154C04eb4) {
    +++ description: Rollup contract for Facet. This is the core contract that manages the state of the rollup and its proof system.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "facet/Rollup"
      sourceHashes:
+        ["0xd5ecfadcad80a6370fcf20fd9285959bf3452352c79ba06748998ea55cad3732"]
      description:
+        "Rollup contract for Facet. This is the core contract that manages the state of the rollup and its proof system."
      sinceTimestamp:
+        1754512643
      sinceBlock:
+        23084457
      values:
+        {"$immutable":true,"AGG_VKEY":"0x0083a8b50160475a7a5911c03dfdee30f6c8a83112a71c5c1125cfb96148b8c2","anchorL2BlockNumber":1721260,"anchorProposalId":0,"anchorRoot":"0x88b54f3a73b2cbb7f29caae53a780a8b4974c5e0bd157ad3c7bb122b72939bcc","canonicalProposalFor":[],"canonicalProposalIdFor":[],"CHALLENGER_BOND":"10000000000000000000","computeL2Timestamp":[],"FALLBACK_TIMEOUT_SECS":1209600,"getAnchorRoot":["0x88b54f3a73b2cbb7f29caae53a780a8b4974c5e0bd157ad3c7bb122b72939bcc",1721260],"getProposalsLength":1,"isInFallbackWindow":[],"L2_BLOCK_TIME":12,"L2_START_TIMESTAMP":1754499659,"l2BlockAge":[],"MAX_CHALLENGE_SECS":604800,"MAX_PROVE_SECS":604800,"owner":"eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525","PROPOSAL_INTERVAL":1800,"PROPOSER_BOND":5000000000000000,"RANGE_VKEY_COMMITMENT":"0x43f01f7522e77ddc0bea30de6cb8075608a0d0c906660e4f5f430a1e5e170829","renouncedOwner":"eth:0xdeaddeaddeaddeaddeaddeaddeaddeaddead0001","ROLLUP_CONFIG_HASH":"0x9554c3fe04d8bd05d2dff01471781e1d9fbbdcfa58bda686ad883fe5451fd97c","sequencerInbox":"eth:0x00000000000000000000000000000000000face7","VERIFIER":"eth:0x70C7FdB9e543bD15cd392df04e6d4BD05AfD8A66","version":"1.0.0","whitelistedProposers":["eth:0x23B0caA3782b5CE6Be7A54655A5DD2791335EAFC"]}
      implementationNames:
+        {"eth:0x686E7d01C7BFCB563721333A007699F154C04eb4":"Rollup"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF)
    +++ description: Module that allows the Safe to send Facet transactions.
```

```diff
+   Status: CREATED
    contract SP1Verifier (0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0x70C7FdB9e543bD15cd392df04e6d4BD05AfD8A66)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract Facet Multisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525)
    +++ description: None
```

```diff
+   Status: CREATED
    contract FacetSafeProxy (0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25)
    +++ description: Helper of the Safe Module that allows to send Facet transactions.
```

## Source code changes

```diff
.../ethereum/.flat/Facet Multisig/GnosisSafe.sol   |  953 +++++++
 .../.flat/Facet Multisig/GnosisSafeProxy.p.sol     |   35 +
 .../facet/ethereum/.flat/FacetSafeModule.sol       |   29 +
 .../facet/ethereum/.flat/FacetSafeProxy.sol        |  488 ++++
 .../src/projects/facet/ethereum/.flat/L1Bridge.sol | 2650 ++++++++++++++++++++
 .../src/projects/facet/ethereum/.flat/Rollup.sol   | 1192 +++++++++
 ...:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459.sol | 1396 +++++++++++
 ...:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5.sol |  602 +++++
 .../facet/ethereum/.flat/SP1VerifierGateway.sol    |  231 ++
 9 files changed, 7576 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1745840699 (main branch discovery), not current.

```diff
    contract FastExternalBridge (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: A Facet implementation of the ETH Bridge. This bridge is also called "fast bridge" as it uses a permissioned EOA as operator for faster withdrawal processing.
      name:
-        "FacetEtherBridgeV6"
+        "FastExternalBridge"
      description:
-        "Official Facet implementation of the Ether Bridge."
+        "A Facet implementation of the ETH Bridge. This bridge is also called \"fast bridge\" as it uses a permissioned EOA as operator for faster withdrawal processing."
      values.getAdmin:
-        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      values.getDumbContract:
-        "eth:0x1673540243E793B0e77C038D4a88448efF524DcE"
      values.getSigner:
-        "eth:0x314d660b083675f415cCAA9c545FeedF377d1006"
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
-   Status: DELETED
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
-   Status: DELETED
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF)
    +++ description: Module that allows the Safe to send Facet transactions.
```

```diff
-   Status: DELETED
    contract OptimismPortal (0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
    contract L1ETHLockbox (0x8F75466D69a52EF53C7363F38834bEfC027A2909) {
    +++ description: Deprecated entry point to deposit ERC20 tokens from host chain to this chain. Currently just holds ETH that the Facet multisig can withdraw.
      name:
-        "L1StandardBridge"
+        "L1ETHLockbox"
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain."
+        "Deprecated entry point to deposit ERC20 tokens from host chain to this chain. Currently just holds ETH that the Facet multisig can withdraw."
      values.admin:
-        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      values.l2TokenBridge:
-        "eth:0xaCde2ce9a9Bc89ED083FaA80685E2bA2c9ec72E9"
      values.messenger:
-        "eth:0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
      values.MESSENGER:
-        "eth:0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
      values.OTHER_BRIDGE:
-        "eth:0xaCde2ce9a9Bc89ED083FaA80685E2bA2c9ec72E9"
      values.otherBridge:
-        "eth:0xaCde2ce9a9Bc89ED083FaA80685E2bA2c9ec72E9"
      values.superchainConfig:
-        "eth:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      values.systemConfig:
-        "eth:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      values.weth:
-        "eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"
    }
```

```diff
-   Status: DELETED
    contract L1CrossDomainMessenger (0xa1233c2DB638D41893a101B0e9dd44cb681270E8)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
-   Status: DELETED
    contract Facet Multisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525)
    +++ description: None
```

```diff
-   Status: DELETED
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e)
    +++ description: None
```

```diff
-   Status: DELETED
    contract FacetSafeProxy (0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25)
    +++ description: Helper of the Safe Module that allows to send Facet transactions.
```

```diff
-   Status: DELETED
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
-   Status: DELETED
    contract EthscriptionsSafeModule (0xDB866fD9241cd32851Df760c1Ec536f3199B22cE)
    +++ description: Module that allows the Safe to interact with Ethscriptions.
```

```diff
-   Status: DELETED
    contract ProxyAdmin (0xe2A3bda6CD571943DD4224d0B8872e221EB5997C)
    +++ description: None
```

```diff
-   Status: DELETED
    contract SuperchainConfig (0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
-   Status: DELETED
    contract EthscriptionsSafeProxy (0xeEd444Fc821b866b002f30f502C53e88E15d5095)
    +++ description: Helper of the Safe Module that allows to send Ethscriptions transactions.
```

Generated with discovered.json: 0x150387ea18b0d28ab352a0c1f48b147e923816b3

# Diff at Mon, 14 Jul 2025 12:45:04 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22367347
- current block number: 22367347

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22367347 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    EOA  (0x00000000000000000000000000000000000FacE7) {
    +++ description: None
      address:
-        "0x00000000000000000000000000000000000FacE7"
+        "eth:0x00000000000000000000000000000000000FacE7"
    }
```

```diff
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: Official Facet implementation of the Ether Bridge.
      address:
-        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
+        "eth:0x0000000000000b07ED001607f5263D85bf28Ce4C"
      values.$admin:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.$implementation:
-        "0x68c56f4D88846A4Cdce966d92D92a0636baf40FE"
+        "eth:0x68c56f4D88846A4Cdce966d92D92a0636baf40FE"
      values.eip712Domain.verifyingContract:
-        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
+        "eth:0x0000000000000b07ED001607f5263D85bf28Ce4C"
      values.getAdmin:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      values.getDumbContract:
-        "0x1673540243E793B0e77C038D4a88448efF524DcE"
+        "eth:0x1673540243E793B0e77C038D4a88448efF524DcE"
      values.getSigner:
-        "0x314d660b083675f415cCAA9c545FeedF377d1006"
+        "eth:0x314d660b083675f415cCAA9c545FeedF377d1006"
      implementationNames.0x0000000000000b07ED001607f5263D85bf28Ce4C:
-        "ERC1967Factory"
      implementationNames.0x68c56f4D88846A4Cdce966d92D92a0636baf40FE:
-        "FacetEtherBridgeV6"
      implementationNames.eth:0x0000000000000b07ED001607f5263D85bf28Ce4C:
+        "ERC1967Factory"
      implementationNames.eth:0x68c56f4D88846A4Cdce966d92D92a0636baf40FE:
+        "FacetEtherBridgeV6"
    }
```

```diff
    EOA  (0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3) {
    +++ description: None
      address:
-        "0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
+        "eth:0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
    }
```

```diff
    EOA  (0x1673540243E793B0e77C038D4a88448efF524DcE) {
    +++ description: None
      address:
-        "0x1673540243E793B0e77C038D4a88448efF524DcE"
+        "eth:0x1673540243E793B0e77C038D4a88448efF524DcE"
    }
```

```diff
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
+        "eth:0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      values.owner:
-        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      implementationNames.0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA:
-        "AddressManager"
      implementationNames.eth:0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA:
+        "AddressManager"
    }
```

```diff
    EOA  (0x314d660b083675f415cCAA9c545FeedF377d1006) {
    +++ description: None
      address:
-        "0x314d660b083675f415cCAA9c545FeedF377d1006"
+        "eth:0x314d660b083675f415cCAA9c545FeedF377d1006"
    }
```

```diff
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF) {
    +++ description: Module that allows the Safe to send Facet transactions.
      address:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
+        "eth:0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      values.facetProxyAddress:
-        "0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25"
+        "eth:0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25"
      implementationNames.0x3235AdE33cF7013f5b5A51089390396e931e6BCF:
-        "FacetSafeModule"
      implementationNames.eth:0x3235AdE33cF7013f5b5A51089390396e931e6BCF:
+        "FacetSafeModule"
    }
```

```diff
    EOA  (0x75deB70b12689e9CaeF4b316eDD04F213Af06127) {
    +++ description: None
      address:
-        "0x75deB70b12689e9CaeF4b316eDD04F213Af06127"
+        "eth:0x75deB70b12689e9CaeF4b316eDD04F213Af06127"
    }
```

```diff
    EOA  (0x77610267a344Eb39955c20908978830f61e2373C) {
    +++ description: None
      address:
-        "0x77610267a344Eb39955c20908978830f61e2373C"
+        "eth:0x77610267a344Eb39955c20908978830f61e2373C"
    }
```

```diff
    contract OptimismPortal (0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
+        "eth:0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      values.$admin:
-        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      values.$implementation:
-        "0x059249eBf6e7F1B6c7E7bFb9079f6BCd8581635E"
+        "eth:0x059249eBf6e7F1B6c7E7bFb9079f6BCd8581635E"
      values.$pastUpgrades.0.2.0:
-        "0x059249eBf6e7F1B6c7E7bFb9079f6BCd8581635E"
+        "eth:0x059249eBf6e7F1B6c7E7bFb9079f6BCd8581635E"
      values.guardian:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      values.l2Oracle:
-        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
+        "eth:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
+        "eth:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      values.systemConfig:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
+        "eth:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      implementationNames.0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD:
-        "Proxy"
      implementationNames.0x059249eBf6e7F1B6c7E7bFb9079f6BCd8581635E:
-        "OptimismPortal"
      implementationNames.eth:0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD:
+        "Proxy"
      implementationNames.eth:0x059249eBf6e7F1B6c7E7bFb9079f6BCd8581635E:
+        "OptimismPortal"
    }
```

```diff
    contract L1StandardBridge (0x8F75466D69a52EF53C7363F38834bEfC027A2909) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x8F75466D69a52EF53C7363F38834bEfC027A2909"
+        "eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      values.$admin:
-        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      values.$implementation:
-        "0x77764Bdf2B52C4B2635A73927945541B65DF74E9"
+        "eth:0x77764Bdf2B52C4B2635A73927945541B65DF74E9"
      values.admin:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      values.l2TokenBridge:
-        "0xaCde2ce9a9Bc89ED083FaA80685E2bA2c9ec72E9"
+        "eth:0xaCde2ce9a9Bc89ED083FaA80685E2bA2c9ec72E9"
      values.messenger:
-        "0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
+        "eth:0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
      values.MESSENGER:
-        "0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
+        "eth:0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
      values.OTHER_BRIDGE:
-        "0xaCde2ce9a9Bc89ED083FaA80685E2bA2c9ec72E9"
+        "eth:0xaCde2ce9a9Bc89ED083FaA80685E2bA2c9ec72E9"
      values.otherBridge:
-        "0xaCde2ce9a9Bc89ED083FaA80685E2bA2c9ec72E9"
+        "eth:0xaCde2ce9a9Bc89ED083FaA80685E2bA2c9ec72E9"
      values.superchainConfig:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
+        "eth:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      values.systemConfig:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
+        "eth:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      values.weth:
-        "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"
+        "eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"
      implementationNames.0x8F75466D69a52EF53C7363F38834bEfC027A2909:
-        "L1ChugSplashProxy"
      implementationNames.0x77764Bdf2B52C4B2635A73927945541B65DF74E9:
-        "PausedL1StandardBridge"
      implementationNames.eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x77764Bdf2B52C4B2635A73927945541B65DF74E9:
+        "PausedL1StandardBridge"
    }
```

```diff
    contract L1CrossDomainMessenger (0xa1233c2DB638D41893a101B0e9dd44cb681270E8) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
+        "eth:0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
      values.$admin:
-        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      values.$implementation:
-        "0xa711dC056C2Db08ee2Ba89be3ED504f48Bf4dbfA"
+        "eth:0xa711dC056C2Db08ee2Ba89be3ED504f48Bf4dbfA"
      values.$pastUpgrades.0.2.0:
-        "0xa711dC056C2Db08ee2Ba89be3ED504f48Bf4dbfA"
+        "eth:0xa711dC056C2Db08ee2Ba89be3ED504f48Bf4dbfA"
      values.OTHER_MESSENGER:
-        "0x0272ea8cf3572f818Bb0b00b0D3D3b33f9B4b1f6"
+        "eth:0x0272ea8cf3572f818Bb0b00b0D3D3b33f9B4b1f6"
      values.otherMessenger:
-        "0x0272ea8cf3572f818Bb0b00b0D3D3b33f9B4b1f6"
+        "eth:0x0272ea8cf3572f818Bb0b00b0D3D3b33f9B4b1f6"
      values.portal:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
+        "eth:0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      values.PORTAL:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
+        "eth:0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      values.ResolvedDelegateProxy_addressManager:
-        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
+        "eth:0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      values.superchainConfig:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
+        "eth:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      values.systemConfig:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
+        "eth:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      implementationNames.0xa1233c2DB638D41893a101B0e9dd44cb681270E8:
-        "ResolvedDelegateProxy"
      implementationNames.0xa711dC056C2Db08ee2Ba89be3ED504f48Bf4dbfA:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xa1233c2DB638D41893a101B0e9dd44cb681270E8:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0xa711dC056C2Db08ee2Ba89be3ED504f48Bf4dbfA:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract Facet Multisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525) {
    +++ description: None
      address:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x77610267a344Eb39955c20908978830f61e2373C"
+        "eth:0x77610267a344Eb39955c20908978830f61e2373C"
      values.$members.1:
-        "0xD66Cb98865181a890ffee5654fAe1D6b4D1827a7"
+        "eth:0xD66Cb98865181a890ffee5654fAe1D6b4D1827a7"
      values.$members.2:
-        "0x75deB70b12689e9CaeF4b316eDD04F213Af06127"
+        "eth:0x75deB70b12689e9CaeF4b316eDD04F213Af06127"
      values.GnosisSafe_modules.0:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
+        "eth:0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      values.GnosisSafe_modules.1:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
+        "eth:0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      implementationNames.0xb2B01DeCb6cd36E7396b78D3744482627F22C525:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e) {
    +++ description: None
      address:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
+        "eth:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      values.$admin:
-        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      values.$implementation:
-        "0x484EEcfCa1E83eA73Aa569F1cA1eBaf9316F5da3"
+        "eth:0x484EEcfCa1E83eA73Aa569F1cA1eBaf9316F5da3"
      values.$pastUpgrades.0.2.0:
-        "0x484EEcfCa1E83eA73Aa569F1cA1eBaf9316F5da3"
+        "eth:0x484EEcfCa1E83eA73Aa569F1cA1eBaf9316F5da3"
      values.batcherHash:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.batchInbox:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.disputeGameFactory:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gasPayingToken.addr_:
-        "0xFACE7fAcE7fAcE7FacE7FACE7FACe7FAcE7fACE7"
+        "eth:0xFACE7fAcE7fAcE7FacE7FACE7FACe7FAcE7fACE7"
      values.l1CrossDomainMessenger:
-        "0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
+        "eth:0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
      values.l1ERC721Bridge:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.l1StandardBridge:
-        "0x8F75466D69a52EF53C7363F38834bEfC027A2909"
+        "eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      values.optimismMintableERC20Factory:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.optimismPortal:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
+        "eth:0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      values.owner:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      values.sequencerAddress:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.sequencerInbox:
-        "0x00000000000000000000000000000000000FacE7"
+        "eth:0x00000000000000000000000000000000000FacE7"
      values.unsafeBlockSigner:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0xC1E935F25f9c1198200ec442c6F02f1A2F04534e:
-        "Proxy"
      implementationNames.0x484EEcfCa1E83eA73Aa569F1cA1eBaf9316F5da3:
-        "SystemConfig"
      implementationNames.eth:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e:
+        "Proxy"
      implementationNames.eth:0x484EEcfCa1E83eA73Aa569F1cA1eBaf9316F5da3:
+        "SystemConfig"
    }
```

```diff
    contract FacetSafeProxy (0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25) {
    +++ description: Helper of the Safe Module that allows to send Facet transactions.
      address:
-        "0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25"
+        "eth:0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25"
      implementationNames.0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25:
-        "FacetSafeProxy"
      implementationNames.eth:0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25:
+        "FacetSafeProxy"
    }
```

```diff
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
+        "eth:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      values.$admin:
-        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      values.$implementation:
-        "0xEcc75A86c91D857C6Cb8ea991F88eaE40819C6AC"
+        "eth:0xEcc75A86c91D857C6Cb8ea991F88eaE40819C6AC"
      values.$pastUpgrades.0.2.0:
-        "0xEcc75A86c91D857C6Cb8ea991F88eaE40819C6AC"
+        "eth:0xEcc75A86c91D857C6Cb8ea991F88eaE40819C6AC"
+++ severity: HIGH
      values.challenger:
-        "0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
+        "eth:0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
      values.CHALLENGER:
-        "0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
+        "eth:0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
+++ severity: HIGH
      values.proposer:
-        "0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
+        "eth:0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
      values.PROPOSER:
-        "0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
+        "eth:0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
      implementationNames.0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6:
-        "Proxy"
      implementationNames.0xEcc75A86c91D857C6Cb8ea991F88eaE40819C6AC:
-        "L2OutputOracle"
      implementationNames.eth:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6:
+        "Proxy"
      implementationNames.eth:0xEcc75A86c91D857C6Cb8ea991F88eaE40819C6AC:
+        "L2OutputOracle"
    }
```

```diff
    EOA  (0xD66Cb98865181a890ffee5654fAe1D6b4D1827a7) {
    +++ description: None
      address:
-        "0xD66Cb98865181a890ffee5654fAe1D6b4D1827a7"
+        "eth:0xD66Cb98865181a890ffee5654fAe1D6b4D1827a7"
    }
```

```diff
    contract EthscriptionsSafeModule (0xDB866fD9241cd32851Df760c1Ec536f3199B22cE) {
    +++ description: Module that allows the Safe to interact with Ethscriptions.
      address:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
+        "eth:0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      values.ethscriptionsProxyAddress:
-        "0xeEd444Fc821b866b002f30f502C53e88E15d5095"
+        "eth:0xeEd444Fc821b866b002f30f502C53e88E15d5095"
      implementationNames.0xDB866fD9241cd32851Df760c1Ec536f3199B22cE:
-        "EthscriptionsSafeModule"
      implementationNames.eth:0xDB866fD9241cd32851Df760c1Ec536f3199B22cE:
+        "EthscriptionsSafeModule"
    }
```

```diff
    contract ProxyAdmin (0xe2A3bda6CD571943DD4224d0B8872e221EB5997C) {
    +++ description: None
      address:
-        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      values.addressManager:
-        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
+        "eth:0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      values.owner:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      implementationNames.0xe2A3bda6CD571943DD4224d0B8872e221EB5997C:
-        "ProxyAdmin"
      implementationNames.eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C:
+        "ProxyAdmin"
    }
```

```diff
    contract SuperchainConfig (0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
+        "eth:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      values.$admin:
-        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      values.$implementation:
-        "0x12df0dfDb02cf4FB18d13eA133Ad9C0F9284f267"
+        "eth:0x12df0dfDb02cf4FB18d13eA133Ad9C0F9284f267"
      values.$pastUpgrades.0.2.0:
-        "0x12df0dfDb02cf4FB18d13eA133Ad9C0F9284f267"
+        "eth:0x12df0dfDb02cf4FB18d13eA133Ad9C0F9284f267"
      values.guardian:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      implementationNames.0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59:
-        "Proxy"
      implementationNames.0x12df0dfDb02cf4FB18d13eA133Ad9C0F9284f267:
-        "SuperchainConfig"
      implementationNames.eth:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59:
+        "Proxy"
      implementationNames.eth:0x12df0dfDb02cf4FB18d13eA133Ad9C0F9284f267:
+        "SuperchainConfig"
    }
```

```diff
    contract EthscriptionsSafeProxy (0xeEd444Fc821b866b002f30f502C53e88E15d5095) {
    +++ description: Helper of the Safe Module that allows to send Ethscriptions transactions.
      address:
-        "0xeEd444Fc821b866b002f30f502C53e88E15d5095"
+        "eth:0xeEd444Fc821b866b002f30f502C53e88E15d5095"
      implementationNames.0xeEd444Fc821b866b002f30f502C53e88E15d5095:
-        "EthscriptionsSafeProxy"
      implementationNames.eth:0xeEd444Fc821b866b002f30f502C53e88E15d5095:
+        "EthscriptionsSafeProxy"
    }
```

```diff
+   Status: CREATED
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C)
    +++ description: Official Facet implementation of the Ether Bridge.
```

```diff
+   Status: CREATED
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF)
    +++ description: Module that allows the Safe to send Facet transactions.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x8F75466D69a52EF53C7363F38834bEfC027A2909)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xa1233c2DB638D41893a101B0e9dd44cb681270E8)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract Facet Multisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract FacetSafeProxy (0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25)
    +++ description: Helper of the Safe Module that allows to send Facet transactions.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract EthscriptionsSafeModule (0xDB866fD9241cd32851Df760c1Ec536f3199B22cE)
    +++ description: Module that allows the Safe to interact with Ethscriptions.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xe2A3bda6CD571943DD4224d0B8872e221EB5997C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract EthscriptionsSafeProxy (0xeEd444Fc821b866b002f30f502C53e88E15d5095)
    +++ description: Helper of the Safe Module that allows to send Ethscriptions transactions.
```

Generated with discovered.json: 0xe97e41029573e01c2c917e569473ceadea2f15f9

# Diff at Fri, 04 Jul 2025 12:34:23 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@34cb32da9aba13b54692a657031c317903866c59 block: 22367347
- current block number: 22367347

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22367347 (main branch discovery), not current.

```diff
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: Official Facet implementation of the Ether Bridge.
      sourceHashes.0:
-        "0x60cd8a11d99e2d3ed98fa2bbd47ef1096acb4bc535c5520343ae45cea6436e7b"
+        "0x64951d7e399d4852270a3959b8d5a2e1cab268e252375816e78ad88ab3d971e2"
      implementationNames.0x0000000000000b07ED001607f5263D85bf28Ce4C:
-        ""
+        "ERC1967Factory"
      references:
-        [{"text":"Source Code","href":"https://github.com/vectorized/solady/blob/main/src/utils/ERC1967Factory.sol"}]
    }
```

Generated with discovered.json: 0xfef5cf3def59f7ea8f916f1ee67b3d5df3b76041

# Diff at Fri, 04 Jul 2025 12:19:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22367347
- current block number: 22367347

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22367347 (main branch discovery), not current.

```diff
    EOA  (0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
+        "eth:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      receivedPermissions.1.from:
-        "ethereum:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
+        "eth:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      receivedPermissions.2.from:
-        "ethereum:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
+        "eth:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      receivedPermissions.3.from:
-        "ethereum:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
+        "eth:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
    }
```

```diff
    EOA  (0x314d660b083675f415cCAA9c545FeedF377d1006) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x0000000000000b07ED001607f5263D85bf28Ce4C"
+        "eth:0x0000000000000b07ED001607f5263D85bf28Ce4C"
    }
```

```diff
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF) {
    +++ description: Module that allows the Safe to send Facet transactions.
      directlyReceivedPermissions.0.from:
-        "ethereum:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
    }
```

```diff
    contract Facet Multisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
+        "eth:0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.1.from:
-        "ethereum:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
+        "eth:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.2.from:
-        "ethereum:0x0000000000000b07ED001607f5263D85bf28Ce4C"
+        "eth:0x0000000000000b07ED001607f5263D85bf28Ce4C"
      receivedPermissions.3.via.0.address:
-        "ethereum:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      receivedPermissions.3.from:
-        "ethereum:0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
+        "eth:0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      receivedPermissions.4.from:
-        "ethereum:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
+        "eth:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.5.via.0.address:
-        "ethereum:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      receivedPermissions.5.from:
-        "ethereum:0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
+        "eth:0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.6.via.0.address:
-        "ethereum:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      receivedPermissions.6.from:
-        "ethereum:0x8F75466D69a52EF53C7363F38834bEfC027A2909"
+        "eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      receivedPermissions.7.via.0.address:
-        "ethereum:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      receivedPermissions.7.from:
-        "ethereum:0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
+        "eth:0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
      receivedPermissions.8.via.0.address:
-        "ethereum:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      receivedPermissions.8.from:
-        "ethereum:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
+        "eth:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.9.via.0.address:
-        "ethereum:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      receivedPermissions.9.from:
-        "ethereum:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
+        "eth:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      receivedPermissions.10.via.0.address:
-        "ethereum:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      receivedPermissions.10.from:
-        "ethereum:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
+        "eth:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "eth:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
    }
```

```diff
    contract EthscriptionsSafeModule (0xDB866fD9241cd32851Df760c1Ec536f3199B22cE) {
    +++ description: Module that allows the Safe to interact with Ethscriptions.
      directlyReceivedPermissions.0.from:
-        "ethereum:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "eth:0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
    }
```

```diff
    contract ProxyAdmin (0xe2A3bda6CD571943DD4224d0B8872e221EB5997C) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
+        "eth:0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
+        "eth:0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x8F75466D69a52EF53C7363F38834bEfC027A2909"
+        "eth:0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      directlyReceivedPermissions.3.from:
-        "ethereum:0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
+        "eth:0xa1233c2DB638D41893a101B0e9dd44cb681270E8"
      directlyReceivedPermissions.4.from:
-        "ethereum:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
+        "eth:0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
+        "eth:0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
+        "eth:0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
    }
```

Generated with discovered.json: 0xb29eb1e8d04c8ff4a7f42ebc347eb766940e1758

# Diff at Mon, 16 Jun 2025 08:41:57 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22367347
- current block number: 22367347

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22367347 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0xa1233c2DB638D41893a101B0e9dd44cb681270E8) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
    }
```

```diff
    contract Facet Multisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525) {
    +++ description: None
      receivedPermissions.10:
+        {"permission":"upgrade","from":"ethereum:0xa1233c2DB638D41893a101B0e9dd44cb681270E8","role":"admin","via":[{"address":"ethereum:0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
    }
```

```diff
    contract ProxyAdmin (0xe2A3bda6CD571943DD4224d0B8872e221EB5997C) {
    +++ description: None
      directlyReceivedPermissions.6:
+        {"permission":"upgrade","from":"ethereum:0xa1233c2DB638D41893a101B0e9dd44cb681270E8","role":"admin"}
    }
```

Generated with discovered.json: 0x141b3678f6ae01317b30a5e2b8333d4ca15eec88

# Diff at Fri, 23 May 2025 09:40:56 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22367347
- current block number: 22367347

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22367347 (main branch discovery), not current.

```diff
    EOA  (0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"propose","from":"0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6","role":".proposer"}
      receivedPermissions.2:
+        {"permission":"challenge","from":"0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6","role":".CHALLENGER"}
      receivedPermissions.1.role:
+        ".challenger"
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    EOA  (0x314d660b083675f415cCAA9c545FeedF377d1006) {
    +++ description: None
      receivedPermissions.0.role:
+        ".getSigner"
    }
```

```diff
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF) {
    +++ description: Module that allows the Safe to send Facet transactions.
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

```diff
    contract Facet Multisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525) {
    +++ description: None
      receivedPermissions.9.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.9.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.9.via:
+        [{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]
      receivedPermissions.8.from:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
+        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.from:
-        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
+        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.6.from:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
+        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.6.via:
+        [{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]
      receivedPermissions.5.permission:
-        "guard"
+        "interact"
      receivedPermissions.5.from:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
+        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.5.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.5.role:
+        ".owner"
      receivedPermissions.4.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.4.via:
-        [{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]
      receivedPermissions.4.role:
+        ".guardian"
      receivedPermissions.3.permission:
-        "interact"
+        "guard"
      receivedPermissions.3.from:
-        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
+        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.3.description:
-        "set and change address mappings."
      receivedPermissions.3.via:
-        [{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]
      receivedPermissions.3.role:
+        ".guardian"
      receivedPermissions.2.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.2.from:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
+        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
      receivedPermissions.2.via:
-        [{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]
      receivedPermissions.2.description:
+        "can withdraw all funds from the bridge."
      receivedPermissions.2.role:
+        ".getAdmin"
      receivedPermissions.1.from:
-        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
+        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      receivedPermissions.1.description:
-        "can withdraw all funds from the bridge."
+        "set and change address mappings."
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.1.via:
+        [{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]
      receivedPermissions.0.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract EthscriptionsSafeModule (0xDB866fD9241cd32851Df760c1Ec536f3199B22cE) {
    +++ description: Module that allows the Safe to interact with Ethscriptions.
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

```diff
    contract ProxyAdmin (0xe2A3bda6CD571943DD4224d0B8872e221EB5997C) {
    +++ description: None
      directlyReceivedPermissions.5.role:
+        "admin"
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.2.from:
-        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
+        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      directlyReceivedPermissions.2.description:
-        "set and change address mappings."
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.1.from:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
+        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      directlyReceivedPermissions.1.description:
+        "set and change address mappings."
      directlyReceivedPermissions.1.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".$admin"
    }
```

Generated with discovered.json: 0x87742a143bf4434a14ffd02b9b40b74f87f832a6

# Diff at Tue, 29 Apr 2025 09:37:25 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22367347
- current block number: 22367347

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22367347 (main branch discovery), not current.

```diff
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: Official Facet implementation of the Ether Bridge.
      issuedPermissions:
-        [{"permission":"interact","to":"0x314d660b083675f415cCAA9c545FeedF377d1006","description":"can sign arbitrary withdrawals for users.","via":[]},{"permission":"interact","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","description":"can withdraw all funds from the bridge.","via":[]}]
    }
```

```diff
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","description":"set and change address mappings.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}]
    }
```

```diff
    contract OptimismPortal (0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[]},{"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}]
    }
```

```diff
    contract L1StandardBridge (0x8F75466D69a52EF53C7363F38834bEfC027A2909) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}]
    }
```

```diff
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"interact","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}]
    }
```

```diff
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3","via":[]},{"permission":"propose","to":"0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3","via":[]},{"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}]
    }
```

```diff
    contract SuperchainConfig (0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[]},{"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}]
    }
```

Generated with discovered.json: 0x926c4d2f5698bb4222321f1584ab501ec4224c67

# Diff at Mon, 28 Apr 2025 11:45:15 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@640aad31846aa48203969768d234f58dfd9896e5 block: 21678827
- current block number: 22367347

## Description

config related (due to canActIndependently fix we merged).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21678827 (main branch discovery), not current.

```diff
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: Official Facet implementation of the Ether Bridge.
      issuedPermissions.3:
-        {"permission":"interact","to":"0x314d660b083675f415cCAA9c545FeedF377d1006","description":"can sign arbitrary withdrawals for users.","via":[]}
      issuedPermissions.2:
-        {"permission":"interact","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","description":"can withdraw all funds from the bridge.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.1.to:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "0x314d660b083675f415cCAA9c545FeedF377d1006"
      issuedPermissions.1.description:
-        "can withdraw all funds from the bridge."
+        "can sign arbitrary withdrawals for users."
      issuedPermissions.0.to:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.0.via.0:
-        {"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}
    }
```

```diff
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.2:
-        {"permission":"interact","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","description":"set and change address mappings.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.1:
-        {"permission":"interact","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","description":"set and change address mappings.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
    }
```

```diff
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF) {
    +++ description: Module that allows the Safe to send Facet transactions.
      receivedPermissions:
-        [{"permission":"guard","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"guard","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0x0000000000000b07ED001607f5263D85bf28Ce4C","description":"can withdraw all funds from the bridge.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA","description":"set and change address mappings.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8F75466D69a52EF53C7363F38834bEfC027A2909","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}]
    }
```

```diff
    contract OptimismPortal (0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.5:
-        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.4:
-        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
-        {"permission":"guard","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.2:
-        {"permission":"guard","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.1.via.0:
-        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.0.permission:
-        "guard"
+        "upgrade"
      issuedPermissions.0.to:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.0.via.0.address:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
    }
```

```diff
    contract L1StandardBridge (0x8F75466D69a52EF53C7363F38834bEfC027A2909) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.2:
-        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.1:
-        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
    }
```

```diff
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e) {
    +++ description: None
      issuedPermissions.5:
-        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.4:
-        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
-        {"permission":"interact","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.2:
-        {"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.1.permission:
-        "interact"
+        "upgrade"
      issuedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      issuedPermissions.1.via.0:
+        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.0.to:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.0.via.0:
-        {"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}
    }
```

```diff
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.4:
-        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
-        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
    }
```

```diff
    contract EthscriptionsSafeModule (0xDB866fD9241cd32851Df760c1Ec536f3199B22cE) {
    +++ description: Module that allows the Safe to interact with Ethscriptions.
      receivedPermissions:
-        [{"permission":"guard","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"guard","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0x0000000000000b07ED001607f5263D85bf28Ce4C","description":"can withdraw all funds from the bridge.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA","description":"set and change address mappings.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8F75466D69a52EF53C7363F38834bEfC027A2909","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}]
    }
```

```diff
    contract SuperchainConfig (0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.5:
-        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.4:
-        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
-        {"permission":"guard","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.2:
-        {"permission":"guard","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.1.via.0:
-        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.0.permission:
-        "guard"
+        "upgrade"
      issuedPermissions.0.to:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.0.via.0.address:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
    }
```

Generated with discovered.json: 0x1ea898dbb324cfa9d057c692df12b622e2695b46

# Diff at Thu, 10 Apr 2025 14:42:27 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 21678827
- current block number: 21678827

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21678827 (main branch discovery), not current.

```diff
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: Official Facet implementation of the Ether Bridge.
      displayName:
-        "FacetEtherBridge"
      issuedPermissions.3:
+        {"permission":"interact","to":"0x314d660b083675f415cCAA9c545FeedF377d1006","description":"can sign arbitrary withdrawals for users.","via":[]}
      issuedPermissions.2:
+        {"permission":"interact","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","description":"can withdraw all funds from the bridge.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.1.to:
-        "0x314d660b083675f415cCAA9c545FeedF377d1006"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.1.description:
-        "can sign arbitrary withdrawals for users."
+        "can withdraw all funds from the bridge."
      issuedPermissions.0.to:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.0.via.0:
+        {"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}
    }
```

```diff
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.2:
+        {"permission":"interact","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","description":"set and change address mappings.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.1:
+        {"permission":"interact","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","description":"set and change address mappings.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
    }
```

```diff
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF) {
    +++ description: Module that allows the Safe to send Facet transactions.
      receivedPermissions:
+        [{"permission":"guard","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"guard","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0x0000000000000b07ED001607f5263D85bf28Ce4C","description":"can withdraw all funds from the bridge.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA","description":"set and change address mappings.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8F75466D69a52EF53C7363F38834bEfC027A2909","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}]
    }
```

```diff
    contract OptimismPortal (0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.5:
+        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.4:
+        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
+        {"permission":"guard","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.2:
+        {"permission":"guard","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[]}
      issuedPermissions.1.permission:
-        "guard"
+        "upgrade"
      issuedPermissions.1.via.0:
+        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.to:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.0.via.0.address:
-        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
    }
```

```diff
    contract L1StandardBridge (0x8F75466D69a52EF53C7363F38834bEfC027A2909) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.2:
+        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
    }
```

```diff
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e) {
    +++ description: None
      displayName:
-        "SystemConfig_facet"
      issuedPermissions.5:
+        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.4:
+        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
+        {"permission":"interact","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.2:
+        {"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.1.via.0:
-        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.1.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      issuedPermissions.0.to:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.0.via.0:
+        {"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}
    }
```

```diff
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.4:
+        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
+        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
    }
```

```diff
    contract EthscriptionsSafeModule (0xDB866fD9241cd32851Df760c1Ec536f3199B22cE) {
    +++ description: Module that allows the Safe to interact with Ethscriptions.
      receivedPermissions:
+        [{"permission":"guard","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"guard","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0x0000000000000b07ED001607f5263D85bf28Ce4C","description":"can withdraw all funds from the bridge.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA","description":"set and change address mappings.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"interact","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8F75466D69a52EF53C7363F38834bEfC027A2909","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}]
    }
```

```diff
    contract SuperchainConfig (0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.5:
+        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.4:
+        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
+        {"permission":"guard","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.2:
+        {"permission":"guard","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[]}
      issuedPermissions.1.permission:
-        "guard"
+        "upgrade"
      issuedPermissions.1.via.0:
+        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.to:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.0.via.0.address:
-        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
    }
```

Generated with discovered.json: 0xc219cca3f6dab70a9bb3826599568a00f9ae57f2

# Diff at Thu, 27 Mar 2025 11:14:19 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21678827
- current block number: 21678827

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21678827 (main branch discovery), not current.

```diff
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x8481d2dd63d394f674ee86f2597c72707b2d0377

# Diff at Wed, 19 Mar 2025 13:04:40 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21678827
- current block number: 21678827

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21678827 (main branch discovery), not current.

```diff
    contract undefined (0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0xa69feb0928c371cfca9b9ebf0870afe592f5c8cc

# Diff at Tue, 18 Mar 2025 08:12:45 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 21678827
- current block number: 21678827

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21678827 (main branch discovery), not current.

```diff
    contract Facet Multisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525) {
    +++ description: None
      name:
-        "FacetMultisig"
+        "Facet Multisig"
    }
```

Generated with discovered.json: 0xb5f13dfa0dff0f30a70ecc0a71d79f4ec65ca876

# Diff at Tue, 04 Mar 2025 10:39:09 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21678827
- current block number: 21678827

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21678827 (main branch discovery), not current.

```diff
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: Official Facet implementation of the Ether Bridge.
      sinceBlock:
+        21444055
    }
```

```diff
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        21373904
    }
```

```diff
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF) {
    +++ description: Module that allows the Safe to send Facet transactions.
      sinceBlock:
+        21352215
    }
```

```diff
    contract OptimismPortal (0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        21373911
    }
```

```diff
    contract L1StandardBridge (0x8F75466D69a52EF53C7363F38834bEfC027A2909) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        21373913
    }
```

```diff
    contract L1CrossDomainMessenger (0xa1233c2DB638D41893a101B0e9dd44cb681270E8) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        21373914
    }
```

```diff
    contract FacetMultisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525) {
    +++ description: None
      sinceBlock:
+        18663532
    }
```

```diff
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e) {
    +++ description: None
      sinceBlock:
+        21373912
    }
```

```diff
    contract FacetSafeProxy (0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25) {
    +++ description: Helper of the Safe Module that allows to send Facet transactions.
      sinceBlock:
+        21352209
    }
```

```diff
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        21373915
    }
```

```diff
    contract EthscriptionsSafeModule (0xDB866fD9241cd32851Df760c1Ec536f3199B22cE) {
    +++ description: Module that allows the Safe to interact with Ethscriptions.
      sinceBlock:
+        18393837
    }
```

```diff
    contract ProxyAdmin (0xe2A3bda6CD571943DD4224d0B8872e221EB5997C) {
    +++ description: None
      sinceBlock:
+        21373905
    }
```

```diff
    contract SuperchainConfig (0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        21373908
    }
```

```diff
    contract EthscriptionsSafeProxy (0xeEd444Fc821b866b002f30f502C53e88E15d5095) {
    +++ description: Helper of the Safe Module that allows to send Ethscriptions transactions.
      sinceBlock:
+        18393830
    }
```

Generated with discovered.json: 0x6c81269772f20a029b98c2f78f08de8a0b8c2032

# Diff at Wed, 26 Feb 2025 10:32:35 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21678827
- current block number: 21678827

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21678827 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1StandardBridge (0x8F75466D69a52EF53C7363F38834bEfC027A2909) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1CrossDomainMessenger (0xa1233c2DB638D41893a101B0e9dd44cb681270E8) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e) {
    +++ description: None
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SuperchainConfig (0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

Generated with discovered.json: 0x41f94d5c689a8487e1281d398ae43f9f42309acd

# Diff at Fri, 21 Feb 2025 14:06:50 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21678827
- current block number: 21678827

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21678827 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x4afe078dadcf17cb242c6f1bff37ef99d6daabf1

# Diff at Tue, 04 Feb 2025 12:31:25 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21678827
- current block number: 21678827

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21678827 (main branch discovery), not current.

```diff
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: Official Facet implementation of the Ether Bridge.
      issuedPermissions.1.permission:
-        "configure"
+        "interact"
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract FacetMultisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525) {
    +++ description: None
      receivedPermissions.4.permission:
-        "guard"
+        "interact"
      receivedPermissions.4.from:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
+        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.4.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.from:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
+        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      receivedPermissions.3.description:
+        "set and change address mappings."
      receivedPermissions.3.via:
+        [{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]
      receivedPermissions.2.permission:
-        "configure"
+        "interact"
      receivedPermissions.2.from:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
+        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
      receivedPermissions.2.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
+        "can withdraw all funds from the bridge."
      receivedPermissions.1.permission:
-        "configure"
+        "guard"
      receivedPermissions.1.from:
-        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
+        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.1.description:
-        "set and change address mappings."
      receivedPermissions.1.via:
-        [{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]
      receivedPermissions.0.permission:
-        "configure"
+        "guard"
      receivedPermissions.0.from:
-        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
+        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.0.description:
-        "can withdraw all funds from the bridge."
    }
```

```diff
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e) {
    +++ description: None
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ProxyAdmin (0xe2A3bda6CD571943DD4224d0B8872e221EB5997C) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x24304eef943273ff60a79585b7cc8e34165b60ec

# Diff at Fri, 31 Jan 2025 11:10:06 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@84b1296dd423a2ef9361874d922cd6911109ba10 block: 21678827
- current block number: 21678827

## Description

Discovery rerun on the same block number with only config-related changes.

FacetSafeModule and EthscriptionsSafeModule where configured as 
`canActIndependently: false` because they don't give ability to
act on behalf on the GnosisSafe.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21678827 (main branch discovery), not current.

```diff
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: Official Facet implementation of the Ether Bridge.
      issuedPermissions.3:
-        {"permission":"configure","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","description":"can withdraw all funds from the bridge.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.2:
-        {"permission":"configure","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","description":"can withdraw all funds from the bridge.","via":[]}
      issuedPermissions.1.to:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.1.via.0:
-        {"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}
    }
```

```diff
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.2:
-        {"permission":"configure","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","description":"set and change address mappings.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.1:
-        {"permission":"configure","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","description":"set and change address mappings.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.0.to:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.0.via.1:
-        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.0.via.0.address:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
    }
```

```diff
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF) {
    +++ description: Module that allows the Safe to send Facet transactions.
      receivedPermissions:
-        [{"permission":"configure","from":"0x0000000000000b07ED001607f5263D85bf28Ce4C","description":"can withdraw all funds from the bridge.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"configure","from":"0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA","description":"set and change address mappings.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"configure","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"guard","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"guard","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8F75466D69a52EF53C7363F38834bEfC027A2909","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}]
    }
```

```diff
    contract OptimismPortal (0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.5:
-        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.4:
-        {"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
-        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.2:
-        {"permission":"guard","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.1.permission:
-        "guard"
+        "upgrade"
      issuedPermissions.1.via.0:
+        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.0.to:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.0.via.0:
-        {"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}
    }
```

```diff
    contract L1StandardBridge (0x8F75466D69a52EF53C7363F38834bEfC027A2909) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.2:
-        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.1:
-        {"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.0.to:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.0.via.1:
-        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.0.via.0.address:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
    }
```

```diff
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e) {
    +++ description: None
      issuedPermissions.5:
-        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.4:
-        {"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
-        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.2:
-        {"permission":"configure","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.1.permission:
-        "configure"
+        "upgrade"
      issuedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      issuedPermissions.1.via.0:
+        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.0.to:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.0.via.0:
-        {"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}
    }
```

```diff
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.4:
-        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
-        {"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.2.to:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.2.via.1:
-        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.2.via.0.address:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
+        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
    }
```

```diff
    contract EthscriptionsSafeModule (0xDB866fD9241cd32851Df760c1Ec536f3199B22cE) {
    +++ description: Module that allows the Safe to interact with Ethscriptions.
      receivedPermissions:
-        [{"permission":"configure","from":"0x0000000000000b07ED001607f5263D85bf28Ce4C","description":"can withdraw all funds from the bridge.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"configure","from":"0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA","description":"set and change address mappings.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"configure","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"guard","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"guard","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0x8F75466D69a52EF53C7363F38834bEfC027A2909","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xC1E935F25f9c1198200ec442c6F02f1A2F04534e","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]},{"permission":"upgrade","from":"0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"},{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}]
    }
```

```diff
    contract SuperchainConfig (0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.5:
-        {"permission":"upgrade","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.4:
-        {"permission":"upgrade","to":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525","via":[{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.3:
-        {"permission":"upgrade","to":"0x3235AdE33cF7013f5b5A51089390396e931e6BCF","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"},{"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}]}
      issuedPermissions.2:
-        {"permission":"guard","to":"0xDB866fD9241cd32851Df760c1Ec536f3199B22cE","via":[{"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}]}
      issuedPermissions.1.permission:
-        "guard"
+        "upgrade"
      issuedPermissions.1.via.0:
+        {"address":"0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"}
      issuedPermissions.0.to:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.0.via.0:
-        {"address":"0xb2B01DeCb6cd36E7396b78D3744482627F22C525"}
    }
```

Generated with discovered.json: 0x06121f91c74b17d2d316163c82d731d1d87cab80

# Diff at Wed, 22 Jan 2025 08:28:09 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae0363af45e5c1f3ac9d68ef4ce62fdaada6de1c block: 21543602
- current block number: 21678827

## Description

One line FacetEtherBridgeV6 upgrade: The gas limit for `bridgeAndCall()` transactions is now hardcoded to 50M.

## Watched changes

```diff
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: Official Facet implementation of the Ether Bridge.
      sourceHashes.1:
-        "0xc6fc9d901cf59527db2a86ff96ebd61f6a469b56100f1a94498e2f068a91f50b"
+        "0xd5a977325a2b053491581c54141a59a425e2fe510cdfa1cd3b85ab45ca437a7e"
      values.$implementation:
-        "0x100524b68fe88035623F1309Bb3Db9b64e924724"
+        "0x68c56f4D88846A4Cdce966d92D92a0636baf40FE"
    }
```

## Source code changes

```diff
.../FacetEtherBridgeV6/FacetEtherBridgeV6.sol                         | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
```

Generated with discovered.json: 0x732c7bdb83433619e72a9fa0358b5253b3484ac0

# Diff at Mon, 20 Jan 2025 11:09:30 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21543602
- current block number: 21543602

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21543602 (main branch discovery), not current.

```diff
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: Official Facet implementation of the Ether Bridge.
      issuedPermissions.3.target:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.3.via.0.delay:
-        0
      issuedPermissions.3.via.0.description:
-        "can withdraw all funds from the bridge."
      issuedPermissions.3.to:
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.3.description:
+        "can withdraw all funds from the bridge."
      issuedPermissions.2.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.2.to:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.2.description:
+        "can withdraw all funds from the bridge."
      issuedPermissions.1.target:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.via.0.description:
-        "can withdraw all funds from the bridge."
      issuedPermissions.1.to:
+        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.1.description:
+        "can withdraw all funds from the bridge."
      issuedPermissions.0.target:
-        "0x314d660b083675f415cCAA9c545FeedF377d1006"
      issuedPermissions.0.to:
+        "0x314d660b083675f415cCAA9c545FeedF377d1006"
      issuedPermissions.0.description:
+        "can sign arbitrary withdrawals for users."
    }
```

```diff
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.2.target:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.2.via.1.delay:
-        0
      issuedPermissions.2.via.1.description:
-        "set and change address mappings."
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.2.description:
+        "set and change address mappings."
      issuedPermissions.1.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.via.0.description:
-        "set and change address mappings."
      issuedPermissions.1.to:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.1.description:
+        "set and change address mappings."
      issuedPermissions.0.target:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.1.description:
-        "set and change address mappings."
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF) {
    +++ description: Module that allows the Safe to send Facet transactions.
      receivedPermissions.9.target:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.9.from:
+        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.8.target:
-        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      receivedPermissions.8.from:
+        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      receivedPermissions.7.target:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.7.from:
+        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.6.target:
-        "0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      receivedPermissions.6.from:
+        "0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      receivedPermissions.5.target:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.5.from:
+        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.4.target:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.4.from:
+        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.3.target:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.3.from:
+        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.2.target:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.2.from:
+        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.1.target:
-        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      receivedPermissions.1.from:
+        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      receivedPermissions.0.target:
-        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
      receivedPermissions.0.from:
+        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
      directlyReceivedPermissions.0.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      directlyReceivedPermissions.0.from:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
    }
```

```diff
    contract OptimismPortal (0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.5.target:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.5.via.1.delay:
-        0
      issuedPermissions.5.via.0.delay:
-        0
      issuedPermissions.5.to:
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.4.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.4.via.0.delay:
-        0
      issuedPermissions.4.to:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.3.target:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.3.via.1.delay:
-        0
      issuedPermissions.3.via.0.delay:
-        0
      issuedPermissions.3.to:
+        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.2.target:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.1.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.1.to:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.0.target:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
    }
```

```diff
    contract L1StandardBridge (0x8F75466D69a52EF53C7363F38834bEfC027A2909) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.2.target:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.2.via.1.delay:
-        0
      issuedPermissions.2.via.1.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.2.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.1.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.1.to:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.1.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.target:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.1.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract FacetMultisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525) {
    +++ description: None
      receivedPermissions.9.target:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.9.from:
+        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.8.target:
-        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      receivedPermissions.8.from:
+        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      receivedPermissions.7.target:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.7.from:
+        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.6.target:
-        "0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      receivedPermissions.6.from:
+        "0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      receivedPermissions.5.target:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.5.from:
+        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.4.target:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.4.from:
+        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.3.target:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.3.from:
+        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.2.target:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.2.from:
+        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.1.target:
-        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      receivedPermissions.1.from:
+        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      receivedPermissions.0.target:
-        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
      receivedPermissions.0.from:
+        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
      directlyReceivedPermissions.0.target:
-        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
      directlyReceivedPermissions.0.from:
+        "0xe2A3bda6CD571943DD4224d0B8872e221EB5997C"
    }
```

```diff
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e) {
    +++ description: None
      issuedPermissions.5.target:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.5.via.1.delay:
-        0
      issuedPermissions.5.via.0.delay:
-        0
      issuedPermissions.5.to:
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.4.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.4.via.0.delay:
-        0
      issuedPermissions.4.to:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.3.target:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.3.via.1.delay:
-        0
      issuedPermissions.3.via.0.delay:
-        0
      issuedPermissions.3.to:
+        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.2.target:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.via.0.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      issuedPermissions.2.to:
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.2.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      issuedPermissions.1.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.1.to:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.1.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      issuedPermissions.0.target:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      issuedPermissions.0.to:
+        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.4.target:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.4.via.1.delay:
-        0
      issuedPermissions.4.via.0.delay:
-        0
      issuedPermissions.4.to:
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.3.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.3.via.0.delay:
-        0
      issuedPermissions.3.to:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.2.target:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.2.via.1.delay:
-        0
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.1.target:
-        "0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
      issuedPermissions.1.to:
+        "0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
      issuedPermissions.0.target:
-        "0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
      issuedPermissions.0.to:
+        "0x034B0a32395D15C0F63F3e88931Bf7e1D9627eE3"
    }
```

```diff
    contract EthscriptionsSafeModule (0xDB866fD9241cd32851Df760c1Ec536f3199B22cE) {
    +++ description: Module that allows the Safe to interact with Ethscriptions.
      receivedPermissions.9.target:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.9.from:
+        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.8.target:
-        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      receivedPermissions.8.from:
+        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      receivedPermissions.7.target:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.7.from:
+        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.6.target:
-        "0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      receivedPermissions.6.from:
+        "0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      receivedPermissions.5.target:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.5.from:
+        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.4.target:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.4.from:
+        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      receivedPermissions.3.target:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.3.from:
+        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      receivedPermissions.2.target:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.2.from:
+        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      receivedPermissions.1.target:
-        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      receivedPermissions.1.from:
+        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      receivedPermissions.0.target:
-        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
      receivedPermissions.0.from:
+        "0x0000000000000b07ED001607f5263D85bf28Ce4C"
      directlyReceivedPermissions.0.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      directlyReceivedPermissions.0.from:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
    }
```

```diff
    contract ProxyAdmin (0xe2A3bda6CD571943DD4224d0B8872e221EB5997C) {
    +++ description: None
      directlyReceivedPermissions.5.target:
-        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      directlyReceivedPermissions.5.from:
+        "0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59"
      directlyReceivedPermissions.4.target:
-        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      directlyReceivedPermissions.4.from:
+        "0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6"
      directlyReceivedPermissions.3.target:
-        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      directlyReceivedPermissions.3.from:
+        "0xC1E935F25f9c1198200ec442c6F02f1A2F04534e"
      directlyReceivedPermissions.2.target:
-        "0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      directlyReceivedPermissions.2.from:
+        "0x8F75466D69a52EF53C7363F38834bEfC027A2909"
      directlyReceivedPermissions.1.target:
-        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      directlyReceivedPermissions.1.from:
+        "0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD"
      directlyReceivedPermissions.0.target:
-        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
      directlyReceivedPermissions.0.from:
+        "0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA"
    }
```

```diff
    contract SuperchainConfig (0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.5.target:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.5.via.1.delay:
-        0
      issuedPermissions.5.via.0.delay:
-        0
      issuedPermissions.5.to:
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.4.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.4.via.0.delay:
-        0
      issuedPermissions.4.to:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.3.target:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.3.via.1.delay:
-        0
      issuedPermissions.3.via.0.delay:
-        0
      issuedPermissions.3.to:
+        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.2.target:
-        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0xDB866fD9241cd32851Df760c1Ec536f3199B22cE"
      issuedPermissions.1.target:
-        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.1.to:
+        "0xb2B01DeCb6cd36E7396b78D3744482627F22C525"
      issuedPermissions.0.target:
-        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x3235AdE33cF7013f5b5A51089390396e931e6BCF"
    }
```

Generated with discovered.json: 0xc5c0fbf6903a5b99ee13df0f77e50e974248d361

# Diff at Fri, 10 Jan 2025 15:23:51 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@13c134b0211f75779d58c36868cbda90565479ce block: 21543602
- current block number: 21543602

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21543602 (main branch discovery), not current.

```diff
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C) {
    +++ description: Official Facet implementation of the Ether Bridge.
      unverified:
-        true
      sourceHashes:
+        ["0x60cd8a11d99e2d3ed98fa2bbd47ef1096acb4bc535c5520343ae45cea6436e7b","0xc6fc9d901cf59527db2a86ff96ebd61f6a469b56100f1a94498e2f068a91f50b"]
      references:
+        [{"text":"Source Code","href":"https://github.com/vectorized/solady/blob/main/src/utils/ERC1967Factory.sol"}]
    }
```

```diff
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e) {
    +++ description: None
      displayName:
+        "SystemConfig_facet"
    }
```

Generated with discovered.json: 0x7cf027e6e1d79c780e4032052354bca1a07a911b

# Diff at Wed, 08 Jan 2025 09:39:07 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@3870091bac574174d64874eed9f76e846e3c3c9e block: 21543602
- current block number: 21543602

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21543602 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x8F75466D69a52EF53C7363F38834bEfC027A2909) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0x54e0eea976975dbaf70c242572171682ad00ba8a

# Diff at Fri, 03 Jan 2025 11:17:26 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 21543602

## Description

Initial discovery.

## Initial discovery

```diff
+   Status: CREATED
    contract FacetEtherBridgeV6 (0x0000000000000b07ED001607f5263D85bf28Ce4C)
    +++ description: Official Facet implementation of the Ether Bridge.
```

```diff
+   Status: CREATED
    contract AddressManager (0x2D96455AAbb3206f77E7CdC8E4E5c29F76FD33aA)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract FacetSafeModule (0x3235AdE33cF7013f5b5A51089390396e931e6BCF)
    +++ description: Module that allows the Safe to send Facet transactions.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x8649Db4A287413567E8dc0EBe1dd62ee02B71eDD)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x8F75466D69a52EF53C7363F38834bEfC027A2909)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xa1233c2DB638D41893a101B0e9dd44cb681270E8)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract FacetMultisig (0xb2B01DeCb6cd36E7396b78D3744482627F22C525)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0xC1E935F25f9c1198200ec442c6F02f1A2F04534e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract FacetSafeProxy (0xC9F2d55C56Ef9fE4262c4d5b48d8032241AF4d25)
    +++ description: Helper of the Safe Module that allows to send Facet transactions.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xD1e4cf142fDf7688A9f7734A5eE74d079696C5A6)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract EthscriptionsSafeModule (0xDB866fD9241cd32851Df760c1Ec536f3199B22cE)
    +++ description: Module that allows the Safe to interact with Ethscriptions.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xe2A3bda6CD571943DD4224d0B8872e221EB5997C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xec3a1bd0B6d435Fe8A6e0de728AE87229176EA59)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract EthscriptionsSafeProxy (0xeEd444Fc821b866b002f30f502C53e88E15d5095)
    +++ description: Helper of the Safe Module that allows to send Ethscriptions transactions.
```

