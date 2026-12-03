Generated with discovered.json: 0x1ae962a86e740dcbfc45782765d888900fe1f8b8

# Diff at Thu, 03 Dec 2026 13:04:40 GMT:

- id: cc4ab6a4
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@4c3c48fc5436e7a5f4cd55c28d37825518a5f00a block: 1795438910
- current timestamp: 1795438910

## Description

Remodel permissions with fail-closed Clingo rules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795438910 (main branch discovery), not current.

```diff
    contract LayerZero Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) [N/A] {
    +++ description: Upgradeable contract referenced as an executor by LayerZero message libraries. Its current implementation is unverified, so execution and fee handling cannot be checked against source.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"execute Stargate messages sent via LayerZero at the destination.","role":".getExecutorConfig"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"execute Stargate messages sent via LayerZero at the destination.","role":".getExecutorConfig"}]
      unknownControl:
+        {"reasons":["unmodelled","unverified"],"receivedPermissions":[{"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"execute Stargate messages sent via LayerZero at the destination.","role":".getExecutorConfig","via":[{"address":"eth:0x173272739Bd7Aa6e4e214714048a9fE699453059"}]},{"permission":"upgrade","from":"eth:0x173272739Bd7Aa6e4e214714048a9fE699453059","role":"unknown"}],"canUpgrade":true}
    }
```

```diff
    contract LayerZero DVN (eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"verify Stargate messages sent via LayerZero.","role":".getUlnConfig"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"verify Stargate messages sent via LayerZero.","role":".getUlnConfig"}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["priceFeed","workerFeeLib"],"receivedPermissions":[{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"verify Stargate messages sent via LayerZero.","role":".getUlnConfig","via":[{"address":"eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b"}]}]}
    }
```

```diff
    contract DVN (eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"verify Stargate messages sent via LayerZero.","role":".getUlnConfig"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"verify Stargate messages sent via LayerZero.","role":".getUlnConfig"}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["getSigners","priceFeed","workerFeeLib"],"receivedPermissions":[{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"verify Stargate messages sent via LayerZero.","role":".getUlnConfig","via":[{"address":"eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd"}]}]}
    }
```

```diff
    contract Nethermind DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) [layerzero/DVN] {
    +++ description: One of the registered DVNs for the OApp acts through this smart contract. They are allowed to verify LayerZero messages for the Stargate bridge and enable their execution at the destination.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"verify Stargate messages sent via LayerZero.","role":".getUlnConfig"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"verify Stargate messages sent via LayerZero.","role":".getUlnConfig"}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["priceFeed","workerFeeLib"],"receivedPermissions":[{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"verify Stargate messages sent via LayerZero.","role":".getUlnConfig","via":[{"address":"eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5"}]}]}
    }
```

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x1a44076050125825900e736c501f859c50fE728c","description":"configure the default send/receive libraries used for verification, affecting all OApps that have not set up a custom security config.","role":".owner"},{"permission":"interact","from":"eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner"},{"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner"},{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x1a44076050125825900e736c501f859c50fE728c","description":"configure the default send/receive libraries used for verification, affecting all OApps that have not set up a custom security config.","role":".owner"},{"permission":"interact","from":"eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner"},{"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner"},{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner"}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["getExecutors"],"receivedPermissions":[{"permission":"interact","from":"eth:0x1a44076050125825900e736c501f859c50fE728c","description":"configure the default send/receive libraries used for verification, affecting all OApps that have not set up a custom security config.","role":".owner","via":[{"address":"eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478"}]},{"permission":"interact","from":"eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner","via":[{"address":"eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478"}]},{"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner","via":[{"address":"eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478"}]},{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner","via":[{"address":"eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478"}]}]}
    }
```

```diff
    contract Stargate Multisig 2 (eth:0xBE634B030FEAaB661300667EaF82510a3a025413) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x1041D127b2d4BC700F0F563883bC689502606918","description":"set the admin address and withdraw treasury fees from the contract.","role":".owner"},{"permission":"interact","from":"eth:0x268Ca24DAefF1FaC2ed883c598200CcbB79E931D","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"},{"permission":"interact","from":"eth:0x268Ca24DAefF1FaC2ed883c598200CcbB79E931D","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"}]},{"permission":"interact","from":"eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d","description":"set OApp delegate, planner and critical configurations.","role":".owner"},{"permission":"interact","from":"eth:0x6d6620eFa72948C5f68A3C8646d58C00d3f4A980","description":"set OApp delegate and crosschain peers, manage assets and other critical configurations.","role":".owner"},{"permission":"interact","from":"eth:0x77b2043768d28E9C9aB44E1aBfC95944bcE57931","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"},{"permission":"interact","from":"eth:0x77b2043768d28E9C9aB44E1aBfC95944bcE57931","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"}]},{"permission":"interact","from":"eth:0x783129E4d7bA0Af0C896c239E57C06DF379aAE8c","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"},{"permission":"interact","from":"eth:0x783129E4d7bA0Af0C896c239E57C06DF379aAE8c","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"}]},{"permission":"interact","from":"eth:0x933597a323Eb81cAe705C5bC29985172fd5A3973","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"},{"permission":"interact","from":"eth:0x933597a323Eb81cAe705C5bC29985172fd5A3973","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"}]},{"permission":"interact","from":"eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173","description":"set OApp delegate, planner, mint and burn credits without validation and other critical configurations.","role":".owner"},{"permission":"interact","from":"eth:0xc026395860Db2d07ee33e05fE50ed7bD583189C7","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"},{"permission":"interact","from":"eth:0xc026395860Db2d07ee33e05fE50ed7bD583189C7","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"}]},{"permission":"interact","from":"eth:0xcDafB1b2dB43f366E48e6F614b8DCCBFeeFEEcD3","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"},{"permission":"interact","from":"eth:0xcDafB1b2dB43f366E48e6F614b8DCCBFeeFEEcD3","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"}]}]
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x1041D127b2d4BC700F0F563883bC689502606918","description":"set the admin address and withdraw treasury fees from the contract.","role":".owner"}
      directlyReceivedPermissions.2:
+        {"permission":"interact","from":"eth:0x268Ca24DAefF1FaC2ed883c598200CcbB79E931D","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"}
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d","description":"set OApp delegate, planner and critical configurations.","role":".owner"}
      directlyReceivedPermissions.4:
+        {"permission":"interact","from":"eth:0x6d6620eFa72948C5f68A3C8646d58C00d3f4A980","description":"set OApp delegate and crosschain peers, manage assets and other critical configurations.","role":".owner"}
      directlyReceivedPermissions.5:
+        {"permission":"interact","from":"eth:0x77b2043768d28E9C9aB44E1aBfC95944bcE57931","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"}
      directlyReceivedPermissions.6:
+        {"permission":"interact","from":"eth:0x783129E4d7bA0Af0C896c239E57C06DF379aAE8c","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"}
      directlyReceivedPermissions.7:
+        {"permission":"interact","from":"eth:0x933597a323Eb81cAe705C5bC29985172fd5A3973","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"}
      directlyReceivedPermissions.8:
+        {"permission":"interact","from":"eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173","description":"set OApp delegate, planner, mint and burn credits without validation and other critical configurations.","role":".owner"}
      directlyReceivedPermissions.9:
+        {"permission":"interact","from":"eth:0xc026395860Db2d07ee33e05fE50ed7bD583189C7","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"}
      directlyReceivedPermissions.10:
+        {"permission":"interact","from":"eth:0xcDafB1b2dB43f366E48e6F614b8DCCBFeeFEEcD3","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"}
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["getExecutors"],"receivedPermissions":[{"permission":"interact","from":"eth:0x1041D127b2d4BC700F0F563883bC689502606918","description":"set the admin address and withdraw treasury fees from the contract.","role":".owner","via":[{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0x268Ca24DAefF1FaC2ed883c598200CcbB79E931D","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner","via":[{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0x268Ca24DAefF1FaC2ed883c598200CcbB79E931D","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"},{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d","description":"set OApp delegate, planner and critical configurations.","role":".owner","via":[{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0x6d6620eFa72948C5f68A3C8646d58C00d3f4A980","description":"set OApp delegate and crosschain peers, manage assets and other critical configurations.","role":".owner","via":[{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0x77b2043768d28E9C9aB44E1aBfC95944bcE57931","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner","via":[{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0x77b2043768d28E9C9aB44E1aBfC95944bcE57931","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"},{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0x783129E4d7bA0Af0C896c239E57C06DF379aAE8c","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner","via":[{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0x783129E4d7bA0Af0C896c239E57C06DF379aAE8c","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"},{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0x933597a323Eb81cAe705C5bC29985172fd5A3973","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner","via":[{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0x933597a323Eb81cAe705C5bC29985172fd5A3973","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"},{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173","description":"set OApp delegate, planner, mint and burn credits without validation and other critical configurations.","role":".owner","via":[{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0xc026395860Db2d07ee33e05fE50ed7bD583189C7","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner","via":[{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0xc026395860Db2d07ee33e05fE50ed7bD583189C7","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"},{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0xcDafB1b2dB43f366E48e6F614b8DCCBFeeFEEcD3","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner","via":[{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]},{"permission":"interact","from":"eth:0xcDafB1b2dB43f366E48e6F614b8DCCBFeeFEEcD3","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer","via":[{"address":"eth:0x1041D127b2d4BC700F0F563883bC689502606918"},{"address":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413"}]}]}
    }
```

```diff
    external contract (arb1:0x146c8e409C113ED87C6183f4d25c50251DFfbb3a) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"arb1:0xA45B5130f36CDcA45667738e2a258AB09f4A5f7F","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer"},{"permission":"interact","from":"arb1:0xe8CDF27AcD73a434D661C84887215F7598e7d0d3","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (arb1:0x184257d5b9e25A12D1dCafB697bFAaFE0F5CA150) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"arb1:0x19cFCE47eD54a88614648DC3f19A5980097007dD","description":"set OApp delegate and crosschain peers, manage assets and other critical configurations.","role":".owner"},{"permission":"interact","from":"arb1:0xA45B5130f36CDcA45667738e2a258AB09f4A5f7F","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"},{"permission":"interact","from":"arb1:0xe8CDF27AcD73a434D661C84887215F7598e7d0d3","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (base:0x7c20d58Cb9f3F3CF73b79a3fBDA3fFf412D7D82D) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"base:0x27a16dc786820B16E5c9028b75B99F6f604b5d26","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"},{"permission":"interact","from":"base:0x5634c4a5FEd09819E3c46D86A965Dd9447d86e47","description":"set OApp delegate and crosschain peers, manage assets and other critical configurations.","role":".owner"},{"permission":"interact","from":"base:0xdc181Bd607330aeeBEF6ea62e03e5e1Fb4B6F7C7","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (base:0xd47b03ee6d86Cf251ee7860FB2ACf9f91B9fD4d7) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"base:0x27a16dc786820B16E5c9028b75B99F6f604b5d26","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer"},{"permission":"interact","from":"base:0xdc181Bd607330aeeBEF6ea62e03e5e1Fb4B6F7C7","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (oeth:0x644abb1e17291b4403966119d15Ab081e4a487e9) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"oeth:0xcE8CcA271Ebc0533920C83d39F417ED6A0abB7D0","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer"},{"permission":"interact","from":"oeth:0xe8CDF27AcD73a434D661C84887215F7598e7d0d3","description":"withdraw fees and tokens that are not the pool token (sent by mistake).","role":".treasurer"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (oeth:0xec230013182261343F235B8c92b443f90A8A3c86) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"oeth:0xcE8CcA271Ebc0533920C83d39F417ED6A0abB7D0","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"},{"permission":"interact","from":"oeth:0xe8CDF27AcD73a434D661C84887215F7598e7d0d3","description":"set critical configurations of the pool, potentially stealing funds.","role":".owner"},{"permission":"interact","from":"oeth:0xF1fCb4CBd57B67d683972A59B6a7b1e2E8Bf27E6","description":"set OApp delegate and crosschain peers, manage assets and other critical configurations.","role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

Generated with discovered.json: 0x4da74b5548929960e332b9bee509dd3b3bc75a2c

# Diff at Mon, 23 Nov 2026 13:15:34 GMT:

- id: ea28124b
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cbbd6f48aaf404a6ee31dd19d75c5784adc4ae84 block: 1794568214
- current timestamp: 1795438910

## Description

The LayerZero Multisig (OneSig) swapped two signers, 0x0cb72C1F and 0xe67DB04d out, 0x67898c44 and 0xF215c747 in. It stays 5 of 9.

## Watched changes

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.0:
-        "eth:0x0cb72C1F6a36c225A7E2B21712E8853A4A1acc47"
+        "eth:0x67D4d42CEB2144C7CB92e820CA74000910563B23"
      values.$members.4:
-        "eth:0xe67DB04d7eFF4e9ec282eD929632D4FF058112d7"
+        "eth:0xD144dad189f060Bf6fda615CcA60479329Dd9e35"
      values.$members.7:
-        "eth:0xD144dad189f060Bf6fda615CcA60479329Dd9e35"
+        "eth:0x67898c4420E25E83c90dC247cF20aa27AFb9B53A"
      values.$members.8:
-        "eth:0x67D4d42CEB2144C7CB92e820CA74000910563B23"
+        "eth:0xF215c7478359A9150261Ca877d9094A17e5d4AAE"
    }
```

Generated with discovered.json: 0xd8f7a570a1c61381b3348a4a29d92e4add8be152

# Diff at Fri, 13 Nov 2026 13:04:11 GMT:

- id: 78046317
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ced572b97485e6dc1fc02f958ee2a731593430e block: 1793874793
- current timestamp: 1794568214

## Description

The LayerZero Multisig (OneSig) added a ninth signer and is 5 of 9.

## Watched changes

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.8:
+        "eth:0x67D4d42CEB2144C7CB92e820CA74000910563B23"
      values.totalSigners:
-        8
+        9
    }
```

Generated with discovered.json: 0xbfa456d584b3353a7fc3a4c1318fffbc8e648a7f

# Diff at Thu, 05 Nov 2026 10:34:41 GMT:

- id: 9d322979
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ed3b78ee5d7973829dff175055ab7e54cc7df91 block: 1792144404
- current timestamp: 1793874793

## Description

Stargate deregistered three pools from its messaging OApps: the USDT pools on Arbitrum (TokenMessagingArbitrum pool 1) and Optimism (TokenMessagingOptimism pool 1), and the METIS pool on Ethereum (CreditMessagingMintableBurnable pool 16). These routes no longer bridge through Stargate. The two StargatePoolMigratable contracts and the planner permissions on them left the discovery.

## Watched changes

```diff
    contract TokenMessagingArbitrum (arb1:0x19cFCE47eD54a88614648DC3f19A5980097007dD) [stargate/TokenMessaging] {
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
      values.pools.1:
-        "arb1:0xcE8CcA271Ebc0533920C83d39F417ED6A0abB7D0"
+        "arb1:0x0000000000000000000000000000000000000000"
    }
```

```diff
-   Status: DELETED
    contract StargatePoolMigratable (arb1:0xcE8CcA271Ebc0533920C83d39F417ED6A0abB7D0) [stargate/StargatePoolMigratable]
    +++ description: None
```

```diff
    EOA (arb1:0xe37f7c80ceD04c4F243C0Fd04A5510D663CB88b5) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"arb1:0xcE8CcA271Ebc0533920C83d39F417ED6A0abB7D0","description":"pause the pool and set deficit offsets (affects crosschain liquidity and fees).","role":".planner"}
    }
```

```diff
    contract CreditMessagingMintableBurnable (eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173) [stargate/CreditMessagingMintableBurnable] {
    +++ description: A LayerZero OApp owned by Stargate that is used for the virtual crosschain accounting of available tokens to the local pools. A local pool thus has a record of how many tokens are available when bridging to another remote pool. The permissioned Planner role can move these credits across chains, the owner can increase/decrease them arbitrarily.
      values.pools.16:
-        "eth:0xcDafB1b2dB43f366E48e6F614b8DCCBFeeFEEcD3"
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.7:
+        "eth:0xD144dad189f060Bf6fda615CcA60479329Dd9e35"
      values.totalSigners:
-        7
+        8
    }
```

```diff
-   Status: DELETED
    contract StargatePoolMigratable (oeth:0x19cFCE47eD54a88614648DC3f19A5980097007dD) [stargate/StargatePoolMigratable]
    +++ description: None
```

```diff
    EOA (oeth:0xe37f7c80ceD04c4F243C0Fd04A5510D663CB88b5) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"oeth:0x19cFCE47eD54a88614648DC3f19A5980097007dD","description":"pause the pool and set deficit offsets (affects crosschain liquidity and fees).","role":".planner"}
    }
```

```diff
    contract TokenMessagingOptimism (oeth:0xF1fCb4CBd57B67d683972A59B6a7b1e2E8Bf27E6) [stargate/TokenMessaging] {
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
      values.pools.1:
-        "oeth:0x19cFCE47eD54a88614648DC3f19A5980097007dD"
+        "oeth:0x0000000000000000000000000000000000000000"
    }
```

## Source code changes

```diff
.../dev/null                                       | 4984 --------------------
 .../dev/null                                       | 4984 --------------------
 .../StargatePoolMigratable.sol}                    |    0
 3 files changed, 9968 deletions(-)
```

Generated with discovered.json: 0x9811ca322b1fec68f7d624b261d007987be2481b

# Diff at Fri, 16 Oct 2026 10:36:26 GMT:

- id: 634eb4cd
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d86f6d9efd21b822dadfa4bb3cc3726c79b200fd block: 1791789583
- current timestamp: 1792144404

## Description

The CreditMessaging owner minted credits without crosschain messages for ten USDT pool paths and one ETH path. The onchain reason is consolidating balances before the USDT pools are deprecated on 2026-10-23. Nethermind DVN rotated its signers: one removed, two added, quorum stays 1.

## Watched changes

```diff
    contract CreditMessagingMintableBurnable (eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173) [stargate/CreditMessagingMintableBurnable] {
    +++ description: A LayerZero OApp owned by Stargate that is used for the virtual crosschain accounting of available tokens to the local pools. A local pool thus has a record of how many tokens are available when bridging to another remote pool. The permissioned Planner role can move these credits across chains, the owner can increase/decrease them arbitrarily.
+++ description: Credits minted manually by the owner without crosschain messages.
      values.creditsMinted.3:
+        {"batches":[[2,[[30110,26332395649],[30106,47295908170],[30102,139002869454],[30153,2829443156],[30101,125011714920],[30177,38272026229],[30181,62874011651],[30151,39563827179],[30111,17422465496],[30109,7308496081]]],[13,[[30151,31942]]]],"reason":"Minting 26332.395649 USDT for arbitrum (eid 30110), 47295.908170 USDT for avalanche (eid 30106), 139002.869454 USDT for bsc (eid 30102), 2829.443156 USDT for coredao (eid 30153), 125011.714920 USDT for ethereum (eid 30101), 38272.026229 USDT for kava (eid 30177), 62874.011651 USDT for mantle (eid 30181), 39563.827179 USDT for metis (eid 30151), 17422.465496 USDT for optimism (eid 30111), 7308.496081 USDT for polygon (eid 30109), 0.031942 ETH for metis (eid 30151), to consolidate balance and credit as part of USDT pools deprecation next Oct 23rd, 2026"}
    }
```

```diff
    contract Nethermind DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) [layerzero/DVN] {
    +++ description: One of the registered DVNs for the OApp acts through this smart contract. They are allowed to verify LayerZero messages for the Stargate bridge and enable their execution at the destination.
      values.signerSize:
-        1
+        2
    }
```

Generated with discovered.json: 0x230dbfb4d1def467b884bfe0d2295e9b3e5c5ef2

# Diff at Fri, 16 Oct 2026 05:36:54 GMT:

- id: 803a2692
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1791789583
- current timestamp: 1791789583

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791789583 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xb4665e8727b7c2dd07c67292dde828d45b34fabb

# Diff at Mon, 12 Oct 2026 07:57:28 GMT:

- id: d14ac086
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@04aa433dc68709f003e06fd592edac8330126cec block: 1790851350
- current timestamp: 1791789583

## Description

The shared LayerZero executor on Ethereum upgraded to an unverified implementation.

[Executor diff](https://disco.l2beat.com/diff/eth:0xfE9AB78eD4f9f3DbB168d9f5E5213d78605C9805/eth:0x1Ed8E51E8AB2A00B2805aEcf2C6aC0BB6521eaE0).

## Watched changes

```diff
    contract LayerZero Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) [N/A] {
    +++ description: Upgradeable contract referenced as an executor by LayerZero message libraries. Its current implementation is unverified, so execution and fee handling cannot be checked against source.
      template:
-        "layerzero/LayerZeroExecutor"
      sourceHashes:
-        ["0x4a43bdaa7c21f911802bc9e3457cf5fef469f43b372ea6944d53823caf2f53f2","0x914fbceaba4b6418a09bd2104433bfcb47eed119a783154a8f7f6301c06a6d2b"]
      values.$implementation:
-        "eth:0xfE9AB78eD4f9f3DbB168d9f5E5213d78605C9805"
+        "eth:0x1Ed8E51E8AB2A00B2805aEcf2C6aC0BB6521eaE0"
      values.$pastUpgrades.3:
+        ["2026-10-02T00:08:11.000Z","0x682248f5070d80b5c52e90030913f204331e1f0516ed6a0e5d471e6417c3fb52",["eth:0x1Ed8E51E8AB2A00B2805aEcf2C6aC0BB6521eaE0"]]
      values.$upgradeCount:
-        3
+        4
      values.allowlistSize:
-        0
      values.DEFAULT_ADMIN_ROLE:
-        "0x0000000000000000000000000000000000000000000000000000000000000000"
      values.defaultMultiplierBps:
-        12000
      values.endpoint:
-        "eth:0x1a44076050125825900e736c501f859c50fE728c"
      values.localEidV2:
-        30101
      values.paused:
-        false
      values.priceFeed:
-        "eth:0xC03f31fD86a9077785b7bCf6598Ce3598Fa91113"
      values.receiveUln301:
-        "eth:0x245B6e8FFE9ea5Fc301e32d16F66bD4C2123eEfC"
      values.workerFeeLib:
-        "eth:0x4e9C57FD2Bd0f47C43F2D62642C1b05894fb9ed0"
      implementationNames.eth:0xfE9AB78eD4f9f3DbB168d9f5E5213d78605C9805:
-        "Executor"
      implementationNames.eth:0x1Ed8E51E8AB2A00B2805aEcf2C6aC0BB6521eaE0:
+        ""
      unverified:
+        true
    }
```

## Source code changes

```diff
.../LayerZero Executor/Executor.sol => /dev/null   | 2928 --------------------
 1 file changed, 2928 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790851350 (main branch discovery), not current.

```diff
    contract LayerZero Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) [layerzero/LayerZeroExecutor] {
    +++ description: Upgradeable contract referenced as an executor by LayerZero message libraries. Its current implementation is unverified, so execution and fee handling cannot be checked against source.
      description:
-        "Is tasked to execute verified messages at the destination for a fee paid at the origin. Jobs are assigned to this contract by the LayerZero Endpoint."
+        "Upgradeable contract referenced as an executor by LayerZero message libraries. Its current implementation is unverified, so execution and fee handling cannot be checked against source."
    }
```

Generated with discovered.json: 0x6f909c4bb428a1d39ace77cf9fab688ceb192d40

# Diff at Thu, 01 Oct 2026 11:11:01 GMT:

- id: 64622989
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed7cdd77b1978c118fb9b1f824ae6cb10dfb566e block: 1786352916
- current timestamp: 1790851350

## Description

The owner of CreditMessagingMintableBurnable manually minted credits without crosschain messages for the USDC pool (gnosis, aurora) and the ETH pool (gnosis, lightlink), stated reason: consolidating balance and credit as part of the deprecation of these remote pools on 2026-09-24.

## Watched changes

```diff
    contract CreditMessagingMintableBurnable (eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173) [stargate/CreditMessagingMintableBurnable] {
    +++ description: A LayerZero OApp owned by Stargate that is used for the virtual crosschain accounting of available tokens to the local pools. A local pool thus has a record of how many tokens are available when bridging to another remote pool. The permissioned Planner role can move these credits across chains, the owner can increase/decrease them arbitrarily.
+++ description: Credits minted manually by the owner without crosschain messages.
      values.creditsMinted.2:
+        {"batches":[[1,[[30145,5585911234],[30211,12487351781]]],[13,[[30145,46611],[30309,32980]]]],"reason":"Minting 5585.911234 USDC for gnosis (eid 30145), 12487.351781 USDC for aurora (eid 30211), 0.046611 ETH for gnosis (eid 30145), 0.032980 ETH for lightlink (eid 30309), to consolidate balance and credit as part of pool deprecation 2026-09-24"}
    }
```

Generated with discovered.json: 0xaaa3cbddd06a44b302605d56fbabd892cf9cb292

# Diff at Wed, 23 Sep 2026 05:49:52 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1786352916
- current timestamp: 1786352916

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786352916 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x6843c88c67665e517079d9750ae481cab77ab561

# Diff at Mon, 21 Sep 2026 11:24:07 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1786352916
- current timestamp: 1786352916

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786352916 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x6cca8a5690399bd339b85050d3247af1afdd0921

# Diff at Fri, 18 Sep 2026 10:24:56 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1786352916
- current timestamp: 1786352916

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786352916 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x7ec635079f1b2449368ba81397346c4b50f44d93

# Diff at Mon, 10 Aug 2026 09:10:06 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@be83079eed365197a392b6bfd65fa6506007093c block: 1785325405
- current timestamp: 1786352916

## Description

Multisig member change.

## Watched changes

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.5:
+        "eth:0xdFE4027209C795B84d39FfBfF86bf73572571BAd"
      values.$members.6:
+        "eth:0x2be094F1C9AaF76aD3A789EA4f047BBE7D1DB552"
      values.$threshold:
-        3
+        5
      values.totalSigners:
-        5
+        7
    }
```

Generated with discovered.json: 0x832fbad18e5f419f7aadcd3e777778ea3cca7f2b

# Diff at Wed, 29 Jul 2026 11:45:00 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8fc71653df107a65d06ec19257b0c3f4f6ed070d block: 1784624234
- current timestamp: 1785325405

## Description

One signer was rotated in Stargate Multisig 2. Its 5-of-7 threshold and sole executor are unchanged.

## Watched changes

```diff
    contract Stargate Multisig 2 (eth:0xBE634B030FEAaB661300667EaF82510a3a025413) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.4:
-        "eth:0x18b3Bf351B161E3DE0d9d47Efa80d9f474bDd5D1"
+        "eth:0x69784C33E460ab284b32eEA886C2Eb5bA8B5Aa01"
    }
```

Generated with discovered.json: 0x26b9dffb9ac1a48a84c3a88d1549fcfbf9eaed12

# Diff at Tue, 21 Jul 2026 08:58:57 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f20722ea086c21a6e3dedded355fc3e24528daf0 block: 1781604075
- current timestamp: 1784624234

## Description

Add 2 multisig signers.

## Watched changes

```diff
    contract Stargate Multisig 2 (eth:0xBE634B030FEAaB661300667EaF82510a3a025413) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.5:
+        "eth:0xA37b4a8A5538d2f21c4eA8a27Db8eda8C6260D1D"
      values.$members.6:
+        "eth:0xc6A38f3dA88Ff791e296C6e05cd669d22a979e03"
      values.$threshold:
-        3
+        5
      values.totalSigners:
-        5
+        7
    }
```

Generated with discovered.json: 0x2e68006e7c66c49fd5083322f6a937ef8e293f82

# Diff at Tue, 16 Jun 2026 10:18:52 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b8fe7ad12211d67626f7d23839b5be1f7ba15bb5 block: 1779964108
- current timestamp: 1781604075

## Description

Upgrade CreditMessaging to a new version that allows the owner to increase/decrease credits without LayerZero verification and crosschain messages.

## Watched changes

```diff
    contract StargatePool (eth:0x268Ca24DAefF1FaC2ed883c598200CcbB79E931D) [stargate/StargatePool] {
    +++ description: None
      values.getAddressConfig.creditMessaging:
-        "eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d"
+        "eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173"
    }
```

```diff
    contract StargatePoolNative (eth:0x77b2043768d28E9C9aB44E1aBfC95944bcE57931) [stargate/StargatePoolNative] {
    +++ description: None
      values.getAddressConfig.creditMessaging:
-        "eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d"
+        "eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173"
    }
```

```diff
    contract StargatePoolEURC (eth:0x783129E4d7bA0Af0C896c239E57C06DF379aAE8c) [stargate/StargatePool] {
    +++ description: None
      values.getAddressConfig.creditMessaging:
-        "eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d"
+        "eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173"
    }
```

```diff
    contract StargatePoolMigratable (eth:0x933597a323Eb81cAe705C5bC29985172fd5A3973) [stargate/StargatePoolMigratable] {
    +++ description: None
      values.getAddressConfig.creditMessaging:
-        "eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d"
+        "eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173"
    }
```

```diff
    contract CreditMessagingMintableBurnable (eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173) [stargate/CreditMessagingMintableBurnable] {
    +++ description: A LayerZero OApp owned by Stargate that is used for the virtual crosschain accounting of available tokens to the local pools. A local pool thus has a record of how many tokens are available when bridging to another remote pool. The permissioned Planner role can move these credits across chains, the owner can increase/decrease them arbitrarily.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      name:
+        "CreditMessagingMintableBurnable"
      template:
+        "stargate/CreditMessagingMintableBurnable"
      sourceHashes:
+        ["0x1c616d3634303eb13f60270383fe34284126053d38d118f279939768d4b6abc3"]
      description:
+        "A LayerZero OApp owned by Stargate that is used for the virtual crosschain accounting of available tokens to the local pools. A local pool thus has a record of how many tokens are available when bridging to another remote pool. The permissioned Planner role can move these credits across chains, the owner can increase/decrease them arbitrarily."
      deployerAddress:
+        "eth:0x5e6e4f234c7Ad525700fcF5B7862589950589ed5"
      sinceTimestamp:
+        1780425035
      sinceBlock:
+        25231499
      values:
+        {"$immutable":true,"creditsBurned":[],"creditsMinted":[{"batches":[[2,[[30280,23220000000]]]],"reason":"Recover USDT credits burned during past chain unwires, minting 23,220 credits on Ethereum for Sei path srcEid 30280"},{"batches":[[2,[[30280,231000000]]]],"reason":"Recover USDT credits burned during past chain unwires, minting 231 credits on Ethereum for Sei path srcEid 30280"}],"endpoint":"eth:0x1a44076050125825900e736c501f859c50fE728c","maxAssetId":23,"oApp":"eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173","oAppVersion":{"senderVersion":1,"receiverVersion":2},"owner":"eth:0xBE634B030FEAaB661300667EaF82510a3a025413","planner":"eth:0xe37f7c80ceD04c4F243C0Fd04A5510D663CB88b5","pools":["eth:0xc026395860Db2d07ee33e05fE50ed7bD583189C7","eth:0x933597a323Eb81cAe705C5bC29985172fd5A3973","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x77b2043768d28E9C9aB44E1aBfC95944bcE57931","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0xcDafB1b2dB43f366E48e6F614b8DCCBFeeFEEcD3","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x268Ca24DAefF1FaC2ed883c598200CcbB79E931D","eth:0x783129E4d7bA0Af0C896c239E57C06DF379aAE8c"],"preCrime":"eth:0x0000000000000000000000000000000000000000"}
      fieldMeta:
+        {"maxAssetId":{"description":"The highest currently registered assetID"},"creditsBurned":{"description":"Credits burned manually by the owner without crosschain messages."},"creditsMinted":{"description":"Credits minted manually by the owner without crosschain messages."}}
      implementationNames:
+        {"eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173":"CreditMessagingMintableBurnable"}
    }
```

```diff
    contract Stargate Multisig 2 (eth:0xBE634B030FEAaB661300667EaF82510a3a025413) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      receivedPermissions.11:
+        {"permission":"interact","from":"eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173","description":"set OApp delegate, planner, mint and burn credits without validation and other critical configurations.","role":".owner"}
    }
```

```diff
    contract StargatePoolUSDC (eth:0xc026395860Db2d07ee33e05fE50ed7bD583189C7) [stargate/StargatePoolUSDC] {
    +++ description: None
      values.getAddressConfig.creditMessaging:
-        "eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d"
+        "eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173"
    }
```

```diff
    contract StargatePool (eth:0xcDafB1b2dB43f366E48e6F614b8DCCBFeeFEEcD3) [stargate/StargatePool] {
    +++ description: None
      values.getAddressConfig.creditMessaging:
-        "eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d"
+        "eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173"
    }
```

```diff
    EOA  (eth:0xe37f7c80ceD04c4F243C0Fd04A5510D663CB88b5) {
    +++ description: None
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x9b4D17b45d60B8173a5904b85a7bAaeC291E9173","description":"send credits (asset claims) from pools on this chain to other pools.","role":".planner"}
    }
```

## Source code changes

```diff
.../.flat/CreditMessagingMintableBurnable.sol      | 3438 ++++++++++++++++++++
 1 file changed, 3438 insertions(+)
```

Generated with discovered.json: 0x1465e96c25af587ce9d28369b12056ecb2bc0989

# Diff at Fri, 12 Jun 2026 10:19:04 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1779964108
- current timestamp: 1779964108

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779964108 (main branch discovery), not current.

```diff
    EOA  (eth:0x76F6d257CEB5736CbcAAb5c48E4225a45F74d6e5) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0x243d5c0a6719b0f3c9854b388d4a2a77f373137b

# Diff at Thu, 28 May 2026 10:29:48 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@26f05273885d7018b915500a4ca40ac82f676e4c block: 1779355983
- current timestamp: 1779964108

## Description

two ms members change.

## Watched changes

```diff
    contract Stargate Multisig 2 (eth:0xBE634B030FEAaB661300667EaF82510a3a025413) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.2:
-        "eth:0x18b3Bf351B161E3DE0d9d47Efa80d9f474bDd5D1"
+        "eth:0xf02CC4dc84aC59Bd6089BAddcEB9d4Ef3AEFb0f0"
      values.$members.4:
-        "eth:0xf02CC4dc84aC59Bd6089BAddcEB9d4Ef3AEFb0f0"
+        "eth:0x18b3Bf351B161E3DE0d9d47Efa80d9f474bDd5D1"
    }
```

Generated with discovered.json: 0x5eae68ae3f69eb45c1dc32fe0027b1a4f4f7a379

# Diff at Thu, 21 May 2026 09:34:26 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@aa147da36dc2b8d307d8e09b17d18109b2286235 block: 1778503168
- current timestamp: 1779355983

## Description

add required DNV for stargate.

## Watched changes

```diff
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2) [layerzero/ReceiveUln302] {
    +++ description: LayerZero-deployed receive library, defining the validation of received messages.
      values.getUlnConfig.requiredDVNCount:
-        2
+        3
      values.getUlnConfig.requiredDVNs.1:
+        "eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd"
    }
```

```diff
+   Status: CREATED
    contract DVN (eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd) [layerzero/DVN]
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
```

## Source code changes

```diff
/dev/null => ./src/projects/stargate/.flat/DVN.sol | 6457 ++++++++++++++++++++
 1 file changed, 6457 insertions(+)
```

Generated with discovered.json: 0x1d5fb2354072bbe01688e8a01152d00a144b7725

# Diff at Mon, 11 May 2026 12:40:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@37cdce03260dfa5682c2b693e3c1d4a9ccb125af block: 1777371085
- current timestamp: 1778503168

## Description

config: lz template changes.

## Watched changes

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) [layerzero/EndpointV2] {
    +++ description: A contract that is part of the LayerZero messaging protocol. The Stargate OApp owner can configure verification (MessageLib) and execution settings here.
      values.getReceiveLibrary.isDefault:
-        true
+        false
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777371085 (main branch discovery), not current.

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) [layerzero/EndpointV2] {
    +++ description: A contract that is part of the LayerZero messaging protocol. The Stargate OApp owner can configure verification (MessageLib) and execution settings here.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract BlockedMessageLib (eth:0x1ccBf0db9C192d969de57E25B3fF09A25bb1D862) [layerzero/BlockedMessageLib] {
    +++ description: Simple LayerZero library that blocks all messages if selected.
      description:
-        "Simple LayerZero library that blocks all messages if configured."
+        "Simple LayerZero library that blocks all messages if selected."
    }
```

```diff
    EOA  (eth:0x76F6d257CEB5736CbcAAb5c48E4225a45F74d6e5) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x173272739Bd7Aa6e4e214714048a9fE699453059","role":"admin","via":[{"address":"eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3"}]}]
      controlsMajorityOfUpgradePermissions:
+        true
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3","role":".owner"}]
    }
```

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) [global/ProxyAdmin] {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"eth:0x173272739Bd7Aa6e4e214714048a9fE699453059","role":"admin"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x173272739Bd7Aa6e4e214714048a9fE699453059","role":"admin"}]
    }
```

```diff
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2) [layerzero/ReceiveUln302] {
    +++ description: LayerZero-deployed receive library, defining the validation of received messages.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x8a23c103bf3c4165c6dbda9a87e0fb90d4663276

# Diff at Fri, 08 May 2026 07:52:25 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777371085
- current timestamp: 1777371085

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777371085 (main branch discovery), not current.

```diff
    contract TokenMessagingArbitrum (arb1:0x19cFCE47eD54a88614648DC3f19A5980097007dD) [stargate/TokenMessaging] {
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
      sourceHashes.0:
-        "0xd0e407d7588e82d593435d256d12b9da5c2c70686a62e24948a96fcbc1a463b4"
+        "0xd9f651b21fbdf3f8293e2989b0419e91647934366b5e05824e8beeaa82bb5949"
    }
```

```diff
    contract StargatePoolNative (arb1:0xA45B5130f36CDcA45667738e2a258AB09f4A5f7F) [stargate/StargatePoolNative] {
    +++ description: None
      sourceHashes.0:
-        "0x63ac97930921267a1251904351ae2409e0d62d3d3c3fcb2ed7bc1fc4775321f7"
+        "0xfbcde9c9dafcf8b9db441e57ced6dac63917fca33e8f9c6f2dfd991d119efbc9"
    }
```

```diff
    contract StargatePoolMigratable (arb1:0xcE8CcA271Ebc0533920C83d39F417ED6A0abB7D0) [stargate/StargatePoolMigratable] {
    +++ description: None
      sourceHashes.0:
-        "0xad746913c310c0ee643e98f0a0f4bc6095877e7c82e0779cb5d5e852e0e12c8d"
+        "0x29e25cc57f27621e5c466d0de3cd808c39da8ea39e4e3f305be9d20d429aa6b9"
    }
```

```diff
    contract StargatePoolUSDC (arb1:0xe8CDF27AcD73a434D661C84887215F7598e7d0d3) [stargate/StargatePoolUSDC] {
    +++ description: None
      sourceHashes.0:
-        "0x0ef9b0bca6f74cd24daa9d50e734dfec2ecbc71cef5b209fa0c0f93561ad2640"
+        "0x1ce2c4a081661fcd3bc7cbdf4b26eac41489801752b3658f4c7d5705e47f27ea"
    }
```

```diff
    contract StargatePoolUSDC (base:0x27a16dc786820B16E5c9028b75B99F6f604b5d26) [stargate/StargatePoolUSDC] {
    +++ description: None
      sourceHashes.0:
-        "0x0ef9b0bca6f74cd24daa9d50e734dfec2ecbc71cef5b209fa0c0f93561ad2640"
+        "0x1ce2c4a081661fcd3bc7cbdf4b26eac41489801752b3658f4c7d5705e47f27ea"
    }
```

```diff
    contract TokenMessagingBase (base:0x5634c4a5FEd09819E3c46D86A965Dd9447d86e47) [stargate/TokenMessaging] {
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
      sourceHashes.0:
-        "0xd0e407d7588e82d593435d256d12b9da5c2c70686a62e24948a96fcbc1a463b4"
+        "0xd9f651b21fbdf3f8293e2989b0419e91647934366b5e05824e8beeaa82bb5949"
    }
```

```diff
    contract StargatePoolNative (base:0xdc181Bd607330aeeBEF6ea62e03e5e1Fb4B6F7C7) [stargate/StargatePoolNative] {
    +++ description: None
      sourceHashes.0:
-        "0x63ac97930921267a1251904351ae2409e0d62d3d3c3fcb2ed7bc1fc4775321f7"
+        "0xfbcde9c9dafcf8b9db441e57ced6dac63917fca33e8f9c6f2dfd991d119efbc9"
    }
```

```diff
    contract LayerZero Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) [layerzero/LayerZeroExecutor] {
    +++ description: Is tasked to execute verified messages at the destination for a fee paid at the origin. Jobs are assigned to this contract by the LayerZero Endpoint.
      sourceHashes.1:
-        "0x6e8f82f43688d48f99f42fc176fd1250c7e5b217d551c5482e0dd168744017bf"
+        "0x914fbceaba4b6418a09bd2104433bfcb47eed119a783154a8f7f6301c06a6d2b"
    }
```

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) [layerzero/EndpointV2] {
    +++ description: A contract that is part of the LayerZero messaging protocol. The Stargate OApp owner can configure verification (MessageLib) and execution settings here.
      sourceHashes.0:
-        "0x399160e7d36a21fca31097d7875daed8f421f788b77f2a71974d51938c3ea520"
+        "0x48b52fa395fcfec46c79e54baead635a6ab7d473cd9194eb5085ae4c92dc3b56"
    }
```

```diff
    contract BlockedMessageLib (eth:0x1ccBf0db9C192d969de57E25B3fF09A25bb1D862) [layerzero/BlockedMessageLib] {
    +++ description: Simple LayerZero library that blocks all messages if configured.
      sourceHashes.0:
-        "0xf00c4e5b1b0f8da8f50ec8b06aa9f6c7275c5f03398e8b607c0ed093e7c4fe40"
+        "0x75d37f7b316a2accab28129969c0434143f38f945ef4dc05ae6e2d32a2253567"
    }
```

```diff
    contract StargatePool (eth:0x268Ca24DAefF1FaC2ed883c598200CcbB79E931D) [stargate/StargatePool] {
    +++ description: None
      sourceHashes.0:
-        "0xf0d2f0cd5f3481632b35bc976e24b16d77ccdeefeb7307139a3f3d2adf485094"
+        "0x06f33fa601634a3f9189c63dc7b8b6f0525c9ea1f488fa98344567a90b1deca0"
    }
```

```diff
    contract LayerZero DVN (eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      sourceHashes.0:
-        "0x67b975b3ef00e71be27727f49933e41872aa848504565806e3e3482a2245f99c"
+        "0xe14c8b49fee1ac4a89c3a3335072e4e7713ef67747686d0d8a5a70b1297ef7e8"
    }
```

```diff
    contract CreditMessaging (eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d) [stargate/CreditMessaging] {
    +++ description: A LayerZero OApp owned by Stargate that is used for the virtual crosschain accounting of available tokens to the local pools. A local pool thus has a record of how many tokens are available when bridging to another remote pool. The permissioned Planner role can move these credits.
      sourceHashes.0:
-        "0xb151141227bb08ead5b1a7d464402bf23feaf60625a773cb8ced48745eb66fe6"
+        "0x9cd950644580001d9beb18de858eb934cf3d3ebf4cbb0bcebfb6fb990914874e"
    }
```

```diff
    contract TokenMessagingEthereum (eth:0x6d6620eFa72948C5f68A3C8646d58C00d3f4A980) [stargate/TokenMessaging] {
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
      sourceHashes.0:
-        "0xd0e407d7588e82d593435d256d12b9da5c2c70686a62e24948a96fcbc1a463b4"
+        "0xd9f651b21fbdf3f8293e2989b0419e91647934366b5e05824e8beeaa82bb5949"
    }
```

```diff
    contract ReadLib1002 (eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D) [layerzero/ReadLib1002] {
    +++ description: LayerZero library used to read state from remote blockchains.
      sourceHashes.0:
-        "0xf7800be6fd99520201da1404c35bac8a1ed826bbc2134f0a77547e0d7a74c9c1"
+        "0x63667c2b85a023336c85af02869d5f3dbf9f789566540354555921e0c204c589"
    }
```

```diff
    contract StargatePoolNative (eth:0x77b2043768d28E9C9aB44E1aBfC95944bcE57931) [stargate/StargatePoolNative] {
    +++ description: None
      sourceHashes.0:
-        "0x63ac97930921267a1251904351ae2409e0d62d3d3c3fcb2ed7bc1fc4775321f7"
+        "0xfbcde9c9dafcf8b9db441e57ced6dac63917fca33e8f9c6f2dfd991d119efbc9"
    }
```

```diff
    contract StargatePoolEURC (eth:0x783129E4d7bA0Af0C896c239E57C06DF379aAE8c) [stargate/StargatePool] {
    +++ description: None
      sourceHashes.0:
-        "0xfe723a77f93381425aafa246fb03a963bf9ab66f754f71d180d33f337bd65824"
+        "0x4c90d512cf724dd08c7c73b8912092172f698b3b9e7a27245e87510d10245af8"
    }
```

```diff
    contract StargatePoolMigratable (eth:0x933597a323Eb81cAe705C5bC29985172fd5A3973) [stargate/StargatePoolMigratable] {
    +++ description: None
      sourceHashes.0:
-        "0xad746913c310c0ee643e98f0a0f4bc6095877e7c82e0779cb5d5e852e0e12c8d"
+        "0x29e25cc57f27621e5c466d0de3cd808c39da8ea39e4e3f305be9d20d429aa6b9"
    }
```

```diff
    contract Nethermind DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) [layerzero/DVN] {
    +++ description: One of the registered DVNs for the OApp acts through this smart contract. They are allowed to verify LayerZero messages for the Stargate bridge and enable their execution at the destination.
      sourceHashes.0:
-        "0x67b975b3ef00e71be27727f49933e41872aa848504565806e3e3482a2245f99c"
+        "0xe14c8b49fee1ac4a89c3a3335072e4e7713ef67747686d0d8a5a70b1297ef7e8"
    }
```

```diff
    contract SendUln302 (eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1) [layerzero/SendUln302] {
    +++ description: Send Library used by LayerZero, defining the protocol/execution of sent messages.
      sourceHashes.0:
-        "0x159d8f84a5100285a7401e1ccb3d40a64fe944d9beb951c81749de40279a5876"
+        "0xed0d939d416a37a8dd5608191bbb9c6ae79642d6a707cbaa8ae0ed3877499037"
    }
```

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      sourceHashes.0:
-        "0x6a2feeb0055614ee29c746b6052e64dc677ffa602b25dfeb74cbf948bc6d9b74"
+        "0x412a3c42c1e7d8239049258ff828a77b62ab1822711221e5a276d4572edbfe49"
    }
```

```diff
    contract Stargate Multisig 2 (eth:0xBE634B030FEAaB661300667EaF82510a3a025413) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      sourceHashes.0:
-        "0x6a2feeb0055614ee29c746b6052e64dc677ffa602b25dfeb74cbf948bc6d9b74"
+        "0x412a3c42c1e7d8239049258ff828a77b62ab1822711221e5a276d4572edbfe49"
    }
```

```diff
    contract StargatePoolUSDC (eth:0xc026395860Db2d07ee33e05fE50ed7bD583189C7) [stargate/StargatePoolUSDC] {
    +++ description: None
      sourceHashes.0:
-        "0x0ef9b0bca6f74cd24daa9d50e734dfec2ecbc71cef5b209fa0c0f93561ad2640"
+        "0x1ce2c4a081661fcd3bc7cbdf4b26eac41489801752b3658f4c7d5705e47f27ea"
    }
```

```diff
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2) [layerzero/ReceiveUln302] {
    +++ description: LayerZero-deployed receive library, defining the validation of received messages.
      sourceHashes.0:
-        "0x3904c78c7b0abf91f9544ebb9f08f2d2bc83028df65c912a7f7a6ca1ca109dde"
+        "0xc8412ab2ff002dd3b40a167c6532c54e7cb46c1f0718bfaf038f211e3a333a07"
    }
```

```diff
    contract StargatePool (eth:0xcDafB1b2dB43f366E48e6F614b8DCCBFeeFEEcD3) [stargate/StargatePool] {
    +++ description: None
      sourceHashes.0:
-        "0xf0d2f0cd5f3481632b35bc976e24b16d77ccdeefeb7307139a3f3d2adf485094"
+        "0x06f33fa601634a3f9189c63dc7b8b6f0525c9ea1f488fa98344567a90b1deca0"
    }
```

```diff
    contract StargatePoolMigratable (oeth:0x19cFCE47eD54a88614648DC3f19A5980097007dD) [stargate/StargatePoolMigratable] {
    +++ description: None
      sourceHashes.0:
-        "0xad746913c310c0ee643e98f0a0f4bc6095877e7c82e0779cb5d5e852e0e12c8d"
+        "0x29e25cc57f27621e5c466d0de3cd808c39da8ea39e4e3f305be9d20d429aa6b9"
    }
```

```diff
    contract StargatePoolUSDC (oeth:0xcE8CcA271Ebc0533920C83d39F417ED6A0abB7D0) [stargate/StargatePoolUSDC] {
    +++ description: None
      sourceHashes.0:
-        "0x0ef9b0bca6f74cd24daa9d50e734dfec2ecbc71cef5b209fa0c0f93561ad2640"
+        "0x1ce2c4a081661fcd3bc7cbdf4b26eac41489801752b3658f4c7d5705e47f27ea"
    }
```

```diff
    contract StargatePoolNative (oeth:0xe8CDF27AcD73a434D661C84887215F7598e7d0d3) [stargate/StargatePoolNative] {
    +++ description: None
      sourceHashes.0:
-        "0x63ac97930921267a1251904351ae2409e0d62d3d3c3fcb2ed7bc1fc4775321f7"
+        "0xfbcde9c9dafcf8b9db441e57ced6dac63917fca33e8f9c6f2dfd991d119efbc9"
    }
```

```diff
    contract TokenMessagingOptimism (oeth:0xF1fCb4CBd57B67d683972A59B6a7b1e2E8Bf27E6) [stargate/TokenMessaging] {
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
      sourceHashes.0:
-        "0xd0e407d7588e82d593435d256d12b9da5c2c70686a62e24948a96fcbc1a463b4"
+        "0xd9f651b21fbdf3f8293e2989b0419e91647934366b5e05824e8beeaa82bb5949"
    }
```

Generated with discovered.json: 0x2e57a6710cd3e7166af28b1f99cbb73103142f4d

# Diff at Tue, 05 May 2026 10:23:10 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777371085
- current timestamp: 1777371085

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777371085 (main branch discovery), not current.

```diff
    contract TokenMessagingArbitrum (arb1:0x19cFCE47eD54a88614648DC3f19A5980097007dD) {
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
      deployerAddress:
+        "arb1:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract StargatePoolNative (arb1:0xA45B5130f36CDcA45667738e2a258AB09f4A5f7F) {
    +++ description: None
      deployerAddress:
+        "arb1:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract StargatePoolMigratable (arb1:0xcE8CcA271Ebc0533920C83d39F417ED6A0abB7D0) {
    +++ description: None
      deployerAddress:
+        "arb1:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract StargatePoolUSDC (arb1:0xe8CDF27AcD73a434D661C84887215F7598e7d0d3) {
    +++ description: None
      deployerAddress:
+        "arb1:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract StargatePoolUSDC (base:0x27a16dc786820B16E5c9028b75B99F6f604b5d26) {
    +++ description: None
      deployerAddress:
+        "base:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract TokenMessagingBase (base:0x5634c4a5FEd09819E3c46D86A965Dd9447d86e47) {
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
      deployerAddress:
+        "base:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract StargatePoolNative (base:0xdc181Bd607330aeeBEF6ea62e03e5e1Fb4B6F7C7) {
    +++ description: None
      deployerAddress:
+        "base:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract Treasurer (eth:0x1041D127b2d4BC700F0F563883bC689502606918) {
    +++ description: Permissions proxy allowing addresses to act through it.
      deployerAddress:
+        "eth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract LayerZero Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) {
    +++ description: Is tasked to execute verified messages at the destination for a fee paid at the origin. Jobs are assigned to this contract by the LayerZero Endpoint.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) {
    +++ description: A contract that is part of the LayerZero messaging protocol. The Stargate OApp owner can configure verification (MessageLib) and execution settings here.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract BlockedMessageLib (eth:0x1ccBf0db9C192d969de57E25B3fF09A25bb1D862) {
    +++ description: Simple LayerZero library that blocks all messages if configured.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract StargatePool (eth:0x268Ca24DAefF1FaC2ed883c598200CcbB79E931D) {
    +++ description: None
      deployerAddress:
+        "eth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract LayerZero DVN (eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b) {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract CreditMessaging (eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d) {
    +++ description: A LayerZero OApp owned by Stargate that is used for the virtual crosschain accounting of available tokens to the local pools. A local pool thus has a record of how many tokens are available when bridging to another remote pool. The permissioned Planner role can move these credits.
      deployerAddress:
+        "eth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract TokenMessagingEthereum (eth:0x6d6620eFa72948C5f68A3C8646d58C00d3f4A980) {
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
      deployerAddress:
+        "eth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract ReadLib1002 (eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D) {
    +++ description: LayerZero library used to read state from remote blockchains.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract StargatePoolNative (eth:0x77b2043768d28E9C9aB44E1aBfC95944bcE57931) {
    +++ description: None
      deployerAddress:
+        "eth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract StargatePoolEURC (eth:0x783129E4d7bA0Af0C896c239E57C06DF379aAE8c) {
    +++ description: None
      deployerAddress:
+        "eth:0x5e6e4f234c7Ad525700fcF5B7862589950589ed5"
    }
```

```diff
    contract StargatePoolMigratable (eth:0x933597a323Eb81cAe705C5bC29985172fd5A3973) {
    +++ description: None
      deployerAddress:
+        "eth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) {
    +++ description: None
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract Nethermind DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) {
    +++ description: One of the registered DVNs for the OApp acts through this smart contract. They are allowed to verify LayerZero messages for the Stargate bridge and enable their execution at the destination.
      deployerAddress:
+        "eth:0xB52Fa54FC261398058c3Ac7B8dD442D7d8B9F0B6"
    }
```

```diff
    contract SendUln302 (eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1) {
    +++ description: Send Library used by LayerZero, defining the protocol/execution of sent messages.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      deployerAddress:
+        "eth:0x39f86ECef62c5bcE23428d6b7c7050D9Ecb0e346"
    }
```

```diff
    contract Stargate Multisig 2 (eth:0xBE634B030FEAaB661300667EaF82510a3a025413) {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      deployerAddress:
+        "eth:0x39f86ECef62c5bcE23428d6b7c7050D9Ecb0e346"
    }
```

```diff
    contract StargatePoolUSDC (eth:0xc026395860Db2d07ee33e05fE50ed7bD583189C7) {
    +++ description: None
      deployerAddress:
+        "eth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2) {
    +++ description: LayerZero-deployed receive library, defining the validation of received messages.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract StargatePool (eth:0xcDafB1b2dB43f366E48e6F614b8DCCBFeeFEEcD3) {
    +++ description: None
      deployerAddress:
+        "eth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract StargatePoolMigratable (oeth:0x19cFCE47eD54a88614648DC3f19A5980097007dD) {
    +++ description: None
      deployerAddress:
+        "oeth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract StargatePoolUSDC (oeth:0xcE8CcA271Ebc0533920C83d39F417ED6A0abB7D0) {
    +++ description: None
      deployerAddress:
+        "oeth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract StargatePoolNative (oeth:0xe8CDF27AcD73a434D661C84887215F7598e7d0d3) {
    +++ description: None
      deployerAddress:
+        "oeth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

```diff
    contract TokenMessagingOptimism (oeth:0xF1fCb4CBd57B67d683972A59B6a7b1e2E8Bf27E6) {
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
      deployerAddress:
+        "oeth:0x4A79AdC4539905376D339C69b6a7092D0598cc24"
    }
```

Generated with discovered.json: 0x4d7f6f398fc89f19421f2f8c008be30c975f7d32

# Diff at Tue, 28 Apr 2026 10:12:49 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f7f6f213cad5e56b3adf52a416d571e104063136 block: 1772444834
- current timestamp: 1777371085

## Description

rm unsupported chains

nethermind reduced signer size.

## Watched changes

```diff
    contract Nethermind DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) {
    +++ description: One of the registered DVNs for the OApp acts through this smart contract. They are allowed to verify LayerZero messages for the Stargate bridge and enable their execution at the destination.
      values.signerSize:
-        5
+        1
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772444834 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract Treasury (eth:0x5ebB3f2feaA15271101a927869B3A56837e73056)
    +++ description: None
```

```diff
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2) {
    +++ description: LayerZero-deployed receive library, defining the validation of received messages.
      description:
-        "Receive Library used by LayerZero, defining the validation of received messages."
+        "LayerZero-deployed receive library, defining the validation of received messages."
    }
```

```diff
-   Status: DELETED
    contract TokenMessagingLinea (linea:0x5f688F563Dc16590e570f97b542FA87931AF2feD)
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
```

```diff
-   Status: DELETED
    contract StargatePoolNative (linea:0x81F6138153d473E8c5EcebD3DC8Cd4903506B075)
    +++ description: None
```

```diff
-   Status: DELETED
    contract StargatePoolUSDC (scr:0x3Fc69CC4A842838bCDC9499178740226062b14E4)
    +++ description: None
```

```diff
-   Status: DELETED
    contract TokenMessagingScroll (scr:0x4e422B0aCb2Bd7e3aC70B5c0E5eb806e86a94038)
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
```

```diff
-   Status: DELETED
    contract StargatePoolNative (scr:0xC2b638Cb5042c1B3c5d5C969361fB50569840583)
    +++ description: None
```

Generated with discovered.json: 0xbc55d55aa9595bd8de43bd6518f028648516ae8b

# Diff at Mon, 02 Mar 2026 09:48:35 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@bc5cbc9b04c6897ddc11b0f0225c2837cf57ef6a block: 1761552231
- current timestamp: 1772444834

## Description

migrate to baseproject.

## Watched changes

```diff
    contract TokenMessagingBase (base:0x5634c4a5FEd09819E3c46D86A965Dd9447d86e47) {
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
      values.pools.22:
-        "base:0x87Dd5A7481726a53C5Ac6b0D296F5846f95a72f2"
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
-   Status: DELETED
    contract StargatePoolEURC (base:0x87Dd5A7481726a53C5Ac6b0D296F5846f95a72f2)
    +++ description: None
```

```diff
    EOA  (base:0xe37f7c80ceD04c4F243C0Fd04A5510D663CB88b5) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"base:0x87Dd5A7481726a53C5Ac6b0D296F5846f95a72f2","description":"pause the pool and set deficit offsets (affects crosschain liquidity and fees).","role":".planner"}
    }
```

```diff
-   Status: DELETED
    contract Stargate DVN (eth:0x8FafAE7Dd957044088b3d0F67359C327c6200d18)
    +++ description: One of the registered DVNs for the OApp acts through this smart contract. They are allowed to verify LayerZero messages for the Stargate bridge and enable their execution at the destination.
```

```diff
    contract Nethermind DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) {
    +++ description: One of the registered DVNs for the OApp acts through this smart contract. They are allowed to verify LayerZero messages for the Stargate bridge and enable their execution at the destination.
      values.signerSize:
-        4
+        5
    }
```

```diff
    contract Stargate Multisig 2 (eth:0xBE634B030FEAaB661300667EaF82510a3a025413) {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.0:
-        "eth:0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d"
+        "eth:0xfD3F88EcA6cC5301b6d7068a09dc924aE9dFA3c3"
      values.$members.1:
-        "eth:0x2E1078e128e8AA6A70eC8d1B17A79Fc4B457d437"
+        "eth:0x00BD5C12508a346e4355c8Ee085aE2BCB742E814"
      values.$members.2:
-        "eth:0x565cFd7224bbc2a81a6e2a1464892ecB27efB070"
+        "eth:0x18b3Bf351B161E3DE0d9d47Efa80d9f474bDd5D1"
      values.$members.4:
-        "eth:0x8A403992b0d9CA20f009063C7bE6F20814Cb8AEB"
      values.totalSigners:
-        6
+        5
    }
```

```diff
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2) {
    +++ description: Receive Library used by LayerZero, defining the validation of received messages.
      values.getUlnConfig.requiredDVNs.0:
-        "eth:0x8FafAE7Dd957044088b3d0F67359C327c6200d18"
+        "eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b"
    }
