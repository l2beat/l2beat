Generated with discovered.json: 0x34ab7524873284a190e01742bb9ac7d4805ee8e8

# Diff at Mon, 14 Dec 2026 17:53:15 GMT:

- id: 280f4e38
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1793093365
- current timestamp: 1793093365

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793093365 (main branch discovery), not current.

```diff
    contract SimulateTxAccessor_v1_5_0 (eth:0x07EfA797c55B5DdE3698d876b277aBb6B893654C) [safe/SimulateTxAccessor] {
    +++ description: Library that Safe tooling delegatecalls from an account to simulate a transaction and estimate its gas.
      values.$bytecodeAddresses:
+        ["eth:0x07EfA797c55B5DdE3698d876b277aBb6B893654C"]
    }
```

```diff
    contract SafeProxyFactory_v1_5_0 (eth:0x14F2982D601c9458F93bd70B218933A6f8165e7b) [safe/SafeProxyFactory] {
    +++ description: Deploys Safe accounts as proxies and, when given setup data, sets them up in the same transaction. A proxy deployed without it can be set up by anyone, and the first to do so chooses its owners. The factory has no owner and no control over the accounts it created.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MultiSend_v1_5_0 (eth:0x218543288004CD07832472D464648173c77D7eB7) [safe/MultiSend] {
    +++ description: Library that Safe accounts delegatecall to execute a batch of transactions, each a call or a delegatecall.
      values.$bytecodeAddresses:
+        ["eth:0x218543288004CD07832472D464648173c77D7eB7"]
    }
```

```diff
    contract SafeL2_v1_4_1 (eth:0x29fcB43b46531BcA003ddC8FCB67FFE91900C762) [GnosisSafe] {
    +++ description: Same as the v1.4.1 implementation, but it also emits an event for every executed transaction, for indexing on chains without transaction tracing.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract CreateCall_v1_5_0 (eth:0x2Ef5ECfbea521449E4De05EDB1ce63B75eDA90B4) [safe/CreateCall] {
    +++ description: Library that Safe accounts delegatecall to deploy contracts with CREATE or CREATE2.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MultiSend_v1_4_1 (eth:0x38869bf66a61cF6bDB996A6aE40D5853Fd43B526) [safe/MultiSend] {
    +++ description: Library that Safe accounts delegatecall to execute a batch of transactions, each a call or a delegatecall.
      values.$bytecodeAddresses:
+        ["eth:0x38869bf66a61cF6bDB996A6aE40D5853Fd43B526"]
    }
```

```diff
    contract SimulateTxAccessor_v1_4_1 (eth:0x3d4BA2E0884aa488718476ca2FB8Efc291A46199) [safe/SimulateTxAccessor] {
    +++ description: Library that Safe tooling delegatecalls from an account to simulate a transaction and estimate its gas.
      values.$bytecodeAddresses:
+        ["eth:0x3d4BA2E0884aa488718476ca2FB8Efc291A46199"]
    }
```

```diff
    contract GnosisSafeL2 (eth:0x3E5c63644E683549055b9Be8653de26E0B4CD36E) [GnosisSafe] {
    +++ description: Same as the v1.3.0 implementation, but it also emits an event for every executed transaction, for indexing on chains without transaction tracing.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract CompatibilityFallbackHandler_v1_5_0 (eth:0x3EfCBb83A4A7AfcB4F68D501E2c2203a38be77f4) [safe/CompatibilityFallbackHandler] {
    +++ description: Default fallback handler for Safe accounts: lets them receive ERC-721, ERC-1155 and ERC-777 tokens and answer EIP-1271 signature checks. It has no owner and no state.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MultiSendCallOnly_v1_3_0 (eth:0x40A2aCCbd92BCA938b02010E17A5b8929b49130D) [safe/MultiSendCallOnly] {
    +++ description: Like MultiSend, but the batch can only contain regular calls.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Safe_v1_4_1 (eth:0x41675C099F32341bf84BFc5382aF534df5C7461a) [GnosisSafe] {
    +++ description: Implementation of Safe v1.4.1 multisig accounts, which are proxies that delegatecall it. Accounts have M-of-N owners and optional modules, guard and fallback handler. Immutable and ownerless; it locks itself at deployment.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SafeProxyFactory_v1_4_1 (eth:0x4e1DCf7AD4e460CfD30791CCC4F9c8a4f820ec67) [safe/SafeProxyFactory] {
    +++ description: Deploys Safe accounts as proxies and, when given setup data, sets them up in the same transaction. A proxy deployed without it can be set up by anyone, and the first to do so chooses its owners. The factory has no owner and no control over the accounts it created.
      values.$bytecodeAddresses:
+        ["eth:0x696E676c65746f6e20616464726573732070726F"]
    }
```

