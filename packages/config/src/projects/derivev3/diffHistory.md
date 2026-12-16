Generated with discovered.json: 0x6e088e4d75ba66add108b22a5071903566ee0f24

# Diff at Wed, 16 Dec 2026 11:49:40 GMT:

- id: 745b102e
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7152a933df17180783d6b6b2d4fbb3f2596c9870 block: 1794850814
- current timestamp: 1797419720

## Description

DeriveTimelock minimum delay 4h → 1d. Owner actions through the Derive Bypass Multisig (6/8) still take effect immediately.
The Derive Owner Multisig, Derive Multisig and Derive Guardian Multisig carry a Phylax CredibleSafeGuard. Their owner transactions execute only in blocks that a builder whitelisted in the Phylax CredibleRegistry marked as credible. The guard lets every transaction through when no block was marked within the last 600 blocks or the registry cannot be read. It also blocks enabling new modules. Each Safe has a RemoveGuardModule, through which the Derive Bypass Multisig can remove the guard 7d after queuing the removal. The guard itself only checks the mark. Which assertions the builders enforce is decided offchain, and nothing onchain ties the registry to a Phylax StateOracle.
Derive Guardian Multisig: six members replaced, threshold 2/7 unchanged.
WithdrawalOutbox: three EOA recipients get their own withdrawal rate-limit buckets ($2M capacity, $1M/h refill) instead of the shared global bucket. The static prices that charge the rate limits drop (WBTC $83,800 → $52,700, WETH $2,690 → $1,600), so more tokens fit into each limit. One pauser EOA added.

## Watched changes

```diff
    contract DeriveTimelock (eth:0x12D612647e8bcacec9148e477CAdE67bD07abc78) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      description:
-        "A timelock with access control. The current minimum delay is 4h."
+        "A timelock with access control. The current minimum delay is 1d."
+++ severity: HIGH
      values.getMinDelay:
-        14400
+        86400
+++ severity: HIGH
      values.getMinDelayFormatted:
-        "4h"
+        "1d"
    }
```

```diff
    contract Derive Multisig (eth:0x169a99B9958386a5D91E732Ed08B344946A92391) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0xE5E3114df218f912F0f03f9B2FAD4dB8BA7CC1F0"
      values.GnosisSafe_modules.0:
+        "eth:0xaa7A14198b24d4D813e4A40F7aCA0f3c527783CD"
      receivedPermissions.1.via.0.delay:
-        14400
+        86400
      receivedPermissions.3.via.1.delay:
-        14400
+        86400
      receivedPermissions.4.via.1.delay:
-        14400
+        86400
      receivedPermissions.5.via.1.delay:
-        14400
+        86400
      receivedPermissions.6.via.1.delay:
-        14400
+        86400
      receivedPermissions.7.via.1.delay:
-        14400
+        86400
      receivedPermissions.8.via.2.delay:
-        14400
+        86400
      receivedPermissions.9.via.2.delay:
-        14400
+        86400
      receivedPermissions.10.via.2.delay:
-        14400
+        86400
      receivedPermissions.11.via.2.delay:
-        14400
+        86400
      directlyReceivedPermissions.0.delay:
-        14400
+        86400
    }
```

```diff
    contract Derive Bypass Multisig (eth:0x5F8D40613d49179376a200cc808d322f4331453a) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x466ba3323793c1244563fb81383F92b056d46E75","description":"queue the removal of the transaction guard of eth:0x62c004a89EDBd7bECBdf54E14779B7e7F5b390F7, executable by anyone after 7d, and cancel it.","role":".recoverer"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xaa7A14198b24d4D813e4A40F7aCA0f3c527783CD","description":"queue the removal of the transaction guard of eth:0x169a99B9958386a5D91E732Ed08B344946A92391, executable by anyone after 7d, and cancel it.","role":".recoverer"}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0xcb6c6C3dD93CEDc9F52cd8c1EaeA55f0b3D098A1","description":"queue the removal of the transaction guard of eth:0x682CD085aC63739a9F44E069E91BB6AA09a312E8, executable by anyone after 7d, and cancel it.","role":".recoverer"}
    }
```