```

```diff
+   Status: CREATED
    contract LayerZero DVN (eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b)
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
```

## Source code changes

```diff
.../Stargate DVN.sol => .flat/LayerZero DVN.sol}   |    0
 .../dev/null                                       | 2743 --------------------
 .../StargatePoolEURC.sol}                          |    0
 3 files changed, 2743 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1761552231 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract Factory (eth:0x06D538690AF257Da524f25D0CD52fD85b1c2173E)
    +++ description: None
```

```diff
-   Status: DELETED
    contract DAI Pool (eth:0x0Faf1d2d3CED330824de3B8200fc8dc6E397850d)
    +++ description: None
```

```diff
-   Status: DELETED
    contract SG-ETH Pool (eth:0x101816545F6bd2b1076434B54383a1E633390A2E)
    +++ description: None
```

```diff
-   Status: DELETED
    contract WOO Pool (eth:0x1CE66c52C36757Daf6551eDc04800A0Ec9983A09)
    +++ description: None
```

```diff
-   Status: DELETED
    contract Bridge (eth:0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97)
    +++ description: None
```

```diff
-   Status: DELETED
    contract TreasuryV2 (eth:0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d)
    +++ description: None
```

```diff
-   Status: DELETED
    contract USDT Pool (eth:0x38EA452219524Bb87e18dE1C24D3bB59510BD783)
    +++ description: None
