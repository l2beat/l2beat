Generated with discovered.json: 0x109fedfee7fd8450f4b697bccee8d18fa219bef2

# Diff at Fri, 18 Dec 2026 15:43:02 GMT:

- id: aeb2e232
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@5898246caa8a70a5bff619959941d15a0ca33de7 block: 1794868564
- current timestamp: 1797608493

## Description

Boba Multisig adds four signers and goes from 2/3 to 2/7.

## Watched changes

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0xA92F0d85E5E3B26a8DD6424261aC846D76C8a478"
      values.$members.1:
+        "eth:0x138A67Efce304F31c1c64C1f8Bd8Da5d3D2a711C"
      values.$members.2:
+        "eth:0x7849410af33bC312Af105365C9A6183f0c1F0283"
      values.$members.3:
+        "eth:0xE27F6F8db541d1d6E1b390E16F9d54822F2ae23C"
      values.multisigThreshold:
-        "2 of 3 (67%)"
+        "2 of 7 (29%)"
    }
```

```diff
+   Status: CREATED
    EOA (eth:0xA92F0d85E5E3B26a8DD6424261aC846D76C8a478)
    +++ description: None
```

Generated with discovered.json: 0x144cd430f0c231a6e935886ced9b7ce7a08546ca

# Diff at Thu, 17 Dec 2026 09:53:17 GMT:

- id: 2664c353
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@3b8d25022de66cba8b5d575cd61f34f130fbc4f0 block: 1794868564
- current timestamp: 1794868564

## Description

Move proposer and challenger permissions from stale PermissionedDisputeGame address to DisputeGameFactory CWIA fields.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794868564 (main branch discovery), not current.

```diff
    EOA (eth:0x67b2426fB1ba42c6168e53E1e40E116A4E963d60) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challengerFromDGF"}]
    }
```

```diff
    EOA (eth:0xf115011037999B39F0f89A40722AC8887a5f0515) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852","description":"Allowed to post new state roots of the current layer to the host chain.","role":".proposerFromDGF"}]
    }
```

Generated with discovered.json: 0xf659effbd580e80be7dd2f675be26fddd9fa9d72

# Diff at Mon, 14 Dec 2026 17:52:44 GMT:

- id: 1e8af5e8
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1794868564
- current timestamp: 1794868564

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794868564 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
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
    contract AnchorStateRegistry (eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DelayedWETH (eth:0x43DBdD8194B85bDc89B3888EFaD70e275A6EE18F) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract ProxyAdmin (eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract AddressManager (eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SuperchainConfig (eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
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
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x2785b1f2709435c570fb4d2e840376a817c4313a

# Diff at Mon, 07 Dec 2026 10:10:24 GMT:

- id: b3d433da
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1794868564
- current timestamp: 1794868564

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794868564 (main branch discovery), not current.

```diff
    contract PreimageOracle (eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$precompiles:
+        ["kzgPointEvaluation"]
    }
```

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x640e0424fa3e207f09e44f26b1526fcf10a0ed7d

# Diff at Mon, 16 Nov 2026 22:37:39 GMT:

- id: de1dd09b
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@33953ebfd29755f915c8500adce5cced0fbc9449 block: 1793113693
- current timestamp: 1794868564

## Description

op-contracts/v7.0.0: core L1 contracts upgraded to their v7 implementations through OPContractsManagerV2 (v7.1.17). The chain remains on permissioned fault proofs (respected game type 1) with the same absolute prestate. The DelayedWETH proxy is replaced by a new one.

SystemConfig `batchInbox` changed to the chain-ID-derived default. Batches are still posted to `0xfFF0000000000000000000000000000000000288`.

All 16 contracts are templatized.

Version changes and implementation diffs:

- SystemConfig 3.13.1 -> 3.14.2: https://disco.l2beat.com/diff/eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2/eth:0x42Ad0173051225Ac784100e9acD43349707F4db9
- OptimismPortal2 5.2.0 -> 5.6.1: https://disco.l2beat.com/diff/eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B/eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2
- DisputeGameFactory 1.4.0 -> 1.6.1: https://disco.l2beat.com/diff/eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c/eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b
- AnchorStateRegistry 3.7.0 -> 3.9.0: https://disco.l2beat.com/diff/eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5/eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281
- SuperchainConfig 2.4.0 -> 2.4.2: https://disco.l2beat.com/diff/eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957/eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550
- L1CrossDomainMessenger 2.11.0 -> 2.11.1: https://disco.l2beat.com/diff/eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0/eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0
- L1StandardBridge 2.8.0 -> 2.8.2: https://disco.l2beat.com/diff/eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A/eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891
- L1ERC721Bridge 2.9.0 -> 2.9.1: https://disco.l2beat.com/diff/eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9/eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e
- OptimismMintableERC20Factory 1.10.2 -> 1.11.0: https://disco.l2beat.com/diff/eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB/eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12
- PermissionedDisputeGame 2.2.0 -> 2.4.0: https://disco.l2beat.com/diff/eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A/eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e
- MIPS 1.9.0 -> 1.10.1: https://disco.l2beat.com/diff/eth:0x6463dEE3828677F6270d83d45408044fc5eDB908/eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA
- PreimageOracle 1.1.4 -> 1.1.5: https://disco.l2beat.com/diff/eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3/eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0
- DelayedWETH 1.5.0 -> 1.5.1: https://disco.l2beat.com/diff/eth:0x33Dadc2d1aA9BB613A7AE6B28425eA00D44c6998/eth:0xE440CC08A71694C8229323803F59024E3144630e

## Watched changes

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x703fe68eeb3d5454a8ef012933846f1ff1433fc2df39c0c94f2a550d8325f085"
+        "0x3d8e7cdbbdbf274bba0a11a060b01d5a50e3a478683af9ec079874d1758576d6"
      values.$implementation:
-        "eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2"
+        "eth:0x42Ad0173051225Ac784100e9acD43349707F4db9"
      values.$pastUpgrades.9:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.10:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x42Ad0173051225Ac784100e9acD43349707F4db9"]]
      values.$upgradeCount:
-        9
+        11
      values.batchInbox:
-        "eth:0xfFF0000000000000000000000000000000000288"
+        "eth:0x0041E8023EDBD69B1631B7eb93EA96cdDAa691eF"
      values.delayedWETH:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x43DBdD8194B85bDc89B3888EFaD70e275A6EE18F"
      values.getAddresses.delayedWETH:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x43DBdD8194B85bDc89B3888EFaD70e275A6EE18F"
      values.getAddresses.opcm:
+        "eth:0xaBfaf0d2D33499010575671D28358AF35e4f85ED"
      values.version:
-        "3.13.1"
+        "3.14.2"
      values.lastUsedOPCM:
+        "eth:0xaBfaf0d2D33499010575671D28358AF35e4f85ED"
      values.lastUsedOPCMVersion:
+        "7.1.17"
      values.OPCM_SLOT:
+        "0x99f45962df4bc30de8d4c3c6d1ffc0f100edce16e80c7a5768b6d55ca463ff42"
      implementationNames.eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2:
-        "SystemConfig"
      implementationNames.eth:0x42Ad0173051225Ac784100e9acD43349707F4db9:
+        "SystemConfig"
    }
```

```diff
-   Status: DELETED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
    contract AnchorStateRegistry (eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      template:
-        "opstack/AnchorStateRegistry_post13"
+        "opstack/AnchorStateRegistry_post20"
      sourceHashes.1:
-        "0xfdabc8b9b4db9b7aa78227b26e936abaf24f058502b96e8d9a293d49b1e89b47"
+        "0x10f64124093daab87c84d97148854054f9622bf86e09e98d496f123be3368122"
      description:
-        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame."
+        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation."
      values.$implementation:
-        "eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5"
+        "eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"
      values.$pastUpgrades.2:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.3:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"]]
      values.$upgradeCount:
-        2
+        4
      values.absolutePrestateFromGame:
-        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6e"
      values.challengePeriodFromOracle:
-        86400
      values.oracleFromVm:
-        "eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
      values.version:
-        "3.7.0"
+        "3.9.0"
      values.vmFromGame:
-        "eth:0x6463dEE3828677F6270d83d45408044fc5eDB908"
      values.wethFromGame:
-        "eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6"
+++ severity: MEDIUM
      values.blacklistedGames:
+        []
      fieldMeta.$admin:
-        {"severity":"MEDIUM"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.blacklistedGames:
+        {"severity":"MEDIUM"}
      implementationNames.eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5:
-        "AnchorStateRegistry"
      implementationNames.eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281:
+        "AnchorStateRegistry"
      usedTypes.0.arg.621:
+        "AggregateVerifier"
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
+        "0x11b0ed6f15cabf613492a8d54c55304a17cf60f4fd94a655d7e720d4556906d0"
      values.$implementation:
-        "eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"
+        "eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"
      values.$pastUpgrades.5:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.6:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$upgradeCount:
-        5
+        7
      values.version:
-        "1.10.2"
+        "1.11.0"
      values.proxyAdmin:
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.proxyAdminOwner:
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      implementationNames.eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) [GnosisSafe] {
    +++ description: None
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x43DBdD8194B85bDc89B3888EFaD70e275A6EE18F","role":"admin","via":[{"address":"eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.8:
-        {"permission":"upgrade","from":"eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6","role":"admin","via":[{"address":"eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
-   Status: DELETED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1f2c13ad1144ce6548e578b834c33b0d65b1564aeb0d5c708ed4e7fb50535cc6"
+        "0x694050f95b40e6d92ee91ca0f60acb9c4a74d1b0325c33fd4bd7445fde90e806"
      values.$implementation:
-        "eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"
+        "eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"
      values.$pastUpgrades.12:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.13:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"]]
      values.$upgradeCount:
-        12
+        14
      values.version:
-        "2.11.0"
+        "2.11.1"
      implementationNames.eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract ProxyAdmin (eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.3:
+        {"permission":"upgrade","from":"eth:0x43DBdD8194B85bDc89B3888EFaD70e275A6EE18F","role":"admin"}
      directlyReceivedPermissions.6:
-        {"permission":"upgrade","from":"eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6","role":"admin"}
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x7883f2d27d696b1fa6259a97c561d651493c2c1324e9646e04dba10adcfd8a21"
+        "0xe1df4caf26d9a0735bd53eeb020546840bd2f2fd4d0d9e2519f873306b5e19b1"
      values.$implementation:
-        "eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B"
+        "eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2"
      values.$pastUpgrades.8:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2"]]
      values.$upgradeCount:
-        8
+        10
      values.version:
-        "5.2.0"
+        "5.6.1"
      implementationNames.eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B:
-        "OptimismPortal2"
      implementationNames.eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2:
+        "OptimismPortal2"
    }
```

```diff
-   Status: DELETED
    contract DelayedWETH (eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    contract SuperchainConfig (eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      sourceHashes.1:
-        "0x5fb525d1572fb90d060d122143b915059cbff39e0298b345857fd4267d7f6b28"
+        "0x2cd597b7305a446a1df355e6909cbd75fe38aa045faf4876a8e5496eebc1734f"
      values.$implementation:
-        "eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"
+        "eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"
      values.$pastUpgrades.6:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"]]
      values.$upgradeCount:
-        6
+        8
      values.version:
-        "2.4.0"
+        "2.4.2"
      implementationNames.eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957:
-        "SuperchainConfig"
      implementationNames.eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550:
+        "SuperchainConfig"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1f65fda230b6d0df44e466b06418b2e12a401ef82c07521ad18d2f4ae6c70fb2"
+        "0xc5ed62b03fb7c1340609ace7ebb0c5bf8d43b1814b1ab4f10863bfa21d13b90b"
      values.$implementation:
-        "eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"
+        "eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"
      values.$pastUpgrades.8:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$upgradeCount:
-        8
+        10
      values.version:
-        "2.9.0"
+        "2.9.1"
      implementationNames.eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9:
-        "L1ERC721Bridge"
      implementationNames.eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e:
+        "L1ERC721Bridge"
    }
```

```diff
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xcacd38e7b52353ad3463da40b7e7a29b028f95500a82590d2b8f8ffd26b83f6d"
+        "0x6469155800e1489607c8fa062550a362dfa8978885df4714ca4653e5f3d25b0c"
      values.$implementation:
-        "eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"
+        "eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891"
      values.version:
-        "2.8.0"
+        "2.8.2"
      implementationNames.eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A:
-        "L1StandardBridge"
      implementationNames.eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891:
+        "L1StandardBridge"
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      template:
-        "opstack/DisputeGameFactory"
+        "opstack/DisputeGameFactory_v2"
      sourceHashes.1:
-        "0x8f21dbc160582c568a2a925ddad1b2bb889a9f72bac2067c6e72d43b662ef538"
+        "0x8912e655e26f51d4384fc950df847ae65bccf1f5ec5458642402f385c3dadf78"
      description:
-        "The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them."
+        "The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation."
      values.$implementation:
-        "eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c"
+        "eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"
      values.$pastUpgrades.5:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.6:
+        ["2026-11-12T22:36:23.000Z","0x5d4e93654c192fcb10f0f8e3a74b2f85046ee28b5b547b384615b717725ed3ac",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$upgradeCount:
-        5
+        7
      values.game2000:
-        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls:
-        ["eth:0x0000000000000000000000000000000000000000","eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000"]
      values.initBonds:
-        [0,0,0,0,0]
      values.permissionedGameArgs:
-        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6e6463dee3828677f6270d83d45408044fc5edb90838073f4d9100908e35ca6d85595d78c4eac3a4b17e021d19c9949109919dcb522df6baec1d6638a60000000000000000000000000000000000000000000000000000000000000120f115011037999b39f0f89a40722ac8887a5f051567b2426fb1ba42c6168e53e1e40e116a4e963d60"
+        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6eacc005dcd857b401e4732e6f7837135a22825cfa38073f4d9100908e35ca6d85595d78c4eac3a4b143dbdd8194b85bdc89b3888efad70e275a6ee18f0000000000000000000000000000000000000000000000000000000000000120f115011037999b39f0f89a40722ac8887a5f051567b2426fb1ba42c6168e53e1e40e116a4e963d60"
      values.version:
-        "1.4.0"
+        "1.6.1"
+++ severity: HIGH
      values.wethFromDGF:
-        "eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6"
+        "eth:0x43DBdD8194B85bDc89B3888EFaD70e275A6EE18F"
+++ severity: HIGH
      values.absolutePrestateFromDGF:
+        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6e"
+++ severity: HIGH
      values.anchorStateRegistryFromDGF:
+        "eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1"
+++ severity: HIGH
      values.chainIdFromDGF:
+        288
+++ severity: HIGH
      values.game0:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game1:
+        "eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e"
+++ severity: HIGH
      values.game5:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game5AnchorStateRegistry:
+        "UNRESOLVED"
      values.game5Args:
+        "0x"
      values.game5Proposer:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game621:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game8:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game8AbsolutePrestate:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game8AnchorStateRegistry:
+        "UNRESOLVED"
      values.game8Args:
+        "0x"
+++ severity: HIGH
      values.game8ChainId:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game8Vm:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game8Weth:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game9AbsolutePrestate:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9AnchorStateRegistry:
+        "UNRESOLVED"
      values.game9Args:
+        "0x"
+++ severity: HIGH
      values.game9Vm:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9Weth:
+        "UNRESOLVED"
      values.initBondGame0:
+        0
      values.initBondGame1:
+        0
      values.initBondGame5:
+        0
      values.initBondGame621:
+        0
      values.initBondGame8:
+        0
      values.initBondGame9:
+        0
+++ severity: HIGH
      values.vmFromDGF:
+        "eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA"
      fieldMeta.$admin:
-        {"severity":"MEDIUM"}
      fieldMeta.gameImpls:
-        {"severity":"HIGH"}
      fieldMeta.game2000:
-        {"severity":"HIGH"}
      fieldMeta.game621:
+        {"severity":"HIGH"}
      fieldMeta.game0:
+        {"severity":"HIGH"}
      fieldMeta.game1:
+        {"severity":"HIGH"}
      fieldMeta.game8:
+        {"severity":"HIGH"}
      fieldMeta.game9:
+        {"severity":"HIGH"}
      fieldMeta.game5:
+        {"severity":"HIGH"}
      fieldMeta.absolutePrestateFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.vmFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.game8AbsolutePrestate:
+        {"severity":"HIGH"}
      fieldMeta.game8Vm:
+        {"severity":"HIGH"}
      fieldMeta.game8AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.game8Weth:
+        {"severity":"HIGH"}
      fieldMeta.game8ChainId:
+        {"severity":"HIGH"}
      fieldMeta.game9AbsolutePrestate:
+        {"severity":"HIGH"}
      fieldMeta.game9Vm:
+        {"severity":"HIGH"}
      fieldMeta.game9AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.game9Weth:
+        {"severity":"HIGH"}
      fieldMeta.game5AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.anchorStateRegistryFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.chainIdFromDGF:
+        {"severity":"HIGH"}
      implementationNames.eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c:
-        "DisputeGameFactory"
      implementationNames.eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b:
+        "DisputeGameFactory"
      usedTypes.0:
+        {"typeCaster":"SliceBytes32","arg":{"offset":0}}
      usedTypes.1:
+        {"typeCaster":"SliceAddress","arg":{"offset":32}}
      usedTypes.2:
+        {"typeCaster":"SliceAddress","arg":{"offset":32}}
      usedTypes.3:
+        {"typeCaster":"SliceAddress","arg":{"offset":52}}
      usedTypes.4:
+        {"typeCaster":"SliceAddress","arg":{"offset":72}}
      usedTypes.5:
+        {"typeCaster":"SliceUint256","arg":{"offset":92}}
      usedTypes.6:
+        {"typeCaster":"SliceAddress","arg":{"offset":0}}
      usedTypes.7:
+        {"typeCaster":"SliceAddress","arg":{"offset":20}}
      usedTypes.2:
-        {"typeCaster":"SliceAddress","arg":{"offset":72}}
    }
```

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x43DBdD8194B85bDc89B3888EFaD70e275A6EE18F) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    | 1141 +-------------
 .../DelayedWETH/DelayedWETH.sol                    |   54 +-
 .../DisputeGameFactory/DisputeGameFactory.sol      |   56 +-
 .../L1CrossDomainMessenger.sol                     | 1619 ++++++--------------
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  208 ++-
 .../L1StandardBridge/L1StandardBridge.sol          |  212 ++-
 .../{.flat@1793113693 => .flat}/MIPS.sol           |   43 +-
 .../OptimismMintableERC20Factory.sol               |  341 ++++-
 .../OptimismPortal2/OptimismPortal2.sol            | 1375 +++++------------
 .../PermissionedDisputeGame.sol                    |  605 ++++----
 .../{.flat@1793113693 => .flat}/PreimageOracle.sol |   20 +-
 .../SuperchainConfig/SuperchainConfig.sol          |   34 +-
 .../SystemConfig/SystemConfig.sol                  | 1580 +++++--------------
 13 files changed, 2377 insertions(+), 4911 deletions(-)
```

Generated with discovered.json: 0x1be51815cbdb99086706122637d2a8f01eef91f2

# Diff at Tue, 27 Oct 2026 15:09:42 GMT:

- id: aff6d9b2
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b3346aafa392488900d7a556a206cfabc7acf611 block: 1782210040
- current timestamp: 1793113693

## Description

AnchorStateRegistry: anchor game set for the first time since the 2026-05-04 retirement, so MIPS and PreimageOracle are now reached through it.

## Watched changes

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

## Source code changes

```diff
.../src/projects/bobanetwork/.flat/MIPS.sol        | 3274 ++++++++++++++++++++
 .../projects/bobanetwork/.flat/PreimageOracle.sol  | 1463 +++++++++
 2 files changed, 4737 insertions(+)
```

Generated with discovered.json: 0x5b6b89e79d5b6f377d7f210c64e3f7c1e5f76a0c

# Diff at Fri, 16 Oct 2026 09:37:44 GMT:

- id: 9587a576
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1782210040
- current timestamp: 1782210040

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782210040 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP).
+++ severity: HIGH
      values.enabledFeatures:
+        []
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.enabledFeatures:
+        {"severity":"HIGH","description":"Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP)."}
      fieldMeta.isCustomGasToken:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AnchorStateRegistry (eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.RespectedGameString:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AddressManager (eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x0a01f30bcfd2c1d6ec162fdd3be9e804efb78e57

# Diff at Sun, 04 Oct 2026 05:55:31 GMT:

- id: d406e0d8
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1782210040
- current timestamp: 1782210040

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782210040 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.retirementTimestamp.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x7ab0cce32852fcee8d5f852c3f1944f42c176380

# Diff at Wed, 30 Sep 2026 22:47:29 GMT:

- id: b50476b2
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@65e15aefbf807aa6fcdc89f1109068adc7f4c0e7 block: 1782210040
- current timestamp: 1782210040

## Description

Config-only rerun on the same block number. The OP Stack templates now label the Upgrade 20 super dispute game types, 9 and 5, in the respected game type mapping. No onchain state changed.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782210040 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

Generated with discovered.json: 0x93fada13ff5f3629920a2f028cbc6183520e43fe

# Diff at Tue, 29 Sep 2026 17:46:51 GMT:

- id: 20054e9b
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1782210040
- current timestamp: 1782210040

## Description

Config: add the DisputeGameFactory owner permission to the shared templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782210040 (main branch discovery), not current.

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
    }
```

Generated with discovered.json: 0xa56cc74e54b29f50d006b1a4c8f389735cd4eeb3

# Diff at Wed, 23 Sep 2026 05:45:33 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1782210040
- current timestamp: 1782210040

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782210040 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.owner:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.optimismPortal:
-        {"severity":"HIGH"}
      fieldMeta.l1CrossDomainMessenger:
-        {"severity":"HIGH"}
      fieldMeta.l1StandardBridge:
