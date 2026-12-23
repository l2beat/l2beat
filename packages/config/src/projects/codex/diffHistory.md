Generated with discovered.json: 0xd38ab5099962faaa539abc112d5ee3310133f731

# Diff at Thu, 17 Dec 2026 09:53:31 GMT:

- id: 6b1944f5
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@3b8d25022de66cba8b5d575cd61f34f130fbc4f0 block: 1796906280
- current timestamp: 1796906280

## Description

Add proposer and challenger permissions on DisputeGameFactory CWIA fields.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796906280 (main branch discovery), not current.

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x6A3855dc26e2beA8Ac73f82Cda79f3808B6C6F6C","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challengerFromDGF"}
    }
```

```diff
    EOA (eth:0xfa223Ca11fB977427A9D38f544161E2E2e232326) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x6A3855dc26e2beA8Ac73f82Cda79f3808B6C6F6C","description":"Allowed to post new state roots of the current layer to the host chain.","role":".proposerFromDGF"}]
    }
```

Generated with discovered.json: 0xcaf0994ba9f1915f6fe8dbe3aea027f04a35bb02

# Diff at Tue, 15 Dec 2026 09:08:06 GMT:

- id: 7a23c36d
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@0ae9ff3075f104990f0a909efecf3b411863d765 block: 1795716090
- current timestamp: 1796906280

## Description

Upgrade 21 (op-contracts/v9.0.0) through OPContractsManagerV2 9.0.3. ETH moves from OptimismPortal2 into a new ETHLockbox, and pause and guardian checks go through the ETHLockbox instead of the SystemConfig. Messenger withdrawals can no longer get stuck when relaying them on L1 runs out of gas: the L1CrossDomainMessenger keeps back 135,000 gas (was 40,000) to record a failed message, and OptimismPortal2 reverts the finalization if it still cannot. Anyone can delete a withdrawal proof whose dispute game lost or was blacklisted. The permissioned game and its prestate are unchanged; its init bond goes 0 → 1 wei. SystemConfig: unsafe block signer rotated; `minBaseFee` 0 → 0.05 gwei, a floor on the L2 base fee.
Conduit Multisig 1: member added; threshold 4/10 → 4/11.
Version changes and implementation diffs:
- SystemConfig 3.14.2 -> 4.3.0: https://disco.l2beat.com/diff/eth:0x42Ad0173051225Ac784100e9acD43349707F4db9/eth:0xADe27248542c0F3E89b49e4eB76155e267F14377
- OptimismPortal2 5.6.1 -> 6.1.0: https://disco.l2beat.com/diff/eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2/eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645
- AnchorStateRegistry 3.9.0 -> 4.0.0: https://disco.l2beat.com/diff/eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281/eth:0x2b27299C577d4720100e2735b652444DcEa652D0
- DelayedWETH 1.5.1 -> 2.0.0: https://disco.l2beat.com/diff/eth:0xE440CC08A71694C8229323803F59024E3144630e/eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15
- L1CrossDomainMessenger 2.11.1 -> 2.13.0: https://disco.l2beat.com/diff/eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0/eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448

## Watched changes

```diff
    contract L1CrossDomainMessenger (eth:0x2506277D5Ebcda7D9a53728FB3272C007646294c) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x694050f95b40e6d92ee91ca0f60acb9c4a74d1b0325c33fd4bd7445fde90e806"
+        "0xcbacb373c2208a2fe5c4a368b85facbfda196159950f1e854f67a6aa9ae89cc2"
      values.$implementation:
-        "eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"
+        "eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448"
      values.$pastUpgrades.10:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.11:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"]]
      values.$pastUpgrades.12:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.13:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"]]
      values.$pastUpgrades.14:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.15:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448"]]
      values.$pastUpgrades.16:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.17:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448"]]
      values.$upgradeCount:
-        10
+        18
      values.version:
-        "2.11.1"
+        "2.13.0"
      implementationNames.eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract ProxyAdmin (eth:0x39655086EE0576E918228525EF1473BD28A74Ead) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x672a45359185C8B3E0F3fFdEa9B291BB766405d0","role":"admin"}
    }
