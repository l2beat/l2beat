Generated with discovered.json: 0x1a69b50855d6e7df533e94cacf63ea12a8a8623a

# Diff at Tue, 15 Dec 2026 10:11:07 GMT:

- id: bf4844ed
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@13b3066ef68464d943e28cc15b443659458fecd3 block: 1793192557
- current timestamp: 1797290891

## Description

Upgrade 21 (op-contracts/v9.0.0) through OPContractsManagerV2 9.0.3. Pause and guardian checks go through a new ETHLockbox instead of the SystemConfig; the guardian is still Whitechain Multisig 3, through Whitechain's own SuperchainConfig fork. Whitechain pays gas in a custom token, so no ETH can be bridged through OptimismPortal2 and the lockbox holds none. Messenger withdrawals can no longer get stuck when relaying them on L1 runs out of gas: the L1CrossDomainMessenger keeps back 135,000 gas (was 40,000) to record a failed message, and OptimismPortal2 reverts the finalization if it still cannot. Anyone can delete a withdrawal proof whose dispute game lost or was blacklisted. The super permissioned game, its proposer and its zero init bond are unchanged. Whitechain's own SuperchainConfig fork also moves to 2.5.0, which only adds an `isLocalOrGlobalPaused` view.
Version changes and implementation diffs:
- SystemConfig 4.0.0 -> 4.3.0: https://disco.l2beat.com/diff/eth:0x670b850A235A6fA98cD7a195eB139D0277E471fA/eth:0xADe27248542c0F3E89b49e4eB76155e267F14377
- OptimismPortal2 5.8.0 -> 6.1.0: https://disco.l2beat.com/diff/eth:0x1005217ad392DC64CEf501FA1777A27D42166748/eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645
- AnchorStateRegistry 3.9.0 -> 4.0.0: https://disco.l2beat.com/diff/eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281/eth:0x2b27299C577d4720100e2735b652444DcEa652D0
- DelayedWETH 1.5.1 -> 2.0.0: https://disco.l2beat.com/diff/eth:0xE440CC08A71694C8229323803F59024E3144630e/eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15
- L1CrossDomainMessenger 2.11.1 -> 2.13.0: https://disco.l2beat.com/diff/eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0/eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448
- SuperchainConfig 2.4.3 -> 2.5.0: https://disco.l2beat.com/diff/eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504/eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7

## Watched changes

```diff
    contract OptimismPortal2 (eth:0x0665f74e013b7FCcfDa6dAF8951bAf3C982a3864) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the SuperPermissionedDisputeGame.
      sourceHashes.1:
-        "0x5a3a97f72d46aaebbcbdba3783f7c5a8acfcd5ae928afe402abdb21acc0be49f"
+        "0x9ee4540859351bc4af37b89f7fa89dc8e2155d3c50d5014479d4e2f1fb12e110"
      values.$bytecodeAddresses.1:
+        "eth:0x4200000000000000000000000000000000000007"
      values.$implementation:
-        "eth:0x1005217ad392DC64CEf501FA1777A27D42166748"
+        "eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645"
      values.$pastUpgrades.4:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645"]]
      values.$pastUpgrades.6:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645"]]
      values.$upgradeCount:
-        4
+        8
+++ severity: HIGH
      values.ethLockbox:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x85f1ce8C641Bdd333bffFe0aC095a3229A9f73f7"
      values.version:
-        "5.8.0"
+        "6.1.0"
      implementationNames.eth:0x1005217ad392DC64CEf501FA1777A27D42166748:
-        "OptimismPortal2"
      implementationNames.eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645:
+        "OptimismPortal2"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x149a093e8Fe94610586e068739E929723Ac0Cd1A) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades.4:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$pastUpgrades.6:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$upgradeCount:
-        4
+        8
    }
```