```diff
    contract SignMessageLib_v1_5_0 (eth:0x4FfeF8222648872B3dE295Ba1e49110E61f5b5aa) [safe/SignMessageLib] {
    +++ description: Library that Safe accounts delegatecall to mark a message as signed for EIP-1271 checks.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SimulateTxAccessor_v1_3_0 (eth:0x59AD6735bCd8152B84860Cb256dD9e96b85F69Da) [safe/SimulateTxAccessor] {
    +++ description: Library that Safe tooling delegatecalls from an account to simulate a transaction and estimate its gas.
      values.$bytecodeAddresses:
+        ["eth:0x59AD6735bCd8152B84860Cb256dD9e96b85F69Da"]
    }
```

```diff
    contract CreateCall_v1_3_0 (eth:0x7cbB62EaA69F79e6873cD1ecB2392971036cFAa4) [safe/CreateCall] {
    +++ description: Library that Safe accounts delegatecall to deploy contracts with CREATE or CREATE2.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MultiSendCallOnly_v1_4_1 (eth:0x9641d764fc13c8B624c04430C7356C1C7C8102e2) [safe/MultiSendCallOnly] {
    +++ description: Like MultiSend, but the batch can only contain regular calls.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract CreateCall_v1_4_1 (eth:0x9b35Af71d77eaf8d7e40252370304687390A1A52) [safe/CreateCall] {
    +++ description: Library that Safe accounts delegatecall to deploy contracts with CREATE or CREATE2.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MultiSend_v1_3_0 (eth:0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761) [safe/MultiSend] {
    +++ description: Library that Safe accounts delegatecall to execute a batch of transactions, each a call or a delegatecall.
      values.$bytecodeAddresses:
+        ["eth:0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761"]
    }
```

```diff
    contract SignMessageLib_v1_3_0 (eth:0xA65387F16B013cf2Af4605Ad8aA5ec25a2cbA3a2) [safe/SignMessageLib] {
    +++ description: Library that Safe accounts delegatecall to mark a message as signed for EIP-1271 checks.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract GnosisSafeProxyFactory (eth:0xa6B71E26C5e0845f74c812102Ca7114b6a896AB2) [safe/SafeProxyFactory] {
    +++ description: Deploys Safe accounts as proxies and, when given setup data, sets them up in the same transaction. A proxy deployed without it can be set up by anyone, and the first to do so chooses its owners. The factory has no owner and no control over the accounts it created.
      values.$bytecodeAddresses:
+        ["eth:0x696E676c65746f6e20616464726573732070726F"]
    }
```