-        {"severity":"HIGH"}
      fieldMeta.delayedWETH:
-        {"severity":"HIGH"}
      fieldMeta.batchInbox:
-        {"severity":"HIGH"}
      fieldMeta.gasPayingToken:
-        {"severity":"HIGH"}
      fieldMeta.resourceConfig:
-        {"severity":"HIGH"}
    }
```

```diff
    contract AnchorStateRegistry (eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
    }
```

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) [GnosisSafe] {
    +++ description: None
      receivedPermissions.10.role:
-        ".$admin"
+        "admin"
      receivedPermissions.10.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      fieldMeta.ResolvedDelegateProxy_addressManager:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.portal:
-        {"severity":"HIGH"}
      fieldMeta.PORTAL:
-        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
      directlyReceivedPermissions.9.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.9.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.proofMaturityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.respectedGameType:
-        {"severity":"HIGH"}
    }
```

```diff
    contract DelayedWETH (eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainConfig (eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.pauseExpiry:
-        {"severity":"HIGH"}
      fieldMeta.pauseExpiryFmt:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.messenger:
-        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.otherBridge:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
-        {"severity":"HIGH"}
      fieldMeta.l2TokenBridge:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.permissionedGameArgs:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x0876156449179191c32890c744c3090a91c9838f

# Diff at Mon, 21 Sep 2026 11:23:58 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1782210040
- current timestamp: 1782210040

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782210040 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.optimismPortal:
+        {"severity":"HIGH"}
      fieldMeta.l1CrossDomainMessenger:
+        {"severity":"HIGH"}
      fieldMeta.l1StandardBridge:
+        {"severity":"HIGH"}
      fieldMeta.delayedWETH:
+        {"severity":"HIGH"}
      fieldMeta.batchInbox:
+        {"severity":"HIGH"}
      fieldMeta.gasPayingToken:
+        {"severity":"HIGH"}
      fieldMeta.resourceConfig:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract AnchorStateRegistry (eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.retirementTimestamp:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      fieldMeta.ResolvedDelegateProxy_addressManager:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.portal:
+        {"severity":"HIGH"}
      fieldMeta.PORTAL:
+        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.anchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.ethLockbox:
+        {"severity":"HIGH"}
      fieldMeta.proofMaturityDelaySeconds:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DelayedWETH (eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta.delay:
+        {"severity":"HIGH"}
      fieldMeta.config:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SuperchainConfig (eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.pauseExpiry:
+        {"severity":"HIGH"}
      fieldMeta.pauseExpiryFmt:
+        {"severity":"HIGH"}
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.otherBridge:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
+        {"severity":"HIGH"}
      fieldMeta.l2TokenBridge:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xc7bdb209053c9842598fd0923ed7c8dab162f118

# Diff at Fri, 18 Sep 2026 10:24:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1782210040
- current timestamp: 1782210040

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782210040 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.batcherHash:
+        {"severity":"LOW"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract AnchorStateRegistry (eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      critical:
+        true
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract DelayedWETH (eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainConfig (eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
      critical:
+        true
    }
```

```diff
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.wethFromDGF:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

Generated with discovered.json: 0x5d24599bdaff7adcd948a2325d49120160d85b91

# Diff at Tue, 30 Jun 2026 20:24:39 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6a4cf0104ece715f88d9597c7e158a2841e88fd block: 1782210040
- current timestamp: 1782210040

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782210040 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

Generated with discovered.json: 0x48ddea852a54824e1033a37f130a1f1543714b16

# Diff at Wed, 24 Jun 2026 07:49:38 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@a5f057bd866d51b73890dc21c75db5984b6e37b7 block: 1779715460
- current timestamp: 1782210040

## Description

Upgraded to known contract versions.

## Watched changes

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xaa1b3bedab4e63198240e9dea4503f0e615e4d18a545961c9f11b72143279fbc"
+        "0x703fe68eeb3d5454a8ef012933846f1ff1433fc2df39c0c94f2a550d8325f085"
      values.$implementation:
-        "eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"
+        "eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2"
      values.$pastUpgrades.8:
+        ["2026-06-02T17:11:47.000Z","0xbb91d07f76f6b4f9e6d536329fe67efc6d26be58d0e5f9505d338b60225cd1ea",["eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2"]]
      values.$upgradeCount:
-        8
+        9
      values.getAddresses.delayedWETH:
+        "eth:0x0000000000000000000000000000000000000000"
      values.version:
-        "3.11.0"
+        "3.13.1"
      values.DELAYED_WETH_SLOT:
+        "0x51547f31a231e1007dca33017faa3da20d959b95087c588a7768bfb922fd58ff"
      values.delayedWETH:
+        "eth:0x0000000000000000000000000000000000000000"
      values.isCustomGasToken:
+        false
      implementationNames.eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED:
-        "SystemConfig"
      implementationNames.eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2:
+        "SystemConfig"
    }
```

```diff
-   Status: DELETED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
    contract AnchorStateRegistry (eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0xf808a203af41f7932eb8e39985e56a7c75c940a260fb17d76d1003a3793281b5"
+        "0xfdabc8b9b4db9b7aa78227b26e936abaf24f058502b96e8d9a293d49b1e89b47"
      values.$implementation:
-        "eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E"
+        "eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5"
      values.$pastUpgrades.1:
+        ["2026-06-02T17:11:47.000Z","0xbb91d07f76f6b4f9e6d536329fe67efc6d26be58d0e5f9505d338b60225cd1ea",["eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "3.5.0"
+        "3.7.0"
      values.getStartingAnchorRoot:
+        {"root":"0x2c34e864f2a351359bedec879d0541119ac2800e42a16eb45885b542edeb8b25","l2SequenceNumber":31187733}
      implementationNames.eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E:
-        "AnchorStateRegistry"
      implementationNames.eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5:
+        "AnchorStateRegistry"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades.4:
+        ["2026-06-02T17:11:47.000Z","0xbb91d07f76f6b4f9e6d536329fe67efc6d26be58d0e5f9505d338b60225cd1ea",["eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"]]
      values.$upgradeCount:
-        4
+        5
    }
```

```diff
-   Status: DELETED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.11:
+        ["2026-06-02T17:11:47.000Z","0xbb91d07f76f6b4f9e6d536329fe67efc6d26be58d0e5f9505d338b60225cd1ea",["eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"]]
      values.$upgradeCount:
-        11
+        12
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x3e7e2cb08ba995795937c9c2e8ea9d0e4d2e2de852f389055073384d5f79c59d"
+        "0x7883f2d27d696b1fa6259a97c561d651493c2c1324e9646e04dba10adcfd8a21"
      values.$implementation:
-        "eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"
+        "eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B"
      values.$pastUpgrades.7:
+        ["2026-06-02T17:11:47.000Z","0xbb91d07f76f6b4f9e6d536329fe67efc6d26be58d0e5f9505d338b60225cd1ea",["eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B"]]
      values.$upgradeCount:
-        7
+        8
      values.version:
-        "5.1.1"
+        "5.2.0"
      implementationNames.eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202:
-        "OptimismPortal2"
      implementationNames.eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B:
+        "OptimismPortal2"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.7:
+        ["2026-06-02T17:11:47.000Z","0xbb91d07f76f6b4f9e6d536329fe67efc6d26be58d0e5f9505d338b60225cd1ea",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$upgradeCount:
-        7
+        8
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0xae0949CDd54660Cfc985EC9DEb091eD63ae98670) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x7daf6049672fd2ab7dc8dd3b6287e1d0a40958346c5e2857c4616a73dcac4da6"
+        "0x8f21dbc160582c568a2a925ddad1b2bb889a9f72bac2067c6e72d43b662ef538"
      values.$implementation:
-        "eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"
+        "eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c"
      values.$pastUpgrades.4:
+        ["2026-06-02T17:11:47.000Z","0xbb91d07f76f6b4f9e6d536329fe67efc6d26be58d0e5f9505d338b60225cd1ea",["eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c"]]
      values.$upgradeCount:
-        4
+        5
      values.challengerFromDGF:
-        "UNRESOLVED"
+        "eth:0x67b2426fB1ba42c6168e53E1e40E116A4E963d60"
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0xae0949CDd54660Cfc985EC9DEb091eD63ae98670"
+        "eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A"
      values.permissionedGameArgs:
-        "0x"
+        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6e6463dee3828677f6270d83d45408044fc5edb90838073f4d9100908e35ca6d85595d78c4eac3a4b17e021d19c9949109919dcb522df6baec1d6638a60000000000000000000000000000000000000000000000000000000000000120f115011037999b39f0f89a40722ac8887a5f051567b2426fb1ba42c6168e53e1e40e116a4e963d60"
      values.proposerFromDGF:
-        "UNRESOLVED"
+        "eth:0xf115011037999B39F0f89A40722AC8887a5f0515"
      values.version:
-        "1.3.0"
+        "1.4.0"
      values.wethFromDGF:
-        "UNRESOLVED"
+        "eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6"
      implementationNames.eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50:
-        "DisputeGameFactory"
      implementationNames.eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c:
+        "DisputeGameFactory"
    }
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |   58 +-
 .../DisputeGameFactory/DisputeGameFactory.sol      |   56 +-
 .../.flat@1779715460/MIPS.sol => /dev/null         | 3274 ---------------
 .../OptimismPortal2/OptimismPortal2.sol            |   75 +-
 .../PermissionedDisputeGame.sol                    | 4435 ++++++++++----------
 .../PreimageOracle.sol => /dev/null                | 1463 -------
 .../SystemConfig/SystemConfig.sol                  |   71 +-
 7 files changed, 2425 insertions(+), 7007 deletions(-)
```

Generated with discovered.json: 0xc4f16096ecd4da3884859cb40131a1afa34e5ba6

# Diff at Tue, 09 Jun 2026 12:43:32 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1779715460
- current timestamp: 1779715460

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779715460 (main branch discovery), not current.

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"guard","from":"eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076","role":".guardian"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian"}
    }
```

```diff
    EOA  (eth:0xA4eD58737Fc5C4861C33410c29ECb1E2AF29d960) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0x08af05b7f426f22733cdab84089de6550eecee09

# Diff at Thu, 04 Jun 2026 17:38:37 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1779715460
- current timestamp: 1779715460

## Description

New game name (aggregateVerifier) added to portal.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779715460 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.621:
+        "AggregateVerifier"
    }
```

Generated with discovered.json: 0xcbe047b29d4ce06d4d63740003b4cb44a40a3556

# Diff at Mon, 25 May 2026 13:25:25 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@72abe436808adc7d485ed261c8195b84874ba5b5 block: 1778001698
- current timestamp: 1779715460

## Description

OP Stack [Upgrade 17 (op-contracts/v5.0.0)](https://github.com/ethereum-optimism/optimism/releases/tag/op-contracts%2Fv5.0.0) — adds Jovian-hardfork `minBaseFee` and `daFootprintGasScalar` config to SystemConfig, refreshes Cannon for op-program Go 1.24, and swaps in the OP-Mainnet-shared MIPS FPVM. Executed 2026-05-21 by Boba Multisig (self-operated). Implementation rotations:
- OptimismPortal2 5.0.0 → 5.1.1 — [diff](https://disco.l2beat.com/diff/eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999/eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202)
- SystemConfig 3.7.0 → 3.11.0 — [diff](https://disco.l2beat.com/diff/eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557/eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED) (adds `daFootprintGasScalar`, `minBaseFee`)
- DisputeGameFactory 1.2.0 → 1.3.0 — [diff](https://disco.l2beat.com/diff/eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D/eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50) (PermissionedDisputeGame impl redeployed)
- L1CrossDomainMessenger 2.10.0 → 2.11.0 — [diff](https://disco.l2beat.com/diff/eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6/eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0)
- L1StandardBridge 2.7.0 → 2.8.0 — [diff](https://disco.l2beat.com/diff/eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb/eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A)
- L1ERC721Bridge 2.8.0 → 2.9.0 — [diff](https://disco.l2beat.com/diff/eth:0x7f1d12fB2911EB095278085f721e644C1f675696/eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9)
- SuperchainConfig (local fork) 2.3.0 → 2.4.0 — [diff](https://disco.l2beat.com/diff/eth:0xCe28685EB204186b557133766eCA00334EB441E4/eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957)
- OptimismMintableERC20Factory 1.10.1 → 1.10.2 — [diff](https://disco.l2beat.com/diff/eth:0x5493f4677A186f64805fe7317D6993ba4863988F/eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB)

MIPS FPVM swapped to the shared `0x6463dEE3…` (pre-existing); old MIPS retired. All contracts remain templatized.

## Watched changes

```diff
-   Status: DELETED
    contract MIPS (eth:0x07BABE08EE4D07dBA236530183B24055535A7011) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x2fe946108f24ddfa96c7feaf21d4c6dd66c8b3f7c4cbb23e9344ea06e73e8ad5"
+        "0xaa1b3bedab4e63198240e9dea4503f0e615e4d18a545961c9f11b72143279fbc"
      values.$implementation:
-        "eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"
+        "eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"
      values.$pastUpgrades.7:
+        ["2026-05-21T18:54:35.000Z","0x5913ef62a245ac8220a38c8be65227ca90fa4d1bebfe8aa4e2ca9c2df9a3b7c7",["eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"]]
      values.$upgradeCount:
-        7
+        8
      values.version:
-        "3.7.0"
+        "3.11.0"
      values.daFootprintGasScalar:
+        0
      values.minBaseFee:
+        0
      implementationNames.eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557:
-        "SystemConfig"
      implementationNames.eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED:
+        "SystemConfig"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x496F1ed169cdb9226200A2A75A7ECD186611832a) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract OptimismMintableERC20Factory (eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x38811adfaa2c3c1a79fd731951dfcb607841950cdc119cd765fadcc62bc8e61d"
+        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
      values.$implementation:
-        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
+        "eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"
      values.$pastUpgrades.3:
+        ["2026-05-21T18:54:35.000Z","0x5913ef62a245ac8220a38c8be65227ca90fa4d1bebfe8aa4e2ca9c2df9a3b7c7",["eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"]]
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "1.10.1"
+        "1.10.2"
      implementationNames.eth:0x5493f4677A186f64805fe7317D6993ba4863988F:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x41241fec96b435c5be890fb46cf7083bcdea2929a2319776b2b4c345157cca83"
+        "0x1f2c13ad1144ce6548e578b834c33b0d65b1564aeb0d5c708ed4e7fb50535cc6"
      values.$implementation:
-        "eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"
+        "eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"
      values.$pastUpgrades.10:
+        ["2026-05-21T18:54:35.000Z","0x5913ef62a245ac8220a38c8be65227ca90fa4d1bebfe8aa4e2ca9c2df9a3b7c7",["eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"]]
      values.$upgradeCount:
-        10
+        11
      values.version:
-        "2.10.0"
+        "2.11.0"
      implementationNames.eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x9914d3a9740b6c5148ddd6fe3fd05b3002a6b198b95c29a083d156590756cc50"
+        "0x3e7e2cb08ba995795937c9c2e8ea9d0e4d2e2de852f389055073384d5f79c59d"
      values.$implementation:
-        "eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"
+        "eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"
      values.$pastUpgrades.6:
+        ["2026-05-21T18:54:35.000Z","0x5913ef62a245ac8220a38c8be65227ca90fa4d1bebfe8aa4e2ca9c2df9a3b7c7",["eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"]]
      values.$upgradeCount:
-        6
+        7
      values.version:
-        "5.0.0"
+        "5.1.1"
      implementationNames.eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999:
-        "OptimismPortal2"
      implementationNames.eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202:
+        "OptimismPortal2"
    }
```

```diff
    contract SuperchainConfig (eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      sourceHashes.1:
-        "0x4b6112b20005468606b7ad8a57a804691831c75294e9c4285fb4ec919dc97adb"
+        "0x5fb525d1572fb90d060d122143b915059cbff39e0298b345857fd4267d7f6b28"
      values.$implementation:
-        "eth:0xCe28685EB204186b557133766eCA00334EB441E4"
+        "eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"
      values.$pastUpgrades.5:
+        ["2026-05-21T18:54:35.000Z","0x5913ef62a245ac8220a38c8be65227ca90fa4d1bebfe8aa4e2ca9c2df9a3b7c7",["eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"]]
      values.$upgradeCount:
-        5
+        6
      values.version:
-        "2.3.0"
+        "2.4.0"
      implementationNames.eth:0xCe28685EB204186b557133766eCA00334EB441E4:
-        "SuperchainConfig"
      implementationNames.eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957:
+        "SuperchainConfig"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xe22ab87b389c247bfa7f37a4e2dae609f73d58f6f816fcce4b71ce73fd68e0c3"
+        "0x1f65fda230b6d0df44e466b06418b2e12a401ef82c07521ad18d2f4ae6c70fb2"
      values.$implementation:
-        "eth:0x7f1d12fB2911EB095278085f721e644C1f675696"
+        "eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"
      values.$pastUpgrades.6:
+        ["2026-05-21T18:54:35.000Z","0x5913ef62a245ac8220a38c8be65227ca90fa4d1bebfe8aa4e2ca9c2df9a3b7c7",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$upgradeCount:
-        6
+        7
      values.version:
-        "2.8.0"
+        "2.9.0"
      implementationNames.eth:0x7f1d12fB2911EB095278085f721e644C1f675696:
-        "L1ERC721Bridge"
      implementationNames.eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9:
+        "L1ERC721Bridge"
    }
```

```diff
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x7f3570779a89b4af4e8b7ffada16c3089994f35ea1fea21b2163861908749e88"
+        "0xcacd38e7b52353ad3463da40b7e7a29b028f95500a82590d2b8f8ffd26b83f6d"
      values.$implementation:
-        "eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb"
+        "eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"
      values.version:
-        "2.7.0"
+        "2.8.0"
      implementationNames.eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb:
-        "L1StandardBridge"
      implementationNames.eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A:
+        "L1StandardBridge"
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0xdfa3b1f4fa753fd7160333c8075b29324bfc8f7c0764ca98384afe6e33790856"
+        "0x7daf6049672fd2ab7dc8dd3b6287e1d0a40958346c5e2857c4616a73dcac4da6"
      values.$implementation:
-        "eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"
+        "eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"
      values.$pastUpgrades.3:
+        ["2026-05-21T18:54:35.000Z","0x5913ef62a245ac8220a38c8be65227ca90fa4d1bebfe8aa4e2ca9c2df9a3b7c7",["eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"]]
      values.$upgradeCount:
-        3
+        4
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x496F1ed169cdb9226200A2A75A7ECD186611832a"
+        "eth:0xae0949CDd54660Cfc985EC9DEb091eD63ae98670"
      values.permissionedGameArgs:
-        "EXPECT_REVERT"
+        "0x"
      values.version:
-        "1.2.0"
+        "1.3.0"
      implementationNames.eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D:
-        "DisputeGameFactory"
      implementationNames.eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50:
+        "DisputeGameFactory"
    }
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xae0949CDd54660Cfc985EC9DEb091eD63ae98670) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

## Source code changes

```diff
.../DisputeGameFactory/DisputeGameFactory.sol      |  47 ++++++--
 .../L1CrossDomainMessenger.sol                     |  83 +++++++++-----
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  24 ++--
 .../L1StandardBridge/L1StandardBridge.sol          |  24 ++--
 .../{.flat@1778001698 => .flat}/MIPS.sol           |  33 +-----
 .../OptimismMintableERC20Factory.sol               |  16 +--
 .../OptimismPortal2/OptimismPortal2.sol            |  89 ++++++++++-----
 .../PermissionedDisputeGame.sol                    |  73 ++++++------
 .../SuperchainConfig/SuperchainConfig.sol          |  26 +----
 .../SystemConfig/SystemConfig.sol                  | 125 ++++++++++++++-------
 10 files changed, 310 insertions(+), 230 deletions(-)
```

Generated with discovered.json: 0x5cf7df76d2c825019465f3d092234d6346f2e733

# Diff at Fri, 08 May 2026 07:51:09 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1778001698
- current timestamp: 1778001698

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778001698 (main branch discovery), not current.

```diff
    contract MIPS (eth:0x07BABE08EE4D07dBA236530183B24055535A7011) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0xbb4d6f68705092044f28ad3a6bd721dfca9c2ba8a561025495d950aca06b10ee"
+        "0xa45ad382a1d6d1f412bc4d29b10dab422d6febb530bc164c2d2b3f836c1482bf"
      deployerAddress:
+        "eth:0x03C256F7Ae7518D0fe489F257ab4b928D37CBE16"
    }
```

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xc64176b1425d9639f5082ecef5e30b3b365111e2be71596ab1bd831edba65bd9"
+        "0x2fe946108f24ddfa96c7feaf21d4c6dd66c8b3f7c4cbb23e9344ea06e73e8ad5"
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      sourceHashes.0:
-        "0xd9838f1f137bd5397f583f33c414ec9c0fc3dc69401213fae0f09c36d4ac8e47"
+        "0x16701fcaa0e04e5481701a81736e7c8ee2c8aa32da272bf74e0589e6a90c3615"
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x1601463fd2e47d8994c28a90b556c6933f38e8685214f702dc41a5ae08d9787c"
+        "0xf808a203af41f7932eb8e39985e56a7c75c940a260fb17d76d1003a3793281b5"
      deployerAddress:
+        "eth:0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x496F1ed169cdb9226200A2A75A7ECD186611832a) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x78ef988441111e9471e72a55f764cd7f35a0f81de503ac5d7ea03765b043da3b"
+        "0x2f8e29af46c5650ed34a70b265e91860df0089aa76df54c49770ae0a0fd7c919"
      deployerAddress:
+        "eth:0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
+        "0x38811adfaa2c3c1a79fd731951dfcb607841950cdc119cd765fadcc62bc8e61d"
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
      deployerAddress:
+        "eth:0x796dF5BaB196b84FFf10F65ac0f914E4b10DEaCd"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x12cf78bcfa479caaee8133c0f935dcdcc333cdc116805f6b81bd80f6ba52128c"
+        "0x41241fec96b435c5be890fb46cf7083bcdea2929a2319776b2b4c345157cca83"
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract ProxyAdmin (eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x8ca0818fc584e81a5cead0efc1c32f3273182323dcbd08a60779d55cb0aa90c9"
+        "0x9914d3a9740b6c5148ddd6fe3fd05b3002a6b198b95c29a083d156590756cc50"
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract DelayedWETH (eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x6ad951c662b7a889a64dd91252b0b8bc9694fd4df15a08bdec6693673a44dda1"
+        "0xee6bf3279fe5b849ed7e945391e2f05982b56336bdd0c0764e365d9efe3a70b9"
      deployerAddress:
+        "eth:0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
    }
```

```diff
    contract AddressManager (eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract SuperchainConfig (eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      sourceHashes.1:
-        "0x5a0e73c7d129cc83e1c387b55df0141890c02d2cb4111b8a1b6376d737d88f6b"
+        "0x4b6112b20005468606b7ad8a57a804691831c75294e9c4285fb4ec919dc97adb"
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xab560cdc633c64552a47cd693ebc9aaab91fe80bec99e9e89b9d13d89a994c22"
+        "0xe22ab87b389c247bfa7f37a4e2dae609f73d58f6f816fcce4b71ce73fd68e0c3"
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x29b630d028d2dfddff75dc128b41ae51836c874dcd31a62c9d7313599e6261fb"
+        "0x7f3570779a89b4af4e8b7ffada16c3089994f35ea1fea21b2163861908749e88"
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x93342e3d1e616bd6c727a5f73b09c0811bdab764dc9ad7346278593fb66b3689"
+        "0xdfa3b1f4fa753fd7160333c8075b29324bfc8f7c0764ca98384afe6e33790856"
      deployerAddress:
+        "eth:0x1c788Ec62A67805C3276Bd4754904455431FC4f6"
    }
```

Generated with discovered.json: 0x7e990a358405ee53288f9b59277f973905af6dae

# Diff at Tue, 05 May 2026 17:22:44 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@64b89bcc30a16f751bceb5977051cc87d0d45934 block: 1774891601
- current timestamp: 1778001698

## Description

**Major OP Stack contracts upgrade on bobanetwork.**

Core contract upgrades:
- **SystemConfig** `v2.5.0 → v3.7.0`: max gas 200M → 500M; new fields `paused`, `l2ChainId`, `guardian`, `proxyAdmin`/`proxyAdminOwner`, `superchainConfig`, `initVersion`; `getAddresses` no longer exposes `disputeGameFactory` (the DisputeGameFactory contract itself still exists at `0xF45a5f1e...`, just no longer reached through SystemConfig).
- **OptimismPortal2** `v3.10.0 → v5.0.0` (via 3.13/3.14 hops). Gains `anchorStateRegistry` pointing to a newly-tracked AnchorStateRegistry at `0x38073f4D...`.
- **L1CrossDomainMessenger** `v2.6.0 → v2.10.0`.
- **DelayedWETH rotated**: old `0x4e27966e...` deleted, new `0x7e021d19...` (v1.5.0) created.
- **SuperchainConfig** (boba's local fork at `0x996ffD62...`) implementation upgraded to a pause-expiry variant. Added new shape hash to `opstack/SuperchainConfigFake_expiry/shapes.json` to restore the template.
- **Boba Multisig** permissions reshuffled — lost old `interact` on the deleted DelayedWETH; gained `upgrade` over the new AnchorStateRegistry and new DelayedWETH (both via the same ProxyAdmin).

## Watched changes

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x921de6fc906d159fdcef862d2b9559063f5e7b9b7588fa5f33153360ddf296e7"
+        "0xc64176b1425d9639f5082ecef5e30b3b365111e2be71596ab1bd831edba65bd9"
      values.$implementation:
-        "eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
+        "eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"
      values.$pastUpgrades.6:
+        ["2026-05-04T17:57:11.000Z","0x414821f167bab34013197c69b5592b1eff7280d97b96f4b1d8b6002ea9d9d9eb",["eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"]]
      values.$upgradeCount:
-        6
+        7
      values.DISPUTE_GAME_FACTORY_SLOT:
-        "0x52322a25d9f59ea17656545543306b7aef62bc0cc53a0e65ccfa0c75b97aa906"
      values.getAddresses.disputeGameFactory:
-        "eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
      values.maximumGasLimit:
-        200000000
+        500000000
      values.version:
-        "2.5.0"
+        "3.7.0"
      values.guardian:
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      values.initVersion:
+        3
      values.l2ChainId:
+        288
      values.paused:
+        false
      values.proxyAdmin:
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.proxyAdminOwner:
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      values.superchainConfig:
+        "eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      implementationNames.eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647:
-        "SystemConfig"
      implementationNames.eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557:
+        "SystemConfig"
    }
```

```diff
-   Status: DELETED
    contract DelayedWETH (eth:0x4e27966e7D3727bE584d32081fc341321B047bF6)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0x4e27966e7D3727bE584d32081fc341321B047bF6","description":"can pull funds from the contract in case of emergency.","role":".owner"}
      receivedPermissions.3:
+        {"permission":"upgrade","from":"eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1","role":"admin","via":[{"address":"eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.5:
-        {"permission":"upgrade","from":"eth:0x4e27966e7D3727bE584d32081fc341321B047bF6","role":"admin","via":[{"address":"eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6","role":"admin","via":[{"address":"eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.11:
-        {"permission":"upgrade","from":"eth:0xec22De453c5819F96E000Bf3aD5262019ca2151b","role":"admin","via":[{"address":"eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x03bcdc719cb7bd0a1377c01bb50b30a6122b308f673b7d7b15a3bb8628e6bd8c"
+        "0x12cf78bcfa479caaee8133c0f935dcdcc333cdc116805f6b81bd80f6ba52128c"
      values.$implementation:
-        "eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"
+        "eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"
      values.$pastUpgrades.9:
+        ["2026-05-04T17:57:11.000Z","0x414821f167bab34013197c69b5592b1eff7280d97b96f4b1d8b6002ea9d9d9eb",["eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"]]
      values.$upgradeCount:
-        9
+        10
      values.version:
-        "2.6.0"
+        "2.10.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.proxyAdminOwner:
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      values.systemConfig:
+        "eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      implementationNames.eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract ProxyAdmin (eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1","role":"admin"}
      directlyReceivedPermissions.3:
-        {"permission":"upgrade","from":"eth:0x4e27966e7D3727bE584d32081fc341321B047bF6","role":"admin"}
      directlyReceivedPermissions.6:
+        {"permission":"upgrade","from":"eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6","role":"admin"}
      directlyReceivedPermissions.9:
-        {"permission":"upgrade","from":"eth:0xec22De453c5819F96E000Bf3aD5262019ca2151b","role":"admin"}
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0xc483ef9e0a5ec2a0450732e743b3784de0cd3876b8fadfce14c0805a0846d26b"
+        "0x8ca0818fc584e81a5cead0efc1c32f3273182323dcbd08a60779d55cb0aa90c9"
      values.$implementation:
-        "eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
+        "eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"
      values.$pastUpgrades.5:
+        ["2026-05-04T17:57:11.000Z","0x414821f167bab34013197c69b5592b1eff7280d97b96f4b1d8b6002ea9d9d9eb",["eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"]]
      values.$upgradeCount:
-        5
+        6
      values.respectedGameTypeUpdatedAt:
-        1750959851
+        1777917431
      values.version:
-        "3.14.0"
+        "5.0.0"
      values.anchorStateRegistry:
+        "eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1"
      values.ethLockbox:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.proxyAdminOwner:
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      implementationNames.eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4:
-        "OptimismPortal2"
      implementationNames.eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999:
+        "OptimismPortal2"
    }
```

```diff
    contract SuperchainConfig (eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      template:
-        "opstack/SuperchainConfigFake"
+        "opstack/SuperchainConfigFake_expiry"
      sourceHashes.1:
-        "0x03dba37173051b02bc81487e181c791bcf1aef664c249e5d035f11f488bdd686"
+        "0x5a0e73c7d129cc83e1c387b55df0141890c02d2cb4111b8a1b6376d737d88f6b"
      description:
-        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched."
      values.$implementation:
-        "eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
+        "eth:0xCe28685EB204186b557133766eCA00334EB441E4"
      values.$pastUpgrades.4:
+        ["2026-05-04T17:57:11.000Z","0x414821f167bab34013197c69b5592b1eff7280d97b96f4b1d8b6002ea9d9d9eb",["eth:0xCe28685EB204186b557133766eCA00334EB441E4"]]
      values.$upgradeCount:
-        4
+        5
      values.GUARDIAN_SLOT:
-        "0xd30e835d3f35624761057ff5b27d558f97bd5be034621e62240e5c0b784abe68"
      values.PAUSED_SLOT:
-        "0x54176ff9944c4784e5857ec4e5ef560a462c483bf534eda43f91bb01a470b1b6"
      values.version:
-        "1.2.0"
+        "2.3.0"
      values.initVersion:
+        2
      values.pauseExpiry:
+        7884000
      values.pauseExpiryFmt:
+        "3mo 1d"
      values.proxyAdmin:
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.proxyAdminOwner:
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      implementationNames.eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7:
-        "SuperchainConfig"
      implementationNames.eth:0xCe28685EB204186b557133766eCA00334EB441E4:
+        "SuperchainConfig"
      category.name:
-        "Governance"
+        "Shared Infrastructure"
      category.priority:
-        3
+        4
      fieldMeta:
+        {"paused":{"severity":"HIGH"}}
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x9bF49c12BAf9FDca154c3C917591f79c7DA5a1F4)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract L1ERC721Bridge (eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
+        "0xab560cdc633c64552a47cd693ebc9aaab91fe80bec99e9e89b9d13d89a994c22"
      values.$implementation:
-        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
+        "eth:0x7f1d12fB2911EB095278085f721e644C1f675696"
      values.$pastUpgrades.5:
+        ["2026-05-04T17:57:11.000Z","0x414821f167bab34013197c69b5592b1eff7280d97b96f4b1d8b6002ea9d9d9eb",["eth:0x7f1d12fB2911EB095278085f721e644C1f675696"]]
      values.$upgradeCount:
-        5
+        6
      values.version:
-        "2.4.0"
+        "2.8.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.proxyAdminOwner:
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      values.systemConfig:
+        "eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      implementationNames.eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
-        "L1ERC721Bridge"
      implementationNames.eth:0x7f1d12fB2911EB095278085f721e644C1f675696:
+        "L1ERC721Bridge"
    }
```

```diff
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x4e15d99844dc5a4304c2396a66c95ec41218ea311c8e524b118fad7beed0bb53"
+        "0x29b630d028d2dfddff75dc128b41ae51836c874dcd31a62c9d7313599e6261fb"
      values.$implementation:
-        "eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A"
+        "eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb"
      values.version:
-        "2.3.0"
+        "2.7.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.proxyAdminOwner:
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      values.systemConfig:
+        "eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      implementationNames.eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A:
-        "L1StandardBridge"
      implementationNames.eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb:
+        "L1StandardBridge"
    }
```

```diff
-   Status: DELETED
    contract AnchorStateRegistry (eth:0xec22De453c5819F96E000Bf3aD5262019ca2151b)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
-   Status: DELETED
    contract MIPS (eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x85ca17941ef36ac6b28a4f8f89803d0d41ef419c47586dcd3acdb47ee9617285"
+        "0x93342e3d1e616bd6c727a5f73b09c0811bdab764dc9ad7346278593fb66b3689"
      values.$implementation:
-        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
+        "eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"
      values.$pastUpgrades.2:
+        ["2026-05-04T17:57:11.000Z","0x414821f167bab34013197c69b5592b1eff7280d97b96f4b1d8b6002ea9d9d9eb",["eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"]]
      values.$upgradeCount:
-        2
+        3
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x9bF49c12BAf9FDca154c3C917591f79c7DA5a1F4"
+        "eth:0x496F1ed169cdb9226200A2A75A7ECD186611832a"
      values.version:
-        "1.0.1"
+        "1.2.0"
      values.initVersion:
+        1
      values.proxyAdmin:
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.proxyAdminOwner:
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      implementationNames.eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
-        "DisputeGameFactory"
      implementationNames.eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D:
+        "DisputeGameFactory"
    }
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x07BABE08EE4D07dBA236530183B24055535A7011)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0x38073f4D9100908e35Ca6D85595d78c4EAC3a4B1)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x496F1ed169cdb9226200A2A75A7ECD186611832a)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x7e021d19C9949109919DCb522df6BaeC1D6638a6)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    | 1263 ++++++----
 .../DelayedWETH/DelayedWETH.sol                    |  601 ++++-
 .../DisputeGameFactory/DisputeGameFactory.sol      |  350 ++-
 .../L1CrossDomainMessenger.sol                     | 1783 +++++++++++--
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  558 +++-
 .../L1StandardBridge/L1StandardBridge.sol          |  558 +++-
 .../{.flat@1774891601 => .flat}/MIPS.sol           |  648 +++--
 .../OptimismPortal2/OptimismPortal2.sol            | 2656 ++++++++++++++------
 .../PermissionedDisputeGame.sol                    |  604 +++--
 .../SuperchainConfig/SuperchainConfig.sol          |  586 ++++-
 .../SystemConfig/SystemConfig.sol                  | 2302 ++++++++++++++++-
 11 files changed, 9646 insertions(+), 2263 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1774891601 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
-        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      deployerAddress:
-        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
-        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract DelayedWETH (eth:0x4e27966e7D3727bE584d32081fc341321B047bF6) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
-        "eth:0x1c788Ec62A67805C3276Bd4754904455431FC4f6"
    }
```

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      deployerAddress:
-        "eth:0x796dF5BaB196b84FFf10F65ac0f914E4b10DEaCd"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
-        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract ProxyAdmin (eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      deployerAddress:
-        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
-        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract AddressManager (eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
-        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract SuperchainConfig (eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      deployerAddress:
-        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x9bF49c12BAf9FDca154c3C917591f79c7DA5a1F4) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
-        "eth:0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
-        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
-        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract AnchorStateRegistry (eth:0xec22De453c5819F96E000Bf3aD5262019ca2151b) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      deployerAddress:
-        "eth:0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
    }
```

```diff
    contract MIPS (eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      deployerAddress:
-        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
-        "eth:0x1c788Ec62A67805C3276Bd4754904455431FC4f6"
    }
```

Generated with discovered.json: 0xa7b13799d5a0f6fa52e6a8ce188853b0fd9d1f8c

# Diff at Tue, 05 May 2026 10:22:01 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1774891601
- current timestamp: 1774891601

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1774891601 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract DelayedWETH (eth:0x4e27966e7D3727bE584d32081fc341321B047bF6) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
+        "eth:0x1c788Ec62A67805C3276Bd4754904455431FC4f6"
    }
```

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      deployerAddress:
+        "eth:0x796dF5BaB196b84FFf10F65ac0f914E4b10DEaCd"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract ProxyAdmin (eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract AddressManager (eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract SuperchainConfig (eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x9bF49c12BAf9FDca154c3C917591f79c7DA5a1F4) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
+        "eth:0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x1f2414D0af8741Bc822dBc2f88069c2b2907a840"
    }
```

```diff
    contract AnchorStateRegistry (eth:0xec22De453c5819F96E000Bf3aD5262019ca2151b) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      deployerAddress:
+        "eth:0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
    }
```

```diff
    contract MIPS (eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
+        "eth:0x1c788Ec62A67805C3276Bd4754904455431FC4f6"
    }
```

Generated with discovered.json: 0x67dc48feab87463fbb75cbda313a84194cf7c1c3

# Diff at Mon, 30 Mar 2026 17:28:20 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@f7ea9128001c4f5cbcec9e8c1da7ffb72aff3ffe block: 1774433027
- current timestamp: 1774891601

## Description

Upgrade 14: Isthmus L1 Contracts + MT-Cannon. https://gov.optimism.io/t/upgrade-proposal-14-isthmus-l1-contracts-mt-cannon/9796

Implementation diffs:
- SystemConfig (2.4.0 → 2.5.0): [diff](https://disco.l2beat.com/diff/eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc/eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647)
- L1CrossDomainMessenger (2.5.0 → 2.6.0): [diff](https://disco.l2beat.com/diff/eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231/eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B)
- OptimismPortal2 (3.13.0 → 3.14.0): [diff](https://disco.l2beat.com/diff/eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd/eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4)
- L1ERC721Bridge (2.3.1 → 2.4.0): [diff](https://disco.l2beat.com/diff/eth:0x276d3730f219f7ec22274f7263180b8452B46d47/eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013)
- L1StandardBridge (2.2.2 → 2.3.0): [diff](https://disco.l2beat.com/diff/eth:0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6/eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A)
- MIPS → MIPS64 (MT-Cannon, MIPS32 single-threaded replaced by MIPS64 multi-threaded): [diff](https://disco.l2beat.com/diff/eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a/eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
- PermissionedDisputeGame (replaced): [diff](https://disco.l2beat.com/diff/eth:0x43Acf69Ab2d79e0608ec3593343e7f3A88F034f2/eth:0x9bF49c12BAf9FDca154c3C917591f79c7DA5a1F4)

## Watched changes

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x6e293d82eb36a83fb5d8b06268cd4fbf46027b87eea77fcc68f78e4b010a3774"
+        "0x921de6fc906d159fdcef862d2b9559063f5e7b9b7588fa5f33153360ddf296e7"
      values.$implementation:
-        "eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc"
+        "eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
      values.$pastUpgrades.5:
+        ["2026-03-28T05:53:35.000Z","0x4de9fd6572f134dd8b9dd0a9754a288e20c590b65be6434bdcd78af60b9fd05f",["eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"]]
      values.$upgradeCount:
-        5
+        6
      values.version:
-        "2.4.0"
+        "2.5.0"
      values.operatorFeeConstant:
+        0
      values.operatorFeeScalar:
+        0
      implementationNames.eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc:
-        "SystemConfig"
      implementationNames.eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647:
+        "SystemConfig"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x43Acf69Ab2d79e0608ec3593343e7f3A88F034f2)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xfaa50769db48b1d2c04c06a8a0a4771b87b3c0ff20a508115bfdb2b576fdb454"
+        "0x03bcdc719cb7bd0a1377c01bb50b30a6122b308f673b7d7b15a3bb8628e6bd8c"
      values.$implementation:
-        "eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"
+        "eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"
      values.$pastUpgrades.8:
+        ["2026-03-28T05:53:35.000Z","0x4de9fd6572f134dd8b9dd0a9754a288e20c590b65be6434bdcd78af60b9fd05f",["eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"]]
      values.$upgradeCount:
-        8
+        9
      values.version:
-        "2.5.0"
+        "2.6.0"
      values.ENCODING_OVERHEAD:
+        260
      values.FLOOR_CALLDATA_OVERHEAD:
+        40
      values.TX_BASE_GAS:
+        21000
      implementationNames.eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x67ee16b5b6c32cdcc862bea390e45017908e6945cfaa01d3ef75dc9de7c9d946"
+        "0xc483ef9e0a5ec2a0450732e743b3784de0cd3876b8fadfce14c0805a0846d26b"
      values.$implementation:
-        "eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"
+        "eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
      values.$pastUpgrades.4:
+        ["2026-03-28T05:53:35.000Z","0x4de9fd6572f134dd8b9dd0a9754a288e20c590b65be6434bdcd78af60b9fd05f",["eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"]]
      values.$upgradeCount:
-        4
+        5
      values.version:
-        "3.13.0"
+        "3.14.0"
      implementationNames.eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd:
-        "OptimismPortal2"
      implementationNames.eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4:
+        "OptimismPortal2"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x9de28f19e0d1200bf0afda5ab90c9d2dffa44a775e71cfe9232ee1808338996c"
+        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
      values.$implementation:
-        "eth:0x276d3730f219f7ec22274f7263180b8452B46d47"
+        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
      values.$pastUpgrades.4:
+        ["2026-03-28T05:53:35.000Z","0x4de9fd6572f134dd8b9dd0a9754a288e20c590b65be6434bdcd78af60b9fd05f",["eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"]]
      values.$upgradeCount:
-        4
+        5
      values.version:
-        "2.3.1"
+        "2.4.0"
      implementationNames.eth:0x276d3730f219f7ec22274f7263180b8452B46d47:
-        "L1ERC721Bridge"
      implementationNames.eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
+        "L1ERC721Bridge"
    }
```

```diff
-   Status: DELETED
    contract MIPS (eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x4a2d83507f25be218f504b76815e4494138af88734cc54d34666c631aea88af5"
+        "0x4e15d99844dc5a4304c2396a66c95ec41218ea311c8e524b118fad7beed0bb53"
      values.$implementation:
-        "eth:0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6"
+        "eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A"
      values.version:
-        "2.2.2"
+        "2.3.0"
      implementationNames.eth:0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6:
-        "L1StandardBridge"
      implementationNames.eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A:
+        "L1StandardBridge"
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x43Acf69Ab2d79e0608ec3593343e7f3A88F034f2"
+        "eth:0x9bF49c12BAf9FDca154c3C917591f79c7DA5a1F4"
    }
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x9bF49c12BAf9FDca154c3C917591f79c7DA5a1F4)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

## Source code changes

```diff
.../L1CrossDomainMessenger.sol                     |  350 +++-
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |   21 +-
 .../L1StandardBridge/L1StandardBridge.sol          |   21 +-
 .../{.flat@1774433027 => .flat}/MIPS.sol           | 1869 ++++++++++++++------
 .../OptimismPortal2/OptimismPortal2.sol            |   83 +-
 .../SystemConfig/SystemConfig.sol                  |   29 +-
 6 files changed, 1793 insertions(+), 580 deletions(-)
```

Generated with discovered.json: 0x720cb402a09b5accf300887df5474b402d182dc5

# Diff at Wed, 25 Mar 2026 10:04:53 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5f335de80b3c24849b3bcc1271bae84dc6e931f7 block: 1766406428
- current timestamp: 1774433027

## Description

Upgrade 13: OPCM and Incident Response Improvements. https://gov.optimism.io/t/upgrade-proposal-13-opcm-and-incident-response-improvements/9739

## Watched changes

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xf2ca03f1fb80fdb3c1281ea41b46245c8e6811a03a9ad7129f60cfedaac0e231"
+        "0x6e293d82eb36a83fb5d8b06268cd4fbf46027b87eea77fcc68f78e4b010a3774"
      values.$implementation:
-        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc"
      values.$pastUpgrades.4:
+        ["2026-03-16T18:36:23.000Z","0x5b60a86783e3b49210eb4badbfd7032b33cf0ca6e147a86422c3159742b945d0",["eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc"]]
      values.$upgradeCount:
-        4
+        5
      values.gasPayingToken:
-        {"addr_":"eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","decimals_":18}
      values.gasPayingTokenName:
-        "Ether"
      values.gasPayingTokenSymbol:
-        "ETH"
      values.isCustomGasToken:
-        false
      values.version:
-        "2.3.0"
+        "2.4.0"
      values.getAddresses:
+        {"l1CrossDomainMessenger":"eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e","l1ERC721Bridge":"eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e","l1StandardBridge":"eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00","disputeGameFactory":"eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852","optimismPortal":"eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e","optimismMintableERC20Factory":"eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"}
      implementationNames.eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
-        "SystemConfig"
      implementationNames.eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc:
+        "SystemConfig"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
      values.$implementation:
-        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
+        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
      values.$pastUpgrades.2:
+        ["2026-03-16T18:36:23.000Z","0x5b60a86783e3b49210eb4badbfd7032b33cf0ca6e147a86422c3159742b945d0",["eth:0x5493f4677A186f64805fe7317D6993ba4863988F"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "1.9.0"
+        "1.10.1"
      implementationNames.eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x5493f4677A186f64805fe7317D6993ba4863988F:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract DelayedWETH (eth:0x4e27966e7D3727bE584d32081fc341321B047bF6) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0xfff6f4cca21febd4323222e2ca87ec8b78edfdeeca942468fbf331e537815484"
+        "0x1c7d0fda5ed6d8fc7f5b5f7df5e307f0fcfd173fa5833ea9fce8875d5d44d86a"
      values.$implementation:
-        "eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
+        "eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
      values.$pastUpgrades.1:
+        ["2026-03-16T18:36:23.000Z","0x5b60a86783e3b49210eb4badbfd7032b33cf0ca6e147a86422c3159742b945d0",["eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e"]]
      values.$upgradeCount:
-        1
+        2
      values.delay:
-        604800
+        302400
      values.version:
-        "1.1.0"
+        "1.3.0"
      implementationNames.eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087:
-        "DelayedWETH"
      implementationNames.eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e:
+        "DelayedWETH"
    }
```

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.10:
-        {"permission":"upgrade","from":"eth:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7","role":"admin","via":[{"address":"eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0xec22De453c5819F96E000Bf3aD5262019ca2151b","role":"admin","via":[{"address":"eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
    }
```

```diff
-   Status: DELETED
    contract MIPS (eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    EOA  (eth:0x67b2426fB1ba42c6168e53E1e40E116A4E963d60) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"challenge","from":"eth:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64","role":".challenger"}]
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
+        "0xfaa50769db48b1d2c04c06a8a0a4771b87b3c0ff20a508115bfdb2b576fdb454"
      values.$implementation:
-        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"
      values.$pastUpgrades.7:
+        ["2026-03-16T18:36:23.000Z","0x5b60a86783e3b49210eb4badbfd7032b33cf0ca6e147a86422c3159742b945d0",["eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"]]
      values.$upgradeCount:
-        7
+        8
      values.version:
-        "2.3.0"
+        "2.5.0"
      implementationNames.eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract ProxyAdmin (eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      directlyReceivedPermissions.8:
-        {"permission":"upgrade","from":"eth:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7","role":"admin"}
      directlyReceivedPermissions.9:
+        {"permission":"upgrade","from":"eth:0xec22De453c5819F96E000Bf3aD5262019ca2151b","role":"admin"}
    }
```

```diff
    contract OptimismPortal2 (eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x41be46bdb67af1b7af90e1bd70a1fcd31a3352282beb83b846a5189675c37ac1"
+        "0x67ee16b5b6c32cdcc862bea390e45017908e6945cfaa01d3ef75dc9de7c9d946"
      values.$implementation:
-        "eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"
+        "eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"
      values.$pastUpgrades.3:
+        ["2026-03-16T18:36:23.000Z","0x5b60a86783e3b49210eb4badbfd7032b33cf0ca6e147a86422c3159742b945d0",["eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"]]
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "3.10.0"
+        "3.13.0"
      implementationNames.eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B:
-        "OptimismPortal2"
      implementationNames.eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd:
+        "OptimismPortal2"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract SuperchainConfig (eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"
+        "0x03dba37173051b02bc81487e181c791bcf1aef664c249e5d035f11f488bdd686"
      values.$implementation:
-        "eth:0xe4e0f760409EB1661db76a4365c0803C3630270f"
+        "eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
      values.$pastUpgrades.3:
+        ["2026-03-16T18:36:23.000Z","0x5b60a86783e3b49210eb4badbfd7032b33cf0ca6e147a86422c3159742b945d0",["eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"]]
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "1.1.0"
+        "1.2.0"
      implementationNames.eth:0xe4e0f760409EB1661db76a4365c0803C3630270f:
-        "SuperchainConfig"
      implementationNames.eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7:
+        "SuperchainConfig"
    }
```

```diff
-   Status: DELETED
    contract PreimageOracle (eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
    contract L1ERC721Bridge (eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
+        "0x9de28f19e0d1200bf0afda5ab90c9d2dffa44a775e71cfe9232ee1808338996c"
      values.$implementation:
-        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
+        "eth:0x276d3730f219f7ec22274f7263180b8452B46d47"
      values.$pastUpgrades.3:
+        ["2026-03-16T18:36:23.000Z","0x5b60a86783e3b49210eb4badbfd7032b33cf0ca6e147a86422c3159742b945d0",["eth:0x276d3730f219f7ec22274f7263180b8452B46d47"]]
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "2.1.0"
+        "2.3.1"
      implementationNames.eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d:
-        "L1ERC721Bridge"
      implementationNames.eth:0x276d3730f219f7ec22274f7263180b8452B46d47:
+        "L1ERC721Bridge"
    }
```

```diff
-   Status: DELETED
    contract AnchorStateRegistry (eth:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
    contract L1StandardBridge (eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
+        "0x4a2d83507f25be218f504b76815e4494138af88734cc54d34666c631aea88af5"
      values.$implementation:
-        "eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
+        "eth:0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6"
      values.version:
-        "2.1.0"
+        "2.2.2"
      implementationNames.eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF:
-        "L1StandardBridge"
      implementationNames.eth:0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (eth:0xf115011037999B39F0f89A40722AC8887a5f0515) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"propose","from":"eth:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64","role":".proposer"}]
    }
```

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x7f307d6191215a72b6c24c01b3c2fc87c84f7fb346790132e58736caa2d1dd14"
+        "0x85ca17941ef36ac6b28a4f8f89803d0d41ef419c47586dcd3acdb47ee9617285"
      values.$implementation:
-        "eth:0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
+        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
      values.$pastUpgrades.1:
+        ["2026-03-16T18:36:23.000Z","0x5b60a86783e3b49210eb4badbfd7032b33cf0ca6e147a86422c3159742b945d0",["eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"]]
      values.$upgradeCount:
-        1
+        2
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64"
+        "eth:0x43Acf69Ab2d79e0608ec3593343e7f3A88F034f2"
      values.version:
-        "1.0.0"
+        "1.0.1"
      implementationNames.eth:0xc641A33cab81C559F2bd4b21EA34C290E2440C2B:
-        "DisputeGameFactory"
      implementationNames.eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
+        "DisputeGameFactory"
    }
```

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x43Acf69Ab2d79e0608ec3593343e7f3A88F034f2)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0xec22De453c5819F96E000Bf3aD5262019ca2151b)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  292 ++--
 .../DelayedWETH/DelayedWETH.sol                    |  231 ++--
 .../DisputeGameFactory/DisputeGameFactory.sol      |  240 ++--
 .../L1CrossDomainMessenger.sol                     |  400 ++++--
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  413 +++---
 .../L1StandardBridge/L1StandardBridge.sol          |  503 ++++---
 .../{.flat@1766406428 => .flat}/MIPS.sol           |   75 +-
 .../OptimismMintableERC20Factory.sol               |   30 +-
 .../OptimismPortal2/OptimismPortal2.sol            |  439 ++++--
 .../PermissionedDisputeGame.sol                    |  267 ++--
 .../{.flat@1766406428 => .flat}/PreimageOracle.sol |  216 ++-
 .../SuperchainConfig/SuperchainConfig.sol          |    8 +-
 .../SystemConfig/SystemConfig.sol                  | 1414 +-------------------
 13 files changed, 1902 insertions(+), 2626 deletions(-)
```

Generated with discovered.json: 0xc6df86b48f6a276e970db886945aa0d57ab7c528

# Diff at Fri, 13 Feb 2026 11:33:08 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@55ab80636f1e0c000e757a7a146f11035a19e9c0 block: 1766406428
- current timestamp: 1766406428

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1766406428 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.challengerFromDGF:
+        "UNRESOLVED"
      values.permissionedGameArgs:
+        "EXPECT_REVERT"
      values.proposerFromDGF:
+        "UNRESOLVED"
      values.wethFromDGF:
+        "UNRESOLVED"
      usedTypes:
+        [{"typeCaster":"SliceAddress","arg":{"offset":124}},{"typeCaster":"SliceAddress","arg":{"offset":144}},{"typeCaster":"SliceAddress","arg":{"offset":72}}]
    }
```

Generated with discovered.json: 0x0a404719288055046e5a47501d9672c75b7cc01b

# Diff at Mon, 22 Dec 2025 12:28:18 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec298bd11932360ded4da7b1d8484fb988e7cc02 block: 1765550395
- current timestamp: 1766406428

## Description

safe multisig upgrade.

## Watched changes

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
      values.$implementation:
-        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.VERSION:
-        "1.3.0"
+        "1.4.1"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

## Source code changes

```diff
.../Boba Multisig/Safe.sol}                        | 685 ++++++++++++---------
 1 file changed, 410 insertions(+), 275 deletions(-)
```

Generated with discovered.json: 0xacf849415a2f04a611dd2ece8f897dc6a4cf8258

# Diff at Fri, 12 Dec 2025 16:19:50 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d2235ef7f5c90cb4a3a617fea7d52a655dc22fa1 block: 1762517395
- current timestamp: 1765550395

## Description

Added game 42 to template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762517395 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game2000:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game42:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initBondGame42:
+        0
      fieldMeta.game2000:
+        {"severity":"HIGH"}
      fieldMeta.game42:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xb8c8ea4ee32bb78ad4f6dfb2da15834c06370203

# Diff at Fri, 07 Nov 2025 12:11:11 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@13bc02ee5170e2fdf5ee8d6add3be941d055d545 block: 1762276576
- current timestamp: 1762517395

## Description

msig change.

## Watched changes

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      values.$members.2:
-        "eth:0x33A0B6C2Bd60A592C5e91dCCd5E5f403693F0AC1"
+        "eth:0xBEC9D08ddfb46F20f3a847180E6bC04c8Dc8aCb4"
    }
```

Generated with discovered.json: 0xef0ceb6e69c517c4bd23d4af72948192d5ca6c4c

# Diff at Tue, 04 Nov 2025 17:17:31 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@247fa0b26d8d13bf9c509f1c360df6ee053d13ee block: 1751366039
- current timestamp: 1762276576

## Description

System config owner moved to EOA.

## Watched changes

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.owner:
-        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
+        "eth:0xD382C8Ae5c51131086E2c5a2292E7B35D2093369"
    }
```

```diff
    contract Boba Multisig (eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","role":".owner"}
    }
```

Generated with discovered.json: 0xd38f16d5b5fc4d0a0bb3e204512e6ec9b0394433

# Diff at Tue, 04 Nov 2025 11:32:28 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1751366039
- current timestamp: 1751366039

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1751366039 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
+        "0xf2ca03f1fb80fdb3c1281ea41b46245c8e6811a03a9ad7129f60cfedaac0e231"
    }
```

```diff
    contract MIPS (eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0xa2e4c062c9c44866846c9caf76340a103baaf77ec936f0e8fd29e5de6bdeb779"
+        "0xbb3cae27c16856a4265d2e2e2614765c1254c07cf3bb84574cd46e033524f1c8"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x36b6d01ce1c06ddc49ae1e3fcb2954cf2bfba1c55fd1174fce55ebd20e3dbe13"
+        "0x8738d176c361d44d45a0045debf90812ce2af53a3ca1a6483afd9d85d5f95883"
    }
```

Generated with discovered.json: 0x313a1ea20f5cd4139ea23bf1c56537d7f09af4c3

# Diff at Mon, 15 Sep 2025 09:50:21 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@37882e40cb6029f3a2ae2bb177048e3e846b833d block: 1751366039
- current timestamp: 1751366039

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1751366039 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.2:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.gameImpls.3:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x346edf379228510e9c9e385b49f38a564cdc7f30

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x1dd028875993676910dfeffda67526a60fde0272

# Diff at Thu, 24 Jul 2025 16:48:18 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a3f740c0fd51a5745c45d8f349ab01f4f33f7770 block: 22823822
- current block number: 22823822

## Description

set dispute game impl changes to high severity.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22823822 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.respectedGameType:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta:
+        {"gameImpls":{"severity":"HIGH"},"game1337":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xb5b4f59037bcce196f8cfdce8ca47bca2dede909

# Diff at Tue, 22 Jul 2025 14:08:37 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d5d65d1883c757ae790bbd0a6f785c98310d2516 block: 22823822
- current block number: 22823822

## Description

Config: Kailua added to OptimismPortal2 and DisputeGameFactory.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22823822 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.1337:
+        "KailuaGame"
    }
```

```diff
    contract DisputeGameFactory (0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.game1337:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x15a02c5c72428212bce95a5c950038839d876a27

# Diff at Mon, 14 Jul 2025 12:44:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22823822
- current block number: 22823822

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22823822 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      values.$admin:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.$implementation:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.$pastUpgrades.0.2.0:
-        "0xfaE274B77BA59f001196689f93E9e73693866f4a"
+        "eth:0xfaE274B77BA59f001196689f93E9e73693866f4a"
      values.$pastUpgrades.1.2.0:
-        "0xb52F8f5D1285e3bc13F9C53D27C6F7336a3B50A9"
+        "eth:0xb52F8f5D1285e3bc13F9C53D27C6F7336a3B50A9"
      values.$pastUpgrades.2.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.3.2.0:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.batcherHash:
-        "0xA4eD58737Fc5C4861C33410c29ECb1E2AF29d960"
+        "eth:0xA4eD58737Fc5C4861C33410c29ECb1E2AF29d960"
      values.batchInbox:
-        "0xfFF0000000000000000000000000000000000288"
+        "eth:0xfFF0000000000000000000000000000000000288"
      values.disputeGameFactory:
-        "0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
+        "eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
      values.gasPayingToken.addr_:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.l1CrossDomainMessenger:
-        "0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
+        "eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
      values.l1ERC721Bridge:
-        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
+        "eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      values.l1StandardBridge:
-        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
+        "eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      values.optimismMintableERC20Factory:
-        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
+        "eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
      values.optimismPortal:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      values.owner:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      values.sequencerInbox:
-        "0xfFF0000000000000000000000000000000000288"
+        "eth:0xfFF0000000000000000000000000000000000288"
      values.unsafeBlockSigner:
-        "0x3A0d08CE95984B5dB59E604671e92A73C7897EB7"
+        "eth:0x3A0d08CE95984B5dB59E604671e92A73C7897EB7"
      implementationNames.0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB:
-        "Proxy"
      implementationNames.0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
-        "SystemConfig"
      implementationNames.eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB:
+        "Proxy"
      implementationNames.eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
+        "SystemConfig"
    }
```

```diff
    EOA  (0x33A0B6C2Bd60A592C5e91dCCd5E5f403693F0AC1) {
    +++ description: None
      address:
-        "0x33A0B6C2Bd60A592C5e91dCCd5E5f403693F0AC1"
+        "eth:0x33A0B6C2Bd60A592C5e91dCCd5E5f403693F0AC1"
    }
```

```diff
    EOA  (0x3A0d08CE95984B5dB59E604671e92A73C7897EB7) {
    +++ description: None
      address:
-        "0x3A0d08CE95984B5dB59E604671e92A73C7897EB7"
+        "eth:0x3A0d08CE95984B5dB59E604671e92A73C7897EB7"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
+        "eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
      values.$admin:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.$implementation:
-        "0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
+        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
      values.$pastUpgrades.0.2.0:
-        "0xd080A33E651780cD6f52F16020E1FFA04F0f15B2"
+        "eth:0xd080A33E651780cD6f52F16020E1FFA04F0f15B2"
      values.$pastUpgrades.1.2.0:
-        "0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
+        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
      values.bridge:
-        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
+        "eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      values.BRIDGE:
-        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
+        "eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      implementationNames.0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3:
-        "Proxy"
      implementationNames.0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3:
+        "Proxy"
      implementationNames.eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract DelayedWETH (0x4e27966e7D3727bE584d32081fc341321B047bF6) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      address:
-        "0x4e27966e7D3727bE584d32081fc341321B047bF6"
+        "eth:0x4e27966e7D3727bE584d32081fc341321B047bF6"
      values.$admin:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.$implementation:
-        "0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
+        "eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
      values.$pastUpgrades.0.2.0:
-        "0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
+        "eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
      values.config:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      values.owner:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      implementationNames.0x4e27966e7D3727bE584d32081fc341321B047bF6:
-        "Proxy"
      implementationNames.0x71e966Ae981d1ce531a7b6d23DC0f27B38409087:
-        "DelayedWETH"
      implementationNames.eth:0x4e27966e7D3727bE584d32081fc341321B047bF6:
+        "Proxy"
      implementationNames.eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087:
+        "DelayedWETH"
    }
```

```diff
    contract Boba Multisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      address:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
+        "eth:0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
      values.$members.1:
-        "0x6976498e37E4941E167161fC3BC5191EEDc302ab"
+        "eth:0x6976498e37E4941E167161fC3BC5191EEDc302ab"
      values.$members.2:
-        "0x33A0B6C2Bd60A592C5e91dCCd5E5f403693F0AC1"
+        "eth:0x33A0B6C2Bd60A592C5e91dCCd5E5f403693F0AC1"
      implementationNames.0x56121a8612474C3eB65D69a3b871f284705b9bC4:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract MIPS (0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      address:
-        "0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C"
+        "eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C"
      values.oracle:
-        "0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277"
+        "eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277"
      implementationNames.0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C:
-        "MIPS"
      implementationNames.eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C:
+        "MIPS"
    }
```

```diff
    EOA  (0x67b2426fB1ba42c6168e53E1e40E116A4E963d60) {
    +++ description: None
      address:
-        "0x67b2426fB1ba42c6168e53E1e40E116A4E963d60"
+        "eth:0x67b2426fB1ba42c6168e53E1e40E116A4E963d60"
    }
```

```diff
    EOA  (0x6976498e37E4941E167161fC3BC5191EEDc302ab) {
    +++ description: None
      address:
-        "0x6976498e37E4941E167161fC3BC5191EEDc302ab"
+        "eth:0x6976498e37E4941E167161fC3BC5191EEDc302ab"
    }
```

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
+        "eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
      values.$admin:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.$implementation:
-        "0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
      values.$pastUpgrades.0.2.0:
-        "0x25109139f8C4F9f7b4E4d5452A067feaE3a537F3"
+        "eth:0x25109139f8C4F9f7b4E4d5452A067feaE3a537F3"
      values.$pastUpgrades.1.2.0:
-        "0xae6b041f0550EDeF61a70F76f89c77B2b1Ef38Fd"
+        "eth:0xae6b041f0550EDeF61a70F76f89c77B2b1Ef38Fd"
      values.$pastUpgrades.2.2.0:
-        "0x12Acf6E3ca96A60fBa0BBFd14D2Fe0EB6ae47820"
+        "eth:0x12Acf6E3ca96A60fBa0BBFd14D2Fe0EB6ae47820"
      values.$pastUpgrades.3.2.0:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.$pastUpgrades.4.2.0:
-        "0x3b48597212f2622511585914CC4D4152c9B1B077"
+        "eth:0x3b48597212f2622511585914CC4D4152c9B1B077"
      values.$pastUpgrades.5.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.6.2.0:
-        "0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      values.PORTAL:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      values.ResolvedDelegateProxy_addressManager:
-        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
+        "eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      values.superchainConfig:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      implementationNames.0x6D4528d192dB72E282265D6092F4B872f9Dff69e:
-        "Lib_ResolvedDelegateProxy"
      implementationNames.0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e:
+        "Lib_ResolvedDelegateProxy"
      implementationNames.eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      address:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.addressManager:
-        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
+        "eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      values.owner:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      implementationNames.0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc:
-        "ProxyAdmin"
      implementationNames.eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc:
+        "ProxyAdmin"
    }
```

```diff
    contract OptimismPortal2 (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      address:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      values.$admin:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.$implementation:
-        "0xe2F826324b2faf99E513D16D266c3F80aE87832B"
+        "eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"
      values.$pastUpgrades.0.2.0:
-        "0xD8056243180C4b56a7d2ccd5df9c2696E1261826"
+        "eth:0xD8056243180C4b56a7d2ccd5df9c2696E1261826"
      values.$pastUpgrades.1.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.2.2.0:
-        "0xe2F826324b2faf99E513D16D266c3F80aE87832B"
+        "eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"
      values.disputeGameFactory:
-        "0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
+        "eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
      values.guardian:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      values.systemConfig:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      implementationNames.0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e:
-        "Proxy"
      implementationNames.0xe2F826324b2faf99E513D16D266c3F80aE87832B:
-        "OptimismPortal2"
      implementationNames.eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e:
+        "Proxy"
      implementationNames.eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B:
+        "OptimismPortal2"
    }
```

```diff
    contract AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
+        "eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      values.owner:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      implementationNames.0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089:
-        "Lib_AddressManager"
      implementationNames.eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089:
+        "Lib_AddressManager"
    }
```

```diff
    contract PermissionedDisputeGame (0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      address:
-        "0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64"
+        "eth:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64"
      values.anchorStateRegistry:
-        "0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7"
+        "eth:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7"
      values.challenger:
-        "0x67b2426fB1ba42c6168e53E1e40E116A4E963d60"
+        "eth:0x67b2426fB1ba42c6168e53E1e40E116A4E963d60"
      values.gameCreator:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.l2BlockNumberChallenger:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.proposer:
-        "0xf115011037999B39F0f89A40722AC8887a5f0515"
+        "eth:0xf115011037999B39F0f89A40722AC8887a5f0515"
      values.vm:
-        "0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C"
+        "eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C"
      values.weth:
-        "0x4e27966e7D3727bE584d32081fc341321B047bF6"
+        "eth:0x4e27966e7D3727bE584d32081fc341321B047bF6"
      implementationNames.0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64:
-        "PermissionedDisputeGame"
      implementationNames.eth:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64:
+        "PermissionedDisputeGame"
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      values.$admin:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.$implementation:
-        "0xe4e0f760409EB1661db76a4365c0803C3630270f"
+        "eth:0xe4e0f760409EB1661db76a4365c0803C3630270f"
      values.$pastUpgrades.0.2.0:
-        "0xe4e0f760409EB1661db76a4365c0803C3630270f"
+        "eth:0xe4e0f760409EB1661db76a4365c0803C3630270f"
      values.$pastUpgrades.1.2.0:
-        "0x862E8e466ac49c1B076322AabCd4156326C47890"
+        "eth:0x862E8e466ac49c1B076322AabCd4156326C47890"
      values.$pastUpgrades.2.2.0:
-        "0xe4e0f760409EB1661db76a4365c0803C3630270f"
+        "eth:0xe4e0f760409EB1661db76a4365c0803C3630270f"
      values.guardian:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      implementationNames.0x996ffD627901f10C80A7d4B72A12316D2e77c076:
-        "Proxy"
      implementationNames.0xe4e0f760409EB1661db76a4365c0803C3630270f:
-        "SuperchainConfig"
      implementationNames.eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076:
+        "Proxy"
      implementationNames.eth:0xe4e0f760409EB1661db76a4365c0803C3630270f:
+        "SuperchainConfig"
    }
```

```diff
    contract PreimageOracle (0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      address:
-        "0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277"
+        "eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277"
      implementationNames.0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277:
-        "PreimageOracle"
      implementationNames.eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277:
+        "PreimageOracle"
    }
```

```diff
    EOA  (0xA4eD58737Fc5C4861C33410c29ECb1E2AF29d960) {
    +++ description: None
      address:
-        "0xA4eD58737Fc5C4861C33410c29ECb1E2AF29d960"
+        "eth:0xA4eD58737Fc5C4861C33410c29ECb1E2AF29d960"
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
+        "eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      values.$admin:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.$implementation:
-        "0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
+        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      values.$pastUpgrades.0.2.0:
-        "0x99948157F4702B3EE9De4290C3dCDF2622Db9318"
+        "eth:0x99948157F4702B3EE9De4290C3dCDF2622Db9318"
      values.$pastUpgrades.1.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.2.2.0:
-        "0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
+        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      values.messenger:
-        "0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
+        "eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
      values.MESSENGER:
-        "0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
+        "eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      implementationNames.0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e:
-        "Proxy"
      implementationNames.0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d:
-        "L1ERC721Bridge"
      implementationNames.eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e:
+        "Proxy"
      implementationNames.eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63) {
    +++ description: None
      address:
-        "0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
+        "eth:0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
    }
```

```diff
    contract AnchorStateRegistry (0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      address:
-        "0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7"
+        "eth:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7"
      values.$admin:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.$implementation:
-        "0xBa1e2e95e42c815477e97539F8d4D7f0352506C5"
+        "eth:0xBa1e2e95e42c815477e97539F8d4D7f0352506C5"
      values.$pastUpgrades.0.2.0:
-        "0xBa1e2e95e42c815477e97539F8d4D7f0352506C5"
+        "eth:0xBa1e2e95e42c815477e97539F8d4D7f0352506C5"
      values.disputeGameFactory:
-        "0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
+        "eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
      values.superchainConfig:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      implementationNames.0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7:
-        "Proxy"
      implementationNames.0xBa1e2e95e42c815477e97539F8d4D7f0352506C5:
-        "AnchorStateRegistry"
      implementationNames.eth:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7:
+        "Proxy"
      implementationNames.eth:0xBa1e2e95e42c815477e97539F8d4D7f0352506C5:
+        "AnchorStateRegistry"
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
+        "eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      values.$admin:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.$implementation:
-        "0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
+        "eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
+        "eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
      values.MESSENGER:
-        "0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
+        "eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      implementationNames.0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00:
-        "L1ChugSplashProxy"
      implementationNames.0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF:
-        "L1StandardBridge"
      implementationNames.eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0xf115011037999B39F0f89A40722AC8887a5f0515) {
    +++ description: None
      address:
-        "0xf115011037999B39F0f89A40722AC8887a5f0515"
+        "eth:0xf115011037999B39F0f89A40722AC8887a5f0515"
    }
```

```diff
    contract DisputeGameFactory (0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      address:
-        "0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
+        "eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
      values.$admin:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      values.$implementation:
-        "0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
+        "eth:0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
      values.$pastUpgrades.0.2.0:
-        "0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
+        "eth:0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
      values.gameImpls.0:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.1:
-        "0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64"
+        "eth:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64"
      values.gameImpls.2:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.3:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.4:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.owner:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
+        "eth:0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      implementationNames.0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852:
-        "Proxy"
      implementationNames.0xc641A33cab81C559F2bd4b21EA34C290E2440C2B:
-        "DisputeGameFactory"
      implementationNames.eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852:
+        "Proxy"
      implementationNames.eth:0xc641A33cab81C559F2bd4b21EA34C290E2440C2B:
+        "DisputeGameFactory"
    }
```

```diff
    EOA  (0xfFF0000000000000000000000000000000000288) {
    +++ description: None
      address:
-        "0xfFF0000000000000000000000000000000000288"
+        "eth:0xfFF0000000000000000000000000000000000288"
    }
```

```diff
+   Status: CREATED
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract DelayedWETH (0x4e27966e7D3727bE584d32081fc341321B047bF6)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract Boba Multisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MIPS (0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal2 (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e)
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

Generated with discovered.json: 0x706bc7bd2a843d7a2b363f2bfef46f061e5b2f5c

# Diff at Mon, 14 Jul 2025 08:02:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22823822
- current block number: 22823822

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22823822 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x3e8e3161d1c3b8fc997e4f2b924948658dc78fa7

# Diff at Fri, 04 Jul 2025 12:18:55 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22823822
- current block number: 22823822

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22823822 (main branch discovery), not current.

```diff
    contract Boba Multisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.1.from:
-        "ethereum:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.2.from:
-        "ethereum:0x4e27966e7D3727bE584d32081fc341321B047bF6"
+        "eth:0x4e27966e7D3727bE584d32081fc341321B047bF6"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      receivedPermissions.3.from:
-        "ethereum:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
+        "eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      receivedPermissions.4.from:
-        "ethereum:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      receivedPermissions.5.from:
-        "ethereum:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
+        "eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      receivedPermissions.6.from:
-        "ethereum:0x4e27966e7D3727bE584d32081fc341321B047bF6"
+        "eth:0x4e27966e7D3727bE584d32081fc341321B047bF6"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      receivedPermissions.7.from:
-        "ethereum:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
+        "eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      receivedPermissions.8.from:
-        "ethereum:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      receivedPermissions.9.from:
-        "ethereum:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      receivedPermissions.10.from:
-        "ethereum:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
+        "eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      receivedPermissions.11.via.0.address:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      receivedPermissions.11.from:
-        "ethereum:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7"
+        "eth:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7"
      receivedPermissions.12.via.0.address:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      receivedPermissions.12.from:
-        "ethereum:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
+        "eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      receivedPermissions.13.via.0.address:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      receivedPermissions.13.from:
-        "ethereum:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
+        "eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "eth:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
    }
```

```diff
    EOA  (0x67b2426fB1ba42c6168e53E1e40E116A4E963d60) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64"
+        "eth:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64"
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
+        "eth:0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
+        "eth:0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x4e27966e7D3727bE584d32081fc341321B047bF6"
+        "eth:0x4e27966e7D3727bE584d32081fc341321B047bF6"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
+        "eth:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "eth:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "eth:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
+        "eth:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7"
+        "eth:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7"
      directlyReceivedPermissions.9.from:
-        "ethereum:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
+        "eth:0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      directlyReceivedPermissions.10.from:
-        "ethereum:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
+        "eth:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
    }
```

```diff
    EOA  (0xA4eD58737Fc5C4861C33410c29ECb1E2AF29d960) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "eth:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
    }
```

```diff
    EOA  (0xf115011037999B39F0f89A40722AC8887a5f0515) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64"
+        "eth:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64"
    }
```

Generated with discovered.json: 0x3a3541632dc92702cb89ec6eebbf8553299bf2b1

# Diff at Tue, 01 Jul 2025 10:37:17 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6dae2e2c6da3c994ad2a4e3a50e7430960cb763e block: 22795756
- current block number: 22823822

## Description

Configure manual overrides for permissioned games.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22795756 (main branch discovery), not current.

```diff
    EOA  (0x67b2426fB1ba42c6168e53E1e40E116A4E963d60) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"challenge","from":"ethereum:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64","role":".challenger"}]
    }
```

```diff
    EOA  (0xf115011037999B39F0f89A40722AC8887a5f0515) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"propose","from":"ethereum:0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64","role":".proposer"}]
    }
```

Generated with discovered.json: 0x136327a080fd446067111c974ce4e06e723952ad

# Diff at Fri, 27 Jun 2025 12:24:39 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0486f9e4c91d499528f32792e73e81ff4cc57d2c block: 22267281
- current block number: 22795756

## Description

Upgrade to standard op stack contracts with permissioned dispute games.

## Watched changes

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xe8f575933bc08fd1b1839c74e98447d0a629845c07c4281981ee0ba86ce88298"
+        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
      values.$implementation:
-        "0xb52F8f5D1285e3bc13F9C53D27C6F7336a3B50A9"
+        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.$pastUpgrades.2:
+        ["2025-06-26T17:44:11.000Z","0x16c5c38924fec5dec9d29456865565cc83ea72f1551a7f5c4fdb5b82fe744d0a",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.3:
+        ["2025-06-26T17:44:11.000Z","0x16c5c38924fec5dec9d29456865565cc83ea72f1551a7f5c4fdb5b82fe744d0a",["0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]]
      values.$upgradeCount:
-        2
+        4
      values.batcherHash:
-        "0xe1B64045351B0B6e9821F19b39f81bc4711D2230"
+        "0xA4eD58737Fc5C4861C33410c29ECb1E2AF29d960"
      values.disputeGameFactory:
-        "0x0000000000000000000000000000000000000000"
+        "0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
      values.unsafeBlockSigner:
-        "0x4Ac69842680847e1135f514eE3d75172B685ECBf"
+        "0x3A0d08CE95984B5dB59E604671e92A73C7897EB7"
      values.version:
-        "2.3.0-beta.5"
+        "2.3.0"
      implementationNames.0xb52F8f5D1285e3bc13F9C53D27C6F7336a3B50A9:
-        "SystemConfig"
      implementationNames.0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
+        "SystemConfig"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$implementation:
-        "0xd080A33E651780cD6f52F16020E1FFA04F0f15B2"
+        "0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
      values.$pastUpgrades.1:
+        ["2025-06-26T17:44:11.000Z","0x16c5c38924fec5dec9d29456865565cc83ea72f1551a7f5c4fdb5b82fe744d0a",["0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.0xd080A33E651780cD6f52F16020E1FFA04F0f15B2:
-        "OptimismMintableERC20Factory"
      implementationNames.0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract Boba Multisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"ethereum:0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741","role":".challenger"}
      receivedPermissions.1:
-        {"permission":"challenge","from":"ethereum:0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741","role":".CHALLENGER"}
      receivedPermissions.2:
-        {"permission":"guard","from":"ethereum:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e","role":".guardian"}
      receivedPermissions.3:
-        {"permission":"guard","from":"ethereum:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e","role":".GUARDIAN"}
      receivedPermissions.2:
+        {"permission":"interact","from":"ethereum:0x4e27966e7D3727bE584d32081fc341321B047bF6","description":"can pull funds from the contract in case of emergency.","role":".owner"}
      receivedPermissions.6:
+        {"permission":"upgrade","from":"ethereum:0x4e27966e7D3727bE584d32081fc341321B047bF6","role":"admin","via":[{"address":"ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.13.from:
-        "ethereum:0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
+        "ethereum:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7"
      receivedPermissions.13:
+        {"permission":"upgrade","from":"ethereum:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852","role":"admin","via":[{"address":"ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
    }
```

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xf3c7ecc8a3ece866c00e54f90a65843e8fd20e40ebc52fac59682640c2e1ca4b"
+        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
      values.$implementation:
-        "0x3b48597212f2622511585914CC4D4152c9B1B077"
+        "0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
      values.$pastUpgrades.5:
+        ["2025-06-26T17:44:11.000Z","0x16c5c38924fec5dec9d29456865565cc83ea72f1551a7f5c4fdb5b82fe744d0a",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.6:
+        ["2025-06-26T17:44:11.000Z","0x16c5c38924fec5dec9d29456865565cc83ea72f1551a7f5c4fdb5b82fe744d0a",["0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]]
      values.$upgradeCount:
-        5
+        7
      implementationNames.0x3b48597212f2622511585914CC4D4152c9B1B077:
-        "L1CrossDomainMessenger"
      implementationNames.0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      directlyReceivedPermissions.3:
+        {"permission":"upgrade","from":"ethereum:0x4e27966e7D3727bE584d32081fc341321B047bF6","role":"admin"}
      directlyReceivedPermissions.7.from:
-        "ethereum:0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
+        "ethereum:0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7"
      directlyReceivedPermissions.10:
+        {"permission":"upgrade","from":"ethereum:0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852","role":"admin"}
    }
```

```diff
    contract OptimismPortal2 (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      name:
-        "OptimismPortal"
+        "OptimismPortal2"
      template:
-        "opstack/OptimismPortal"
+        "opstack/OptimismPortal2"
      sourceHashes.1:
-        "0xe35fb7bc0433439337b3eadda3d6fb7991918162f62a337a695e8c7f948cdd35"
+        "0x41be46bdb67af1b7af90e1bd70a1fcd31a3352282beb83b846a5189675c37ac1"
      description:
-        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
+        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame."
      values.$implementation:
-        "0xD8056243180C4b56a7d2ccd5df9c2696E1261826"
+        "0xe2F826324b2faf99E513D16D266c3F80aE87832B"
      values.$pastUpgrades.1:
+        ["2025-06-26T17:44:11.000Z","0x16c5c38924fec5dec9d29456865565cc83ea72f1551a7f5c4fdb5b82fe744d0a",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.2:
+        ["2025-06-26T17:44:11.000Z","0x16c5c38924fec5dec9d29456865565cc83ea72f1551a7f5c4fdb5b82fe744d0a",["0xe2F826324b2faf99E513D16D266c3F80aE87832B"]]
      values.$upgradeCount:
-        1
+        3
      values.GUARDIAN:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      values.L2_ORACLE:
-        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      values.l2Oracle:
-        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      values.SYSTEM_CONFIG:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      values.version:
-        "2.5.0"
+        "3.10.0"
      values.disputeGameFactory:
+        "0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852"
      values.disputeGameFinalityDelaySeconds:
+        302400
      values.proofMaturityDelaySeconds:
+        604800
      values.RespectedGameString:
+        "PermissionedDisputeGame"
      values.respectedGameType:
+        1
      values.respectedGameTypeUpdatedAt:
+        1750959851
      implementationNames.0xD8056243180C4b56a7d2ccd5df9c2696E1261826:
-        "OptimismPortal"
      implementationNames.0xe2F826324b2faf99E513D16D266c3F80aE87832B:
+        "OptimismPortal2"
      fieldMeta:
+        {"paused":{"severity":"HIGH","description":"Whether the contract is paused or not. Determined by the SuperchainConfig contract PAUSED_SLOT. Here it pauses withdrawals. If this is paused, also the L1CrossDomainMessenger and ERC-20, ERC-721 deposits are paused."}}
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"0":"FaultDisputeGame","1":"PermissionedDisputeGame"}}]
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$implementation:
-        "0x99948157F4702B3EE9De4290C3dCDF2622Db9318"
+        "0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      values.$pastUpgrades.1:
+        ["2025-06-26T17:44:11.000Z","0x16c5c38924fec5dec9d29456865565cc83ea72f1551a7f5c4fdb5b82fe744d0a",["0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.2:
+        ["2025-06-26T17:44:11.000Z","0x16c5c38924fec5dec9d29456865565cc83ea72f1551a7f5c4fdb5b82fe744d0a",["0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"]]
      values.$upgradeCount:
-        1
+        3
      implementationNames.0x99948157F4702B3EE9De4290C3dCDF2622Db9318:
-        "L1ERC721Bridge"
      implementationNames.0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d:
+        "L1ERC721Bridge"
    }
```

```diff
-   Status: DELETED
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x3ffed4eb8169f2ebc4abe07aaa71451c53653f6b89400b483cdd4be5dbc8513a"
+        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
      values.$implementation:
-        "0x5Eb02901135865aF8Da6752aF92fbAe62258520F"
+        "0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
      implementationNames.0x5Eb02901135865aF8Da6752aF92fbAe62258520F:
-        "L1StandardBridge"
      implementationNames.0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF:
+        "L1StandardBridge"
    }
```

```diff
+   Status: CREATED
    contract DelayedWETH (0x4e27966e7D3727bE584d32081fc341321B047bF6)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract MIPS (0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x97e8B3e46a251A657A56CEe8c24E4C0F1864be64)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0xd50395Fd129A40B77119b2994d285Ef1919D7Ac7)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0xF45a5f1e36fCeA3Cc830A98c6c3C5ceA7d6af852)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  448 +++
 .../AnchorStateRegistry}/Proxy.p.sol               |    0
 .../ethereum/.flat/DelayedWETH/DelayedWETH.sol     |  651 ++++
 .../DelayedWETH}/Proxy.p.sol                       |    0
 .../DisputeGameFactory/DisputeGameFactory.sol      | 1550 ++++++++
 .../ethereum/.flat/DisputeGameFactory/Proxy.p.sol  |  200 +
 .../L1CrossDomainMessenger.sol                     |   16 +-
 .../L1StandardBridge/L1StandardBridge.sol          |    8 +-
 .../L2OutputOracle/L2OutputOracle.sol => /dev/null |  679 ----
 .../projects/bobanetwork/ethereum/.flat/MIPS.sol   | 1717 +++++++++
 .../OptimismPortal2/OptimismPortal2.sol}           |  512 ++-
 .../ethereum/.flat/OptimismPortal2/Proxy.p.sol     |  200 +
 .../ethereum/.flat/PermissionedDisputeGame.sol     | 4036 ++++++++++++++++++++
 .../bobanetwork/ethereum/.flat/PreimageOracle.sol  | 1353 +++++++
 .../SystemConfig/SystemConfig.sol                  |    4 +-
 15 files changed, 10486 insertions(+), 888 deletions(-)
```

Generated with discovered.json: 0x9939944e3864be49a362c3898afaf7596fc50184

# Diff at Mon, 16 Jun 2025 08:41:45 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22267281
- current block number: 22267281

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22267281 (main branch discovery), not current.

```diff
    contract Boba Multisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.14:
+        {"permission":"upgrade","from":"ethereum:0x996ffD627901f10C80A7d4B72A12316D2e77c076","role":"admin","via":[{"address":"ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.13.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.13.role:
-        "admin"
+        ".guardian"
      receivedPermissions.13.via:
-        [{"address":"ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.12.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.12.from:
-        "ethereum:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "ethereum:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.12.role:
-        ".guardian"
+        "admin"
      receivedPermissions.12.via:
+        [{"address":"ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.11.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.11.from:
-        "ethereum:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "ethereum:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.11.role:
-        "admin"
+        ".GUARDIAN"
      receivedPermissions.11.via:
-        [{"address":"ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.10.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.10.from:
-        "ethereum:0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "ethereum:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      receivedPermissions.10.role:
-        ".GUARDIAN"
+        "admin"
      receivedPermissions.10.via:
+        [{"address":"ethereum:0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.9.from:
-        "ethereum:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
+        "ethereum:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
    }
```

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"ethereum:0x996ffD627901f10C80A7d4B72A12316D2e77c076","role":"admin"}
      directlyReceivedPermissions.7.from:
-        "ethereum:0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "ethereum:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "ethereum:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
+        "ethereum:0x6D4528d192dB72E282265D6092F4B872f9Dff69e"
    }
```

Generated with discovered.json: 0x01984f9c1456c2f32ceef7324b58a44002503c8c

# Diff at Fri, 30 May 2025 06:56:03 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22267281
- current block number: 22267281

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22267281 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xf3fd0527f1042edb6a8c197f08843593251fd088

# Diff at Fri, 23 May 2025 09:40:54 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22267281
- current block number: 22267281

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22267281 (main branch discovery), not current.

```diff
    contract Boba Multisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.13:
+        {"permission":"upgrade","from":"0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e","role":"admin","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.12:
+        {"permission":"guard","from":"0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e","role":".GUARDIAN"}
      receivedPermissions.11.from:
-        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
+        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      receivedPermissions.11.role:
+        "admin"
      receivedPermissions.10.permission:
-        "challenge"
+        "upgrade"
      receivedPermissions.10.from:
-        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
+        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.10.via:
+        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.9.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.9.from:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.9.via:
+        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.8.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.8.via:
-        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.8.role:
+        ".CHALLENGER"
      receivedPermissions.7.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.7.from:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.7.via:
+        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.6.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.6.from:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      receivedPermissions.6.via:
-        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.6.role:
+        ".challenger"
      receivedPermissions.5.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.5.from:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.5.via:
-        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.5.role:
+        ".guardian"
      receivedPermissions.4.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.4.from:
-        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
+        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.4.via:
-        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.4.role:
+        ".guardian"
      receivedPermissions.3.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.3.from:
-        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
+        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.3.description:
-        "set and change address mappings."
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.from:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      receivedPermissions.2.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.2.role:
+        ".$admin"
      receivedPermissions.1.from:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      receivedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
+        "set and change address mappings."
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.1.via:
+        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
+        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.0.via:
-        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      directlyReceivedPermissions.7.role:
+        "admin"
      directlyReceivedPermissions.6.role:
+        "admin"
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
-        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
+        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      directlyReceivedPermissions.2.description:
-        "set and change address mappings."
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.from:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      directlyReceivedPermissions.1.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.0.from:
-        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
+        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      directlyReceivedPermissions.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
+        "set and change address mappings."
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0xbfBAB4363034A930687B9320599a69DfBf1D21d0) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    EOA  (0xe1B64045351B0B6e9821F19b39f81bc4711D2230) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

Generated with discovered.json: 0xc43331309e5592f7e5f2b91b7b6f70d45c4b8fc6

# Diff at Tue, 29 Apr 2025 08:19:00 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22267281
- current block number: 22267281

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22267281 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0xe1B64045351B0B6e9821F19b39f81bc4711D2230","via":[]},{"permission":"upgrade","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}]
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[]},{"permission":"upgrade","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}]
    }
```

```diff
    contract AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","description":"set and change address mappings.","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}]
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[]},{"permission":"upgrade","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}]
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[]},{"permission":"propose","to":"0xbfBAB4363034A930687B9320599a69DfBf1D21d0","via":[]},{"permission":"upgrade","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}]
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}]
    }
```

Generated with discovered.json: 0x97c0de29d9b91cb36254cb1db33373db5a204784

# Diff at Mon, 14 Apr 2025 12:39:22 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@22d5bd9958c2ffcb130d83154e0650da7c63f262 block: 21428646
- current block number: 22267281

## Description

signer changes.

## Watched changes

```diff
    contract Boba Multisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      values.$members.3:
-        "0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
      values.$members.2:
-        "0x6976498e37E4941E167161fC3BC5191EEDc302ab"
+        "0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63"
      values.$members.1:
-        "0x796dF5BaB196b84FFf10F65ac0f914E4b10DEaCd"
+        "0x6976498e37E4941E167161fC3BC5191EEDc302ab"
      values.$threshold:
-        3
+        2
      values.multisigThreshold:
-        "3 of 4 (75%)"
+        "2 of 3 (67%)"
    }