```diff
    contract SystemConfig (eth:0x1D761826ad3098D10f6dDfbd143957Aaf2b6e50C) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x532730df835e1a130919ca2afe170505acde568abb77ed1f9a018e5019415ab6"
+        "0x97fbf6193d46623d373018a57d173d3ba7f7b72f4bc41481d30660dbce223e17"
      values.$implementation:
-        "eth:0x670b850A235A6fA98cD7a195eB139D0277E471fA"
+        "eth:0xADe27248542c0F3E89b49e4eB76155e267F14377"
      values.$pastUpgrades.4:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0xADe27248542c0F3E89b49e4eB76155e267F14377"]]
      values.$pastUpgrades.6:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0xADe27248542c0F3E89b49e4eB76155e267F14377"]]
      values.$upgradeCount:
-        4
+        8
+++ description: Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP).
+++ severity: HIGH
      values.enabledFeatures.1:
+        "0x4554485f4c4f434b424f58000000000000000000000000000000000000000000"
      values.getAddresses.opcm:
-        "eth:0xC19CBD026d1Bf9724fEF6A2DbF5e82eEae1b1277"
+        "eth:0x2d91e6F2bcF6CD1df90E1FAF9714E18705EA331f"
      values.lastUsedOPCM:
-        "eth:0xC19CBD026d1Bf9724fEF6A2DbF5e82eEae1b1277"
+        "eth:0x2d91e6F2bcF6CD1df90E1FAF9714E18705EA331f"
      values.lastUsedOPCMVersion:
-        "8.0.1"
+        "9.0.3"
      values.version:
-        "4.0.0"
+        "4.3.0"
      implementationNames.eth:0x670b850A235A6fA98cD7a195eB139D0277E471fA:
-        "SystemConfig"
      implementationNames.eth:0xADe27248542c0F3E89b49e4eB76155e267F14377:
+        "SystemConfig"
    }
```

```diff
    contract DisputeGameFactory (eth:0x1De4f415Dc5bF6e458Cf32d13452c24A35Ec90e3) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      values.$pastUpgrades.4:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$pastUpgrades.6:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$upgradeCount:
-        4
+        8
    }
```

```diff
    contract SuperchainConfig (eth:0x35aB61eE5D1C2319d1822A7bE1b6B3FaE98AD886) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      sourceHashes.1:
-        "0xb74ed3aa109bd981b095c02d6e3bda2b2467d40e9d1060b4c89b01de32ebad3a"
+        "0x16be77d04285e6ef110e395e6664cfa03f06bc550200439779c0b90c43ac3de9"
      values.$implementation:
-        "eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504"
+        "eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"
      values.$pastUpgrades.1:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.2:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"]]
      values.$pastUpgrades.3:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.4:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"]]
      values.$upgradeCount:
-        1
+        5
      values.version:
-        "2.4.3"
+        "2.5.0"
      implementationNames.eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504:
-        "SuperchainConfig"
      implementationNames.eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7:
+        "SuperchainConfig"
    }
```

```diff
    contract Whitechain Multisig 1 (eth:0x568440132075d4E1c3E42111EF561636f4956eAd) [GnosisSafe] {
    +++ description: None
      receivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0x85f1ce8C641Bdd333bffFe0aC095a3229A9f73f7","role":"admin","via":[{"address":"eth:0x9419a57179dEF1FBdb8e7859756e85ad0ae396c7"}]}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x589cD6dEd71Cf4867351E86507A1Ce81Bde0Bc9C) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x694050f95b40e6d92ee91ca0f60acb9c4a74d1b0325c33fd4bd7445fde90e806"
+        "0xcbacb373c2208a2fe5c4a368b85facbfda196159950f1e854f67a6aa9ae89cc2"
      values.$implementation:
-        "eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"
+        "eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448"
      values.$pastUpgrades.4:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448"]]
      values.$pastUpgrades.6:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448"]]
      values.$upgradeCount:
-        4
+        8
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
    contract L1ERC721Bridge (eth:0x7b854CBa91d3B788bc311e2326E203C0f46dB3Fe) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.4:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$pastUpgrades.6:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$upgradeCount:
-        4
+        8
    }
```

```diff
    contract AnchorStateRegistry (eth:0x860801a7766859B82b0B572f75a56d4D3903B23a) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      sourceHashes.1:
-        "0x10f64124093daab87c84d97148854054f9622bf86e09e98d496f123be3368122"
+        "0x7197656ab0e2deaeee836e2a501e55ae1822f623a5467bd7dde5c8aeeecff5bc"
      values.$implementation:
-        "eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"
+        "eth:0x2b27299C577d4720100e2735b652444DcEa652D0"
      values.$pastUpgrades.4:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2b27299C577d4720100e2735b652444DcEa652D0"]]
      values.$pastUpgrades.6:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2b27299C577d4720100e2735b652444DcEa652D0"]]
      values.$upgradeCount:
-        4
+        8
      values.systemConfig:
-        "eth:0x1D761826ad3098D10f6dDfbd143957Aaf2b6e50C"
      values.version:
-        "3.9.0"
+        "4.0.0"
      values.ethLockbox:
+        "eth:0x85f1ce8C641Bdd333bffFe0aC095a3229A9f73f7"
      implementationNames.eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281:
-        "AnchorStateRegistry"
      implementationNames.eth:0x2b27299C577d4720100e2735b652444DcEa652D0:
+        "AnchorStateRegistry"
    }
```