```

```diff
-   Status: DELETED
    contract USDT Pool2 (eth:0x430Ebff5E3E80A6C58E7e6ADA1d90F5c28AA116d)
    +++ description: None
```

```diff
-   Status: DELETED
    contract UltraLightNodeV2 (eth:0x4D73AdB72bC3DD368966edD0f0b2148401A178E2)
    +++ description: None
```

```diff
-   Status: DELETED
    contract sUSD Pool (eth:0x590d4f8A68583639f215f675F3a259Ed84790580)
    +++ description: None
```

```diff
-   Status: DELETED
    contract TSS Oracle (eth:0x5a54fe5234E811466D5366846283323c954310B2)
    +++ description: None
```

```diff
-   Status: DELETED
    contract NonceContract (eth:0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068)
    +++ description: None
```

```diff
-   Status: DELETED
    contract StarGate Multisig (eth:0x65bb797c2B9830d891D87288F029ed8dACc19705)
    +++ description: None
```

```diff
-   Status: DELETED
    contract Endpoint (eth:0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675)
    +++ description: None
```

```diff
-   Status: DELETED
    contract USDD Pool (eth:0x692953e758c3669290cb1677180c64183cEe374e)
    +++ description: None
```

```diff
-   Status: DELETED
    contract Router (eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98)
    +++ description: None
```

```diff
-   Status: DELETED
    contract StarGateFeeLibrary7 (eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F)
    +++ description: None
```

```diff
-   Status: DELETED
    contract LayerZero Relayer (eth:0x902F09715B6303d4173037652FA7377e5b98089E)
    +++ description: None
```

```diff
-   Status: DELETED
    contract ProxyAdmin (eth:0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8)
    +++ description: None
```

```diff
-   Status: DELETED
    contract MAI Pool (eth:0x9cef9a0b1bE0D289ac9f4a98ff317c33EAA84eb8)
    +++ description: None
```

```diff
-   Status: DELETED
    contract mETH Pool (eth:0xA572d137666DCbAdFA47C3fC41F15e90134C618c)
    +++ description: None
```

```diff
-   Status: DELETED
    contract ProxyAdmin (eth:0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9)
    +++ description: None
```

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x1a44076050125825900e736c501f859c50fE728c","description":"configure the default send/receive libraries used for verification, affecting all OApps that have not set up a custom security config.","role":".owner"},{"permission":"interact","from":"eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner"},{"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner"},{"permission":"interact","from":"eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner"}]
    }
```

```diff
-   Status: DELETED
    contract Google Cloud Oracle (eth:0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc)
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
```

```diff
-   Status: DELETED
    contract METIS Pool (eth:0xd8772edBF88bBa2667ed011542343b0eDDaCDa47)
    +++ description: None
```

```diff
-   Status: DELETED
    contract USDC Pool (eth:0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56)
    +++ description: None
```

```diff
-   Status: DELETED
    contract LUSD Pool (eth:0xE8F55368C82D38bbbbDb5533e7F56AfC2E978CC2)
    +++ description: None
```

```diff
-   Status: DELETED
    contract Frax Pool (eth:0xfA0F307783AC21C39E939ACFF795e27b650F6e68)
    +++ description: None
```

```diff
+   Status: CREATED
    contract TokenMessagingArbitrum (arb1:0x19cFCE47eD54a88614648DC3f19A5980097007dD)
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
```

```diff
+   Status: CREATED
    contract StargatePoolNative (arb1:0xA45B5130f36CDcA45667738e2a258AB09f4A5f7F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StargatePoolMigratable (arb1:0xcE8CcA271Ebc0533920C83d39F417ED6A0abB7D0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StargatePoolUSDC (arb1:0xe8CDF27AcD73a434D661C84887215F7598e7d0d3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StargatePoolUSDC (base:0x27a16dc786820B16E5c9028b75B99F6f604b5d26)
    +++ description: None
```

```diff
+   Status: CREATED
    contract TokenMessagingBase (base:0x5634c4a5FEd09819E3c46D86A965Dd9447d86e47)
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
```

```diff
+   Status: CREATED
    contract StargatePoolEURC (base:0x87Dd5A7481726a53C5Ac6b0D296F5846f95a72f2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StargatePoolNative (base:0xdc181Bd607330aeeBEF6ea62e03e5e1Fb4B6F7C7)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Treasurer (eth:0x1041D127b2d4BC700F0F563883bC689502606918)
    +++ description: Permissions proxy allowing addresses to act through it.
```

```diff
+   Status: CREATED
    contract LayerZero Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059)
    +++ description: Is tasked to execute verified messages at the destination for a fee paid at the origin. Jobs are assigned to this contract by the LayerZero Endpoint.
```

```diff
+   Status: CREATED
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c)
    +++ description: A contract that is part of the LayerZero messaging protocol. The Stargate OApp owner can configure verification (MessageLib) and execution settings here.
```

```diff
+   Status: CREATED
    contract BlockedMessageLib (eth:0x1ccBf0db9C192d969de57E25B3fF09A25bb1D862)
    +++ description: Simple LayerZero library that blocks all messages if configured.
```

```diff
+   Status: CREATED
    contract StargatePool (eth:0x268Ca24DAefF1FaC2ed883c598200CcbB79E931D)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Treasury (eth:0x5ebB3f2feaA15271101a927869B3A56837e73056)
    +++ description: None
```

```diff
+   Status: CREATED
    contract CreditMessaging (eth:0x6b8aD17795d89B283e6D0362A87A403f3544bb9d)
    +++ description: A LayerZero OApp owned by Stargate that is used for the virtual crosschain accounting of available tokens to the local pools. A local pool thus has a record of how many tokens are available when bridging to another remote pool. The permissioned Planner role can move these credits.
```

```diff
+   Status: CREATED
    contract TokenMessagingEthereum (eth:0x6d6620eFa72948C5f68A3C8646d58C00d3f4A980)
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
```

```diff
+   Status: CREATED
    contract ReadLib1002 (eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D)
    +++ description: LayerZero library used to read state from remote blockchains.
```

```diff
+   Status: CREATED
    contract StargatePoolNative (eth:0x77b2043768d28E9C9aB44E1aBfC95944bcE57931)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StargatePoolEURC (eth:0x783129E4d7bA0Af0C896c239E57C06DF379aAE8c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Stargate DVN (eth:0x8FafAE7Dd957044088b3d0F67359C327c6200d18)
    +++ description: One of the registered DVNs for the OApp acts through this smart contract. They are allowed to verify LayerZero messages for the Stargate bridge and enable their execution at the destination.
```

```diff
+   Status: CREATED
    contract StargatePoolMigratable (eth:0x933597a323Eb81cAe705C5bC29985172fd5A3973)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Nethermind DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5)
    +++ description: One of the registered DVNs for the OApp acts through this smart contract. They are allowed to verify LayerZero messages for the Stargate bridge and enable their execution at the destination.
```

```diff
+   Status: CREATED
    contract SendUln302 (eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1)
    +++ description: Send Library used by LayerZero, defining the protocol/execution of sent messages.
```

```diff
+   Status: CREATED
    contract Stargate Multisig 2 (eth:0xBE634B030FEAaB661300667EaF82510a3a025413)
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
```

```diff
+   Status: CREATED
    contract StargatePoolUSDC (eth:0xc026395860Db2d07ee33e05fE50ed7bD583189C7)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2)
    +++ description: Receive Library used by LayerZero, defining the validation of received messages.
```

```diff
+   Status: CREATED
    contract StargatePool (eth:0xcDafB1b2dB43f366E48e6F614b8DCCBFeeFEEcD3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract TokenMessagingLinea (linea:0x5f688F563Dc16590e570f97b542FA87931AF2feD)
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
```

```diff
+   Status: CREATED
    contract StargatePoolNative (linea:0x81F6138153d473E8c5EcebD3DC8Cd4903506B075)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StargatePoolMigratable (oeth:0x19cFCE47eD54a88614648DC3f19A5980097007dD)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StargatePoolUSDC (oeth:0xcE8CcA271Ebc0533920C83d39F417ED6A0abB7D0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StargatePoolNative (oeth:0xe8CDF27AcD73a434D661C84887215F7598e7d0d3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract TokenMessagingOptimism (oeth:0xF1fCb4CBd57B67d683972A59B6a7b1e2E8Bf27E6)
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
```