```

Generated with discovered.json: 0x3447edefb63d95aaa0d0e1606dd0288fecd55e4b

# Diff at Thu, 27 Mar 2025 11:14:04 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21428646
- current block number: 21428646

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x5e3729fdb988aa954b886e3d14b52bfdc20b209f

# Diff at Wed, 19 Mar 2025 13:04:28 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21428646
- current block number: 21428646

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract Boba Multisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0xbfBAB4363034A930687B9320599a69DfBf1D21d0) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x26bed358958e506908e9d80f3d572f794776d5ee

# Diff at Tue, 18 Mar 2025 08:12:32 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 21428646
- current block number: 21428646

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract Boba Multisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      name:
-        "BobaMultisig"
+        "Boba Multisig"
    }
```

Generated with discovered.json: 0x6ee80cb5a16d6b102426e74391567885532d7c47

# Diff at Tue, 04 Mar 2025 11:25:30 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21428646
- current block number: 21428646

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0x22a6ece818d73e1c213199761008144d8e1943ad

# Diff at Tue, 04 Mar 2025 10:39:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21428646
- current block number: 21428646

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        19478405
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        19478401
    }
```

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      sinceBlock:
+        19243663
    }
```

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        13011949
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      sinceBlock:
+        19478397
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        19478400
    }