```diff
    contract Derive Owner Multisig (eth:0x62c004a89EDBd7bECBdf54E14779B7e7F5b390F7) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0xE5E3114df218f912F0f03f9B2FAD4dB8BA7CC1F0"
      values.GnosisSafe_modules.0:
+        "eth:0x466ba3323793c1244563fb81383F92b056d46E75"
    }
```

```diff
    contract Derive Guardian Multisig (eth:0x682CD085aC63739a9F44E069E91BB6AA09a312E8) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "eth:0x7E1fbF7631eCba68d08bC75534c0c56bb5600AD6"
+        "eth:0x2D067Fb91902425178bd464543D9261487E052b4"
      values.$members.1:
-        "eth:0x1034487e0B3442ab302b8368713773abEEeF2e44"
+        "eth:0xCd867FCA79F8f6eBC179F6D8b12e72451170119B"
      values.$members.2:
-        "eth:0x192b678f988738E7F5e2641B3EF0cde603566705"
+        "eth:0xFC00f3254d05bCB5d9A000Ba033f3EE88FdEDa13"
      values.$members.3:
-        "eth:0x87327f19d857ae3530169acEa0EDd4ab1064229E"
+        "eth:0x362eA212c0E4Ea18813A416B23E4f5FA65A10e9a"
      values.$members.4:
-        "eth:0x5759C0B7e9Dd894c1c4516558eE739746CF43f4f"
+        "eth:0xB31d598e8d5cE0140586a26fa69DB37535FafF83"
      values.$members.5:
-        "eth:0x5b216A8fdF0dc78807730a17EDC0374603E3666e"
+        "eth:0x3fB19Cca01054Eb0E7Cbd7544993408672E1bc96"
      values.$safeGuard:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0xE5E3114df218f912F0f03f9B2FAD4dB8BA7CC1F0"
      values.GnosisSafe_modules.0:
+        "eth:0xcb6c6C3dD93CEDc9F52cd8c1EaeA55f0b3D098A1"
    }
```

```diff
    contract WithdrawalOutbox (eth:0x7c743D79C9C595cE332314503d84cBBb4E85FA63) [derivev3/WithdrawalOutbox] {
    +++ description: Pays out withdrawals committed to by batches proven in eth:0xd330145C17fB6EF2a21ACf1275Ce683A305F58BB from the registered asset vaults, subject to USD-denominated per-recipient and global rate limits.
+++ description: Capacity and refill rate (USD, 6 decimals, per second) of each withdrawal rate-limit bucket.
+++ severity: MEDIUM
      values.bucketLimits.1:
+        {"recipient":"eth:0xfb1898bB5955FdD11704e397104c6a0e0725EB17","asset":"eth:0x0000000000000000000000000000000000000000","capacity":2000000000000,"refillRate":277777777}
+++ description: Capacity and refill rate (USD, 6 decimals, per second) of each withdrawal rate-limit bucket.
+++ severity: MEDIUM
      values.bucketLimits.2:
+        {"recipient":"eth:0x96E8a29B570Fc0436EEb31e5e510303AF5a2142d","asset":"eth:0x0000000000000000000000000000000000000000","capacity":2000000000000,"refillRate":277777777}
+++ description: Capacity and refill rate (USD, 6 decimals, per second) of each withdrawal rate-limit bucket.
+++ severity: MEDIUM
      values.bucketLimits.3:
+        {"recipient":"eth:0x80DCA3125961abD9D6E6B62b488Fa3c6d6cfff2E","asset":"eth:0x0000000000000000000000000000000000000000","capacity":2000000000000,"refillRate":277777777}
      values.pausers.7:
+        "eth:0x18e756fc6c3eA8200c97C4a9B32179fA9D698000"
      values.staticPrices.eth:0x7da2D398dddDfC946Efd2C758c4688D21887790d:
-        83800000000
+        52700000000
      values.staticPrices.eth:0xC1efE4c45B79250A29A5Dc66cCADc60DB0FcEEe8:
-        83800000000
+        52700000000
      values.staticPrices.eth:0xb901C7756a8EADeEDE3350353aceec73608ea9C4:
-        83800000000
+        52700000000
      values.staticPrices.eth:0xE201fCEfD4852f96810C069f66560dc25B2C7A55:
-        2690000000
+        1600000000
      values.staticPrices.eth:0x7F1FfBF00B05A280298C843f02ca293209756B49:
-        1500000
+        860000
      values.staticPrices.eth:0x8A7133556a94f74B694AC9f7908EEf53A1e612fE:
-        83800000000
+        52700000000
      values.staticPrices.eth:0x2C1Ba2ECA0B58E8899ff2341C25f14A80458bACc:
-        155000000
+        90600000
      values.staticPrices.eth:0xeaF03Bb3280C609d35E7F84d24a996c7C0b74F5f:
-        84000000000
+        53000000000
      values.staticPrices.eth:0x76eDB76a1593d9497922675bAb765E21bc45E5A3:
-        119000000
+        69000000
      values.staticPrices.eth:0xF30EE744fCfd135A135E6a4e327e01d0f697e6Ec:
-        2970000000
+        1780000000
      values.staticPrices.eth:0x69c7AADFfD607F74eE610f047f552CaDecabca4E:
-        3350000000
+        2000000000
    }
```