```diff
+   Status: CREATED
    contract StargatePoolUSDC (scr:0x3Fc69CC4A842838bCDC9499178740226062b14E4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract TokenMessagingScroll (scr:0x4e422B0aCb2Bd7e3aC70B5c0E5eb806e86a94038)
    +++ description: A LayerZero OApp owned by Stargate that manages bridging messages from all pools on Ethereum. It can batch messages with a 'bus' mode or dispatch them immediately (taxi) for higher fees.
```

```diff
+   Status: CREATED
    contract StargatePoolNative (scr:0xC2b638Cb5042c1B3c5d5C969361fB50569840583)
    +++ description: None
```

Generated with discovered.json: 0xd184b6d46d4db77e718930f27522eaba5b78b638

# Diff at Mon, 27 Oct 2025 08:05:59 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e31499883253bb2b7c36fe0654ea187cfa3ca612 block: 1752074003
- current timestamp: 1761552231

## Description

config: template matches.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1752074003 (main branch discovery), not current.

```diff
    contract Google Cloud Oracle (eth:0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc) {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      template:
+        "layerzero/DVN"
      description:
+        "Defines the logic that validates LayerZero Packets for this DVN."
    }
```

```diff
-   Status: DELETED
    contract VerifierFeeLib (eth:0xdeA04ef31C4B4FDf31CB58923F37869739280d49)
    +++ description: None
```

Generated with discovered.json: 0x92c29f978d4bba33a8a84bbb81d6abb708841072

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x55e906b74e6cd15cb2fe5fc7106da42d84eb2dec

# Diff at Mon, 14 Jul 2025 12:46:28 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22882446
- current block number: 22882446

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22882446 (main branch discovery), not current.

```diff
    contract Factory (0x06D538690AF257Da524f25D0CD52fD85b1c2173E) {
    +++ description: None
      address:
-        "0x06D538690AF257Da524f25D0CD52fD85b1c2173E"
+        "eth:0x06D538690AF257Da524f25D0CD52fD85b1c2173E"
      values.allPools.0:
-        "0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56"
+        "eth:0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56"
      values.allPools.1:
-        "0x38EA452219524Bb87e18dE1C24D3bB59510BD783"
+        "eth:0x38EA452219524Bb87e18dE1C24D3bB59510BD783"
      values.allPools.2:
-        "0x692953e758c3669290cb1677180c64183cEe374e"
+        "eth:0x692953e758c3669290cb1677180c64183cEe374e"
      values.allPools.3:
-        "0x101816545F6bd2b1076434B54383a1E633390A2E"
+        "eth:0x101816545F6bd2b1076434B54383a1E633390A2E"
      values.allPools.4:
-        "0x0Faf1d2d3CED330824de3B8200fc8dc6E397850d"
+        "eth:0x0Faf1d2d3CED330824de3B8200fc8dc6E397850d"
      values.allPools.5:
-        "0xfA0F307783AC21C39E939ACFF795e27b650F6e68"
+        "eth:0xfA0F307783AC21C39E939ACFF795e27b650F6e68"
      values.allPools.6:
-        "0x590d4f8A68583639f215f675F3a259Ed84790580"
+        "eth:0x590d4f8A68583639f215f675F3a259Ed84790580"
      values.allPools.7:
-        "0xE8F55368C82D38bbbbDb5533e7F56AfC2E978CC2"
+        "eth:0xE8F55368C82D38bbbbDb5533e7F56AfC2E978CC2"
      values.allPools.8:
-        "0x9cef9a0b1bE0D289ac9f4a98ff317c33EAA84eb8"
+        "eth:0x9cef9a0b1bE0D289ac9f4a98ff317c33EAA84eb8"
      values.allPools.9:
-        "0xd8772edBF88bBa2667ed011542343b0eDDaCDa47"
+        "eth:0xd8772edBF88bBa2667ed011542343b0eDDaCDa47"
      values.allPools.10:
-        "0x430Ebff5E3E80A6C58E7e6ADA1d90F5c28AA116d"
+        "eth:0x430Ebff5E3E80A6C58E7e6ADA1d90F5c28AA116d"
      values.allPools.11:
-        "0x1CE66c52C36757Daf6551eDc04800A0Ec9983A09"
+        "eth:0x1CE66c52C36757Daf6551eDc04800A0Ec9983A09"
      values.allPools.12:
-        "0xA572d137666DCbAdFA47C3fC41F15e90134C618c"
+        "eth:0xA572d137666DCbAdFA47C3fC41F15e90134C618c"
      values.defaultFeeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.owner:
-        "0x65bb797c2B9830d891D87288F029ed8dACc19705"
+        "eth:0x65bb797c2B9830d891D87288F029ed8dACc19705"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      implementationNames.0x06D538690AF257Da524f25D0CD52fD85b1c2173E:
-        "Factory"
      implementationNames.eth:0x06D538690AF257Da524f25D0CD52fD85b1c2173E:
+        "Factory"
    }
```

```diff
    EOA  (0x0cb72C1F6a36c225A7E2B21712E8853A4A1acc47) {
    +++ description: None
      address:
-        "0x0cb72C1F6a36c225A7E2B21712E8853A4A1acc47"
+        "eth:0x0cb72C1F6a36c225A7E2B21712E8853A4A1acc47"
    }
```

```diff
    contract DAI Pool (0x0Faf1d2d3CED330824de3B8200fc8dc6E397850d) {
    +++ description: None
      address:
-        "0x0Faf1d2d3CED330824de3B8200fc8dc6E397850d"
+        "eth:0x0Faf1d2d3CED330824de3B8200fc8dc6E397850d"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0x6B175474E89094C44Da98b954EedeAC495271d0F"
+        "eth:0x6B175474E89094C44Da98b954EedeAC495271d0F"
      implementationNames.0x0Faf1d2d3CED330824de3B8200fc8dc6E397850d:
-        "Pool"
      implementationNames.eth:0x0Faf1d2d3CED330824de3B8200fc8dc6E397850d:
+        "Pool"
    }
```

```diff
    contract SG-ETH Pool (0x101816545F6bd2b1076434B54383a1E633390A2E) {
    +++ description: None
      address:
-        "0x101816545F6bd2b1076434B54383a1E633390A2E"
+        "eth:0x101816545F6bd2b1076434B54383a1E633390A2E"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0x72E2F4830b9E45d52F80aC08CB2bEC0FeF72eD9c"
+        "eth:0x72E2F4830b9E45d52F80aC08CB2bEC0FeF72eD9c"
      implementationNames.0x101816545F6bd2b1076434B54383a1E633390A2E:
-        "Pool"
      implementationNames.eth:0x101816545F6bd2b1076434B54383a1E633390A2E:
+        "Pool"
    }
```

```diff
    contract WOO Pool (0x1CE66c52C36757Daf6551eDc04800A0Ec9983A09) {
    +++ description: None
      address:
-        "0x1CE66c52C36757Daf6551eDc04800A0Ec9983A09"
+        "eth:0x1CE66c52C36757Daf6551eDc04800A0Ec9983A09"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0x4691937a7508860F876c9c0a2a617E7d9E945D4B"
+        "eth:0x4691937a7508860F876c9c0a2a617E7d9E945D4B"
      implementationNames.0x1CE66c52C36757Daf6551eDc04800A0Ec9983A09:
-        "Pool"
      implementationNames.eth:0x1CE66c52C36757Daf6551eDc04800A0Ec9983A09:
+        "Pool"
    }
```

```diff
    EOA  (0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d) {
    +++ description: None
      address:
-        "0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d"
+        "eth:0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d"
    }
```

```diff
    contract Bridge (0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97) {
    +++ description: None
      address:
-        "0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97"
+        "eth:0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97"
      values.layerZeroEndpoint:
-        "0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675"
+        "eth:0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675"
      values.owner:
-        "0x65bb797c2B9830d891D87288F029ed8dACc19705"
+        "eth:0x65bb797c2B9830d891D87288F029ed8dACc19705"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      implementationNames.0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97:
-        "Bridge"
      implementationNames.eth:0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97:
+        "Bridge"
    }
```

```diff
    EOA  (0x2E1078e128e8AA6A70eC8d1B17A79Fc4B457d437) {
    +++ description: None
      address:
-        "0x2E1078e128e8AA6A70eC8d1B17A79Fc4B457d437"
+        "eth:0x2E1078e128e8AA6A70eC8d1B17A79Fc4B457d437"
    }
```

```diff
    contract TreasuryV2 (0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d) {
    +++ description: None
      address:
-        "0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d"
+        "eth:0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d"
      values.owner:
-        "0xBe010A7e3686FdF65E93344ab664D065A0B02478"
+        "eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478"
      values.uln:
-        "0x4D73AdB72bC3DD368966edD0f0b2148401A178E2"
+        "eth:0x4D73AdB72bC3DD368966edD0f0b2148401A178E2"
      implementationNames.0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d:
-        "TreasuryV2"
      implementationNames.eth:0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d:
+        "TreasuryV2"
    }
```

```diff
    contract USDT Pool (0x38EA452219524Bb87e18dE1C24D3bB59510BD783) {
    +++ description: None
      address:
-        "0x38EA452219524Bb87e18dE1C24D3bB59510BD783"
+        "eth:0x38EA452219524Bb87e18dE1C24D3bB59510BD783"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0xdAC17F958D2ee523a2206206994597C13D831ec7"
+        "eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"
      implementationNames.0x38EA452219524Bb87e18dE1C24D3bB59510BD783:
-        "Pool"
      implementationNames.eth:0x38EA452219524Bb87e18dE1C24D3bB59510BD783:
+        "Pool"
    }
```

```diff
    EOA  (0x39f86ECef62c5bcE23428d6b7c7050D9Ecb0e346) {
    +++ description: None
      address:
-        "0x39f86ECef62c5bcE23428d6b7c7050D9Ecb0e346"
+        "eth:0x39f86ECef62c5bcE23428d6b7c7050D9Ecb0e346"
    }
```

```diff
    contract USDT Pool2 (0x430Ebff5E3E80A6C58E7e6ADA1d90F5c28AA116d) {
    +++ description: None
      address:
-        "0x430Ebff5E3E80A6C58E7e6ADA1d90F5c28AA116d"
+        "eth:0x430Ebff5E3E80A6C58E7e6ADA1d90F5c28AA116d"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0xdAC17F958D2ee523a2206206994597C13D831ec7"
+        "eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"
      implementationNames.0x430Ebff5E3E80A6C58E7e6ADA1d90F5c28AA116d:
-        "Pool"
      implementationNames.eth:0x430Ebff5E3E80A6C58E7e6ADA1d90F5c28AA116d:
+        "Pool"
    }
```

```diff
    contract UltraLightNodeV2 (0x4D73AdB72bC3DD368966edD0f0b2148401A178E2) {
    +++ description: None
      address:
-        "0x4D73AdB72bC3DD368966edD0f0b2148401A178E2"
+        "eth:0x4D73AdB72bC3DD368966edD0f0b2148401A178E2"
      values.endpoint:
-        "0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675"
+        "eth:0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675"
      values.layerZeroToken:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.nonceContract:
-        "0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068"
+        "eth:0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068"
      values.owner:
-        "0xBe010A7e3686FdF65E93344ab664D065A0B02478"
+        "eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478"
      values.stargateArbConfig.relayer:
-        "0x902F09715B6303d4173037652FA7377e5b98089E"
+        "eth:0x902F09715B6303d4173037652FA7377e5b98089E"
      values.stargateArbConfig.oracle:
-        "0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc"
+        "eth:0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc"
      values.stargateScrollConfig.relayer:
-        "0x902F09715B6303d4173037652FA7377e5b98089E"
+        "eth:0x902F09715B6303d4173037652FA7377e5b98089E"
      values.stargateScrollConfig.oracle:
-        "0x5a54fe5234E811466D5366846283323c954310B2"
+        "eth:0x5a54fe5234E811466D5366846283323c954310B2"
      values.treasuryContract:
-        "0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d"
+        "eth:0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d"
      implementationNames.0x4D73AdB72bC3DD368966edD0f0b2148401A178E2:
-        "UltraLightNodeV2"
      implementationNames.eth:0x4D73AdB72bC3DD368966edD0f0b2148401A178E2:
+        "UltraLightNodeV2"
    }
```

```diff
    EOA  (0x565cFd7224bbc2a81a6e2a1464892ecB27efB070) {
    +++ description: None
      address:
-        "0x565cFd7224bbc2a81a6e2a1464892ecB27efB070"
+        "eth:0x565cFd7224bbc2a81a6e2a1464892ecB27efB070"
    }
```

```diff
    contract sUSD Pool (0x590d4f8A68583639f215f675F3a259Ed84790580) {
    +++ description: None
      address:
-        "0x590d4f8A68583639f215f675F3a259Ed84790580"
+        "eth:0x590d4f8A68583639f215f675F3a259Ed84790580"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0x57Ab1ec28D129707052df4dF418D58a2D46d5f51"
+        "eth:0x57Ab1ec28D129707052df4dF418D58a2D46d5f51"
      implementationNames.0x590d4f8A68583639f215f675F3a259Ed84790580:
-        "Pool"
      implementationNames.eth:0x590d4f8A68583639f215f675F3a259Ed84790580:
+        "Pool"
    }
```

```diff
    contract TSS Oracle (0x5a54fe5234E811466D5366846283323c954310B2) {
    +++ description: None
      address:
-        "0x5a54fe5234E811466D5366846283323c954310B2"
+        "eth:0x5a54fe5234E811466D5366846283323c954310B2"
      values.$admin:
-        "0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8"
+        "eth:0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8"
      values.$implementation:
-        "0x3eEA8d627ab6983fFFc7027ee623Fd7699343fc1"
+        "eth:0x3eEA8d627ab6983fFFc7027ee623Fd7699343fc1"
      values.$pastUpgrades.0.2.0:
-        "0xccEf13cFEB6873c167f62A365548A57C9ed29DC5"
+        "eth:0xccEf13cFEB6873c167f62A365548A57C9ed29DC5"
      values.$pastUpgrades.1.2.0:
-        "0x3eEA8d627ab6983fFFc7027ee623Fd7699343fc1"
+        "eth:0x3eEA8d627ab6983fFFc7027ee623Fd7699343fc1"
      implementationNames.0x5a54fe5234E811466D5366846283323c954310B2:
-        "OptimizedTransparentUpgradeableProxy"
      implementationNames.0x3eEA8d627ab6983fFFc7027ee623Fd7699343fc1:
-        ""
      implementationNames.eth:0x5a54fe5234E811466D5366846283323c954310B2:
+        "OptimizedTransparentUpgradeableProxy"
      implementationNames.eth:0x3eEA8d627ab6983fFFc7027ee623Fd7699343fc1:
+        ""
    }
```

```diff
    contract NonceContract (0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068) {
    +++ description: None
      address:
-        "0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068"
+        "eth:0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068"
      values.endpoint:
-        "0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675"
+        "eth:0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675"
      implementationNames.0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068:
-        "NonceContract"
      implementationNames.eth:0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068:
+        "NonceContract"
    }
```

```diff
    EOA  (0x5bC6AA6ad117A8B50ABf9E1658971f5DA1968c5c) {
    +++ description: None
      address:
-        "0x5bC6AA6ad117A8B50ABf9E1658971f5DA1968c5c"
+        "eth:0x5bC6AA6ad117A8B50ABf9E1658971f5DA1968c5c"
    }
```

```diff
    contract StarGate Multisig (0x65bb797c2B9830d891D87288F029ed8dACc19705) {
    +++ description: None
      address:
-        "0x65bb797c2B9830d891D87288F029ed8dACc19705"
+        "eth:0x65bb797c2B9830d891D87288F029ed8dACc19705"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x2E1078e128e8AA6A70eC8d1B17A79Fc4B457d437"
+        "eth:0x2E1078e128e8AA6A70eC8d1B17A79Fc4B457d437"
      values.$members.1:
-        "0x565cFd7224bbc2a81a6e2a1464892ecB27efB070"
+        "eth:0x565cFd7224bbc2a81a6e2a1464892ecB27efB070"
      values.$members.2:
-        "0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d"
+        "eth:0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d"
      values.$members.3:
-        "0x79e2b9C1F6C9ed1375C93AaF139e6C4537f48523"
+        "eth:0x79e2b9C1F6C9ed1375C93AaF139e6C4537f48523"
      values.$members.4:
-        "0x7C8D1Db01130acEEc5fF892c99a18c4b4BAdC326"
+        "eth:0x7C8D1Db01130acEEc5fF892c99a18c4b4BAdC326"
      values.$members.5:
-        "0xf02CC4dc84aC59Bd6089BAddcEB9d4Ef3AEFb0f0"
+        "eth:0xf02CC4dc84aC59Bd6089BAddcEB9d4Ef3AEFb0f0"
      implementationNames.0x65bb797c2B9830d891D87288F029ed8dACc19705:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x65bb797c2B9830d891D87288F029ed8dACc19705:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract Endpoint (0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675) {
    +++ description: None
      address:
-        "0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675"
+        "eth:0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675"
      values.defaultReceiveLibraryAddress:
-        "0x4D73AdB72bC3DD368966edD0f0b2148401A178E2"
+        "eth:0x4D73AdB72bC3DD368966edD0f0b2148401A178E2"
      values.defaultSendLibrary:
-        "0x4D73AdB72bC3DD368966edD0f0b2148401A178E2"
+        "eth:0x4D73AdB72bC3DD368966edD0f0b2148401A178E2"
      values.owner:
-        "0xBe010A7e3686FdF65E93344ab664D065A0B02478"
+        "eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478"
      implementationNames.0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675:
-        "Endpoint"
      implementationNames.eth:0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675:
+        "Endpoint"
    }
```

