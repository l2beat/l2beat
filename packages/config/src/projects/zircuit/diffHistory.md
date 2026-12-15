Generated with discovered.json: 0x4154ca88120923e3f818786704448c778741609d

# Diff at Tue, 15 Dec 2026 09:36:02 GMT:

- id: d72f7ac5
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@0ae9ff3075f104990f0a909efecf3b411863d765 block: 1795716090
- current timestamp: 1796906280

## Description

Upgrade 21 (op-contracts/v9.0.0) through OPContractsManagerV2 9.0.3. ETH moves from OptimismPortal2 into a new ETHLockbox, and pause and guardian checks go through the ETHLockbox instead of the SystemConfig. Messenger withdrawals can no longer get stuck when relaying them on L1 runs out of gas: the L1CrossDomainMessenger keeps back 135,000 gas (was 40,000) to record a failed message, and OptimismPortal2 reverts the finalization if it still cannot. Anyone can delete a withdrawal proof whose dispute game lost or was blacklisted. The permissioned game and its prestate are unchanged; its init bond goes 0 → 1 wei. SystemConfig: unsafe block signer rotated.
Conduit Multisig 1: member added; threshold 4/10 → 4/11.
Version changes and implementation diffs:
- SystemConfig 3.14.2 -> 4.3.0: https://disco.l2beat.com/diff/eth:0x42Ad0173051225Ac784100e9acD43349707F4db9/eth:0xADe27248542c0F3E89b49e4eB76155e267F14377
- OptimismPortal2 5.6.1 -> 6.1.0: https://disco.l2beat.com/diff/eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2/eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645
- AnchorStateRegistry 3.9.0 -> 4.0.0: https://disco.l2beat.com/diff/eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281/eth:0x2b27299C577d4720100e2735b652444DcEa652D0
- DelayedWETH 1.5.1 -> 2.0.0: https://disco.l2beat.com/diff/eth:0xE440CC08A71694C8229323803F59024E3144630e/eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15
- L1CrossDomainMessenger 2.11.1 -> 2.13.0: https://disco.l2beat.com/diff/eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0/eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448

## Watched changes

```diff
    contract OptimismPortal2 (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0xe1df4caf26d9a0735bd53eeb020546840bd2f2fd4d0d9e2519f873306b5e19b1"
+        "0x9ee4540859351bc4af37b89f7fa89dc8e2155d3c50d5014479d4e2f1fb12e110"
      values.$bytecodeAddresses.1:
+        "eth:0x4200000000000000000000000000000000000007"
      values.$implementation:
-        "eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2"
+        "eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645"
      values.$pastUpgrades.19:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.20:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x1005217ad392DC64CEf501FA1777A27D42166748"]]
      values.$pastUpgrades.21:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.22:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x1005217ad392DC64CEf501FA1777A27D42166748"]]
      values.$pastUpgrades.23:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.24:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645"]]
      values.$pastUpgrades.25:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.26:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xb20B23af6071405C37dDDA0C0640e8eBb7899645"]]
      values.$upgradeCount:
-        19
+        27
+++ severity: HIGH
      values.ethLockbox:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0xE8D6969FfC224cCb695b7108CCE3A0b2d1c9070E"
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
    contract AnchorStateRegistry (eth:0x2613d77fFBE105CA861D526061dC3ef191E17051) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      sourceHashes.1:
-        "0x10f64124093daab87c84d97148854054f9622bf86e09e98d496f123be3368122"
+        "0x7197656ab0e2deaeee836e2a501e55ae1822f623a5467bd7dde5c8aeeecff5bc"
      values.$implementation:
-        "eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"
+        "eth:0x2b27299C577d4720100e2735b652444DcEa652D0"
      values.$pastUpgrades.4:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"]]
      values.$pastUpgrades.6:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"]]
      values.$pastUpgrades.8:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2b27299C577d4720100e2735b652444DcEa652D0"]]
      values.$pastUpgrades.10:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.11:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2b27299C577d4720100e2735b652444DcEa652D0"]]
      values.$upgradeCount:
-        4
+        12
      values.systemConfig:
-        "eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      values.version:
-        "3.9.0"
+        "4.0.0"
      values.ethLockbox:
+        "eth:0xE8D6969FfC224cCb695b7108CCE3A0b2d1c9070E"
      implementationNames.eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281:
-        "AnchorStateRegistry"
      implementationNames.eth:0x2b27299C577d4720100e2735b652444DcEa652D0:
+        "AnchorStateRegistry"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x694050f95b40e6d92ee91ca0f60acb9c4a74d1b0325c33fd4bd7445fde90e806"
+        "0xcbacb373c2208a2fe5c4a368b85facbfda196159950f1e854f67a6aa9ae89cc2"
      values.$implementation:
-        "eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"
+        "eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448"
      values.$pastUpgrades.13:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.14:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"]]
      values.$pastUpgrades.15:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.16:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"]]
      values.$pastUpgrades.17:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.18:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448"]]
      values.$pastUpgrades.19:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.20:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x7d4Ec7fB1A1b9e6D61c04d5e21E3d68cfF639448"]]
      values.$upgradeCount:
-        13
+        21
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
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x3d8e7cdbbdbf274bba0a11a060b01d5a50e3a478683af9ec079874d1758576d6"
+        "0x97fbf6193d46623d373018a57d173d3ba7f7b72f4bc41481d30660dbce223e17"
      values.$implementation:
-        "eth:0x42Ad0173051225Ac784100e9acD43349707F4db9"
+        "eth:0xADe27248542c0F3E89b49e4eB76155e267F14377"
      values.$pastUpgrades.16:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.17:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x670b850A235A6fA98cD7a195eB139D0277E471fA"]]
      values.$pastUpgrades.18:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.19:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x670b850A235A6fA98cD7a195eB139D0277E471fA"]]
      values.$pastUpgrades.20:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.21:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xADe27248542c0F3E89b49e4eB76155e267F14377"]]
      values.$pastUpgrades.22:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.23:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xADe27248542c0F3E89b49e4eB76155e267F14377"]]
      values.$upgradeCount:
-        16
+        24
      values.BATCH_INBOX_SLOT:
-        "0x71ac12829d66ee73d8d95bff50b3589745ce57edae70a3fb111a2342464dc597"
      values.batchInbox:
-        "eth:0x00Ee01f01C731c3bED2736E298A3d86C71fD3329"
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
      values.unsafeBlockSigner:
-        "eth:0x0037e8264020bF2B3e6f57B529e07347f76F2D55"
+        "eth:0xd31A6f9C77869fc37f11eD13732EfFCf10cEA842"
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
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$pastUpgrades.21:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.22:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891"]]
      values.$pastUpgrades.23:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.24:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891"]]
      values.$pastUpgrades.25:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.26:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891"]]
      values.$pastUpgrades.27:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.28:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891"]]
      values.$upgradeCount:
-        21
+        29
    }
```

```diff
    contract ProxyAdmin (eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0xE8D6969FfC224cCb695b7108CCE3A0b2d1c9070E","role":"admin"}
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
      receivedPermissions.15:
+        {"permission":"upgrade","from":"eth:0xE8D6969FfC224cCb695b7108CCE3A0b2d1c9070E","role":"admin","via":[{"address":"eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"}]}
    }
```

```diff
    contract DelayedWETH (eth:0x64555e021B913963e2D17de97efCc2723D3ec037) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x4261e89f13bbc8c62ec81929edcaffd5d0ce457496741bd4cacc527722a3f5e2"
+        "0x02609c2374653d3ec97ddd154d41a72c2eb2335ffc0405b036171512f6d7b187"
      values.$implementation:
-        "eth:0xE440CC08A71694C8229323803F59024E3144630e"
+        "eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15"
      values.$pastUpgrades.2:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.3:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xE440CC08A71694C8229323803F59024E3144630e"]]
      values.$pastUpgrades.4:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xE440CC08A71694C8229323803F59024E3144630e"]]
      values.$pastUpgrades.6:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15"]]
      values.$pastUpgrades.8:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15"]]
      values.$upgradeCount:
-        2
+        10
      values.systemConfig:
-        "eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      values.version:
-        "1.5.1"
+        "2.0.0"
      values.ethLockbox:
+        "eth:0xE8D6969FfC224cCb695b7108CCE3A0b2d1c9070E"
      implementationNames.eth:0xE440CC08A71694C8229323803F59024E3144630e:
-        "DelayedWETH"
      implementationNames.eth:0xF024e96317907C3b8d8CB346B9FD9034c8640e15:
+        "DelayedWETH"
    }
```

```diff
    contract DisputeGameFactory (eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      values.$pastUpgrades.7:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.8:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$pastUpgrades.9:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.10:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$pastUpgrades.11:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.12:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$pastUpgrades.13:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.14:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$upgradeCount:
-        7
+        15
      values.initBondGame1:
-        0
+        1
    }
```

```diff
    contract L1ERC721Bridge (eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.13:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.14:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$pastUpgrades.15:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.16:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$pastUpgrades.17:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.18:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$pastUpgrades.19:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.20:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$upgradeCount:
-        13
+        21
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades.9:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.10:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$pastUpgrades.11:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.12:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$pastUpgrades.13:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.14:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$pastUpgrades.15:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.16:
+        ["2026-12-01T16:46:47.000Z","0xf4615e8253679204eac4db0dfe72c2a9931132b88d6f85db247feb70cf5ac591",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$upgradeCount:
-        9
+        17
    }
```

```diff
+   Status: CREATED
    contract ETHLockbox (eth:0xE8D6969FfC224cCb695b7108CCE3A0b2d1c9070E) [opstack/ETHLockbox]
    +++ description: A simple escrow contract storing ETH for the canonical bridge.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  628 +++++--
 .../DelayedWETH/DelayedWETH.sol                    |  782 ++++++++-
 .../zircuit/.flat/ETHLockbox/ETHLockbox.sol        | 1839 ++++++++++++++++++++
 .../projects/zircuit/.flat/ETHLockbox/Proxy.p.sol  | 1389 +++++++++++++++
 .../L1CrossDomainMessenger.sol                     | 1165 +++++++++----
 .../OptimismPortal2/OptimismPortal2.sol            | 1145 ++++++++++--
 .../SystemConfig/SystemConfig.sol                  |  386 ++--
 7 files changed, 6467 insertions(+), 867 deletions(-)
```

Generated with discovered.json: 0x26349c8bd5de70284c0284f69d39736e0b1a94c4

# Diff at Mon, 14 Dec 2026 17:53:27 GMT:

- id: 10854fd1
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
    contract OptimismPortal2 (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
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
    contract AnchorStateRegistry (eth:0x2613d77fFBE105CA861D526061dC3ef191E17051) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract ProxyAdmin (eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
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
    contract DelayedWETH (eth:0x64555e021B913963e2D17de97efCc2723D3ec037) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DisputeGameFactory (eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1ERC20TokenBridge (eth:0x912C7271a6A3622dfb8B218eb46a6122aB046C79) [lido/L1ERC20TokenBridge] {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091","eth:0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0","eth:0xF4DC271cA48446a5d2b97Ff41D39918DF8A4Eb0e","eth:0xf0e673Bc224A8Ca3ff67a61605814666b1234833"]
    }
```

```diff
    contract L1ERC721Bridge (eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract AddressManager (eth:0x9D3acbf448541738cB45661905AE26233FBe65e5) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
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
    contract OptimismMintableERC20Factory (eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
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

```diff
    contract L1Block (zircuit:0x4200000000000000000000000000000000000015) [N/A] {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L2ProxyAdmin (zircuit:0x4200000000000000000000000000000000000018) [N/A] {
    +++ description: Administration contract for the L2 predeploy proxies. Adds upgradePredeploys(address), which can only be called by the system depositor account and delegatecalls an L2ContractsManager to upgrade every predeploy in a single network upgrade transaction.
      values.$adminProvenance:
+        "slot"
    }
```

Generated with discovered.json: 0xc7cdb8e079cd5185be853e09e202f9afb8d733e9

# Diff at Mon, 07 Dec 2026 10:12:28 GMT:

- id: bd5b2704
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

Generated with discovered.json: 0x540cfc86b01e996a59da05267bc81a1944d1a2c8

# Diff at Thu, 26 Nov 2026 18:08:35 GMT:

- id: 366c1042
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@19a3e421c28364d0b3fbae939e5b34aa5bea4896 block: 1794868590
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

Generated with discovered.json: 0x5d6be2ac58c05727c5f6f4b7d83e542d419ea36b

# Diff at Mon, 16 Nov 2026 22:38:00 GMT:

- id: c4ab652a
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@33953ebfd29755f915c8500adce5cced0fbc9449 block: 1793982702
- current timestamp: 1794868590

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

Generated with discovered.json: 0x3619e0c064b846301ab4f5489db719c1f3fcf32d

# Diff at Fri, 06 Nov 2026 16:33:16 GMT:

- id: 9e5f70e0
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@42d599abc7be8cc38122c72abc4da1c1dda6fbeb block: 1791217049
- current timestamp: 1793982702

## Description

SystemConfig: `minBaseFee` set to 0.05 gwei.

## Watched changes

```diff
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.minBaseFee:
-        0
+        50000000
    }
```

Generated with discovered.json: 0x0b2afcc9493de5a584b31f95e82855a9620c76cb

# Diff at Tue, 20 Oct 2026 12:40:09 GMT:

- id: dc17d4ad
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@be85c00e808a33e3ed3c0a5da0c480a9a9a5bd26 block: 1791217049
- current timestamp: 1791217049

## Description

Undo the L2 alias of L1 addresses

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791217049 (main branch discovery), not current.

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.15:
+        {"permission":"upgrade","from":"zircuit:0x4200000000000000000000000000000000000015","role":"admin","via":[{"address":"zircuit:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.16:
+        {"permission":"upgrade","from":"zircuit:0x4200000000000000000000000000000000000018","role":"admin","via":[{"address":"zircuit:0x4200000000000000000000000000000000000018"}]}
      directlyReceivedPermissions.2:
+        {"permission":"act","from":"zircuit:0x4200000000000000000000000000000000000018","role":".owner"}
    }
```

```diff
    contract L2ProxyAdmin (zircuit:0x4200000000000000000000000000000000000018) [N/A] {
    +++ description: Administration contract for the L2 predeploy proxies. Adds upgradePredeploys(address), which can only be called by the system depositor account and delegatecalls an L2ContractsManager to upgrade every predeploy in a single network upgrade transaction.
      values.owner:
-        "zircuit:0x5b5A62275DF8c60A80D3a25FAeC5aA7De116b857"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
    }
```

Generated with discovered.json: 0xd6a3068968cbd331d8a38a5a41b4584e88a0011c

# Diff at Fri, 16 Oct 2026 09:37:52 GMT:

- id: ba116053
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1791217049
- current timestamp: 1791217049

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791217049 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract DisputeGameFactory (eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract AddressManager (eth:0x9D3acbf448541738cB45661905AE26233FBe65e5) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x9c0aa0bbaa6c90cba04da03adf6237e12a3dfefb

# Diff at Wed, 07 Oct 2026 14:48:40 GMT:

- id: 707b1a51
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5edde6f8ac69ac3c111b5c401ecf044f7c546310 block: 1791217049
- current timestamp: 1791217049

## Description

The permission modelling now recognizes the L2 alias of Conduit Multisig 1 (owner of the L2ProxyAdmin) as an alias, so it no longer counts as an EOA with upgrade permissions.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791217049 (main branch discovery), not current.

```diff
    EOA (zircuit:0x5b5A62275DF8c60A80D3a25FAeC5aA7De116b857) {
    +++ description: None
      eoaWithUpgradePermissions:
-        true
    }
```

Generated with discovered.json: 0xc2c4d2406eac66d0c93297ad3e6a0518a73b0f20

# Diff at Mon, 05 Oct 2026 16:18:38 GMT:

- id: 42546ee1
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fd1ddb46d7e6cc7af90a258f28b6624761350a24 block: 1790778923
- current timestamp: 1791217049

## Description

Config-only rerun. The DisputeGameFactory template now reads the Upgrade 20 super dispute game types, 9 and 5, together with their init bonds and clone arguments; both types are unset on this chain. No onchain state changed.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790778923 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x2613d77fFBE105CA861D526061dC3ef191E17051) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

```diff
    contract DisputeGameFactory (eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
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
      values.initBondGame5:
+        0
      values.initBondGame9:
+        0
      usedTypes.6:
+        {"typeCaster":"SliceAddress","arg":{"offset":0}}
      usedTypes.7:
+        {"typeCaster":"SliceAddress","arg":{"offset":20}}
    }
```

Generated with discovered.json: 0x4cfb28e4f5f42ec543569501fa9bac72a0968371

# Diff at Sun, 04 Oct 2026 05:55:38 GMT:

- id: 6c528201
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1790778923
- current timestamp: 1790778923

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790778923 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x2613d77fFBE105CA861D526061dC3ef191E17051) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      fieldMeta.retirementTimestamp.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.blacklistedGames.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.RespectedGameString:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.game5Proposer:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x95c5f8489dd7dfa35b7e42d48a3d06d7e2bbe629

# Diff at Wed, 30 Sep 2026 14:36:30 GMT:

- id: 3d616d5d
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@65e15aefbf807aa6fcdc89f1109068adc7f4c0e7 block: 1789044680
- current timestamp: 1790778923

## Description

Upgrade 19b "Karst" (op-contracts/v7.0.0): core L1 contracts upgraded to their v7 implementations (OptimismPortal2, SystemConfig, DisputeGameFactory, AnchorStateRegistry, bridges, etc.), executed via a Conduit-deployed OPContractsManagerV2 (v7.1.17). The chain remains on permissioned fault proofs (respected game type 1); it did not move to CANNON_KONA.

ProxyAdmin replaced, owner unchanged (Conduit Multisig 1). AddressManager added. New DelayedWETH. PermissionedDisputeGame, MIPS (v1.9.0 to v1.10.1) and PreimageOracle (v1.1.4 to v1.1.5) replaced. Proposer, challenger and absolute prestate unchanged. SystemConfig `batchInbox` changed.

L1Block upgraded from v1.6.1 to v1.7.0 (Jovian network upgrade): adds `setL1BlockValuesJovian()` and `daFootprintGasScalar` (`400`).

L2ProxyAdmin upgraded to v1.0.0 (Karst L2 network upgrade), owner unchanged.

## Watched changes

```diff
    contract OptimismPortal2 (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x3e7e2cb08ba995795937c9c2e8ea9d0e4d2e2de852f389055073384d5f79c59d"
+        "0xe1df4caf26d9a0735bd53eeb020546840bd2f2fd4d0d9e2519f873306b5e19b1"
      values.$admin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.$implementation:
-        "eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"
+        "eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2"
      values.$pastUpgrades.16:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B"]]
      values.$pastUpgrades.17:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.18:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2"]]
      values.$upgradeCount:
-        16
+        19
      values.proxyAdmin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.version:
-        "5.1.1"
+        "5.6.1"
      implementationNames.eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202:
-        "OptimismPortal2"
      implementationNames.eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2:
+        "OptimismPortal2"
    }
```

```diff
-   Status: DELETED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
    contract AnchorStateRegistry (eth:0x2613d77fFBE105CA861D526061dC3ef191E17051) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      template:
-        "opstack/AnchorStateRegistry_post13"
+        "opstack/AnchorStateRegistry_post20"
      sourceHashes.1:
-        "0xf808a203af41f7932eb8e39985e56a7c75c940a260fb17d76d1003a3793281b5"
+        "0x10f64124093daab87c84d97148854054f9622bf86e09e98d496f123be3368122"
      description:
-        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame."
+        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation."
      values.$admin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.$implementation:
-        "eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E"
+        "eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"
      values.$pastUpgrades.1:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5"]]
      values.$pastUpgrades.2:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.3:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"]]
      values.$upgradeCount:
-        1
+        4
      values.absolutePrestateFromGame:
-        "0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6"
      values.challengePeriodFromOracle:
-        86400
      values.oracleFromVm:
-        "eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
      values.proxyAdmin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.version:
-        "3.5.0"
+        "3.9.0"
      values.vmFromGame:
-        "eth:0x6463dEE3828677F6270d83d45408044fc5eDB908"
      values.wethFromGame:
-        "eth:0x798d82222eC87C6B76aeF659A490e1ab9f7f9162"
+++ severity: HIGH
      values.blacklistedGames:
+        []
      values.getStartingAnchorRoot:
+        {"root":"0xdead000000000000000000000000000000000000000000000000000000000000","l2SequenceNumber":0}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.blacklistedGames:
+        {"severity":"HIGH"}
      implementationNames.eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E:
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
    contract L1CrossDomainMessenger (eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1f2c13ad1144ce6548e578b834c33b0d65b1564aeb0d5c708ed4e7fb50535cc6"
+        "0x694050f95b40e6d92ee91ca0f60acb9c4a74d1b0325c33fd4bd7445fde90e806"
      values.$admin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.$implementation:
-        "eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"
+        "eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"
      values.$pastUpgrades.10:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"]]
      values.$pastUpgrades.11:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.12:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"]]
      values.$upgradeCount:
-        10
+        13
      values.proxyAdmin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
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
    EOA (eth:0x2d14057c3ad6b04a480b06Da2356AdcdF5Ed97eE) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90","description":"Allowed to post new state roots of the current layer to the host chain.","role":".proposerFromDGF"}]
    }
```

```diff
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xaa1b3bedab4e63198240e9dea4503f0e615e4d18a545961c9f11b72143279fbc"
+        "0x3d8e7cdbbdbf274bba0a11a060b01d5a50e3a478683af9ec079874d1758576d6"
      values.$admin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.$implementation:
-        "eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"
+        "eth:0x42Ad0173051225Ac784100e9acD43349707F4db9"
      values.$pastUpgrades.13:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2"]]
      values.$pastUpgrades.14:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.15:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x42Ad0173051225Ac784100e9acD43349707F4db9"]]
      values.$upgradeCount:
-        13
+        16
      values.batchInbox:
-        "eth:0xFF00000000000000000000000000000000048900"
+        "eth:0x00Ee01f01C731c3bED2736E298A3d86C71fD3329"
      values.getAddresses.delayedWETH:
+        "eth:0x64555e021B913963e2D17de97efCc2723D3ec037"
      values.getAddresses.opcm:
+        "eth:0xbfb9219d933ec96Ac99C4f3D7231eFE43757811F"
      values.proxyAdmin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.version:
-        "3.11.0"
+        "3.14.2"
      values.DELAYED_WETH_SLOT:
+        "0x51547f31a231e1007dca33017faa3da20d959b95087c588a7768bfb922fd58ff"
      values.delayedWETH:
+        "eth:0x64555e021B913963e2D17de97efCc2723D3ec037"
      values.isCustomGasToken:
+        false
      values.lastUsedOPCM:
+        "eth:0xbfb9219d933ec96Ac99C4f3D7231eFE43757811F"
      values.lastUsedOPCMVersion:
+        "7.1.17"
      values.OPCM_SLOT:
+        "0x99f45962df4bc30de8d4c3c6d1ffc0f100edce16e80c7a5768b6d55ca463ff42"
      implementationNames.eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED:
-        "SystemConfig"
      implementationNames.eth:0x42Ad0173051225Ac784100e9acD43349707F4db9:
+        "SystemConfig"
    }
```

```diff
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xcacd38e7b52353ad3463da40b7e7a29b028f95500a82590d2b8f8ffd26b83f6d"
+        "0x6469155800e1489607c8fa062550a362dfa8978885df4714ca4653e5f3d25b0c"
      values.$admin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.$implementation:
-        "eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"
+        "eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891"
      values.$pastUpgrades.18:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"]]
      values.$pastUpgrades.19:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.20:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891"]]
      values.$upgradeCount:
-        18
+        21
      values.proxyAdmin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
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
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challengerFromDGF"}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x9D3acbf448541738cB45661905AE26233FBe65e5","description":"set and change address mappings.","role":".owner","via":[{"address":"eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"}]}
      receivedPermissions.4.via.0.address:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      receivedPermissions.5.via.0.address:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      receivedPermissions.6.via.0.address:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      receivedPermissions.7.via.0.address:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      receivedPermissions.8.via.0.address:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      receivedPermissions.9.via.0.address:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      receivedPermissions.9.from:
-        "eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90"
+        "eth:0x64555e021B913963e2D17de97efCc2723D3ec037"
      receivedPermissions.10.via.0.address:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      receivedPermissions.10.from:
-        "eth:0x798d82222eC87C6B76aeF659A490e1ab9f7f9162"
+        "eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90"
      receivedPermissions.11.via.0.address:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      receivedPermissions.12.via.0.address:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      directlyReceivedPermissions.0.from:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x4F80B390aF3b49dda96134DA1ac905b05e816496) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
-   Status: DELETED
    contract ProxyAdmin (eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) [global/ProxyAdmin]
    +++ description: None
```

```diff
-   Status: DELETED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract DisputeGameFactory (eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      template:
-        "opstack/DisputeGameFactory"
+        "opstack/DisputeGameFactory_v2"
      sourceHashes.1:
-        "0x7daf6049672fd2ab7dc8dd3b6287e1d0a40958346c5e2857c4616a73dcac4da6"
+        "0x8912e655e26f51d4384fc950df847ae65bccf1f5ec5458642402f385c3dadf78"
      description:
-        "The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them."
+        "The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation."
      values.$admin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.$implementation:
-        "eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"
+        "eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"
      values.$pastUpgrades.4:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c"]]
      values.$pastUpgrades.5:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.6:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$upgradeCount:
-        4
+        7
      values.challengerFromDGF:
-        "UNRESOLVED"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.game2000:
-        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls:
-        ["eth:0x0000000000000000000000000000000000000000","eth:0x4F80B390aF3b49dda96134DA1ac905b05e816496","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000"]
      values.initBonds:
-        [0,0,0,0,0]
      values.permissionedGameArgs:
-        "0x"
+        "0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6acc005dcd857b401e4732e6f7837135a22825cfa2613d77ffbe105ca861d526061dc3ef191e1705164555e021b913963e2d17de97efcc2723d3ec037000000000000000000000000000000000000000000000000000000000000bf042d14057c3ad6b04a480b06da2356adcdf5ed97ee4a4962275df8c60a80d3a25faec5aa7de116a746"
      values.proposerFromDGF:
-        "UNRESOLVED"
+        "eth:0x2d14057c3ad6b04a480b06Da2356AdcdF5Ed97eE"
      values.proxyAdmin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.version:
-        "1.3.0"
+        "1.6.1"
+++ severity: HIGH
      values.wethFromDGF:
-        "UNRESOLVED"
+        "eth:0x64555e021B913963e2D17de97efCc2723D3ec037"
+++ severity: HIGH
      values.absolutePrestateFromDGF:
+        "0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6"
+++ severity: HIGH
      values.anchorStateRegistryFromDGF:
+        "eth:0x2613d77fFBE105CA861D526061dC3ef191E17051"
+++ severity: HIGH
      values.chainIdFromDGF:
+        48900
+++ severity: HIGH
      values.game0:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game1:
+        "eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e"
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
      values.initBondGame0:
+        0
      values.initBondGame1:
+        0
      values.initBondGame621:
+        0
      values.initBondGame8:
+        0
+++ severity: HIGH
      values.vmFromDGF:
+        "eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA"
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.owner:
-        {"severity":"HIGH"}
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
      fieldMeta.anchorStateRegistryFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.chainIdFromDGF:
+        {"severity":"HIGH"}
      implementationNames.eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50:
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
      usedTypes.2:
-        {"typeCaster":"SliceAddress","arg":{"offset":72}}
    }
```

```diff
-   Status: DELETED
    contract DelayedWETH (eth:0x798d82222eC87C6B76aeF659A490e1ab9f7f9162) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    contract L1ERC721Bridge (eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1f65fda230b6d0df44e466b06418b2e12a401ef82c07521ad18d2f4ae6c70fb2"
+        "0xc5ed62b03fb7c1340609ace7ebb0c5bf8d43b1814b1ab4f10863bfa21d13b90b"
      values.$admin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.$implementation:
-        "eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"
+        "eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"
      values.$pastUpgrades.10:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$pastUpgrades.11:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.12:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$upgradeCount:
-        10
+        13
      values.proxyAdmin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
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
    contract OptimismMintableERC20Factory (eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
+        "0x11b0ed6f15cabf613492a8d54c55304a17cf60f4fd94a655d7e720d4556906d0"
      values.$admin:
-        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.$implementation:
-        "eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"
+        "eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"
      values.$pastUpgrades.6:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"]]
      values.$pastUpgrades.7:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.8:
+        ["2026-09-17T09:31:11.000Z","0x4f58067dd453c8a1bcf79ecca906ec4148586a00bab8b68621c88ad97fea3dbc",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$upgradeCount:
-        6
+        9
      values.version:
-        "1.10.2"
+        "1.11.0"
      values.proxyAdmin:
+        "eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      implementationNames.eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract L1Block (zircuit:0x4200000000000000000000000000000000000015) [N/A] {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      template:
-        "opstack/Layer2/L1Block"
      sourceHashes.1:
-        "0xba1197cf8ad03c23a68877c7bad92c7d43c0348aa7b03d38f36a17acb35a942e"
+        "0xd9798824e7bda5321f6d983a265feb6c701d8d6fb6a009646c744ea5f90d7077"
      values.$implementation:
-        "zircuit:0xe95F7EdfB4cbf87eD14d94913448d89282513d66"
+        "zircuit:0x3Ba4007f5C922FBb33C454B41ea7a1f11E83df2C"
      values.$pastUpgrades.2:
+        ["2026-09-15T16:30:01.000Z","0xcd60191626fa3124e7031235c52f0adf6be545ebbd7cf55641bd9dabcbedaf6a",["zircuit:0x3Ba4007f5C922FBb33C454B41ea7a1f11E83df2C"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "1.6.1"
+        "1.7.0"
      values.daFootprintGasScalar:
+        400
      errors:
-        {"daFootprintGasScalar":"Processing error occurred."}
      implementationNames.zircuit:0xe95F7EdfB4cbf87eD14d94913448d89282513d66:
-        "L1Block"
      implementationNames.zircuit:0x3Ba4007f5C922FBb33C454B41ea7a1f11E83df2C:
+        "L2ToL1MessagePasser"
    }
```

```diff
    contract L2ProxyAdmin (zircuit:0x4200000000000000000000000000000000000018) [N/A] {
    +++ description: Administration contract for the L2 predeploy proxies. Adds upgradePredeploys(address), which can only be called by the system depositor account and delegatecalls an L2ContractsManager to upgrade every predeploy in a single network upgrade transaction.
      template:
-        "global/ProxyAdmin"
      sourceHashes.1:
-        "0x9097b28161923c9e2353a796f1580ecf8bf3415bae9a69f49102bdf7a1b94da8"
+        "0xcea31b58ff65b06189e9917b722bbf62c64be3d73b484e1bc79bc4be1c972b3e"
      values.$implementation:
-        "zircuit:0xC0d3C0D3c0d3C0d3c0d3c0D3C0D3C0d3C0D30018"
+        "zircuit:0x893c2CEEb71D38514daF67728d3Ff1b213FC4B5F"
      values.$pastUpgrades.0:
+        ["2026-09-23T16:00:01.000Z","0x48aa8d6a9d281bf0eaa204e895acdfe0ba38640c34f6d133b2f4ecb879f5c72c",["zircuit:0x893c2CEEb71D38514daF67728d3Ff1b213FC4B5F"]]
      values.$upgradeCount:
-        0
+        1
+++ severity: HIGH
      values.addressManager:
+        "zircuit:0x0000000000000000000000000000000000000000"
      values.isUpgrading:
+        false
      values.version:
+        "1.0.0"
      errors:
-        {"addressManager":"Processing error occurred.","isUpgrading":"Processing error occurred.","version":"Processing error occurred."}
      implementationNames.zircuit:0xC0d3C0D3c0d3C0d3c0d3c0D3C0D3C0d3C0D30018:
-        "ProxyAdmin"
      implementationNames.zircuit:0x893c2CEEb71D38514daF67728d3Ff1b213FC4B5F:
+        ""
      references:
+        [{"text":"Source Code","href":"https://github.com/ethereum-optimism/optimism/blob/op-contracts/v7.0.0/packages/contracts-bedrock/src/L2/L2ProxyAdmin.sol"}]
    }
```

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x3A317fCEE068868BE7628eFb233170df2DD5B71d) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x64555e021B913963e2D17de97efCc2723D3ec037) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract AddressManager (eth:0x9D3acbf448541738cB45661905AE26233FBe65e5) [opstack/AddressManager]
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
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
.../src/projects/zircuit/.flat/AddressManager.sol  |  159 +
 .../AnchorStateRegistry/AnchorStateRegistry.sol    | 1189 +-----
 .../DelayedWETH/DelayedWETH.sol                    |   54 +-
 .../DisputeGameFactory/DisputeGameFactory.sol      |   92 +-
 .../L1Block/L1Block.sol => /dev/null               |  294 --
 .../zircuit/.flat/L1Block/L2ToL1MessagePasser.sol  | 4003 ++++++++++++++++++
 .../L1CrossDomainMessenger.sol                     | 1619 +++-----
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  208 +-
 .../L1StandardBridge/L1StandardBridge.sol          |  212 +-
 .../L2ProxyAdmin/ProxyAdmin.sol => /dev/null       |  238 --
 .../zircuit/{.flat@1789044680 => .flat}/MIPS.sol   |   43 +-
 .../OptimismMintableERC20Factory.sol               |  341 +-
 .../OptimismPortal2/OptimismPortal2.sol            | 1522 ++-----
 .../PermissionedDisputeGame.sol                    | 4372 ++++++++++----------
 .../{.flat@1789044680 => .flat}/PreimageOracle.sol |   20 +-
 ...:0x3A317fCEE068868BE7628eFb233170df2DD5B71d.sol |  427 ++
 .../dev/null                                       |  238 --
 .../SystemConfig/SystemConfig.sol                  | 1615 ++------
 18 files changed, 9032 insertions(+), 7614 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044680 (main branch discovery), not current.

```diff
    EOA (eth:0x2d14057c3ad6b04a480b06Da2356AdcdF5Ed97eE) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x4F80B390aF3b49dda96134DA1ac905b05e816496","description":"Allowed to post new state roots of the current layer to the host chain.","role":".proposer"}]
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0x4F80B390aF3b49dda96134DA1ac905b05e816496","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challenger"}
    }
```

```diff
    contract L1Block (zircuit:0x4200000000000000000000000000000000000015) [opstack/Layer2/L1Block] {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      errors:
+        {"daFootprintGasScalar":"Processing error occurred."}
    }
```

```diff
    contract L2ProxyAdmin (zircuit:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: Administration contract for the L2 predeploy proxies. Adds upgradePredeploys(address), which can only be called by the system depositor account and delegatecalls an L2ContractsManager to upgrade every predeploy in a single network upgrade transaction.
      name:
-        "ProxyAdmin"
+        "L2ProxyAdmin"
      description:
+        "Administration contract for the L2 predeploy proxies. Adds upgradePredeploys(address), which can only be called by the system depositor account and delegatecalls an L2ContractsManager to upgrade every predeploy in a single network upgrade transaction."
      critical:
+        true
      errors:
+        {"addressManager":"Processing error occurred.","isUpgrading":"Processing error occurred.","version":"Processing error occurred."}
      fieldMeta:
+        {"addressManager":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x08f36f4e3a56fdbf6a438e5ada1be7daab6dc2d2

# Diff at Tue, 29 Sep 2026 17:47:07 GMT:

- id: 0813a6d2
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1789044680
- current timestamp: 1789044680

## Description

Config: add the DisputeGameFactory owner permission to the shared templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044680 (main branch discovery), not current.

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
    }
```

Generated with discovered.json: 0x5b4a9036417bf6618dd0bd44f0cfb09315be5c6d

# Diff at Wed, 23 Sep 2026 05:50:40 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1789044680
- current timestamp: 1789044680

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044680 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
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
    contract OptimismPortal2 (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) [opstack/OptimismPortal2] {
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
    contract AnchorStateRegistry (eth:0x2613d77fFBE105CA861D526061dC3ef191E17051) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091) [opstack/L1CrossDomainMessenger] {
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
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) [opstack/SystemConfig] {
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
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) [opstack/L1StandardBridge] {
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
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.8.role:
-        ".$admin"
+        "admin"
      receivedPermissions.8.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract ProxyAdmin (eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
      directlyReceivedPermissions.4.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.4.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract DisputeGameFactory (eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.permissionedGameArgs:
-        {"severity":"HIGH"}
    }
```

```diff
    contract DelayedWETH (eth:0x798d82222eC87C6B76aeF659A490e1ab9f7f9162) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (zircuit:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x9ff24ca677bbd7c55919885972e948a586558a56

# Diff at Mon, 21 Sep 2026 11:24:09 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1789044680
- current timestamp: 1789044680

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044680 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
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
    contract OptimismPortal2 (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) [opstack/OptimismPortal2] {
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
    contract AnchorStateRegistry (eth:0x2613d77fFBE105CA861D526061dC3ef191E17051) [opstack/AnchorStateRegistry_post13] {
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
    contract L1CrossDomainMessenger (eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091) [opstack/L1CrossDomainMessenger] {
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
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) [opstack/SystemConfig] {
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
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) [opstack/L1StandardBridge] {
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
    contract ProxyAdmin (eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DelayedWETH (eth:0x798d82222eC87C6B76aeF659A490e1ab9f7f9162) [opstack/DelayedWETH] {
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
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (zircuit:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xa3fb490fb113f0c5affc5edb47107645ea0ee765

# Diff at Fri, 18 Sep 2026 10:24:59 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1789044680
- current timestamp: 1789044680

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044680 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
      critical:
+        true
    }
```

```diff
    contract OptimismPortal2 (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) [opstack/OptimismPortal2] {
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
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      critical:
+        true
    }
```

```diff
    contract AnchorStateRegistry (eth:0x2613d77fFBE105CA861D526061dC3ef191E17051) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      critical:
+        true
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) [opstack/SystemConfig] {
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
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x4F80B390aF3b49dda96134DA1ac905b05e816496) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      critical:
+        true
    }
```

```diff
    contract DisputeGameFactory (eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.wethFromDGF:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract DelayedWETH (eth:0x798d82222eC87C6B76aeF659A490e1ab9f7f9162) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (zircuit:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x2d817fb85e1dcf69bb1f0faf8dd3bad197a2d682

# Diff at Thu, 10 Sep 2026 12:52:45 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@35c16d59b7fb15cd8141bb98bfd0e5a0b6c74620 block: 1787820501
- current timestamp: 1789044680

## Description

L1Block: past upgrade record from 2025-05-12 backfilled, not a new upgrade.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787820501 (main branch discovery), not current.

```diff
    contract L1Block (zircuit:0x4200000000000000000000000000000000000015) [opstack/Layer2/L1Block] {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      values.$pastUpgrades.0:
+        ["2025-05-12T16:00:01.000Z","0xe992e00998b34075506d2726a274db07a62af6cdd9d527bfda9128114603cfbd",["zircuit:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"]]
      values.$upgradeCount:
-        1
+        2
    }
```

Generated with discovered.json: 0xa618ee499deb0e2706496228adf8529d17b13eb2

# Diff at Thu, 27 Aug 2026 08:51:59 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@fe0597dfc044814c2211715fa77b5f9f3ec22e2a block: 1787747199
- current timestamp: 1787820501

## Description

Config change: added proposer/challenger permission overrides on the
PermissionedDisputeGame, in line with other OP stack projects using
permissioned dispute games. The proposer EOA can create dispute games
(propose state roots) and the challenger (Conduit Multisig 1) can
challenge them.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787747199 (main branch discovery), not current.

```diff
    EOA  (eth:0x2d14057c3ad6b04a480b06Da2356AdcdF5Ed97eE) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x4F80B390aF3b49dda96134DA1ac905b05e816496","description":"Allowed to post new state roots of the current layer to the host chain.","role":".proposer"}]
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x4F80B390aF3b49dda96134DA1ac905b05e816496","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challenger"}
    }
```

Generated with discovered.json: 0x9c7050a36d08c1bd71edfdebabbf499bec254c97

# Diff at Wed, 26 Aug 2026 12:30:17 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@00448b8c7fc6d3a3b8b155e386f5ffa195696a81 block: 1787133501
- current timestamp: 1787747199

## Description

OP-stack storage surgery performed on L1StandardBridge: https://tools.l2beat.com/decoder-new/?hash=0xa2c6d7a895f7793beb83cd3f0734b427fea4982e2ed35044555c52bf3a8a8a23&data=AwA that manually overwritten bridge storage slots.

Until Aug 4, 2026, Zircuit ran a modified bridge implementation that never maintained the OP-stack deposits accounting, after the migration to standard OP-stack contracts correct escrow balances had to be set for the following 12 tokens: ZRC, WETH, WBTC, USDT, USDC, weETH, weETHs, mETH, LsETH, FBTC, LBTC, GUD. This was verifeid by reproducing corresponding storage slots and comparing with the values in the transaction above.

Also, updated conduit ms and verified sources for L1Block contract on zircuit.

## Watched changes

```diff
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$pastUpgrades.16:
+        ["2026-08-22T11:12:35.000Z","0xa2c6d7a895f7793beb83cd3f0734b427fea4982e2ed35044555c52bf3a8a8a23",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.17:
+        ["2026-08-22T11:12:35.000Z","0xa2c6d7a895f7793beb83cd3f0734b427fea4982e2ed35044555c52bf3a8a8a23",["eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"]]
      values.$upgradeCount:
-        16
+        18
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x9402c42dB162d5a0927c032136f40Cc9C71853F2"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787133501 (main branch discovery), not current.

```diff
    contract L1Block (zircuit:0x4200000000000000000000000000000000000015) [opstack/Layer2/L1Block] {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain.
      unverified:
-        true
      values.$pastUpgrades.0:
-        ["2025-05-12T16:00:01.000Z","0xe992e00998b34075506d2726a274db07a62af6cdd9d527bfda9128114603cfbd",["zircuit:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"]]
      values.$upgradeCount:
-        2
+        1
      values.baseFeeScalar:
+        7600
      values.batcherHash:
+        "0x000000000000000000000000cf8225801df6ef90ad3bc86808f574403a309de8"
      values.DEPOSITOR_ACCOUNT:
+        "zircuit:0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001"
      values.gasPayingToken:
+        {"addr_":"zircuit:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","decimals_":18}
      values.gasPayingTokenName:
+        "Ether"
      values.gasPayingTokenSymbol:
+        "ETH"
      values.isCustomGasToken:
+        false
      values.l1FeeOverhead:
+        0
      values.l1FeeScalar:
+        0
      values.version:
+        "1.6.1"
      implementationNames.zircuit:0xe95F7EdfB4cbf87eD14d94913448d89282513d66:
-        ""
+        "L1Block"
      template:
+        "opstack/Layer2/L1Block"
      sourceHashes:
+        ["0x58e0fa3818df29fbb7de4e09a8c62f8952335a4ac32e30256ae72fd9681d7b50","0xba1197cf8ad03c23a68877c7bad92c7d43c0348aa7b03d38f36a17acb35a942e"]
      description:
+        "Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain."
    }
```

Generated with discovered.json: 0x5d11c8965b3c24d8db5a2e3f9fdc06207f8398e1

# Diff at Wed, 19 Aug 2026 12:45:21 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@0ba95775cb09bf7f5dc60188c1169153757538d5 block: 1786530598
- current timestamp: 1787133501

## Description

SuperchainConfig implementation upgraded v2.4.0 → v2.4.2 ([diff](https://disco.l2beat.com/diff/eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957/eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550)) via a StorageSetter step in one transaction. Guardian unchanged (Conduit Multisig 1).

## Watched changes

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      sourceHashes.1:
-        "0x5fb525d1572fb90d060d122143b915059cbff39e0298b345857fd4267d7f6b28"
+        "0x2cd597b7305a446a1df355e6909cbd75fe38aa045faf4876a8e5496eebc1734f"
      values.$implementation:
-        "eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"
+        "eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"
      values.$pastUpgrades.8:
+        ["2026-08-13T13:32:47.000Z","0x2c62c31e4108c24123b9f5b3c26a87e5ec6b4fc3b85163c7257edb523316f9db",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-08-13T13:32:47.000Z","0x2c62c31e4108c24123b9f5b3c26a87e5ec6b4fc3b85163c7257edb523316f9db",["eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"]]
      values.$upgradeCount:
-        8
+        10
      values.version:
-        "2.4.0"
+        "2.4.2"
      implementationNames.eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957:
-        "SuperchainConfig"
      implementationNames.eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550:
+        "SuperchainConfig"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol          | 34 ++++++++++++++++++----
 1 file changed, 28 insertions(+), 6 deletions(-)
```

Generated with discovered.json: 0xac88e5ca40522d60e8a0bdc100af24fed674426b

# Diff at Wed, 12 Aug 2026 10:31:09 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5df6651f7eebb50f59623d015b1eacfc5b7e9d31 block: 1785409633
- current timestamp: 1786530598

## Description

HIGH SEVERITY. Full migration off Zircuit's custom OP-stack fork onto a standard OP-stack fault-proof deployment, via 6 batched upgrade txs 2026-08-04 13:31-14:16 UTC. Matches Zircuit's public Conduit RaaS migration announced 2026-07-02. Checked $pastUpgrades for a bounce/rollback pattern: none found, intermediate hops are Optimism's shared StorageSetter contract used transiently within each batch tx.

Admin control moved from Zircuit's own two multisigs (both deleted) to Conduit's shared multisig (4-of-10): zero signer overlap with the old multisigs, and already admin on ~25 other Conduit-hosted L2Beat projects. Now owner of SystemConfig, guardian of OptimismPortal2, owner of ProxyAdmin. superchainConfig now points to Conduit's shared SuperchainConfigFake_expiry (used by 11 other tracked projects).

Old escape hatch removed entirely: L2OutputOracle, ResolverRegistry, local SuperchainConfig fork, and both SP1 verifiers are gone (permissionless exit via merkle proof/resolver after 1mo of no state updates no longer exists). Replaced by standard fault-proof stack: DisputeGameFactory, PermissionedDisputeGame (proposer+challenger permissioned, not yet open), AnchorStateRegistry, MIPS, PreimageOracle, DelayedWETH. proofMaturityDelaySeconds 604800 (7d), disputeGameFinalityDelaySeconds 302400 (3.5d).

Version jumps: OptimismPortal2 2.2.0 -> 5.1.1, SystemConfig 1.12.0 -> 3.11.0, L1CrossDomainMessenger 2.4.0 -> 2.11.0, L1StandardBridge 2.3.0 -> 2.8.0, L1ERC721Bridge 2.2.0 -> 2.9.0.

L1Block predeploy on L2 shows unverified: Zircuit's block explorer switched from Blockscout to Conduit's native explorer (explorer.zircuit.com). Confirmed via Conduit's own contract-verification API that this predeploy has no source match there yet - a real gap on the new explorer, not an L2Beat-side flake.

Diff (OptimismPortal2): https://disco.l2beat.com/diff/eth:0xF7209f5471628aC5f68FE4ae98Feb7f02E0f40Be/eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202
Diff (SystemConfig): https://disco.l2beat.com/diff/eth:0xaFD10586f3F2cB2aD34E8196563424a3a93EbE9F/eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED

## Watched changes

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
    contract OptimismPortal2 (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      name:
-        "OptimismPortal"
+        "OptimismPortal2"
      template:
-        "opstack/zircuit/OptimismPortal"
+        "opstack/OptimismPortal2"
      sourceHashes.1:
-        "0x75b3a40d24df23769d05a5f3bb0461a19038ca999e7d7a3bb9e1ea2579b405d6"
+        "0x3e7e2cb08ba995795937c9c2e8ea9d0e4d2e2de852f389055073384d5f79c59d"
      description:
-        "The main entry point to deposit funds from the host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a time defined by the eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4."
+        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame."
      values.$implementation:
-        "eth:0xF7209f5471628aC5f68FE4ae98Feb7f02E0f40Be"
+        "eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"
      values.$pastUpgrades.8:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.9:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0x2D778797049FE9259d947D1ED8e5442226dFB589"]]
      values.$pastUpgrades.10:
+        ["2026-08-04T13:48:35.000Z","0x3fb4739c3ce4edcab46b84c2438e7d1f86b85e7e57970a7eaf6b6de11dda6080",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.11:
+        ["2026-08-04T13:48:35.000Z","0x3fb4739c3ce4edcab46b84c2438e7d1f86b85e7e57970a7eaf6b6de11dda6080",["eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"]]
      values.$pastUpgrades.12:
+        ["2026-08-04T13:59:35.000Z","0xfb6124f237aaaccedd1f8d1298ae5f3b19871f7af18bd4c791a818487cc199de",["eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"]]
      values.$pastUpgrades.13:
+        ["2026-08-04T14:04:47.000Z","0xf7628d3121b7e3f4dcd11e06791a07e8ffa71753962baadc04c62944d412a006",["eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"]]
      values.$pastUpgrades.14:
+        ["2026-08-04T14:11:35.000Z","0xf7dd2207111f0f269b7cdfa8a7fa703b664585513bc113e0d2c8bc7ce9eb355f",["eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"]]
      values.$pastUpgrades.15:
+        ["2026-08-04T14:16:11.000Z","0xeb6b35d861c5b232c47bc0e604f0834975876f80181776e46cb486f7a398cf03",["eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"]]
      values.$upgradeCount:
-        8
+        16
      values.guardian:
-        "eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.l2Oracle:
-        "eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      values.resolverRegistry:
-        "eth:0x6c89104690452AD7e209f0ab72287C2561d5cF0E"
      values.superchainConfig:
-        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      values.version:
-        "2.2.0"
+        "5.1.1"
      values.anchorStateRegistry:
+        "eth:0x2613d77fFBE105CA861D526061dC3ef191E17051"
      values.disputeGameFactory:
+        "eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90"
      values.disputeGameFinalityDelaySeconds:
+        302400
      values.ethLockbox:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initVersion:
+        3
      values.proofMaturityDelaySeconds:
+        604800
      values.proxyAdmin:
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.RespectedGameString:
+        "PermissionedDisputeGame"
+++ severity: HIGH
      values.respectedGameType:
+        1
      values.respectedGameTypeUpdatedAt:
+        1785852695
      implementationNames.eth:0xF7209f5471628aC5f68FE4ae98Feb7f02E0f40Be:
-        "OptimismPortal"
      implementationNames.eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202:
+        "OptimismPortal2"
      fieldMeta:
+        {"respectedGameType":{"severity":"HIGH"},"paused":{"severity":"HIGH","description":"Whether the contract is paused or not. Determined by the SuperchainConfig contract PAUSED_SLOT. Here it pauses withdrawals. If this is paused, also the L1CrossDomainMessenger and ERC-20, ERC-721 deposits are paused."}}
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"0":"FaultDisputeGame","1":"PermissionedDisputeGame","8":"FaultDisputeGame","621":"AggregateVerifier","1337":"KailuaGame"}}]
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xe784f0244cc07b370089b601090cc4c3c7469c9fdd2a281bfa13b438c1b88e0d"
+        "0x1f2c13ad1144ce6548e578b834c33b0d65b1564aeb0d5c708ed4e7fb50535cc6"
      values.$implementation:
-        "eth:0xA5B66A9FBCE3d57dA2b3Bd764d0a05B95052f73F"
+        "eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"
      values.$pastUpgrades.2:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.3:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]]
      values.$pastUpgrades.4:
+        ["2026-08-04T13:40:47.000Z","0x2b72943b3cf73e5f4dade0cc6edd2f78bc2cb3f518df2872cf6fd69aea924cc0",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.5:
+        ["2026-08-04T13:40:47.000Z","0x2b72943b3cf73e5f4dade0cc6edd2f78bc2cb3f518df2872cf6fd69aea924cc0",["eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]]
      values.$pastUpgrades.6:
+        ["2026-08-04T13:59:35.000Z","0xfb6124f237aaaccedd1f8d1298ae5f3b19871f7af18bd4c791a818487cc199de",["eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"]]
      values.$pastUpgrades.7:
+        ["2026-08-04T14:04:47.000Z","0xf7628d3121b7e3f4dcd11e06791a07e8ffa71753962baadc04c62944d412a006",["eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"]]
      values.$pastUpgrades.8:
+        ["2026-08-04T14:11:35.000Z","0xf7dd2207111f0f269b7cdfa8a7fa703b664585513bc113e0d2c8bc7ce9eb355f",["eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"]]
      values.$pastUpgrades.9:
+        ["2026-08-04T14:16:11.000Z","0xeb6b35d861c5b232c47bc0e604f0834975876f80181776e46cb486f7a398cf03",["eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"]]
      values.$upgradeCount:
-        2
+        10
      values.superchainConfig:
-        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      values.version:
-        "2.4.0"
+        "2.11.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.systemConfig:
+        "eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      implementationNames.eth:0xA5B66A9FBCE3d57dA2b3Bd764d0a05B95052f73F:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0:
+        "L1CrossDomainMessenger"
    }
```

```diff
-   Status: DELETED
    contract Zircuit Multisig 2 (eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276) [GnosisSafe]
    +++ description: None
```

```diff
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x3773dd699ed2a94c92b617c9e76c0191f58b9de68e2605999d076e287869e165"
+        "0xaa1b3bedab4e63198240e9dea4503f0e615e4d18a545961c9f11b72143279fbc"
      values.$implementation:
-        "eth:0xaFD10586f3F2cB2aD34E8196563424a3a93EbE9F"
+        "eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"
      values.$pastUpgrades.4:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.5:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"]]
      values.$pastUpgrades.6:
+        ["2026-08-04T13:40:47.000Z","0x2b72943b3cf73e5f4dade0cc6edd2f78bc2cb3f518df2872cf6fd69aea924cc0",["eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]]
      values.$pastUpgrades.7:
+        ["2026-08-04T13:48:35.000Z","0x3fb4739c3ce4edcab46b84c2438e7d1f86b85e7e57970a7eaf6b6de11dda6080",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.8:
+        ["2026-08-04T13:48:35.000Z","0x3fb4739c3ce4edcab46b84c2438e7d1f86b85e7e57970a7eaf6b6de11dda6080",["eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]]
      values.$pastUpgrades.9:
+        ["2026-08-04T13:59:35.000Z","0xfb6124f237aaaccedd1f8d1298ae5f3b19871f7af18bd4c791a818487cc199de",["eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc"]]
      values.$pastUpgrades.10:
+        ["2026-08-04T14:04:47.000Z","0xf7628d3121b7e3f4dcd11e06791a07e8ffa71753962baadc04c62944d412a006",["eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"]]
      values.$pastUpgrades.11:
+        ["2026-08-04T14:11:35.000Z","0xf7dd2207111f0f269b7cdfa8a7fa703b664585513bc113e0d2c8bc7ce9eb355f",["eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"]]
      values.$pastUpgrades.12:
+        ["2026-08-04T14:16:11.000Z","0xeb6b35d861c5b232c47bc0e604f0834975876f80181776e46cb486f7a398cf03",["eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"]]
      values.$upgradeCount:
-        4
+        13
      values.basefeeScalar:
-        1368
+        7600
      values.batcherHash:
-        "eth:0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145"
+        "eth:0xCf8225801DF6Ef90aD3bc86808F574403A309de8"
      values.blobbasefeeScalar:
-        810949
+        862000
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
-        0
+        50
      values.eip1559Elasticity:
-        0
+        6
      values.L2_OUTPUT_ORACLE_SLOT:
-        "0xe52a667f71ec761b9b381c7b76ca9b852adf7e8905da0e0ad49986a0a6871815"
      values.l2OutputOracle:
-        "eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      values.minimumGasLimit:
-        7000000
+        21000000
      values.operatorFeeConstant:
-        360000000000
+        0
      values.operatorFeeScalar:
-        4200000000
+        0
      values.OSAKA_TX_MAX_GAS:
-        16777216
      values.owner:
-        "eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.resourceConfig.maxResourceLimit:
-        6000000
+        20000000
      values.resourceConfig._spacer:
-        8
      values.unsafeBlockSigner:
-        "eth:0xAE8f771E297AAbfDE7ff35a33FB6D558f4E0a679"
+        "eth:0x0037e8264020bF2B3e6f57B529e07347f76F2D55"
      values.version:
-        "1.12.0"
+        "3.11.0"
      values.daFootprintGasScalar:
+        0
      values.disputeGameFactory:
+        "eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90"
      values.getAddresses:
+        {"l1CrossDomainMessenger":"eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091","l1ERC721Bridge":"eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244","l1StandardBridge":"eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8","optimismPortal":"eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1","optimismMintableERC20Factory":"eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"}
      values.guardian:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.initVersion:
+        3
      values.l2ChainId:
+        48900
      values.maximumGasLimit:
+        500000000
      values.minBaseFee:
+        0
      values.paused:
+        false
      values.proxyAdmin:
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.superchainConfig:
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      implementationNames.eth:0xaFD10586f3F2cB2aD34E8196563424a3a93EbE9F:
-        "SystemConfig"
      implementationNames.eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED:
+        "SystemConfig"
    }
```

```diff
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      template:
-        "opstack/zircuit/L1StandardBridge"
+        "opstack/L1StandardBridge"
      sourceHashes.1:
-        "0x2324f7b9f352cb131178a3853eb2383e5c82923461c55e76d14c23fd231664f9"
+        "0xcacd38e7b52353ad3463da40b7e7a29b028f95500a82590d2b8f8ffd26b83f6d"
      description:
-        "The main entry point to deposit ERC20 tokens from the host chain to this chain. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a configurable time."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
      values.$implementation:
-        "eth:0x25DF2d6DDCa09C0f9Fce19373896be075F4f7d98"
+        "eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"
      values.$pastUpgrades.8:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.9:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"]]
      values.$pastUpgrades.10:
+        ["2026-08-04T13:40:47.000Z","0x2b72943b3cf73e5f4dade0cc6edd2f78bc2cb3f518df2872cf6fd69aea924cc0",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.11:
+        ["2026-08-04T13:40:47.000Z","0x2b72943b3cf73e5f4dade0cc6edd2f78bc2cb3f518df2872cf6fd69aea924cc0",["eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"]]
      values.$pastUpgrades.12:
+        ["2026-08-04T13:59:35.000Z","0xfb6124f237aaaccedd1f8d1298ae5f3b19871f7af18bd4c791a818487cc199de",["eth:0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6"]]
      values.$pastUpgrades.13:
+        ["2026-08-04T14:04:47.000Z","0xf7628d3121b7e3f4dcd11e06791a07e8ffa71753962baadc04c62944d412a006",["eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A"]]
      values.$pastUpgrades.14:
+        ["2026-08-04T14:11:35.000Z","0xf7dd2207111f0f269b7cdfa8a7fa703b664585513bc113e0d2c8bc7ce9eb355f",["eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb"]]
      values.$pastUpgrades.15:
+        ["2026-08-04T14:16:11.000Z","0xeb6b35d861c5b232c47bc0e604f0834975876f80181776e46cb486f7a398cf03",["eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"]]
      values.$upgradeCount:
-        8
+        16
      values.accessController:
-        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      values.superchainConfig:
-        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      values.version:
-        "2.3.0"
+        "2.8.0"
      values.initVersion:
+        3
      values.l2TokenBridge:
+        "eth:0x4200000000000000000000000000000000000010"
      values.proxyAdmin:
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.systemConfig:
+        "eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      implementationNames.eth:0x25DF2d6DDCa09C0f9Fce19373896be075F4f7d98:
-        "L1StandardBridge"
      implementationNames.eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A:
+        "L1StandardBridge"
    }
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
    contract ProxyAdmin (eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) [global/ProxyAdmin] {
    +++ description: None
      values.owner:
-        "eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      directlyReceivedPermissions.1:
+        {"permission":"upgrade","from":"eth:0x2613d77fFBE105CA861D526061dC3ef191E17051","role":"admin"}
      directlyReceivedPermissions.4:
-        {"permission":"upgrade","from":"eth:0x6c89104690452AD7e209f0ab72287C2561d5cF0E","role":"admin"}
      directlyReceivedPermissions.5.from:
-        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90"
      directlyReceivedPermissions.6.from:
-        "eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
+        "eth:0x798d82222eC87C6B76aeF659A490e1ab9f7f9162"
    }
```

```diff
-   Status: DELETED
    contract ResolverRegistry (eth:0x6c89104690452AD7e209f0ab72287C2561d5cF0E) [opstack/zircuit/ResolverRegistry]
    +++ description: Registers 'resolvers' which are allowed to supply authoritative data for blockchain balances to support escapes without merkle proofs from e.g. DeFi smart contracts on L2. A resolver can either be registered directly by the respective contract on L2 or by its deployer from L1, using deterministic deployment derivation.
```

```diff
-   Status: DELETED
    contract ZircuitSuperchainConfig (eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) [opstack/zircuit/SuperchainConfig]
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
```

```diff
-   Status: DELETED
    contract L2OutputOracle (eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4) [opstack/zircuit/L2OutputOracle_SP1_nokeepalive]
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition. Users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver.
```

```diff
    contract L1ERC721Bridge (eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xeebc391f228960e573a84b61884f39e3f4d64ad3a105cb7974f641c4a737954e"
+        "0x1f65fda230b6d0df44e466b06418b2e12a401ef82c07521ad18d2f4ae6c70fb2"
      values.$implementation:
-        "eth:0xDF129ECFc63Af454F62b69d03C0f0E21e69bcDAb"
+        "eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"
      values.$pastUpgrades.2:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.3:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"]]
      values.$pastUpgrades.4:
+        ["2026-08-04T13:40:47.000Z","0x2b72943b3cf73e5f4dade0cc6edd2f78bc2cb3f518df2872cf6fd69aea924cc0",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.5:
+        ["2026-08-04T13:40:47.000Z","0x2b72943b3cf73e5f4dade0cc6edd2f78bc2cb3f518df2872cf6fd69aea924cc0",["eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"]]
      values.$pastUpgrades.6:
+        ["2026-08-04T13:59:35.000Z","0xfb6124f237aaaccedd1f8d1298ae5f3b19871f7af18bd4c791a818487cc199de",["eth:0x276d3730f219f7ec22274f7263180b8452B46d47"]]
      values.$pastUpgrades.7:
+        ["2026-08-04T14:04:47.000Z","0xf7628d3121b7e3f4dcd11e06791a07e8ffa71753962baadc04c62944d412a006",["eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"]]
      values.$pastUpgrades.8:
+        ["2026-08-04T14:11:35.000Z","0xf7dd2207111f0f269b7cdfa8a7fa703b664585513bc113e0d2c8bc7ce9eb355f",["eth:0x7f1d12fB2911EB095278085f721e644C1f675696"]]
      values.$pastUpgrades.9:
+        ["2026-08-04T14:16:11.000Z","0xeb6b35d861c5b232c47bc0e604f0834975876f80181776e46cb486f7a398cf03",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$upgradeCount:
-        2
+        10
      values.superchainConfig:
-        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      values.version:
-        "2.2.0"
+        "2.9.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.systemConfig:
+        "eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      implementationNames.eth:0xDF129ECFc63Af454F62b69d03C0f0E21e69bcDAb:
-        "L1ERC721Bridge"
      implementationNames.eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9:
+        "L1ERC721Bridge"
    }
```

```diff
-   Status: DELETED
    contract SP1MockVerifierWithHash (eth:0xb4bd9A37998576C2FfD863b6dc9E0124021B8739) [N/A]
    +++ description: None
```

```diff
-   Status: DELETED
    contract Zircuit Multisig 1 (eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) [GnosisSafe]
    +++ description: None
```

```diff
    contract OptimismMintableERC20Factory (eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x8fa0103a7f0708fce3badff106e2d615501b3405658422802ee59b7d9f9e5472"
+        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
      values.$implementation:
-        "eth:0xf885DA6A3B4c93905b02f36f9a13680922A554b0"
+        "eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"
      values.$pastUpgrades.1:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.2:
+        ["2026-08-04T13:31:59.000Z","0xe697fe2a042f60a3fb3f835e122e209bab529a36fe66bfc77af79dbb1bebdfa4",["eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"]]
      values.$pastUpgrades.3:
+        ["2026-08-04T13:40:47.000Z","0x2b72943b3cf73e5f4dade0cc6edd2f78bc2cb3f518df2872cf6fd69aea924cc0",["eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"]]
      values.$pastUpgrades.4:
+        ["2026-08-04T13:59:35.000Z","0xfb6124f237aaaccedd1f8d1298ae5f3b19871f7af18bd4c791a818487cc199de",["eth:0x5493f4677A186f64805fe7317D6993ba4863988F"]]
      values.$pastUpgrades.5:
+        ["2026-08-04T14:16:11.000Z","0xeb6b35d861c5b232c47bc0e604f0834975876f80181776e46cb486f7a398cf03",["eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"]]
      values.$upgradeCount:
-        1
+        6
      values.version:
-        "1.9.0"
+        "1.10.2"
      implementationNames.eth:0xf885DA6A3B4c93905b02f36f9a13680922A554b0:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB:
+        "OptimismMintableERC20Factory"
    }
```

```diff
-   Status: DELETED
    contract SP1VerifierGateway (eth:0xf35A4088eA0231C44B9DB52D25c0E9E2fEe31f67) [succinct/SP1VerifierGateway]
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
    contract L1Block (zircuit:0x4200000000000000000000000000000000000015) [N/A] {
    +++ description: None
      template:
-        "opstack/Layer2/L1Block_depositExclusions"
      sourceHashes:
-        ["0x58e0fa3818df29fbb7de4e09a8c62f8952335a4ac32e30256ae72fd9681d7b50","0xbb69c5830d6e822e4bf9c51ad08b5ade53450cf808a5cabc8665f40e5c6d7c1a"]
      description:
-        "Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain. This version though also contains a storage slot for `depositExclusions`."
      values.$implementation:
-        "zircuit:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"
+        "zircuit:0xe95F7EdfB4cbf87eD14d94913448d89282513d66"
      values.$pastUpgrades.1:
+        ["2026-08-04T14:50:01.000Z","0xd89e381f4e17d7226144ae90c4efef010f4f085afb76b191add65dcf51aef089",["zircuit:0xe95F7EdfB4cbf87eD14d94913448d89282513d66"]]
      values.$upgradeCount:
-        1
+        2
      values.basefee:
-        129016686
      values.baseFeeScalar:
-        1368
      values.batcherHash:
-        "0x000000000000000000000000af1e4f6a47af647f87c0ec814d8032c4a4bff145"
      values.blobBaseFee:
-        6234620
      values.blobBaseFeeScalar:
-        810949
      values.depositExclusions:
-        "0x"
      values.DEPOSITOR_ACCOUNT:
-        "zircuit:0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001"
      values.hash:
-        "0x1cfd2189d2e946c9d3da809f0e22666602b7d2b84dcf08793f293371c9ad5f6a"
      values.l1FeeOverhead:
-        0
      values.l1FeeScalar:
-        0
      values.number:
-        25645265
      values.operatorFeeConstant:
-        360000000000
      values.operatorFeeScalar:
-        4200000000
      values.sequenceNumber:
-        5
      values.timestamp:
-        1785409595
      values.version:
-        "1.3.0"
      implementationNames.zircuit:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12:
-        "L1Block"
      implementationNames.zircuit:0xe95F7EdfB4cbf87eD14d94913448d89282513d66:
+        ""
      unverified:
+        true
    }
```

```diff
    contract ProxyAdmin (zircuit:0x4200000000000000000000000000000000000018) [global/ProxyAdmin] {
    +++ description: None
      values.owner:
-        "zircuit:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+        "zircuit:0x5b5A62275DF8c60A80D3a25FAeC5aA7De116b857"
    }
```

```diff
-   Status: DELETED
    contract GnosisSafe (zircuit:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry]
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
```

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0x2613d77fFBE105CA861D526061dC3ef191E17051) [opstack/AnchorStateRegistry_post13]
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x4F80B390aF3b49dda96134DA1ac905b05e816496) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (eth:0x6b9e81504e961a9CDf81A06e916720fb4c273e90) [opstack/DisputeGameFactory]
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x798d82222eC87C6B76aeF659A490e1ab9f7f9162) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin]
    +++ description: None
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  2688 +++++
 .../AnchorStateRegistry}/Proxy.p.sol               |  1090 +-
 .../Conduit Multisig 1}/GnosisSafe.sol             |     0
 .../Conduit Multisig 1}/GnosisSafeProxy.p.sol      |     0
 .../zircuit/.flat/DelayedWETH/DelayedWETH.sol      |  1080 ++
 .../DelayedWETH}/Proxy.p.sol                       |  1090 +-
 .../DisputeGameFactory/DisputeGameFactory.sol      |  2300 ++++
 .../DisputeGameFactory}/Proxy.p.sol                |  1090 +-
 .../GnosisSafe/GnosisSafe.sol => /dev/null         |  1026 --
 .../GnosisSafe/GnosisSafeProxy.p.sol => /dev/null  |    38 -
 .../L1Block/L1Block.sol => /dev/null               |   334 -
 .../L1CrossDomainMessenger.sol                     |  8093 +++++---------
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  7429 ++----------
 .../L1StandardBridge/L1StandardBridge.sol          | 11191 ++++---------------
 .../L2OutputOracle/L2OutputOracle.sol => /dev/null |  3938 -------
 /dev/null => ./src/projects/zircuit/.flat/MIPS.sol |  3274 ++++++
 .../OptimismMintableERC20Factory.sol               |  1715 ++-
 .../OptimismPortal/OptimismPortal.sol => /dev/null |  8377 --------------
 .../.flat/OptimismPortal2/OptimismPortal2.sol      |  5459 +++++++++
 .../OptimismPortal2}/Proxy.p.sol                   |     0
 .../zircuit/.flat/PermissionedDisputeGame.sol      |  5774 ++++++++++
 .../src/projects/zircuit/.flat/PreimageOracle.sol  |  1463 +++
 ...:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5.sol |   427 +
 .../ResolverRegistry.sol => /dev/null              |  8062 -------------
 .../SP1MockVerifierWithHash.sol => /dev/null       |    39 -
 .../dev/null                                       |  1402 ---
 .../dev/null                                       |   614 -
 .../SP1VerifierGateway.sol => /dev/null            |   329 -
 .../zircuit/.flat/SuperchainConfig/Proxy.p.sol     |  1389 +++
 .../.flat/SuperchainConfig/SuperchainConfig.sol    |   860 ++
 .../SystemConfig/SystemConfig.sol                  |  3732 ++++---
 .../Zircuit Multisig 2/GnosisSafe.sol => /dev/null |  1026 --
 .../GnosisSafeProxy.p.sol => /dev/null             |    38 -
 .../SuperchainConfig.sol => /dev/null              |  2988 -----
 34 files changed, 35476 insertions(+), 52879 deletions(-)
```

Generated with discovered.json: 0x0700c169cb352eae0d4617aff35db12cc105af4d

# Diff at Thu, 30 Jul 2026 11:09:17 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fb0b50e4a7f7900d17e186f908b2b3ca3e977527 block: 1780398934
- current timestamp: 1785409633

## Description

Zircuit Multisig 2 rotated one signer (`0x3880...8679` -> `0xf5B2...c1ae`); threshold remains 2/5.

## Watched changes

```diff
    contract Zircuit Multisig 2 (eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276) [GnosisSafe] {
    +++ description: None
      values.$members.4:
-        "eth:0x38809210f69ed6204E276d2Be6b15cd530698679"
+        "eth:0xf5B2C0bfA18561d5374EAcc5FFfA3E39B049c1ae"
    }
```

Generated with discovered.json: 0x81f4d916a419507347b3bf5b5e6f13b1191dae44

# Diff at Tue, 09 Jun 2026 12:43:41 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780398934
- current timestamp: 1780398934

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780398934 (main branch discovery), not current.

```diff
    contract Zircuit Multisig 2 (eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
      receivedPermissions.1.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.1.permission:
-        "guard"
+        "interact"
    }
```

```diff
    EOA  (eth:0x691b3588eB87E6163260650D3BB465883EB6A575) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.0.permission:
-        "propose"
+        "interact"
    }