```

```diff
    contract L1ERC721Bridge (eth:0x49FeCE81C4cd766e171cCB06E8c8a210495Dda11) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.10:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.11:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$pastUpgrades.12:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.13:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$pastUpgrades.14:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.15:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$pastUpgrades.16:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.17:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$upgradeCount:
-        10
+        18
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x0653A0Cc6D1Bca2d33dC5278cFEfEE7Cb2d764e7"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
      receivedPermissions.9:
+        {"permission":"upgrade","from":"eth:0x672a45359185C8B3E0F3fFdEa9B291BB766405d0","role":"admin","via":[{"address":"eth:0x39655086EE0576E918228525EF1473BD28A74Ead"}]}
    }
```

```diff
    contract AnchorStateRegistry (eth:0x4A7aF09921118d0983EA61d69d2Bcdb540a6eF3e) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      sourceHashes.1:
-        "0x10f64124093daab87c84d97148854054f9622bf86e09e98d496f123be3368122"
+        "0x7197656ab0e2deaeee836e2a501e55ae1822f623a5467bd7dde5c8aeeecff5bc"
      values.$implementation:
-        "eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"
+        "eth:0x2b27299C577d4720100e2735b652444DcEa652D0"
      values.$pastUpgrades.4:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"]]
      values.$pastUpgrades.6:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"]]
      values.$pastUpgrades.8:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2b27299C577d4720100e2735b652444DcEa652D0"]]
      values.$pastUpgrades.10:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.11:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2b27299C577d4720100e2735b652444DcEa652D0"]]
      values.$upgradeCount:
-        4
+        12
      values.systemConfig:
-        "eth:0x8158147fdc49839fa2ef6eE39fB6bbC39EEC42A6"
      values.version:
-        "3.9.0"
+        "4.0.0"
      values.ethLockbox:
+        "eth:0x672a45359185C8B3E0F3fFdEa9B291BB766405d0"
      implementationNames.eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281:
-        "AnchorStateRegistry"
      implementationNames.eth:0x2b27299C577d4720100e2735b652444DcEa652D0:
+        "AnchorStateRegistry"
    }
```

```diff
    contract OptimismPortal2 (eth:0x52759C07A759c81BAab28AE1BE5A19e6450959bD) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0xe1df4caf26d9a0735bd53eeb020546840bd2f2fd4d0d9e2519f873306b5e19b1"
+        "0x9ee4540859351bc4af37b89f7fa89dc8e2155d3c50d5014479d4e2f1fb12e110"
      values.$bytecodeAddresses.1:
+        "eth:0x4200000000000000000000000000000000000007"
      values.$implementation:
-        "eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2"
+        "eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645"
      values.$pastUpgrades.10:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.11:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x1005217ad392DC64CEf501FA1777A27D42166748"]]
      values.$pastUpgrades.12:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.13:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x1005217ad392DC64CEf501FA1777A27D42166748"]]
      values.$pastUpgrades.14:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.15:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645"]]
      values.$pastUpgrades.16:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.17:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645"]]
      values.$upgradeCount:
-        10
+        18
+++ severity: HIGH
      values.ethLockbox:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x672a45359185C8B3E0F3fFdEa9B291BB766405d0"
      values.version:
-        "5.6.1"
+        "6.1.0"
      implementationNames.eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2:
-        "OptimismPortal2"
      implementationNames.eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645:
+        "OptimismPortal2"
    }
```

```diff
    contract DisputeGameFactory (eth:0x6A3855dc26e2beA8Ac73f82Cda79f3808B6C6F6C) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      values.$pastUpgrades.7:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.8:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$pastUpgrades.9:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.10:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$pastUpgrades.11:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.12:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$pastUpgrades.13:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.14:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$upgradeCount:
-        7
+        15
      values.initBondGame1:
-        0
+        1
    }
```

```diff
    contract SystemConfig (eth:0x8158147fdc49839fa2ef6eE39fB6bbC39EEC42A6) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x3d8e7cdbbdbf274bba0a11a060b01d5a50e3a478683af9ec079874d1758576d6"