```

```diff
    contract AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        13011797
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        19478398
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        19478402
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        19478399
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        13012048
    }
```

Generated with discovered.json: 0x628a60be6e288a5390635dc122c1dfc96a7bed64

# Diff at Thu, 27 Feb 2025 11:45:28 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 21428646
- current block number: 21428646

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      name:
-        "Lib_AddressManager"
+        "AddressManager"
      displayName:
-        "AddressManager"
    }
```

Generated with discovered.json: 0xd2b3dc67e9bf1d40c72401fd56fb92b7c9e946d2

# Diff at Wed, 26 Feb 2025 10:32:33 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21428646
- current block number: 21428646

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

Generated with discovered.json: 0x1eabde18cdb796c6078f152f6df04e9cfcbbb71d

# Diff at Fri, 21 Feb 2025 14:05:48 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21428646
- current block number: 21428646

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      severity:
+        "HIGH"
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xf3f49c4bd3f7ba6168ef20ccf362f557acef627f

# Diff at Fri, 21 Feb 2025 08:59:18 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21428646
- current block number: 21428646

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      categories:
-        ["Gateways&Escrows"]
    }
```

Generated with discovered.json: 0x06ce8a6c51bd017dc7b0d6acc2418abfdbd83511

# Diff at Mon, 10 Feb 2025 19:03:45 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21428646
- current block number: 21428646

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0x975a63575b9c0c9b6f31564047be02448c7a1a94

# Diff at Tue, 04 Feb 2025 12:30:51 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21428646
- current block number: 21428646

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.4.permission:
-        "guard"
+        "interact"
      receivedPermissions.4.from:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      receivedPermissions.4.description:
+        "set and change address mappings."
      receivedPermissions.4.via:
+        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.from:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.3.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.2.permission:
-        "configure"
+        "guard"
      receivedPermissions.2.from:
-        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
+        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.2.description:
-        "set and change address mappings."
      receivedPermissions.2.via:
-        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.1.permission:
-        "configure"
+        "guard"
      receivedPermissions.1.from:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Lib_AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0xc989acf3ba243b8f624ed98c345ea77aa2af6ec5

# Diff at Mon, 20 Jan 2025 11:09:20 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21428646
- current block number: 21428646

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.1.target:
-        "0xe1B64045351B0B6e9821F19b39f81bc4711D2230"
      issuedPermissions.1.to:
+        "0xe1B64045351B0B6e9821F19b39f81bc4711D2230"
      issuedPermissions.0.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
    }
```

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.11.target:
-        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      receivedPermissions.11.from:
+        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      receivedPermissions.10.target:
-        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      receivedPermissions.10.from:
+        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      receivedPermissions.9.target:
-        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      receivedPermissions.9.from:
+        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      receivedPermissions.8.target:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.8.from:
+        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.7.target:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.7.from:
+        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.6.target:
-        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
      receivedPermissions.6.from:
+        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
      receivedPermissions.5.target:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.5.from:
+        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.4.target:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.4.from:
+        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.3.target:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.3.from:
+        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.2.target:
-        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      receivedPermissions.2.from:
+        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      receivedPermissions.1.target:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.1.from:
+        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.0.target:
-        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      receivedPermissions.0.from:
+        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      directlyReceivedPermissions.0.target:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      directlyReceivedPermissions.0.from:
+        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      directlyReceivedPermissions.7.target:
-        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      directlyReceivedPermissions.7.from:
+        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      directlyReceivedPermissions.6.target:
-        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      directlyReceivedPermissions.6.from:
+        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      directlyReceivedPermissions.5.target:
-        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      directlyReceivedPermissions.5.from:
+        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      directlyReceivedPermissions.4.target:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      directlyReceivedPermissions.4.from:
+        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      directlyReceivedPermissions.3.target:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      directlyReceivedPermissions.3.from:
+        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      directlyReceivedPermissions.2.target:
-        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
      directlyReceivedPermissions.2.from:
+        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
      directlyReceivedPermissions.1.target:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      directlyReceivedPermissions.1.from:
+        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      directlyReceivedPermissions.0.target:
-        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      directlyReceivedPermissions.0.from:
+        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
    }
```

```diff
    contract Lib_AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.1.target:
-        "0xbfBAB4363034A930687B9320599a69DfBf1D21d0"
      issuedPermissions.1.to:
+        "0xbfBAB4363034A930687B9320599a69DfBf1D21d0"
      issuedPermissions.0.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0xdd2edcc5527ce5186ae888579067d386f7b6aaac

# Diff at Wed, 08 Jan 2025 08:59:31 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 21428646
- current block number: 21428646

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21428646 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0x8d063efb8aca257b5f302697e4e4618982c8c3a5

# Diff at Wed, 18 Dec 2024 10:01:20 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a44ef6747febdd9930ef05420e60556c20899f13 block: 20919938
- current block number: 21428646

## Description

SystemConfig upgrade to version `2.3.0-beta.5`, which is a post-faultproofs version. But since the DisputeGameFactory address is not set and OptimismPortal is still on an old version, this has no consequence on the state validation logic.

## Watched changes

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xdf9a11b46747139bfe0135df8a65a2728a2dbd60a689e2398c45627915cdd752"
+        "0xe8f575933bc08fd1b1839c74e98447d0a629845c07c4281981ee0ba86ce88298"
      values.$implementation:
-        "0xfaE274B77BA59f001196689f93E9e73693866f4a"
+        "0xb52F8f5D1285e3bc13F9C53D27C6F7336a3B50A9"
      values.$pastUpgrades.1:
+        ["2024-12-16T17:58:59.000Z","0x2dd4983dfade963b3da262a0c56b5085ffc5ee2f3046292326568738250b5a42",["0xb52F8f5D1285e3bc13F9C53D27C6F7336a3B50A9"]]
      values.$upgradeCount:
-        1
+        2
      values.L2_OUTPUT_ORACLE_SLOT:
-        "0xe52a667f71ec761b9b381c7b76ca9b852adf7e8905da0e0ad49986a0a6871815"
      values.l2OutputOracle:
-        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      values.version:
-        "1.12.0"
+        "2.3.0-beta.5"
      values.basefeeScalar:
+        500000
      values.blobbasefeeScalar:
+        1014213
      values.DISPUTE_GAME_FACTORY_SLOT:
+        "0x52322a25d9f59ea17656545543306b7aef62bc0cc53a0e65ccfa0c75b97aa906"
      values.disputeGameFactory:
+        "0x0000000000000000000000000000000000000000"
      values.eip1559Denominator:
+        0
      values.eip1559Elasticity:
+        0
      values.gasPayingToken:
+        {"addr_":"0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","decimals_":18}
      values.gasPayingTokenName:
+        "Ether"
      values.gasPayingTokenSymbol:
+        "ETH"
      values.isCustomGasToken:
+        false
      values.maximumGasLimit:
+        200000000
    }
```

## Source code changes

```diff
.../SystemConfig/SystemConfig.sol                  | 1502 +++++++++++++++++++-
 1 file changed, 1462 insertions(+), 40 deletions(-)
```

Generated with discovered.json: 0x8724b65dcee24112f0c4a946b885a8647360af24

# Diff at Fri, 01 Nov 2024 12:23:12 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 20919938
- current block number: 20919938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20919938 (main branch discovery), not current.

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.11.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      directlyReceivedPermissions.7.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      description:
-        "This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0xc3645523041c27406656aa5f0465a9102c434d18

# Diff at Tue, 29 Oct 2024 13:05:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 20919938
- current block number: 20919938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20919938 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta:
+        {"FINALIZATION_PERIOD_SECONDS":{"description":"Challenge period (Number of seconds until a state root is finalized)."}}
    }
```

Generated with discovered.json: 0xce82bc83aef0218f632f53cc3b935f60278414f4

# Diff at Tue, 22 Oct 2024 13:49:48 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c4e420ffba204be049626040a9ea287e023948f8 block: 20919938
- current block number: 20919938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20919938 (main branch discovery), not current.

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      template:
-        "opstack/SuperchainConfig"
+        "opstack/SuperchainConfigFake"
      description:
-        "Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
    }
```

Generated with discovered.json: 0xe23e363de69df878ca5912adc0cccde5ed1ae98a

# Diff at Mon, 21 Oct 2024 12:43:16 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20919938
- current block number: 20919938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20919938 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      descriptions:
-        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      description:
+        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      descriptions:
-        ["A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."]
      description:
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      descriptions:
-        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      description:
+        "Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      descriptions:
-        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
      description:
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
    }
```

```diff
    contract Lib_AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      descriptions:
-        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      description:
+        "Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      descriptions:
-        ["Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."]
      description:
+        "Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      descriptions:
-        ["Used to bridge ERC-721 tokens from host chain to this chain."]
      description:
+        "Used to bridge ERC-721 tokens from host chain to this chain."
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      descriptions:
-        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
      description:
+        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      descriptions:
-        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
      description:
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
    }
```

Generated with discovered.json: 0xc59f1430d53994bcea353173264b6d8d200aaf96

# Diff at Mon, 21 Oct 2024 11:04:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20919938
- current block number: 20919938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20919938 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades.0.2:
+        ["0xfaE274B77BA59f001196689f93E9e73693866f4a"]
      values.$pastUpgrades.0.1:
-        ["0xfaE274B77BA59f001196689f93E9e73693866f4a"]
+        "0x41b524b2ed6de3f6ec58d8e6508f9f6055ca3cb28a80b98af3213eb285a9fdce"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades.0.2:
+        ["0xd080A33E651780cD6f52F16020E1FFA04F0f15B2"]
      values.$pastUpgrades.0.1:
-        ["0xd080A33E651780cD6f52F16020E1FFA04F0f15B2"]
+        "0x1361f48fea8fbc08ffbc0877f540635a35dffe6560829923443c70702232197d"
    }
```

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.4.2:
+        ["0x3b48597212f2622511585914CC4D4152c9B1B077"]
      values.$pastUpgrades.4.1:
-        ["0x3b48597212f2622511585914CC4D4152c9B1B077"]
+        "0x1361f48fea8fbc08ffbc0877f540635a35dffe6560829923443c70702232197d"
      values.$pastUpgrades.3.2:
+        ["0x0000000000000000000000000000000000000000"]
      values.$pastUpgrades.3.1:
-        ["0x0000000000000000000000000000000000000000"]
+        "0x41b524b2ed6de3f6ec58d8e6508f9f6055ca3cb28a80b98af3213eb285a9fdce"
      values.$pastUpgrades.2.2:
+        ["0x12Acf6E3ca96A60fBa0BBFd14D2Fe0EB6ae47820"]
      values.$pastUpgrades.2.1:
-        ["0x12Acf6E3ca96A60fBa0BBFd14D2Fe0EB6ae47820"]
+        "0xa7c1696ee1da04699ec29609eb9c645e327a590ad21ff4a8cf16a9671719bec9"
      values.$pastUpgrades.1.2:
+        ["0xae6b041f0550EDeF61a70F76f89c77B2b1Ef38Fd"]
      values.$pastUpgrades.1.1:
-        ["0xae6b041f0550EDeF61a70F76f89c77B2b1Ef38Fd"]
+        "0x9ba695c4025241f04617877232a4cf86d9ccc1783a693cfe661784c7f89c8050"
      values.$pastUpgrades.0.2:
+        ["0x25109139f8C4F9f7b4E4d5452A067feaE3a537F3"]
      values.$pastUpgrades.0.1:
-        ["0x25109139f8C4F9f7b4E4d5452A067feaE3a537F3"]
+        "0xabf5ff59333cfb575404834e68633fd81c77ff85d6d6f9983e29140ebdf805f4"
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades.0.2:
+        ["0xD8056243180C4b56a7d2ccd5df9c2696E1261826"]
      values.$pastUpgrades.0.1:
-        ["0xD8056243180C4b56a7d2ccd5df9c2696E1261826"]
+        "0x1361f48fea8fbc08ffbc0877f540635a35dffe6560829923443c70702232197d"
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$pastUpgrades.2.2:
+        ["0xe4e0f760409EB1661db76a4365c0803C3630270f"]
      values.$pastUpgrades.2.1:
-        ["0xe4e0f760409EB1661db76a4365c0803C3630270f"]
+        "0x4279b4a359b1d5abd672f9e7ee1923b9de372cce4077c2e673f3967b092e64cc"
      values.$pastUpgrades.1.2:
+        ["0x862E8e466ac49c1B076322AabCd4156326C47890"]
      values.$pastUpgrades.1.1:
-        ["0x862E8e466ac49c1B076322AabCd4156326C47890"]
+        "0x4279b4a359b1d5abd672f9e7ee1923b9de372cce4077c2e673f3967b092e64cc"
      values.$pastUpgrades.0.2:
+        ["0xe4e0f760409EB1661db76a4365c0803C3630270f"]
      values.$pastUpgrades.0.1:
-        ["0xe4e0f760409EB1661db76a4365c0803C3630270f"]
+        "0x1361f48fea8fbc08ffbc0877f540635a35dffe6560829923443c70702232197d"
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.0.2:
+        ["0x99948157F4702B3EE9De4290C3dCDF2622Db9318"]
      values.$pastUpgrades.0.1:
-        ["0x99948157F4702B3EE9De4290C3dCDF2622Db9318"]
+        "0x1361f48fea8fbc08ffbc0877f540635a35dffe6560829923443c70702232197d"
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades.2.2:
+        ["0x31f395dd26430a8CBFa530e31B46aaf7ad517017"]
      values.$pastUpgrades.2.1:
-        ["0x31f395dd26430a8CBFa530e31B46aaf7ad517017"]
+        "0xf3e10d3de1b8d45a84bba5858cdc402584b2bc6d51ec993dad5db5ffea92250b"
      values.$pastUpgrades.1.2:
+        ["0xfeE76239E3ac25A05c5CdDC106E4B39B2C088029"]
      values.$pastUpgrades.1.1:
-        ["0xfeE76239E3ac25A05c5CdDC106E4B39B2C088029"]
+        "0xf3e10d3de1b8d45a84bba5858cdc402584b2bc6d51ec993dad5db5ffea92250b"
      values.$pastUpgrades.0.2:
+        ["0x31f395dd26430a8CBFa530e31B46aaf7ad517017"]
      values.$pastUpgrades.0.1:
-        ["0x31f395dd26430a8CBFa530e31B46aaf7ad517017"]
+        "0x1361f48fea8fbc08ffbc0877f540635a35dffe6560829923443c70702232197d"
    }
```

Generated with discovered.json: 0xe98adb0789bde32d3ed8a7819047bc393063dc4f

# Diff at Wed, 16 Oct 2024 11:35:19 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 20919938
- current block number: 20919938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20919938 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.1.target:
-        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
+        "0xe1B64045351B0B6e9821F19b39f81bc4711D2230"
      issuedPermissions.1.via.0:
-        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      roles:
-        ["Challenger","Guardian"]
      receivedPermissions.11:
+        {"permission":"upgrade","target":"0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00","description":"upgrading bridge implementation allows to access all funds and change every system component.","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.10:
+        {"permission":"upgrade","target":"0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.9:
+        {"permission":"upgrade","target":"0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.8.target:
-        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
+        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.8.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
      receivedPermissions.7.target:
-        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
+        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.6.target:
-        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
+        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
      receivedPermissions.5.target:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.4.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.4.target:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.4.via:
-        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.3.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.3.target:
-        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
+        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.3.via:
-        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.2.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.2.target:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      receivedPermissions.2.description:
+        "set and change address mappings."
      receivedPermissions.1.target:
-        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
+        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.1.description:
-        "set and change address mappings."
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.1.via:
-        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.0.permission:
-        "configure"
+        "challenge"
      receivedPermissions.0.target:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      receivedPermissions.0.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.via.0:
-        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.via.0:
-        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}]}
      issuedPermissions.1:
+        {"permission":"propose","target":"0xbfBAB4363034A930687B9320599a69DfBf1D21d0","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.via.0:
-        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

Generated with discovered.json: 0xb298ccb30658a03330fa529c2264e7fd25bf4c7b

# Diff at Mon, 14 Oct 2024 10:49:59 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20919938
- current block number: 20919938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20919938 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0xdf9a11b46747139bfe0135df8a65a2728a2dbd60a689e2398c45627915cdd752"]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"]
    }