```diff
    contract USDD Pool (0x692953e758c3669290cb1677180c64183cEe374e) {
    +++ description: None
      address:
-        "0x692953e758c3669290cb1677180c64183cEe374e"
+        "eth:0x692953e758c3669290cb1677180c64183cEe374e"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0x0C10bF8FcB7Bf5412187A595ab97a3609160b5c6"
+        "eth:0x0C10bF8FcB7Bf5412187A595ab97a3609160b5c6"
      implementationNames.0x692953e758c3669290cb1677180c64183cEe374e:
-        "Pool"
      implementationNames.eth:0x692953e758c3669290cb1677180c64183cEe374e:
+        "Pool"
    }
```

```diff
    EOA  (0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e) {
    +++ description: None
      address:
-        "0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e"
+        "eth:0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e"
    }
```

```diff
    EOA  (0x76F6d257CEB5736CbcAAb5c48E4225a45F74d6e5) {
    +++ description: None
      address:
-        "0x76F6d257CEB5736CbcAAb5c48E4225a45F74d6e5"
+        "eth:0x76F6d257CEB5736CbcAAb5c48E4225a45F74d6e5"
    }
```

```diff
    EOA  (0x771dcAcB96024d1e55Fd21Fe8a8187AA7EC9e77e) {
    +++ description: None
      address:
-        "0x771dcAcB96024d1e55Fd21Fe8a8187AA7EC9e77e"
+        "eth:0x771dcAcB96024d1e55Fd21Fe8a8187AA7EC9e77e"
    }
```

```diff
    EOA  (0x79e2b9C1F6C9ed1375C93AaF139e6C4537f48523) {
    +++ description: None
      address:
-        "0x79e2b9C1F6C9ed1375C93AaF139e6C4537f48523"
+        "eth:0x79e2b9C1F6C9ed1375C93AaF139e6C4537f48523"
    }
```

```diff
    EOA  (0x7B80f2924E3Ad59a55f4bcC38AB63480599Be6c8) {
    +++ description: None
      address:
-        "0x7B80f2924E3Ad59a55f4bcC38AB63480599Be6c8"
+        "eth:0x7B80f2924E3Ad59a55f4bcC38AB63480599Be6c8"
    }
```

```diff
    EOA  (0x7C8D1Db01130acEEc5fF892c99a18c4b4BAdC326) {
    +++ description: None
      address:
-        "0x7C8D1Db01130acEEc5fF892c99a18c4b4BAdC326"
+        "eth:0x7C8D1Db01130acEEc5fF892c99a18c4b4BAdC326"
    }
```

```diff
    contract Router (0x8731d54E9D02c286767d56ac03e8037C07e01e98) {
    +++ description: None
      address:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.bridge:
-        "0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97"
+        "eth:0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97"
      values.factory:
-        "0x06D538690AF257Da524f25D0CD52fD85b1c2173E"
+        "eth:0x06D538690AF257Da524f25D0CD52fD85b1c2173E"
      values.mintFeeOwner:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.owner:
-        "0x65bb797c2B9830d891D87288F029ed8dACc19705"
+        "eth:0x65bb797c2B9830d891D87288F029ed8dACc19705"
      values.protocolFeeOwner:
-        "0x65bb797c2B9830d891D87288F029ed8dACc19705"
+        "eth:0x65bb797c2B9830d891D87288F029ed8dACc19705"
      implementationNames.0x8731d54E9D02c286767d56ac03e8037C07e01e98:
-        "Router"
      implementationNames.eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98:
+        "Router"
    }
```

```diff
    contract StarGateFeeLibrary7 (0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F) {
    +++ description: None
      address:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.factory:
-        "0x06D538690AF257Da524f25D0CD52fD85b1c2173E"
+        "eth:0x06D538690AF257Da524f25D0CD52fD85b1c2173E"
      values.lzEndpoint:
-        "0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675"
+        "eth:0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675"
      values.owner:
-        "0x65bb797c2B9830d891D87288F029ed8dACc19705"
+        "eth:0x65bb797c2B9830d891D87288F029ed8dACc19705"
      values.precrime:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F:
-        "StargateFeeLibraryV07"
      implementationNames.eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F:
+        "StargateFeeLibraryV07"
    }
```

```diff
    contract LayerZero Relayer (0x902F09715B6303d4173037652FA7377e5b98089E) {
    +++ description: None
      address:
-        "0x902F09715B6303d4173037652FA7377e5b98089E"
+        "eth:0x902F09715B6303d4173037652FA7377e5b98089E"
      values.$admin:
-        "0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9"
+        "eth:0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9"
      values.$implementation:
-        "0xB830a5AfCBEBb936c30C607a18BbbA9f5B0a592f"
+        "eth:0xB830a5AfCBEBb936c30C607a18BbbA9f5B0a592f"
      values.$pastUpgrades.0.2.0:
-        "0x4E341b9Cf90514A5b7dfec2c9A1f20AA4514C260"
+        "eth:0x4E341b9Cf90514A5b7dfec2c9A1f20AA4514C260"
      values.$pastUpgrades.1.2.0:
-        "0xDD55F55CB9a39EF1eed4Ee1a84EE1b7411bE306a"
+        "eth:0xDD55F55CB9a39EF1eed4Ee1a84EE1b7411bE306a"
      values.$pastUpgrades.2.2.0:
-        "0x9512a85438606dEdE54297634dEd7C7C0c231874"
+        "eth:0x9512a85438606dEdE54297634dEd7C7C0c231874"
      values.$pastUpgrades.3.2.0:
-        "0xaF34771b16960ea77484A866a34CCDAFDc913D9C"
+        "eth:0xaF34771b16960ea77484A866a34CCDAFDc913D9C"
      values.$pastUpgrades.4.2.0:
-        "0x8775e9D584008f84daFe7abe75a62f6C91491027"
+        "eth:0x8775e9D584008f84daFe7abe75a62f6C91491027"
      values.$pastUpgrades.5.2.0:
-        "0xB830a5AfCBEBb936c30C607a18BbbA9f5B0a592f"
+        "eth:0xB830a5AfCBEBb936c30C607a18BbbA9f5B0a592f"
      implementationNames.0x902F09715B6303d4173037652FA7377e5b98089E:
-        "OptimizedTransparentUpgradeableProxy"
      implementationNames.0xB830a5AfCBEBb936c30C607a18BbbA9f5B0a592f:
-        ""
      implementationNames.eth:0x902F09715B6303d4173037652FA7377e5b98089E:
+        "OptimizedTransparentUpgradeableProxy"
      implementationNames.eth:0xB830a5AfCBEBb936c30C607a18BbbA9f5B0a592f:
+        ""
    }
```

```diff
    contract ProxyAdmin (0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8) {
    +++ description: None
      address:
-        "0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8"
+        "eth:0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8"
      values.owner:
-        "0x7B80f2924E3Ad59a55f4bcC38AB63480599Be6c8"
+        "eth:0x7B80f2924E3Ad59a55f4bcC38AB63480599Be6c8"
      implementationNames.0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8:
-        "ProxyAdmin"
      implementationNames.eth:0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8:
+        "ProxyAdmin"
    }
```

```diff
    contract MAI Pool (0x9cef9a0b1bE0D289ac9f4a98ff317c33EAA84eb8) {
    +++ description: None
      address:
-        "0x9cef9a0b1bE0D289ac9f4a98ff317c33EAA84eb8"
+        "eth:0x9cef9a0b1bE0D289ac9f4a98ff317c33EAA84eb8"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0x8D6CeBD76f18E1558D4DB88138e2DeFB3909fAD6"
+        "eth:0x8D6CeBD76f18E1558D4DB88138e2DeFB3909fAD6"
      implementationNames.0x9cef9a0b1bE0D289ac9f4a98ff317c33EAA84eb8:
-        "Pool"
      implementationNames.eth:0x9cef9a0b1bE0D289ac9f4a98ff317c33EAA84eb8:
+        "Pool"
    }
```

```diff
    contract mETH Pool (0xA572d137666DCbAdFA47C3fC41F15e90134C618c) {
    +++ description: None
      address:
-        "0xA572d137666DCbAdFA47C3fC41F15e90134C618c"
+        "eth:0xA572d137666DCbAdFA47C3fC41F15e90134C618c"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0xd5F7838F5C461fefF7FE49ea5ebaF7728bB0ADfa"
+        "eth:0xd5F7838F5C461fefF7FE49ea5ebaF7728bB0ADfa"
      implementationNames.0xA572d137666DCbAdFA47C3fC41F15e90134C618c:
-        "Pool"
      implementationNames.eth:0xA572d137666DCbAdFA47C3fC41F15e90134C618c:
+        "Pool"
    }
```

```diff
    contract ProxyAdmin (0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9) {
    +++ description: None
      address:
-        "0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9"
+        "eth:0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9"
      values.owner:
-        "0x76F6d257CEB5736CbcAAb5c48E4225a45F74d6e5"
+        "eth:0x76F6d257CEB5736CbcAAb5c48E4225a45F74d6e5"
      implementationNames.0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9:
-        "ProxyAdmin"
      implementationNames.eth:0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9:
+        "ProxyAdmin"
    }
```

```diff
    contract LayerZero Multisig (0xBe010A7e3686FdF65E93344ab664D065A0B02478) {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      address:
-        "0xBe010A7e3686FdF65E93344ab664D065A0B02478"
+        "eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478"
      values.$members.0:
-        "0x0cb72C1F6a36c225A7E2B21712E8853A4A1acc47"
+        "eth:0x0cb72C1F6a36c225A7E2B21712E8853A4A1acc47"
      values.$members.1:
-        "0x5bC6AA6ad117A8B50ABf9E1658971f5DA1968c5c"
+        "eth:0x5bC6AA6ad117A8B50ABf9E1658971f5DA1968c5c"
      values.$members.2:
-        "0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e"
+        "eth:0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e"
      values.$members.3:
-        "0x771dcAcB96024d1e55Fd21Fe8a8187AA7EC9e77e"
+        "eth:0x771dcAcB96024d1e55Fd21Fe8a8187AA7EC9e77e"
      values.$members.4:
-        "0xe67DB04d7eFF4e9ec282eD929632D4FF058112d7"
+        "eth:0xe67DB04d7eFF4e9ec282eD929632D4FF058112d7"
      values.getExecutors.0:
-        "0x39f86ECef62c5bcE23428d6b7c7050D9Ecb0e346"
+        "eth:0x39f86ECef62c5bcE23428d6b7c7050D9Ecb0e346"
      implementationNames.0xBe010A7e3686FdF65E93344ab664D065A0B02478:
-        "OneSig"
      implementationNames.eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478:
+        "OneSig"
    }
```

```diff
    contract Google Cloud Oracle (0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc) {
    +++ description: None
      address:
-        "0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc"
+        "eth:0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc"
      values.priceFeed:
-        "0xC03f31fD86a9077785b7bCf6598Ce3598Fa91113"
+        "eth:0xC03f31fD86a9077785b7bCf6598Ce3598Fa91113"
      values.workerFeeLib:
-        "0xdeA04ef31C4B4FDf31CB58923F37869739280d49"
+        "eth:0xdeA04ef31C4B4FDf31CB58923F37869739280d49"
      implementationNames.0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc:
-        "VerifierNetwork"
      implementationNames.eth:0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc:
+        "VerifierNetwork"
    }
```

```diff
    contract METIS Pool (0xd8772edBF88bBa2667ed011542343b0eDDaCDa47) {
    +++ description: None
      address:
-        "0xd8772edBF88bBa2667ed011542343b0eDDaCDa47"
+        "eth:0xd8772edBF88bBa2667ed011542343b0eDDaCDa47"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
+        "eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
      implementationNames.0xd8772edBF88bBa2667ed011542343b0eDDaCDa47:
-        "Pool"
      implementationNames.eth:0xd8772edBF88bBa2667ed011542343b0eDDaCDa47:
+        "Pool"
    }
```

```diff
    contract VerifierFeeLib (0xdeA04ef31C4B4FDf31CB58923F37869739280d49) {
    +++ description: None
      address:
-        "0xdeA04ef31C4B4FDf31CB58923F37869739280d49"
+        "eth:0xdeA04ef31C4B4FDf31CB58923F37869739280d49"
      implementationNames.0xdeA04ef31C4B4FDf31CB58923F37869739280d49:
-        "VerifierFeeLib"
      implementationNames.eth:0xdeA04ef31C4B4FDf31CB58923F37869739280d49:
+        "VerifierFeeLib"
    }
```

```diff
    contract USDC Pool (0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56) {
    +++ description: None
      address:
-        "0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56"
+        "eth:0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
+        "eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
      implementationNames.0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56:
-        "Pool"
      implementationNames.eth:0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56:
+        "Pool"
    }
```

```diff
    EOA  (0xe67DB04d7eFF4e9ec282eD929632D4FF058112d7) {
    +++ description: None
      address:
-        "0xe67DB04d7eFF4e9ec282eD929632D4FF058112d7"
+        "eth:0xe67DB04d7eFF4e9ec282eD929632D4FF058112d7"
    }
```

```diff
    contract LUSD Pool (0xE8F55368C82D38bbbbDb5533e7F56AfC2E978CC2) {
    +++ description: None
      address:
-        "0xE8F55368C82D38bbbbDb5533e7F56AfC2E978CC2"
+        "eth:0xE8F55368C82D38bbbbDb5533e7F56AfC2E978CC2"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0x5f98805A4E8be255a32880FDeC7F6728C6568bA0"
+        "eth:0x5f98805A4E8be255a32880FDeC7F6728C6568bA0"
      implementationNames.0xE8F55368C82D38bbbbDb5533e7F56AfC2E978CC2:
-        "Pool"
      implementationNames.eth:0xE8F55368C82D38bbbbDb5533e7F56AfC2E978CC2:
+        "Pool"
    }
```

```diff
    EOA  (0xf02CC4dc84aC59Bd6089BAddcEB9d4Ef3AEFb0f0) {
    +++ description: None
      address:
-        "0xf02CC4dc84aC59Bd6089BAddcEB9d4Ef3AEFb0f0"
+        "eth:0xf02CC4dc84aC59Bd6089BAddcEB9d4Ef3AEFb0f0"
    }
```

```diff
    contract Frax Pool (0xfA0F307783AC21C39E939ACFF795e27b650F6e68) {
    +++ description: None
      address:
-        "0xfA0F307783AC21C39E939ACFF795e27b650F6e68"
+        "eth:0xfA0F307783AC21C39E939ACFF795e27b650F6e68"
      values.feeLibrary:
-        "0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
+        "eth:0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F"
      values.router:
-        "0x8731d54E9D02c286767d56ac03e8037C07e01e98"
+        "eth:0x8731d54E9D02c286767d56ac03e8037C07e01e98"
      values.token:
-        "0x853d955aCEf822Db058eb8505911ED77F175b99e"
+        "eth:0x853d955aCEf822Db058eb8505911ED77F175b99e"
      implementationNames.0xfA0F307783AC21C39E939ACFF795e27b650F6e68:
-        "Pool"
      implementationNames.eth:0xfA0F307783AC21C39E939ACFF795e27b650F6e68:
+        "Pool"
    }
```

```diff
+   Status: CREATED
    contract Factory (0x06D538690AF257Da524f25D0CD52fD85b1c2173E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DAI Pool (0x0Faf1d2d3CED330824de3B8200fc8dc6E397850d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SG-ETH Pool (0x101816545F6bd2b1076434B54383a1E633390A2E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract WOO Pool (0x1CE66c52C36757Daf6551eDc04800A0Ec9983A09)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Bridge (0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97)
    +++ description: None
```

```diff
+   Status: CREATED
    contract TreasuryV2 (0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract USDT Pool (0x38EA452219524Bb87e18dE1C24D3bB59510BD783)
    +++ description: None
```

```diff
+   Status: CREATED
    contract USDT Pool2 (0x430Ebff5E3E80A6C58E7e6ADA1d90F5c28AA116d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract UltraLightNodeV2 (0x4D73AdB72bC3DD368966edD0f0b2148401A178E2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract sUSD Pool (0x590d4f8A68583639f215f675F3a259Ed84790580)
    +++ description: None
```

```diff
+   Status: CREATED
    contract TSS Oracle (0x5a54fe5234E811466D5366846283323c954310B2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract NonceContract (0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StarGate Multisig (0x65bb797c2B9830d891D87288F029ed8dACc19705)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Endpoint (0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675)
    +++ description: None
```

```diff
+   Status: CREATED
    contract USDD Pool (0x692953e758c3669290cb1677180c64183cEe374e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Router (0x8731d54E9D02c286767d56ac03e8037C07e01e98)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StarGateFeeLibrary7 (0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LayerZero Relayer (0x902F09715B6303d4173037652FA7377e5b98089E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MAI Pool (0x9cef9a0b1bE0D289ac9f4a98ff317c33EAA84eb8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract mETH Pool (0xA572d137666DCbAdFA47C3fC41F15e90134C618c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LayerZero Multisig (0xBe010A7e3686FdF65E93344ab664D065A0B02478)
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
```

```diff
+   Status: CREATED
    contract Google Cloud Oracle (0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc)
    +++ description: None
```

```diff
+   Status: CREATED
    contract METIS Pool (0xd8772edBF88bBa2667ed011542343b0eDDaCDa47)
    +++ description: None
```

```diff
+   Status: CREATED
    contract VerifierFeeLib (0xdeA04ef31C4B4FDf31CB58923F37869739280d49)
    +++ description: None
```

```diff
+   Status: CREATED
    contract USDC Pool (0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LUSD Pool (0xE8F55368C82D38bbbbDb5533e7F56AfC2E978CC2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Frax Pool (0xfA0F307783AC21C39E939ACFF795e27b650F6e68)
    +++ description: None
```

