Generated with discovered.json: 0xa3d32f2be828c29e67cea4a2a9ba9755b20f3d0c

# Diff at Sun, 20 Dec 2026 09:39:31 GMT:

- id: 56cb4244
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@5898246caa8a70a5bff619959941d15a0ca33de7 block: 1797289629
- current timestamp: 1797289629

## Description

TimelockController modelling now credits a party with the timelock's permissions only when it can both propose and execute, or holds the admin role as a multisig or EOA. The EOA that executes for the L2 TimelockController no longer inherits its permissions (L2UpgradeExecutor and timelock upgrades, chain owner actions): it can only execute what Robinhood L2 Multisig 2 proposed. The L1 timelock lets anyone execute, so Robinhood Multisig 2 keeps acting through it.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1797289629 (main branch discovery), not current.

```diff
    EOA (robinhood:0x0000000000000000000000000000000000000000) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09","description":"Can add or remove transaction filterers and change ArbOS configuration on the L2.","role":".chainOwners","via":[{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800}]}
      receivedPermissions.2:
-        {"permission":"interact","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800}]}
      receivedPermissions.3:
-        {"permission":"interact","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800}]}
      receivedPermissions.4:
-        {"permission":"upgrade","from":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09","role":"admin","via":[{"address":"robinhood:0xa3Acd31AFb851B4eB9DAD00F5204c01D924267dF"},{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800}]}
      receivedPermissions.5:
-        {"permission":"upgrade","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","role":"admin","via":[{"address":"robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF"},{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800}]}
      directlyReceivedPermissions:
-        [{"permission":"act","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800,"role":".Executor"}]
    }
```

Generated with discovered.json: 0x43f685fd4cbc7d2f795804f7c76d57e0af24473d

# Diff at Tue, 15 Dec 2026 23:35:46 GMT:

- id: a49ac972
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@6202a2927df79ec7e6c41a8665d1b3a830839f2c block: 1796161680
- current timestamp: 1797289629

## Description

ArbFilteredTransactionsManager: filter list 6275 → 6277. Both new entries are transactions trying to re-delegate the frozen wallet holding most of the Green Bull (VLAD) memecoin supply with EIP-7702 authorizations signed by its key.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6275
+        6277
    }
```

Generated with discovered.json: 0xe640462388eceb1ea21f75a47763bb47c6ca27d8

# Diff at Mon, 14 Dec 2026 17:53:14 GMT:

- id: f97e5df2
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796161680
- current timestamp: 1796161680

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796161680 (main branch discovery), not current.

```diff
    contract Robinhood Multisig 3 (eth:0x0fc5c64074641e677Fb86bCE80303a2eE64344Ac) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ProxyAdmin (eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Inbox (eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001110","eth:0x1111000000000000000000000000000000001111","eth:0x8D3b93dfFFf4842E7B61FB553b383db2C6BC91c6"]
    }
```

```diff
    contract Robinhood Multisig 4 (eth:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract RollupProxy (eth:0x23A19d23e89166adedbDcB432518AB01e4272D94) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      values.$bytecodeAddresses:
+        ["eth:0x0869E9c8c928ebe9082A690bE9A92A69a82A8869","eth:0x10D210525397D25117D393d517d0d2105391D151","eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0x494E56414c49445f4245464F52455F5354415445","eth:0x4E4F5f46554E44535F544f5f5749544844524157","eth:0xAb7A44CE7e66963d2116dCe74AB63eeF88266C82","eth:0xedC23dFC7D1e57EC07eA5ff7419634DbAe08Ed2C"]
    }
```

```diff
    contract OneStepProverMath (eth:0x4B15E064d5d55705E89080bDEA4BFe4cF20D6114) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x4e393071053C5d95771b1B716857d65cdf5B1839) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OneStepProofEntry (eth:0x5087a6fD526eFD5c6770d94D0c325de0e2A2c44D) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract UpgradeExecutor (eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OneStepProverMemory (eth:0x665CEA1cA6C36aB701f4C6AE895b156f79C51c35) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract L1GatewayRouter (eth:0x6a2E3a1e16FC29f27Ce61429746D558d656975bB) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x27A7262caFa7AAAA2127aaa7222fA927aaAa22a9"]
    }
```

```diff
    contract EdgeChallengeManager (eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x05072652D73697A652063616E6e6f74206265203"]
    }
```

```diff
    contract OneStepProver0 (eth:0x6fE84aC811EBEcd888Eca93757fEa378Bb03b00c) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Robinhood Multisig 1 (eth:0x7Ae50886c7EA0394613aa7Dcc287a5c9650784b6) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1ERC20Gateway (eth:0x85001CC4867C5e1C22dA4B79BB8852B9e2a06da0) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SequencerInbox (eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x02791255466D0E8e6d0C7138e333EFD48bf7e275","eth:0xb015D78fb9B890e96FD3E23819b2C8D9fffA3cC5"]
    }
```

```diff
    contract Robinhood Multisig 2 (eth:0xbFc2b53552513174A0B006D4799B39871fe0CA1d) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Wrapped Ether Token (eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RollupEventInbox (eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x796FeE4adceD1cb47a3e3d1B6925472F8fC8f1f9"]
    }
```

```diff
    contract Bridge (eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xC678f7B95A7D1F77c6024c0086301D21402854b1"]
    }
```

```diff
    contract OneStepProverHostIo (eth:0xe1aAfAfBde42f043495B39d1a15a58E91c894Fbf) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract TimelockController (eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Outbox (eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x396765AEbE540575ef927F769b0d7b89594f931c"]
    }
```

```diff
    contract L1WethGateway (eth:0xF7e12b9614b509C747ab4423bC4ACF923759Cf1B) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor] {
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract Robinhood L2 Multisig 3 (robinhood:0x3A0C507Cc7F8785C877359ad49d0476966d17a1C) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "robinhood:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Robinhood L2 Multisig 2 (robinhood:0x4C0360aFedD31e53718e4343F95E40b692402462) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "robinhood:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract TimelockController (robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract Robinhood L2 Multisig 4 (robinhood:0x59f83b75bD225b9c9981B04982639625c88dFb1E) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "robinhood:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Robinhood L2 Multisig 1 (robinhood:0x6b9F63817F1442e40Bb9c3C2207758934C323FdC) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "robinhood:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x9c8c1732c3cb1521fbd10e741b8a6afa9206fd4a

# Diff at Mon, 07 Dec 2026 10:11:31 GMT:

- id: 6cf839d3
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796161680
- current timestamp: 1796161680

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796161680 (main branch discovery), not current.

```diff
    contract Robinhood Multisig 3 (eth:0x0fc5c64074641e677Fb86bCE80303a2eE64344Ac) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Robinhood Multisig 4 (eth:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract RollupProxy (eth:0x23A19d23e89166adedbDcB432518AB01e4272D94) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Robinhood Multisig 1 (eth:0x7Ae50886c7EA0394613aa7Dcc287a5c9650784b6) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SequencerInbox (eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Robinhood Multisig 2 (eth:0xbFc2b53552513174A0B006D4799B39871fe0CA1d) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract OneStepProverHostIo (eth:0xe1aAfAfBde42f043495B39d1a15a58E91c894Fbf) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$precompiles:
+        ["kzgPointEvaluation","modexp"]
    }
```

Generated with discovered.json: 0x3ee55019b11dd87611331a3445abbf4aea5e24a3

# Diff at Tue, 01 Dec 2026 21:51:27 GMT:

- id: 215f4e8a
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6c708b9586d5375deff170e55b5f84951cadd4d block: 1795716090
- current timestamp: 1796161680

## Description

ArbFilteredTransactionsManager: filter list 6236 → 6275. 22 of the new entries involve the frozen wallet holding most of the Green Bull (VLAD) memecoin supply, 16 of them trying to re-delegate it with EIP-7702 authorizations signed by its key. The other 17 are bot swap batches that all route through the Artificial Inu (AI) memecoin.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6236
+        6275
    }
```

Generated with discovered.json: 0x83fbf8d4f685f7c8ad396598eb6c1161aba534f5

# Diff at Thu, 26 Nov 2026 18:13:37 GMT:

- id: 29b68715
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@19a3e421c28364d0b3fbae939e5b34aa5bea4896 block: 1795457402
- current timestamp: 1795716090

## Description

ArbFilteredTransactionsManager: filter list 6234 → 6236. The two new entries are forced L1 transactions from the same L1 address, both calling `collect()` on a contract holding 29.8 ETH for a token named "Robinhood Wallet" (WALLET).

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6234
+        6236
    }
```

Generated with discovered.json: 0x4846a395f7da279b9dcb102863db92ae3b75fec3

# Diff at Tue, 24 Nov 2026 08:54:38 GMT:

- id: 80434803
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@61d019c4faea98684600f451671e92cf57c548a9 block: 1794870000
- current timestamp: 1795457402

## Description

ArbFilteredTransactionsManager: filter list 6233 → 6234. The new entry is a forced L1 transaction trying to move WETH out of the frozen wallet holding most of the Green Bull (VLAD) memecoin supply.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6233
+        6234
    }
```

Generated with discovered.json: 0x18924a52c89a7fa0a113c3b8a4255c89b4209d78

# Diff at Mon, 16 Nov 2026 23:05:01 GMT:

- id: 6af421ad
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@33953ebfd29755f915c8500adce5cced0fbc9449 block: 1793984419
- current timestamp: 1794870000

## Description

ArbFilteredTransactionsManager: `filteredTransactionsAdded` 6232 → 6233.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6232
+        6233
    }
```

Generated with discovered.json: 0xb31d9f698d9996067ff9b534e05682b808fcff72

# Diff at Fri, 06 Nov 2026 17:35:37 GMT:

- id: 3e0c73b5
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@42d599abc7be8cc38122c72abc4da1c1dda6fbeb block: 1793196526
- current timestamp: 1793984419

## Description

ArbFilteredTransactionsManager: 4 more filtered transactions.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6228
+        6232
    }