```

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes:
+        ["0x6e4b297b822bdda2bb8bbf4dde360ee51379af5a0de55c0d726a2d7b68791bf7","0xf3c7ecc8a3ece866c00e54f90a65843e8fd20e40ebc52fac59682640c2e1ca4b"]
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      template:
-        "opstack/ProxyAdmin"
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x96d2f0fa1bd83ebd61ba6a2351c64c7fda7aa580b11ea67bb6bf4338e5c28512"]
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0xe35fb7bc0433439337b3eadda3d6fb7991918162f62a337a695e8c7f948cdd35"]
    }
```

```diff
    contract Lib_AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sourceHashes:
+        ["0xe5211497d15a7ea75577cf992ab6093dd0f6083f45c955f0136737810e44c205"]
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"]
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"]
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"]
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      sourceHashes:
+        ["0x18e98a64fbfe011a7514d7a547900c02a3e0f9a49ab3413d517fd7e0e3c539dd","0x3ffed4eb8169f2ebc4abe07aaa71451c53653f6b89400b483cdd4be5dbc8513a"]
    }
```

Generated with discovered.json: 0x6f645ed4b338834b648c21b4f0979a3a0fcc5042

# Diff at Wed, 09 Oct 2024 13:09:07 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@37683e2b3d0587372f886eef49e921277810c8bf block: 20919938
- current block number: 20919938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20919938 (main branch discovery), not current.

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.1.description:
+        "set and change address mappings."
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract Lib_AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.via.0.description:
+        "set and change address mappings."
      displayName:
+        "AddressManager"
      descriptions:
+        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
    }
```

Generated with discovered.json: 0x23e388bff7edd9b963516c7c4e0874b575b809df

# Diff at Tue, 08 Oct 2024 16:23:20 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@bca55174129419533cd4173605c170ea99ac6f98 block: 19960612
- current block number: 20919938

## Description

Move to discovery driven data.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      descriptions.0:
-        "It contains configuration parameters such as the Sequencer address, the L2 gas limit and the unsafe block signer address."
+        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
      fieldMeta.unsafeBlockSigner:
-        {"severity":"LOW","description":"Blocks are gossiped around the L2 p2p network before they are made available on L1. To prevent denial of service on the p2p layer, these unsafe blocks must be signed with a particular key to be accepted as 'canonical' unsafe blocks. The address corresponding to this key is the unsafeBlockSigner."}
    }
```

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      template:
+        "opstack/L1CrossDomainMessenger"
      descriptions:
+        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
    }
```

Generated with discovered.json: 0x2b228aabc53db39c3f30b455b5446a59439ba6e8

# Diff at Tue, 01 Oct 2024 10:50:16 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 19960612
- current block number: 19960612

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: It contains configuration parameters such as the Sequencer address, the L2 gas limit and the unsafe block signer address.
      values.$pastUpgrades:
+        [["2024-04-16T21:38:23.000Z",["0xfaE274B77BA59f001196689f93E9e73693866f4a"]]]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades:
+        [["2024-04-16T21:38:47.000Z",["0xd080A33E651780cD6f52F16020E1FFA04F0f15B2"]]]
    }
```

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: None
      values.$pastUpgrades:
+        [["2021-08-12T18:24:06.000Z",["0x25109139f8C4F9f7b4E4d5452A067feaE3a537F3"]],["2021-10-05T19:35:22.000Z",["0xae6b041f0550EDeF61a70F76f89c77B2b1Ef38Fd"]],["2021-10-28T02:15:33.000Z",["0x12Acf6E3ca96A60fBa0BBFd14D2Fe0EB6ae47820"]],["2024-04-16T21:38:23.000Z",["0x0000000000000000000000000000000000000000"]],["2024-04-16T21:38:47.000Z",["0x3b48597212f2622511585914CC4D4152c9B1B077"]]]
      values.$upgradeCount:
+        5
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades:
+        [["2024-04-16T21:38:47.000Z",["0xD8056243180C4b56a7d2ccd5df9c2696E1261826"]]]
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$pastUpgrades:
+        [["2024-04-16T21:38:47.000Z",["0xe4e0f760409EB1661db76a4365c0803C3630270f"]],["2024-04-19T18:05:35.000Z",["0x862E8e466ac49c1B076322AabCd4156326C47890"]],["2024-04-19T18:05:35.000Z",["0xe4e0f760409EB1661db76a4365c0803C3630270f"]]]
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades:
+        [["2024-04-16T21:38:47.000Z",["0x99948157F4702B3EE9De4290C3dCDF2622Db9318"]]]
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades:
+        [["2024-04-16T21:38:47.000Z",["0x31f395dd26430a8CBFa530e31B46aaf7ad517017"]],["2024-04-19T18:04:11.000Z",["0xfeE76239E3ac25A05c5CdDC106E4B39B2C088029"]],["2024-04-19T18:04:11.000Z",["0x31f395dd26430a8CBFa530e31B46aaf7ad517017"]]]
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      values.$pastUpgrades:
+        []
    }
```

Generated with discovered.json: 0x576cc08d7de3d6d721fe264e3ba75a990b74a26b

# Diff at Fri, 13 Sep 2024 08:18:08 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@db4bedcf90d9785b74ad29fd9c12386741eb1cd5 block: 19960612
- current block number: 19960612

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: It contains configuration parameters such as the Sequencer address, the L2 gas limit and the unsafe block signer address.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.via.0:
-        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      roles.1:
+        "Guardian"
      roles.0:
-        "Guardian"
+        "Challenger"
      receivedPermissions.8:
+        {"permission":"upgrade","target":"0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00","description":"upgrading bridge implementation allows to access all funds and change every system component.","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.7.target:
-        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
+        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      receivedPermissions.7.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
      receivedPermissions.6.target:
-        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
+        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      receivedPermissions.5.target:
-        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
+        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      receivedPermissions.4.target:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      receivedPermissions.3.target:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
      receivedPermissions.2.target:
-        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
+        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.1.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.1.target:
-        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
+        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      receivedPermissions.0.target:
-        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
+        "0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"
      receivedPermissions.0.via:
-        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      receivedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

Generated with discovered.json: 0xc060048ef91e8642990dd4d32e274dd821640612

# Diff at Thu, 12 Sep 2024 15:23:01 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@e6761599b8d9e0b597372bb0e9ca885e08af7101 block: 19960612
- current block number: 19960612

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      receivedPermissions.7.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      directlyReceivedPermissions.7.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
      template:
+        "opstack/L1StandardBridge"
      descriptions:
+        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
    }
```

Generated with discovered.json: 0xdd09bcc44cb14bff547f4232604978480e013848

# Diff at Sun, 08 Sep 2024 17:17:59 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fd881462cca0d7ef4519f907f3c6cfd5fe1cde8f block: 19960612
- current block number: 19960612

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: It contains configuration parameters such as the Sequencer address, the L2 gas limit and the unsafe block signer address.
      issuedPermissions.0.target:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0:
+        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0:
+        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      descriptions:
-        ["It can act on behalf of 0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc, inheriting its permissions."]
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0x996ffD627901f10C80A7d4B72A12316D2e77c076","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","target":"0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.2:
+        {"permission":"upgrade","target":"0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB","via":[{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]}
      receivedPermissions.0.target:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"
      receivedPermissions.0.via:
+        [{"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"}]
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"configure","target":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[]}]
      receivedPermissions:
-        [{"permission":"configure","target":"0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"},{"permission":"upgrade","target":"0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"},{"permission":"upgrade","target":"0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"},{"permission":"upgrade","target":"0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"},{"permission":"upgrade","target":"0x996ffD627901f10C80A7d4B72A12316D2e77c076"},{"permission":"upgrade","target":"0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"},{"permission":"upgrade","target":"0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"},{"permission":"upgrade","target":"0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"}]
      directlyReceivedPermissions:
+        [{"permission":"configure","target":"0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"},{"permission":"upgrade","target":"0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB"},{"permission":"upgrade","target":"0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"},{"permission":"upgrade","target":"0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"},{"permission":"upgrade","target":"0x996ffD627901f10C80A7d4B72A12316D2e77c076"},{"permission":"upgrade","target":"0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"},{"permission":"upgrade","target":"0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"},{"permission":"upgrade","target":"0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"}]
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.0.target:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0:
+        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

```diff
    contract Lib_AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0:
+        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.0.target:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0:
+        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0:
+        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.0.target:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0:
+        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
+        "0x56121a8612474C3eB65D69a3b871f284705b9bC4"
      issuedPermissions.0.via.0:
+        {"address":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","delay":0}
    }
```

Generated with discovered.json: 0x311a66cbfd1910df9fcd347d0275bc17b6a7079a

# Diff at Fri, 30 Aug 2024 07:51:38 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 19960612
- current block number: 19960612

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: It can act on behalf of 0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc, inheriting its permissions.
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      receivedPermissions.7.via:
-        []
      receivedPermissions.6.via:
-        []
      receivedPermissions.5.via:
-        []
      receivedPermissions.4.via:
-        []
      receivedPermissions.3.via:
-        []
      receivedPermissions.2.via:
-        []
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x4530a0e30700e16fe226d3b2fad8b425a4879d88

# Diff at Fri, 23 Aug 2024 09:51:34 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 19960612
- current block number: 19960612

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: It contains configuration parameters such as the Sequencer address, the L2 gas limit and the unsafe block signer address.
      values.$upgradeCount:
+        1
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$upgradeCount:
+        1
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$upgradeCount:
+        1
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$upgradeCount:
+        3
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$upgradeCount:
+        3
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

Generated with discovered.json: 0xe2964eff0c0812869ddc32e07e32fec80abddbb0

# Diff at Wed, 21 Aug 2024 10:02:19 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 19960612
- current block number: 19960612

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: It contains configuration parameters such as the Sequencer address, the L2 gas limit and the unsafe block signer address.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","via":[]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","via":[]}]
    }
```

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: It can act on behalf of 0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc, inheriting its permissions.
      assignedPermissions:
-        {"configure":["0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"]}
      receivedPermissions:
+        [{"permission":"configure","target":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB","0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3","0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e","0x996ffD627901f10C80A7d4B72A12316D2e77c076","0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e","0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741","0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"],"configure":["0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"]}
      issuedPermissions:
+        [{"permission":"configure","target":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","via":[]}]
      receivedPermissions:
+        [{"permission":"configure","target":"0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089","via":[]},{"permission":"upgrade","target":"0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB","via":[]},{"permission":"upgrade","target":"0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3","via":[]},{"permission":"upgrade","target":"0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e","via":[]},{"permission":"upgrade","target":"0x996ffD627901f10C80A7d4B72A12316D2e77c076","via":[]},{"permission":"upgrade","target":"0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e","via":[]},{"permission":"upgrade","target":"0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741","via":[]},{"permission":"upgrade","target":"0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00","via":[]}]
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","via":[]}]
    }
```

```diff
    contract Lib_AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"configure","target":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","via":[]}]
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","via":[]}]
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","via":[]}]
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc","via":[]}]
    }
```

Generated with discovered.json: 0x196dd91e942989fa42b7aa76923c5317f2b0baf4

# Diff at Fri, 09 Aug 2024 11:58:51 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 19960612
- current block number: 19960612

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      assignedPermissions.upgrade.6:
-        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
+        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
      assignedPermissions.upgrade.5:
-        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
+        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
      assignedPermissions.upgrade.4:
-        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
+        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
      assignedPermissions.upgrade.3:
-        "0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741"
+        "0x996ffD627901f10C80A7d4B72A12316D2e77c076"
      assignedPermissions.upgrade.2:
-        "0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e"
+        "0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e"
      assignedPermissions.upgrade.1:
-        "0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"
+        "0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3"
    }
```

Generated with discovered.json: 0xbc12c6b73f5949672169367cee636ce778c01d57

# Diff at Fri, 09 Aug 2024 10:08:57 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 19960612
- current block number: 19960612

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: It can act on behalf of 0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc, inheriting its permissions.
      assignedPermissions.owner:
-        ["0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"]
      assignedPermissions.configure:
+        ["0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"]
      values.$multisigThreshold:
-        "3 of 4 (75%)"
      values.getOwners:
-        ["0x796dF5BaB196b84FFf10F65ac0f914E4b10DEaCd","0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63","0x6976498e37E4941E167161fC3BC5191EEDc302ab","0x33A0B6C2Bd60A592C5e91dCCd5E5f403693F0AC1"]
      values.getThreshold:
-        3
      values.$members:
+        ["0x796dF5BaB196b84FFf10F65ac0f914E4b10DEaCd","0xCCDEbe62f7378D5A931970A847cdf1EcFfc71C63","0x6976498e37E4941E167161fC3BC5191EEDc302ab","0x33A0B6C2Bd60A592C5e91dCCd5E5f403693F0AC1"]
      values.$threshold:
+        3
      values.multisigThreshold:
+        "3 of 4 (75%)"
    }
```

```diff
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB","0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3","0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e","0x996ffD627901f10C80A7d4B72A12316D2e77c076","0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e","0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741","0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00"]
      assignedPermissions.owner:
-        ["0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"]
      assignedPermissions.upgrade:
+        ["0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB","0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00","0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e","0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741","0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e","0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3","0x996ffD627901f10C80A7d4B72A12316D2e77c076"]
      assignedPermissions.configure:
+        ["0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089"]
    }
```

Generated with discovered.json: 0x347b2cb562fec1015c98209013acc16de0a3fa71

# Diff at Tue, 30 Jul 2024 11:11:14 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b2b6471ff62871f4956541f42ec025c356c08f7e block: 19960612
- current block number: 19960612

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: It contains configuration parameters such as the Sequencer address, the L2 gas limit and the unsafe block signer address.
      fieldMeta:
+        {"unsafeBlockSigner":{"severity":"LOW","description":"Blocks are gossiped around the L2 p2p network before they are made available on L1. To prevent denial of service on the p2p layer, these unsafe blocks must be signed with a particular key to be accepted as 'canonical' unsafe blocks. The address corresponding to this key is the unsafeBlockSigner."},"gasLimit":{"severity":"LOW","description":"Gas limit for blocks on L2."}}
    }
```

Generated with discovered.json: 0xe567d8e1edc1a9346a7ebff53c952dd545933f9c

# Diff at Thu, 18 Jul 2024 10:30:11 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@d89fe52cb65d643cef712d1d7910564a7acf2dce block: 19960612
- current block number: 19960612

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19960612 (main branch discovery), not current.

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: It contains configuration parameters such as the Sequencer address, the L2 gas limit and the unsafe block signer address.
      template:
+        "opstack/SystemConfig"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3) {
    +++ description: None
      template:
+        "opstack/OptimismMintableERC20Factory"
      descriptions:
+        ["A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."]
    }
```

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      descriptions:
+        ["It can act on behalf of 0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc, inheriting its permissions."]
      roles:
+        ["Guardian"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e) {
    +++ description: None
      categories:
+        ["Core"]
    }
```

```diff
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e) {
    +++ description: None
      template:
+        "opstack/OptimismPortal"
      descriptions:
+        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
    }
```

```diff
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076) {
    +++ description: None
      template:
+        "opstack/SuperchainConfig"
      descriptions:
+        ["Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."]
      categories:
+        ["Upgrades&Governance"]
    }
```

```diff
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e) {
    +++ description: None
      template:
+        "opstack/L1ERC721Bridge"
      descriptions:
+        ["Used to bridge ERC-721 tokens from host chain to this chain."]
    }
```

```diff
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741) {
    +++ description: None
      template:
+        "opstack/L2OutputOracle"
      descriptions:
+        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
    }
```

```diff
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00) {
    +++ description: None
      categories:
+        ["Gateways&Escrows"]
    }
```

Generated with discovered.json: 0x106cf92638bb37dc1ec436c00ac53327ed375580

# Diff at Mon, 27 May 2024 10:29:03 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@011cd3764a8f949073c8175767ddea56db743d79 block: 19730704
- current block number: 19960612

## Description

Boba multisig withdraws ~18 ETH from their custom 'Lightbridge' contract and transfers it to an EOA in a second transaction. The Lightbridge is just an escrow controlled by BobaMultisig which currently allows ETH and BOBA to be bridged to Boba network as EBV. The new EOA seems to relay assets when users withdraw via the Lightbridge.

## Watched changes

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: None
      values.nonce:
-        6
+        8
    }
```

Generated with discovered.json: 0x893ec7c805d61e5411a2ecf38febe0ae42fef7d3

# Diff at Thu, 25 Apr 2024 06:50:54 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.githum.com>)
- comparing to: main@9664a341efb1b7714c496f7505edd4cd97d0b7b0 block: 19704353
- current block number: 19730704

## Description

The _unsafeBlockSigner_ is changed by the BobaMultisig.

## Watched changes

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: It contains configuration parameters such as the Sequencer address, the L2 gas limit and the unsafe block signer address.
+++ description: Blocks are gossiped around the L2 p2p network before they are made available on L1. To prevent denial of service on the p2p layer, these unsafe blocks must be signed with a particular key to be accepted as 'canonical' unsafe blocks. The address corresponding to this key is the unsafeBlockSigner.
+++ severity: LOW
      values.unsafeBlockSigner:
-        "0x077D266f9A3907837e716894517a12D1FD16Ac0a"
+        "0x4Ac69842680847e1135f514eE3d75172B685ECBf"
    }
```

```diff
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4) {
    +++ description: The Boba Network Upgrade Multisig (owner of the ProxyAdmin)
      values.nonce:
-        5
+        6
    }
```

Generated with discovered.json: 0x7f162218174b3f92e9abc658d954d551e7cb002c

# Diff at Sun, 21 Apr 2024 14:24:12 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.githum.com>)
- comparing to: main@262f9e3e98ac8a85b09235e0b440b48e826f1f9f block: 19531460
- current block number: 19704353

## Description

Boba upgrades to the Bedrock architecture (they call the upgrade 'Anchorage') on OP stack. The contracts have very similar logic with other op stack L2s and highest similarity-score with karak.
Smart contract versions are the latest (some newer than optimism). Boba is allegedly using a multi-client setup (erigon and geth, to be researched).
The Governance is currently fully relying on one single 3/4 Multisig, who is the ProxyAdmin.

## Watched changes

```diff
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB) {
    +++ description: None
      upgradeability.type:
-        "immutable"
+        "EIP1967 proxy"
      upgradeability.implementation:
+        "0xfaE274B77BA59f001196689f93E9e73693866f4a"
      upgradeability.admin:
+        "0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc"
      errors:
-        {"batcherHash":"Execution reverted","opStackDA":"Dependency error: Execution reverted","sequencerInbox":"Dependency error: Execution reverted"}
      derivedName:
-        "Proxy"
+        "SystemConfig"
      implementations:
+        ["0xfaE274B77BA59f001196689f93E9e73693866f4a"]
      values:
+        {"BATCH_INBOX_SLOT":"0x71ac12829d66ee73d8d95bff50b3589745ce57edae70a3fb111a2342464dc597","batcherHash":"0xe1B64045351B0B6e9821F19b39f81bc4711D2230","batchInbox":"0xfFF0000000000000000000000000000000000288","gasLimit":30000000,"L1_CROSS_DOMAIN_MESSENGER_SLOT":"0x383f291819e6d54073bc9a648251d97421076bdd101933c0c022219ce9580636","L1_ERC_721_BRIDGE_SLOT":"0x46adcbebc6be8ce551740c29c47c8798210f23f7f4086c41752944352568d5a7","L1_STANDARD_BRIDGE_SLOT":"0x9904ba90dde5696cda05c9e0dab5cbaa0fea005ace4d11218a02ac668dad6376","l1CrossDomainMessenger":"0x6D4528d192dB72E282265D6092F4B872f9Dff69e","l1ERC721Bridge":"0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e","l1StandardBridge":"0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00","L2_OUTPUT_ORACLE_SLOT":"0xe52a667f71ec761b9b381c7b76ca9b852adf7e8905da0e0ad49986a0a6871815","l2OutputOracle":"0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741","minimumGasLimit":21000000,"opStackDA":{"isSomeTxsLengthEqualToCelestiaDAExample":false,"isSequencerSendingBlobTx":true},"OPTIMISM_MINTABLE_ERC20_FACTORY_SLOT":"0xa04c5bb938ca6fc46d95553abf0a76345ce3e722a30bf4f74928b8e7d852320c","OPTIMISM_PORTAL_SLOT":"0x4b6c74f9e688cb39801f2112c14a8c57232a3fc5202e1444126d4bce86eb19ac","optimismMintableERC20Factory":"0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3","optimismPortal":"0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e","overhead":2100,"owner":"0x56121a8612474C3eB65D69a3b871f284705b9bC4","resourceConfig":[20000000,10,8,1000000000,1000000,"340282366920938463463374607431768211455"],"scalar":1000000,"sequencerInbox":"0xfFF0000000000000000000000000000000000288","START_BLOCK_SLOT":"0xa11ee3ab75b40e88a0105e935d17cd36c8faee0138320d776c411291bdbbb19f","startBlock":19670770,"UNSAFE_BLOCK_SIGNER_SLOT":"0x65a7ed542fb37fe237fdfbdd70b31598523fe5b32879e307bae27a0bd9581c08","unsafeBlockSigner":"0x077D266f9A3907837e716894517a12D1FD16Ac0a","version":"1.12.0","VERSION":0}
    }
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x4d898F66327Fa050131A17ed17a39EBeCC81f0c3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BobaMultisig (0x56121a8612474C3eB65D69a3b871f284705b9bC4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x6D4528d192dB72E282265D6092F4B872f9Dff69e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x6e598cec2701FfAA3c06175dc3Af0317a749a0Dc)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x7B02D13904D8e6E0f0Efaf756aB14Cb0FF21eE7e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Lib_AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x996ffD627901f10C80A7d4B72A12316D2e77c076)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xA6Ad22bb0E73DEF40a24E510cFbc93807d8bf87e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xbB7aD3f9CCbC94085b7F7B1D5258e59F5F068741)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00)
    +++ description: None