Generated with discovered.json: 0xbb1a3ddf76a9498109f3df0f4129263637d3be6b

# Diff at Wed, 09 Jul 2025 15:13:57 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d05d4ec9af28b2df4e687d7b7676cddffcae6887 block: 21723798
- current block number: 22882446

## Description

Update LZ Multisig to a custom multisig contract that allows offchain signing with multichain onchain execution.

## Watched changes

```diff
    contract TreasuryV2 (0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d) {
    +++ description: None
      values.owner:
-        "0xCDa8e3ADD00c95E5035617F970096118Ca2F4C92"
+        "0xBe010A7e3686FdF65E93344ab664D065A0B02478"
    }
```

```diff
    contract UltraLightNodeV2 (0x4D73AdB72bC3DD368966edD0f0b2148401A178E2) {
    +++ description: None
      values.owner:
-        "0xCDa8e3ADD00c95E5035617F970096118Ca2F4C92"
+        "0xBe010A7e3686FdF65E93344ab664D065A0B02478"
    }
```

```diff
    contract Endpoint (0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675) {
    +++ description: None
      values.owner:
-        "0xCDa8e3ADD00c95E5035617F970096118Ca2F4C92"
+        "0xBe010A7e3686FdF65E93344ab664D065A0B02478"
    }
```

```diff
-   Status: DELETED
    contract LayerZero Multisig (0xCDa8e3ADD00c95E5035617F970096118Ca2F4C92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LayerZero Multisig (0xBe010A7e3686FdF65E93344ab664D065A0B02478)
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
```

## Source code changes

```diff
.../LayerZero Multisig/GnosisSafe.sol => /dev/null |  953 -------------
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 .../stargate/ethereum/.flat/LayerZero Multisig.sol | 1396 ++++++++++++++++++++
 3 files changed, 1396 insertions(+), 988 deletions(-)
```

Generated with discovered.json: 0x18ac3cffa70e5492d935edfba702beec56466e45

# Diff at Fri, 04 Jul 2025 12:19:22 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 21723798
- current block number: 21723798

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21723798 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x5a54fe5234E811466D5366846283323c954310B2"
+        "eth:0x5a54fe5234E811466D5366846283323c954310B2"
    }
```

```diff
    contract ProxyAdmin (0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x902F09715B6303d4173037652FA7377e5b98089E"
+        "eth:0x902F09715B6303d4173037652FA7377e5b98089E"
    }
```

Generated with discovered.json: 0x8271e456526c26b5be47fc64dff6b4d42cdee0a6

# Diff at Fri, 23 May 2025 09:41:05 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 21723798
- current block number: 21723798

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21723798 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8) {
    +++ description: None
      receivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract ProxyAdmin (0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9) {
    +++ description: None
      receivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0x367e129ba360baaf75a07844ec75fecfc59fce1d

# Diff at Tue, 29 Apr 2025 08:19:12 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21723798
- current block number: 21723798

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21723798 (main branch discovery), not current.

```diff
    contract TSS Oracle (0x5a54fe5234E811466D5366846283323c954310B2) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8","via":[]}]
    }
```

```diff
    contract LayerZero Relayer (0x902F09715B6303d4173037652FA7377e5b98089E) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9","via":[]}]
    }
```

Generated with discovered.json: 0xa4c78a5e653c544a21127e2f7ed892ab294a2482

# Diff at Thu, 24 Apr 2025 10:31:03 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@564f772ef796772c9952d7432df8286347a08d9e block: 21723798
- current block number: 21723798

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21723798 (main branch discovery), not current.

```diff
    contract UltraLightNodeV2 (0x4D73AdB72bC3DD368966edD0f0b2148401A178E2) {
    +++ description: None
      values.stargateArbConfig:
-        [2,20,"0x902F09715B6303d4173037652FA7377e5b98089E",2,15,"0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc"]
+        {"inboundProofLibraryVersion":2,"inboundBlockConfirmations":20,"relayer":"0x902F09715B6303d4173037652FA7377e5b98089E","outboundProofType":2,"outboundBlockConfirmations":15,"oracle":"0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc"}
      values.stargateScrollConfig:
-        [2,5,"0x902F09715B6303d4173037652FA7377e5b98089E",2,15,"0x5a54fe5234E811466D5366846283323c954310B2"]
+        {"inboundProofLibraryVersion":2,"inboundBlockConfirmations":5,"relayer":"0x902F09715B6303d4173037652FA7377e5b98089E","outboundProofType":2,"outboundBlockConfirmations":15,"oracle":"0x5a54fe5234E811466D5366846283323c954310B2"}
    }
```

Generated with discovered.json: 0xd80caa7bfa359ecbc3ff0a63ad57d08b0b21f916

# Diff at Tue, 04 Mar 2025 10:40:01 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21723798
- current block number: 21723798

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21723798 (main branch discovery), not current.

```diff
    contract Factory (0x06D538690AF257Da524f25D0CD52fD85b1c2173E) {
    +++ description: None
      sinceBlock:
+        14402871
    }
```

```diff
    contract DAI Pool (0x0Faf1d2d3CED330824de3B8200fc8dc6E397850d) {
    +++ description: None
      sinceBlock:
+        15970816
    }
```

```diff
    contract SG-ETH Pool (0x101816545F6bd2b1076434B54383a1E633390A2E) {
    +++ description: None
      sinceBlock:
+        15035701
    }
```

```diff
    contract WOO Pool (0x1CE66c52C36757Daf6551eDc04800A0Ec9983A09) {
    +++ description: None
      sinceBlock:
+        16680977
    }
```

```diff
    contract Bridge (0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97) {
    +++ description: None
      sinceBlock:
+        14402868
    }
```

```diff
    contract TreasuryV2 (0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d) {
    +++ description: None
      sinceBlock:
+        15416287
    }
```

```diff
    contract USDT Pool (0x38EA452219524Bb87e18dE1C24D3bB59510BD783) {
    +++ description: None
      sinceBlock:
+        14403402
    }
```

```diff
    contract USDT Pool2 (0x430Ebff5E3E80A6C58E7e6ADA1d90F5c28AA116d) {
    +++ description: None
      sinceBlock:
+        16415911
    }
```

```diff
    contract UltraLightNodeV2 (0x4D73AdB72bC3DD368966edD0f0b2148401A178E2) {
    +++ description: None
      sinceBlock:
+        15416271
    }
```

```diff
    contract sUSD Pool (0x590d4f8A68583639f215f675F3a259Ed84790580) {
    +++ description: None
      sinceBlock:
+        15970821
    }
```

```diff
    contract TSS Oracle (0x5a54fe5234E811466D5366846283323c954310B2) {
    +++ description: None
      sinceBlock:
+        15416736
    }
```

```diff
    contract NonceContract (0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068) {
    +++ description: None
      sinceBlock:
+        15398311
    }
```

```diff
    contract StarGate Multisig (0x65bb797c2B9830d891D87288F029ed8dACc19705) {
    +++ description: None
      sinceBlock:
+        14402408
    }
```

```diff
    contract Endpoint (0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675) {
    +++ description: None
      sinceBlock:
+        14388880
    }
```

```diff
    contract USDD Pool (0x692953e758c3669290cb1677180c64183cEe374e) {
    +++ description: None
      sinceBlock:
+        15035701
    }
```

```diff
    contract Router (0x8731d54E9D02c286767d56ac03e8037C07e01e98) {
    +++ description: None
      sinceBlock:
+        14402864
    }
```

```diff
    contract StarGateFeeLibrary7 (0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F) {
    +++ description: None
      sinceBlock:
+        17437020
    }
```

```diff
    contract LayerZero Relayer (0x902F09715B6303d4173037652FA7377e5b98089E) {
    +++ description: None
      sinceBlock:
+        15416448
    }
```

```diff
    contract ProxyAdmin (0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8) {
    +++ description: None
      sinceBlock:
+        15410443
    }
```

```diff
    contract MAI Pool (0x9cef9a0b1bE0D289ac9f4a98ff317c33EAA84eb8) {
    +++ description: None
      sinceBlock:
+        15979653
    }
```

```diff
    contract mETH Pool (0xA572d137666DCbAdFA47C3fC41F15e90134C618c) {
    +++ description: None
      sinceBlock:
+        19138880
    }
```

```diff
    contract ProxyAdmin (0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9) {
    +++ description: None
      sinceBlock:
+        14388905
    }
```

```diff
    contract LayerZero Multisig (0xCDa8e3ADD00c95E5035617F970096118Ca2F4C92) {
    +++ description: None
      sinceBlock:
+        14457816
    }
```

```diff
    contract Google Cloud Oracle (0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc) {
    +++ description: None
      sinceBlock:
+        18095084
    }
```

```diff
    contract METIS Pool (0xd8772edBF88bBa2667ed011542343b0eDDaCDa47) {
    +++ description: None
      sinceBlock:
+        16415911
    }
```

```diff
    contract VerifierFeeLib (0xdeA04ef31C4B4FDf31CB58923F37869739280d49) {
    +++ description: None
      sinceBlock:
+        18095085
    }
```

```diff
    contract USDC Pool (0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56) {
    +++ description: None
      sinceBlock:
+        14403393
    }
```

```diff
    contract LUSD Pool (0xE8F55368C82D38bbbbDb5533e7F56AfC2E978CC2) {
    +++ description: None
      sinceBlock:
+        15970821
    }
```

```diff
    contract Frax Pool (0xfA0F307783AC21C39E939ACFF795e27b650F6e68) {
    +++ description: None
      sinceBlock:
+        15970816
    }
```

Generated with discovered.json: 0x55658afed1de7bf30ab944043644d40c6e1bb06f

# Diff at Tue, 28 Jan 2025 15:04:50 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b60bc0e936cb7b213e24f14ed69abaff22493651 block: 21630186
- current block number: 21723798

## Description

LayerZero MS update: members swapped and new member added (now 3/5).

## Watched changes

```diff
    contract LayerZero Multisig (0xCDa8e3ADD00c95E5035617F970096118Ca2F4C92) {
    +++ description: None
      values.$members.4:
+        "0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e"
      values.$members.3:
-        "0x67FC8c432448f9a8d541C17579EF7a142378d5aD"
+        "0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
      values.$members.2:
-        "0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e"
+        "0x771dcAcB96024d1e55Fd21Fe8a8187AA7EC9e77e"
      values.$members.1:
-        "0xBb6633cc267951E938F9B6421E4F54aa5b2c1936"
+        "0x112c737AeEbD2E52DEb9ff5c9c19497F1A1777b0"
      values.$members.0:
-        "0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
+        "0xB981a2664f5f547291Df5F8dCD4505f7015912CF"
      values.$threshold:
-        2
+        3
      values.multisigThreshold:
-        "2 of 4 (50%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0x52af6e7ffc7a343c7b0719d6ed7d1a8a0465ef82

# Diff at Mon, 20 Jan 2025 11:10:11 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21630186
- current block number: 21630186

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21630186 (main branch discovery), not current.

```diff
    contract TSS Oracle (0x5a54fe5234E811466D5366846283323c954310B2) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8"
      issuedPermissions.0.to:
+        "0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8"
    }
```

```diff
    contract LayerZero Relayer (0x902F09715B6303d4173037652FA7377e5b98089E) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9"
      issuedPermissions.0.to:
+        "0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9"
    }
```

```diff
    contract ProxyAdmin (0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x5a54fe5234E811466D5366846283323c954310B2"
      receivedPermissions.0.from:
+        "0x5a54fe5234E811466D5366846283323c954310B2"
    }
```

```diff
    contract ProxyAdmin (0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x902F09715B6303d4173037652FA7377e5b98089E"
      receivedPermissions.0.from:
+        "0x902F09715B6303d4173037652FA7377e5b98089E"
    }
```

Generated with discovered.json: 0x4eddcdb8889013943b42f7be52419ae9beebd801

# Diff at Mon, 25 Nov 2024 10:52:49 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@62a44faa52866a55f9881cb2852ac75b1fcc60b0 block: 21027581
- current block number: 21264296

## Description

MS signer change.

## Watched changes

```diff
    contract StarGate Multisig (0x65bb797c2B9830d891D87288F029ed8dACc19705) {
    +++ description: None
      values.$members.4:
-        "0xF05F4211ad15A8e49b49C0436067CFFfEa783aA4"
+        "0x7C8D1Db01130acEEc5fF892c99a18c4b4BAdC326"
    }
```

Generated with discovered.json: 0x88ca1199a942a49af7c36a7fcf060b09f3724264

# Diff at Wed, 23 Oct 2024 10:07:17 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2734bfe28641dfdb3277a5800faf0a057c08a58f block: 20240852
- current block number: 21027581

## Description

LayerZero Multisig: One signer removed.

## Watched changes

```diff
    contract LayerZero Multisig (0xCDa8e3ADD00c95E5035617F970096118Ca2F4C92) {
    +++ description: None
      values.$members.4:
-        "0x67FC8c432448f9a8d541C17579EF7a142378d5aD"
      values.$members.3:
-        "0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e"
+        "0x67FC8c432448f9a8d541C17579EF7a142378d5aD"
      values.$members.2:
-        "0xBb6633cc267951E938F9B6421E4F54aa5b2c1936"
+        "0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e"
      values.$members.1:
-        "0xe095F2590eF1Ab39601445025847Ed8E4B40D687"
+        "0xBb6633cc267951E938F9B6421E4F54aa5b2c1936"
      values.multisigThreshold:
-        "2 of 5 (40%)"
+        "2 of 4 (50%)"
    }
```

Generated with discovered.json: 0xf6c6dbe2b5fe75d76da5aba1a33a91a524031704

# Diff at Mon, 21 Oct 2024 11:10:40 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20240852
- current block number: 20240852

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20240852 (main branch discovery), not current.

```diff
    contract TSS Oracle (0x5a54fe5234E811466D5366846283323c954310B2) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x3eEA8d627ab6983fFFc7027ee623Fd7699343fc1"]
      values.$pastUpgrades.1.1:
-        ["0x3eEA8d627ab6983fFFc7027ee623Fd7699343fc1"]
+        "0x9b7aa9602e9b7c0835daf01b281300d8ca0a51e42942ab9bda92104e05b118c5"
      values.$pastUpgrades.0.2:
+        ["0xccEf13cFEB6873c167f62A365548A57C9ed29DC5"]
      values.$pastUpgrades.0.1:
-        ["0xccEf13cFEB6873c167f62A365548A57C9ed29DC5"]
+        "0x552bd37cf291bcc16f62985e1c87e65f26e063eefbbbbf0c7874517af2356d59"
    }
```

```diff
    contract LayerZero Relayer (0x902F09715B6303d4173037652FA7377e5b98089E) {
    +++ description: None
      values.$pastUpgrades.5.2:
+        ["0xB830a5AfCBEBb936c30C607a18BbbA9f5B0a592f"]
      values.$pastUpgrades.5.1:
-        ["0xB830a5AfCBEBb936c30C607a18BbbA9f5B0a592f"]
+        "0x73b24db83de84a82dae12cc42405822b258a762a7c18206498f869be5d676866"
      values.$pastUpgrades.4.2:
+        ["0x8775e9D584008f84daFe7abe75a62f6C91491027"]
      values.$pastUpgrades.4.1:
-        ["0x8775e9D584008f84daFe7abe75a62f6C91491027"]
+        "0x432c0e623817af575b5382c38b9bd117f34da874f0f4c9a3f170e74d6a71cd8f"
      values.$pastUpgrades.3.2:
+        ["0xaF34771b16960ea77484A866a34CCDAFDc913D9C"]
      values.$pastUpgrades.3.1:
-        ["0xaF34771b16960ea77484A866a34CCDAFDc913D9C"]
+        "0x26f56a3da2382a89bead8d00ea9e93ed15f4fd83627a31c5721dcebe690a1f73"
      values.$pastUpgrades.2.2:
+        ["0x9512a85438606dEdE54297634dEd7C7C0c231874"]
      values.$pastUpgrades.2.1:
-        ["0x9512a85438606dEdE54297634dEd7C7C0c231874"]
+        "0x1605419ac94c967804d0d4c2b809620b593fea2c47f3fc2f3f2a8cf677da7551"
      values.$pastUpgrades.1.2:
+        ["0xDD55F55CB9a39EF1eed4Ee1a84EE1b7411bE306a"]
      values.$pastUpgrades.1.1:
-        ["0xDD55F55CB9a39EF1eed4Ee1a84EE1b7411bE306a"]
+        "0x368b49a019b69220edb9dfcedf34c3b9354a56bed285e21b897e8523237270c9"
      values.$pastUpgrades.0.2:
+        ["0x4E341b9Cf90514A5b7dfec2c9A1f20AA4514C260"]
      values.$pastUpgrades.0.1:
-        ["0x4E341b9Cf90514A5b7dfec2c9A1f20AA4514C260"]
+        "0x665e97daa183fb3d57ee6aac0438d555feeeb570b782e03e7b972919aa57212f"
    }
```

Generated with discovered.json: 0x1178ba55a07e7d0f85df04ddda7abc21b76ae35e

# Diff at Mon, 14 Oct 2024 10:56:13 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20240852
- current block number: 20240852

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20240852 (main branch discovery), not current.

```diff
    contract Factory (0x06D538690AF257Da524f25D0CD52fD85b1c2173E) {
    +++ description: None
      sourceHashes:
+        ["0xbc704e600b52db9b8f9530b3e75e45a8f0561c0d52beab8121e42c3fa18aefaf"]
    }
```

```diff
    contract DAI Pool (0x0Faf1d2d3CED330824de3B8200fc8dc6E397850d) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract SG-ETH Pool (0x101816545F6bd2b1076434B54383a1E633390A2E) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract WOO Pool (0x1CE66c52C36757Daf6551eDc04800A0Ec9983A09) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract Bridge (0x296F55F8Fb28E498B858d0BcDA06D955B2Cb3f97) {
    +++ description: None
      sourceHashes:
+        ["0xcfc56af1501e5fdb6791848b058bbdd819db31eb1e168d31c30743c57eb88a41"]
    }
```

```diff
    contract TreasuryV2 (0x3773E1E9Deb273fCdf9f80bc88bB387B1e6Ce34d) {
    +++ description: None
      sourceHashes:
+        ["0x8b908351f18fdaeaf600ae46ef1450c535f741fc95bb25acade77f8b59fdc168"]
    }
```

```diff
    contract USDT Pool (0x38EA452219524Bb87e18dE1C24D3bB59510BD783) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract USDT Pool2 (0x430Ebff5E3E80A6C58E7e6ADA1d90F5c28AA116d) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract UltraLightNodeV2 (0x4D73AdB72bC3DD368966edD0f0b2148401A178E2) {
    +++ description: None
      sourceHashes:
+        ["0x38c85ab54f670eaa1fc2b351aee39913bc12e2b26c460ee31cf89d3f1f7d59b9"]
    }
```

```diff
    contract sUSD Pool (0x590d4f8A68583639f215f675F3a259Ed84790580) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract NonceContract (0x5B905fE05F81F3a8ad8B28C6E17779CFAbf76068) {
    +++ description: None
      sourceHashes:
+        ["0x895867397d61409de8476975bae4d871fec1c289e52fe97b31872726808dae38"]
    }
```

```diff
    contract StarGate Multisig (0x65bb797c2B9830d891D87288F029ed8dACc19705) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract Endpoint (0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675) {
    +++ description: None
      sourceHashes:
+        ["0x945c3299d0cf62b9ea7a77d6328295d54327299d6a153e1e7b48d85fa9b77215"]
    }
```

```diff
    contract USDD Pool (0x692953e758c3669290cb1677180c64183cEe374e) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract Router (0x8731d54E9D02c286767d56ac03e8037C07e01e98) {
    +++ description: None
      sourceHashes:
+        ["0xaca03a3990b02abbdfb3479c15740adb67918d89a2b2ba4a789156a84a23895f"]
    }
```

```diff
    contract StarGateFeeLibrary7 (0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F) {
    +++ description: None
      sourceHashes:
+        ["0xa8c87025dca83b0d7859efc30fa933d23dc2c4a29483706d9123f2c0248ff35e"]
    }
```

```diff
    contract ProxyAdmin (0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8) {
    +++ description: None
      sourceHashes:
+        ["0xeb95d39e1b35f76b6331da863f87bf2e148dd21abf5666590443b65f6a125630"]
    }
```

```diff
    contract MAI Pool (0x9cef9a0b1bE0D289ac9f4a98ff317c33EAA84eb8) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract mETH Pool (0xA572d137666DCbAdFA47C3fC41F15e90134C618c) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract ProxyAdmin (0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9) {
    +++ description: None
      sourceHashes:
+        ["0xeb95d39e1b35f76b6331da863f87bf2e148dd21abf5666590443b65f6a125630"]
    }
```

```diff
    contract LayerZero Multisig (0xCDa8e3ADD00c95E5035617F970096118Ca2F4C92) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract Google Cloud Oracle (0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc) {
    +++ description: None
      sourceHashes:
+        ["0x1be31a02ca7158d467a49eeb964f0f8aa1d1e74019df854c1881d89d51260701"]
    }
```

```diff
    contract METIS Pool (0xd8772edBF88bBa2667ed011542343b0eDDaCDa47) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract VerifierFeeLib (0xdeA04ef31C4B4FDf31CB58923F37869739280d49) {
    +++ description: None
      sourceHashes:
+        ["0x37e1cee9d0a4ad6ebb439d27dbbf23925fcd9f9c0d5b43a33a6335e62b54d18c"]
    }
```

```diff
    contract USDC Pool (0xdf0770dF86a8034b3EFEf0A1Bb3c889B8332FF56) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract LUSD Pool (0xE8F55368C82D38bbbbDb5533e7F56AfC2E978CC2) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

```diff
    contract Frax Pool (0xfA0F307783AC21C39E939ACFF795e27b650F6e68) {
    +++ description: None
      sourceHashes:
+        ["0x599edeae7294922e7192ddef4fc4c244c46f9ae0b9b4e8e8207ab02bd956ba93"]
    }
```

Generated with discovered.json: 0x4e354eec060dee36a608f249b5e8a44f10ea30d8

# Diff at Tue, 01 Oct 2024 10:55:35 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20240852
- current block number: 20240852

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20240852 (main branch discovery), not current.

```diff
    contract TSS Oracle (0x5a54fe5234E811466D5366846283323c954310B2) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-02-08T19:58:23.000Z",["0xccEf13cFEB6873c167f62A365548A57C9ed29DC5"]],["2023-04-27T02:38:47.000Z",["0x3eEA8d627ab6983fFFc7027ee623Fd7699343fc1"]]]
    }