```diff
    contract MultiSendCallOnly_v1_5_0 (eth:0xA83c336B20401Af773B6219BA5027174338D1836) [safe/MultiSendCallOnly] {
    +++ description: Like MultiSend, but the batch can only contain regular calls.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SignMessageLib_v1_4_1 (eth:0xd53cd0aB83D845Ac265BE939c57F53AD838012c9) [safe/SignMessageLib] {
    +++ description: Library that Safe accounts delegatecall to mark a message as signed for EIP-1271 checks.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract GnosisSafe (eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552) [GnosisSafe] {
    +++ description: Implementation of Safe v1.3.0 multisig accounts, which are proxies that delegatecall it. Accounts have M-of-N owners and optional modules, guard and fallback handler. Immutable and ownerless; it locks itself at deployment.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SafeL2_v1_5_0 (eth:0xEdd160fEBBD92E350D4D398fb636302fccd67C7e) [GnosisSafe] {
    +++ description: Same as the v1.5.0 implementation, but it also emits an event for every executed transaction, for indexing on chains without transaction tracing.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract CompatibilityFallbackHandler_v1_3_0 (eth:0xf48f2B2d2a534e402487b3ee7C18c33Aec0Fe5e4) [N/A] {
    +++ description: Default fallback handler for Safe v1.3.0 accounts: lets them receive ERC-721, ERC-1155 and ERC-777 tokens and answer EIP-1271 signature checks. It has no owner and no state.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract CompatibilityFallbackHandler_v1_4_1 (eth:0xfd0732Dc9E303f09fCEf3a7388Ad10A83459Ec99) [safe/CompatibilityFallbackHandler] {
    +++ description: Default fallback handler for Safe accounts: lets them receive ERC-721, ERC-1155 and ERC-777 tokens and answer EIP-1271 signature checks. It has no owner and no state.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Safe_v1_5_0 (eth:0xFf51A5898e281Db6DfC7855790607438dF2ca44b) [GnosisSafe] {
    +++ description: Implementation of Safe v1.5.0 multisig accounts, which are proxies that delegatecall it. Accounts have M-of-N owners and optional modules, guards and fallback handler. Immutable and ownerless; it locks itself at deployment.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x5f31cdeba3a7b530a9e485866b0847bfa8feca38

# Diff at Mon, 07 Dec 2026 10:11:33 GMT:

- id: 4120c849
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1793093365
- current timestamp: 1793093365

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793093365 (main branch discovery), not current.

```diff
    contract SafeL2_v1_4_1 (eth:0x29fcB43b46531BcA003ddC8FCB67FFE91900C762) [GnosisSafe] {
    +++ description: Same as the v1.4.1 implementation, but it also emits an event for every executed transaction, for indexing on chains without transaction tracing.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract GnosisSafeL2 (eth:0x3E5c63644E683549055b9Be8653de26E0B4CD36E) [GnosisSafe] {
    +++ description: Same as the v1.3.0 implementation, but it also emits an event for every executed transaction, for indexing on chains without transaction tracing.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Safe_v1_4_1 (eth:0x41675C099F32341bf84BFc5382aF534df5C7461a) [GnosisSafe] {
    +++ description: Implementation of Safe v1.4.1 multisig accounts, which are proxies that delegatecall it. Accounts have M-of-N owners and optional modules, guard and fallback handler. Immutable and ownerless; it locks itself at deployment.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract GnosisSafe (eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552) [GnosisSafe] {
    +++ description: Implementation of Safe v1.3.0 multisig accounts, which are proxies that delegatecall it. Accounts have M-of-N owners and optional modules, guard and fallback handler. Immutable and ownerless; it locks itself at deployment.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SafeL2_v1_5_0 (eth:0xEdd160fEBBD92E350D4D398fb636302fccd67C7e) [GnosisSafe] {
    +++ description: Same as the v1.5.0 implementation, but it also emits an event for every executed transaction, for indexing on chains without transaction tracing.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Safe_v1_5_0 (eth:0xFf51A5898e281Db6DfC7855790607438dF2ca44b) [GnosisSafe] {
    +++ description: Implementation of Safe v1.5.0 multisig accounts, which are proxies that delegatecall it. Accounts have M-of-N owners and optional modules, guards and fallback handler. Immutable and ownerless; it locks itself at deployment.
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x86d997c0d0a4d7d9072ffe666ca5090780b9184f

# Diff at Thu, 03 Dec 2026 13:11:27 GMT:

- id: 10ab25ad
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2e23e0d06cc2f6fb5ec0a5960885d37bd3fb88b8
- current timestamp: 1796303487

## Description

Start monitoring published audit reports

## Offchain changes

```diff
    audits {
+     safe-fndn/safe-smart-account:docs/Gnosis_Safe_Audit_Report.pdf: {"sha":"4514238ec2b61fe9ed0eeeeef1dd751337326785","size":82553}
+     safe-fndn/safe-smart-account:docs/Gnosis_Safe_Audit_Report_1_1_0.pdf: {"sha":"276720c00ed55669290611473e00fe6b347eba9c","size":640384}
+     safe-fndn/safe-smart-account:docs/Gnosis_Safe_Audit_Report_1_1_1.pdf: {"sha":"e07658e345606266c8760f6af0be3f6d17f4acea","size":761901}
+     safe-fndn/safe-smart-account:docs/Gnosis_Safe_Audit_Report_1_2_0.pdf: {"sha":"7797c5a6111109f562de28dc56c857048b7a794a","size":316348}
+     safe-fndn/safe-smart-account:docs/Gnosis_Safe_Audit_Report_1_3_0_Final.pdf: {"sha":"13c4c49610769dcd90d6dbcf9fbdd4c6b774e071","size":317326}
+     safe-fndn/safe-smart-account:docs/Gnosis_Safe_Audit_Report_1_3_0_Initial.pdf: {"sha":"129ccd3bfe80771771d00bb747143d0e15d7cdfc","size":322167}
+     safe-fndn/safe-smart-account:docs/Gnosis_Safe_Formal_Verification_Report_1_0_0.pdf: {"sha":"9cd17c3f44de0c331ef627127b47ee159fda0cd1","size":472733}
+     safe-fndn/safe-smart-account:docs/Gnosis_Safe_Symbolic_Execution.pdf: {"sha":"1fc776e455e0a0d1a6ac8ec6546962d1a6e62c78","size":1646309}
+     safe-fndn/safe-smart-account:docs/Safe_Audit_Report_1_3_0_Certora.pdf: {"sha":"b343f59ac88eb6ee5068c4dfa5ac9b5478920e17","size":447907}
+     safe-fndn/safe-smart-account:docs/Safe_Audit_Report_1_3_0_Nethermind.pdf: {"sha":"711c367d1af3b9d9d1b84209ad3996d8ce762fe8","size":225559}
+     safe-fndn/safe-smart-account:docs/Safe_Audit_Report_1_4_0.pdf: {"sha":"5e041f94fa5b743de575e1af45d622ef6f1ce796","size":1021166}
+     safe-fndn/safe-smart-account:docs/Safe_Audit_Report_1_5_0_Ackee.pdf: {"sha":"5f055a9632d8618a98250ece2513d2efce897e18","size":1331488}
+     safe-fndn/safe-smart-account:docs/Safe_Audit_Report_1_5_0_Certora.pdf: {"sha":"3cdd97399c6e914ba2055002f75fd2f66224df1b","size":915087}
+     safe-fndn/safe-smart-account:docs/Safe_Library_Contracts_Audit_Report_1_4_1.pdf: {"sha":"a1c982359de555687c3d771cb7b591b19d6de498","size":305773}
+     safe-fndn/safe-smart-account:docs/alexey_audit.md: {"sha":"4619a07d673194cc500350dbfcf28e4f19aa8a24","size":690}
+     safe-fndn/safe-smart-account:docs/audit_1_1_1.md: {"sha":"bba2c39b5ac0279cfd29c6a7e27def8d5e7727a6","size":1076}
+     safe-fndn/safe-smart-account:docs/audit_1_2_0.md: {"sha":"97f74e7f086c9b76d1132c7271c84d8a8a15aeec","size":410}
+     safe-fndn/safe-smart-account:docs/audit_1_3_0.md: {"sha":"f35ac4e60d4fb4e3ddadb6baaf947d3393d82080","size":1771}
+     safe-fndn/safe-smart-account:docs/audit_1_4_0.md: {"sha":"1b806b75d1c9e96af67f691c4228055a3ca5e193","size":965}
+     safe-fndn/safe-smart-account:docs/audit_1_5_0.md: {"sha":"9366d3c42eb503b14e65369f71f918815de5136c","size":658}
+     safe-fndn/safe-smart-account:docs/error_codes.md: {"sha":"56547fff0ba64c9871d3bf204b671bebe3422d49","size":8624}
+     safe-fndn/safe-smart-account:docs/guidelines.md: {"sha":"e783eb953014140b6dd3ecfcdcfb7be0b4d0187d","size":1522}
+     safe-fndn/safe-smart-account:docs/overview.md: {"sha":"135c5969a764079b2ff62b3a4b06531e34ee5255","size":8421}
+     safe-fndn/safe-smart-account:docs/rv_1_0_0.md: {"sha":"b0888ac007c4d29232c1336663776ad1e5bb1b7e","size":505}
+     safe-fndn/safe-smart-account:docs/safe_tx_gas.md: {"sha":"d936de5fb9cdb2d9bf36e392c4dcc6774d77e93a","size":5659}
+     safe-fndn/safe-smart-account:docs/signatures.md: {"sha":"382b4003e4a3adf5390d6cf8aa9be82d254916c2","size":4824}
    }
```

# Diff at Fri, 13 Nov 2026 13:04:08 GMT:

- id: 3e3733a9
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ced572b97485e6dc1fc02f958ee2a731593430e block: 1793093365
- current timestamp: 1793093365

## Description

Config: the Safe 1.5.0 L2 singleton matches the GnosisSafe template through a new shape. No onchain change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793093365 (main branch discovery), not current.

```diff
    contract SafeL2_v1_5_0 (eth:0xEdd160fEBBD92E350D4D398fb636302fccd67C7e) [GnosisSafe] {
    +++ description: Same as the v1.5.0 implementation, but it also emits an event for every executed transaction, for indexing on chains without transaction tracing.
      template:
+        "GnosisSafe"
    }
```

Generated with discovered.json: 0xd913d4859be57bb369f0e3310c704faca4638612

# Diff at Tue, 03 Nov 2026 11:22:19 GMT:

- id: 33b0361c
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@fc159c853c5f8d531c99eea56f0d0e8595b6625f block: 1793093365
- current timestamp: 1793093365

## Description

Flattener now keeps contracts whose bytecode is read with type(C).creationCode instead of turning them into interfaces. Only source hashes and flat files change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793093365 (main branch discovery), not current.

```diff
    contract SafeProxyFactory_v1_5_0 (eth:0x14F2982D601c9458F93bd70B218933A6f8165e7b) [safe/SafeProxyFactory] {
    +++ description: Deploys Safe accounts as proxies and, when given setup data, sets them up in the same transaction. A proxy deployed without it can be set up by anyone, and the first to do so chooses its owners. The factory has no owner and no control over the accounts it created.
      sourceHashes.0:
-        "0xbf5b822276748072c1b653477b64b6ba78dd14e285da7654dc87f67558abc79c"
+        "0xbe86d75990ab0732d2aeca28a5211d4b6c81553f3ed1b806ac61e38f1f8cceac"
    }
```

```diff
    contract SafeProxyFactory_v1_4_1 (eth:0x4e1DCf7AD4e460CfD30791CCC4F9c8a4f820ec67) [safe/SafeProxyFactory] {
    +++ description: Deploys Safe accounts as proxies and, when given setup data, sets them up in the same transaction. A proxy deployed without it can be set up by anyone, and the first to do so chooses its owners. The factory has no owner and no control over the accounts it created.
      sourceHashes.0:
-        "0xfda4d35a812abea3459a31690c18bb447cf8a61398f614756032e400b165f794"
+        "0xd1722bc63e50c32b4bfd037f78d9e35004dacadc810b73f66d235d98479511f4"
    }
```

Generated with discovered.json: 0xeb208cf289f634f8e8317b31091d2edf2b8c60ce

# Diff at Tue, 27 Oct 2026 09:30:48 GMT:

- id: 9877274c
- author: Luca Donno (<donnoh99@gmail.com>)
- current timestamp: 1793093365

## Description

Initial discovery of the canonical Safe v1.3.0, v1.4.1 and v1.5.0 deployments: the implementations and their L2 variants, the proxy factories, the fallback handlers, and the libraries accounts delegatecall into.

## Initial discovery

```diff
+   Status: CREATED
    contract SimulateTxAccessor_v1_5_0 (eth:0x07EfA797c55B5DdE3698d876b277aBb6B893654C) [safe/SimulateTxAccessor]
    +++ description: Library that Safe tooling delegatecalls from an account to simulate a transaction and estimate its gas.
```

```diff
+   Status: CREATED
    contract SafeProxyFactory_v1_5_0 (eth:0x14F2982D601c9458F93bd70B218933A6f8165e7b) [safe/SafeProxyFactory]
    +++ description: Deploys Safe accounts as proxies and, when given setup data, sets them up in the same transaction. A proxy deployed without it can be set up by anyone, and the first to do so chooses its owners. The factory has no owner and no control over the accounts it created.
```

```diff
+   Status: CREATED
    contract MultiSend_v1_5_0 (eth:0x218543288004CD07832472D464648173c77D7eB7) [safe/MultiSend]
    +++ description: Library that Safe accounts delegatecall to execute a batch of transactions, each a call or a delegatecall.
```

```diff
+   Status: CREATED
    contract SafeL2_v1_4_1 (eth:0x29fcB43b46531BcA003ddC8FCB67FFE91900C762) [GnosisSafe]
    +++ description: Same as the v1.4.1 implementation, but it also emits an event for every executed transaction, for indexing on chains without transaction tracing.
```

```diff
+   Status: CREATED
    contract CreateCall_v1_5_0 (eth:0x2Ef5ECfbea521449E4De05EDB1ce63B75eDA90B4) [safe/CreateCall]
    +++ description: Library that Safe accounts delegatecall to deploy contracts with CREATE or CREATE2.
```

```diff
+   Status: CREATED
    contract MultiSend_v1_4_1 (eth:0x38869bf66a61cF6bDB996A6aE40D5853Fd43B526) [safe/MultiSend]
    +++ description: Library that Safe accounts delegatecall to execute a batch of transactions, each a call or a delegatecall.
```

```diff
+   Status: CREATED
    contract SimulateTxAccessor_v1_4_1 (eth:0x3d4BA2E0884aa488718476ca2FB8Efc291A46199) [safe/SimulateTxAccessor]
    +++ description: Library that Safe tooling delegatecalls from an account to simulate a transaction and estimate its gas.
```

```diff
+   Status: CREATED
    contract GnosisSafeL2 (eth:0x3E5c63644E683549055b9Be8653de26E0B4CD36E) [GnosisSafe]
    +++ description: Same as the v1.3.0 implementation, but it also emits an event for every executed transaction, for indexing on chains without transaction tracing.
```

```diff
+   Status: CREATED
    contract CompatibilityFallbackHandler_v1_5_0 (eth:0x3EfCBb83A4A7AfcB4F68D501E2c2203a38be77f4) [safe/CompatibilityFallbackHandler]
    +++ description: Default fallback handler for Safe accounts: lets them receive ERC-721, ERC-1155 and ERC-777 tokens and answer EIP-1271 signature checks. It has no owner and no state.
```

```diff
+   Status: CREATED
    contract MultiSendCallOnly_v1_3_0 (eth:0x40A2aCCbd92BCA938b02010E17A5b8929b49130D) [safe/MultiSendCallOnly]
    +++ description: Like MultiSend, but the batch can only contain regular calls.
```

```diff
+   Status: CREATED
    contract Safe_v1_4_1 (eth:0x41675C099F32341bf84BFc5382aF534df5C7461a) [GnosisSafe]
    +++ description: Implementation of Safe v1.4.1 multisig accounts, which are proxies that delegatecall it. Accounts have M-of-N owners and optional modules, guard and fallback handler. Immutable and ownerless; it locks itself at deployment.
```

```diff
+   Status: CREATED
    contract SafeProxyFactory_v1_4_1 (eth:0x4e1DCf7AD4e460CfD30791CCC4F9c8a4f820ec67) [safe/SafeProxyFactory]
    +++ description: Deploys Safe accounts as proxies and, when given setup data, sets them up in the same transaction. A proxy deployed without it can be set up by anyone, and the first to do so chooses its owners. The factory has no owner and no control over the accounts it created.
```

```diff
+   Status: CREATED
    contract SignMessageLib_v1_5_0 (eth:0x4FfeF8222648872B3dE295Ba1e49110E61f5b5aa) [safe/SignMessageLib]
    +++ description: Library that Safe accounts delegatecall to mark a message as signed for EIP-1271 checks.
```

```diff
+   Status: CREATED
    contract SimulateTxAccessor_v1_3_0 (eth:0x59AD6735bCd8152B84860Cb256dD9e96b85F69Da) [safe/SimulateTxAccessor]
    +++ description: Library that Safe tooling delegatecalls from an account to simulate a transaction and estimate its gas.
```

```diff
+   Status: CREATED
    contract CreateCall_v1_3_0 (eth:0x7cbB62EaA69F79e6873cD1ecB2392971036cFAa4) [safe/CreateCall]
    +++ description: Library that Safe accounts delegatecall to deploy contracts with CREATE or CREATE2.
```

```diff
+   Status: CREATED
    contract MultiSendCallOnly_v1_4_1 (eth:0x9641d764fc13c8B624c04430C7356C1C7C8102e2) [safe/MultiSendCallOnly]
    +++ description: Like MultiSend, but the batch can only contain regular calls.
```

```diff
+   Status: CREATED
    contract CreateCall_v1_4_1 (eth:0x9b35Af71d77eaf8d7e40252370304687390A1A52) [safe/CreateCall]
    +++ description: Library that Safe accounts delegatecall to deploy contracts with CREATE or CREATE2.
```

```diff
+   Status: CREATED
    contract MultiSend_v1_3_0 (eth:0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761) [safe/MultiSend]
    +++ description: Library that Safe accounts delegatecall to execute a batch of transactions, each a call or a delegatecall.
```

```diff
+   Status: CREATED
    contract SignMessageLib_v1_3_0 (eth:0xA65387F16B013cf2Af4605Ad8aA5ec25a2cbA3a2) [safe/SignMessageLib]
    +++ description: Library that Safe accounts delegatecall to mark a message as signed for EIP-1271 checks.
```

```diff
+   Status: CREATED
    contract GnosisSafeProxyFactory (eth:0xa6B71E26C5e0845f74c812102Ca7114b6a896AB2) [safe/SafeProxyFactory]
    +++ description: Deploys Safe accounts as proxies and, when given setup data, sets them up in the same transaction. A proxy deployed without it can be set up by anyone, and the first to do so chooses its owners. The factory has no owner and no control over the accounts it created.
```

```diff
+   Status: CREATED
    contract MultiSendCallOnly_v1_5_0 (eth:0xA83c336B20401Af773B6219BA5027174338D1836) [safe/MultiSendCallOnly]
    +++ description: Like MultiSend, but the batch can only contain regular calls.
```

```diff
+   Status: CREATED
    contract SignMessageLib_v1_4_1 (eth:0xd53cd0aB83D845Ac265BE939c57F53AD838012c9) [safe/SignMessageLib]
    +++ description: Library that Safe accounts delegatecall to mark a message as signed for EIP-1271 checks.
```

```diff
+   Status: CREATED
    contract GnosisSafe (eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552) [GnosisSafe]
    +++ description: Implementation of Safe v1.3.0 multisig accounts, which are proxies that delegatecall it. Accounts have M-of-N owners and optional modules, guard and fallback handler. Immutable and ownerless; it locks itself at deployment.
```

```diff
+   Status: CREATED
    contract SafeL2_v1_5_0 (eth:0xEdd160fEBBD92E350D4D398fb636302fccd67C7e) [N/A]
    +++ description: Same as the v1.5.0 implementation, but it also emits an event for every executed transaction, for indexing on chains without transaction tracing.
```

```diff
+   Status: CREATED
    contract CompatibilityFallbackHandler_v1_3_0 (eth:0xf48f2B2d2a534e402487b3ee7C18c33Aec0Fe5e4) [N/A]
    +++ description: Default fallback handler for Safe v1.3.0 accounts: lets them receive ERC-721, ERC-1155 and ERC-777 tokens and answer EIP-1271 signature checks. It has no owner and no state.
```

```diff
+   Status: CREATED
    contract CompatibilityFallbackHandler_v1_4_1 (eth:0xfd0732Dc9E303f09fCEf3a7388Ad10A83459Ec99) [safe/CompatibilityFallbackHandler]
    +++ description: Default fallback handler for Safe accounts: lets them receive ERC-721, ERC-1155 and ERC-777 tokens and answer EIP-1271 signature checks. It has no owner and no state.
```

```diff
+   Status: CREATED
    contract Safe_v1_5_0 (eth:0xFf51A5898e281Db6DfC7855790607438dF2ca44b) [GnosisSafe]
    +++ description: Implementation of Safe v1.5.0 multisig accounts, which are proxies that delegatecall it. Accounts have M-of-N owners and optional modules, guards and fallback handler. Immutable and ownerless; it locks itself at deployment.
```