```

```diff
    EOA  (eth:0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    contract Zircuit Multisig 1 (eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4","role":".challenger"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challenger"}
    }
```

Generated with discovered.json: 0x8478102b2d4545f0e125846711dbd69e3cf95997

# Diff at Tue, 02 Jun 2026 11:17:40 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1778832561
- current timestamp: 1780398934

## Description

Zircuit Multisig 1 rotated two signers (`$members[0]` and `$members[5]`).

## Watched changes

```diff
    contract Zircuit Multisig 1 (eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "eth:0xaAf347c2381369cA0bE97320413E3C04f8561f7e"
+        "eth:0xf1829C83C227d3cc30a4204B091A7865AbCD0419"
      values.$members.5:
-        "eth:0x38809210f69ed6204E276d2Be6b15cd530698679"
+        "eth:0xf5B2C0bfA18561d5374EAcc5FFfA3E39B049c1ae"
    }
```

```diff
    contract GnosisSafe (zircuit:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "zircuit:0xaAf347c2381369cA0bE97320413E3C04f8561f7e"
+        "zircuit:0xf1829C83C227d3cc30a4204B091A7865AbCD0419"
      values.$members.5:
-        "zircuit:0x38809210f69ed6204E276d2Be6b15cd530698679"
+        "zircuit:0xf5B2C0bfA18561d5374EAcc5FFfA3E39B049c1ae"
    }
```

Generated with discovered.json: 0xfa7162f8776a16ee0e8d98b4e93602de9d628078

# Diff at Fri, 08 May 2026 07:52:51 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1774433075
- current timestamp: 1774433075

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1774433075 (main branch discovery), not current.

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      sourceHashes.0:
-        "0x3ffef9f4f4cd24743e4612a4c1011ca13c0b983c52bbe8f4a6d40a58e5eeae42"
+        "0x2844ea9f19c8d87b0e033bd0b25983f2503dcc86aceaacbf4785f0f2507f2278"
    }
```

```diff
    contract OptimismPortal (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) [opstack/zircuit/OptimismPortal] {
    +++ description: The main entry point to deposit funds from the host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a time defined by the eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4.
      sourceHashes.1:
-        "0xc4abdb5610f10d943d33cff714f0c98807bd0f37828f9b5b32a0874a2f192ce6"
+        "0x75b3a40d24df23769d05a5f3bb0461a19038ca999e7d7a3bb9e1ea2579b405d6"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x931681cb03b7ea6b4521cf57be98c5303f045f088c4cb9e282b889be911da623"
+        "0xe784f0244cc07b370089b601090cc4c3c7469c9fdd2a281bfa13b438c1b88e0d"
    }
```

```diff
    contract Zircuit Multisig 2 (eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xe99a7b3921e19ba67802b943b31b611bea7fa413649085f55e087689879522d5"
+        "0x3773dd699ed2a94c92b617c9e76c0191f58b9de68e2605999d076e287869e165"
    }
```

```diff
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) [opstack/zircuit/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from the host chain to this chain. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a configurable time.
      sourceHashes.1:
-        "0x9733115edac1c0966aa238bb30a01bdd75f6a36d3a16307293cbcae2925923d0"
+        "0x2324f7b9f352cb131178a3853eb2383e5c82923461c55e76d14c23fd231664f9"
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
    contract ResolverRegistry (eth:0x6c89104690452AD7e209f0ab72287C2561d5cF0E) [opstack/zircuit/ResolverRegistry] {
    +++ description: Registers 'resolvers' which are allowed to supply authoritative data for blockchain balances to support escapes without merkle proofs from e.g. DeFi smart contracts on L2. A resolver can either be registered directly by the respective contract on L2 or by its deployer from L1, using deterministic deployment derivation.
      sourceHashes.1:
-        "0xaf3dfb2d731a0031df7fce45e164a2730f66ed2997bc3081932341a0ad0f2155"
+        "0xa781dfe2c622536e8fa033f7e336138e31604047d1878413a20a26159756eaac"
    }
```

```diff
    contract ZircuitSuperchainConfig (eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) [opstack/zircuit/SuperchainConfig] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      sourceHashes.1:
-        "0xf69fa98cc18afd5754767df58a79532b52dab119b14df252fbea558da850139a"
+        "0x0932693430b6f2f9a9491712c6e5fb55fc19c93b51a8b428e62723ccfa16eeaa"
    }
```

```diff
    contract L1ERC20TokenBridge (eth:0x912C7271a6A3622dfb8B218eb46a6122aB046C79) [lido/L1ERC20TokenBridge] {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      sourceHashes.1:
-        "0xc4b0423b7d0fcada3862027e805c2fc79676feb6f4bc3978e5a86b390bfd7be3"
+        "0x40e05a5687c31241ba914eeb7831d870e410c699c2cc59094759947e8d4148fa"
    }
```

```diff
    contract L2OutputOracle (eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4) [opstack/zircuit/L2OutputOracle_SP1_nokeepalive] {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition. Users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver.
      sourceHashes.1:
-        "0x84bf4755b102b4cd8d19384ef5bfaddf44ffd1503ed4c898b67a9911fefea750"
+        "0xc4a61a213a524b17934b612466862d12315681380db687d2fe88a13f14212e5b"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x937e394859daaa4d66de4cbe3e6770d80adf639ecc5d3394774676870cda8d62"
+        "0xeebc391f228960e573a84b61884f39e3f4d64ad3a105cb7974f641c4a737954e"
    }
```

```diff
    contract Zircuit Multisig 1 (eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0xae58fedc9cba4efd31498542acf99901aec1544412fb8cf69fa5c7e804602cc7"
+        "0x8fa0103a7f0708fce3badff106e2d615501b3405658422802ee59b7d9f9e5472"
    }
```

```diff
    contract SP1VerifierGateway (eth:0xf35A4088eA0231C44B9DB52D25c0E9E2fEe31f67) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      sourceHashes.0:
-        "0xae43138d235a7d6bdc28d5f7a1d652c8b9faecc9208b0f4c21490db6c906fa6c"
+        "0x6e5186db929ab276fbc16326aa21a26c619ba0bed06534c468cd6db0c79316b1"
    }
```

```diff
    contract GnosisSafe (zircuit:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

Generated with discovered.json: 0x587cad2c9cb8f612a96fab88224b7ad04e5f39a6

# Diff at Tue, 05 May 2026 10:23:58 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1774433075
- current timestamp: 1774433075

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1774433075 (main branch discovery), not current.

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
+        "eth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract OptimismPortal (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from the host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a time defined by the eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4.
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
    }
```

```diff
    contract Zircuit Multisig 2 (eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
    }
```

```diff
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
    }
```

```diff
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from the host chain to this chain. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a configurable time.
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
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
    contract ProxyAdmin (eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
    }
```

```diff
    contract ResolverRegistry (eth:0x6c89104690452AD7e209f0ab72287C2561d5cF0E) {
    +++ description: Registers 'resolvers' which are allowed to supply authoritative data for blockchain balances to support escapes without merkle proofs from e.g. DeFi smart contracts on L2. A resolver can either be registered directly by the respective contract on L2 or by its deployer from L1, using deterministic deployment derivation.
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
    }
```

```diff
    contract ZircuitSuperchainConfig (eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
    }
```

```diff
    contract L1ERC20TokenBridge (eth:0x912C7271a6A3622dfb8B218eb46a6122aB046C79) {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      deployerAddress:
+        "eth:0xbeb4E7EE8961E54bfeA26114599674C30F6885Db"
    }
```

```diff
    contract L2OutputOracle (eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition. Users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver.
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
    }
```

```diff
    contract SP1MockVerifierWithHash (eth:0xb4bd9A37998576C2FfD863b6dc9E0124021B8739) {
    +++ description: None
      deployerAddress:
+        "eth:0x83701e3cbbDc9BfBd7A4fcf4Fd1c82935E31bB5a"
    }
```

```diff
    contract Zircuit Multisig 1 (eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0xc66b1986274a1BE7162BE045A0546A57414b6989"
    }
```

```diff
    contract SP1VerifierGateway (eth:0xf35A4088eA0231C44B9DB52D25c0E9E2fEe31f67) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      deployerAddress:
+        "eth:0x83701e3cbbDc9BfBd7A4fcf4Fd1c82935E31bB5a"
    }
```

Generated with discovered.json: 0x6fad9fb6fea75857be741e6a6b8934580161aab8

# Diff at Wed, 25 Mar 2026 10:06:05 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5f335de80b3c24849b3bcc1271bae84dc6e931f7 block: 1772198396
- current timestamp: 1774433075

## Description

L2OutputOracle was upgraded twice in the same transaction. The proposer address was changed from 0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65 to 0x691b3588eB87E6163260650D3BB465883EB6A575.

## Watched changes

```diff
    contract L2OutputOracle (eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition. Users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver.
      values.$pastUpgrades.9:
+        ["2026-03-19T11:32:11.000Z","0xde1731a6499e91bf3c8d7b575fc6b5e8b92966625ed4f890142c94d8de15ab5a",["eth:0xB0790b9d22F92131e9E8D46F5b0f99ab88C3a21d"]]
      values.$pastUpgrades.10:
+        ["2026-03-19T11:32:11.000Z","0xde1731a6499e91bf3c8d7b575fc6b5e8b92966625ed4f890142c94d8de15ab5a",["eth:0x5E66C2820666f4Fb490d2D2edE4dCB0E46CD03C6"]]
      values.$upgradeCount:
-        9
+        11
+++ severity: HIGH
      values.proposer:
-        "eth:0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65"
+        "eth:0x691b3588eB87E6163260650D3BB465883EB6A575"
      values.PROPOSER:
-        "eth:0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65"
+        "eth:0x691b3588eB87E6163260650D3BB465883EB6A575"
    }
```

Generated with discovered.json: 0x99bc05a34034b85bf55816c233df3da49516af96

# Diff at Fri, 27 Feb 2026 14:17:19 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@17ff9ba367ef55b34e16f082bde7902f4760911e block: 1770993167
- current timestamp: 1772198396

## Description

SP1MockVerifierWithHash (a no-op verifier that accepts all proofs) was added to the SP1VerifierGateway with selector 0xffffffff. Proof verification can be bypassed by the proposer via this selector; safety then depends on challenger intervention before finalization. The mock verifier's `verifyProof` function has an empty body with comment `// accept everything`. Diff with a real verifier: https://disco.l2beat.com/diff/eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5/eth:0xb4bd9A37998576C2FfD863b6dc9E0124021B8739

## Watched changes

```diff
    contract SP1VerifierGateway (eth:0xf35A4088eA0231C44B9DB52D25c0E9E2fEe31f67) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
      values.activeVerifiers.2:
+        {"selector":"0xffffffff","verifier":"eth:0xb4bd9A37998576C2FfD863b6dc9E0124021B8739"}
+++ description: All verifiers that were ever routed to by this gateway.
      values.allVerifiers.2:
+        {"selector":"0xffffffff","verifier":"eth:0xb4bd9A37998576C2FfD863b6dc9E0124021B8739"}
    }
```

```diff
+   Status: CREATED
    contract SP1MockVerifierWithHash (eth:0xb4bd9A37998576C2FfD863b6dc9E0124021B8739)
    +++ description: None
```

## Source code changes

```diff
.../zircuit/.flat/SP1MockVerifierWithHash.sol      | 33 ++++++++++++++++++++++
 1 file changed, 33 insertions(+)
```

Generated with discovered.json: 0x855aa2ce97914efd8c549ddee879ed7c81603872

# Diff at Fri, 13 Feb 2026 15:26:02 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@e1a04313e06de62db68bde894bcda2e7a6630a45 block: 1764934764
- current timestamp: 1770993167

## Description

Zircuit Multisig 1 signer rotation: 3 signers removed, 3 replaced. Threshold reduced from 6/8 (75%) to 4/6 (67%). Same change reflected on both Ethereum and Zircuit chain instances of the multisig.

## Watched changes

```diff
    contract Zircuit Multisig 1 (eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      values.$members.0:
-        "eth:0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
      values.$members.1:
-        "eth:0xf5B2C0bfA18561d5374EAcc5FFfA3E39B049c1ae"
      values.$members.2:
-        "eth:0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
+        "eth:0xaAf347c2381369cA0bE97320413E3C04f8561f7e"
      values.$members.3:
-        "eth:0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
+        "eth:0xa65e20D8CB0598A1060e8359B07Ef846C3E12750"
      values.$members.4:
-        "eth:0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
+        "eth:0xf715F6E706dB2765DdD6140a4C654EBa13be1382"
      values.$threshold:
-        6
+        4
      values.multisigThreshold:
-        "6 of 8 (75%)"
+        "4 of 6 (67%)"
    }
```

```diff
    contract GnosisSafe (zircuit:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      values.$members.0:
-        "zircuit:0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
      values.$members.1:
-        "zircuit:0xf5B2C0bfA18561d5374EAcc5FFfA3E39B049c1ae"
      values.$members.2:
-        "zircuit:0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
+        "zircuit:0xaAf347c2381369cA0bE97320413E3C04f8561f7e"
      values.$members.3:
-        "zircuit:0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
+        "zircuit:0xa65e20D8CB0598A1060e8359B07Ef846C3E12750"
      values.$members.4:
-        "zircuit:0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
+        "zircuit:0xf715F6E706dB2765DdD6140a4C654EBa13be1382"
      values.$threshold:
-        6
+        4
      values.multisigThreshold:
-        "6 of 8 (75%)"
+        "4 of 6 (67%)"
    }
```

Generated with discovered.json: 0x497fdfebac80750e1dc32df0133bc0b45970b152

# Diff at Fri, 05 Dec 2025 11:41:25 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1edf3e71cea32596658a3ea017cea9df6408b77c block: 1764059552
- current timestamp: 1764934764

## Description

Increased operator fee.

## Watched changes

```diff
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.operatorFeeConstant:
-        23225000000
+        360000000000
    }
```

```diff
    contract L1Block (zircuit:0x4200000000000000000000000000000000000015) {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain. This version though also contains a storage slot for `depositExclusions`.
      values.operatorFeeConstant:
-        23225000000
+        360000000000
    }
```

Generated with discovered.json: 0xb5b10a1a3360039ef2bc5811fe1fa5ffb645f5e2

# Diff at Tue, 25 Nov 2025 08:34:20 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9d494505416f16cb69e5d5ecc74d3b29fe31d596 block: 1762276375
- current timestamp: 1764059552

## Description

minor upgrade for fusaka changes and cleanup of the bootstrapv2 functions + removal of the 'keepalive' proof circumvention:

SystemConfig: https://disco.l2beat.com/diff/eth:0x83085450544c3F360a40720859EbB1bfd311584D/eth:0xaFD10586f3F2cB2aD34E8196563424a3a93EbE9F

L1StandardBridge: https://disco.l2beat.com/diff/eth:0xFF30d6E9acecc919e4E9e1A2e67980ee44Df6Ebb/eth:0x25DF2d6DDCa09C0f9Fce19373896be075F4f7d98

L2OutputOracle: https://disco.l2beat.com/diff/eth:0x6AB82bb139383BB758348fBb81EdA57458e59f65/eth:0x5E66C2820666f4Fb490d2D2edE4dCB0E46CD03C6
- keepalive removed
- aggregationvkey changed to `0x0050b72e60cf8aef095d5718413fd32e1c18d0e54ebc4b9f560cf1cd93dd2605`