```

```diff
    contract LayerZero Relayer (0x902F09715B6303d4173037652FA7377e5b98089E) {
    +++ description: None
      values.$pastUpgrades:
+        [["2022-11-21T22:41:47.000Z",["0x4E341b9Cf90514A5b7dfec2c9A1f20AA4514C260"]],["2023-02-03T23:06:47.000Z",["0xDD55F55CB9a39EF1eed4Ee1a84EE1b7411bE306a"]],["2023-04-23T04:37:11.000Z",["0x9512a85438606dEdE54297634dEd7C7C0c231874"]],["2023-06-26T23:20:23.000Z",["0xaF34771b16960ea77484A866a34CCDAFDc913D9C"]],["2023-09-20T19:37:35.000Z",["0x8775e9D584008f84daFe7abe75a62f6C91491027"]],["2023-09-22T14:15:59.000Z",["0xB830a5AfCBEBb936c30C607a18BbbA9f5B0a592f"]]]
    }
```

Generated with discovered.json: 0x7fa5352e64f49c1e8051f0480ca4244275a894b4

# Diff at Fri, 30 Aug 2024 08:01:09 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20240852
- current block number: 20240852

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20240852 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract ProxyAdmin (0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0xe0c7aadb8e3c3ffcfd3520dd3974cfc3fb11a070

# Diff at Fri, 23 Aug 2024 09:55:43 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20240852
- current block number: 20240852

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20240852 (main branch discovery), not current.

```diff
    contract TSS Oracle (0x5a54fe5234E811466D5366846283323c954310B2) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract LayerZero Relayer (0x902F09715B6303d4173037652FA7377e5b98089E) {
    +++ description: None
      values.$upgradeCount:
+        6
    }
```

Generated with discovered.json: 0x1bbf8fb145a459105e0f11d0b01e4f995f51a663

# Diff at Wed, 21 Aug 2024 10:06:03 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20240852
- current block number: 20240852

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20240852 (main branch discovery), not current.

```diff
    contract TSS Oracle (0x5a54fe5234E811466D5366846283323c954310B2) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8","via":[]}]
    }
```

```diff
    contract LayerZero Relayer (0x902F09715B6303d4173037652FA7377e5b98089E) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x5a54fe5234E811466D5366846283323c954310B2"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x5a54fe5234E811466D5366846283323c954310B2","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x902F09715B6303d4173037652FA7377e5b98089E"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x902F09715B6303d4173037652FA7377e5b98089E","via":[]}]
    }
```

Generated with discovered.json: 0xb78dfc69c6dea378b4a4ba9baaed0ac40255cb55

# Diff at Fri, 09 Aug 2024 10:12:27 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20240852
- current block number: 20240852

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20240852 (main branch discovery), not current.

```diff
    contract StarGate Multisig (0x65bb797c2B9830d891D87288F029ed8dACc19705) {
    +++ description: None
      values.$multisigThreshold:
-        "3 of 6 (50%)"
      values.getOwners:
-        ["0x2E1078e128e8AA6A70eC8d1B17A79Fc4B457d437","0x565cFd7224bbc2a81a6e2a1464892ecB27efB070","0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d","0x79e2b9C1F6C9ed1375C93AaF139e6C4537f48523","0xF05F4211ad15A8e49b49C0436067CFFfEa783aA4","0xf02CC4dc84aC59Bd6089BAddcEB9d4Ef3AEFb0f0"]
      values.getThreshold:
-        3
      values.$members:
+        ["0x2E1078e128e8AA6A70eC8d1B17A79Fc4B457d437","0x565cFd7224bbc2a81a6e2a1464892ecB27efB070","0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d","0x79e2b9C1F6C9ed1375C93AaF139e6C4537f48523","0xF05F4211ad15A8e49b49C0436067CFFfEa783aA4","0xf02CC4dc84aC59Bd6089BAddcEB9d4Ef3AEFb0f0"]
      values.$threshold:
+        3
      values.multisigThreshold:
+        "3 of 6 (50%)"
    }
```

```diff
    contract ProxyAdmin (0x967bAf657ec4d4b1cb00b06f7Cc6E8BA604e3AC8) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x5a54fe5234E811466D5366846283323c954310B2"]
      assignedPermissions.upgrade:
+        ["0x5a54fe5234E811466D5366846283323c954310B2"]
    }
```

```diff
    contract ProxyAdmin (0xA658742d33ebd2ce2F0bdFf73515Aa797Fd161D9) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x902F09715B6303d4173037652FA7377e5b98089E"]
      assignedPermissions.upgrade:
+        ["0x902F09715B6303d4173037652FA7377e5b98089E"]
    }
```

```diff
    contract LayerZero Multisig (0xCDa8e3ADD00c95E5035617F970096118Ca2F4C92) {
    +++ description: None
      values.$multisigThreshold:
-        "2 of 5 (40%)"
      values.getOwners:
-        ["0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327","0xe095F2590eF1Ab39601445025847Ed8E4B40D687","0xBb6633cc267951E938F9B6421E4F54aa5b2c1936","0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e","0x67FC8c432448f9a8d541C17579EF7a142378d5aD"]
      values.getThreshold:
-        2
      values.$members:
+        ["0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327","0xe095F2590eF1Ab39601445025847Ed8E4B40D687","0xBb6633cc267951E938F9B6421E4F54aa5b2c1936","0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e","0x67FC8c432448f9a8d541C17579EF7a142378d5aD"]
      values.$threshold:
+        2
      values.multisigThreshold:
+        "2 of 5 (40%)"
    }
```

Generated with discovered.json: 0xbc0988c485f24863dfe55a91479a9a50d14dd02b

# Diff at Fri, 05 Jul 2024 14:19:05 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@111fee0655d72e75c60324b920975e421fd852f7 block: 19532207
- current block number: 20240852

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19532207 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract  (0x9bfAc7947FC1b64aA9F12b24EcD519DaEcEf3Ba5)
    +++ description: None
```

```diff
-   Status: DELETED
    contract  (0xC03f31fD86a9077785b7bCf6598Ce3598Fa91113)
    +++ description: None
```

Generated with discovered.json: 0xe68bb3eb077b5467cdab7bf3fbb62717a6d63a4a

# Diff at Thu, 28 Mar 2024 11:08:18 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@21187e63b9b90823a55c461c331868a470ce17eb block: 19433750
- current block number: 19532207

## Description

Update discovery to include the multisig threshold.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19433750 (main branch discovery), not current.

```diff
    contract StarGate Multisig (0x65bb797c2B9830d891D87288F029ed8dACc19705) {
    +++ description: None
      upgradeability.threshold:
+        "3 of 6 (50%)"
    }
```

```diff
    contract LayerZero Multisig (0xCDa8e3ADD00c95E5035617F970096118Ca2F4C92) {
    +++ description: None
      upgradeability.threshold:
+        "2 of 5 (40%)"
    }
```

Generated with discovered.json: 0x58e5e65bfca08d68390f2842b5da775add19380b

# Diff at Thu, 14 Mar 2024 14:12:08 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3ffa91064379f34a2916a1ad4e93791b752e7e9e block: 19225512
- current block number: 19433750

## Description

New PriceFeed Oracle implementation has been deployed. Chain paths and liquidity data has been updated.

## Watched changes

```diff
    contract  (0xC03f31fD86a9077785b7bCf6598Ce3598Fa91113) {
    +++ description: None
      upgradeability.implementation:
-        "0xF641db6860FD5f6643D05bD75405a2586a63a141"
+        "0x13dff8847EA170eBb8439ce732c0A14Bb49fDd92"
      implementations.0:
-        "0xF641db6860FD5f6643D05bD75405a2586a63a141"
+        "0x13dff8847EA170eBb8439ce732c0A14Bb49fDd92"
    }
```

## Source code changes

```diff
.../-0xC03f31fD86a9077785b7bCf6598Ce3598Fa91113/implementation/meta.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Generated with discovered.json: 0x6aa238b93e1fb75daa84f0b1ea40a61326c2f152

# Diff at Wed, 14 Feb 2024 10:08:14 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@6045526c8b7e15993de0acdd037b3ffbaa1bedda block: 18820326
- current block number: 19225512

## Description

A new pool for mETH is added. The Default basis point multiplier of the Google Oracle is updated (related to fees). The latest version of the LayerZero Endpoint contract is updated:

- Version 4: 0xd231084bfb234c107d3ee2b22f97f3346fdaf705 (SendUln301)
- Version 5: 0x245b6e8ffe9ea5fc301e32d16f66bd4c2123eefc (ReceiveUln301)

## Watched changes

```diff
    contract Factory (0x06D538690AF257Da524f25D0CD52fD85b1c2173E) {
      values.allPools[12]:
+        "0xA572d137666DCbAdFA47C3fC41F15e90134C618c"
      values.allPoolsLength:
-        12
+        13
    }
```

```diff
    contract Endpoint (0x66A71Dcef29A0fFBDBE3c6a460a3B5BC225Cd675) {
      values.latestVersion:
-        3
+        5
    }
```

```diff
    contract Google Cloud Oracle (0xD56e4eAb23cb81f43168F9F45211Eb027b9aC7cc) {
      values.defaultMultiplierBps:
-        12000
+        12100
    }
```

```diff
+   Status: CREATED
    contract mETH Pool (0xA572d137666DCbAdFA47C3fC41F15e90134C618c) {
    }
```

## Source code changes

```diff
.../@openzeppelin/contracts/access/Ownable.sol     |  68 +++
 .../@openzeppelin/contracts/math/SafeMath.sol      | 214 +++++++
 .../@openzeppelin/contracts/utils/Context.sol      |  24 +
 .../contracts/utils/ReentrancyGuard.sol            |  62 ++
 .../.code/mETH Pool/contracts/LPTokenERC20.sol     | 134 +++++
 .../ethereum/.code/mETH Pool/contracts/Pool.sol    | 644 +++++++++++++++++++++
 .../contracts/interfaces/IStargateFeeLibrary.sol   |  17 +
 .../stargate/ethereum/.code/mETH Pool/meta.txt     |   2 +
 8 files changed, 1165 insertions(+)
```

Generated with discovered.json: 0x98cb3e3594feadbd9145ee754066d371eda0c119

# Diff at Tue, 19 Dec 2023 13:36:06 GMT:

- chain: ethereum
- author: Michał Sobieraj-Jakubiec (<michalsidzej@gmail.com>)
- comparing to: main@1e70db199340dc9df7ac0996900e54067b9d4f12

## Description

Added new config values.

## Watched changes

```diff
    contract UltraLightNodeV2 (0x4D73AdB72bC3DD368966edD0f0b2148401A178E2) {
      values.stargateOracles[1]:
+        "0x000000000000000000000000d56e4eab23cb81f43168f9f45211eb027b9ac7cc"
      values.stargateOracles[0]:
+        "0x0000000000000000000000005a54fe5234e811466d5366846283323c954310b2"
      values.stargateRelayers[0]:
+        "0x000000000000000000000000902f09715b6303d4173037652fa7377e5b98089e"
    }
```

# Diff at Thu, 23 Nov 2023 13:31:10 GMT:

- chain: ethereum
- author: Amin Latifi (<a.latifi.al@gmail.com>)
- comparing to: main@2ff45714640abe4c50d283967078888d4af81d78

## Description

StarGateFeeLibrary7 owner was replaced: 0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d -> 0x65bb797c2B9830d891D87288F029ed8dACc19705

## Watched changes

```diff
    contract StarGateFeeLibrary7 (0x8C3085D9a554884124C998CDB7f6d7219E9C1e6F) {
      values.owner:
-        "0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d"
+        "0x65bb797c2B9830d891D87288F029ed8dACc19705"
    }
```

# Diff at Fri, 17 Nov 2023 12:24:03 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@8df7aef75226275b8e56ba8d4d76ce64057b0360

## Description

One EOA owner was replaced in StarGate Multisig:

- removed: 0x285b7EEa81a5B66B62e7276a24c1e0F83F7409c1
- added: 0x2E1078e128e8AA6A70eC8d1B17A79Fc4B457d437

The same change was performed on a multisig in the Aptos project.

## Watched changes

```diff
    contract StarGate Multisig (0x65bb797c2B9830d891D87288F029ed8dACc19705) {
      values.getOwners.2:
-        "0x285b7EEa81a5B66B62e7276a24c1e0F83F7409c1"
+        "0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d"
      values.getOwners.1:
-        "0x1D7C6783328C145393e84fb47a7f7C548f5Ee28d"
+        "0x565cFd7224bbc2a81a6e2a1464892ecB27efB070"
      values.getOwners.0:
-        "0x565cFd7224bbc2a81a6e2a1464892ecB27efB070"
+        "0x2E1078e128e8AA6A70eC8d1B17A79Fc4B457d437"
    }
```