+        "0x97fbf6193d46623d373018a57d173d3ba7f7b72f4bc41481d30660dbce223e17"
      values.$implementation:
-        "eth:0x42Ad0173051225Ac784100e9acD43349707F4db9"
+        "eth:0xADe27248542c0F3E89b49e4eB76155e267F14377"
      values.$pastUpgrades.11:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.12:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x670b850A235A6fA98cD7a195eB139D0277E471fA"]]
      values.$pastUpgrades.13:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.14:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x670b850A235A6fA98cD7a195eB139D0277E471fA"]]
      values.$pastUpgrades.15:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.16:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xADe27248542c0F3E89b49e4eB76155e267F14377"]]
      values.$pastUpgrades.17:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.18:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xADe27248542c0F3E89b49e4eB76155e267F14377"]]
      values.$upgradeCount:
-        11
+        19
      values.BATCH_INBOX_SLOT:
-        "0x71ac12829d66ee73d8d95bff50b3589745ce57edae70a3fb111a2342464dc597"
      values.batchInbox:
-        "eth:0x001EDe0D7b2b41827b35EEf7B97B8523035Df8A9"
+++ description: Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP).
+++ severity: HIGH
      values.enabledFeatures.0:
+        "0x4554485f4c4f434b424f58000000000000000000000000000000000000000000"
      values.getAddresses.opcm:
-        "eth:0xbfb9219d933ec96Ac99C4f3D7231eFE43757811F"
+        "eth:0x3EDa4dF28aC3Dc1CBB49796410052c3ca32b1E6b"
      values.lastUsedOPCM:
-        "eth:0xbfb9219d933ec96Ac99C4f3D7231eFE43757811F"
+        "eth:0x3EDa4dF28aC3Dc1CBB49796410052c3ca32b1E6b"
      values.lastUsedOPCMVersion:
-        "7.1.17"
+        "9.0.3"
      values.minBaseFee:
-        0
+        50000000
      values.unsafeBlockSigner:
-        "eth:0x4720C8101132069ffe3358CC19a430919Ae6BCF6"
+        "eth:0x30Ad9C8432A91B007050d9dB26e0592AF418107d"
      values.version:
-        "3.14.2"
+        "4.3.0"
      implementationNames.eth:0x42Ad0173051225Ac784100e9acD43349707F4db9:
-        "SystemConfig"
      implementationNames.eth:0xADe27248542c0F3E89b49e4eB76155e267F14377:
+        "SystemConfig"
    }
```

```diff
    contract DelayedWETH (eth:0x817285C393923BA047f41281c9d52d1A2b24419C) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x4261e89f13bbc8c62ec81929edcaffd5d0ce457496741bd4cacc527722a3f5e2"
+        "0x02609c2374653d3ec97ddd154d41a72c2eb2335ffc0405b036171512f6d7b187"
      values.$implementation:
-        "eth:0xE440CC08A71694C8229323803F59024E3144630e"
+        "eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15"
      values.$pastUpgrades.2:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.3:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xE440CC08A71694C8229323803F59024E3144630e"]]
      values.$pastUpgrades.4:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xE440CC08A71694C8229323803F59024E3144630e"]]
      values.$pastUpgrades.6:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15"]]
      values.$pastUpgrades.8:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15"]]
      values.$upgradeCount:
-        2
+        10
      values.systemConfig:
-        "eth:0x8158147fdc49839fa2ef6eE39fB6bbC39EEC42A6"
      values.version:
-        "1.5.1"
+        "2.0.0"
      values.ethLockbox:
+        "eth:0x672a45359185C8B3E0F3fFdEa9B291BB766405d0"
      implementationNames.eth:0xE440CC08A71694C8229323803F59024E3144630e:
-        "DelayedWETH"
      implementationNames.eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15:
+        "DelayedWETH"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x95e35F6395918c8D1487B01669215cfDAfE4d815) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades.7:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.8:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$pastUpgrades.9:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.10:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$pastUpgrades.11:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.12:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$pastUpgrades.13:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.14:
+        ["2026-12-01T16:24:11.000Z","0xa6da26d0c4868fb6a5b2c2cc88f774da056db8282f948b481ab2efdce9b403b8",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$upgradeCount:
-        7
+        15
    }