## Watched changes

```diff
    contract SystemConfig (eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x55baff01a4d31b7dd4257fdb3509fffb44fb2fcc634cb987ae812f322bde0fcf"
+        "0xe99a7b3921e19ba67802b943b31b611bea7fa413649085f55e087689879522d5"
      values.$implementation:
-        "eth:0x83085450544c3F360a40720859EbB1bfd311584D"
+        "eth:0xaFD10586f3F2cB2aD34E8196563424a3a93EbE9F"
      values.$pastUpgrades.3:
+        ["2025-11-24T20:55:47.000Z","0x7e05b5e49355a8b5e46139a79cae4374dc441b3f53adabd248a2851997e45323",["eth:0xaFD10586f3F2cB2aD34E8196563424a3a93EbE9F"]]
      values.$upgradeCount:
-        3
+        4
      values.OSAKA_TX_MAX_GAS:
+        16777216
      implementationNames.eth:0x83085450544c3F360a40720859EbB1bfd311584D:
-        "SystemConfig"
      implementationNames.eth:0xaFD10586f3F2cB2aD34E8196563424a3a93EbE9F:
+        "SystemConfig"
    }
```

```diff
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from the host chain to this chain. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a configurable time.
      sourceHashes.1:
-        "0x2ffe3729df0a4fa39ab88f1451d7d0023e7f6d680f4a8d025a68111673392470"
+        "0x9733115edac1c0966aa238bb30a01bdd75f6a36d3a16307293cbcae2925923d0"
      values.$implementation:
-        "eth:0xFF30d6E9acecc919e4E9e1A2e67980ee44Df6Ebb"
+        "eth:0x25DF2d6DDCa09C0f9Fce19373896be075F4f7d98"
      values.$pastUpgrades.7:
+        ["2025-11-24T20:55:47.000Z","0x7e05b5e49355a8b5e46139a79cae4374dc441b3f53adabd248a2851997e45323",["eth:0x25DF2d6DDCa09C0f9Fce19373896be075F4f7d98"]]
      values.$upgradeCount:
-        7
+        8
      implementationNames.eth:0xFF30d6E9acecc919e4E9e1A2e67980ee44Df6Ebb:
-        "L1StandardBridge"
      implementationNames.eth:0x25DF2d6DDCa09C0f9Fce19373896be075F4f7d98:
+        "L1StandardBridge"
    }
```

```diff
    contract ProxyAdmin (eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      directlyReceivedPermissions.8:
-        {"permission":"upgrade","from":"eth:0xC25D093D3A3f58952252D2e763BEAF2559dc9737","role":"admin"}
    }
```

```diff
    contract L2OutputOracle (eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition. Users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver.
      template:
-        "opstack/zircuit/L2OutputOracle_SP1"
+        "opstack/zircuit/L2OutputOracle_SP1_nokeepalive"
      sourceHashes.1:
-        "0x409b9567c50661b673c0f84e9b8ed470f1ca48bc04fb1c8d09f8cac545e82cf8"
+        "0x84bf4755b102b4cd8d19384ef5bfaddf44ffd1503ed4c898b67a9911fefea750"
      description:
-        "Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition. If allowBootstrapKeepalive is set to true (currently false), then this contract accepts a state root without proof if the operator has not updated the state in 4h. Users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver."
+        "Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition. Users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver."
      values.$implementation:
-        "eth:0x6AB82bb139383BB758348fBb81EdA57458e59f65"
+        "eth:0x5E66C2820666f4Fb490d2D2edE4dCB0E46CD03C6"
      values.$pastUpgrades.7:
+        ["2025-11-24T20:55:47.000Z","0x7e05b5e49355a8b5e46139a79cae4374dc441b3f53adabd248a2851997e45323",["eth:0x3311fee5e49F6c6549d58e266338E46e777b4872"]]
      values.$pastUpgrades.8:
+        ["2025-11-24T23:38:35.000Z","0x284701d1524b8a7166ba82ea47dc77604122182f0a94ff1f24f85d8eb41b7016",["eth:0x5E66C2820666f4Fb490d2D2edE4dCB0E46CD03C6"]]
      values.$upgradeCount:
-        7
+        9
      values.aggregationVkey:
-        "0x008adbf6e7ba087ac0b05572c938b7707400d7b41318efcbc1d7ffbbbed50452"
+        "0x0050b72e60cf8aef095d5718413fd32e1c18d0e54ebc4b9f560cf1cd93dd2605"
+++ severity: HIGH
      values.allowBootstrapKeepalive:
-        false
      values.rangeVkeyCommitment:
-        "0x40bc0563112dcc6868037ea0445916342df200ec0152bf7b4c2cca1d640fdaa3"
+        "0x04415a0d46de8b145eb5056969fa3b5900c3c23a21cb3feb2bdcb8da752de7a1"
      values.rollupConfigHash:
-        "0x4443cede364fd50e63d976126c720d4b12b9a608e1005e42f95d619b552a913c"
+        "0x276a52b0a54d364177f8ad6dc069bd5801791dcd5cf5c5d237edbe2541e1bac4"
      values.verifierV2:
-        "eth:0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
      values.version:
-        "3.0.0"
+        "3.1.0"
      values.withdrawalKeepalivePeriodSeconds:
-        14400
      values.withdrawalKeepalivePeriodSecondsFmt:
-        "4h"
      implementationNames.eth:0x6AB82bb139383BB758348fBb81EdA57458e59f65:
-        "L2OutputOracle"
      implementationNames.eth:0x5E66C2820666f4Fb490d2D2edE4dCB0E46CD03C6:
+        "L2OutputOracle"
    }
```

```diff
-   Status: DELETED
    contract VerifierV2 (eth:0xC25D093D3A3f58952252D2e763BEAF2559dc9737)
    +++ description: ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. The verifier is now unused as the project migrated to SP1.
```

```diff
    contract Zircuit Multisig 1 (eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      receivedPermissions.11:
-        {"permission":"upgrade","from":"eth:0xC25D093D3A3f58952252D2e763BEAF2559dc9737","role":"admin","via":[{"address":"eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
    }
```

```diff
    contract SP1VerifierGateway (eth:0xf35A4088eA0231C44B9DB52D25c0E9E2fEe31f67) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
      values.activeVerifiers.1:
+        {"selector":"0xd4e8ecd2","verifier":"eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"}
+++ description: All verifiers that were ever routed to by this gateway.
      values.allVerifiers.1:
+        {"selector":"0xd4e8ecd2","verifier":"eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"}
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

## Source code changes

```diff
.../L1StandardBridge/L1StandardBridge.sol          |   45 +-
 .../L2OutputOracle/L2OutputOracle.sol              |  390 +---
 ...:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459.sol | 1396 +++++++++++++
 ...0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5.sol} |    0
 .../SystemConfig/SystemConfig.sol                  |    6 +
 .../VerifierV2/Proxy.p.sol => /dev/null            |  201 --
 .../VerifierV2/VerifierV2.sol => /dev/null         | 2173 --------------------
 7 files changed, 1543 insertions(+), 2668 deletions(-)
```

Generated with discovered.json: 0x2046474c87cb86a7c7c9d3f8682fb6192278dcf1

# Diff at Fri, 14 Nov 2025 10:08:40 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@5bc62913a02c984746277cc77b068de667a31c5c block: 1762276375
- current timestamp: 1762276375

## Description

Discovery rerun on the same block number with only config-related changes: updated L2OutputOracle description.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762276375 (main branch discovery), not current.

```diff
    contract L2OutputOracle (eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition. If allowBootstrapKeepalive is set to true (currently false), then this contract accepts a state root without proof if the operator has not updated the state in 4h. Users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver.
      description:
-        "Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h. Additionally, users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver."
+        "Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition. If allowBootstrapKeepalive is set to true (currently false), then this contract accepts a state root without proof if the operator has not updated the state in 4h. Users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver."
      fieldMeta.allowBootstrapKeepalive:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x190130439109a53a8f289265895685b4fe65d0bd

# Diff at Wed, 05 Nov 2025 12:48:24 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bc0ecd2e43db8badee0981759f26dbc0b38299e3 block: 1762276375
- current timestamp: 1762276375

## Description

Libraries are opt-in

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762276375 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from the host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a time defined by the eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4.
      values.$libraries:
-        ["eth:0xB60F4a5964A6d332D1780FEDEfd339cF6B021bb7"]
    }
```

```diff
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from the host chain to this chain. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a configurable time.
      values.$libraries:
-        ["eth:0xdE12436E4eA89262D7daB924c30CB4E2fD6Ac46F"]
    }
```

```diff
    contract ResolverRegistry (eth:0x6c89104690452AD7e209f0ab72287C2561d5cF0E) {
    +++ description: Registers 'resolvers' which are allowed to supply authoritative data for blockchain balances to support escapes without merkle proofs from e.g. DeFi smart contracts on L2. A resolver can either be registered directly by the respective contract on L2 or by its deployer from L1, using deterministic deployment derivation.
      values.$libraries:
-        ["eth:0xdE12436E4eA89262D7daB924c30CB4E2fD6Ac46F"]
    }
```

```diff
    contract ZircuitSuperchainConfig (eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      values.$libraries:
-        ["eth:0xdE12436E4eA89262D7daB924c30CB4E2fD6Ac46F"]
    }
```

```diff
-   Status: DELETED
    contract StateVerifier (eth:0xB60F4a5964A6d332D1780FEDEfd339cF6B021bb7)
    +++ description: None
```

```diff
-   Status: DELETED
    contract StateVerifier (eth:0xdE12436E4eA89262D7daB924c30CB4E2fD6Ac46F)
    +++ description: None
```

Generated with discovered.json: 0xb90c9c95e5c5a84c0a87b5246e16cc27a0b2699d

# Diff at Tue, 04 Nov 2025 17:14:37 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@247fa0b26d8d13bf9c509f1c360df6ee053d13ee block: 1761757805
- current timestamp: 1762276375

## Description

msig changes.

## Watched changes

```diff
    contract Zircuit Multisig 1 (eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      values.$members.1:
-        "eth:0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
+        "eth:0xf5B2C0bfA18561d5374EAcc5FFfA3E39B049c1ae"
    }
```

```diff
    contract GnosisSafe (zircuit:0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      values.$members.1:
-        "zircuit:0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
+        "zircuit:0xf5B2C0bfA18561d5374EAcc5FFfA3E39B049c1ae"
    }
```

Generated with discovered.json: 0x80b750e3deb7f81abc83ce979443df3d13b3d0c3

# Diff at Fri, 31 Oct 2025 11:50:25 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@68f3981f1586af86667332178b61f6953b1bd153 block: 1761757805
- current timestamp: 1761757805

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1761757805 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from the host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a time defined by the eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4.
      values.$libraries:
+        ["eth:0xB60F4a5964A6d332D1780FEDEfd339cF6B021bb7"]
    }
```

```diff
    contract L1StandardBridge (eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from the host chain to this chain. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a configurable time.
      values.$libraries:
+        ["eth:0xdE12436E4eA89262D7daB924c30CB4E2fD6Ac46F"]
    }
```

```diff
    contract ResolverRegistry (eth:0x6c89104690452AD7e209f0ab72287C2561d5cF0E) {
    +++ description: Registers 'resolvers' which are allowed to supply authoritative data for blockchain balances to support escapes without merkle proofs from e.g. DeFi smart contracts on L2. A resolver can either be registered directly by the respective contract on L2 or by its deployer from L1, using deterministic deployment derivation.
      values.$libraries:
+        ["eth:0xdE12436E4eA89262D7daB924c30CB4E2fD6Ac46F"]
    }
```

```diff
    contract ZircuitSuperchainConfig (eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      values.$libraries:
+        ["eth:0xdE12436E4eA89262D7daB924c30CB4E2fD6Ac46F"]
    }
```

```diff
+   Status: CREATED
    contract StateVerifier (eth:0xB60F4a5964A6d332D1780FEDEfd339cF6B021bb7)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StateVerifier (eth:0xdE12436E4eA89262D7daB924c30CB4E2fD6Ac46F)
    +++ description: None
```

Generated with discovered.json: 0xe254fc7aded356a287dff310824a9b383cf76ac4

# Diff at Wed, 29 Oct 2025 17:11:43 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@cd3acb30978545d875852451e86e15a019f3b00a block: 1759756433
- current timestamp: 1761757805

## Description

removed the actor that can pause withdrawals (but not unpause them). the admin msig can still pause.

## Watched changes

```diff
    contract ZircuitSuperchainConfig (eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      values.accessControl.MONITOR_ROLE.members.0:
-        "eth:0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"
      values.monitorAC.0:
-        "eth:0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"
    }
```

Generated with discovered.json: 0xeee1cb88f407f80dd40d299d898e0fb049e169aa

# Diff at Mon, 06 Oct 2025 13:15:55 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e58bd9f0913161b35e2a2c65f233464591d4f28b block: 1758795594
- current timestamp: 1759756433

## Description

Config: formatSeconds change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758795594 (main branch discovery), not current.

```diff
    contract L2OutputOracle (eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h. Additionally, users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver.
      description:
-        "Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h. Additionally, users can 'escape' their funds after 30d of no state updates by supplying merkle proofs or using a resolver."
+        "Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h. Additionally, users can 'escape' their funds after 1mo of no state updates by supplying merkle proofs or using a resolver."
      values.timeLimitOutputRootSubmissionSecondsFmt:
-        "30d"
+        "1mo"
    }
```

Generated with discovered.json: 0xf4401355c7bb0c0970ef5845c5d4e6f282b0c898

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xbaa4677fb74699d2176e39f19cc4eb06e040a3a0

# Diff at Fri, 29 Aug 2025 07:19:13 GMT:

- chain: zircuit
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@e68cba094085f7ab7e642304a942701f260f19fb block: 1756216503
- current timestamp: 1756451851

## Description

Increased L2 fees by adding a constant and a scalar.

## Watched changes

```diff
    contract L1Block (0x4200000000000000000000000000000000000015) {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain. This version though also contains a storage slot for `depositExclusions`.
      values.operatorFeeConstant:
-        0
+        23225000000
      values.operatorFeeScalar:
-        0
+        4200000000
    }
```

Generated with discovered.json: 0x99d75e1ddf2eb52ee3bc2bc62b9dacbcf05b4d1a

# Diff at Fri, 29 Aug 2025 07:19:10 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@e68cba094085f7ab7e642304a942701f260f19fb block: 1756216503
- current timestamp: 1756451851

## Description

Updated fee parameters.

## Watched changes

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.operatorFeeConstant:
-        0
+        23225000000
      values.operatorFeeScalar:
-        0
+        4200000000
    }
```

Generated with discovered.json: 0x3abb85b5b9bd5c27d49020755a9731acfb98a761

# Diff at Tue, 26 Aug 2025 13:58:36 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@e10932be0db538f3a760bbc29232375f08915af7 block: 1756120933
- current timestamp: 1756216503

## Description

Zircuit started posting SP1 proofs and the old verifier is now impossible to be used, even though it is still there.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756120933 (main branch discovery), not current.

```diff
    contract VerifierV2 (0xC25D093D3A3f58952252D2e763BEAF2559dc9737) {
    +++ description: ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. The verifier is now unused as the project migrated to SP1.
      description:
-        "ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. Core of the proof system."
+        "ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. The verifier is now unused as the project migrated to SP1."
      category.name:
-        "Local Infrastructure"
+        "Spam"
      category.priority:
-        5
+        -1
    }
```

Generated with discovered.json: 0x60582163e2d99029023a3267e79fbd37e734cf24

# Diff at Mon, 25 Aug 2025 13:11:34 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@ad220cb66b2845d84a69889aeb34f71bc5a0a6b0 block: 1754567136
- current timestamp: 1756120933

## Description

- [SystemConfig](https://disco.l2beat.com/diff/eth:0x795277B6aD8778E27aa70813157134cfC4a4D446/eth:0x83085450544c3F360a40720859EbB1bfd311584D): added a `setEIP1559Params` function to update denominator and elasticity params.
- [OptimismPortal](https://disco.l2beat.com/diff/eth:0xA0A36095A2258568759fb41CAE4934BBd2d04E26/eth:0xF7209f5471628aC5f68FE4ae98Feb7f02E0f40Be): additional check in `proveWithdrawalTransaction`, nothing significant. Ignore changes related to interfaces.
- [L2OutputOracle](https://disco.l2beat.com/diff/eth:0xb82E8B7B3a93290EE38dB201686AbDc9FDF6A315/eth:0x6AB82bb139383BB758348fBb81EdA57458e59f65): biggest change as it now supports SP1, but it is currently not used. A check has been added to the .ts file to detect when it gets used.

## Watched changes

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from the host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a time defined by the eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4.
      sourceHashes.1:
-        "0xb800094cbe5da9b7c7fb14d9f851fabc0adb88151044c80334d6c6f9cc27cc4b"
+        "0xc4abdb5610f10d943d33cff714f0c98807bd0f37828f9b5b32a0874a2f192ce6"
      values.$implementation:
-        "eth:0xA0A36095A2258568759fb41CAE4934BBd2d04E26"
+        "eth:0xF7209f5471628aC5f68FE4ae98Feb7f02E0f40Be"
      values.$pastUpgrades.7:
+        ["2025-08-22T22:25:59.000Z","0x1d729201879e9035259d12fc58020a8f4dd1cb7c6972f915a6fcef15f89756d6",["eth:0xF7209f5471628aC5f68FE4ae98Feb7f02E0f40Be"]]
      values.$upgradeCount:
-        7
+        8
      implementationNames.eth:0xA0A36095A2258568759fb41CAE4934BBd2d04E26:
-        "OptimismPortal"
      implementationNames.eth:0xF7209f5471628aC5f68FE4ae98Feb7f02E0f40Be:
+        "OptimismPortal"
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x889638b8fe1fe5acdc9fc63605747e530d07ef7a0e81c151b0e3f546c24adef9"
+        "0x55baff01a4d31b7dd4257fdb3509fffb44fb2fcc634cb987ae812f322bde0fcf"
      values.$implementation:
-        "eth:0x795277B6aD8778E27aa70813157134cfC4a4D446"
+        "eth:0x83085450544c3F360a40720859EbB1bfd311584D"
      values.$pastUpgrades.2:
+        ["2025-08-22T22:25:59.000Z","0x1d729201879e9035259d12fc58020a8f4dd1cb7c6972f915a6fcef15f89756d6",["eth:0x83085450544c3F360a40720859EbB1bfd311584D"]]
      values.$upgradeCount:
-        2
+        3
      values.resourceConfig.maxTransactionLimit:
-        8
      values.resourceConfig._spacer:
+        8
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
+        0
      values.eip1559Elasticity:
+        0
      implementationNames.eth:0x795277B6aD8778E27aa70813157134cfC4a4D446:
-        "SystemConfig"
      implementationNames.eth:0x83085450544c3F360a40720859EbB1bfd311584D:
+        "SystemConfig"
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      directlyReceivedPermissions.4:
-        {"permission":"upgrade","from":"eth:0x6BCe7408c0781dcE7b71494274302D4b75a1447c","role":"admin"}
    }
```

```diff
-   Status: DELETED
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c)
    +++ description: This contract verifies ZK proofs (if provided). There is an intentional dummy backdoor allowing to call this contract without a proof.
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h. Additionally, users can 'escape' their funds after 30d of no state updates by supplying merkle proofs or using a resolver.
      template:
-        "opstack/zircuit/L2OutputOracle"
+        "opstack/zircuit/L2OutputOracle_SP1"
      sourceHashes.1:
-        "0x5c9c6bf3e729a43f2616db0dda98893b4011faf62a7ce137ee88e758028f8047"
+        "0x409b9567c50661b673c0f84e9b8ed470f1ca48bc04fb1c8d09f8cac545e82cf8"
      values.$implementation:
-        "eth:0xb82E8B7B3a93290EE38dB201686AbDc9FDF6A315"
+        "eth:0x6AB82bb139383BB758348fBb81EdA57458e59f65"
      values.$pastUpgrades.6:
+        ["2025-08-22T22:25:59.000Z","0x1d729201879e9035259d12fc58020a8f4dd1cb7c6972f915a6fcef15f89756d6",["eth:0x6AB82bb139383BB758348fBb81EdA57458e59f65"]]
      values.$upgradeCount:
-        6
+        7
      values.systemOwner:
-        "eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      values.verifier:
-        "eth:0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
      values.VERIFIER:
-        "eth:0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
      values.version:
-        "2.1.0"
+        "3.0.0"
      values.aggregationVkey:
+        "0x008adbf6e7ba087ac0b05572c938b7707400d7b41318efcbc1d7ffbbbed50452"
      values.allowBootstrapKeepalive:
+        false
      values.initializerVersion:
+        2
      values.owner:
+        "eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      values.pendingOwner:
+        "eth:0x0000000000000000000000000000000000000000"
      values.rangeVkeyCommitment:
+        "0x40bc0563112dcc6868037ea0445916342df200ec0152bf7b4c2cca1d640fdaa3"
      values.rollupConfigHash:
+        "0x4443cede364fd50e63d976126c720d4b12b9a608e1005e42f95d619b552a913c"
      values.verifierV3:
+        "eth:0xf35A4088eA0231C44B9DB52D25c0E9E2fEe31f67"
      implementationNames.eth:0xb82E8B7B3a93290EE38dB201686AbDc9FDF6A315:
-        "L2OutputOracle"
      implementationNames.eth:0x6AB82bb139383BB758348fBb81EdA57458e59f65:
+        "L2OutputOracle"
    }
```

```diff
    contract Zircuit Multisig 1 (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xf35A4088eA0231C44B9DB52D25c0E9E2fEe31f67","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"}
      receivedPermissions.6:
-        {"permission":"upgrade","from":"eth:0x6BCe7408c0781dcE7b71494274302D4b75a1447c","role":"admin","via":[{"address":"eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0xf35A4088eA0231C44B9DB52D25c0E9E2fEe31f67)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

## Source code changes

```diff
.../L2OutputOracle/L2OutputOracle.sol              |  587 +++++--
 .../OptimismPortal/OptimismPortal.sol              | 1555 +++++++++---------
 .../zircuit/ethereum/.flat/SP1Verifier.sol         |  602 +++++++
 .../zircuit/ethereum/.flat/SP1VerifierGateway.sol  |  278 ++++
 .../SystemConfig/SystemConfig.sol                  |   34 +-
 .../Verifier/Proxy.p.sol => /dev/null              |  201 ---
 .../Verifier/Verifier.sol => /dev/null             | 1643 --------------------
 7 files changed, 2178 insertions(+), 2722 deletions(-)
```

Generated with discovered.json: 0x76067fd761e63e6fb7c665038b0b3c2a5e9f3d8e

# Diff at Thu, 07 Aug 2025 11:45:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@524648be63b628cab1371b61d40517ac331e0e79 block: 1754310248
- current timestamp: 1754567136

## Description

Major upgrade. New escape hatch in case there are no state updates for 30d. Unverified state roots by the operator are allowed after 4h of no new proposed state roots.

Escapes for ETH and ERC20s can be done with state / storage merkle proofs for each account / erc20 balanceOf. DeFi contracts can register 'Resolvers' directly from L2 or by their deployer on L1 who are permissioned to partition a pooled balance of a single L2 contract between multiple users.

[OptimismPortal](https://disco.l2beat.com/diff/eth:0x6335a030fdCBa6c5704a74EF3BeDdd6550c0375a/eth:0xA0A36095A2258568759fb41CAE4934BBd2d04E26)
- deposit Exclusions in `encodeSetL1BlockValuesEcotoneExclusions()`
- `escapeETH()` and -WETH added: allows withdrawing full balance after 30 day state update liveness failure (`timeLimitOutputRootSubmissionSeconds`) with state and storage (merkle-) proofs.

[L1StandardBridge](https://disco.l2beat.com/diff/eth:0x506aadcb7bF93E892a43208d879BAc076eBC97Ef/eth:0xFF30d6E9acecc919e4E9e1A2e67980ee44Df6Ebb)
- escapeERC20: escape function after 30d liveness fail for ERC20 tokens

[L2OutputOracle](https://disco.l2beat.com/diff/eth:0xeE646fEA9b1D7f89ae92266c5d7E799158416ca4/eth:0xb82E8B7B3a93290EE38dB201686AbDc9FDF6A315)
- `setTimeLimitOutputRootSubmissionSeconds()` onlyOwner, set escape threshold
- bootstrapV2() still exists (allowing permissioned state proposal without proof after short liveness fail)
- new output root proposal disallowed after `timeLimitOutputRootSubmissionSeconds` has passed
- finality logic for deleting outputs is now `block.timestamp >= finalizationTimestamp && (pausedTimestamp == 0 || pausedTimestamp >= finalizationTimestamp)`

[SuperchainConfig](https://disco.l2beat.com/diff/eth:0xA47314C96ab9572af656788e15143B459F99AE0f/eth:0x70D688D4Bd6B1b195aE51040b54ab501278D1d31)
- support paused timeslot and pausedSince()

## Watched changes

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from the host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a time defined by the eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4.
      template:
-        "opstack/OptimismPortal"
+        "opstack/zircuit/OptimismPortal"
      sourceHashes.1:
-        "0x67780cfd4e258f37c824b516a488799359ec5e535fb56f62fbd71765730fa32b"
+        "0xb800094cbe5da9b7c7fb14d9f851fabc0adb88151044c80334d6c6f9cc27cc4b"
      description:
-        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
+        "The main entry point to deposit funds from the host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a time defined by the eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4."
      values.$implementation:
-        "eth:0x6335a030fdCBa6c5704a74EF3BeDdd6550c0375a"
+        "eth:0xA0A36095A2258568759fb41CAE4934BBd2d04E26"
      values.$pastUpgrades.5:
+        ["2025-08-05T13:35:59.000Z","0x12d1d0dde1bafad169722a0d6a42fafad00cacc19282bc0f7de4ad39b70afed1",["eth:0xE14b12F4843447114A093D99Dc9322b93a967DE6"]]
      values.$pastUpgrades.6:
+        ["2025-08-05T13:35:59.000Z","0x12d1d0dde1bafad169722a0d6a42fafad00cacc19282bc0f7de4ad39b70afed1",["eth:0xA0A36095A2258568759fb41CAE4934BBd2d04E26"]]
      values.$upgradeCount:
-        5
+        7
      values.version:
-        "2.1.0"
+        "2.2.0"
      values.resolverRegistry:
+        "eth:0x6c89104690452AD7e209f0ab72287C2561d5cF0E"
      implementationNames.eth:0x6335a030fdCBa6c5704a74EF3BeDdd6550c0375a:
-        "OptimismPortal"
      implementationNames.eth:0xA0A36095A2258568759fb41CAE4934BBd2d04E26:
+        "OptimismPortal"
    }
```