```diff
    contract ProxyAdmin (eth:0x9419a57179dEF1FBdb8e7859756e85ad0ae396c7) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"eth:0x85f1ce8C641Bdd333bffFe0aC095a3229A9f73f7","role":"admin"}
    }
```

```diff
    contract DelayedWETH (eth:0x99BbebAea69666405A8e19dF5d185fecC6BF46Fe) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x4261e89f13bbc8c62ec81929edcaffd5d0ce457496741bd4cacc527722a3f5e2"
+        "0x02609c2374653d3ec97ddd154d41a72c2eb2335ffc0405b036171512f6d7b187"
      values.$implementation:
-        "eth:0xE440CC08A71694C8229323803F59024E3144630e"
+        "eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15"
      values.$pastUpgrades.4:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15"]]
      values.$pastUpgrades.6:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-03T15:02:35.000Z","0x2dcd548a2cbe789ee00886577f5ad91894915f013829b9b833a28d587af1501b",["eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15"]]
      values.$upgradeCount:
-        4
+        8
      values.systemConfig:
-        "eth:0x1D761826ad3098D10f6dDfbd143957Aaf2b6e50C"
      values.version:
-        "1.5.1"
+        "2.0.0"
      values.ethLockbox:
+        "eth:0x85f1ce8C641Bdd333bffFe0aC095a3229A9f73f7"
      implementationNames.eth:0xE440CC08A71694C8229323803F59024E3144630e:
-        "DelayedWETH"
      implementationNames.eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15:
+        "DelayedWETH"
    }
```

```diff
+   Status: CREATED
    contract ETHLockbox (eth:0x85f1ce8C641Bdd333bffFe0aC095a3229A9f73f7) [opstack/ETHLockbox]
    +++ description: A simple escrow contract storing ETH for the canonical bridge.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  628 +++++--
 .../DelayedWETH/DelayedWETH.sol                    |  782 ++++++++-
 .../whitechain/.flat/ETHLockbox/ETHLockbox.sol     | 1839 ++++++++++++++++++++
 .../whitechain/.flat/ETHLockbox/Proxy.p.sol        | 1389 +++++++++++++++
 .../L1CrossDomainMessenger.sol                     | 1165 +++++++++----
 .../OptimismPortal2/OptimismPortal2.sol            | 1084 ++++++++++--
 .../SuperchainConfig/SuperchainConfig.sol          |   19 +-
 .../SystemConfig/SystemConfig.sol                  |  306 ++--
 8 files changed, 6389 insertions(+), 823 deletions(-)
```

Generated with discovered.json: 0x21fd46dd5d45f53d8ac45ca6b18561027f10332c

# Diff at Mon, 14 Dec 2026 17:53:25 GMT:

- id: 31b2d5e3
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1793192557
- current timestamp: 1793192557

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793192557 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x0390F00fD57E771Afa19630B4ad8CE68ddA73506) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismPortal2 (eth:0x0665f74e013b7FCcfDa6dAF8951bAf3C982a3864) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the SuperPermissionedDisputeGame.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x149a093e8Fe94610586e068739E929723Ac0Cd1A) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0x1D761826ad3098D10f6dDfbd143957Aaf2b6e50C) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DisputeGameFactory (eth:0x1De4f415Dc5bF6e458Cf32d13452c24A35Ec90e3) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SuperchainConfig (eth:0x35aB61eE5D1C2319d1822A7bE1b6B3FaE98AD886) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Whitechain Multisig 1 (eth:0x568440132075d4E1c3E42111EF561636f4956eAd) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x589cD6dEd71Cf4867351E86507A1Ce81Bde0Bc9C) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract Whitechain Multisig 3 (eth:0x5918870d5391e0610d7624837cABEd9d4AbEeeE0) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SuperPermissionedDisputeGame (eth:0x5C3eb47cB0174aea522a2a9Ae79487139A53D691) [opstack/SuperPermissionedDisputeGame] {
    +++ description: Logic of the permissioned dispute game introduced in Upgrade 20. Only the proposer configured in the DisputeGameFactory can create games of this type, and each one commits to a super root anchored to an L2 timestamp. Unlike the permissioned game it replaces, it runs no VM and exposes no challenger, bond, clock or absolute prestate: validity is governed by the AnchorStateRegistry and the Guardian.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AddressManager (eth:0x7b806b8A81Ba1D4d2Df62180147e40F32f1eeb49) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1ERC721Bridge (eth:0x7b854CBa91d3B788bc311e2326E203C0f46dB3Fe) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract L1StandardBridge (eth:0x7e954f20F24b7988EA966C4E7880fe6D21dCc2D9) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract AnchorStateRegistry (eth:0x860801a7766859B82b0B572f75a56d4D3903B23a) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Whitechain Multisig 2 (eth:0x8da4Ce0f49E472fb6F892c779b3E63C7a55B23aF) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ProxyAdmin (eth:0x9419a57179dEF1FBdb8e7859756e85ad0ae396c7) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DelayedWETH (eth:0x99BbebAea69666405A8e19dF5d185fecC6BF46Fe) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x7d5694a94022a8f0bb4f87975593cc10478496a0

# Diff at Mon, 07 Dec 2026 10:12:17 GMT:

- id: 5a7ddb5a
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1793192557
- current timestamp: 1793192557

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793192557 (main branch discovery), not current.

```diff
    contract Whitechain Multisig 1 (eth:0x568440132075d4E1c3E42111EF561636f4956eAd) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Whitechain Multisig 3 (eth:0x5918870d5391e0610d7624837cABEd9d4AbEeeE0) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Whitechain Multisig 2 (eth:0x8da4Ce0f49E472fb6F892c779b3E63C7a55B23aF) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x72bc39e654d382396eede84fe1d6ec71a1be3cba

# Diff at Thu, 29 Oct 2026 17:33:43 GMT:

- id: 488ff7a1
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- current timestamp: 1793192557

## Description

Initial discovery of Whitechain, an OP Stack L2 on op-contracts v8.0.0 (Upgrade 20) with the custom gas token feature enabled and the super permissioned game (type 5) respected.

## Initial discovery

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x0390F00fD57E771Afa19630B4ad8CE68ddA73506) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal2 (eth:0x0665f74e013b7FCcfDa6dAF8951bAf3C982a3864) [opstack/OptimismPortal2]
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the SuperPermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (eth:0x149a093e8Fe94610586e068739E929723Ac0Cd1A) [opstack/OptimismMintableERC20Factory]
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract SystemConfig (eth:0x1D761826ad3098D10f6dDfbd143957Aaf2b6e50C) [opstack/SystemConfig]
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (eth:0x1De4f415Dc5bF6e458Cf32d13452c24A35Ec90e3) [opstack/DisputeGameFactory_v2]
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (eth:0x35aB61eE5D1C2319d1822A7bE1b6B3FaE98AD886) [opstack/SuperchainConfigFake_expiry]
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
```

```diff
+   Status: CREATED
    contract Whitechain Multisig 1 (eth:0x568440132075d4E1c3E42111EF561636f4956eAd) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (eth:0x589cD6dEd71Cf4867351E86507A1Ce81Bde0Bc9C) [opstack/L1CrossDomainMessenger]
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract Whitechain Multisig 3 (eth:0x5918870d5391e0610d7624837cABEd9d4AbEeeE0) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperPermissionedDisputeGame (eth:0x5C3eb47cB0174aea522a2a9Ae79487139A53D691) [opstack/SuperPermissionedDisputeGame]
    +++ description: Logic of the permissioned dispute game introduced in Upgrade 20. Only the proposer configured in the DisputeGameFactory can create games of this type, and each one commits to a super root anchored to an L2 timestamp. Unlike the permissioned game it replaces, it runs no VM and exposes no challenger, bond, clock or absolute prestate: validity is governed by the AnchorStateRegistry and the Guardian.
```

```diff
+   Status: CREATED
    contract AddressManager (eth:0x7b806b8A81Ba1D4d2Df62180147e40F32f1eeb49) [opstack/AddressManager]
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (eth:0x7b854CBa91d3B788bc311e2326E203C0f46dB3Fe) [opstack/L1ERC721Bridge]
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (eth:0x7e954f20F24b7988EA966C4E7880fe6D21dCc2D9) [opstack/L1StandardBridge]
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0x860801a7766859B82b0B572f75a56d4D3903B23a) [opstack/AnchorStateRegistry_post20]
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
```

```diff
+   Status: CREATED
    contract Whitechain Multisig 2 (eth:0x8da4Ce0f49E472fb6F892c779b3E63C7a55B23aF) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x9419a57179dEF1FBdb8e7859756e85ad0ae396c7) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x99BbebAea69666405A8e19dF5d185fecC6BF46Fe) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```