```

```diff
+   Status: CREATED
    contract ETHLockbox (eth:0x672a45359185C8B3E0F3fFdEa9B291BB766405d0) [opstack/ETHLockbox]
    +++ description: A simple escrow contract storing ETH for the canonical bridge.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  628 +++++--
 .../DelayedWETH/DelayedWETH.sol                    |  782 ++++++++-
 .../projects/codex/.flat/ETHLockbox/ETHLockbox.sol | 1839 ++++++++++++++++++++
 .../projects/codex/.flat/ETHLockbox/Proxy.p.sol    | 1389 +++++++++++++++
 .../L1CrossDomainMessenger.sol                     | 1165 +++++++++----
 .../OptimismPortal2/OptimismPortal2.sol            | 1145 ++++++++++--
 .../SystemConfig/SystemConfig.sol                  |  386 ++--
 7 files changed, 6467 insertions(+), 867 deletions(-)
```

Generated with discovered.json: 0xbe008245e936e166d318865c594b89a0908f9b4c

# Diff at Mon, 14 Dec 2026 17:52:47 GMT:

- id: 861482e2
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1795716090
- current timestamp: 1795716090

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795716090 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PreimageOracle (eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x2506277D5Ebcda7D9a53728FB3272C007646294c) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract ProxyAdmin (eth:0x39655086EE0576E918228525EF1473BD28A74Ead) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1ERC721Bridge (eth:0x49FeCE81C4cd766e171cCB06E8c8a210495Dda11) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x4A7aF09921118d0983EA61d69d2Bcdb540a6eF3e) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismPortal2 (eth:0x52759C07A759c81BAab28AE1BE5A19e6450959bD) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract DisputeGameFactory (eth:0x6A3855dc26e2beA8Ac73f82Cda79f3808B6C6F6C) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0x8158147fdc49839fa2ef6eE39fB6bbC39EEC42A6) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DelayedWETH (eth:0x817285C393923BA047f41281c9d52d1A2b24419C) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x95e35F6395918c8D1487B01669215cfDAfE4d815) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0xa6b1A05a592719B0C8a70c69eac114C48410aDE4) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract MIPS (eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      values.$bytecodeAddresses:
+        ["eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0"]
    }
```