```diff
    contract Zircuit Multisig 2 (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"guard","from":"eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","role":".defaultAdmin"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","description":"manage roles including the guardian role.","role":".defaultAdmin"}
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from the host chain to this chain. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a configurable time.
      template:
-        "opstack/L1StandardBridge"
+        "opstack/zircuit/L1StandardBridge"
      sourceHashes.1:
-        "0x4da64b64aa2ba04837c58c90080a550f82596377659251b91ef703b0acdb49da"
+        "0x2ffe3729df0a4fa39ab88f1451d7d0023e7f6d680f4a8d025a68111673392470"
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain."
+        "The main entry point to deposit ERC20 tokens from the host chain to this chain. This fork of the standard OP stack contract allows for permissionless 'escaping' of assets with merkle proofs or a resolver if there were no state updates for a configurable time."
      values.$implementation:
-        "eth:0x506aadcb7bF93E892a43208d879BAc076eBC97Ef"
+        "eth:0xFF30d6E9acecc919e4E9e1A2e67980ee44Df6Ebb"
      values.$pastUpgrades.6:
+        ["2025-08-05T13:35:59.000Z","0x12d1d0dde1bafad169722a0d6a42fafad00cacc19282bc0f7de4ad39b70afed1",["eth:0xFF30d6E9acecc919e4E9e1A2e67980ee44Df6Ebb"]]
      values.$upgradeCount:
-        6
+        7
      values.version:
-        "2.2.0"
+        "2.3.0"
      implementationNames.eth:0x506aadcb7bF93E892a43208d879BAc076eBC97Ef:
-        "L1StandardBridge"
      implementationNames.eth:0xFF30d6E9acecc919e4E9e1A2e67980ee44Df6Ebb:
+        "L1StandardBridge"
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      directlyReceivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x6c89104690452AD7e209f0ab72287C2561d5cF0E","role":"admin"}
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      sourceHashes.1:
-        "0x39037837abcc5e06ffe85b07ad5f5ce901ed8551155a1b3b81cfd181bd683593"
+        "0xf69fa98cc18afd5754767df58a79532b52dab119b14df252fbea558da850139a"
      values.$implementation:
-        "eth:0xA47314C96ab9572af656788e15143B459F99AE0f"
+        "eth:0x70D688D4Bd6B1b195aE51040b54ab501278D1d31"
      values.$pastUpgrades.1:
+        ["2025-08-05T13:35:59.000Z","0x12d1d0dde1bafad169722a0d6a42fafad00cacc19282bc0f7de4ad39b70afed1",["eth:0x70D688D4Bd6B1b195aE51040b54ab501278D1d31"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "1.1.0"
+        "1.2.0"
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276"]},"MONITOR_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"]}}
      values.monitorAC:
+        ["eth:0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"]
      values.pausedTimestamp:
+        0
      implementationNames.eth:0xA47314C96ab9572af656788e15143B459F99AE0f:
-        "SuperchainConfig"
      implementationNames.eth:0x70D688D4Bd6B1b195aE51040b54ab501278D1d31:
+        "SuperchainConfig"
      template:
+        "opstack/zircuit/SuperchainConfig"
      description:
+        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system."
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h. Additionally, users can 'escape' their funds after 30d of no state updates by supplying merkle proofs or using a resolver.
      sourceHashes.1:
-        "0x60e391caee355fef81909391d0660c897c79e6ba836e46f45d51968313188073"
+        "0x5c9c6bf3e729a43f2616db0dda98893b4011faf62a7ce137ee88e758028f8047"
      values.$implementation:
-        "eth:0xeE646fEA9b1D7f89ae92266c5d7E799158416ca4"
+        "eth:0xb82E8B7B3a93290EE38dB201686AbDc9FDF6A315"
      values.$pastUpgrades.4:
+        ["2025-08-05T13:35:59.000Z","0x12d1d0dde1bafad169722a0d6a42fafad00cacc19282bc0f7de4ad39b70afed1",["eth:0xE14b12F4843447114A093D99Dc9322b93a967DE6"]]
      values.$pastUpgrades.5:
+        ["2025-08-05T13:35:59.000Z","0x12d1d0dde1bafad169722a0d6a42fafad00cacc19282bc0f7de4ad39b70afed1",["eth:0xb82E8B7B3a93290EE38dB201686AbDc9FDF6A315"]]
      values.$upgradeCount:
-        4
+        6
      values.computeL2Timestamp:
-        [1719935831,1719935833,1719935835,1719935837,1719935839]
      values.getL2Output:
-        [["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26],["0x6377018657879415a6e998472dc6a28b263a8d6dffdb20f8754d4e3944bc7ee7",1719997259,28],["0x5b51d6381ef6f819d7134be5323374781f3d3f591c552ca39893732df2127984",1719997283,6952],["0xeb12340cbcbc7af2fca27ce389d0162a0cfde9d134bea78a2e538b83ef0faabf",1719997319,6954],["0x55b30b87e1b913e3af502ebe5e12d5df6d4cfd3771b2a3deff43504f9abc8d5f",1719997367,9198]]
      values.getL2OutputAfter:
-        [["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26],["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26],["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26],["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26],["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26]]
      values.getL2OutputEx:
-        [[0,"0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"],[0,"0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"],[0,"0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"],[0,"0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"],[0,"0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"]]
      values.getL2OutputIndexAfter:
-        [0,0,0,0,0]
      values.getL2OutputRootWithFinalization:
-        [["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719963923],["0x6377018657879415a6e998472dc6a28b263a8d6dffdb20f8754d4e3944bc7ee7",1720011659],["0x5b51d6381ef6f819d7134be5323374781f3d3f591c552ca39893732df2127984",1720011683],["0xeb12340cbcbc7af2fca27ce389d0162a0cfde9d134bea78a2e538b83ef0faabf",1720011719],["0x55b30b87e1b913e3af502ebe5e12d5df6d4cfd3771b2a3deff43504f9abc8d5f",1720011767]]
      values.version:
-        "2.0.0"
+        "2.1.0"
+++ severity: HIGH
      values.deletedOutputs:
+        []
      values.superchainConfig:
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      values.timeLimitOutputRootSubmissionSeconds:
+        2592000
      values.timeLimitOutputRootSubmissionSecondsFmt:
+        "30d"
      values.withdrawalKeepalivePeriodSecondsFmt:
+        "4h"
      errors:
-        {"computeL2Timestamp":"Processing error occurred.","getL2Output":"Processing error occurred.","getL2OutputAfter":"Processing error occurred.","getL2OutputEx":"Processing error occurred.","getL2OutputIndexAfter":"Processing error occurred.","getL2OutputRootWithFinalization":"Processing error occurred."}
      implementationNames.eth:0xeE646fEA9b1D7f89ae92266c5d7E799158416ca4:
-        "L2OutputOracle"
      implementationNames.eth:0xb82E8B7B3a93290EE38dB201686AbDc9FDF6A315:
+        "L2OutputOracle"
      template:
+        "opstack/zircuit/L2OutputOracle"
      description:
+        "Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h. Additionally, users can 'escape' their funds after 30d of no state updates by supplying merkle proofs or using a resolver."
      fieldMeta:
+        {"proposer":{"severity":"HIGH"},"challenger":{"severity":"HIGH"},"deletedOutputs":{"severity":"HIGH"}}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Zircuit Multisig 1 (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"challenge","from":"eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4","role":".challenger"}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0x6c89104690452AD7e209f0ab72287C2561d5cF0E","role":"admin","via":[{"address":"eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
    }
```

```diff
    EOA  (0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"propose","from":"eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4","role":".proposer"}]
    }
```

```diff
+   Status: CREATED
    contract ResolverRegistry (0x6c89104690452AD7e209f0ab72287C2561d5cF0E)
    +++ description: Registers 'resolvers' which are allowed to supply authoritative data for blockchain balances to support escapes without merkle proofs from e.g. DeFi smart contracts on L2. A resolver can either be registered directly by the respective contract on L2 or by its deployer from L1, using deterministic deployment derivation.
```

## Source code changes

```diff
.../L1StandardBridge/L1StandardBridge.sol          | 1680 +++++++++++++++++++-
 .../L2OutputOracle/L2OutputOracle.sol              |  202 ++-
 .../OptimismPortal/OptimismPortal.sol              |  685 +++++++-
 .../ethereum/.flat/ResolverRegistry/Proxy.p.sol    |  201 +++
 .../.flat/ResolverRegistry/ResolverRegistry.sol    |  670 ++++++++
 .../ZircuitSuperchainConfig/SuperchainConfig.sol   |   20 +-
 6 files changed, 3370 insertions(+), 88 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1754310248 (main branch discovery), not current.

```diff
    contract Zircuit Multisig 2 (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"guard","from":"eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","role":".defaultAdmin"}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","description":"manage roles including the guardian role.","role":".defaultAdmin"}
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: None
      template:
-        "opstack/zircuit/SuperchainConfig"
      description:
-        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system."
      values.accessControl:
-        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276"]},"MONITOR_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"]}}
      values.monitorAC:
-        ["eth:0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"]
      category:
-        {"name":"Governance","priority":3}
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: None
      template:
-        "opstack/zircuit/L2OutputOracle"
      description:
-        "Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h."
      values.deletedOutputs:
-        []
      values.withdrawalKeepalivePeriodSecondsFmt:
-        "4h"
      values.computeL2Timestamp:
+        [1719935831,1719935833,1719935835,1719935837,1719935839]
      values.getL2Output:
+        [["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26],["0x6377018657879415a6e998472dc6a28b263a8d6dffdb20f8754d4e3944bc7ee7",1719997259,28],["0x5b51d6381ef6f819d7134be5323374781f3d3f591c552ca39893732df2127984",1719997283,6952],["0xeb12340cbcbc7af2fca27ce389d0162a0cfde9d134bea78a2e538b83ef0faabf",1719997319,6954],["0x55b30b87e1b913e3af502ebe5e12d5df6d4cfd3771b2a3deff43504f9abc8d5f",1719997367,9198]]
      values.getL2OutputAfter:
+        [["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26],["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26],["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26],["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26],["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719949523,26]]
      values.getL2OutputEx:
+        [[0,"0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"],[0,"0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"],[0,"0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"],[0,"0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"],[0,"0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"]]
      values.getL2OutputIndexAfter:
+        [0,0,0,0,0]
      values.getL2OutputRootWithFinalization:
+        [["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719963923],["0x6377018657879415a6e998472dc6a28b263a8d6dffdb20f8754d4e3944bc7ee7",1720011659],["0x5b51d6381ef6f819d7134be5323374781f3d3f591c552ca39893732df2127984",1720011683],["0xeb12340cbcbc7af2fca27ce389d0162a0cfde9d134bea78a2e538b83ef0faabf",1720011719],["0x55b30b87e1b913e3af502ebe5e12d5df6d4cfd3771b2a3deff43504f9abc8d5f",1720011767]]
      fieldMeta:
-        {"proposer":{"severity":"HIGH"},"challenger":{"severity":"HIGH"},"deletedOutputs":{"severity":"HIGH"}}
      category:
-        {"name":"Local Infrastructure","priority":5}
      errors:
+        {"computeL2Timestamp":"Processing error occurred.","getL2Output":"Processing error occurred.","getL2OutputAfter":"Processing error occurred.","getL2OutputEx":"Processing error occurred.","getL2OutputIndexAfter":"Processing error occurred.","getL2OutputRootWithFinalization":"Processing error occurred."}
    }
```

```diff
    contract Zircuit Multisig 1 (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4","role":".challenger"}
    }
```

```diff
    EOA  (0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"propose","from":"eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4","role":".proposer"}]
    }
```

Generated with discovered.json: 0x43d8f819be4802a5593153c469bf89c419e3e13e

# Diff at Mon, 04 Aug 2025 12:35:57 GMT:

- chain: zircuit
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f7cc919a780045cf2b13d42712da413a3bff12b3 block: 1753687757
- current timestamp: 1754310248

## Description

add template for L1Block with 'depositExclusions' modification.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687757 (main branch discovery), not current.

```diff
    contract L1Block (0x4200000000000000000000000000000000000015) {
    +++ description: Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain. This version though also contains a storage slot for `depositExclusions`.
      template:
+        "opstack/Layer2/L1Block_depositExclusions"
      description:
+        "Simple contract that returns information about the latest L1 block, which is derived permissionlessly from the L1 chain. This version though also contains a storage slot for `depositExclusions`."
    }
```

Generated with discovered.json: 0x6c419d61eba851803a53aff30c925fa6172cb44e

# Diff at Thu, 31 Jul 2025 13:15:24 GMT:

- chain: zircuit
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@07319d194d312aca8103826b7db44d44613cc7fa block: 1753687757
- current timestamp: 1753687757

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687757 (main branch discovery), not current.

```diff
    contract GnosisSafe (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      unverified:
-        true
      values.getOwners:
-        ["zircuit:0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4","zircuit:0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966","zircuit:0x63cbB9fA540F6249AE4A3576f48BF07609b3a355","zircuit:0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4","zircuit:0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec","zircuit:0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb","zircuit:0x62C688FCa995e07632D64A9586896BB7EcD68567","zircuit:0x38809210f69ed6204E276d2Be6b15cd530698679"]
      values.getThreshold:
-        6
      implementationNames.zircuit:0xC463EaC02572CC964D43D2414023E2c6B62bAF38:
-        ""
+        "GnosisSafeProxy"
      template:
+        "GnosisSafe"
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

Generated with discovered.json: 0x430dcebe337cfb1b23b1da86a905add435c1776a

# Diff at Mon, 28 Jul 2025 07:29:30 GMT:

- chain: zircuit
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e540d8d4e2ea097e63a067c52194d1bf06f9b4a block: 15364203
- current block number: 16875771

## Description

L2 fee changes.

## Watched changes

```diff
    contract L1Block (0x4200000000000000000000000000000000000015) {
    +++ description: None
      values.basefee:
-        602997202
+        294515603
      values.hash:
-        "0x860409be6049dd06c3bfe74926a7a552c3277fdd865315938507dfb5731814cc"
+        "0x0acc928251b1f6dcdad1a042f1be37ab222eeed394619e6908a57a99301cf5ae"
      values.number:
-        22765716
+        23016159
      values.timestamp:
-        1750664615
+        1753687751
    }
```

Generated with discovered.json: 0xcae768c9c273570cae79fc38d2ad8dfcdac30cbd

# Diff at Wed, 16 Jul 2025 15:01:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@99f4c3c49844de20b37b0c4c9c35d616989eef7d block: 22765709
- current block number: 22765709

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22765709 (main branch discovery), not current.

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: This contract verifies ZK proofs (if provided). There is an intentional dummy backdoor allowing to call this contract without a proof.
      values.version:
-        "c3131379c4bf618f2135c29547049b46923f7dca"
+        "eth:0xc3131379C4bf618f2135c29547049B46923F7Dca"
    }
```

Generated with discovered.json: 0xbe1c0bf13bbb959e2231e3043e80b7581c02f432

# Diff at Mon, 14 Jul 2025 12:47:15 GMT:

- chain: zircuit
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 15364203
- current block number: 15364203

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 15364203 (main branch discovery), not current.

```diff
    EOA  (0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb) {
    +++ description: None
      address:
-        "0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
+        "zircuit:0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
    }
```

```diff
    EOA  (0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec) {
    +++ description: None
      address:
-        "0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
+        "zircuit:0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
    }
```

```diff
    EOA  (0x38809210f69ed6204E276d2Be6b15cd530698679) {
    +++ description: None
      address:
-        "0x38809210f69ed6204E276d2Be6b15cd530698679"
+        "zircuit:0x38809210f69ed6204E276d2Be6b15cd530698679"
    }
```

```diff
    contract L1Block (0x4200000000000000000000000000000000000015) {
    +++ description: None
      address:
-        "0x4200000000000000000000000000000000000015"
+        "zircuit:0x4200000000000000000000000000000000000015"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "zircuit:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"
+        "zircuit:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"
      values.$pastUpgrades.0.2.0:
-        "0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"
+        "zircuit:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12"
      values.DEPOSITOR_ACCOUNT:
-        "0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001"
+        "zircuit:0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001"
      implementationNames.0x4200000000000000000000000000000000000015:
-        "Proxy"
      implementationNames.0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12:
-        "L1Block"
      implementationNames.zircuit:0x4200000000000000000000000000000000000015:
+        "Proxy"
      implementationNames.zircuit:0xFf256497D61dcd71a9e9Ff43967C13fdE1F72D12:
+        "L1Block"
    }
```

```diff
    contract ProxyAdmin (0x4200000000000000000000000000000000000018) {
    +++ description: None
      address:
-        "0x4200000000000000000000000000000000000018"
+        "zircuit:0x4200000000000000000000000000000000000018"
      values.$admin:
-        "0x4200000000000000000000000000000000000018"
+        "zircuit:0x4200000000000000000000000000000000000018"
      values.$implementation:
-        "0xC0d3C0D3c0d3C0d3c0d3c0D3C0D3C0d3C0D30018"
+        "zircuit:0xC0d3C0D3c0d3C0d3c0d3c0D3C0D3C0d3C0D30018"
      values.owner:
-        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+        "zircuit:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      implementationNames.0x4200000000000000000000000000000000000018:
-        "Proxy"
      implementationNames.0xC0d3C0D3c0d3C0d3c0d3c0D3C0D3C0d3C0D30018:
-        "ProxyAdmin"
      implementationNames.zircuit:0x4200000000000000000000000000000000000018:
+        "Proxy"
      implementationNames.zircuit:0xC0d3C0D3c0d3C0d3c0d3c0D3C0D3C0d3C0D30018:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4) {
    +++ description: None
      address:
-        "0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
+        "zircuit:0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
    }
```

```diff
    EOA  (0x62C688FCa995e07632D64A9586896BB7EcD68567) {
    +++ description: None
      address:
-        "0x62C688FCa995e07632D64A9586896BB7EcD68567"
+        "zircuit:0x62C688FCa995e07632D64A9586896BB7EcD68567"
    }
```

```diff
    EOA  (0x63cbB9fA540F6249AE4A3576f48BF07609b3a355) {
    +++ description: None
      address:
-        "0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
+        "zircuit:0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
    }
```

```diff
    EOA  (0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966) {
    +++ description: None
      address:
-        "0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
+        "zircuit:0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
    }
```

```diff
    contract GnosisSafe (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      address:
-        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+        "zircuit:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      values.$implementation:
-        "0x69f4D1788e39c87893C980c06EdF4b7f686e2938"
+        "zircuit:0x69f4D1788e39c87893C980c06EdF4b7f686e2938"
      values.$members.0:
-        "0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
+        "zircuit:0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
      values.$members.1:
-        "0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
+        "zircuit:0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
      values.$members.2:
-        "0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
+        "zircuit:0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
      values.$members.3:
-        "0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
+        "zircuit:0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
      values.$members.4:
-        "0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
+        "zircuit:0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
      values.$members.5:
-        "0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
+        "zircuit:0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
      values.$members.6:
-        "0x62C688FCa995e07632D64A9586896BB7EcD68567"
+        "zircuit:0x62C688FCa995e07632D64A9586896BB7EcD68567"
      values.$members.7:
-        "0x38809210f69ed6204E276d2Be6b15cd530698679"
+        "zircuit:0x38809210f69ed6204E276d2Be6b15cd530698679"
      values.getOwners.0:
-        "0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
+        "zircuit:0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
      values.getOwners.1:
-        "0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
+        "zircuit:0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
      values.getOwners.2:
-        "0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
+        "zircuit:0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
      values.getOwners.3:
-        "0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
+        "zircuit:0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
      values.getOwners.4:
-        "0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
+        "zircuit:0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
      values.getOwners.5:
-        "0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
+        "zircuit:0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
      values.getOwners.6:
-        "0x62C688FCa995e07632D64A9586896BB7EcD68567"
+        "zircuit:0x62C688FCa995e07632D64A9586896BB7EcD68567"
      values.getOwners.7:
-        "0x38809210f69ed6204E276d2Be6b15cd530698679"
+        "zircuit:0x38809210f69ed6204E276d2Be6b15cd530698679"
      implementationNames.0xC463EaC02572CC964D43D2414023E2c6B62bAF38:
-        ""
      implementationNames.0x69f4D1788e39c87893C980c06EdF4b7f686e2938:
-        "GnosisSafe"
      implementationNames.zircuit:0xC463EaC02572CC964D43D2414023E2c6B62bAF38:
+        ""
      implementationNames.zircuit:0x69f4D1788e39c87893C980c06EdF4b7f686e2938:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4) {
    +++ description: None
      address:
-        "0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
+        "zircuit:0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
    }
```

```diff
    EOA  (0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001) {
    +++ description: None
      address:
-        "0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001"
+        "zircuit:0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001"
    }
```

```diff
+   Status: CREATED
    contract L1Block (0x4200000000000000000000000000000000000015)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x4200000000000000000000000000000000000018)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GnosisSafe (0xC463EaC02572CC964D43D2414023E2c6B62bAF38)
    +++ description: None
```

Generated with discovered.json: 0x56ae3c75274c24bb879e367b74714528ca27eee1

# Diff at Mon, 14 Jul 2025 12:47:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22765709
- current block number: 22765709

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22765709 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    EOA  (0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb) {
    +++ description: None
      address:
-        "0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
+        "eth:0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
    }
```

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
+        "eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
      values.$admin:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.$implementation:
-        "0x6335a030fdCBa6c5704a74EF3BeDdd6550c0375a"
+        "eth:0x6335a030fdCBa6c5704a74EF3BeDdd6550c0375a"
      values.$pastUpgrades.0.2.0:
-        "0x8Ab1b1E21c2f229a7bB1430CF3ADfb0644a69ab7"
+        "eth:0x8Ab1b1E21c2f229a7bB1430CF3ADfb0644a69ab7"
      values.$pastUpgrades.1.2.0:
-        "0x304a52C8354f323672191Ebf1347Cd3d494Ea830"
+        "eth:0x304a52C8354f323672191Ebf1347Cd3d494Ea830"
      values.$pastUpgrades.2.2.0:
-        "0xde8B916B972cE3c27C21157Fc2b107c413062b9d"
+        "eth:0xde8B916B972cE3c27C21157Fc2b107c413062b9d"
      values.$pastUpgrades.3.2.0:
-        "0xb6714d9808909b9383B09aD7Ea4Bc7E59b3B0E20"
+        "eth:0xb6714d9808909b9383B09aD7Ea4Bc7E59b3B0E20"
      values.$pastUpgrades.4.2.0:
-        "0x6335a030fdCBa6c5704a74EF3BeDdd6550c0375a"
+        "eth:0x6335a030fdCBa6c5704a74EF3BeDdd6550c0375a"
      values.guardian:
-        "0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
+        "eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
      values.l2Oracle:
-        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
+        "eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      values.systemConfig:
-        "0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
+        "eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      implementationNames.0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1:
-        "Proxy"
      implementationNames.0x6335a030fdCBa6c5704a74EF3BeDdd6550c0375a:
-        "OptimismPortal"
      implementationNames.eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1:
+        "Proxy"
      implementationNames.eth:0x6335a030fdCBa6c5704a74EF3BeDdd6550c0375a:
+        "OptimismPortal"
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x2a721cBE81a128be0F01040e3353c3805A5EA091"
+        "eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      values.$admin:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.$implementation:
-        "0xA5B66A9FBCE3d57dA2b3Bd764d0a05B95052f73F"
+        "eth:0xA5B66A9FBCE3d57dA2b3Bd764d0a05B95052f73F"
      values.$pastUpgrades.0.2.0:
-        "0x6c01D349d3010Cc2953fFA0A5e8d176fc273B834"
+        "eth:0x6c01D349d3010Cc2953fFA0A5e8d176fc273B834"
      values.$pastUpgrades.1.2.0:
-        "0xA5B66A9FBCE3d57dA2b3Bd764d0a05B95052f73F"
+        "eth:0xA5B66A9FBCE3d57dA2b3Bd764d0a05B95052f73F"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
+        "eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
      values.PORTAL:
-        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
+        "eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
      values.superchainConfig:
-        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      implementationNames.0x2a721cBE81a128be0F01040e3353c3805A5EA091:
-        "Proxy"
      implementationNames.0xA5B66A9FBCE3d57dA2b3Bd764d0a05B95052f73F:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091:
+        "Proxy"
      implementationNames.eth:0xA5B66A9FBCE3d57dA2b3Bd764d0a05B95052f73F:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract Zircuit Multisig 2 (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      address:
-        "0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
+        "eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
      values.$implementation:
-        "0x69f4D1788e39c87893C980c06EdF4b7f686e2938"
+        "eth:0x69f4D1788e39c87893C980c06EdF4b7f686e2938"
      values.$members.0:
-        "0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
+        "eth:0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
      values.$members.1:
-        "0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
+        "eth:0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
      values.$members.2:
-        "0x62C688FCa995e07632D64A9586896BB7EcD68567"
+        "eth:0x62C688FCa995e07632D64A9586896BB7EcD68567"
      values.$members.3:
-        "0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
+        "eth:0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
      values.$members.4:
-        "0x38809210f69ed6204E276d2Be6b15cd530698679"
+        "eth:0x38809210f69ed6204E276d2Be6b15cd530698679"
      implementationNames.0x2c0B27F7C8F083B539557a0bA787041BF22DB276:
-        "GnosisSafeProxy"
      implementationNames.0x69f4D1788e39c87893C980c06EdF4b7f686e2938:
-        "GnosisSafe"
      implementationNames.eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276:
+        "GnosisSafeProxy"
      implementationNames.eth:0x69f4D1788e39c87893C980c06EdF4b7f686e2938:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec) {
    +++ description: None
      address:
-        "0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
+        "eth:0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
+        "eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      values.$admin:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.$implementation:
-        "0x795277B6aD8778E27aa70813157134cfC4a4D446"
+        "eth:0x795277B6aD8778E27aa70813157134cfC4a4D446"
      values.$pastUpgrades.0.2.0:
-        "0xA03E2f3Ee6dBa20411A2326D7FA9CCCc6a9A53de"
+        "eth:0xA03E2f3Ee6dBa20411A2326D7FA9CCCc6a9A53de"
      values.$pastUpgrades.1.2.0:
-        "0x795277B6aD8778E27aa70813157134cfC4a4D446"
+        "eth:0x795277B6aD8778E27aa70813157134cfC4a4D446"
      values.batcherHash:
-        "0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145"
+        "eth:0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145"
      values.batchInbox:
-        "0xFF00000000000000000000000000000000048900"
+        "eth:0xFF00000000000000000000000000000000048900"
      values.l1CrossDomainMessenger:
-        "0x2a721cBE81a128be0F01040e3353c3805A5EA091"
+        "eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      values.l1ERC721Bridge:
-        "0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
+        "eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
      values.l1StandardBridge:
-        "0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
+        "eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
      values.l2OutputOracle:
-        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
+        "eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      values.optimismMintableERC20Factory:
-        "0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
+        "eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
      values.optimismPortal:
-        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
+        "eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
      values.owner:
-        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+        "eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      values.sequencerInbox:
-        "0xFF00000000000000000000000000000000048900"
+        "eth:0xFF00000000000000000000000000000000048900"
      values.unsafeBlockSigner:
-        "0xAE8f771E297AAbfDE7ff35a33FB6D558f4E0a679"
+        "eth:0xAE8f771E297AAbfDE7ff35a33FB6D558f4E0a679"
      implementationNames.0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff:
-        "Proxy"
      implementationNames.0x795277B6aD8778E27aa70813157134cfC4a4D446:
-        "SystemConfig"
      implementationNames.eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff:
+        "Proxy"
      implementationNames.eth:0x795277B6aD8778E27aa70813157134cfC4a4D446:
+        "SystemConfig"
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
+        "eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
      values.$admin:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.$implementation:
-        "0x506aadcb7bF93E892a43208d879BAc076eBC97Ef"
+        "eth:0x506aadcb7bF93E892a43208d879BAc076eBC97Ef"
      values.$pastUpgrades.0.2.0:
-        "0x7409668285336dBBe720bE3525AEe372Fce4c2ab"
+        "eth:0x7409668285336dBBe720bE3525AEe372Fce4c2ab"
      values.$pastUpgrades.1.2.0:
-        "0xE14b12F4843447114A093D99Dc9322b93a967DE6"
+        "eth:0xE14b12F4843447114A093D99Dc9322b93a967DE6"
      values.$pastUpgrades.2.2.0:
-        "0x0Fc6203310c494963eBAdd1157780a613B67eCDf"
+        "eth:0x0Fc6203310c494963eBAdd1157780a613B67eCDf"
      values.$pastUpgrades.3.2.0:
-        "0xA4ba8bd753695B6121722CBB7cd81c71BCFBCA28"
+        "eth:0xA4ba8bd753695B6121722CBB7cd81c71BCFBCA28"
      values.$pastUpgrades.4.2.0:
-        "0xf829F2B0d741712198Aa3F0Be88b68Ec2aB5024b"
+        "eth:0xf829F2B0d741712198Aa3F0Be88b68Ec2aB5024b"
      values.$pastUpgrades.5.2.0:
-        "0x506aadcb7bF93E892a43208d879BAc076eBC97Ef"
+        "eth:0x506aadcb7bF93E892a43208d879BAc076eBC97Ef"
      values.accessController:
-        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      values.messenger:
-        "0x2a721cBE81a128be0F01040e3353c3805A5EA091"
+        "eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      values.MESSENGER:
-        "0x2a721cBE81a128be0F01040e3353c3805A5EA091"
+        "eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      implementationNames.0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8:
-        "Proxy"
      implementationNames.0x506aadcb7bF93E892a43208d879BAc076eBC97Ef:
-        "L1StandardBridge"
      implementationNames.eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8:
+        "Proxy"
      implementationNames.eth:0x506aadcb7bF93E892a43208d879BAc076eBC97Ef:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0x38809210f69ed6204E276d2Be6b15cd530698679) {
    +++ description: None
      address:
-        "0x38809210f69ed6204E276d2Be6b15cd530698679"
+        "eth:0x38809210f69ed6204E276d2Be6b15cd530698679"
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      address:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.owner:
-        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+        "eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      implementationNames.0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257:
-        "ProxyAdmin"
      implementationNames.eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4) {
    +++ description: None
      address:
-        "0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
+        "eth:0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
    }
```

```diff
    EOA  (0x62C688FCa995e07632D64A9586896BB7EcD68567) {
    +++ description: None
      address:
-        "0x62C688FCa995e07632D64A9586896BB7EcD68567"
+        "eth:0x62C688FCa995e07632D64A9586896BB7EcD68567"
    }
```

```diff
    EOA  (0x63cbB9fA540F6249AE4A3576f48BF07609b3a355) {
    +++ description: None
      address:
-        "0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
+        "eth:0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
    }
```

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: This contract verifies ZK proofs (if provided). There is an intentional dummy backdoor allowing to call this contract without a proof.
      address:
-        "0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
+        "eth:0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
      values.$admin:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.$implementation:
-        "0xa1f99E9E8D23B4945b62eAFF65eCf3D0dE6a0a5e"
+        "eth:0xa1f99E9E8D23B4945b62eAFF65eCf3D0dE6a0a5e"
      values.$pastUpgrades.0.2.0:
-        "0x6a8497798ae8B398608B49b003ECB23aC0756E06"
+        "eth:0x6a8497798ae8B398608B49b003ECB23aC0756E06"
      values.$pastUpgrades.1.2.0:
-        "0xA153Ec874DaB9e6590cFcf4DC3f5bb86FfaC08B9"
+        "eth:0xA153Ec874DaB9e6590cFcf4DC3f5bb86FfaC08B9"
      values.$pastUpgrades.2.2.0:
-        "0x13A06FF21E46BCCd4B03E5Cb04372bB7aE7f2168"
+        "eth:0x13A06FF21E46BCCd4B03E5Cb04372bB7aE7f2168"
      values.$pastUpgrades.3.2.0:
-        "0xa1f99E9E8D23B4945b62eAFF65eCf3D0dE6a0a5e"
+        "eth:0xa1f99E9E8D23B4945b62eAFF65eCf3D0dE6a0a5e"
      implementationNames.0x6BCe7408c0781dcE7b71494274302D4b75a1447c:
-        "Proxy"
      implementationNames.0xa1f99E9E8D23B4945b62eAFF65eCf3D0dE6a0a5e:
-        "Verifier"
      implementationNames.eth:0x6BCe7408c0781dcE7b71494274302D4b75a1447c:
+        "Proxy"
      implementationNames.eth:0xa1f99E9E8D23B4945b62eAFF65eCf3D0dE6a0a5e:
+        "Verifier"
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      address:
-        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      values.$admin:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.$implementation:
-        "0xA47314C96ab9572af656788e15143B459F99AE0f"
+        "eth:0xA47314C96ab9572af656788e15143B459F99AE0f"
      values.$pastUpgrades.0.2.0:
-        "0xA47314C96ab9572af656788e15143B459F99AE0f"
+        "eth:0xA47314C96ab9572af656788e15143B459F99AE0f"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
+        "eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
      values.accessControl.MONITOR_ROLE.members.0:
-        "0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"
+        "eth:0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"
      values.defaultAdmin:
-        "0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
+        "eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
      values.guardian:
-        "0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
+        "eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
      values.monitorAC.0:
-        "0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"
+        "eth:0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"
      values.owner:
-        "0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
+        "eth:0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
      values.pendingDefaultAdmin.newAdmin:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0:
-        "Proxy"
      implementationNames.0xA47314C96ab9572af656788e15143B459F99AE0f:
-        "SuperchainConfig"
      implementationNames.eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0:
+        "Proxy"
      implementationNames.eth:0xA47314C96ab9572af656788e15143B459F99AE0f:
+        "SuperchainConfig"
    }
```

```diff
    contract L1ERC20TokenBridge (0x912C7271a6A3622dfb8B218eb46a6122aB046C79) {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      address:
-        "0x912C7271a6A3622dfb8B218eb46a6122aB046C79"
+        "eth:0x912C7271a6A3622dfb8B218eb46a6122aB046C79"
      values.$admin:
-        "0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.$implementation:
-        "0x6bc726C993103197C41d787dd72eCd4D2e1614E8"
+        "eth:0x6bc726C993103197C41d787dd72eCd4D2e1614E8"
      values.$pastUpgrades.0.2.0:
-        "0x6bc726C993103197C41d787dd72eCd4D2e1614E8"
+        "eth:0x6bc726C993103197C41d787dd72eCd4D2e1614E8"
      values.l1Token:
-        "0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0"
+        "eth:0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0"
      values.l2Token:
-        "0xf0e673Bc224A8Ca3ff67a61605814666b1234833"
+        "eth:0xf0e673Bc224A8Ca3ff67a61605814666b1234833"
      values.l2TokenBridge:
-        "0xF4DC271cA48446a5d2b97Ff41D39918DF8A4Eb0e"
+        "eth:0xF4DC271cA48446a5d2b97Ff41D39918DF8A4Eb0e"
      values.messenger:
-        "0x2a721cBE81a128be0F01040e3353c3805A5EA091"
+        "eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      values.proxy__getAdmin:
-        "0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.proxy__getImplementation:
-        "0x6bc726C993103197C41d787dd72eCd4D2e1614E8"
+        "eth:0x6bc726C993103197C41d787dd72eCd4D2e1614E8"
      implementationNames.0x912C7271a6A3622dfb8B218eb46a6122aB046C79:
-        "OssifiableProxy"
      implementationNames.0x6bc726C993103197C41d787dd72eCd4D2e1614E8:
-        "L1ERC20TokenBridge"
      implementationNames.eth:0x912C7271a6A3622dfb8B218eb46a6122aB046C79:
+        "OssifiableProxy"
      implementationNames.eth:0x6bc726C993103197C41d787dd72eCd4D2e1614E8:
+        "L1ERC20TokenBridge"
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h.
      address:
-        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
+        "eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      values.$admin:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.$implementation:
-        "0xeE646fEA9b1D7f89ae92266c5d7E799158416ca4"
+        "eth:0xeE646fEA9b1D7f89ae92266c5d7E799158416ca4"
      values.$pastUpgrades.0.2.0:
-        "0xaaF7FCc7252eb739E0001D8727800deAE04A84f1"
+        "eth:0xaaF7FCc7252eb739E0001D8727800deAE04A84f1"
      values.$pastUpgrades.1.2.0:
-        "0x98DFF0828C8f870c31E209f35dF7ed22d194Ea9B"
+        "eth:0x98DFF0828C8f870c31E209f35dF7ed22d194Ea9B"
      values.$pastUpgrades.2.2.0:
-        "0xE14b12F4843447114A093D99Dc9322b93a967DE6"
+        "eth:0xE14b12F4843447114A093D99Dc9322b93a967DE6"
      values.$pastUpgrades.3.2.0:
-        "0xeE646fEA9b1D7f89ae92266c5d7E799158416ca4"
+        "eth:0xeE646fEA9b1D7f89ae92266c5d7E799158416ca4"
+++ severity: HIGH
      values.challenger:
-        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+        "eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      values.CHALLENGER:
-        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+        "eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+++ severity: HIGH
      values.proposer:
-        "0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65"
+        "eth:0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65"
      values.PROPOSER:
-        "0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65"
+        "eth:0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65"
      values.systemOwner:
-        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+        "eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      values.verifier:
-        "0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
+        "eth:0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
      values.VERIFIER:
-        "0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
+        "eth:0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
      values.verifierV2:
-        "0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
+        "eth:0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
      implementationNames.0x92Ef6Af472b39F1b363da45E35530c24619245A4:
-        "Proxy"
      implementationNames.0xeE646fEA9b1D7f89ae92266c5d7E799158416ca4:
-        "L2OutputOracle"
      implementationNames.eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4:
+        "Proxy"
      implementationNames.eth:0xeE646fEA9b1D7f89ae92266c5d7E799158416ca4:
+        "L2OutputOracle"
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
+        "eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
      values.$admin:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.$implementation:
-        "0xDF129ECFc63Af454F62b69d03C0f0E21e69bcDAb"
+        "eth:0xDF129ECFc63Af454F62b69d03C0f0E21e69bcDAb"
      values.$pastUpgrades.0.2.0:
-        "0x3B21dC86c412aC34fF4c679497b274509D73cDcC"
+        "eth:0x3B21dC86c412aC34fF4c679497b274509D73cDcC"
      values.$pastUpgrades.1.2.0:
-        "0xDF129ECFc63Af454F62b69d03C0f0E21e69bcDAb"
+        "eth:0xDF129ECFc63Af454F62b69d03C0f0E21e69bcDAb"
      values.messenger:
-        "0x2a721cBE81a128be0F01040e3353c3805A5EA091"
+        "eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      values.MESSENGER:
-        "0x2a721cBE81a128be0F01040e3353c3805A5EA091"
+        "eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      implementationNames.0x994eEb321F9cD79B077a5455fC248c77f30Dd244:
-        "Proxy"
      implementationNames.0xDF129ECFc63Af454F62b69d03C0f0E21e69bcDAb:
-        "L1ERC721Bridge"
      implementationNames.eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244:
+        "Proxy"
      implementationNames.eth:0xDF129ECFc63Af454F62b69d03C0f0E21e69bcDAb:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0xAE8f771E297AAbfDE7ff35a33FB6D558f4E0a679) {
    +++ description: None
      address:
-        "0xAE8f771E297AAbfDE7ff35a33FB6D558f4E0a679"
+        "eth:0xAE8f771E297AAbfDE7ff35a33FB6D558f4E0a679"
    }
```

```diff
    EOA  (0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145) {
    +++ description: None
      address:
-        "0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145"
+        "eth:0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145"
    }
```

```diff
    EOA  (0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966) {
    +++ description: None
      address:
-        "0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
+        "eth:0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
    }
```

```diff
    contract VerifierV2 (0xC25D093D3A3f58952252D2e763BEAF2559dc9737) {
    +++ description: ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. Core of the proof system.
      address:
-        "0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
+        "eth:0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
      values.$admin:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.$implementation:
-        "0x5d4F36e70Ab3Ccd8cA898A06C2D725B22A1D57f0"
+        "eth:0x5d4F36e70Ab3Ccd8cA898A06C2D725B22A1D57f0"
      values.$pastUpgrades.0.2.0:
-        "0xD5B424AC36928E2da7dA9eCA9807938a56988F5a"
+        "eth:0xD5B424AC36928E2da7dA9eCA9807938a56988F5a"
      values.$pastUpgrades.1.2.0:
-        "0x89223192E728a830F09b32d93D51AaC88b6a466e"
+        "eth:0x89223192E728a830F09b32d93D51AaC88b6a466e"
      values.$pastUpgrades.2.2.0:
-        "0x5d4F36e70Ab3Ccd8cA898A06C2D725B22A1D57f0"
+        "eth:0x5d4F36e70Ab3Ccd8cA898A06C2D725B22A1D57f0"
      implementationNames.0xC25D093D3A3f58952252D2e763BEAF2559dc9737:
-        "Proxy"
      implementationNames.0x5d4F36e70Ab3Ccd8cA898A06C2D725B22A1D57f0:
-        "VerifierV2"
      implementationNames.eth:0xC25D093D3A3f58952252D2e763BEAF2559dc9737:
+        "Proxy"
      implementationNames.eth:0x5d4F36e70Ab3Ccd8cA898A06C2D725B22A1D57f0:
+        "VerifierV2"
    }
```

```diff
    EOA  (0xc3131379C4bf618f2135c29547049B46923F7Dca) {
    +++ description: None
      address:
-        "0xc3131379C4bf618f2135c29547049B46923F7Dca"
+        "eth:0xc3131379C4bf618f2135c29547049B46923F7Dca"
    }
```

```diff
    contract Zircuit Multisig 1 (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      address:
-        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
+        "eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      values.$implementation:
-        "0x69f4D1788e39c87893C980c06EdF4b7f686e2938"
+        "eth:0x69f4D1788e39c87893C980c06EdF4b7f686e2938"
      values.$members.0:
-        "0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
+        "eth:0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
      values.$members.1:
-        "0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
+        "eth:0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
      values.$members.2:
-        "0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
+        "eth:0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
      values.$members.3:
-        "0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
+        "eth:0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
      values.$members.4:
-        "0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
+        "eth:0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
      values.$members.5:
-        "0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
+        "eth:0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
      values.$members.6:
-        "0x62C688FCa995e07632D64A9586896BB7EcD68567"
+        "eth:0x62C688FCa995e07632D64A9586896BB7EcD68567"
      values.$members.7:
-        "0x38809210f69ed6204E276d2Be6b15cd530698679"
+        "eth:0x38809210f69ed6204E276d2Be6b15cd530698679"
      implementationNames.0xC463EaC02572CC964D43D2414023E2c6B62bAF38:
-        "GnosisSafeProxy"
      implementationNames.0x69f4D1788e39c87893C980c06EdF4b7f686e2938:
-        "GnosisSafe"
      implementationNames.eth:0xC463EaC02572CC964D43D2414023E2c6B62bAF38:
+        "GnosisSafeProxy"
      implementationNames.eth:0x69f4D1788e39c87893C980c06EdF4b7f686e2938:
+        "GnosisSafe"
    }
```

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
+        "eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
      values.$admin:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      values.$implementation:
-        "0xf885DA6A3B4c93905b02f36f9a13680922A554b0"
+        "eth:0xf885DA6A3B4c93905b02f36f9a13680922A554b0"
      values.$pastUpgrades.0.2.0:
-        "0xf885DA6A3B4c93905b02f36f9a13680922A554b0"
+        "eth:0xf885DA6A3B4c93905b02f36f9a13680922A554b0"
      values.bridge:
-        "0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
+        "eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
      values.BRIDGE:
-        "0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
+        "eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
      implementationNames.0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932:
-        "Proxy"
      implementationNames.0xf885DA6A3B4c93905b02f36f9a13680922A554b0:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932:
+        "Proxy"
      implementationNames.eth:0xf885DA6A3B4c93905b02f36f9a13680922A554b0:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    EOA  (0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4) {
    +++ description: None
      address:
-        "0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
+        "eth:0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
    }
```

```diff
    EOA  (0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65) {
    +++ description: None
      address:
-        "0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65"
+        "eth:0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65"
    }
```

```diff
    EOA  (0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5) {
    +++ description: None
      address:
-        "0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"
+        "eth:0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"
    }
```

```diff
    EOA  (0xFF00000000000000000000000000000000048900) {
    +++ description: None
      address:
-        "0xFF00000000000000000000000000000000048900"
+        "eth:0xFF00000000000000000000000000000000048900"
    }
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract Zircuit Multisig 2 (0x2c0B27F7C8F083B539557a0bA787041BF22DB276)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c)
    +++ description: This contract verifies ZK proofs (if provided). There is an intentional dummy backdoor allowing to call this contract without a proof.
```

```diff
+   Status: CREATED
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract L1ERC20TokenBridge (0x912C7271a6A3622dfb8B218eb46a6122aB046C79)
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4)
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract VerifierV2 (0xC25D093D3A3f58952252D2e763BEAF2559dc9737)
    +++ description: ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. Core of the proof system.