```

Generated with discovered.json: 0x5510ca7bdcaa6403810068742f848cc2037bfb3f

# Diff at Wed, 28 Oct 2026 14:12:44 GMT:

- id: c57b8808
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@cc7e9e73c101d0a260af6bfe078851f3ff1d60cb block: 1793113693
- current timestamp: 1793196526

## Description

ArbFilteredTransactionsManager: FilteredTransactionAdded events 6208 → 6228, all forced L1 transactions targeting the same frozen wallet holding most of the Green Bull (VLAD) memecoin supply.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6208
+        6228
    }
```

Generated with discovered.json: 0x519dccb9495d0fc74e431aa688cc8b518567a107

# Diff at Tue, 27 Oct 2026 15:10:29 GMT:

- id: ae79d956
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b3346aafa392488900d7a556a206cfabc7acf611 block: 1792661570
- current timestamp: 1793113693

## Description

ArbFilteredTransactionsManager: filter list 6150 → 6208.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6150
+        6208
    }
```

Generated with discovered.json: 0x967527dc5790af79b8cb82978e634de315017827

# Diff at Thu, 22 Oct 2026 09:31:57 GMT:

- id: 66bab08b
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bec160b11359d152c893eb245856d63bc5076062 block: 1792495058
- current timestamp: 1792661570

## Description

ArbFilteredTransactionsManager: filter list 6144 → 6150. The new entries are forced L1 transactions trying to move funds out of a frozen wallet holding most of the Green Bull (VLAD) memecoin supply, as are nearly all filtered transactions so far.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6144
+        6150
    }
```

Generated with discovered.json: 0xc12309498d9428ae476a29867d0c7c981f66056a

# Diff at Wed, 21 Oct 2026 12:46:56 GMT:

- id: 8b235667
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@dc08d98704842a5d838f9a032c606eefa07d4154 block: 1790671700
- current timestamp: 1792495058

## Description

ArbFilteredTransactionsManager: filter list 6096 → 6144.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6096
+        6144
    }
```

Generated with discovered.json: 0xe430380481f2b90be2f48de06c6812f83dfde2aa

# Diff at Tue, 20 Oct 2026 12:40:03 GMT:

- id: ec5cb19b
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@be85c00e808a33e3ed3c0a5da0c480a9a9a5bd26 block: 1790671700
- current timestamp: 1790671700

## Description

Undo the L2 alias of L1 addresses

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790671700 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.2:
+        {"permission":"act","from":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09","role":".executors"}
    }
```

```diff
    contract Robinhood Multisig 1 (eth:0x7Ae50886c7EA0394613aa7Dcc287a5c9650784b6) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09","description":"Can add or remove transaction filterers and change ArbOS configuration on the L2.","role":".chainOwners","via":[{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.3:
+        {"permission":"interact","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.16:
+        {"permission":"upgrade","from":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09","role":"admin","via":[{"address":"robinhood:0xa3Acd31AFb851B4eB9DAD00F5204c01D924267dF"},{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.17:
+        {"permission":"upgrade","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","role":"admin","via":[{"address":"robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF"},{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
    }
```

```diff
    contract Robinhood Multisig 2 (eth:0xbFc2b53552513174A0B006D4799B39871fe0CA1d) [GnosisSafe] {
    +++ description: None
      receivedPermissions.5:
+        {"permission":"interact","from":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09","description":"Can add or remove transaction filterers and change ArbOS configuration on the L2.","role":".chainOwners","via":[{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.6:
+        {"permission":"interact","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.19:
+        {"permission":"upgrade","from":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09","role":"admin","via":[{"address":"robinhood:0xa3Acd31AFb851B4eB9DAD00F5204c01D924267dF"},{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.20:
+        {"permission":"upgrade","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","role":"admin","via":[{"address":"robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF"},{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
    }
```

```diff
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor] {
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "robinhood:0x663703B4bC1F5e896Af2854548d6380F45F1C5D0"
+        "eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"
+++ severity: MEDIUM
      values.executors.0:
-        "robinhood:0x663703B4bC1F5e896Af2854548d6380F45F1C5D0"
+        "eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"
    }
```

Generated with discovered.json: 0xd96276bf0e718dcab2ca53c130f2ec4b13ecb763

# Diff at Fri, 16 Oct 2026 09:37:50 GMT:

- id: b41b5076
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1790671700
- current timestamp: 1790671700

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790671700 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract Inbox (eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract RollupProxy (eth:0x23A19d23e89166adedbDcB432518AB01e4272D94) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.challengeManager:
+        {"severity":"HIGH"}
      fieldMeta.validatorWhitelistDisabled:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0x4e393071053C5d95771b1B716857d65cdf5B1839) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract UpgradeExecutor (eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.executors.severity:
-        "LOW"
+        "MEDIUM"
      fieldMeta.accessControl:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L1GatewayRouter (eth:0x6a2E3a1e16FC29f27Ce61429746D558d656975bB) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.defaultGateway:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract EdgeChallengeManager (eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract SequencerInbox (eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract RollupEventInbox (eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Bridge (eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allowedOutboxList.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allowedDelayedInboxList.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract TimelockController (eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      fieldMeta.Executor.severity:
+        "MEDIUM"
      fieldMeta.defaultAdminAC:
+        {"severity":"MEDIUM"}
      fieldMeta.accessControl:
+        {"severity":"MEDIUM"}
      fieldMeta.Proposer:
+        {"severity":"MEDIUM"}
      fieldMeta.Canceller:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract Outbox (eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      deployerAddress:
+        "robinhood:0x0000000000000000000000000000000000000000"
      sinceTimestamp:
+        1777567931
      sinceBlock:
+        0
    }
```

```diff
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor] {
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.executors.severity:
-        "LOW"
+        "MEDIUM"
      fieldMeta.accessControl:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract TimelockController (robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      fieldMeta.Executor.severity:
+        "MEDIUM"
      fieldMeta.defaultAdminAC:
+        {"severity":"MEDIUM"}
      fieldMeta.accessControl:
+        {"severity":"MEDIUM"}
      fieldMeta.Proposer:
+        {"severity":"MEDIUM"}
      fieldMeta.Canceller:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (robinhood:0xa3Acd31AFb851B4eB9DAD00F5204c01D924267dF) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x87e271a64945851ec37f116b7f5cb7ff62e7a77e

# Diff at Sun, 04 Oct 2026 05:55:36 GMT:

- id: 53bb4f57
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1790671700
- current timestamp: 1790671700

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790671700 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x23A19d23e89166adedbDcB432518AB01e4272D94) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.confirmPeriodBlocks.severity:
+        "HIGH"
    }
```

```diff
    contract SequencerInbox (eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.isUsingFeeToken:
-        {"severity":"HIGH"}
      fieldMeta.isDelayBufferable:
-        {"severity":"HIGH"}
      fieldMeta.batchPosterManager.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0xe9387a3ce38f6741e2a2525e72e80d7cab44cf66

# Diff at Wed, 30 Sep 2026 10:32:35 GMT:

- id: 7f6faff1
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fd631e84d28f970cf24b92bfa73a6d23f516b81d block: 1790671700
- current timestamp: 1790671700

## Description

Config: model proposers of open-executor timelocks in the shared TimelockController template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790671700 (main branch discovery), not current.

```diff
    contract Robinhood Multisig 3 (eth:0x0fc5c64074641e677Fb86bCE80303a2eE64344Ac) [GnosisSafe] {
    +++ description: None
      name:
-        "Safe"
+        "Robinhood Multisig 3"
    }
```

```diff
    contract Robinhood Multisig 4 (eth:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5) [GnosisSafe] {
    +++ description: None
      name:
-        "Safe"
+        "Robinhood Multisig 4"
    }
```

```diff
    contract Robinhood Multisig 1 (eth:0x7Ae50886c7EA0394613aa7Dcc287a5c9650784b6) [GnosisSafe] {
    +++ description: None
      name:
-        "Safe"
+        "Robinhood Multisig 1"
    }
```

```diff
    contract Robinhood Multisig 2 (eth:0xbFc2b53552513174A0B006D4799B39871fe0CA1d) [GnosisSafe] {
    +++ description: None
      name:
-        "Safe"
+        "Robinhood Multisig 2"
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x23A19d23e89166adedbDcB432518AB01e4272D94","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","role":".owner","via":[{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.6:
+        {"permission":"upgrade","from":"eth:0x23A19d23e89166adedbDcB432518AB01e4272D94","role":"admin","via":[{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.8:
+        {"permission":"upgrade","from":"eth:0x6a2E3a1e16FC29f27Ce61429746D558d656975bB","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.9:
+        {"permission":"upgrade","from":"eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0x85001CC4867C5e1C22dA4B79BB8852B9e2a06da0","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.12:
+        {"permission":"upgrade","from":"eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.13:
+        {"permission":"upgrade","from":"eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.14:
+        {"permission":"upgrade","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","role":"admin","via":[{"address":"eth:0x4e393071053C5d95771b1B716857d65cdf5B1839"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.15:
+        {"permission":"upgrade","from":"eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      receivedPermissions.16:
+        {"permission":"upgrade","from":"eth:0xF7e12b9614b509C747ab4423bC4ACF923759Cf1B","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"},{"address":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800}]}
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","delay":604800,"role":".Proposer"}]
    }
```

```diff
    contract TimelockController (eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      fieldMeta.Executor:
+        {"description":"Executing proposals is only open to all addresses if this resolves to the 0x0 address"}
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x23A19d23e89166adedbDcB432518AB01e4272D94","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","role":".owner","via":[{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"interact","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"interact","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","description":"manage all access control roles.","role":".defaultAdminAC"},{"permission":"upgrade","from":"eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0x23A19d23e89166adedbDcB432518AB01e4272D94","role":"admin","via":[{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0x6a2E3a1e16FC29f27Ce61429746D558d656975bB","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0x85001CC4867C5e1C22dA4B79BB8852B9e2a06da0","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","role":"admin","via":[{"address":"eth:0x4e393071053C5d95771b1B716857d65cdf5B1839"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0xF7e12b9614b509C747ab4423bC4ACF923759Cf1B","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}]
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","description":"manage all access control roles.","role":".defaultAdminAC"}
    }
```

```diff
    EOA (robinhood:0x0000000000000000000000000000000000000000) {
    +++ description: None
      receivedPermissions.0.description:
-        "Can add or remove transaction filterers and change ArbOS configuration on the L2, without delay."
+        "Can add or remove transaction filterers and change ArbOS configuration on the L2."
    }
```

```diff
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor] {
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
      directlyReceivedPermissions.2.description:
-        "Can add or remove transaction filterers and change ArbOS configuration on the L2, without delay."
+        "Can add or remove transaction filterers and change ArbOS configuration on the L2."
    }
```

```diff
    contract Robinhood L2 Multisig 3 (robinhood:0x3A0C507Cc7F8785C877359ad49d0476966d17a1C) [GnosisSafe] {
    +++ description: None
      name:
-        "SafeL2"
+        "Robinhood L2 Multisig 3"
    }
```

```diff
    contract Robinhood L2 Multisig 2 (robinhood:0x4C0360aFedD31e53718e4343F95E40b692402462) [GnosisSafe] {
    +++ description: None
      name:
-        "SafeL2"
+        "Robinhood L2 Multisig 2"
      receivedPermissions.0:
+        {"permission":"interact","from":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09","description":"Can add or remove transaction filterers and change ArbOS configuration on the L2.","role":".chainOwners","via":[{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800}]}
      receivedPermissions.2:
+        {"permission":"interact","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800}]}
      receivedPermissions.3:
+        {"permission":"interact","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800}]}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09","role":"admin","via":[{"address":"robinhood:0xa3Acd31AFb851B4eB9DAD00F5204c01D924267dF"},{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800}]}
      receivedPermissions.6:
+        {"permission":"upgrade","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","role":"admin","via":[{"address":"robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF"},{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"},{"address":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800}]}
      directlyReceivedPermissions:
+        [{"permission":"act","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","delay":604800,"role":".Proposer"}]
    }
```

```diff
    contract TimelockController (robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      fieldMeta.Executor:
+        {"description":"Executing proposals is only open to all addresses if this resolves to the 0x0 address"}
    }
```

```diff
    contract Robinhood L2 Multisig 4 (robinhood:0x59f83b75bD225b9c9981B04982639625c88dFb1E) [GnosisSafe] {
    +++ description: None
      name:
-        "SafeL2"
+        "Robinhood L2 Multisig 4"
    }
```

```diff
    contract ResourceConstraintManager (robinhood:0x5Eb36FD3A11f3A123c046E3BF84195BB4f5A2690) [orbitstack/layer2/ResourceConstraintManager] {
    +++ description: ArbOS chain owner that can only set the gas pricing constraints of the L2 base fee model within hardcoded bounds. Anyone can remove it from the chain owners after the expiry timestamp.
      receivedPermissions.0.description:
-        "Can add or remove transaction filterers and change ArbOS configuration on the L2, without delay."
+        "Can add or remove transaction filterers and change ArbOS configuration on the L2."
    }
```

```diff
    EOA (robinhood:0x663703B4bC1F5e896Af2854548d6380F45F1C5D0) {
    +++ description: None
      receivedPermissions.0.description:
-        "Can add or remove transaction filterers and change ArbOS configuration on the L2, without delay."
+        "Can add or remove transaction filterers and change ArbOS configuration on the L2."
    }
```

```diff
    contract Robinhood L2 Multisig 1 (robinhood:0x6b9F63817F1442e40Bb9c3C2207758934C323FdC) [GnosisSafe] {
    +++ description: None
      name:
-        "SafeL2"
+        "Robinhood L2 Multisig 1"
      receivedPermissions.0.description:
-        "Can add or remove transaction filterers and change ArbOS configuration on the L2, without delay."
+        "Can add or remove transaction filterers and change ArbOS configuration on the L2."
    }
```

Generated with discovered.json: 0xc8d541c0d136149d0271fad1d2c1994ddad4be12

# Diff at Tue, 29 Sep 2026 17:50:01 GMT:

- id: b5e390ee
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1790671700
- current timestamp: 1790671700

## Description

Config-related: the shared BoLD RollupProxy template now models the `anyTrustFastConfirmer` permission and names the fastConfirmer role in the owner permission. No onchain changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790671700 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x23A19d23e89166adedbDcB432518AB01e4272D94) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.anyTrustFastConfirmer:
+        {"severity":"HIGH"}
    }
```

```diff
    contract UpgradeExecutor (eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.2.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract Safe (eth:0x7Ae50886c7EA0394613aa7Dcc287a5c9650784b6) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract TimelockController (eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      receivedPermissions.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

Generated with discovered.json: 0xc9e6bbc805a39054c1a1cd82732f1a47f655d41f

# Diff at Tue, 29 Sep 2026 09:01:45 GMT:

- id: 5dfb7db3
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@c3621fa7eb494214211a85dc9afaff12f0d2ed79 block: 1788301081
- current timestamp: 1790671700

## Description

Routine rediscovery after explorer change

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      deployerAddress:
-        "robinhood:0x0000000000000000000000000000000000000000"
      sinceTimestamp:
-        1777567931
      sinceBlock:
-        0
      values.filteredTransactionsAdded:
-        6092
+        6096
    }
```

```diff
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor] {
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
      values.chainOwners.1:
+        "robinhood:0x5Eb36FD3A11f3A123c046E3BF84195BB4f5A2690"
    }
```

```diff
+   Status: CREATED
    contract SafeL2 (robinhood:0x59f83b75bD225b9c9981B04982639625c88dFb1E) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ResourceConstraintManager (robinhood:0x5Eb36FD3A11f3A123c046E3BF84195BB4f5A2690) [orbitstack/layer2/ResourceConstraintManager]
    +++ description: ArbOS chain owner that can only set the gas pricing constraints of the L2 base fee model within hardcoded bounds. Anyone can remove it from the chain owners after the expiry timestamp.
```

## Source code changes

```diff
.../robinhood/.flat/ResourceConstraintManager.sol  | 1423 ++++++++++++++++++++
 .../SafeL2.sol                                     | 1286 ++++++++++++++++++
 .../SafeProxy.p.sol                                |   42 +
 3 files changed, 2751 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788301081 (main branch discovery), not current.

```diff
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor] {
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
      sourceHashes.1:
-        "0x4f3e8e6c5b1c8bb195977df29816a2b30d65f6017df81bd01ba9934736baf1c8"
+        "0x11607080f3c3b6b77778e75183e140bfe8604333e71de324adebee0f02b9dbcc"
      implementationNames.robinhood:0x3c3E52bC8C181D06A76e2518bBc655C5BB3Ce7Cd:
-        "UpgradeExtractor"
+        "UpgradeExecutor"
    }
```

Generated with discovered.json: 0x6ebd80dc0d044e709f8606c0751d5d221942da3b

# Diff at Wed, 23 Sep 2026 05:49:08 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1788301081
- current timestamp: 1788301081

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788301081 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x4e393071053C5d95771b1B716857d65cdf5B1839) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract TimelockController (eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
      fieldMeta.Proposer:
-        {"severity":"HIGH"}
      fieldMeta.Canceller:
-        {"severity":"HIGH"}
      fieldMeta.Executor:
-        {"severity":"HIGH"}
    }
```

```diff
    contract TimelockController (robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
      fieldMeta.Proposer:
-        {"severity":"HIGH"}
      fieldMeta.Canceller:
-        {"severity":"HIGH"}
      fieldMeta.Executor:
-        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (robinhood:0xa3Acd31AFb851B4eB9DAD00F5204c01D924267dF) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x6784f8f7f3e225adedfce54a74343e67df8cb330

# Diff at Mon, 21 Sep 2026 11:24:06 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1788301081
- current timestamp: 1788301081

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788301081 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Inbox (eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"allowListEnabled":{"severity":"HIGH"},"sequencerInbox":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract RollupProxy (eth:0x23A19d23e89166adedbDcB432518AB01e4272D94) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.minimumAssertionPeriod.severity:
+        "HIGH"
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
      fieldMeta.rollupEventInbox:
+        {"severity":"HIGH"}
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.outbox:
+        {"severity":"HIGH"}
      fieldMeta.inbox:
+        {"severity":"HIGH"}
      fieldMeta.bridge:
+        {"severity":"HIGH"}
      fieldMeta.loserStakeEscrow:
+        {"severity":"HIGH"}
      fieldMeta.stakeToken:
+        {"severity":"HIGH"}
      fieldMeta.baseStake:
+        {"severity":"HIGH"}
      fieldMeta.validatorAfkBlocks:
+        {"severity":"HIGH"}
      fieldMeta.challengeGracePeriodBlocks:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0x4e393071053C5d95771b1B716857d65cdf5B1839) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract OneStepProofEntry (eth:0x5087a6fD526eFD5c6770d94D0c325de0e2A2c44D) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      fieldMeta:
+        {"proverMem":{"severity":"HIGH"},"proverMath":{"severity":"HIGH"},"proverHostIo":{"severity":"HIGH"},"prover0":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeExecutor (eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1GatewayRouter (eth:0x6a2E3a1e16FC29f27Ce61429746D558d656975bB) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      fieldMeta:
+        {"whitelist":{"severity":"HIGH"},"router":{"severity":"HIGH"},"inbox":{"severity":"HIGH"},"counterpartGateway":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract EdgeChallengeManager (eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      fieldMeta:
+        {"excessStakeReceiver":{"severity":"HIGH"},"stakeToken":{"severity":"HIGH"},"stakeAmounts":{"severity":"HIGH"},"challengePeriodBlocks":{"severity":"HIGH"},"oneStepProofEntry":{"severity":"HIGH"},"assertionChain":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract SequencerInbox (eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.maxTimeVariation.severity:
+        "HIGH"
      fieldMeta.isUsingFeeToken:
+        {"severity":"HIGH"}
      fieldMeta.isDelayBufferable:
+        {"severity":"HIGH"}
      fieldMeta.rollup:
+        {"severity":"HIGH"}
      fieldMeta.bridge:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.batchPosterManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RollupEventInbox (eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta:
+        {"rollup":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract Bridge (eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract TimelockController (eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      fieldMeta.getMinDelay:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.Proposer:
+        {"severity":"HIGH"}
      fieldMeta.Canceller:
+        {"severity":"HIGH"}
      fieldMeta.Executor:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Outbox (eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta:
+        {"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor] {
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract TimelockController (robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      fieldMeta.getMinDelay:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.Proposer:
+        {"severity":"HIGH"}
      fieldMeta.Canceller:
+        {"severity":"HIGH"}
      fieldMeta.Executor:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (robinhood:0xa3Acd31AFb851B4eB9DAD00F5204c01D924267dF) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xd35d764109bfd9144d923bc6684033fbe56aff7f

# Diff at Fri, 18 Sep 2026 10:24:54 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1788301081
- current timestamp: 1788301081

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788301081 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract Inbox (eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      critical:
+        true
    }
```

```diff
    contract RollupProxy (eth:0x23A19d23e89166adedbDcB432518AB01e4272D94) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.wasmModuleRoot.severity:
+        "HIGH"
      fieldMeta.getValidators:
+        {"severity":"LOW"}
      critical:
+        true
    }
```

```diff
    contract OneStepProverMath (eth:0x4B15E064d5d55705E89080bDEA4BFe4cF20D6114) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x4e393071053C5d95771b1B716857d65cdf5B1839) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProofEntry (eth:0x5087a6fD526eFD5c6770d94D0c325de0e2A2c44D) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract UpgradeExecutor (eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
    }
```

```diff
    contract OneStepProverMemory (eth:0x665CEA1cA6C36aB701f4C6AE895b156f79C51c35) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract L1GatewayRouter (eth:0x6a2E3a1e16FC29f27Ce61429746D558d656975bB) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      critical:
+        true
    }
```

```diff
    contract EdgeChallengeManager (eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      critical:
+        true
    }
```

```diff
    contract OneStepProver0 (eth:0x6fE84aC811EBEcd888Eca93757fEa378Bb03b00c) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract L1ERC20Gateway (eth:0x85001CC4867C5e1C22dA4B79BB8852B9e2a06da0) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      critical:
+        true
    }
```

```diff
    contract SequencerInbox (eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.batchPosters:
+        {"severity":"LOW"}
      fieldMeta.dacKeyset:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract RollupEventInbox (eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      critical:
+        true
    }
```

```diff
    contract Bridge (eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      critical:
+        true
    }
```

```diff
    contract OneStepProverHostIo (eth:0xe1aAfAfBde42f043495B39d1a15a58E91c894Fbf) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract TimelockController (eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      fieldMeta:
+        {"getMinDelayFormatted":{"severity":"HIGH"},"accessControl":{"severity":"HIGH"}}
    }
```

```diff
    contract Outbox (eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      critical:
+        true
    }
```

```diff
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor] {
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
    }
```

```diff
    contract TimelockController (robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      fieldMeta:
+        {"getMinDelayFormatted":{"severity":"HIGH"},"accessControl":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (robinhood:0xa3Acd31AFb851B4eB9DAD00F5204c01D924267dF) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xe9b8359bce636511d66cdbc0c31fd933f3d330e9

# Diff at Tue, 01 Sep 2026 22:19:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@39e5482279a0233e702dd6fb1c953e1bdc7a78eb block: 1786359815
- current timestamp: 1788301081

## Description

Stopped tracking the tokenized stocks and their AccessControlsRegistry: they are apps on top of the chain, not chain infrastructure. Removes `0xd060…9EEC` and `0xe10b…1b00` from initialAddresses, which also clears the EOA upgrade warning. RollupProxy `arbOsFromWmRoot` now resolves to ArbOS v61; SafeL2 `0x3A0C…7a1C` became verified.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6091
+        6092
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786359815 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x23A19d23e89166adedbDcB432518AB01e4272D94) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97"
+        "ArbOS v61 wasmModuleRoot"
      usedTypes.0.arg.0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97:
+        "ArbOS v61 wasmModuleRoot"
    }
```

```diff
    EOA  (robinhood:0x0000000000000000000000000000000000000000) {
    +++ description: None
      receivedPermissions.6:
-        {"permission":"upgrade","from":"robinhood:0xd0601CE157Db5bdC3162BbaC2a2C8aF5320D9EEC","role":"admin"}
    }
```

```diff
    contract SafeL2 (robinhood:0x3A0C507Cc7F8785C877359ad49d0476966d17a1C) [GnosisSafe] {
    +++ description: None
      unverified:
-        true
      sourceHashes.0:
-        null
+        "0xfe0725afd3cf2e5fb7627005a6bcf13ef7e35f78034eed2211edbffdb6a9aab5"
      implementationNames.robinhood:0x3A0C507Cc7F8785C877359ad49d0476966d17a1C:
-        ""
+        "SafeProxy"
    }
```

```diff
-   Status: DELETED
    contract NVIDIA • Robinhood Token (robinhood:0xd0601CE157Db5bdC3162BbaC2a2C8aF5320D9EEC) [robinhood/rwa]
    +++ description: ERC-20-compatible Robinhood Stock Token logic. Transfers, approvals and permits are permissionless for addresses that are not blocked in the shared AccessControlsRegistry; there is no onchain KYC or allowlist. The registry's roles can mint, burn arbitrary holders' balances, confiscate balances even while paused or blocked, pause this token or all tokens, change metadata and the UI multiplier, and upgrade the shared beacon implementation.
```

```diff
-   Status: DELETED
    contract AccessControlsRegistry (robinhood:0xe10b6f6B275de231345c20D14Ab812db62151b00) [robinhood/accessControlsRegistry]
    +++ description: Shared access-control registry and upgrade beacon for Robinhood Stock Tokens. Its roles apply across every token implementation that points to this registry: they control upgrades, global and per-token pauses, the shared blocklist, issuance, arbitrary holder burns, metadata and UI multipliers.
```

Generated with discovered.json: 0xe509c19a192b26275791c21d5b53c064572f8ce0

# Diff at Mon, 10 Aug 2026 11:04:49 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b69b5b6595d9041cb4e6d7872e95451210cc7bd7 block: 1785409713
- current timestamp: 1786359815

## Description

ArbFilteredTransactionsManager: 3 more transactions were added to the filter list. Remaining entries are config-driven permission updates, not onchain changes.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6088
+        6091
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785409713 (main branch discovery), not current.

```diff
    contract SafeL2 (robinhood:0x3A0C507Cc7F8785C877359ad49d0476966d17a1C) [GnosisSafe] {
    +++ description: None
      sourceHashes.0:
-        "0xfe0725afd3cf2e5fb7627005a6bcf13ef7e35f78034eed2211edbffdb6a9aab5"
+        null
      implementationNames.robinhood:0x3A0C507Cc7F8785C877359ad49d0476966d17a1C:
-        "SafeProxy"
+        ""
      unverified:
+        true
    }
```

Generated with discovered.json: 0x42fa4f0e7945fbc3fb9b29ef18420c73bad7da58

# Diff at Thu, 30 Jul 2026 11:09:48 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fb0b50e4a7f7900d17e186f908b2b3ca3e977527 block: 1784882216
- current timestamp: 1785409713

## Description

ArbFilteredTransactionsManager recorded one more filtered transaction hash (6087 -> 6088).

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6087
+        6088
    }
```

Generated with discovered.json: 0xfe0853d552ea5b849a7a5e3877fc351c3cd5bb47

# Diff at Tue, 28 Jul 2026 14:38:32 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fb0b50e4a7f7900d17e186f908b2b3ca3e977527 block: 1784882216
- current timestamp: 1785249440

## Description

Deployer address, timestamp and block resolved for ArbFilteredTransactionsManager, L2UpgradeExecutor, ProxyAdmin and SafeL2.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784882216 (main branch discovery), not current.

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      deployerAddress:
+        "robinhood:0x0000000000000000000000000000000000000000"
      sinceTimestamp:
+        1777567931
      sinceBlock:
+        0
    }
```

```diff
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor] {
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
      deployerAddress:
+        "robinhood:0xBA7c7F9e20A1F6e11815D4Af08D911B21cb391Fd"
      sinceTimestamp:
+        1777567931
      sinceBlock:
+        2
    }
```

```diff
    contract ProxyAdmin (robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "robinhood:0xcFDab226f6DF33cd364Ff8E617bEB5Fe54E84Ebe"
      sinceTimestamp:
+        1782841253
      sinceBlock:
+        615454
    }
```

```diff
    contract SafeL2 (robinhood:0x6b9F63817F1442e40Bb9c3C2207758934C323FdC) [GnosisSafe] {
    +++ description: None
      deployerAddress:
+        "robinhood:0xcFDab226f6DF33cd364Ff8E617bEB5Fe54E84Ebe"
      sinceTimestamp:
+        1782841226
      sinceBlock:
+        615414
    }
```

Generated with discovered.json: 0xe34461322774a5b2afee4b3aeb9dbe9faa71d9c0

# Diff at Fri, 24 Jul 2026 08:38:05 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@efd03446560a8d585747f124c71622cbfa33fca4 block: 1784626795
- current timestamp: 1784882216

## Description

SafeL2, ProxyAdmin, NVIDIA Token and AccessControlsRegistry now expose their real deployerAddress/sinceTimestamp/sinceBlock after re-enabling Blockscout getContractCreation.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784626795 (main branch discovery), not current.

```diff
    contract SafeL2 (robinhood:0x3A0C507Cc7F8785C877359ad49d0476966d17a1C) [GnosisSafe] {
    +++ description: None
      deployerAddress:
+        "robinhood:0xBa86e3b54E3Ee00185EccB41ff40FC3d5Ee79ecA"
      sinceTimestamp:
+        1782749824
      sinceBlock:
+        460358
    }
```

```diff
    contract ProxyAdmin (robinhood:0xa3Acd31AFb851B4eB9DAD00F5204c01D924267dF) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "robinhood:0xBA7c7F9e20A1F6e11815D4Af08D911B21cb391Fd"
      sinceTimestamp:
+        1777567931
      sinceBlock:
+        2
    }
```

```diff
    contract NVIDIA • Robinhood Token (robinhood:0xd0601CE157Db5bdC3162BbaC2a2C8aF5320D9EEC) [robinhood/rwa] {
    +++ description: ERC-20-compatible Robinhood Stock Token logic. Transfers, approvals and permits are permissionless for addresses that are not blocked in the shared AccessControlsRegistry; there is no onchain KYC or allowlist. The registry's roles can mint, burn arbitrary holders' balances, confiscate balances even while paused or blocked, pause this token or all tokens, change metadata and the UI multiplier, and upgrade the shared beacon implementation.
      deployerAddress:
+        "robinhood:0x5516B3451d4d6C9f63353Fe7Bc9537477ECCE000"
      sinceTimestamp:
+        1781031216
      sinceBlock:
+        45898
    }
```

```diff
    contract AccessControlsRegistry (robinhood:0xe10b6f6B275de231345c20D14Ab812db62151b00) [robinhood/accessControlsRegistry] {
    +++ description: Shared access-control registry and upgrade beacon for Robinhood Stock Tokens. Its roles apply across every token implementation that points to this registry: they control upgrades, global and per-token pauses, the shared blocklist, issuance, arbitrary holder burns, metadata and UI multipliers.
      deployerAddress:
+        "robinhood:0x074377a78A9710A1D47244f89797718b4f491279"
      sinceTimestamp:
+        1779401804
      sinceBlock:
+        7662
    }
```

Generated with discovered.json: 0x936c2f40238f505a040b9a4962fb955524287753

# Diff at Tue, 21 Jul 2026 11:00:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@99b417edd2cb262b6c8d01375e81bf5aac874a53 block: 1784626795
- current timestamp: 1784626795

## Description

Config change: remove category to suppress EOA warning for the non-critical infra.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784626795 (main branch discovery), not current.

```diff
    contract NVIDIA • Robinhood Token (robinhood:0xd0601CE157Db5bdC3162BbaC2a2C8aF5320D9EEC) [robinhood/rwa] {
    +++ description: ERC-20-compatible Robinhood Stock Token logic. Transfers, approvals and permits are permissionless for addresses that are not blocked in the shared AccessControlsRegistry; there is no onchain KYC or allowlist. The registry's roles can mint, burn arbitrary holders' balances, confiscate balances even while paused or blocked, pause this token or all tokens, change metadata and the UI multiplier, and upgrade the shared beacon implementation.
      category:
-        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract AccessControlsRegistry (robinhood:0xe10b6f6B275de231345c20D14Ab812db62151b00) [robinhood/accessControlsRegistry] {
    +++ description: Shared access-control registry and upgrade beacon for Robinhood Stock Tokens. Its roles apply across every token implementation that points to this registry: they control upgrades, global and per-token pauses, the shared blocklist, issuance, arbitrary holder burns, metadata and UI multipliers.
      category:
-        {"name":"External Bridges","priority":1}
    }
```

Generated with discovered.json: 0xac11c67683467da72879642314dd59ea8cc02ea0

# Diff at Tue, 21 Jul 2026 09:46:50 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1a47a1d8f7eea1d688c970ecc68d520c3181de8f block: 1784556704
- current timestamp: 1784626795

## Description

Config: add rwa access control contract to the monitoring.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        6086
+        6087
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784556704 (main branch discovery), not current.

```diff
    EOA  (robinhood:0x0000000000000000000000000000000000000000) {
    +++ description: None
      receivedPermissions.6:
+        {"permission":"upgrade","from":"robinhood:0xd0601CE157Db5bdC3162BbaC2a2C8aF5320D9EEC","role":"admin"}
    }
```

```diff
+   Status: CREATED
    contract NVIDIA • Robinhood Token (robinhood:0xd0601CE157Db5bdC3162BbaC2a2C8aF5320D9EEC) [robinhood/rwa]
    +++ description: ERC-20-compatible Robinhood Stock Token logic. Transfers, approvals and permits are permissionless for addresses that are not blocked in the shared AccessControlsRegistry; there is no onchain KYC or allowlist. The registry's roles can mint, burn arbitrary holders' balances, confiscate balances even while paused or blocked, pause this token or all tokens, change metadata and the UI multiplier, and upgrade the shared beacon implementation.
```

```diff
+   Status: CREATED
    contract AccessControlsRegistry (robinhood:0xe10b6f6B275de231345c20D14Ab812db62151b00) [robinhood/accessControlsRegistry]
    +++ description: Shared access-control registry and upgrade beacon for Robinhood Stock Tokens. Its roles apply across every token implementation that points to this registry: they control upgrades, global and per-token pauses, the shared blocklist, issuance, arbitrary holder burns, metadata and UI multipliers.
```

Generated with discovered.json: 0x0f00f51906b21f7041f0a11a84c72d1af63e2103

# Diff at Mon, 20 Jul 2026 14:13:02 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b461afee5f10587a00295a471b2542eba2686ebb block: 1784044401
- current timestamp: 1784556704

## Description

Recent transaction-filtering increase due to a single wallet being blocked — the
honeypot behind the fake "Robinhood founder seed-phrase leak". Filtered
transactions rose from 278 to 6,086; none have been reversed.

Added the L1 timelock ProxyAdmin (OpenZeppelin v5.0.0) to the ProxyAdmin template.

## Watched changes

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        278
+        6086
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784044401 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x4e393071053C5d95771b1B716857d65cdf5B1839) [global/ProxyAdmin] {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","role":"admin"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","role":"admin"}]
    }
```

```diff
    contract UpgradeExecutor (eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1:
+        {"permission":"act","from":"eth:0x4e393071053C5d95771b1B716857d65cdf5B1839","role":".owner"}
    }
```

```diff
    contract Safe (eth:0x7Ae50886c7EA0394613aa7Dcc287a5c9650784b6) [GnosisSafe] {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","role":"admin","via":[{"address":"eth:0x4e393071053C5d95771b1B716857d65cdf5B1839"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
    }
```

```diff
    contract TimelockController (eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      receivedPermissions.12:
+        {"permission":"upgrade","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","role":"admin","via":[{"address":"eth:0x4e393071053C5d95771b1B716857d65cdf5B1839"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
    }
```

```diff
    contract SafeL2 (robinhood:0x4C0360aFedD31e53718e4343F95E40b692402462) [GnosisSafe] {
    +++ description: None
      deployerAddress:
+        "robinhood:0xcFDab226f6DF33cd364Ff8E617bEB5Fe54E84Ebe"
      sinceTimestamp:
+        1782841228
      sinceBlock:
+        615418
    }
```

```diff
    contract TimelockController (robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 7d.
      deployerAddress:
+        "robinhood:0xcFDab226f6DF33cd364Ff8E617bEB5Fe54E84Ebe"
      sinceTimestamp:
+        1782841253
      sinceBlock:
+        615454
    }
```

Generated with discovered.json: 0x444b94e2ff7a4ceaf6cbbd1a0604446941743a25

# Diff at Tue, 14 Jul 2026 15:55:02 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@40c68fc8d6e39f5b4f69bb2e62b69938a949b435 block: 1783461693
- current timestamp: 1784044401

## Description

The ArbFilteredTransactionsManager now reports 278 added filtered transaction
hashes, up from 2 in the previous discovery. No filtered transaction hash has
been deleted. Transaction filtering is active: an authorized filterer can register
a transaction hash and make the state transition fail that transaction, including
one force-included from L1.

Governance was restructured on both L1 and L2:

- The single 2-of-3 admin multisig was replaced by a 7-of-8 multisig and a
  7-day timelock. The 7-of-8 multisig remains a direct executor, so upgrades can
  still bypass the timelock delay.
- A separate 6-of-8 multisig can propose and cancel timelock actions.
- The timelock and its admin contracts are now verified on Etherscan and
  Blockscout.

## Watched changes

```diff
    contract Safe (eth:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5) [GnosisSafe] {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x23A19d23e89166adedbDcB432518AB01e4272D94","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","role":".owner","via":[{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0x23A19d23e89166adedbDcB432518AB01e4272D94","role":"admin","via":[{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0x6a2E3a1e16FC29f27Ce61429746D558d656975bB","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0x85001CC4867C5e1C22dA4B79BB8852B9e2a06da0","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]},{"permission":"upgrade","from":"eth:0xF7e12b9614b509C747ab4423bC4ACF923759Cf1B","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}]
      directlyReceivedPermissions:
-        [{"permission":"act","from":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf","role":".executors"}]
    }
```

```diff
    contract UpgradeExecutor (eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      values.accessControl.EXECUTOR_ROLE.members.0:
+        "eth:0x7Ae50886c7EA0394613aa7Dcc287a5c9650784b6"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "eth:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5"
+        "eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465"
      values.executors.0:
+        "eth:0x7Ae50886c7EA0394613aa7Dcc287a5c9650784b6"
      values.executors.0:
-        "eth:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5"
+        "eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465"
      directlyReceivedPermissions.2:
+        {"permission":"interact","from":"eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465","description":"manage all access control roles.","role":".defaultAdminAC"}
    }
```

```diff
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A] {
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
      values.filteredTransactionsAdded:
-        2
+        278
    }
```

```diff
-   Status: DELETED
    contract SafeL2 (robinhood:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5) [GnosisSafe]
    +++ description: None
```

```diff
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor] {
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
      values.accessControl.EXECUTOR_ROLE.members.1:
+        "robinhood:0x6b9F63817F1442e40Bb9c3C2207758934C323FdC"
      values.accessControl.EXECUTOR_ROLE.members.1:
-        "robinhood:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5"
+        "robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173"
      values.executors.1:
+        "robinhood:0x6b9F63817F1442e40Bb9c3C2207758934C323FdC"
      values.executors.1:
-        "robinhood:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5"
+        "robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173"
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF","role":".owner"}
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","description":"manage all access control roles.","role":".defaultAdminAC"}
    }
```

```diff
    EOA  (robinhood:0x663703B4bC1F5e896Af2854548d6380F45F1C5D0) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","from":"robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173","role":"admin","via":[{"address":"robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF"},{"address":"robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09"}]}
    }
```

```diff
+   Status: CREATED
    contract Safe (eth:0x0fc5c64074641e677Fb86bCE80303a2eE64344Ac) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x4e393071053C5d95771b1B716857d65cdf5B1839) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Safe (eth:0x7Ae50886c7EA0394613aa7Dcc287a5c9650784b6) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Safe (eth:0xbFc2b53552513174A0B006D4799B39871fe0CA1d) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract TimelockController (eth:0xE1e825D15192457d05a251715C3e2Cab0F8CF465) [global/TimelockController]
    +++ description: A timelock with access control. The current minimum delay is 7d.
```

```diff
+   Status: CREATED
    contract SafeL2 (robinhood:0x3A0C507Cc7F8785C877359ad49d0476966d17a1C) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SafeL2 (robinhood:0x4C0360aFedD31e53718e4343F95E40b692402462) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract TimelockController (robinhood:0x560C81fe78FcC276e460524428f1a62057Ca8173) [global/TimelockController]
    +++ description: A timelock with access control. The current minimum delay is 7d.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (robinhood:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SafeL2 (robinhood:0x6b9F63817F1442e40Bb9c3C2207758934C323FdC) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
...:0x4e393071053C5d95771b1B716857d65cdf5B1839.sol |  184 +++
 ...:0x672Da8B43058D1bC78956d71d9A208E168E2a3EF.sol |  189 +++
 .../Safe.sol                                       |    0
 .../SafeProxy.p.sol                                |    0
 .../Safe.sol                                       | 1216 +++++++++++++++
 .../SafeProxy.p.sol                                |    0
 .../Safe.sol                                       | 1216 +++++++++++++++
 .../SafeProxy.p.sol                                |   42 +
 .../Safe.sol                                       | 1216 +++++++++++++++
 .../SafeProxy.p.sol                                |   42 +
 .../SafeL2.sol                                     |    0
 .../SafeProxy.p.sol                                |   42 +
 .../SafeL2.sol                                     | 1286 ++++++++++++++++
 .../SafeProxy.p.sol                                |   42 +
 .../SafeL2.sol                                     | 1286 ++++++++++++++++
 .../SafeProxy.p.sol                                |   42 +
 .../TimelockControllerUpgradeable.sol              | 1577 ++++++++++++++++++++
 .../TransparentUpgradeableProxy.p.sol              | 1038 +++++++++++++
 .../TimelockControllerUpgradeable.sol              | 1577 ++++++++++++++++++++
 .../TransparentUpgradeableProxy.p.sol              | 1038 +++++++++++++
 20 files changed, 12033 insertions(+)
```

Generated with discovered.json: 0xd4ee2b65c075a2e41ae1b9b1350dde933a74c0ac

# Diff at Tue, 07 Jul 2026 22:02:36 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1fd9d39064602bc28714717ec6eae23c740b472b block: 1782988636
- current timestamp: 1783461693

## Description

ProxyAdmin, Inbox and the eight upgradeable proxies became verified on Etherscan; the permission view now shows the upgrade chain through ProxyAdmin.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782988636 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD) [global/ProxyAdmin] {
    +++ description: None
      unverified:
-        true
      receivedPermissions:
-        [{"permission":"upgrade","from":"eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D","role":"admin"},{"permission":"upgrade","from":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf","role":"admin"},{"permission":"upgrade","from":"eth:0x6a2E3a1e16FC29f27Ce61429746D558d656975bB","role":"admin"},{"permission":"upgrade","from":"eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa","role":"admin"},{"permission":"upgrade","from":"eth:0x85001CC4867C5e1C22dA4B79BB8852B9e2a06da0","role":"admin"},{"permission":"upgrade","from":"eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96","role":"admin"},{"permission":"upgrade","from":"eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4","role":"admin"},{"permission":"upgrade","from":"eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3","role":"admin"},{"permission":"upgrade","from":"eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9","role":"admin"},{"permission":"upgrade","from":"eth:0xF7e12b9614b509C747ab4423bC4ACF923759Cf1B","role":"admin"}]
      values.owner:
+        "eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"
      implementationNames.eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD:
-        ""
+        "ProxyAdmin"
      template:
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0xae641c7d7a83bba7fa913b9544f946dc23ca0527c2f4abb9c6a3496f49375218"]
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D","role":"admin"},{"permission":"upgrade","from":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf","role":"admin"},{"permission":"upgrade","from":"eth:0x6a2E3a1e16FC29f27Ce61429746D558d656975bB","role":"admin"},{"permission":"upgrade","from":"eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa","role":"admin"},{"permission":"upgrade","from":"eth:0x85001CC4867C5e1C22dA4B79BB8852B9e2a06da0","role":"admin"},{"permission":"upgrade","from":"eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96","role":"admin"},{"permission":"upgrade","from":"eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4","role":"admin"},{"permission":"upgrade","from":"eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3","role":"admin"},{"permission":"upgrade","from":"eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9","role":"admin"},{"permission":"upgrade","from":"eth:0xF7e12b9614b509C747ab4423bC4ACF923759Cf1B","role":"admin"}]
    }
```

```diff
    contract Inbox (eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      unverified:
-        true
      sourceHashes.0:
-        null
+        "0xd87f004d37330210f1eb137e4498b14ba6340f079eaa0e9e7a22c1d4f76dde7d"
      implementationNames.eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D:
-        ""
+        "TransparentUpgradeableProxy"
    }
```

```diff
    contract Safe (eth:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"upgrade","from":"eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","from":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","from":"eth:0x6a2E3a1e16FC29f27Ce61429746D558d656975bB","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","from":"eth:0x85001CC4867C5e1C22dA4B79BB8852B9e2a06da0","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","from":"eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.9:
+        {"permission":"upgrade","from":"eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
      receivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0xF7e12b9614b509C747ab4423bC4ACF923759Cf1B","role":"admin","via":[{"address":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD"},{"address":"eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf"}]}
    }
```

```diff
    contract RollupProxy (eth:0x23A19d23e89166adedbDcB432518AB01e4272D94) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      unverified:
-        true
      sourceHashes.0:
-        null
+        "0xceae1f18c42f53fe2c8af2f1e6997f71f806199ea36af2e17279efdb25f798a6"
      implementationNames.eth:0x23A19d23e89166adedbDcB432518AB01e4272D94:
-        ""
+        "RollupProxy"
    }
```

```diff
    contract UpgradeExecutor (eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      unverified:
-        true
      sourceHashes.0:
-        null
+        "0xd87f004d37330210f1eb137e4498b14ba6340f079eaa0e9e7a22c1d4f76dde7d"
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD","role":".owner"}
      implementationNames.eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf:
-        ""
+        "TransparentUpgradeableProxy"
    }
```

```diff
    contract EdgeChallengeManager (eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      unverified:
-        true
      sourceHashes.0:
-        null
+        "0xd87f004d37330210f1eb137e4498b14ba6340f079eaa0e9e7a22c1d4f76dde7d"
      implementationNames.eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa:
-        ""
+        "TransparentUpgradeableProxy"
    }
```

```diff
    contract SequencerInbox (eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      unverified:
-        true
      sourceHashes.0:
-        null
+        "0xd87f004d37330210f1eb137e4498b14ba6340f079eaa0e9e7a22c1d4f76dde7d"
      implementationNames.eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96:
-        ""
+        "TransparentUpgradeableProxy"
    }
```

```diff
    contract RollupEventInbox (eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      unverified:
-        true
      sourceHashes.0:
-        null
+        "0xd87f004d37330210f1eb137e4498b14ba6340f079eaa0e9e7a22c1d4f76dde7d"
      implementationNames.eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4:
-        ""
+        "TransparentUpgradeableProxy"
    }
```

```diff
    contract Bridge (eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      unverified:
-        true
      sourceHashes.0:
-        null
+        "0xd87f004d37330210f1eb137e4498b14ba6340f079eaa0e9e7a22c1d4f76dde7d"
      implementationNames.eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3:
-        ""
+        "TransparentUpgradeableProxy"
    }
```

```diff
    contract Outbox (eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      unverified:
-        true
      sourceHashes.0:
-        null
+        "0xd87f004d37330210f1eb137e4498b14ba6340f079eaa0e9e7a22c1d4f76dde7d"
      implementationNames.eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9:
-        ""
+        "TransparentUpgradeableProxy"
    }
```

```diff
+   Status: CREATED
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A]
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
```

```diff
+   Status: CREATED
    contract SafeL2 (robinhood:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor]
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (robinhood:0xa3Acd31AFb851B4eB9DAD00F5204c01D924267dF) [global/ProxyAdmin]
    +++ description: None
```

Generated with discovered.json: 0x1e2edb2d1a274576e1bfa40dd36649d8608e749a

# Diff at Mon, 06 Jul 2026 12:22:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- current timestamp: 1783340534

## Description

Adds L2 (robinhood chain) discovery of the ArbOS 61 transaction-filtering
mechanism, its authorized filterers, and the L2-side governance that controls it.

- **ArbFilteredTransactionsManager** (`robinhood:0x…74`) — the ArbOS 61
  transaction-filtering precompile. `filteredTransactionsAdded = 2`,
  `filteredTransactionsDeleted = 0`: two transactions are currently on the
  censored list. The state transition function forcibly fails a filtered
  transaction, including one force-included via the L1 delayed inbox, without
  delay. Its `transactionFilterers` set holds the addresses authorized to
  register/remove entries here. Precompiles have no verifiable on-chain
  bytecode, so its source is pointed at the Nitro implementation.
- **TransactionFilterer** (`robinhood:0xebDc…24b7`) — EOA authorized to
  register/remove transaction hashes in the precompile above.
- **L2UpgradeExecutor** (`robinhood:0x2A15…5C09`) — the sole ArbOS chain owner,
  which can add or remove transaction filterers.
- **SafeL2** (`robinhood:0x1F3B…31C5`) — the 2-of-3 Gnosis Safe holding
  `EXECUTOR_ROLE` on the L2UpgradeExecutor (same address as the L1 governance Safe).
- **ProxyAdmin** (`robinhood:0xa3Ac…67dF`) — admin of the L2UpgradeExecutor proxy.

## Changes

```diff
+   Status: CREATED
    contract ArbFilteredTransactionsManager (robinhood:0x0000000000000000000000000000000000000074) [N/A]
    +++ description: ArbOS 61 transaction-filtering precompile. An authorized filterer registers tx hashes here; the state transition function then forcibly fails those transactions, including force-included ones, without delay.
```

```diff
+   Status: CREATED
    contract SafeL2 (robinhood:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2UpgradeExecutor (robinhood:0x2A153c6A1B66DBc930a8d7017230ab0253005C09) [orbitstack/UpgradeExecutor]
    +++ description: ArbOS chain owner (UpgradeExecutor). Manages the ArbOwner chain-owner set and the transaction-filterer set, and can upgrade ArbOS configuration without delay.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (robinhood:0xa3Acd31AFb851B4eB9DAD00F5204c01D924267dF) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    EOA TransactionFilterer (robinhood:0xebDc18A1F5C42fC25552eA233fAcf4054DF224b7)
    +++ description: None
```

Generated with discovered.json: 0x2c1745b43c2422d989b78335e3a9218864c2a226

# Diff at Thu, 02 Jul 2026 10:38:22 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- current timestamp: 1782988636

## Description

Initial discovery.

The chain uses ArbOS 61 core contracts, newer builds of standard Orbit contracts.

- **SequencerInbox** — [diff](https://disco.l2beat.com/diff/eth:0x98a58ADAb0f8A66A1BF4544d804bc0475dff32c7/eth:0xb015D78fb9B890e96FD3E23819b2C8D9fffA3cC5)
  Adds an owner-only `setFeeTokenPricer` (inert here: `isUsingFeeToken=false`, `feeTokenPricer=0x0`), a custom-DA header flag (`0x01`, unused — chain posts blobs), and delay-proof paths. No new actors beyond the existing owner/batchPoster.
- **RollupProxy (RollupAdminLogic)** — [diff](https://disco.l2beat.com/diff/eth:0x7FC126FF51183a78C5E0437467f325f661D8Df17/eth:0xAb7A44CE7e66963d2116dCe74AB63eeF88266C82)
  ArbOS 61 admin logic; all setters (allowlist, fee-token, batch-poster mgr, AFK-whitelist) stay owner-gated — covered by the template `owner` permission.
- **RollupProxy (RollupUserLogic)** — [diff](https://disco.l2beat.com/diff/eth:0x6490bA0a60Cc7d3a59C9eeE135D9eeD24553a60d/eth:0xedC23dFC7D1e57EC07eA5ff7419634DbAe08Ed2C)
  ArbOS 61 user logic; BoLD assertion/force-inclusion flow and `getValidators` proposer set unchanged.
- **RollupEventInbox** — [diff](https://disco.l2beat.com/diff/eth:0x6D576E220Cb44C3E8eF75D0EfBeb1Ff041e2E4A5/eth:0x796FeE4adceD1cb47a3e3d1B6925472F8fC8f1f9)
  BoLD event inbox; only `initialize` is rollup-gated, no standing permissions.
- **OneStepProofEntry** — [diff](https://disco.l2beat.com/diff/eth:0x8Faa21891B0b928afEbd5314D1D313f8f7B34DaC/eth:0x5087a6fD526eFD5c6770d94D0c325de0e2A2c44D)
  Proof dispatcher (ArbOS 61 opcode set); immutable constructor-set prover addresses, no mutable state, no permissions.
- **OneStepProver0** — [diff](https://disco.l2beat.com/diff/eth:0x2dCCAbE89cF76132619a9B18e9F9e48E837222b5/eth:0x6fE84aC811EBEcd888Eca93757fEa378Bb03b00c)
  Stateless one-step WASM verifier; ArbOS 61 opcode updates only, no state/permissions.
- **OneStepProverMath** — [diff](https://disco.l2beat.com/diff/eth:0xCf4b98cFF2976E4eb579B9498f398b5bd279A6eD/eth:0x4B15E064d5d55705E89080bDEA4BFe4cF20D6114)
  Stateless math-opcode verifier; ArbOS 61 opcode updates only, no state/permissions.
- **OneStepProverMemory** — [diff](https://disco.l2beat.com/diff/eth:0x1cD76B9C33b2e3b04D7B181399d492B3e49AD7fB/eth:0x665CEA1cA6C36aB701f4C6AE895b156f79C51c35)
  Stateless memory-opcode verifier; ArbOS 61 opcode updates only, no state/permissions.
- **OneStepProverHostIo** — [diff](https://disco.l2beat.com/diff/eth:0x0003A96B27ce73505b43ea1b71a5aB06bec568C4/eth:0xe1aAfAfBde42f043495B39d1a15a58E91c894Fbf)
  Host-io verifier (ArbOS 61 host-io/opcode updates); immutable `customDAValidator` (`0x0` here, so custom-DA proof paths revert), no mutable state, no permissions.

## Initial discovery

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x1232813BDd40aa9d53066A880dE78a4Be70B90FD) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Inbox (eth:0x1A07cc4BD17E0118BdB54D70990D2158AbAD7a2D) [orbitstack/Inbox]
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x1F3Bdec08A161Ca9e5480feF33A3B2278c2931C5) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract RollupProxy (eth:0x23A19d23e89166adedbDcB432518AB01e4272D94) [orbitstack/RollupProxyBoLD]
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
```

```diff
+   Status: CREATED
    contract OneStepProverMath (eth:0x4B15E064d5d55705E89080bDEA4BFe4cF20D6114) [orbitstack/OneStepProverMath]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (eth:0x5087a6fD526eFD5c6770d94D0c325de0e2A2c44D) [orbitstack/OneStepProofEntry]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (eth:0x552603b4bc1f5E896AF2854548D6380f45f1B4bf) [orbitstack/UpgradeExecutor]
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (eth:0x665CEA1cA6C36aB701f4C6AE895b156f79C51c35) [orbitstack/OneStepProverMemory]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract L1GatewayRouter (eth:0x6a2E3a1e16FC29f27Ce61429746D558d656975bB) [orbitstack/GatewayRouter]
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
```

```diff
+   Status: CREATED
    contract EdgeChallengeManager (eth:0x6f38FC91105Fc9a43931DcA33450ab3315E3D4Fa) [orbitstack/EdgeChallengeManager]
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (eth:0x6fE84aC811EBEcd888Eca93757fEa378Bb03b00c) [orbitstack/OneStepProver0]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract L1ERC20Gateway (eth:0x85001CC4867C5e1C22dA4B79BB8852B9e2a06da0) [orbitstack/ERC20Gateway]
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
```

```diff
+   Status: CREATED
    contract SequencerInbox (eth:0xBd0D173EEb87D57A09521c24388a12789F33ba96) [orbitstack/SequencerInbox]
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract Wrapped Ether Token (eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract RollupEventInbox (eth:0xc34f4907822d1cDC6aE3038Be22e6f12DEa35bd4) [orbitstack/RollupEventInbox]
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract Bridge (eth:0xDf8755334ce7A73cCF6b581C02eA649AE3E864b3) [orbitstack/Bridge]
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (eth:0xe1aAfAfBde42f043495B39d1a15a58E91c894Fbf) [orbitstack/OneStepProverHostIo]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Outbox (eth:0xf0ce991ea4A0d2400A4AB49b20ae333f6Dce3DE9) [orbitstack/Outbox]
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract L1WethGateway (eth:0xF7e12b9614b509C747ab4423bC4ACF923759Cf1B) [N/A]
    +++ description: None
```