```diff
+   Status: CREATED
    contract RemoveGuardModule (eth:0x466ba3323793c1244563fb81383F92b056d46E75) [derivev3/RemoveGuardModule]
    +++ description: Safe module that can only remove the transaction guard of eth:0x62c004a89EDBd7bECBdf54E14779B7e7F5b390F7. The recoverer queues the removal, which anyone can execute 7d later. The Safe or the recoverer can cancel it.
```

```diff
+   Status: CREATED
    contract PhylaxMultisig (eth:0xa4556B53286206A9B50e65700C4372c9Be62b934) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract RemoveGuardModule (eth:0xaa7A14198b24d4D813e4A40F7aCA0f3c527783CD) [derivev3/RemoveGuardModule]
    +++ description: Safe module that can only remove the transaction guard of eth:0x169a99B9958386a5D91E732Ed08B344946A92391. The recoverer queues the removal, which anyone can execute 7d later. The Safe or the recoverer can cancel it.
```

```diff
+   Status: CREATED
    contract CredibleRegistry (eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70) [phylax/CredibleRegistry]
    +++ description: Records the last block a whitelisted builder marked as credible. isCredibleBlock() returns true from the marker to the end of that block and in calls with a zero gas price. Changes to the builder set and to the delay are timelocked for at least 3d.
```

```diff
+   Status: CREATED
    contract RemoveGuardModule (eth:0xcb6c6C3dD93CEDc9F52cd8c1EaeA55f0b3D098A1) [derivev3/RemoveGuardModule]
    +++ description: Safe module that can only remove the transaction guard of eth:0x682CD085aC63739a9F44E069E91BB6AA09a312E8. The recoverer queues the removal, which anyone can execute 7d later. The Safe or the recoverer can cancel it.
```

```diff
+   Status: CREATED
    contract CredibleSafeGuard (eth:0xE5E3114df218f912F0f03f9B2FAD4dB8BA7CC1F0) [phylax/CredibleSafeGuard]
    +++ description: Transaction guard of a Safe. Owner transactions execute only in a block that a builder of eth:0xbac71Fe7a8C78F49Eeb2D33b250988224796AF70 marked as credible, unless no block was marked within the last 600 blocks or the registry cannot be read. It also blocks enabling modules and setting the Safe as its own fallback handler. Module transactions skip the guard.
```

## Source code changes

```diff
.../projects/derivev3/.flat/CredibleRegistry.sol   | 1778 +++++++++++++++++++
 .../projects/derivev3/.flat/CredibleSafeGuard.sol  |  338 ++++
 .../derivev3/.flat/PhylaxMultisig/Safe.sol         | 1797 ++++++++++++++++++++
 .../derivev3/.flat/PhylaxMultisig/SafeProxy.p.sol  |   28 +
 ...:0x466ba3323793c1244563fb81383F92b056d46E75.sol |  160 ++
 ...:0xaa7A14198b24d4D813e4A40F7aCA0f3c527783CD.sol |  160 ++
 ...:0xcb6c6C3dD93CEDc9F52cd8c1EaeA55f0b3D098A1.sol |  160 ++
 7 files changed, 4421 insertions(+)
```