```

```diff
+   Status: CREATED
    contract Zircuit Multisig 1 (0xC463EaC02572CC964D43D2414023E2c6B62bAF38)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

Generated with discovered.json: 0x32d32e672e62fd1710e084091a306372cb27511f

# Diff at Mon, 14 Jul 2025 08:02:47 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22765709
- current block number: 22765709

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22765709 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0xc0acab0068ff6dddf7f305bac3f2f8083b9b49e0

# Diff at Fri, 04 Jul 2025 12:19:29 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22765709
- current block number: 22765709

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22765709 (main branch discovery), not current.

```diff
    contract Zircuit Multisig 2 (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
+        "eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
      receivedPermissions.1.from:
-        "ethereum:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      receivedPermissions.2.from:
-        "ethereum:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
+        "eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x2a721cBE81a128be0F01040e3353c3805A5EA091"
+        "eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
+        "eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
+        "eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
+        "eth:0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
+        "eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      directlyReceivedPermissions.7.from:
-        "ethereum:0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
+        "eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
+        "eth:0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
      directlyReceivedPermissions.9.from:
-        "ethereum:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
+        "eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
    }
```

```diff
    EOA  (0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
+        "eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
    }
```

```diff
    contract Zircuit Multisig 1 (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
+        "eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      receivedPermissions.1.from:
-        "ethereum:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
+        "eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      receivedPermissions.2.from:
-        "ethereum:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
+        "eth:0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      receivedPermissions.3.from:
-        "ethereum:0x2a721cBE81a128be0F01040e3353c3805A5EA091"
+        "eth:0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      receivedPermissions.4.from:
-        "ethereum:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
+        "eth:0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      receivedPermissions.5.from:
-        "ethereum:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
+        "eth:0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      receivedPermissions.6.from:
-        "ethereum:0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
+        "eth:0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      receivedPermissions.7.from:
-        "ethereum:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      receivedPermissions.8.from:
-        "ethereum:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
+        "eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      receivedPermissions.9.from:
-        "ethereum:0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
+        "eth:0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      receivedPermissions.10.from:
-        "ethereum:0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
+        "eth:0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
      receivedPermissions.11.via.0.address:
-        "ethereum:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      receivedPermissions.11.from:
-        "ethereum:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
+        "eth:0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "eth:0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
    }
```

```diff
    EOA  (0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
+        "eth:0x92Ef6Af472b39F1b363da45E35530c24619245A4"
    }
```

```diff
    EOA  (0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "eth:0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
    }
```

Generated with discovered.json: 0xbd450b3f35a7b0056ce53fc700a0d37142d8ba1f

# Diff at Mon, 23 Jun 2025 07:43:45 GMT:

- chain: zircuit
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 15364203

## Description

Initial discovery to check L1->L2 exclusions.

## Initial discovery

```diff
+   Status: CREATED
    contract L1Block (0x4200000000000000000000000000000000000015)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x4200000000000000000000000000000000000018)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GnosisSafe (0xC463EaC02572CC964D43D2414023E2c6B62bAF38)
    +++ description: None
```

Generated with discovered.json: 0x127e555543ac121bf9aa7f46782d5ce0699bd0e0

# Diff at Wed, 18 Jun 2025 11:51:49 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 22438012
- current block number: 22731151

## Description

New verifier with new digest/vKey. No change to the backdoor / dummy proofs in the other active verifier.

## Watched changes

```diff
    contract VerifierV2 (0xC25D093D3A3f58952252D2e763BEAF2559dc9737) {
    +++ description: ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. Core of the proof system.
      sourceHashes.0:
-        "0x3d0ebf0f8aafb6672ca85a4e9b3f8c912466ace744a78b5749a0b763bdc7876b"
+        "0x709abb48f790c58a1517d5b15d470a3b3058adc8ff1953bb2764302ffd552c1b"
      values.$implementation:
-        "0x89223192E728a830F09b32d93D51AaC88b6a466e"
+        "0x5d4F36e70Ab3Ccd8cA898A06C2D725B22A1D57f0"
      values.$pastUpgrades.2:
+        ["2025-05-07T18:25:23.000Z","0x19f086f222696bf287600d456e602d10dd4a1db43027e97262e1abb52f347570",["0x89223192E728a830F09b32d93D51AaC88b6a466e"]]
      values.$pastUpgrades.1.2:
-        "0x19f086f222696bf287600d456e602d10dd4a1db43027e97262e1abb52f347570"
+        "0x273c02e325a3bd80d508d1b259225e739853611a87491e1bbb1642141a6b1612"
      values.$pastUpgrades.1.1:
-        "2025-05-07T18:25:23.000Z"
+        "2025-06-11T21:09:23.000Z"
      values.$pastUpgrades.1.0.0:
-        "0x89223192E728a830F09b32d93D51AaC88b6a466e"
+        "0x5d4F36e70Ab3Ccd8cA898A06C2D725B22A1D57f0"
      values.$upgradeCount:
-        2
+        3
      values.digest:
-        "0x1adec13f00764ae27bbb7ba225b373bc80f120f4c4c0125619c4dd74b18ceb43"
+        "0x167f5fa574c6c6d9dec2cca7c084f607c905044487a03eb3290089b218bd1f0f"
      implementationNames.0x89223192E728a830F09b32d93D51AaC88b6a466e:
-        "VerifierV2"
      implementationNames.0x5d4F36e70Ab3Ccd8cA898A06C2D725B22A1D57f0:
+        "VerifierV2"
      template:
+        "opstack/zircuit/Verifier"
      description:
+        "ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. Core of the proof system."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

## Source code changes

```diff
.../VerifierV2/VerifierV2.sol                      | 1171 +++++++++++++++-----
 1 file changed, 923 insertions(+), 248 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22438012 (main branch discovery), not current.

```diff
    contract VerifierV2 (0xC25D093D3A3f58952252D2e763BEAF2559dc9737) {
    +++ description: None
      template:
-        "opstack/zircuit/Verifier"
      description:
-        "ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. Core of the proof system."
      category:
-        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x7d3ec8c8969a7dc080398d70e5ea7d34d1f6f96c

# Diff at Fri, 30 May 2025 07:18:58 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22438012
- current block number: 22438012

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22438012 (main branch discovery), not current.

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0x86ed0b06350426d378e5711e220c3182fd14bfcd

# Diff at Fri, 23 May 2025 09:41:08 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22438012
- current block number: 22438012

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22438012 (main branch discovery), not current.

```diff
    contract Zircuit Multisig 2 (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      receivedPermissions.2.role:
+        ".guardian"
      receivedPermissions.1.role:
+        ".defaultAdmin"
      receivedPermissions.0.role:
+        ".defaultAdmin"
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      directlyReceivedPermissions.9.role:
+        "admin"
      directlyReceivedPermissions.8.role:
+        "admin"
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
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".$admin"
    }
```

```diff
    EOA  (0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract Zircuit Multisig 1 (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      receivedPermissions.11.permission:
-        "challenge"
+        "upgrade"
      receivedPermissions.11.from:
-        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
+        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
      receivedPermissions.11.role:
+        "admin"
      receivedPermissions.11.via:
+        [{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]
      receivedPermissions.10.from:
-        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
+        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.9.from:
-        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
+        "0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.from:
-        "0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
+        "0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.from:
-        "0x2a721cBE81a128be0F01040e3353c3805A5EA091"
+        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.from:
-        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.5.from:
-        "0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
+        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      receivedPermissions.5.via:
-        [{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]
      receivedPermissions.5.role:
+        ".challenger"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.3.from:
-        "0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
+        "0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
      receivedPermissions.3.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.3.via:
+        [{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]
      receivedPermissions.2.from:
-        "0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
+        "0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.1.from:
-        "0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
+        "0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      receivedPermissions.1.via:
-        [{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]
      receivedPermissions.1.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65) {
    +++ description: None
      receivedPermissions.0.role:
+        ".proposer"
    }
```

```diff
    EOA  (0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5) {
    +++ description: None
      receivedPermissions.0.role:
+        ".monitorAC"
    }
```

Generated with discovered.json: 0x381d17d6400c3cc5d7595351dc5eb597d07428ea

# Diff at Thu, 08 May 2025 09:49:03 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e1926142ab0c57cc131de4d8da307e13d9af54d block: 22337725
- current block number: 22438012

## Description

Minor upgrade to SystemConfig and the VerifierV2.

## Watched changes

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.0:
-        "0x06f2d961bb4a244d73779f83003fd66fcda3cc297693cd348d8ac1aa8c29dc63"
+        "0x889638b8fe1fe5acdc9fc63605747e530d07ef7a0e81c151b0e3f546c24adef9"
      values.$implementation:
-        "0xA03E2f3Ee6dBa20411A2326D7FA9CCCc6a9A53de"
+        "0x795277B6aD8778E27aa70813157134cfC4a4D446"
      values.$pastUpgrades.1:
+        ["2025-05-07T18:25:23.000Z","0x19f086f222696bf287600d456e602d10dd4a1db43027e97262e1abb52f347570",["0x795277B6aD8778E27aa70813157134cfC4a4D446"]]
      values.$upgradeCount:
-        1
+        2
      values.operatorFeeConstant:
+        0
      values.operatorFeeScalar:
+        0
      implementationNames.0xA03E2f3Ee6dBa20411A2326D7FA9CCCc6a9A53de:
-        "SystemConfig"
      implementationNames.0x795277B6aD8778E27aa70813157134cfC4a4D446:
+        "SystemConfig"
    }
```

```diff
    contract VerifierV2 (0xC25D093D3A3f58952252D2e763BEAF2559dc9737) {
    +++ description: ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. Core of the proof system.
      sourceHashes.0:
-        "0xaf075d81d9fd983d155a21617c104cfab25f4ad9e8f039fd8a15c1220e3d6227"
+        "0x3d0ebf0f8aafb6672ca85a4e9b3f8c912466ace744a78b5749a0b763bdc7876b"
      values.$implementation:
-        "0xD5B424AC36928E2da7dA9eCA9807938a56988F5a"
+        "0x89223192E728a830F09b32d93D51AaC88b6a466e"
      values.$pastUpgrades.1:
+        ["2025-05-07T18:25:23.000Z","0x19f086f222696bf287600d456e602d10dd4a1db43027e97262e1abb52f347570",["0x89223192E728a830F09b32d93D51AaC88b6a466e"]]
      values.$upgradeCount:
-        1
+        2
      values.digest:
-        "0x1d544a5de23a23d1e94ae793352208593bfa28c3d76d455f09ea3f9c25c402b8"
+        "0x1adec13f00764ae27bbb7ba225b373bc80f120f4c4c0125619c4dd74b18ceb43"
      implementationNames.0xD5B424AC36928E2da7dA9eCA9807938a56988F5a:
-        "VerifierV2"
      implementationNames.0x89223192E728a830F09b32d93D51AaC88b6a466e:
+        "VerifierV2"
    }
```

## Source code changes

```diff
.../SystemConfig/SystemConfig.sol                  | 67 +++++++++++++++++-----
 .../VerifierV2/VerifierV2.sol                      | 10 ++--
 2 files changed, 59 insertions(+), 18 deletions(-)
```

Generated with discovered.json: 0x8a73ea6e8003d3fc90a43a72458e805def58c8e9

# Diff at Tue, 29 Apr 2025 08:19:16 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22337725
- current block number: 22337725

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22337725 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x2c0B27F7C8F083B539557a0bA787041BF22DB276","via":[]},{"permission":"upgrade","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}]
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}]
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145","via":[]},{"permission":"upgrade","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}]
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}]
    }
```

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: This contract verifies ZK proofs (if provided). There is an intentional dummy backdoor allowing to call this contract without a proof.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}]
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x2c0B27F7C8F083B539557a0bA787041BF22DB276","via":[]},{"permission":"guard","to":"0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5","via":[]},{"permission":"interact","to":"0x2c0B27F7C8F083B539557a0bA787041BF22DB276","description":"manage roles including the guardian role.","via":[]},{"permission":"upgrade","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}]
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h.
      issuedPermissions:
-        [{"permission":"challenge","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[]},{"permission":"propose","to":"0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65","via":[]},{"permission":"upgrade","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}]
    }
```

```diff
    contract VerifierV2 (0xC25D093D3A3f58952252D2e763BEAF2559dc9737) {
    +++ description: ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. Core of the proof system.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}]
    }
```

Generated with discovered.json: 0xad866826772fccc82cf7b232810d6d2fc79170b7

# Diff at Thu, 24 Apr 2025 08:37:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f3ec8b7fe4d902b94844aa2f7ddfb2affe4f3f61 block: 22029918
- current block number: 22337725

## Description

Upgrades to most system contracts with minor changes:
- 7702 compatibility
- library (Math)
- gas limit and l2 gas calculations

## Watched changes

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.0:
-        "0xb7c0fa59b37014e507a0e86791007823e5a5548fe3523b6fcf3fb383c0e8c24e"
+        "0x67780cfd4e258f37c824b516a488799359ec5e535fb56f62fbd71765730fa32b"
      values.$implementation:
-        "0xb6714d9808909b9383B09aD7Ea4Bc7E59b3B0E20"
+        "0x6335a030fdCBa6c5704a74EF3BeDdd6550c0375a"
      values.$pastUpgrades.4:
+        ["2024-07-16T08:48:59.000Z","0xf3c21a1c1d5df7cd11018e70254ed8b78bba36107c8231dfee6ff1b1c5702196",["0x304a52C8354f323672191Ebf1347Cd3d494Ea830"]]
      values.$pastUpgrades.3.2:
-        ["0x304a52C8354f323672191Ebf1347Cd3d494Ea830"]
+        "2024-07-17T12:11:35.000Z"
      values.$pastUpgrades.3.1:
-        "2024-07-16T08:48:59.000Z"
+        "0x472c4b57b3828c3f8a846702da5707eccb216d672b4ede4eb4186ffe606b14b3"
      values.$pastUpgrades.3.0:
-        "0xf3c21a1c1d5df7cd11018e70254ed8b78bba36107c8231dfee6ff1b1c5702196"
+        ["0xde8B916B972cE3c27C21157Fc2b107c413062b9d"]
      values.$pastUpgrades.2.2:
-        "2024-07-17T12:11:35.000Z"
+        "2025-04-23T14:46:59.000Z"
      values.$pastUpgrades.2.1:
-        "0x472c4b57b3828c3f8a846702da5707eccb216d672b4ede4eb4186ffe606b14b3"
+        ["0x6335a030fdCBa6c5704a74EF3BeDdd6550c0375a"]
      values.$pastUpgrades.2.0:
-        ["0xde8B916B972cE3c27C21157Fc2b107c413062b9d"]
+        "0xe9ed64d1dc4bf02f583f912b831f46ae873996b36901c3b1180ac56c710e1d6f"
      values.$upgradeCount:
-        4
+        5
      values.version:
-        "2.0.2"
+        "2.1.0"
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.0:
-        "0x1e3673770550301c22eadd847cc822cfbc995c36019d1dfce07b2ec9cffd930f"
+        "0x931681cb03b7ea6b4521cf57be98c5303f045f088c4cb9e282b889be911da623"
      values.$implementation:
-        "0x6c01D349d3010Cc2953fFA0A5e8d176fc273B834"
+        "0xA5B66A9FBCE3d57dA2b3Bd764d0a05B95052f73F"
      values.$pastUpgrades.1:
+        ["2024-07-02T16:12:35.000Z","0xba20c00dc03b009737ebbcaa3db1263524a1322c5984a4f51fbf7c4ebc979575",["0x6c01D349d3010Cc2953fFA0A5e8d176fc273B834"]]
      values.$pastUpgrades.0.2:
-        "0xba20c00dc03b009737ebbcaa3db1263524a1322c5984a4f51fbf7c4ebc979575"
+        "2025-04-23T14:46:59.000Z"
      values.$pastUpgrades.0.1:
-        "2024-07-02T16:12:35.000Z"
+        ["0xA5B66A9FBCE3d57dA2b3Bd764d0a05B95052f73F"]
      values.$pastUpgrades.0.0:
-        ["0x6c01D349d3010Cc2953fFA0A5e8d176fc273B834"]
+        "0xe9ed64d1dc4bf02f583f912b831f46ae873996b36901c3b1180ac56c710e1d6f"
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "2.3.0"
+        "2.4.0"
      values.ENCODING_OVERHEAD:
+        260
      values.FLOOR_CALLDATA_OVERHEAD:
+        40
      values.TX_BASE_GAS:
+        21000
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.minimumGasLimit:
-        9000000
+        7000000
      values.resourceConfig.maxResourceLimit:
-        8000000
+        6000000
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.0:
-        "0x751d149755c8de663c6b1eb488f5d145ad3e9aa81561545e375a6cb8adbd0f6c"
+        "0x4da64b64aa2ba04837c58c90080a550f82596377659251b91ef703b0acdb49da"
      values.$implementation:
-        "0xf829F2B0d741712198Aa3F0Be88b68Ec2aB5024b"
+        "0x506aadcb7bF93E892a43208d879BAc076eBC97Ef"
      values.$pastUpgrades.5:
+        ["2024-07-16T08:48:59.000Z","0xf3c21a1c1d5df7cd11018e70254ed8b78bba36107c8231dfee6ff1b1c5702196",["0xE14b12F4843447114A093D99Dc9322b93a967DE6"]]
      values.$pastUpgrades.4.2.0:
-        "0xE14b12F4843447114A093D99Dc9322b93a967DE6"
+        "0xA4ba8bd753695B6121722CBB7cd81c71BCFBCA28"
      values.$pastUpgrades.4.1:
-        "2024-07-16T08:48:59.000Z"
+        "2024-07-17T12:11:35.000Z"
      values.$pastUpgrades.4.0:
-        "0xf3c21a1c1d5df7cd11018e70254ed8b78bba36107c8231dfee6ff1b1c5702196"
+        "0x472c4b57b3828c3f8a846702da5707eccb216d672b4ede4eb4186ffe606b14b3"
      values.$pastUpgrades.3.2.0:
-        "0xA4ba8bd753695B6121722CBB7cd81c71BCFBCA28"
+        "0x7409668285336dBBe720bE3525AEe372Fce4c2ab"
      values.$pastUpgrades.3.1:
-        "2024-07-17T12:11:35.000Z"
+        "2024-07-02T16:11:59.000Z"
      values.$pastUpgrades.3.0:
-        "0x472c4b57b3828c3f8a846702da5707eccb216d672b4ede4eb4186ffe606b14b3"
+        "0xd13642194be1a1b8947f8d3cd1504ec56ca67f4ba953cc45e4f135fb118a46f7"
      values.$pastUpgrades.2.2:
-        ["0x7409668285336dBBe720bE3525AEe372Fce4c2ab"]
+        "2024-07-16T08:48:59.000Z"
      values.$pastUpgrades.2.1:
-        "2024-07-02T16:11:59.000Z"
+        "0xf3c21a1c1d5df7cd11018e70254ed8b78bba36107c8231dfee6ff1b1c5702196"
      values.$pastUpgrades.2.0:
-        "0xd13642194be1a1b8947f8d3cd1504ec56ca67f4ba953cc45e4f135fb118a46f7"
+        ["0x0Fc6203310c494963eBAdd1157780a613B67eCDf"]
      values.$pastUpgrades.1.2:
-        "2024-07-16T08:48:59.000Z"
+        "2025-04-23T14:46:59.000Z"
      values.$pastUpgrades.1.1:
-        "0xf3c21a1c1d5df7cd11018e70254ed8b78bba36107c8231dfee6ff1b1c5702196"
+        "0xe9ed64d1dc4bf02f583f912b831f46ae873996b36901c3b1180ac56c710e1d6f"
      values.$pastUpgrades.1.0.0:
-        "0x0Fc6203310c494963eBAdd1157780a613B67eCDf"
+        "0x506aadcb7bF93E892a43208d879BAc076eBC97Ef"
      values.$upgradeCount:
-        5
+        6
      values.version:
-        "2.1.0"
+        "2.2.0"
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.0:
-        "0x7328459427570e205526a415613989750227c38d95138613a718c573132fdd17"
+        "0x937e394859daaa4d66de4cbe3e6770d80adf639ecc5d3394774676870cda8d62"
      values.$implementation:
-        "0x3B21dC86c412aC34fF4c679497b274509D73cDcC"
+        "0xDF129ECFc63Af454F62b69d03C0f0E21e69bcDAb"
      values.$pastUpgrades.1:
+        ["2025-04-23T14:46:59.000Z","0xe9ed64d1dc4bf02f583f912b831f46ae873996b36901c3b1180ac56c710e1d6f",["0xDF129ECFc63Af454F62b69d03C0f0E21e69bcDAb"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "2.1.0"
+        "2.2.0"
    }
```

## Source code changes

```diff
.../L1CrossDomainMessenger.sol                     | 504 ++++++++++++++++++++-
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  34 +-
 .../L1StandardBridge/L1StandardBridge.sol          |  28 +-
 .../OptimismPortal/OptimismPortal.sol              |  37 +-
 4 files changed, 557 insertions(+), 46 deletions(-)
```

Generated with discovered.json: 0x8b1025d2cfd986891f8457295fc23c3cb43e74f3

# Diff at Wed, 19 Mar 2025 13:05:56 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 22029918
- current block number: 22029918

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22029918 (main branch discovery), not current.

```diff
    contract Zircuit Multisig 1 (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x8b07abbfd95be79e39621b828a3c2ab00f2bc20b

# Diff at Tue, 18 Mar 2025 08:14:38 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 22029918
- current block number: 22029918

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22029918 (main branch discovery), not current.

```diff
    contract Zircuit Multisig 2 (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      name:
-        "ZircuitMultiSig2"
+        "Zircuit Multisig 2"
    }
```

```diff
    contract Zircuit Multisig 1 (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      name:
-        "ZircuitMultiSig1"
+        "Zircuit Multisig 1"
    }
```

Generated with discovered.json: 0xab85a9cfa4221858d53762489826288c2ca5059a

# Diff at Wed, 12 Mar 2025 10:21:23 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d56fc86cf5944647644b8653ca9717b11d4adae8 block: 22022908
- current block number: 22029918

## Description

Zircuit has transitioned to the new Verifier, which does not allow dummy proofs. The old verifier cannot be used anymore. The backdoor for proofless state updates in the L2OutputOracle is still present.

Changed the category to ZK Rollup.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22022908 (main branch discovery), not current.

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: This contract verifies ZK proofs (if provided). There is an intentional dummy backdoor allowing to call this contract without a proof.
      category:
+        {"name":"Spam","priority":-1}
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h.
      description:
-        "Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h. This contract also supports dummy proofs via the old 0x6BCe7408c0781dcE7b71494274302D4b75a1447c until a migration to the new 0xC25D093D3A3f58952252D2e763BEAF2559dc9737 has been manually executed."
+        "Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h."
      values.getL2OutputEx:
-        []
      values.getL2OutputExLatest:
-        "EXPECT_REVERT"
      fieldMeta.getL2OutputExLatest:
-        {"severity":"HIGH","description":"As soon as this returns a value, Zircuit has transitioned to the v2 verifier. Remove the v1 verifier description string from the contract template."}
    }
```

Generated with discovered.json: 0x7910094b1e0b0816459fe74dd6ff06e3524e684f

# Diff at Tue, 11 Mar 2025 11:59:58 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a75ac906056abb236c14b626853813f468099f57 block: 21829908
- current block number: 22022908

## Description

as a part of [the Garfield mainnet upgrade](https://www.zircuit.com/blog/zircuit-technical-roadmap-part-i-performant-provers), a new verifier without dummy proof support is deployed. This upgrade only affects L2OutputOracle and the associated proof system. 

### L2OutputOracle

- `proposeL2OutputV2()`, `verifyV2()` added. these target the new verifierV2 which does not accept empty proofs like the previous one
- `bootstrapV2()` added: this fn is a permissioned switch to migrate from the old to the new verifier. but it can also be called after already having migrated by the permissioned proposer if `withdrawalKeepalivePeriodSeconds` have passed without any state update. can be used as a backdoor because it accepts l2 outputs without proof.

## Watched changes

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.minimumGasLimit:
-        21000000
+        9000000
      values.resourceConfig.maxResourceLimit:
-        20000000
+        8000000
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      directlyReceivedPermissions.9:
+        {"permission":"upgrade","from":"0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"}
      directlyReceivedPermissions.8.from:
-        "0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
+        "0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h. This contract also supports dummy proofs via the old 0x6BCe7408c0781dcE7b71494274302D4b75a1447c until a migration to the new 0xC25D093D3A3f58952252D2e763BEAF2559dc9737 has been manually executed.
      template:
-        "opstack/L2OutputOracle"
+        "opstack/zircuit/L2OutputOracle"
      sourceHashes.1:
-        "0x3190c62a59b62169498d1f61c08c5c722c70cc0a6aaa37b185fd3f8014941b96"
+        "0x60e391caee355fef81909391d0660c897c79e6ba836e46f45d51968313188073"
      description:
-        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."
+        "Entrypoint for permissioned proposers to propose new L2 outputs (state roots). New proposals have to be accompanied by a zk-SNARK proof of a correct state transition, but there currently is a backdoor that lets this contract accept a state root without proof if the operator has not updated the state in 4h. This contract also supports dummy proofs via the old 0x6BCe7408c0781dcE7b71494274302D4b75a1447c until a migration to the new 0xC25D093D3A3f58952252D2e763BEAF2559dc9737 has been manually executed."
      values.$implementation:
-        "0x98DFF0828C8f870c31E209f35dF7ed22d194Ea9B"
+        "0xeE646fEA9b1D7f89ae92266c5d7E799158416ca4"
      values.$pastUpgrades.3:
+        ["2025-03-11T01:01:59.000Z","0x82c8840f615a9681634471d0ca91ae7ab00e483dbc01dbf4b16a0efe042c7e2a",["0xeE646fEA9b1D7f89ae92266c5d7E799158416ca4"]]
      values.$pastUpgrades.2:
+        ["2025-03-11T01:01:59.000Z","0x82c8840f615a9681634471d0ca91ae7ab00e483dbc01dbf4b16a0efe042c7e2a",["0xE14b12F4843447114A093D99Dc9322b93a967DE6"]]
      values.$upgradeCount:
-        2
+        4
      values.getL2OutputRootWithFinalization:
-        [["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719963923],["0x6377018657879415a6e998472dc6a28b263a8d6dffdb20f8754d4e3944bc7ee7",1720011659],["0x5b51d6381ef6f819d7134be5323374781f3d3f591c552ca39893732df2127984",1720011683],["0xeb12340cbcbc7af2fca27ce389d0162a0cfde9d134bea78a2e538b83ef0faabf",1720011719],["0x55b30b87e1b913e3af502ebe5e12d5df6d4cfd3771b2a3deff43504f9abc8d5f",1720011767]]
      values.SUBMISSION_INTERVAL:
-        1
      values.submissionInterval:
-        1
      values.version:
-        "1.4.0"
+        "2.0.0"
      values.getL2OutputEx:
+        []
+++ description: As soon as this returns a value, Zircuit has transitioned to the v2 verifier. Remove the v1 verifier description string from the contract template.
+++ severity: HIGH
      values.getL2OutputExLatest:
+        "EXPECT_REVERT"
      values.l2ChainId:
+        48900
      values.verifierV2:
+        "0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
      values.withdrawalKeepalivePeriodSeconds:
+        14400
      values.withdrawalKeepalivePeriodSecondsFmt:
+        "4h"
      errors:
-        {"getL2OutputRootWithFinalization":"Processing error occurred."}
      fieldMeta.FINALIZATION_PERIOD_SECONDS:
-        {"description":"Challenge period (Number of seconds until a state root is finalized)."}
      fieldMeta.getL2OutputExLatest:
+        {"severity":"HIGH","description":"As soon as this returns a value, Zircuit has transitioned to the v2 verifier. Remove the v1 verifier description string from the contract template."}
    }
```

```diff
    contract ZircuitMultiSig1 (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","from":"0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
      receivedPermissions.10.from:
-        "0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
+        "0xC25D093D3A3f58952252D2e763BEAF2559dc9737"
    }
```

```diff
+   Status: CREATED
    contract VerifierV2 (0xC25D093D3A3f58952252D2e763BEAF2559dc9737)
    +++ description: ZK verifier that verifies zk-SNARKs using the PLONK proving system to prove correct EVM state transitions. Core of the proof system.
```

## Source code changes

```diff
.../L2OutputOracle/L2OutputOracle.sol              |  323 ++++-
 .../zircuit/ethereum/.flat/VerifierV2/Proxy.p.sol  |  201 +++
 .../ethereum/.flat/VerifierV2/VerifierV2.sol       | 1498 ++++++++++++++++++++
 3 files changed, 2003 insertions(+), 19 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21829908 (main branch discovery), not current.

```diff
    contract ZircuitMultiSig2 (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      name:
-        "ZircuitGuardianMultiSig"
+        "ZircuitMultiSig2"
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      template:
-        "opstack/SuperchainConfig_zircuit"
+        "opstack/zircuit/SuperchainConfig"
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.getL2OutputRootWithFinalization:
+        [["0x2e746edcf4ff072457c6b8d6297c74251da7bf649ca04bcd2d30ca1a4e6ab292",1719963923],["0x6377018657879415a6e998472dc6a28b263a8d6dffdb20f8754d4e3944bc7ee7",1720011659],["0x5b51d6381ef6f819d7134be5323374781f3d3f591c552ca39893732df2127984",1720011683],["0xeb12340cbcbc7af2fca27ce389d0162a0cfde9d134bea78a2e538b83ef0faabf",1720011719],["0x55b30b87e1b913e3af502ebe5e12d5df6d4cfd3771b2a3deff43504f9abc8d5f",1720011767]]
      errors:
+        {"getL2OutputRootWithFinalization":"Processing error occurred."}
    }
```

```diff
    contract ZircuitMultiSig1 (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      name:
-        "ZircuitAdminMultiSig"
+        "ZircuitMultiSig1"
    }
```

Generated with discovered.json: 0x08612676f8b73c8e0f95dafaf09c8f38fe7472bb

# Diff at Tue, 04 Mar 2025 11:26:53 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21829908
- current block number: 21829908

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21829908 (main branch discovery), not current.

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0x687c1db49561c838dbea1691a639e367c670584e

# Diff at Tue, 04 Mar 2025 10:40:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21829908
- current block number: 21829908

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21829908 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        20219921
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        20219927
    }
```

```diff
    contract ZircuitGuardianMultiSig (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      sinceBlock:
+        20219691
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        20219924
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        20219925
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      sinceBlock:
+        20219915
    }
```

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: This contract verifies ZK proofs (if provided). There is an intentional dummy backdoor allowing to call this contract without a proof.
      sinceBlock:
+        20219930
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      sinceBlock:
+        20219917
    }
```

```diff
    contract L1ERC20TokenBridge (0x912C7271a6A3622dfb8B218eb46a6122aB046C79) {
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
      sinceBlock:
+        20771597
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        20219923
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        20219929
    }
```

```diff
    contract ZircuitAdminMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      sinceBlock:
+        20219688
    }
```

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        20219928
    }
```

Generated with discovered.json: 0x7f675caaa2185f631ea768abe2b8e224cae185c2

# Diff at Wed, 26 Feb 2025 10:33:17 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21829908
- current block number: 21829908

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21829908 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

Generated with discovered.json: 0xdba32a5975538f5a659ecb1c0507aa9f3fe806a8

# Diff at Fri, 21 Feb 2025 14:12:09 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21829908
- current block number: 21829908

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21829908 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ZircuitAdminMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      severity:
+        "HIGH"
    }
```

Generated with discovered.json: 0x91c227cc6de096996cdb48c7dda94a83d022f9f2

# Diff at Fri, 21 Feb 2025 09:00:29 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21829908
- current block number: 21829908

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21829908 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      categories:
-        ["Gateways&Escrows"]
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

Generated with discovered.json: 0xfe3a9754dd0fadd8fa303ab31b906672b3a0dc2d

# Diff at Wed, 12 Feb 2025 11:31:38 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@554a6f0e6aa688c758b37653d0be7eb446f9152e block: 21773698
- current block number: 21829908

## Description

System contracts upgrade:

OptimismPortal, L1StandardBridge: transferThrottle removed.

L2OutputOracle: `getL2OutputRootWithFinalization()` added which independently from the OptiPortal returns the finalization status of state roots.

## Watched changes

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      template:
-        "opstack/OptimismPortal_zircuit"
+        "opstack/OptimismPortal"
      sourceHashes.1:
-        "0x9388575e8cf83880125e7770a596c83a0ad9c191b71f1990544987cbd0dbd4c0"
+        "0xb7c0fa59b37014e507a0e86791007823e5a5548fe3523b6fcf3fb383c0e8c24e"
      description:
-        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version of the OptimismPortal has inbuilt flow controls that can throttle eth deposits and withdrawals automatically based on volume over time."
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
      values.$implementation:
-        "0xde8B916B972cE3c27C21157Fc2b107c413062b9d"
+        "0xb6714d9808909b9383B09aD7Ea4Bc7E59b3B0E20"
      values.$pastUpgrades.3:
+        ["2025-02-12T09:23:47.000Z","0x19e7944c32b28126488482597f707797b60c4c3201abacdba5b9ea00b31cfbb4",["0xb6714d9808909b9383B09aD7Ea4Bc7E59b3B0E20"]]
      values.$upgradeCount:
-        3
+        4
      values.ethThrottleDeposits:
-        {"maxAmountPerPeriod":0,"periodLength":0,"maxAmountTotal":0}
      values.ethThrottleWithdrawals:
-        {"maxAmountPerPeriod":0,"periodLength":3600,"maxAmountTotal":0}
      values.getEthThrottleDepositsCredits:
-        "115792089237316195423570985008687907853269984665640564039457584007913129639935"
      values.getEthThrottleWithdrawalsCredits:
-        "115792089237316195423570985008687907853269984665640564039457584007913129639935"
      values.version:
-        "1.8.0"
+        "2.0.2"
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x3a72e01a50e4baf0c333aa3ad2413675a95c2fc68a18d8a95b3a65179e98ccbc"
+        "0x751d149755c8de663c6b1eb488f5d145ad3e9aa81561545e375a6cb8adbd0f6c"
      values.$implementation:
-        "0xA4ba8bd753695B6121722CBB7cd81c71BCFBCA28"
+        "0xf829F2B0d741712198Aa3F0Be88b68Ec2aB5024b"
      values.$pastUpgrades.4:
+        ["2025-02-12T09:23:47.000Z","0x19e7944c32b28126488482597f707797b60c4c3201abacdba5b9ea00b31cfbb4",["0xf829F2B0d741712198Aa3F0Be88b68Ec2aB5024b"]]
      values.$upgradeCount:
-        4
+        5
      values.ethThrottleDeposits:
-        {"maxAmountPerPeriod":0,"periodLength":2592000,"maxAmountTotal":0}
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x2f020370d4312debb7d9c97dbf80a48a0a0ee81d261d6d239d6b01d0dd076c81"
+        "0x3190c62a59b62169498d1f61c08c5c722c70cc0a6aaa37b185fd3f8014941b96"
      values.$implementation:
-        "0xaaF7FCc7252eb739E0001D8727800deAE04A84f1"
+        "0x98DFF0828C8f870c31E209f35dF7ed22d194Ea9B"
      values.$pastUpgrades.1:
+        ["2025-02-12T09:23:47.000Z","0x19e7944c32b28126488482597f707797b60c4c3201abacdba5b9ea00b31cfbb4",["0x98DFF0828C8f870c31E209f35dF7ed22d194Ea9B"]]
      values.$upgradeCount:
-        1
+        2
    }
```

## Source code changes

```diff
.../L1StandardBridge/L1StandardBridge.sol          | 254 +----------------
 .../L2OutputOracle/L2OutputOracle.sol              |  17 +-
 .../OptimismPortal/OptimismPortal.sol              | 305 ++++-----------------
 3 files changed, 75 insertions(+), 501 deletions(-)
```

Generated with discovered.json: 0xa003963723669f119d203a3b20c3a145fe8ba7eb

# Diff at Mon, 10 Feb 2025 19:05:05 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21773698
- current block number: 21773698

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21773698 (main branch discovery), not current.

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0x5bdcadeb20b8e969cf7891011d814b99f257ad2d

# Diff at Tue, 04 Feb 2025 14:52:12 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0b255b1e33d3bf85933cb640f6762fa0c8f26ff4 block: 21564418
- current block number: 21773698

## Description

discodrive!

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21564418 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version of the OptimismPortal has inbuilt flow controls that can throttle eth deposits and withdrawals automatically based on volume over time.
      issuedPermissions.1.to:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      issuedPermissions.1.via.0:
+        {"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      issuedPermissions.0.to:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      issuedPermissions.0.via.0:
+        {"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}
    }
```

```diff
    contract ZircuitGuardianMultiSig (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","description":"manage roles including the guardian role."}
      receivedPermissions.1:
+        {"permission":"guard","from":"0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"}
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.to:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      issuedPermissions.2.via.0:
+        {"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.to:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      issuedPermissions.0.via.0:
+        {"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}
      categories:
+        ["Gateways&Escrows"]
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"},{"permission":"upgrade","from":"0x2a721cBE81a128be0F01040e3353c3805A5EA091"},{"permission":"upgrade","from":"0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"},{"permission":"upgrade","from":"0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8","description":"upgrading the bridge implementation can give access to all funds escrowed therein."},{"permission":"upgrade","from":"0x6BCe7408c0781dcE7b71494274302D4b75a1447c"},{"permission":"upgrade","from":"0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"},{"permission":"upgrade","from":"0x92Ef6Af472b39F1b363da45E35530c24619245A4"},{"permission":"upgrade","from":"0x994eEb321F9cD79B077a5455fC248c77f30Dd244"},{"permission":"upgrade","from":"0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"},{"permission":"upgrade","from":"0x2a721cBE81a128be0F01040e3353c3805A5EA091"},{"permission":"upgrade","from":"0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"},{"permission":"upgrade","from":"0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8","description":"upgrading the bridge implementation can give access to all funds escrowed therein."},{"permission":"upgrade","from":"0x6BCe7408c0781dcE7b71494274302D4b75a1447c"},{"permission":"upgrade","from":"0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"},{"permission":"upgrade","from":"0x92Ef6Af472b39F1b363da45E35530c24619245A4"},{"permission":"upgrade","from":"0x994eEb321F9cD79B077a5455fC248c77f30Dd244"},{"permission":"upgrade","from":"0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"}]
    }
```

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: This contract verifies ZK proofs (if provided). There is an intentional dummy backdoor allowing to call this contract without a proof.
      issuedPermissions.0.to:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      issuedPermissions.0.via.0:
+        {"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}
      description:
+        "This contract verifies ZK proofs (if provided). There is an intentional dummy backdoor allowing to call this contract without a proof."
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system.
      issuedPermissions.3:
+        {"permission":"upgrade","to":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
      issuedPermissions.2:
+        {"permission":"interact","to":"0x2c0B27F7C8F083B539557a0bA787041BF22DB276","description":"manage roles including the guardian role.","via":[]}
      issuedPermissions.1:
+        {"permission":"guard","to":"0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.to:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
      values.monitorAC:
+        ["0xf9Fda17D91383120D59a7c60eAEA8Bd7319B5AE5"]
      template:
+        "opstack/SuperchainConfig_zircuit"
      description:
+        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and access control for configuring actors who can pause and unpause the system."
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.to:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      issuedPermissions.2.via.0:
+        {"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.to:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      issuedPermissions.0.via.0:
+        {"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}
    }
```

```diff
    contract ZircuitAdminMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      name:
-        "ZircuitMultiSig"
+        "ZircuitAdminMultiSig"
      receivedPermissions.10:
+        {"permission":"upgrade","from":"0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
      receivedPermissions.9:
+        {"permission":"upgrade","from":"0x994eEb321F9cD79B077a5455fC248c77f30Dd244","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","from":"0x92Ef6Af472b39F1b363da45E35530c24619245A4","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","from":"0x6BCe7408c0781dcE7b71494274302D4b75a1447c","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","from":"0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","from":"0x2a721cBE81a128be0F01040e3353c3805A5EA091","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
      receivedPermissions.2:
+        {"permission":"upgrade","from":"0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1","via":[{"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]}
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.to:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      issuedPermissions.0.via.0:
+        {"address":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"}
      template:
+        "opstack/OptimismMintableERC20Factory"
      description:
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0xb0f3cada1cf73800cf4bcac358fd31b944542102

# Diff at Tue, 04 Feb 2025 12:33:35 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21564418
- current block number: 21564418

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21564418 (main branch discovery), not current.

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ZircuitMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      receivedPermissions.1.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x7487ae6fc79f0a2562d8c6a7c6cd635322f48742

# Diff at Mon, 20 Jan 2025 11:10:23 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21564418
- current block number: 21564418

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21564418 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version of the OptimismPortal has inbuilt flow controls that can throttle eth deposits and withdrawals automatically based on volume over time.
      issuedPermissions.1.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.1.to:
+        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.0.target:
-        "0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
      issuedPermissions.0.to:
+        "0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      issuedPermissions.0.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.0.to:
+        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
    }
```

```diff
    contract ZircuitGuardianMultiSig (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
      receivedPermissions.0.from:
+        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.2.to:
+        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.1.target:
-        "0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145"
      issuedPermissions.1.to:
+        "0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145"
      issuedPermissions.0.target:
-        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      issuedPermissions.0.to:
+        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.0.to:
+        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      receivedPermissions.8.target:
-        "0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
      receivedPermissions.8.from:
+        "0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
      receivedPermissions.7.target:
-        "0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
      receivedPermissions.7.from:
+        "0x994eEb321F9cD79B077a5455fC248c77f30Dd244"
      receivedPermissions.6.target:
-        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      receivedPermissions.6.from:
+        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      receivedPermissions.5.target:
-        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      receivedPermissions.5.from:
+        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      receivedPermissions.4.target:
-        "0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
      receivedPermissions.4.from:
+        "0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
      receivedPermissions.3.target:
-        "0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
      receivedPermissions.3.from:
+        "0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
      receivedPermissions.2.target:
-        "0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      receivedPermissions.2.from:
+        "0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      receivedPermissions.1.target:
-        "0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      receivedPermissions.1.from:
+        "0x2a721cBE81a128be0F01040e3353c3805A5EA091"
      receivedPermissions.0.target:
-        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
      receivedPermissions.0.from:
+        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
    }
```

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.0.to:
+        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.0.to:
+        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.2.to:
+        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.1.target:
-        "0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65"
      issuedPermissions.1.to:
+        "0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65"
      issuedPermissions.0.target:
-        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
      issuedPermissions.0.to:
+        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.0.to:
+        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
    }
```

```diff
    contract ZircuitMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      receivedPermissions.1.target:
-        "0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      receivedPermissions.1.from:
+        "0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      receivedPermissions.0.target:
-        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      receivedPermissions.0.from:
+        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
    }
```

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
      issuedPermissions.0.to:
+        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
    }
```

Generated with discovered.json: 0xb4f194ab21d15e9cd10698814e227839d45f81fb

# Diff at Wed, 08 Jan 2025 09:08:58 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 21564418
- current block number: 21564418

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21564418 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0x08cf2c4e25744f7a6789f00dfd8095dbc77dd493

# Diff at Mon, 06 Jan 2025 09:06:32 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@76c326507f3e17f647665da0edde4da6efb7079d block: 21388259
- current block number: 21564418

## Description

Add external wsteth escrow (matches template).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21388259 (main branch discovery), not current.

```diff
+   Status: CREATED
    contract L1ERC20TokenBridge (0x912C7271a6A3622dfb8B218eb46a6122aB046C79)
    +++ description: Escrow for custom external tokens that use the canonical bridge for messaging but are governed externally.
```

Generated with discovered.json: 0xe28dc8a373f6a6e9c1c5f56db7248039a2e48164

# Diff at Thu, 12 Dec 2024 18:36:42 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@fa5a98638066331a8ea6329a256a3462e7da2b3a block: 21366345
- current block number: 21388259

## Description

Changed finalization period from 5 hours to 4.
Throttling checks are disabled since ethThrottleWithdrawals.maxAmountPerPeriod is set to 0.

## Watched changes

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version of the OptimismPortal has inbuilt flow controls that can throttle eth deposits and withdrawals automatically based on volume over time.
      values.ethThrottleWithdrawals.maxAmountPerPeriod:
-        "1000000000000000000000"
+        0
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
+++ description: Challenge period (Number of seconds until a state root is finalized).
      values.FINALIZATION_PERIOD_SECONDS:
-        18000
+        14400
      values.finalizationPeriodSeconds:
-        18000
+        14400
    }