```

## Source code changes

```diff
.../implementation/contracts/GnosisSafe.sol        | 422 ++++++++++++++++++
 .../implementation/contracts/base/Executor.sol     |  27 ++
 .../contracts/base/FallbackManager.sol             |  53 +++
 .../implementation/contracts/base/GuardManager.sol |  50 +++
 .../contracts/base/ModuleManager.sol               | 133 ++++++
 .../implementation/contracts/base/OwnerManager.sol | 149 +++++++
 .../implementation/contracts/common/Enum.sol       |   8 +
 .../contracts/common/EtherPaymentFallback.sol      |  13 +
 .../contracts/common/SecuredTokenTransfer.sol      |  35 ++
 .../contracts/common/SelfAuthorized.sol            |  16 +
 .../contracts/common/SignatureDecoder.sol          |  36 ++
 .../implementation/contracts/common/Singleton.sol  |  11 +
 .../contracts/common/StorageAccessible.sol         |  47 ++
 .../contracts/external/GnosisSafeMath.sol          |  54 +++
 .../contracts/interfaces/ISignatureValidator.sol   |  20 +
 .../.code/BobaMultisig/implementation/meta.txt     |   2 +
 .../.code/BobaMultisig/proxy/GnosisSafeProxy.sol   | 155 +++++++
 .../ethereum/.code/BobaMultisig/proxy/meta.txt     |   2 +
 .../contracts/proxy/utils/Initializable.sol        |   0
 .../contracts/utils/Address.sol                    |   0
 .../contracts/utils/math/Math.sol                  |   0
 .../contracts/utils/math/SignedMath.sol            |   0
 .../contracts/access/OwnableUpgradeable.sol        |  95 ++++
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/AddressUpgradeable.sol         | 195 ++++++++
 .../contracts/utils/ContextUpgradeable.sol         |  37 ++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |   0
 .../L1CrossDomainMessenger/implementation/meta.txt |   2 +
 .../src/L1/L1CrossDomainMessenger.sol              |  80 ++++
 .../implementation/src/L1/L2OutputOracle.sol       | 316 +++++++++++++
 .../implementation/src/L1/OptimismPortal.sol       | 432 ++++++++++++++++++
 .../implementation/src/L1/ResourceMetering.sol     | 161 +++++++
 .../implementation/src/L1/SuperchainConfig.sol     |  94 ++++
 .../implementation/src/L1/SystemConfig.sol         | 366 +++++++++++++++
 .../implementation/src/libraries/Arithmetic.sol    |  28 ++
 .../implementation}/src/libraries/Burn.sol         |   0
 .../implementation/src/libraries/Bytes.sol         | 144 ++++++
 .../implementation/src/libraries/Constants.sol     |  50 +++
 .../implementation/src/libraries/Encoding.sol      | 176 ++++++++
 .../implementation/src/libraries/Hashing.sol       | 124 ++++++
 .../implementation/src/libraries/Predeploys.sol    | 113 +++++
 .../implementation/src/libraries/SafeCall.sol      | 142 ++++++
 .../implementation/src/libraries/Storage.sol       |  88 ++++
 .../implementation/src/libraries/Types.sol         |  70 +++
 .../implementation/src/libraries/rlp/RLPReader.sol | 261 +++++++++++
 .../implementation/src/libraries/rlp/RLPWriter.sol | 163 +++++++
 .../src/libraries/trie/MerkleTrie.sol              | 220 +++++++++
 .../src/libraries/trie/SecureMerkleTrie.sol        |  49 +++
 .../src/universal/CrossDomainMessenger.sol         | 405 +++++++++++++++++
 .../implementation/src/universal/ISemver.sol       |  13 +
 .../src/vendor/AddressAliasHelper.sol              |  43 ++
 .../@openzeppelin/contracts/access/Ownable.sol     |  68 +++
 .../@openzeppelin/contracts/utils/Context.sol      |  24 +
 .../libraries/resolver/Lib_AddressManager.sol      |  95 ++++
 .../resolver/Lib_ResolvedDelegateProxy.sol         |  74 ++++
 .../.code/L1CrossDomainMessenger/proxy/meta.txt    |   2 +
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/token/ERC20/ERC20.sol                | 383 ++++++++++++++++
 .../contracts/token/ERC20/IERC20.sol               |  82 ++++
 .../token/ERC20/extensions/IERC20Metadata.sol      |  28 ++
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |  60 +++
 .../contracts/token/ERC20/utils/SafeERC20.sol      | 116 +++++
 .../contracts/token/ERC721/IERC721.sol             | 143 ++++++
 .../token/ERC721/extensions/IERC721Enumerable.sol  |  29 ++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/Context.sol                    |  24 +
 .../utils/introspection/ERC165Checker.sol          | 123 ++++++
 .../contracts/utils/introspection/IERC165.sol      |  25 ++
 .../contracts/utils/math/Math.sol                  | 226 ++++++++++
 .../contracts/utils/math/SignedMath.sol            |  43 ++
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/AddressUpgradeable.sol         | 195 ++++++++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    | 366 +++++++++++++++
 .../.code/L1ERC721Bridge/implementation/meta.txt   |   2 +
 .../implementation/src/L1/L1ERC721Bridge.sol       | 121 +++++
 .../implementation/src/L1/ResourceMetering.sol     | 162 +++++++
 .../implementation/src/L1/SuperchainConfig.sol     |  94 ++++
 .../implementation/src/L2/L2ERC721Bridge.sol       | 126 ++++++
 .../implementation/src/libraries/Arithmetic.sol    |  28 ++
 .../implementation/src/libraries/Burn.sol          |  32 ++
 .../implementation/src/libraries/Constants.sol     |  46 ++
 .../implementation/src/libraries/Encoding.sol      | 176 ++++++++
 .../implementation/src/libraries/Hashing.sol       | 124 ++++++
 .../implementation/src/libraries/Predeploys.sol    | 113 +++++
 .../implementation/src/libraries/SafeCall.sol      | 142 ++++++
 .../implementation/src/libraries/Storage.sol       |  88 ++++
 .../implementation/src/libraries/Types.sol         |  70 +++
 .../implementation/src/libraries/rlp/RLPWriter.sol | 163 +++++++
 .../src/universal/CrossDomainMessenger.sol         | 406 +++++++++++++++++
 .../implementation/src/universal/ERC721Bridge.sol  | 195 ++++++++
 .../src/universal/IOptimismMintableERC20.sol       |  31 ++
 .../src/universal/IOptimismMintableERC721.sol      |  48 ++
 .../implementation/src/universal/ISemver.sol       |  13 +
 .../src/universal/OptimismMintableERC20.sol        | 140 ++++++
 .../src/universal/StandardBridge.sol               | 489 +++++++++++++++++++++
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/math/Math.sol                  | 226 ++++++++++
 .../contracts/utils/math/SignedMath.sol            |  43 ++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    | 366 +++++++++++++++
 .../ethereum/.code/L1ERC721Bridge/proxy/meta.txt   |   2 +
 .../proxy}/src/L1/ResourceMetering.sol             |   0
 .../proxy}/src/libraries/Arithmetic.sol            |   0
 .../L1ERC721Bridge/proxy/src/libraries/Burn.sol    |  32 ++
 .../proxy}/src/libraries/Constants.sol             |   0
 .../L1ERC721Bridge/proxy}/src/universal/Proxy.sol  |   0
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/token/ERC20/ERC20.sol                | 383 ++++++++++++++++
 .../contracts/token/ERC20/IERC20.sol               |  82 ++++
 .../token/ERC20/extensions/IERC20Metadata.sol      |  28 ++
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |  60 +++
 .../contracts/token/ERC20/utils/SafeERC20.sol      | 116 +++++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/Context.sol                    |  24 +
 .../utils/introspection/ERC165Checker.sol          | 123 ++++++
 .../contracts/utils/introspection/IERC165.sol      |  25 ++
 .../contracts/utils/math/Math.sol                  | 226 ++++++++++
 .../contracts/utils/math/SignedMath.sol            |  43 ++
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/AddressUpgradeable.sol         | 195 ++++++++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    | 366 +++++++++++++++
 .../.code/L1StandardBridge/implementation/meta.txt |   2 +
 .../implementation/src/L1/L1StandardBridge.sol     | 328 ++++++++++++++
 .../implementation/src/L1/ResourceMetering.sol     | 161 +++++++
 .../implementation/src/L1/SuperchainConfig.sol     |  94 ++++
 .../implementation/src/libraries/Arithmetic.sol    |  28 ++
 .../implementation/src/libraries/Burn.sol          |  32 ++
 .../implementation/src/libraries/Constants.sol     |  50 +++
 .../implementation/src/libraries/Encoding.sol      | 176 ++++++++
 .../implementation/src/libraries/Hashing.sol       | 124 ++++++
 .../implementation/src/libraries/Predeploys.sol    | 113 +++++
 .../implementation/src/libraries/SafeCall.sol      | 142 ++++++
 .../implementation/src/libraries/Storage.sol       |  88 ++++
 .../implementation/src/libraries/Types.sol         |  70 +++
 .../implementation/src/libraries/rlp/RLPWriter.sol | 163 +++++++
 .../src/universal/CrossDomainMessenger.sol         | 405 +++++++++++++++++
 .../src/universal/IOptimismMintableERC20.sol       |  31 ++
 .../implementation/src/universal/ISemver.sol       |  13 +
 .../src/universal/OptimismMintableERC20.sol        | 140 ++++++
 .../src/universal/StandardBridge.sol               | 488 ++++++++++++++++++++
 .../contracts/chugsplash/L1ChugSplashProxy.sol     | 357 +++++++++++++++
 .../interfaces/iL1ChugSplashDeployer.sol           |  14 +
 .../ethereum/.code/L1StandardBridge/proxy/meta.txt |   2 +
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/math/Math.sol                  | 226 ++++++++++
 .../contracts/utils/math/SignedMath.sol            |  43 ++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    | 366 +++++++++++++++
 .../.code/L2OutputOracle/implementation/meta.txt   |   2 +
 .../implementation/src/L1/L2OutputOracle.sol       | 317 +++++++++++++
 .../implementation/src/L1/ResourceMetering.sol     | 162 +++++++
 .../implementation/src/libraries/Arithmetic.sol    |  28 ++
 .../implementation/src/libraries/Burn.sol          |  32 ++
 .../implementation/src/libraries/Constants.sol     |  46 ++
 .../implementation/src/libraries/Types.sol         |  70 +++
 .../implementation/src/universal/ISemver.sol       |  13 +
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/math/Math.sol                  | 226 ++++++++++
 .../contracts/utils/math/SignedMath.sol            |  43 ++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    | 366 +++++++++++++++
 .../ethereum/.code/L2OutputOracle/proxy/meta.txt   |   2 +
 .../proxy/src/L1/ResourceMetering.sol              | 160 +++++++
 .../proxy/src/libraries/Arithmetic.sol             |  28 ++
 .../L2OutputOracle/proxy/src/libraries/Burn.sol    |  32 ++
 .../proxy/src/libraries/Constants.sol              |  46 ++
 .../L2OutputOracle/proxy/src/universal/Proxy.sol   | 168 +++++++
 .../@openzeppelin/contracts/access/Ownable.sol     |  68 +++
 .../@openzeppelin/contracts/utils/Context.sol      |  24 +
 .../libraries/resolver/Lib_AddressManager.sol      |  95 ++++
 .../ethereum/.code/Lib_AddressManager/meta.txt     |   2 +
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/token/ERC20/ERC20.sol                | 383 ++++++++++++++++
 .../contracts/token/ERC20/IERC20.sol               |  82 ++++
 .../token/ERC20/extensions/IERC20Metadata.sol      |  28 ++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/Context.sol                    |  24 +
 .../contracts/utils/introspection/IERC165.sol      |  25 ++
 .../implementation/meta.txt                        |   2 +
 .../src/universal/IOptimismMintableERC20.sol       |  31 ++
 .../implementation/src/universal/ISemver.sol       |  13 +
 .../src/universal/OptimismMintableERC20.sol        | 140 ++++++
 .../src/universal/OptimismMintableERC20Factory.sol | 132 ++++++
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/math/Math.sol                  | 226 ++++++++++
 .../contracts/utils/math/SignedMath.sol            |  43 ++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    | 366 +++++++++++++++
 .../OptimismMintableERC20Factory/proxy/meta.txt    |   2 +
 .../proxy/src/L1/ResourceMetering.sol              | 160 +++++++
 .../proxy/src/libraries/Arithmetic.sol             |  28 ++
 .../proxy/src/libraries/Burn.sol                   |  32 ++
 .../proxy/src/libraries/Constants.sol              |  46 ++
 .../proxy/src/universal/Proxy.sol                  | 168 +++++++
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/math/Math.sol                  | 226 ++++++++++
 .../contracts/utils/math/SignedMath.sol            |  43 ++
 .../contracts/access/OwnableUpgradeable.sol        |  95 ++++
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/AddressUpgradeable.sol         | 195 ++++++++
 .../contracts/utils/ContextUpgradeable.sol         |  37 ++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    | 366 +++++++++++++++
 .../.code/OptimismPortal/implementation/meta.txt   |   2 +
 .../implementation/src/L1/L2OutputOracle.sol       | 317 +++++++++++++
 .../implementation/src/L1/OptimismPortal.sol       | 433 ++++++++++++++++++
 .../implementation/src/L1/ResourceMetering.sol     | 162 +++++++
 .../implementation/src/L1/SuperchainConfig.sol     |  94 ++++
 .../implementation/src/L1/SystemConfig.sol         | 367 ++++++++++++++++
 .../implementation/src/libraries/Arithmetic.sol    |  28 ++
 .../implementation/src/libraries/Burn.sol          |  32 ++
 .../implementation/src/libraries/Bytes.sol         | 144 ++++++
 .../implementation/src/libraries/Constants.sol     |  46 ++
 .../implementation/src/libraries/Encoding.sol      | 176 ++++++++
 .../implementation/src/libraries/Hashing.sol       | 124 ++++++
 .../implementation/src/libraries/SafeCall.sol      | 142 ++++++
 .../implementation/src/libraries/Storage.sol       |  88 ++++
 .../implementation/src/libraries/Types.sol         |  70 +++
 .../implementation/src/libraries/rlp/RLPReader.sol | 262 +++++++++++
 .../implementation/src/libraries/rlp/RLPWriter.sol | 163 +++++++
 .../src/libraries/trie/MerkleTrie.sol              | 220 +++++++++
 .../src/libraries/trie/SecureMerkleTrie.sol        |  49 +++
 .../implementation/src/universal/ISemver.sol       |  13 +
 .../src/vendor/AddressAliasHelper.sol              |  43 ++
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/math/Math.sol                  | 226 ++++++++++
 .../contracts/utils/math/SignedMath.sol            |  43 ++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    | 366 +++++++++++++++
 .../ethereum/.code/OptimismPortal/proxy/meta.txt   |   2 +
 .../proxy/src/L1/ResourceMetering.sol              | 160 +++++++
 .../proxy/src/libraries/Arithmetic.sol             |  28 ++
 .../OptimismPortal/proxy/src/libraries/Burn.sol    |  32 ++
 .../proxy/src/libraries/Constants.sol              |  46 ++
 .../OptimismPortal/proxy/src/universal/Proxy.sol   | 168 +++++++
 .../ProxyAdmin/contracts/legacy/AddressManager.sol |  64 +++
 .../contracts/legacy/L1ChugSplashProxy.sol         | 289 ++++++++++++
 .../.code/ProxyAdmin/contracts/universal/Proxy.sol | 217 +++++++++
 .../ProxyAdmin/contracts/universal/ProxyAdmin.sol  | 254 +++++++++++
 .../bobanetwork/ethereum/.code/ProxyAdmin/meta.txt |   2 +
 .../@openzeppelin/contracts/access/Ownable.sol     |  83 ++++
 .../@openzeppelin/contracts/utils/Context.sol      |  24 +
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../.code/SuperchainConfig/implementation/meta.txt |   2 +
 .../implementation/src/L1/SuperchainConfig.sol     |  94 ++++
 .../implementation/src/libraries/Storage.sol       |  88 ++++
 .../implementation/src/universal/ISemver.sol       |  13 +
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/math/Math.sol                  | 226 ++++++++++
 .../contracts/utils/math/SignedMath.sol            |  43 ++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    | 366 +++++++++++++++
 .../ethereum/.code/SuperchainConfig/proxy/meta.txt |   2 +
 .../proxy/src/L1/ResourceMetering.sol              | 160 +++++++
 .../proxy/src/libraries/Arithmetic.sol             |  28 ++
 .../SuperchainConfig/proxy/src/libraries/Burn.sol  |  32 ++
 .../proxy/src/libraries/Constants.sol              |  46 ++
 .../SuperchainConfig/proxy/src/universal/Proxy.sol | 168 +++++++
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/math/Math.sol                  | 226 ++++++++++
 .../contracts/utils/math/SignedMath.sol            |  43 ++
 .../contracts/access/OwnableUpgradeable.sol        |  95 ++++
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/AddressUpgradeable.sol         | 195 ++++++++
 .../contracts/utils/ContextUpgradeable.sol         |  37 ++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    | 366 +++++++++++++++
 .../.code/SystemConfig/implementation/meta.txt     |   2 +
 .../implementation/src/L1/ResourceMetering.sol     | 162 +++++++
 .../implementation/src/L1/SystemConfig.sol         | 367 ++++++++++++++++
 .../implementation/src/libraries/Arithmetic.sol    |  28 ++
 .../implementation/src/libraries/Burn.sol          |  32 ++
 .../implementation/src/libraries/Constants.sol     |  46 ++
 .../implementation/src/libraries/Storage.sol       |  88 ++++
 .../implementation/src/universal/ISemver.sol       |  13 +
 .../contracts/proxy/utils/Initializable.sol        | 138 ++++++
 .../contracts/utils/Address.sol                    | 222 ++++++++++
 .../contracts/utils/math/Math.sol                  | 226 ++++++++++
 .../contracts/utils/math/SignedMath.sol            |  43 ++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    | 366 +++++++++++++++
 .../SystemConfig/proxy}/meta.txt                   |   0
 .../SystemConfig/proxy/src/L1/ResourceMetering.sol | 160 +++++++
 .../proxy/src/libraries/Arithmetic.sol             |  28 ++
 .../SystemConfig/proxy/src/libraries/Burn.sol      |  32 ++
 .../SystemConfig/proxy/src/libraries/Constants.sol |  46 ++
 .../SystemConfig/proxy/src/universal/Proxy.sol     | 168 +++++++
 287 files changed, 35220 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19531460 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract L1CrossDomainMessenger_2 (0x12Acf6E3ca96A60fBa0BBFd14D2Fe0EB6ae47820)
    +++ description: None
```

```diff
-   Status: DELETED
    contract SCCStorageContainerBatches (0x13992B9f327faCA11568BE18a8ad3E9747e87d93)
    +++ description: None
```

```diff
-   Status: DELETED
    contract CTCStorageContainerBatches (0x17148284d2da2f38c96346f1776C1BF7D7691231)
    +++ description: None
```

```diff
-   Status: DELETED
    contract Proxy__L1LiquidityPoolArguments (0x1A26ef6575B7BBB864d984D9255C069F6c361a14)
    +++ description: None
```

```diff
-   Status: DELETED
    contract L1MultiMessageRelayerFast (0x2d6134Ac3e480fBDD263B7163d333dCA285f9622)
    +++ description: None
```

```diff
-   Status: DELETED
    contract CTCQueue (0x5f003030884B3a105809a0Eb0C0C28Ac40ECCD8d)
    +++ description: None
```

```diff
-   Status: DELETED
    contract L1MultiMessageRelayer (0x5fD2CF99586B9D92f56CbaD0A3Ea4DF256A0070B)
    +++ description: None
```

```diff
-   Status: DELETED
    contract BondManager (0x60660e6CDEb423cf847dD11De4C473130D65b627)
    +++ description: None
```

```diff
-   Status: DELETED
    contract L1CrossDomainMessenger_1 (0x6D4528d192dB72E282265D6092F4B872f9Dff69e)
    +++ description: None
```

```diff
-   Status: DELETED
    contract AddressManager (0x8376ac6C3f73a25Dd994E0b0669ca7ee0C02F089)
    +++ description: None
```

```diff
-   Status: DELETED
    contract L1NFTBridge (0xbF313aD6e476FF4ab6c01B76DfC74A47f2c9a582)
    +++ description: None
```

```diff
-   Status: DELETED
    contract Lib_ResolvedDelegateProxy (0xC891F466e53f40603250837282eAE4e22aD5b088)
    +++ description: None
```

```diff
-   Status: DELETED
    contract L1LiquidityPool (0xd24484926f1d130778B9ebd7ec594548b2D53CB1)
    +++ description: None
```

```diff
-   Status: DELETED
    contract L1StandardBridge (0xdc1664458d2f0B6090bEa60A8793A4E66c2F1c00)
    +++ description: None
```

```diff
-   Status: DELETED
    contract StateCommitmentChain (0xdE7355C971A5B733fe2133753Abd7e5441d441Ec)
    +++ description: None
```

```diff
-   Status: DELETED
    contract CanonicalTransactionChain (0xfBd2541e316948B259264c02f370eD088E04c3Db)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x158Fd5715F16Ac1F2Dc959A299B383aAaf9B59EB)
    +++ description: None
```

Generated with discovered.json: 0x4115d59c156d818c65d985580ac465151edf6d9d

# Diff at Tue, 26 Sep 2023 13:56:38 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@cfd4e281f2af40c7c69302b16c1308c0c5651be0

## Watched changes

```diff
    contract StateCommitmentChain (0xdE7355C971A5B733fe2133753Abd7e5441d441Ec) {
      values.deletedStateBatches:
+        []
    }
```