Generated with discovered.json: 0x02f330a64b7acada770d751aa24de42752e50dba

# Diff at Mon, 14 Dec 2026 17:52:49 GMT:

- id: 32d81ce7
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1794850814
- current timestamp: 1794850814

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794850814 (main branch discovery), not current.

```diff
    contract DeriveTimelock (eth:0x12D612647e8bcacec9148e477CAdE67bD07abc78) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 4h.
      values.$bytecodeAddresses:
+        ["eth:0x6082B6819Cc1D8aA0F3194971a2A116679F7C209"]
    }
```

```diff
    contract Derive Multisig (eth:0x169a99B9958386a5D91E732Ed08B344946A92391) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ProxyAdmin (eth:0x2c53cbB96fb65e8711dAAe530c87473789a13781) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SpotVault (eth:0x2e7dF4fAf35a1599979C7E764444e112d936ec42) [derivev3/SpotVault] {
    +++ description: Escrow for the collateral deposited to Derive. It grants eth:0x7c743D79C9C595cE332314503d84cBBb4E85FA63 unlimited allowance for approved tokens.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x7c743D79C9C595cE332314503d84cBBb4E85FA63"]
    }
```

```diff
    contract ProxyAdmin (eth:0x4EcBfaBF336a757FE82898e0e1083a6Cbb042C3D) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Derive Bypass Multisig (eth:0x5F8D40613d49179376a200cc808d322f4331453a) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Derive Owner Multisig (eth:0x62c004a89EDBd7bECBdf54E14779B7e7F5b390F7) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Derive Guardian Multisig (eth:0x682CD085aC63739a9F44E069E91BB6AA09a312E8) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract WithdrawalOutbox (eth:0x7c743D79C9C595cE332314503d84cBBb4E85FA63) [derivev3/WithdrawalOutbox] {
    +++ description: Pays out withdrawals committed to by batches proven in eth:0xd330145C17fB6EF2a21ACf1275Ce683A305F58BB from the registered asset vaults, subject to USD-denominated per-recipient and global rate limits.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xE201fCEfD4852f96810C069f66560dc25B2C7A55","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","eth:0xd330145C17fB6EF2a21ACf1275Ce683A305F58BB"]
    }
```

```diff
    contract DepositEscrow (eth:0xA20f87a5443E3Be4925109cA189134c825932560) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","eth:0xFec48bBC648bd2284520d862Ec67fc68F709915e"]
    }
```

```diff
    contract VerifiableApp (eth:0xd330145C17fB6EF2a21ACf1275Ce683A305F58BB) [derivev3/VerifiableApp] {
    +++ description: Holds the state root and verifies SP1 validity proofs for each batch through eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e. Each proof also commits to a Celestia header range and blob hash-chain, which this contract chains from a stored Celestia anchor and checks for freshness.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x7c743D79C9C595cE332314503d84cBBb4E85FA63","eth:0xE366CcA474968e33b777E13905829A3b800CFAD3"]
    }
```

```diff
    contract ProxyAdmin (eth:0xD773a38B81bBe7992209D6c4ef663c6A7F6cbfBd) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OnchainActionManager (eth:0xE366CcA474968e33b777E13905829A3b800CFAD3) [derivev3/OnchainActionManager] {
    +++ description: Entry point for L1 deposits and withdrawal requests. Every action is appended to an accumulator that batches consume in order.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x7c743D79C9C595cE332314503d84cBBb4E85FA63"]
    }
```