```diff
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AddressManager (eth:0xBc2270903C82F80D028B08E49cd1923797DC7283) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x81b58e73d8f293d9ca641c84e03f2aa89e1e4411

# Diff at Mon, 07 Dec 2026 10:10:33 GMT:

- id: 64710841
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1795716090
- current timestamp: 1795716090

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795716090 (main branch discovery), not current.

```diff
    contract PreimageOracle (eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$precompiles:
+        ["kzgPointEvaluation"]
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x289cdd2d5a15bf00227653a992b24be7ce47b375

# Diff at Thu, 26 Nov 2026 18:06:35 GMT:

- id: 76dcfdf9
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@19a3e421c28364d0b3fbae939e5b34aa5bea4896 block: 1794868447
- current timestamp: 1795716090

## Description

SuperchainConfig (Conduit's local fork): Conduit Multisig 1 upgraded it 2.4.2 → 2.5.0, the same code OP Mainnet's SuperchainConfig runs since Upgrade 21. It only adds an `isLocalOrGlobalPaused` view ([diff](https://disco.l2beat.com/diff/eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550/eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7)).

## Watched changes

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      sourceHashes.1:
-        "0x2cd597b7305a446a1df355e6909cbd75fe38aa045faf4876a8e5496eebc1734f"
+        "0x16be77d04285e6ef110e395e6664cfa03f06bc550200439779c0b90c43ac3de9"
      values.$implementation:
-        "eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"
+        "eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"
      values.$pastUpgrades.10:
+        ["2026-11-25T13:40:35.000Z","0x6d8148efbf5f2d5ec205081d9be3aed63b654c94310d7c3d20e6c387d091f2f4",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.11:
+        ["2026-11-25T13:40:35.000Z","0x6d8148efbf5f2d5ec205081d9be3aed63b654c94310d7c3d20e6c387d091f2f4",["eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504"]]
      values.$pastUpgrades.12:
+        ["2026-11-25T13:40:35.000Z","0x6d8148efbf5f2d5ec205081d9be3aed63b654c94310d7c3d20e6c387d091f2f4",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.13:
+        ["2026-11-25T13:40:35.000Z","0x6d8148efbf5f2d5ec205081d9be3aed63b654c94310d7c3d20e6c387d091f2f4",["eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504"]]
      values.$pastUpgrades.14:
+        ["2026-11-25T13:40:35.000Z","0x6d8148efbf5f2d5ec205081d9be3aed63b654c94310d7c3d20e6c387d091f2f4",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.15:
+        ["2026-11-25T13:40:35.000Z","0x6d8148efbf5f2d5ec205081d9be3aed63b654c94310d7c3d20e6c387d091f2f4",["eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"]]
      values.$pastUpgrades.16:
+        ["2026-11-25T13:40:35.000Z","0x6d8148efbf5f2d5ec205081d9be3aed63b654c94310d7c3d20e6c387d091f2f4",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.17:
+        ["2026-11-25T13:40:35.000Z","0x6d8148efbf5f2d5ec205081d9be3aed63b654c94310d7c3d20e6c387d091f2f4",["eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"]]
      values.$upgradeCount:
-        10
+        18
      values.version:
-        "2.4.2"
+        "2.5.0"
      implementationNames.eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550:
-        "SuperchainConfig"
      implementationNames.eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7:
+        "SuperchainConfig"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol          | 23 ++++++++++++++++------
 1 file changed, 17 insertions(+), 6 deletions(-)
```

Generated with discovered.json: 0xb542420e7ddb6ead4d5765cc4d548878adb8dbfb

# Diff at Mon, 16 Nov 2026 22:36:07 GMT:

- id: 71cce2d3
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@33953ebfd29755f915c8500adce5cced0fbc9449 block: 1793363627
- current timestamp: 1794868447

## Description

Conduit Multisig 1: member removed; threshold 4/11 → 4/10.

## Watched changes

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.8:
-        "eth:0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0xaea601cd8d770d131d71e0718d5990314ad1e433

# Diff at Fri, 30 Oct 2026 12:35:11 GMT:

- id: 1b9d53c6
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- current timestamp: 1793363627

## Description

Initial discovery of Codex, an OP Stack rollup by Codex operated by Conduit.

## Initial discovery

```diff
+   Status: CREATED
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry]
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
```

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (eth:0x2506277D5Ebcda7D9a53728FB3272C007646294c) [opstack/L1CrossDomainMessenger]
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x39655086EE0576E918228525EF1473BD28A74Ead) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (eth:0x49FeCE81C4cd766e171cCB06E8c8a210495Dda11) [opstack/L1ERC721Bridge]
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0x4A7aF09921118d0983EA61d69d2Bcdb540a6eF3e) [opstack/AnchorStateRegistry_post20]
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
```

```diff
+   Status: CREATED
    contract OptimismPortal2 (eth:0x52759C07A759c81BAab28AE1BE5A19e6450959bD) [opstack/OptimismPortal2]
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (eth:0x6A3855dc26e2beA8Ac73f82Cda79f3808B6C6F6C) [opstack/DisputeGameFactory_v2]
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
```

```diff
+   Status: CREATED
    contract SystemConfig (eth:0x8158147fdc49839fa2ef6eE39fB6bbC39EEC42A6) [opstack/SystemConfig]
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x817285C393923BA047f41281c9d52d1A2b24419C) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (eth:0x95e35F6395918c8D1487B01669215cfDAfE4d815) [opstack/OptimismMintableERC20Factory]
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (eth:0xa6b1A05a592719B0C8a70c69eac114C48410aDE4) [opstack/L1StandardBridge]
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (eth:0xBc2270903C82F80D028B08E49cd1923797DC7283) [opstack/AddressManager]
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```