```

Generated with discovered.json: 0xf3cc94b95e05fcc954432c345ea9fbac05ea834f

# Diff at Mon, 09 Dec 2024 17:31:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@02974be0caac873bba9178e618086aa67aaf0b90 block: 21334344
- current block number: 21366345

## Description

Moved the zircuit-specific OptiPortal away from the default op stack template as it has custom flow control.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21334344 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version of the OptimismPortal has inbuilt flow controls that can throttle eth deposits and withdrawals automatically based on volume over time.
      template:
-        "opstack/OptimismPortal"
+        "opstack/OptimismPortal_zircuit"
      description:
-        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version of the OptimismPortal has inbuilt flow controls that can throttle eth deposits and withdrawals automatically based on volume over time."
    }
```

Generated with discovered.json: 0x6b1ef83ce197665a204bcae5f0602a71929c06aa

# Diff at Thu, 05 Dec 2024 05:56:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7dc480bf5499525d0b44afce03521538ecc8ec73 block: 20827058
- current block number: 21334344

## Description

Minor upgrade to the verifier to support another type of dummy proof (`0xFFFF`).
```
if (_proof.length == 2 && (bytes2(_proof) == 0xDEAD || bytes2(_proof) == 0xFFFF)) {
            return bytes("");
        }
```

## Watched changes

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: None
      sourceHashes.1:
-        "0x15cce087eeab52950ec9f98df3ec3bb507edb1fac086fa0674aad4994d49049d"
+        "0xa755414175ee27be390c32c78aaacaaf640fea05cd3198de33257a27f282b91f"
      values.$implementation:
-        "0x13A06FF21E46BCCd4B03E5Cb04372bB7aE7f2168"
+        "0xa1f99E9E8D23B4945b62eAFF65eCf3D0dE6a0a5e"
      values.$pastUpgrades.3:
+        ["2024-12-04T15:21:23.000Z","0xa77ba9edb866b52cd4f676f0ff60cc38e85987d4cee650fc232a2a9d13c00dc6",["0xa1f99E9E8D23B4945b62eAFF65eCf3D0dE6a0a5e"]]
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "0c13cfbb19b823f524a346e7ff5b352e24b8d79b"
+        "c3131379c4bf618f2135c29547049b46923f7dca"
    }
```

## Source code changes

```diff
.../zircuit/ethereum/{.flat@20827058 => .flat}/Verifier/Verifier.sol  | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
```

Generated with discovered.json: 0x09f3f25dd9125f5444f20f332977639589728e0e

# Diff at Fri, 01 Nov 2024 12:11:01 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 20827058
- current block number: 20827058

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20827058 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      receivedPermissions.3.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0xe57302eb0fb8026c2ea303740cc2c0df47e41c4d

# Diff at Tue, 29 Oct 2024 13:21:12 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 20827058
- current block number: 20827058

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20827058 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta:
+        {"FINALIZATION_PERIOD_SECONDS":{"description":"Challenge period (Number of seconds until a state root is finalized)."}}
    }
```

Generated with discovered.json: 0x0283b722ef661fc771dad94496d924f326b0465a

# Diff at Mon, 21 Oct 2024 12:50:29 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20827058
- current block number: 20827058

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20827058 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      descriptions:
-        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
      description:
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      descriptions:
-        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      description:
+        "Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      descriptions:
-        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      description:
+        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      descriptions:
-        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
      description:
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      descriptions:
-        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
      description:
+        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      descriptions:
-        ["Used to bridge ERC-721 tokens from host chain to this chain."]
      description:
+        "Used to bridge ERC-721 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0x6d4521da31477fee385b3d2158ab0b51eb18fec8

# Diff at Mon, 21 Oct 2024 11:12:19 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20827058
- current block number: 20827058

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20827058 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades.2.2:
+        ["0xde8B916B972cE3c27C21157Fc2b107c413062b9d"]
      values.$pastUpgrades.2.1:
-        ["0xde8B916B972cE3c27C21157Fc2b107c413062b9d"]
+        "0x472c4b57b3828c3f8a846702da5707eccb216d672b4ede4eb4186ffe606b14b3"
      values.$pastUpgrades.1.2:
+        ["0x304a52C8354f323672191Ebf1347Cd3d494Ea830"]
      values.$pastUpgrades.1.1:
-        ["0x304a52C8354f323672191Ebf1347Cd3d494Ea830"]
+        "0xf3c21a1c1d5df7cd11018e70254ed8b78bba36107c8231dfee6ff1b1c5702196"
      values.$pastUpgrades.0.2:
+        ["0x8Ab1b1E21c2f229a7bB1430CF3ADfb0644a69ab7"]
      values.$pastUpgrades.0.1:
-        ["0x8Ab1b1E21c2f229a7bB1430CF3ADfb0644a69ab7"]
+        "0x67e7390665dd0d4d9d7ad86cf3ae11c0dce8d7538b69d5fc15d176b36474e08f"
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.0.2:
+        ["0x6c01D349d3010Cc2953fFA0A5e8d176fc273B834"]
      values.$pastUpgrades.0.1:
-        ["0x6c01D349d3010Cc2953fFA0A5e8d176fc273B834"]
+        "0xba20c00dc03b009737ebbcaa3db1263524a1322c5984a4f51fbf7c4ebc979575"
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades.0.2:
+        ["0xA03E2f3Ee6dBa20411A2326D7FA9CCCc6a9A53de"]
      values.$pastUpgrades.0.1:
-        ["0xA03E2f3Ee6dBa20411A2326D7FA9CCCc6a9A53de"]
+        "0x9cebd2cdbd71bf96668e003794de90cf09858ccebb8f93c41e3d7822df207505"
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      values.$pastUpgrades.3.2:
+        ["0xA4ba8bd753695B6121722CBB7cd81c71BCFBCA28"]
      values.$pastUpgrades.3.1:
-        ["0xA4ba8bd753695B6121722CBB7cd81c71BCFBCA28"]
+        "0x472c4b57b3828c3f8a846702da5707eccb216d672b4ede4eb4186ffe606b14b3"
      values.$pastUpgrades.2.2:
+        ["0x0Fc6203310c494963eBAdd1157780a613B67eCDf"]
      values.$pastUpgrades.2.1:
-        ["0x0Fc6203310c494963eBAdd1157780a613B67eCDf"]
+        "0xf3c21a1c1d5df7cd11018e70254ed8b78bba36107c8231dfee6ff1b1c5702196"
      values.$pastUpgrades.1.2:
+        ["0xE14b12F4843447114A093D99Dc9322b93a967DE6"]
      values.$pastUpgrades.1.1:
-        ["0xE14b12F4843447114A093D99Dc9322b93a967DE6"]
+        "0xf3c21a1c1d5df7cd11018e70254ed8b78bba36107c8231dfee6ff1b1c5702196"
      values.$pastUpgrades.0.2:
+        ["0x7409668285336dBBe720bE3525AEe372Fce4c2ab"]
      values.$pastUpgrades.0.1:
-        ["0x7409668285336dBBe720bE3525AEe372Fce4c2ab"]
+        "0xd13642194be1a1b8947f8d3cd1504ec56ca67f4ba953cc45e4f135fb118a46f7"
    }
```

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: None
      values.$pastUpgrades.2.2:
+        ["0x13A06FF21E46BCCd4B03E5Cb04372bB7aE7f2168"]
      values.$pastUpgrades.2.1:
-        ["0x13A06FF21E46BCCd4B03E5Cb04372bB7aE7f2168"]
+        "0x535806593d5f6ff8537efafb51d759ec64c8e93cc4edbde4a5c55f7ef585bacc"
      values.$pastUpgrades.1.2:
+        ["0xA153Ec874DaB9e6590cFcf4DC3f5bb86FfaC08B9"]
      values.$pastUpgrades.1.1:
-        ["0xA153Ec874DaB9e6590cFcf4DC3f5bb86FfaC08B9"]
+        "0x539b48f8704b83bab6fa24d7b2c46c400a2240c99dd810ebe23fb55aa7399b18"
      values.$pastUpgrades.0.2:
+        ["0x6a8497798ae8B398608B49b003ECB23aC0756E06"]
      values.$pastUpgrades.0.1:
-        ["0x6a8497798ae8B398608B49b003ECB23aC0756E06"]
+        "0x4aadbfa3f415e08a48b58c5047394f912decf4410020f8412353b1e953f161a1"
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xA47314C96ab9572af656788e15143B459F99AE0f"]
      values.$pastUpgrades.0.1:
-        ["0xA47314C96ab9572af656788e15143B459F99AE0f"]
+        "0xb5e745182a810d657ce620881623f4109ba08309028552c87519442deef98a13"
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades.0.2:
+        ["0xaaF7FCc7252eb739E0001D8727800deAE04A84f1"]
      values.$pastUpgrades.0.1:
-        ["0xaaF7FCc7252eb739E0001D8727800deAE04A84f1"]
+        "0xb7f011bd8d0fabfe82b954ebee2fdb2bc366baa21dcceaedf227bf8cf6803232"
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.0.2:
+        ["0x3B21dC86c412aC34fF4c679497b274509D73cDcC"]
      values.$pastUpgrades.0.1:
-        ["0x3B21dC86c412aC34fF4c679497b274509D73cDcC"]
+        "0xd6346f4354e7b4f58d6ef747d0ac04afa4c80319963ac187a69403ff1dcebdc8"
    }
```

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xf885DA6A3B4c93905b02f36f9a13680922A554b0"]
      values.$pastUpgrades.0.1:
-        ["0xf885DA6A3B4c93905b02f36f9a13680922A554b0"]
+        "0x25c6d394396aef5f15c5f4fd388c8ebf206b71dfe6ced6d1933573016d7cee77"
    }
```

Generated with discovered.json: 0xffc1f4e59cfb0817460af8d85544d63023976fb2

# Diff at Wed, 16 Oct 2024 11:43:13 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 20827058
- current block number: 20827058

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20827058 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0x2c0B27F7C8F083B539557a0bA787041BF22DB276"
    }
```

```diff
    contract ZircuitGuardianMultiSig (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      roles:
-        ["Guardian"]
      receivedPermissions:
+        [{"permission":"guard","target":"0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"}]
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.1.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0xAF1E4f6a47af647F87C0Ec814d8032C4a4bFF145"
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}
      issuedPermissions.1:
+        {"permission":"propose","target":"0xE8C20EA8eF100d7aa3846616E5D07A5aBb067C65","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257"
+        "0xC463EaC02572CC964D43D2414023E2c6B62bAF38"
    }
```

```diff
    contract ZircuitMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      roles:
-        ["Challenger"]
      receivedPermissions.1:
+        {"permission":"configure","target":"0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."}
      receivedPermissions.0.permission:
-        "configure"
+        "challenge"
      receivedPermissions.0.target:
-        "0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
+        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      receivedPermissions.0.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

Generated with discovered.json: 0x8d402841bbe226ee88c8e03608a48f88597290b3

# Diff at Mon, 14 Oct 2024 10:58:02 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20827058
- current block number: 20827058

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20827058 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes:
+        ["0x58e0fa3818df29fbb7de4e09a8c62f8952335a4ac32e30256ae72fd9681d7b50","0x9388575e8cf83880125e7770a596c83a0ad9c191b71f1990544987cbd0dbd4c0"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes:
+        ["0x58e0fa3818df29fbb7de4e09a8c62f8952335a4ac32e30256ae72fd9681d7b50","0x1e3673770550301c22eadd847cc822cfbc995c36019d1dfce07b2ec9cffd930f"]
    }
```

```diff
    contract ZircuitGuardianMultiSig (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes:
+        ["0x58e0fa3818df29fbb7de4e09a8c62f8952335a4ac32e30256ae72fd9681d7b50","0x06f2d961bb4a244d73779f83003fd66fcda3cc297693cd348d8ac1aa8c29dc63"]
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      sourceHashes:
+        ["0x58e0fa3818df29fbb7de4e09a8c62f8952335a4ac32e30256ae72fd9681d7b50","0x3a72e01a50e4baf0c333aa3ad2413675a95c2fc68a18d8a95b3a65179e98ccbc"]
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      sourceHashes:
+        ["0x9097b28161923c9e2353a796f1580ecf8bf3415bae9a69f49102bdf7a1b94da8"]
    }
```

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: None
      sourceHashes:
+        ["0x58e0fa3818df29fbb7de4e09a8c62f8952335a4ac32e30256ae72fd9681d7b50","0x15cce087eeab52950ec9f98df3ec3bb507edb1fac086fa0674aad4994d49049d"]
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: None
      sourceHashes:
+        ["0x58e0fa3818df29fbb7de4e09a8c62f8952335a4ac32e30256ae72fd9681d7b50","0x39037837abcc5e06ffe85b07ad5f5ce901ed8551155a1b3b81cfd181bd683593"]
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes:
+        ["0x58e0fa3818df29fbb7de4e09a8c62f8952335a4ac32e30256ae72fd9681d7b50","0x2f020370d4312debb7d9c97dbf80a48a0a0ee81d261d6d239d6b01d0dd076c81"]
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes:
+        ["0x58e0fa3818df29fbb7de4e09a8c62f8952335a4ac32e30256ae72fd9681d7b50","0x7328459427570e205526a415613989750227c38d95138613a718c573132fdd17"]
    }
```

```diff
    contract ZircuitMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: None
      sourceHashes:
+        ["0x58e0fa3818df29fbb7de4e09a8c62f8952335a4ac32e30256ae72fd9681d7b50","0xae58fedc9cba4efd31498542acf99901aec1544412fb8cf69fa5c7e804602cc7"]
    }
```

Generated with discovered.json: 0x504f3c5a439bf4c23b96ea7798ec84dc7a81ca5f

# Diff at Tue, 01 Oct 2024 11:11:57 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20827058
- current block number: 20827058

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20827058 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades:
+        [["2024-07-02T16:13:23.000Z",["0x8Ab1b1E21c2f229a7bB1430CF3ADfb0644a69ab7"]],["2024-07-16T08:48:59.000Z",["0x304a52C8354f323672191Ebf1347Cd3d494Ea830"]],["2024-07-17T12:11:35.000Z",["0xde8B916B972cE3c27C21157Fc2b107c413062b9d"]]]
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades:
+        [["2024-07-02T16:12:35.000Z",["0x6c01D349d3010Cc2953fFA0A5e8d176fc273B834"]]]
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades:
+        [["2024-07-02T16:11:47.000Z",["0xA03E2f3Ee6dBa20411A2326D7FA9CCCc6a9A53de"]]]
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      values.$pastUpgrades:
+        [["2024-07-02T16:11:59.000Z",["0x7409668285336dBBe720bE3525AEe372Fce4c2ab"]],["2024-07-16T08:48:59.000Z",["0xE14b12F4843447114A093D99Dc9322b93a967DE6"]],["2024-07-16T08:48:59.000Z",["0x0Fc6203310c494963eBAdd1157780a613B67eCDf"]],["2024-07-17T12:11:35.000Z",["0xA4ba8bd753695B6121722CBB7cd81c71BCFBCA28"]]]
    }
```

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-07-02T16:13:35.000Z",["0x6a8497798ae8B398608B49b003ECB23aC0756E06"]],["2024-07-03T09:00:47.000Z",["0xA153Ec874DaB9e6590cFcf4DC3f5bb86FfaC08B9"]],["2024-08-12T16:32:59.000Z",["0x13A06FF21E46BCCd4B03E5Cb04372bB7aE7f2168"]]]
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-07-02T16:08:11.000Z",["0xA47314C96ab9572af656788e15143B459F99AE0f"]]]
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades:
+        [["2024-07-02T16:12:59.000Z",["0xaaF7FCc7252eb739E0001D8727800deAE04A84f1"]]]
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades:
+        [["2024-07-02T16:12:11.000Z",["0x3B21dC86c412aC34fF4c679497b274509D73cDcC"]]]
    }
```

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-07-02T16:12:23.000Z",["0xf885DA6A3B4c93905b02f36f9a13680922A554b0"]]]
    }
```

Generated with discovered.json: 0x7739dd387f09b162dfd31f9caa7e750639621a36

# Diff at Wed, 25 Sep 2024 10:35:52 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@e8c4fe6b10f7918ebbd761bc35018ba84053b08c block: 20619826
- current block number: 20827058

## Description

Limits changed. The maximum total deposit limit is removed (unlimited) and withdrawal limits per period are raised.

## Watched changes

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.ethThrottleDeposits.maxAmountTotal:
-        "3000000000000000000000"
+        0
      values.ethThrottleWithdrawals.maxAmountPerPeriod:
-        "500000000000000000000"
+        "1000000000000000000000"
      values.getEthThrottleWithdrawalsCredits:
-        "500000000000000000000"
+        "1000000000000000000000"
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      values.ethThrottleDeposits.maxAmountPerPeriod:
-        "50000000000000000000"
+        0
    }
```

Generated with discovered.json: 0x8ec193a124244817461cb28bc56248ba72ba973e

# Diff at Sun, 08 Sep 2024 17:24:52 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fd881462cca0d7ef4519f907f3c6cfd5fe1cde8f block: 20619826
- current block number: 20619826

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20619826 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: None
      descriptions:
-        ["It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component."]
      receivedPermissions.3.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
    }
```

```diff
    contract ZircuitMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: None
      descriptions:
-        ["It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."]
      receivedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

Generated with discovered.json: 0xed1a5ff267d65269cdac030b1e7d6b49475b8871

# Diff at Fri, 30 Aug 2024 08:01:42 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20619826
- current block number: 20619826

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20619826 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      receivedPermissions.8.via:
-        []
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

```diff
    contract ZircuitMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x5f23bb0b276568036f80cd0694ccc59eac7d6d7d

# Diff at Fri, 23 Aug 2024 09:56:30 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20584587
- current block number: 20584587

## Description

Config changes related to changing grantedPermissions to issuedPermissions.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20584587 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$upgradeCount:
+        3
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$upgradeCount:
+        1
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$upgradeCount:
+        1
      issuedPermissions:
+        [{"permission":"configure","target":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[]},{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      values.$upgradeCount:
+        4
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      assignedPermissions:
-        {"upgrade":["0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1","0x2a721cBE81a128be0F01040e3353c3805A5EA091","0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff","0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8","0x6BCe7408c0781dcE7b71494274302D4b75a1447c","0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","0x92Ef6Af472b39F1b363da45E35530c24619245A4","0x994eEb321F9cD79B077a5455fC248c77f30Dd244","0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1","via":[]},{"permission":"upgrade","target":"0x2a721cBE81a128be0F01040e3353c3805A5EA091","via":[]},{"permission":"upgrade","target":"0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff","via":[]},{"permission":"upgrade","target":"0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8","via":[]},{"permission":"upgrade","target":"0x6BCe7408c0781dcE7b71494274302D4b75a1447c","via":[]},{"permission":"upgrade","target":"0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","via":[]},{"permission":"upgrade","target":"0x92Ef6Af472b39F1b363da45E35530c24619245A4","via":[]},{"permission":"upgrade","target":"0x994eEb321F9cD79B077a5455fC248c77f30Dd244","via":[]},{"permission":"upgrade","target":"0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932","via":[]}]
    }
```

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: None
      values.$upgradeCount:
+        3
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: None
      values.$upgradeCount:
+        1
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$upgradeCount:
+        1
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$upgradeCount:
+        1
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract ZircuitMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.
      assignedPermissions:
-        {"configure":["0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"]}
      receivedPermissions:
+        [{"permission":"configure","target":"0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff","via":[]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: None
      values.$upgradeCount:
+        1
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

Generated with discovered.json: 0x8da8c2de0f2d0c615e4437db1483d52ecf12f157

# Diff at Thu, 22 Aug 2024 13:57:11 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@f2b78de1ce1e36fdbbec8b0ae072ca46ec7c1c8d block: 20563605
- current block number: 20584587

## Description

The Guardian Multisig (2/5) and Zircuit Multisig (6/8) now have more members and higher threshold. Previously the Zircuit Multisig was a 1/3 and we've missed adding the warning.

## Watched changes

```diff
    contract ZircuitGuardianMultiSig (0x2c0B27F7C8F083B539557a0bA787041BF22DB276) {
    +++ description: None
      values.$members.4:
+        "0x38809210f69ed6204E276d2Be6b15cd530698679"
      values.$members.3:
+        "0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
      values.$members.2:
+        "0x62C688FCa995e07632D64A9586896BB7EcD68567"
      values.$members.1:
+        "0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
      values.$members.0:
-        "0x38809210f69ed6204E276d2Be6b15cd530698679"
+        "0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
      values.$threshold:
-        1
+        2
      values.multisigThreshold:
-        "1 of 1 (100%)"
+        "2 of 5 (40%)"
    }
```

```diff
    contract ZircuitMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.
      values.$members.7:
+        "0x38809210f69ed6204E276d2Be6b15cd530698679"
      values.$members.6:
+        "0x62C688FCa995e07632D64A9586896BB7EcD68567"
      values.$members.5:
+        "0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
      values.$members.4:
+        "0x2F9072d5A8118a60ce41611AEe3e393D107f8Cec"
      values.$members.3:
+        "0x5E2a81d611e973C2ab1A4cAa71DD4E4Cdb2617d4"
      values.$members.2:
-        "0x38809210f69ed6204E276d2Be6b15cd530698679"
+        "0x63cbB9fA540F6249AE4A3576f48BF07609b3a355"
      values.$members.1:
-        "0x62C688FCa995e07632D64A9586896BB7EcD68567"
+        "0xC1Ea584f696ABF39044c18D510067f0Ce2cC8966"
      values.$members.0:
-        "0x0D5edFC67Ae336eddC91031FD6402EeAD6350CAb"
+        "0xD8399320cF3a6C7068DaC0C35ea5e74ddd650BD4"
      values.$threshold:
-        1
+        6
      values.multisigThreshold:
-        "1 of 3 (33%)"
+        "6 of 8 (75%)"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20563605 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      issuedPermissions:
-        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"configure","target":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[]},{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions:
-        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1","via":[]},{"permission":"upgrade","target":"0x2a721cBE81a128be0F01040e3353c3805A5EA091","via":[]},{"permission":"upgrade","target":"0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff","via":[]},{"permission":"upgrade","target":"0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8","via":[]},{"permission":"upgrade","target":"0x6BCe7408c0781dcE7b71494274302D4b75a1447c","via":[]},{"permission":"upgrade","target":"0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","via":[]},{"permission":"upgrade","target":"0x92Ef6Af472b39F1b363da45E35530c24619245A4","via":[]},{"permission":"upgrade","target":"0x994eEb321F9cD79B077a5455fC248c77f30Dd244","via":[]},{"permission":"upgrade","target":"0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932","via":[]}]
      assignedPermissions:
+        {"upgrade":["0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1","0x2a721cBE81a128be0F01040e3353c3805A5EA091","0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff","0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8","0x6BCe7408c0781dcE7b71494274302D4b75a1447c","0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","0x92Ef6Af472b39F1b363da45E35530c24619245A4","0x994eEb321F9cD79B077a5455fC248c77f30Dd244","0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"]}
    }
```

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract ZircuitMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.
      receivedPermissions:
-        [{"permission":"configure","target":"0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff","via":[]}]
      assignedPermissions:
+        {"configure":["0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"]}
    }
```

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

Generated with discovered.json: 0x3c39cd542517a443c87cfb7c168f96b603f1cd96

# Diff at Wed, 21 Aug 2024 10:06:39 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20563605
- current block number: 20563605

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20563605 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
+        [{"permission":"configure","target":"0xC463EaC02572CC964D43D2414023E2c6B62bAF38","via":[]},{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      assignedPermissions:
-        {"upgrade":["0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1","0x2a721cBE81a128be0F01040e3353c3805A5EA091","0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff","0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8","0x6BCe7408c0781dcE7b71494274302D4b75a1447c","0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","0x92Ef6Af472b39F1b363da45E35530c24619245A4","0x994eEb321F9cD79B077a5455fC248c77f30Dd244","0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1","via":[]},{"permission":"upgrade","target":"0x2a721cBE81a128be0F01040e3353c3805A5EA091","via":[]},{"permission":"upgrade","target":"0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff","via":[]},{"permission":"upgrade","target":"0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8","via":[]},{"permission":"upgrade","target":"0x6BCe7408c0781dcE7b71494274302D4b75a1447c","via":[]},{"permission":"upgrade","target":"0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0","via":[]},{"permission":"upgrade","target":"0x92Ef6Af472b39F1b363da45E35530c24619245A4","via":[]},{"permission":"upgrade","target":"0x994eEb321F9cD79B077a5455fC248c77f30Dd244","via":[]},{"permission":"upgrade","target":"0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932","via":[]}]
    }
```

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

```diff
    contract ZircuitMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38) {
    +++ description: It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.
      assignedPermissions:
-        {"configure":["0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"]}
      receivedPermissions:
+        [{"permission":"configure","target":"0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff","via":[]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257","via":[]}]
    }
```

Generated with discovered.json: 0xb13c2f3ee9724b0313aff13467b331ac62c7769b

# Diff at Mon, 19 Aug 2024 15:36:01 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@5417c4717b5cefeed17cd8419a7eb2dda22d4206 block: 20519354
- current block number: 20563605

## Description

Increased their withdrawal limits for ETH (amount that can be withdrawn before getting throttled) to 500 ETH and the deposit limit to 50 ETH.

## Watched changes

```diff
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.ethThrottleWithdrawals.maxAmountPerPeriod:
-        "300000000000000000000"
+        "500000000000000000000"
      values.getEthThrottleWithdrawalsCredits:
-        "300000000000000000000"
+        "500000000000000000000"
    }
```

```diff
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      values.ethThrottleDeposits.maxAmountPerPeriod:
-        "1000000000000000000"
+        "50000000000000000000"
    }
```

Generated with discovered.json: 0x202698101e977c3a33e24d85257db8d4fc2d0a62

# Diff at Tue, 13 Aug 2024 11:18:48 GMT:

- chain: ethereum
- author: Bartek Kiepuszewski (<bkiepuszewski@gmail.com>)
- comparing to: main@925407501fd3d01acc73c6851abc4b5c56e2e056 block: 20490461
- current block number: 20519354

## Description

Nothing significant has changed, likely a small upgrade to the circuit

## Watched changes

```diff
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c) {
    +++ description: None
      values.$implementation:
-        "0xA153Ec874DaB9e6590cFcf4DC3f5bb86FfaC08B9"
+        "0x13A06FF21E46BCCd4B03E5Cb04372bB7aE7f2168"
      values.version:
-        "6ad34d4fc0cb1cbbed736b058d02532e881f9674"
+        "0c13cfbb19b823f524a346e7ff5b352e24b8d79b"
    }
```

## Source code changes

```diff
.../Verifier/Verifier.sol                          | 166 ++++++++++-----------
 1 file changed, 83 insertions(+), 83 deletions(-)
```

Generated with discovered.json: 0x576473c0656040c6d9b2a979123507d0bb002581

# Diff at Fri, 09 Aug 2024 12:10:58 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@43f10227394a700c20a2a00a94db255d929b2777 block: 20490461
- current block number: 20490461

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20490461 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      assignedPermissions.upgrade.8:
-        "0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
+        "0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
      assignedPermissions.upgrade.6:
-        "0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932"
+        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
      assignedPermissions.upgrade.5:
-        "0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
+        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
      assignedPermissions.upgrade.4:
-        "0x92Ef6Af472b39F1b363da45E35530c24619245A4"
+        "0x6BCe7408c0781dcE7b71494274302D4b75a1447c"
      assignedPermissions.upgrade.3:
-        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
+        "0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
      assignedPermissions.upgrade.2:
-        "0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0"
+        "0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff"
      assignedPermissions.upgrade.0:
-        "0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8"
+        "0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1"
    }
```

Generated with discovered.json: 0xa87cd2a83ac938e7e57e7e3f83cdfa45e40f27f9

# Diff at Fri, 09 Aug 2024 11:46:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- current block number: 20490461

## Description

Initial discovery: Fork from the latest pre-FP OP stack contracts with added ZK proofs.

## Initial discovery

```diff
+   Status: CREATED
    contract OptimismPortal (0x17bfAfA932d2e23Bd9B909Fd5B4D2e2a27043fb1)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x2a721cBE81a128be0F01040e3353c3805A5EA091)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract ZircuitGuardianMultiSig (0x2c0B27F7C8F083B539557a0bA787041BF22DB276)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x30F82a1Ca89226E8b8815d6EbB728e3b18a428ff)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x386B76D9cA5F5Fb150B6BFB35CF5379B22B26dd8)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x5B1Ef673d9c316b3eE9Ed3B4E3cC84952bfC5257)
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
```

```diff
+   Status: CREATED
    contract Verifier (0x6BCe7408c0781dcE7b71494274302D4b75a1447c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ZircuitSuperchainConfig (0x745393Cc03b5fE668ECd52c0E625f59aAD6D3Da0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x92Ef6Af472b39F1b363da45E35530c24619245A4)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x994eEb321F9cD79B077a5455fC248c77f30Dd244)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ZircuitMultiSig (0xC463EaC02572CC964D43D2414023E2c6B62bAF38)
    +++ description: It can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0xc77ece87C91C44AFb5f19638f9a0F75b5d90E932)
    +++ description: None
```