```diff
    contract ProxyAdmin (eth:0xeB26aA88C73D3a03fE82be3C241B6ccd2D596811) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract WithdrawFactory (eth:0xFec48bBC648bd2284520d862Ec67fc68F709915e) [derivev3/WithdrawFactory] {
    +++ description: Deploys a deterministic escrow per recipient and destination chain. Withdrawals paid to such an escrow are bridged onward by keepers via LayerZero OFT or CCIP.
      values.$bytecodeAddresses:
+        ["eth:0x3D602d80600A3D3981F3363d3d373d3D3D363d73","eth:0xA20f87a5443E3Be4925109cA189134c825932560","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

Generated with discovered.json: 0x596fc4eef0d9ba4eeea39f295a2e3af6320c686a

# Diff at Mon, 07 Dec 2026 10:10:36 GMT:

- id: 7501db55
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1794850814
- current timestamp: 1794850814

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794850814 (main branch discovery), not current.

```diff
    contract Derive Multisig (eth:0x169a99B9958386a5D91E732Ed08B344946A92391) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Derive Bypass Multisig (eth:0x5F8D40613d49179376a200cc808d322f4331453a) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Derive Owner Multisig (eth:0x62c004a89EDBd7bECBdf54E14779B7e7F5b390F7) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Derive Guardian Multisig (eth:0x682CD085aC63739a9F44E069E91BB6AA09a312E8) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x06c18e97bd457da7e7599b2014b16f1a61e455e5

# Diff at Mon, 16 Nov 2026 17:41:17 GMT:

- id: 710bc3f5
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- current timestamp: 1794850814

## Description

Initial discovery of Derive V3: VerifiableApp, OnchainActionManager, WithdrawalOutbox, SpotVault, WithdrawFactory, their owner multisig with its timelock and bypass members, the guardian, pausers and keepers.

## Initial discovery

```diff
+   Status: CREATED
    contract DeriveTimelock (eth:0x12D612647e8bcacec9148e477CAdE67bD07abc78) [global/TimelockController]
    +++ description: A timelock with access control. The current minimum delay is 4h.
```

```diff
+   Status: CREATED
    contract Derive Multisig (eth:0x169a99B9958386a5D91E732Ed08B344946A92391) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x2c53cbB96fb65e8711dAAe530c87473789a13781) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SpotVault (eth:0x2e7dF4fAf35a1599979C7E764444e112d936ec42) [derivev3/SpotVault]
    +++ description: Escrow for the collateral deposited to Derive. It grants eth:0x7c743D79C9C595cE332314503d84cBBb4E85FA63 unlimited allowance for approved tokens.
```

```diff
+   Status: CREATED
    external contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x4EcBfaBF336a757FE82898e0e1083a6Cbb042C3D) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Derive Bypass Multisig (eth:0x5F8D40613d49179376a200cc808d322f4331453a) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Derive Owner Multisig (eth:0x62c004a89EDBd7bECBdf54E14779B7e7F5b390F7) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Derive Guardian Multisig (eth:0x682CD085aC63739a9F44E069E91BB6AA09a312E8) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract WithdrawalOutbox (eth:0x7c743D79C9C595cE332314503d84cBBb4E85FA63) [derivev3/WithdrawalOutbox]
    +++ description: Pays out withdrawals committed to by batches proven in eth:0xd330145C17fB6EF2a21ACf1275Ce683A305F58BB from the registered asset vaults, subject to USD-denominated per-recipient and global rate limits.
```

```diff
+   Status: CREATED
    contract DepositEscrow (eth:0xA20f87a5443E3Be4925109cA189134c825932560) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract VerifiableApp (eth:0xd330145C17fB6EF2a21ACf1275Ce683A305F58BB) [derivev3/VerifiableApp]
    +++ description: Holds the state root and verifies SP1 validity proofs for each batch through eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e. Each proof also commits to a Celestia header range and blob hash-chain, which this contract chains from a stored Celestia anchor and checks for freshness.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0xD773a38B81bBe7992209D6c4ef663c6A7F6cbfBd) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract OnchainActionManager (eth:0xE366CcA474968e33b777E13905829A3b800CFAD3) [derivev3/OnchainActionManager]
    +++ description: Entry point for L1 deposits and withdrawal requests. Every action is appended to an accumulator that batches consume in order.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0xeB26aA88C73D3a03fE82be3C241B6ccd2D596811) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract WithdrawFactory (eth:0xFec48bBC648bd2284520d862Ec67fc68F709915e) [derivev3/WithdrawFactory]
    +++ description: Deploys a deterministic escrow per recipient and destination chain. Withdrawals paid to such an escrow are bridged onward by keepers via LayerZero OFT or CCIP.
```

```diff
+   Status: CREATED
    external contract (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```
