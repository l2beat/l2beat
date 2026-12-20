Generated with discovered.json: 0x59f3001b1a5a9ba418b0ead0523916216d425804

# Diff at Mon, 14 Dec 2026 17:53:03 GMT:

- id: 4cde873c
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1794828337
- current timestamp: 1794828337

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794828337 (main branch discovery), not current.

```diff
    contract TokenBridge (eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PlonkVerifierFull (eth:0x0B3943f4B1397C7a9f268D8b84f127A78C66414C) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract PlonkVerifierFull (eth:0x1d930e3Fac9fbc7026eC17962d2F57d558d37532) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract CallForwardingProxy (eth:0x3697bD0bC6C050135b8321F989a5316eACbF367D) [linea/CallForwardingProxy] {
    +++ description: A public proxy contract forwarding calls to a predefined target contract (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address.
      values.$bytecodeAddresses:
+        ["eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"]
    }
```

```diff
    contract BridgedToken (eth:0x36f274C1C197F277EA3C57859729398FCc8a3763) [linea/BridgedToken] {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0x41fAD3Df1B07B647D120D055259E474fE8046eb5) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract LidoStVaultYieldProvider (eth:0x486D8cADc10489B30b64c890aEc747F1220eEEC3) [linea/LidoStakingVaultYieldProvider] {
    +++ description: Yield provider adaptor, delegatecalled by the YieldManager, that deploys rollup ETH into a Lido V3 staking vault (stVault) and its beacon chain validators. Withdrawals back to the reserve are requested via EIP-7002 partial validator withdrawals, so refilling the reserve is subject to beacon chain latency; while the reserve is in deficit anyone can trigger them with a validator proof.
      values.$bytecodeAddresses:
+        ["eth:0x02Ca7772FF14a9F6c1a08aF385aA96bb1b34175A","eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","eth:0x2309C45d44105928b483f608dD6140Fb65f3EBde","eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F","eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94"]
    }
```

```diff
    contract L1USDCBridge (eth:0x504A330327A089d8364C4ab3811Ee26976d388ce) [linea/L1USDCBridge] {
    +++ description: L1 side of the old and now unused USDC bridge.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x0aC32323bFf4532Dd52f3d984Afe497bf03A3867","eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959"]
    }
```

```diff
    contract AddressFilter (eth:0x526AE78F0103Ae73F05449ae30eb626C1003784E) [linea/AddressFilter] {
    +++ description: Blocklist consulted by the LineaRollup forced-transaction path: an address on this list cannot force-include transactions from L1, so the contract gates the escape hatch.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Delay (eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436) [gnosisSafeModules/ZodiacDelay] {
    +++ description: A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 3mo, if registered as a module there.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Linea Security Council (eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract UpgradeableBeacon (eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Linea Multisig 2 (eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Safe (eth:0xD6481cC92eD746EbC679788654723Ce49D45EbeA) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Timelock (eth:0xd6B95c960779c72B8C6752119849318E5d550574) [global/Timelock] {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"]
    }
```

```diff
    contract ProxyAdmin (eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract TokenBridge (linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) [linea/L2MessageService_v1_0] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L2USDCBridge (linea:0xA2Ee6Fce4ACB62D95448729cDb781e3BEb62504A) [linea/OldL2USDCBridge] {
    +++ description: L2 side of the old and now unused USDC bridge.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract Linea Multisig 4 (linea:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "linea:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Linea Multisig 3 (linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "linea:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0xeab8ba038b2e861307f72f4637b5fbe9c0af4f7a

# Diff at Mon, 07 Dec 2026 10:11:10 GMT:

- id: 97db3a4a
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1794828337
- current timestamp: 1794828337

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794828337 (main branch discovery), not current.

```diff
    contract PlonkVerifierFull (eth:0x0B3943f4B1397C7a9f268D8b84f127A78C66414C) [N/A] {
    +++ description: None
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract PlonkVerifierFull (eth:0x1d930e3Fac9fbc7026eC17962d2F57d558d37532) [N/A] {
    +++ description: None
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract BridgedToken (eth:0x36f274C1C197F277EA3C57859729398FCc8a3763) [linea/BridgedToken] {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Linea Security Council (eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Linea Multisig 2 (eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
      values.$precompiles:
+        ["kzgPointEvaluation"]
    }
```

```diff
    contract Safe (eth:0xD6481cC92eD746EbC679788654723Ce49D45EbeA) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0xd770556fb7e829f11ac02f9b5230ffe8de58294b

# Diff at Wed, 02 Dec 2026 09:16:49 GMT:

- id: 930dfedf
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@6bac0aec45e5c9becf8d39b72957a714c419afac block: 1794828337
- current timestamp: 1794828337

## Description

Zodiac modules deployed as EIP-1167 clones now report their implementation, so its code is discovered too.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794828337 (main branch discovery), not current.

```diff
    contract Delay (eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436) [gnosisSafeModules/ZodiacDelay] {
    +++ description: A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 3mo, if registered as a module there.
      sourceHashes.0:
+        "0x82210f5bd49b39905e4835b6f5c65d3c4d3bcee3e32908336aaa936dd0cf4190"
      values.$implementation:
+        "eth:0xd54895B1121A2eE3f37b502F507631FA1331BED6"
      implementationNames.eth:0xd54895B1121A2eE3f37b502F507631FA1331BED6:
+        "Delay"
    }
```

Generated with discovered.json: 0xfb5e3ca5cbd1d222a9afb9dfe6705e99bf79837b

# Diff at Mon, 16 Nov 2026 12:26:57 GMT:

- id: ea41df25
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@470153e37b9b4db6f9c1f929151e642b8c8f0012 block: 1792751428
- current timestamp: 1794828337

## Description

Updated type 0 Linea verifier to v7.8.0, not yet regenerated.

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierFull (eth:0xAFF26999780901ee8B48f0a1271a177ff46fD53F) [N/A]
    +++ description: None
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.0:
-        "eth:0xAFF26999780901ee8B48f0a1271a177ff46fD53F"
+        "eth:0x0B3943f4B1397C7a9f268D8b84f127A78C66414C"
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierFull (eth:0x0B3943f4B1397C7a9f268D8b84f127A78C66414C) [N/A]
    +++ description: None
```

## Source code changes

```diff
...rFull-eth:0x0B3943f4B1397C7a9f268D8b84f127A78C66414C.sol} | 12 ++++++------
 1 file changed, 6 insertions(+), 6 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792751428 (main branch discovery), not current.

```diff
    contract PlonkVerifierFull (eth:0xAFF26999780901ee8B48f0a1271a177ff46fD53F) [N/A] {
    +++ description: None
      critical:
-        true
    }
```

Generated with discovered.json: 0x03028ae157c0f853c392ec7d274e2874be849669

# Diff at Fri, 23 Oct 2026 10:31:32 GMT:

- id: 39ccf741
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@e5da6875dac4af99f827db5faa99b87f99ca760f block: 1791897274
- current timestamp: 1792751428

## Description

Rotated two members on two msigs.

## Watched changes

```diff
    contract Linea Multisig 2 (eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "eth:0x3acC729EdE75355EDab57aB82bEb32011cB1B079"
+        "eth:0x741aAf7dB0f4960Be696CF1727b970F2FA39028c"
      values.$members.3:
-        "eth:0xA9714aE1A9FBd20E1bc0BD03A1B7755aBF73A451"
+        "eth:0xb275d362C8c1A226eb538FC2349ed9FA00C83AF8"
    }
```

```diff
    contract Linea Multisig 4 (linea:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "linea:0x3acC729EdE75355EDab57aB82bEb32011cB1B079"
+        "linea:0x741aAf7dB0f4960Be696CF1727b970F2FA39028c"
      values.$members.3:
-        "linea:0xA9714aE1A9FBd20E1bc0BD03A1B7755aBF73A451"
+        "linea:0xb275d362C8c1A226eb538FC2349ed9FA00C83AF8"
    }
```

Generated with discovered.json: 0x9c20ccd98a04432cfa2c29d0664d6b9aa1306648

# Diff at Tue, 20 Oct 2026 10:25:38 GMT:

- id: f34726ce
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ba3576884d933c7211cbdf7f349e25838d56bb7 block: 1791897274
- current timestamp: 1791897274

## Description

Format cross-chain counterpart addresses with the chain they live on

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791897274 (main branch discovery), not current.

```diff
    contract TokenBridge (linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
+++ description: The trusted TokenBridge counterpart on the other layer whose crosschain messages authorize releasing or minting tokens here.
      values.remoteSender:
-        "linea:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      usedTypes.0.arg.prefix:
-        "linea"
+        "eth"
    }
```

Generated with discovered.json: 0x8a602cb0e24e1efbae2697f13f3319e6a0408601

# Diff at Fri, 16 Oct 2026 05:36:51 GMT:

- id: 7c2fce36
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1791897274
- current timestamp: 1791897274

## Description

Ossification review: perimeter and severity changes in config, template severities (role holders MEDIUM).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791897274 (main branch discovery), not current.

```diff
    contract TokenBridge (eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
      fieldMeta.defaultAdminAC:
+        {"severity":"MEDIUM"}
      fieldMeta.customContractSetters:
+        {"severity":"MEDIUM"}
      fieldMeta.reserveTokenSetters:
+        {"severity":"MEDIUM"}
      fieldMeta.reserveTokenRemovers:
+        {"severity":"MEDIUM"}
      fieldMeta.messageServiceSetters:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0x41fAD3Df1B07B647D120D055259E474fE8046eb5) [global/ProxyAdmin] {
    +++ description: None
      critical:
+        {"untilTimestamp":1742317187}
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1USDCBridge (eth:0x504A330327A089d8364C4ab3811Ee26976d388ce) [linea/L1USDCBridge] {
    +++ description: L1 side of the old and now unused USDC bridge.
      critical:
+        {"untilTimestamp":1742317187}
    }
```

```diff
    contract AddressFilter (eth:0x526AE78F0103Ae73F05449ae30eb626C1003784E) [linea/AddressFilter] {
    +++ description: Blocklist consulted by the LineaRollup forced-transaction path: an address on this list cannot force-include transactions from L1, so the contract gates the escape hatch.
      fieldMeta.defaultAdminAC:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract UpgradeableBeacon (eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
+++ severity: MEDIUM
      values.verifierSetters:
+        ["eth:0xd6B95c960779c72B8C6752119849318E5d550574"]
      fieldMeta.limitInWei.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
      fieldMeta.defaultAdminAC:
+        {"severity":"MEDIUM"}
      fieldMeta.verifierSetters:
+        {"severity":"MEDIUM"}
      fieldMeta.ethStakerAC:
+        {"severity":"MEDIUM"}
      fieldMeta.yieldManagerSetterAC:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract Timelock (eth:0xd6B95c960779c72B8C6752119849318E5d550574) [global/Timelock] {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      fieldMeta.accessControl:
+        {"severity":"MEDIUM"}
      fieldMeta.timelockAdminAC:
+        {"severity":"MEDIUM"}
      fieldMeta.proposerAC:
+        {"severity":"MEDIUM"}
      fieldMeta.cancellerAC:
+        {"severity":"MEDIUM"}
      fieldMeta.executorAC:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
      fieldMeta.yieldStakingManagerAC.severity:
+        "MEDIUM"
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (linea:0x1E1f6F22f97b4a7522D8B62e983953639239774E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract TokenBridge (linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
      fieldMeta.defaultAdminAC:
+        {"severity":"MEDIUM"}
      fieldMeta.customContractSetters:
+        {"severity":"MEDIUM"}
      fieldMeta.reserveTokenSetters:
+        {"severity":"MEDIUM"}
      fieldMeta.reserveTokenRemovers:
+        {"severity":"MEDIUM"}
      fieldMeta.messageServiceSetters:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) [linea/L2MessageService_v1_0] {
    +++ description: None
      fieldMeta.limitInWei.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L2USDCBridge (linea:0xA2Ee6Fce4ACB62D95448729cDb781e3BEb62504A) [linea/OldL2USDCBridge] {
    +++ description: L2 side of the old and now unused USDC bridge.
      critical:
+        {"untilTimestamp":1742317187}
    }
```

```diff
    contract L2Timelock (linea:0xc808BfCBeD34D90fa9579CAa664e67B9A03C56ca) [global/Timelock] {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      fieldMeta.accessControl:
+        {"severity":"MEDIUM"}
      fieldMeta.timelockAdminAC:
+        {"severity":"MEDIUM"}
      fieldMeta.proposerAC:
+        {"severity":"MEDIUM"}
      fieldMeta.cancellerAC:
+        {"severity":"MEDIUM"}
      fieldMeta.executorAC:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (linea:0xcB04d0AD0D3ceA5aEc1B480957Ddb20CA47EA30c) [global/ProxyAdmin] {
    +++ description: None
      critical:
+        {"untilTimestamp":1742317187}
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract UpgradeableBeacon (linea:0xE798695d2e78f7caeb5BbF3385433959324c02c0) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0xe20c6953addc969cb2919b2b99d389dc66983055

# Diff at Tue, 13 Oct 2026 13:15:49 GMT:

- id: 26ef3899
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@f86fa8ee6214e9cba302685affb910adddc04f2d block: 1791455017
- current timestamp: 1791897274

## Description

ETH withdrawal reserve was topped-up, so withdrawal reserve is above minimum again.

## Watched changes

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
+++ description: True when the LineaRollup ETH balance (the withdrawal reserve backing L2 exits) is below the effective minimum reserve. While true, no more ETH can be moved to the YieldManager or staked, and anyone can permissionlessly trigger unstaking from yield providers (with beacon chain proofs) and replenish the reserve up to the target. Refilling a deficit depends on beacon chain withdrawal latency.
+++ severity: MEDIUM
      values.isWithdrawalReserveBelowMinimum:
-        true
+        false
    }
```

Generated with discovered.json: 0xdf75e523538932e3ffd982720e6f36c49afb21f3

# Diff at Thu, 08 Oct 2026 12:03:29 GMT:

- id: 4cedd31d
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@ea0f844d485c4192528096e99c5cace57e234c4c block: 1789919089
- current timestamp: 1791455017

## Description

Upgraded Linea type 1 verifier, it is not yet reproduced from the sources.

Also, because of ETH withdrawals from Linea, withdraw reserves are below the limits. Staking stops and anyone can unstake some Lido-staked positions.

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierFull (eth:0x09ac9f7E5Fb37e241e0B1e52aaF01eFE0a488a77) [N/A]
    +++ description: None
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.1:
-        "eth:0x09ac9f7E5Fb37e241e0B1e52aaF01eFE0a488a77"
+        "eth:0x1d930e3Fac9fbc7026eC17962d2F57d558d37532"
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
+++ description: True when the LineaRollup ETH balance (the withdrawal reserve backing L2 exits) is below the effective minimum reserve. While true, no more ETH can be moved to the YieldManager or staked, and anyone can permissionlessly trigger unstaking from yield providers (with beacon chain proofs) and replenish the reserve up to the target. Refilling a deficit depends on beacon chain withdrawal latency.
+++ severity: MEDIUM
      values.isWithdrawalReserveBelowMinimum:
-        false
+        true
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierFull (eth:0x1d930e3Fac9fbc7026eC17962d2F57d558d37532) [N/A]
    +++ description: None
```

## Source code changes

```diff
...rifierFull-eth:0x1d930e3Fac9fbc7026eC17962d2F57d558d37532.sol} | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789919089 (main branch discovery), not current.

```diff
    contract PlonkVerifierFull (eth:0x09ac9f7E5Fb37e241e0B1e52aaF01eFE0a488a77) [N/A] {
    +++ description: None
      critical:
-        true
    }
```

Generated with discovered.json: 0xf0baf8ad4317589f252201c23ca7883a465ad374

# Diff at Sun, 04 Oct 2026 05:55:33 GMT:

- id: 7de71404
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1789919089
- current timestamp: 1789919089

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789919089 (main branch discovery), not current.

```diff
    contract TokenBridge (eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      fieldMeta.pauseTypeToRole.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.unpauseTypeToRole.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract AddressFilter (eth:0x526AE78F0103Ae73F05449ae30eb626C1003784E) [linea/AddressFilter] {
    +++ description: Blocklist consulted by the LineaRollup forced-transaction path: an address on this list cannot force-include transactions from L1, so the contract gates the escape hatch.
      fieldMeta.filteredAddresses.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Delay (eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436) [gnosisSafeModules/ZodiacDelay] {
    +++ description: A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 3mo, if registered as a module there.
      critical:
-        true
    }
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
      fieldMeta.pauseTypeToRole.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.unpauseTypeToRole.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
      fieldMeta.pauseTypeToRole.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.unpauseTypeToRole.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract TokenBridge (linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      fieldMeta.pauseTypeToRole.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.unpauseTypeToRole.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) [linea/L2MessageService_v1_0] {
    +++ description: None
      fieldMeta.pauseTypeToRole.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.unpauseTypeToRole.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.limitInWei.description:
-        "The cap on the total amount of ether that can leave the contract via L1 -> L2 message claims per period given by periodInSeconds."
+        "The cap on the total amount of ether (value plus postman fee) that can be sent from L2 to L1 via sendMessage per period given by periodInSeconds."
    }
```

Generated with discovered.json: 0x4ad2cd3b3504a2297c4e0e2a628c0e487dad488e

# Diff at Wed, 23 Sep 2026 05:55:55 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1789919089
- current timestamp: 1789919089

## Description

Review ossification configuration at the main-branch discovery block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789919089 (main branch discovery), not current.

```diff
    contract TokenBridge (eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      fieldMeta.PAUSE_DURATION:
-        {"severity":"HIGH"}
      fieldMeta.COOLDOWN_DURATION:
-        {"severity":"HIGH"}
      fieldMeta.tokenBeacon:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
      fieldMeta.defaultAdminAC:
-        {"severity":"HIGH"}
      fieldMeta.customContractSetters:
-        {"severity":"HIGH"}
      fieldMeta.reserveTokenSetters:
-        {"severity":"HIGH"}
      fieldMeta.reserveTokenRemovers:
-        {"severity":"HIGH"}
      fieldMeta.messageServiceSetters:
-        {"severity":"HIGH"}
      fieldMeta.remoteSender.severity:
-        "HIGH"
      fieldMeta.allPausers:
+        {"severity":"MEDIUM"}
      fieldMeta.initiateTokenBridgingPausers:
+        {"severity":"MEDIUM"}
      fieldMeta.completeTokenBridgingPausers:
+        {"severity":"MEDIUM"}
      fieldMeta.allUnpausers:
+        {"severity":"MEDIUM"}
      fieldMeta.initiateTokenBridgingUnpausers:
+        {"severity":"MEDIUM"}
      fieldMeta.completeTokenBridgingUnpausers:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract PlonkVerifierFull (eth:0x09ac9f7E5Fb37e241e0B1e52aaF01eFE0a488a77) [N/A] {
    +++ description: None
      fieldMeta:
-        {"getChainConfiguration":{"severity":"HIGH"}}
    }
```

```diff
    contract CallForwardingProxy (eth:0x3697bD0bC6C050135b8321F989a5316eACbF367D) [linea/CallForwardingProxy] {
    +++ description: A public proxy contract forwarding calls to a predefined target contract (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address.
      fieldMeta:
-        {"target":{"severity":"HIGH"}}
    }
```

```diff
    contract BridgedToken (eth:0x36f274C1C197F277EA3C57859729398FCc8a3763) [linea/BridgedToken] {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      fieldMeta:
-        {"bridge":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x41fAD3Df1B07B647D120D055259E474fE8046eb5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract LidoStVaultYieldProvider (eth:0x486D8cADc10489B30b64c890aEc747F1220eEEC3) [linea/LidoStakingVaultYieldProvider] {
    +++ description: Yield provider adaptor, delegatecalled by the YieldManager, that deploys rollup ETH into a Lido V3 staking vault (stVault) and its beacon chain validators. Withdrawals back to the reserve are requested via EIP-7002 partial validator withdrawals, so refilling the reserve is subject to beacon chain latency; while the reserve is in deficit anyone can trigger them with a validator proof.
      fieldMeta:
-        {"STETH":{"severity":"HIGH"},"YIELD_MANAGER":{"severity":"HIGH"},"L1_MESSAGE_SERVICE":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressFilter (eth:0x526AE78F0103Ae73F05449ae30eb626C1003784E) [linea/AddressFilter] {
    +++ description: Blocklist consulted by the LineaRollup forced-transaction path: an address on this list cannot force-include transactions from L1, so the contract gates the escape hatch.
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
      fieldMeta.defaultAdminAC:
-        {"severity":"HIGH"}
    }
```

```diff
    contract Delay (eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436) [gnosisSafeModules/ZodiacDelay] {
    +++ description: A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 3mo, if registered as a module there.
      fieldMeta.ZodiacModule_guard.severity:
-        "HIGH"
      fieldMeta.ZodiacModule_guard.description:
+        "Legacy alias of guard."
      fieldMeta.ZodiacModule_target.severity:
-        "HIGH"
      fieldMeta.ZodiacModule_target.description:
+        "Legacy alias of target."
      fieldMeta.ZodiacModule_avatar.severity:
-        "HIGH"
      fieldMeta.ZodiacModule_avatar.description:
+        "Legacy alias of avatar."
      fieldMeta.getGuard.severity:
-        "HIGH"
      fieldMeta.getGuard.description:
+        "Alias of guard."
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

```diff
    contract UpgradeableBeacon (eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

```diff
    contract PlonkVerifierFull (eth:0xAFF26999780901ee8B48f0a1271a177ff46fD53F) [N/A] {
    +++ description: None
      fieldMeta:
-        {"getChainConfiguration":{"severity":"HIGH"}}
    }
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
+++ severity: HIGH
      values.pauseTypeToRole:
+        {"1":"0x56bdc3c9ec86cb7db110a7699b2ade72f0b8819727d9f7d906b012641505fa77","2":"0x430a7f0cb00b5ebbe63cecc96e82cf959a883e7c13a95110854f1fa6b3fbf598","3":"0xe1fce82838dd7a42cfe783f60dc6233c8aa2c4fc66e77817805e767ec5e349b6","4":"0x67c2dca7476ee0fe1dd3cba13428c6760bfe2599a6dfe26a9ad7ef27317c6e77","5":"0x67c2dca7476ee0fe1dd3cba13428c6760bfe2599a6dfe26a9ad7ef27317c6e77","6":"0xe37c272ea30e2bb381ad7cf89ae754b49153250609f36d0cbdad8b64c184bb5c","9":"0xcc10d6eec3c757d645e27b3f3001a3ba52f692da0bce25fabf58c6ecaf376450","13":"0x21aba2dd4535739d4ca4cddb3c024036bfcc88cfce067cb0847e7ad0f9cfaa55"}
+++ severity: HIGH
      values.unpauseTypeToRole:
+        {"1":"0xd8b4c34c2ec1f3194471108c64ad2beda340c0337ee4ca35592f9ef270f4228b","2":"0xe8cb6172fcf5cbaae022b7c910224a4f0c20d53227e630056efff182155a5abc","3":"0xb6cc65f42901ed602aec1619cc1ead29d487cd489094a37615153eaeb991d770","4":"0xe4831f9e4316ac2c65117d1f602fbf56d38128a9973d5e3fdbc5b77265c18d40","5":"0xe4831f9e4316ac2c65117d1f602fbf56d38128a9973d5e3fdbc5b77265c18d40","6":"0x1ab87f7458c0e3d07e9881c14ee67f0141703614fd48ea5b15ed987e5f4b030e","9":"0x4b4665d8754e6ea0608430ef3e91c1b45c72aafe8800e289cd35f38d85361858","13":"0x4df33217c89b6f12af38ba46035cb312b5e88de78d22279286830fe079b642cd"}
      fieldMeta.isWithdrawLSTAllowed:
-        {"severity":"HIGH"}
      fieldMeta.PAUSE_DURATION:
-        {"severity":"HIGH"}
      fieldMeta.COOLDOWN_DURATION:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.livenessRecoveryOperator:
-        {"severity":"HIGH"}
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
      fieldMeta.defaultAdminAC:
-        {"severity":"HIGH"}
      fieldMeta.ethStakerAC:
-        {"severity":"HIGH"}
      fieldMeta.securityCouncilAC.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.yieldManagerSetterAC:
-        {"severity":"HIGH"}
      fieldMeta.periodInSeconds:
-        {"severity":"HIGH"}
      fieldMeta.pauseDuration_fmt.severity:
-        "HIGH"
      fieldMeta.COOLDOWN_DURATION_fmt.severity:
-        "HIGH"
      fieldMeta.shnarfProvider.severity:
-        "HIGH"
      fieldMeta.pauseAllAC:
+        {"severity":"MEDIUM"}
      fieldMeta.pauseTypeToRole:
+        {"severity":"HIGH"}
      fieldMeta.unpauseTypeToRole:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Timelock (eth:0xd6B95c960779c72B8C6752119849318E5d550574) [global/Timelock] {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
+++ severity: MEDIUM
      values.allPausers:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
+++ severity: MEDIUM
      values.allUnpausers:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
+++ severity: MEDIUM
      values.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS:
+        false
+++ severity: MEDIUM
      values.isPaused_NATIVE_YIELD_REPORTING:
+        false
+++ severity: MEDIUM
      values.isPaused_NATIVE_YIELD_STAKING:
+        false
+++ severity: MEDIUM
      values.isPaused_NATIVE_YIELD_UNSTAKING:
+        false
+++ severity: HIGH
      values.pauseTypeToRole:
+        {"1":"0x56bdc3c9ec86cb7db110a7699b2ade72f0b8819727d9f7d906b012641505fa77","9":"0xcc10d6eec3c757d645e27b3f3001a3ba52f692da0bce25fabf58c6ecaf376450","10":"0x06c421ad716396bcfdef0d016c4820d40cf7f6fbcb79641777bac5e94c752f3d","11":"0x393d2e95deba7a477d5535948d830f9760a4cec17bbb245b27328519bc352f86","12":"0xc7320f8b3278900bd319b3ad770ea73ce548c217978874599400e3b17e120c19"}
+++ severity: MEDIUM
      values.securityCouncilAC:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
+++ severity: MEDIUM
      values.stakingPauseControllers:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3","eth:0xcEE1f08Bcae342E950e88c209F7e6327ABB6d448"]
+++ severity: HIGH
      values.unpauseTypeToRole:
+        {"1":"0xd8b4c34c2ec1f3194471108c64ad2beda340c0337ee4ca35592f9ef270f4228b","9":"0x4b4665d8754e6ea0608430ef3e91c1b45c72aafe8800e289cd35f38d85361858","10":"0xf3b4edd31d82596b9f4e954680c4101d115ae7609dd7c1e14a6fdb7387f56e5c","11":"0x7961622440af20a7a00804174e730d12d511766368df55fbaf2d698ffa1d4216","12":"0x32026462812ef90f03ebdf4117c1e143d38ab0e31e1266d4e8bd348c28ee2aa5"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
      fieldMeta.yieldStakingOperatorAC.severity:
-        "HIGH"
      fieldMeta.yieldStakingManagerAC.severity:
-        "HIGH"
      fieldMeta.pauseTypeToRole:
+        {"severity":"HIGH"}
      fieldMeta.unpauseTypeToRole:
+        {"severity":"HIGH"}
      fieldMeta.allPausers:
+        {"severity":"MEDIUM"}
      fieldMeta.allUnpausers:
+        {"severity":"MEDIUM"}
      fieldMeta.securityCouncilAC:
+        {"severity":"MEDIUM"}
      fieldMeta.stakingPauseControllers:
+        {"severity":"MEDIUM"}
      fieldMeta.isPaused_NATIVE_YIELD_STAKING:
+        {"severity":"MEDIUM"}
      fieldMeta.isPaused_NATIVE_YIELD_UNSTAKING:
+        {"severity":"MEDIUM"}
      fieldMeta.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS:
+        {"severity":"MEDIUM"}
      fieldMeta.isPaused_NATIVE_YIELD_REPORTING:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (linea:0x1E1f6F22f97b4a7522D8B62e983953639239774E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract TokenBridge (linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      fieldMeta.PAUSE_DURATION:
-        {"severity":"HIGH"}
      fieldMeta.COOLDOWN_DURATION:
-        {"severity":"HIGH"}
      fieldMeta.tokenBeacon:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
      fieldMeta.defaultAdminAC:
-        {"severity":"HIGH"}
      fieldMeta.customContractSetters:
-        {"severity":"HIGH"}
      fieldMeta.reserveTokenSetters:
-        {"severity":"HIGH"}
      fieldMeta.reserveTokenRemovers:
-        {"severity":"HIGH"}
      fieldMeta.messageServiceSetters:
-        {"severity":"HIGH"}
      fieldMeta.remoteSender.severity:
-        "HIGH"
      fieldMeta.allPausers:
+        {"severity":"MEDIUM"}
      fieldMeta.initiateTokenBridgingPausers:
+        {"severity":"MEDIUM"}
      fieldMeta.completeTokenBridgingPausers:
+        {"severity":"MEDIUM"}
      fieldMeta.allUnpausers:
+        {"severity":"MEDIUM"}
      fieldMeta.initiateTokenBridgingUnpausers:
+        {"severity":"MEDIUM"}
      fieldMeta.completeTokenBridgingUnpausers:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) [linea/L2MessageService_v1_0] {
    +++ description: None
+++ severity: MEDIUM
      values.allPausers:
+        ["linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD","linea:0x2532bfdc9Ba58B13358A9C5C05136d6938Bc42d0"]
+++ severity: MEDIUM
      values.allUnpausers:
+        ["linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD"]
+++ severity: MEDIUM
      values.l1l2Pausers:
+        ["linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD"]
+++ severity: MEDIUM
      values.l1l2Unpausers:
+        ["linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD"]
+++ severity: MEDIUM
      values.l2l1Pausers:
+        ["linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD"]
+++ severity: MEDIUM
      values.l2l1Unpausers:
+        ["linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD"]
+++ severity: HIGH
      values.pauseTypeToRole:
+        {"1":"0x56bdc3c9ec86cb7db110a7699b2ade72f0b8819727d9f7d906b012641505fa77","2":"0x430a7f0cb00b5ebbe63cecc96e82cf959a883e7c13a95110854f1fa6b3fbf598","3":"0xe1fce82838dd7a42cfe783f60dc6233c8aa2c4fc66e77817805e767ec5e349b6"}
+++ severity: HIGH
      values.unpauseTypeToRole:
+        {"1":"0xd8b4c34c2ec1f3194471108c64ad2beda340c0337ee4ca35592f9ef270f4228b","2":"0xe8cb6172fcf5cbaae022b7c910224a4f0c20d53227e630056efff182155a5abc","3":"0xb6cc65f42901ed602aec1619cc1ead29d487cd489094a37615153eaeb991d770"}
      fieldMeta.PAUSE_DURATION:
-        {"severity":"HIGH"}
      fieldMeta.COOLDOWN_DURATION:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
      fieldMeta.l1l2MessageSetter:
-        {"severity":"HIGH"}
      fieldMeta.periodInSeconds.severity:
-        "HIGH"
      fieldMeta.pauseTypeToRole:
+        {"severity":"HIGH"}
      fieldMeta.unpauseTypeToRole:
+        {"severity":"HIGH"}
      fieldMeta.allPausers:
+        {"severity":"MEDIUM"}
      fieldMeta.allUnpausers:
+        {"severity":"MEDIUM"}
      fieldMeta.l1l2Pausers:
+        {"severity":"MEDIUM"}
      fieldMeta.l1l2Unpausers:
+        {"severity":"MEDIUM"}
      fieldMeta.l2l1Pausers:
+        {"severity":"MEDIUM"}
      fieldMeta.l2l1Unpausers:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L2Timelock (linea:0xc808BfCBeD34D90fa9579CAa664e67B9A03C56ca) [global/Timelock] {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (linea:0xcB04d0AD0D3ceA5aEc1B480957Ddb20CA47EA30c) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract BridgedToken (linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF) [linea/BridgedToken] {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      fieldMeta:
-        {"bridge":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeableBeacon (linea:0xE798695d2e78f7caeb5BbF3385433959324c02c0) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xbffd358db33cb093809d6eb43b1849f166d1a023

# Diff at Mon, 21 Sep 2026 11:24:02 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1789919089
- current timestamp: 1789919089

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789919089 (main branch discovery), not current.

```diff
    contract TokenBridge (eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      fieldMeta.PAUSE_DURATION:
+        {"severity":"HIGH"}
      fieldMeta.COOLDOWN_DURATION:
+        {"severity":"HIGH"}
      fieldMeta.tokenBeacon:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.accessControl:
+        {"severity":"HIGH"}
      fieldMeta.defaultAdminAC:
+        {"severity":"HIGH"}
      fieldMeta.pauseTypeToRole:
+        {"severity":"HIGH"}
      fieldMeta.unpauseTypeToRole:
+        {"severity":"HIGH"}
      fieldMeta.customContractSetters:
+        {"severity":"HIGH"}
      fieldMeta.reserveTokenSetters:
+        {"severity":"HIGH"}
      fieldMeta.reserveTokenRemovers:
+        {"severity":"HIGH"}
      fieldMeta.messageServiceSetters:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PlonkVerifierFull (eth:0x09ac9f7E5Fb37e241e0B1e52aaF01eFE0a488a77) [N/A] {
    +++ description: None
      fieldMeta:
+        {"getChainConfiguration":{"severity":"HIGH"}}
    }
```

```diff
    contract CallForwardingProxy (eth:0x3697bD0bC6C050135b8321F989a5316eACbF367D) [linea/CallForwardingProxy] {
    +++ description: A public proxy contract forwarding calls to a predefined target contract (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address.
      fieldMeta:
+        {"target":{"severity":"HIGH"}}
    }
```

```diff
    contract BridgedToken (eth:0x36f274C1C197F277EA3C57859729398FCc8a3763) [linea/BridgedToken] {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      fieldMeta:
+        {"bridge":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x41fAD3Df1B07B647D120D055259E474fE8046eb5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract LidoStVaultYieldProvider (eth:0x486D8cADc10489B30b64c890aEc747F1220eEEC3) [linea/LidoStakingVaultYieldProvider] {
    +++ description: Yield provider adaptor, delegatecalled by the YieldManager, that deploys rollup ETH into a Lido V3 staking vault (stVault) and its beacon chain validators. Withdrawals back to the reserve are requested via EIP-7002 partial validator withdrawals, so refilling the reserve is subject to beacon chain latency; while the reserve is in deficit anyone can trigger them with a validator proof.
      fieldMeta:
+        {"STETH":{"severity":"HIGH"},"YIELD_MANAGER":{"severity":"HIGH"},"L1_MESSAGE_SERVICE":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressFilter (eth:0x526AE78F0103Ae73F05449ae30eb626C1003784E) [linea/AddressFilter] {
    +++ description: Blocklist consulted by the LineaRollup forced-transaction path: an address on this list cannot force-include transactions from L1, so the contract gates the escape hatch.
      fieldMeta.accessControl:
+        {"severity":"HIGH"}
      fieldMeta.defaultAdminAC:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Delay (eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436) [gnosisSafeModules/ZodiacDelay] {
    +++ description: A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 3mo, if registered as a module there.
      fieldMeta.ZodiacModule_guard:
+        {"severity":"HIGH"}
      fieldMeta.ZodiacModule_target:
+        {"severity":"HIGH"}
      fieldMeta.ZodiacModule_avatar:
+        {"severity":"HIGH"}
      fieldMeta.getGuard:
+        {"severity":"HIGH"}
      fieldMeta.avatar:
+        {"severity":"HIGH"}
      fieldMeta.txCooldownFmt:
+        {"severity":"HIGH"}
    }
```

```diff
    contract UpgradeableBeacon (eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PlonkVerifierFull (eth:0xAFF26999780901ee8B48f0a1271a177ff46fD53F) [N/A] {
    +++ description: None
      fieldMeta:
+        {"getChainConfiguration":{"severity":"HIGH"}}
    }
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
      fieldMeta.pauseDuration_fmt.severity:
+        "HIGH"
      fieldMeta.COOLDOWN_DURATION_fmt.severity:
+        "HIGH"
      fieldMeta.isWithdrawLSTAllowed:
+        {"severity":"HIGH"}
      fieldMeta.PAUSE_DURATION:
+        {"severity":"HIGH"}
      fieldMeta.COOLDOWN_DURATION:
+        {"severity":"HIGH"}
      fieldMeta.forcedTransactionFeeInWei:
+        {"severity":"HIGH"}
      fieldMeta.addressFilter:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.livenessRecoveryOperator:
+        {"severity":"HIGH"}
      fieldMeta.accessControl:
+        {"severity":"HIGH"}
      fieldMeta.defaultAdminAC:
+        {"severity":"HIGH"}
      fieldMeta.ethStakerAC:
+        {"severity":"HIGH"}
      fieldMeta.securityCouncilAC:
+        {"severity":"HIGH"}
      fieldMeta.yieldManagerSetterAC:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Timelock (eth:0xd6B95c960779c72B8C6752119849318E5d550574) [global/Timelock] {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      fieldMeta.getMinDelay:
+        {"severity":"HIGH"}
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
      fieldMeta.yieldStakingOperatorAC.severity:
+        "HIGH"
      fieldMeta.yieldStakingManagerAC.severity:
+        "HIGH"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.accessControl:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (linea:0x1E1f6F22f97b4a7522D8B62e983953639239774E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract TokenBridge (linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      fieldMeta.PAUSE_DURATION:
+        {"severity":"HIGH"}
      fieldMeta.COOLDOWN_DURATION:
+        {"severity":"HIGH"}
      fieldMeta.tokenBeacon:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.accessControl:
+        {"severity":"HIGH"}
      fieldMeta.defaultAdminAC:
+        {"severity":"HIGH"}
      fieldMeta.pauseTypeToRole:
+        {"severity":"HIGH"}
      fieldMeta.unpauseTypeToRole:
+        {"severity":"HIGH"}
      fieldMeta.customContractSetters:
+        {"severity":"HIGH"}
      fieldMeta.reserveTokenSetters:
+        {"severity":"HIGH"}
      fieldMeta.reserveTokenRemovers:
+        {"severity":"HIGH"}
      fieldMeta.messageServiceSetters:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) [linea/L2MessageService_v1_0] {
    +++ description: None
      fieldMeta.PAUSE_DURATION:
+        {"severity":"HIGH"}
      fieldMeta.COOLDOWN_DURATION:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.accessControl:
+        {"severity":"HIGH"}
      fieldMeta.l1l2MessageSetter:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L2Timelock (linea:0xc808BfCBeD34D90fa9579CAa664e67B9A03C56ca) [global/Timelock] {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      fieldMeta.getMinDelay:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (linea:0xcB04d0AD0D3ceA5aEc1B480957Ddb20CA47EA30c) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract BridgedToken (linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF) [linea/BridgedToken] {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      fieldMeta:
+        {"bridge":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeableBeacon (linea:0xE798695d2e78f7caeb5BbF3385433959324c02c0) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x2b9201e8b2bd850ae52de4abbd514d145d1a3764

# Diff at Sun, 20 Sep 2026 15:46:27 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ad122e711014afb1a7c2455ebdcb95e39fccaa39 block: 1788530615
- current timestamp: 1789919089

## Description

flag the forced-transaction AddressFilter critical and track its blocklist

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788530615 (main branch discovery), not current.

```diff
    contract TokenBridge (eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      fieldMeta.isPaused_GENERAL.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_L1_L2.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_L2_L1.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_FINALIZATION.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_INITIATE_TOKEN_BRIDGING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_COMPLETE_TOKEN_BRIDGING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_STAKING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_UNSTAKING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_REPORTING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_STATE_DATA_SUBMISSION.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.nonSecurityCouncilCooldownEnd.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.remoteSender:
+        {"severity":"HIGH","description":"The trusted TokenBridge counterpart on the other layer whose crosschain messages authorize releasing or minting tokens here."}
      fieldMeta.messageService:
+        {"severity":"HIGH","description":"The message service whose crosschain sender context authenticates bridge messages."}
      critical:
+        true
    }
```

```diff
    contract PlonkVerifierFull (eth:0x09ac9f7E5Fb37e241e0B1e52aaF01eFE0a488a77) [N/A] {
    +++ description: None
      critical:
+        true
    }
```

```diff
    contract CallForwardingProxy (eth:0x3697bD0bC6C050135b8321F989a5316eACbF367D) [linea/CallForwardingProxy] {
    +++ description: A public proxy contract forwarding calls to a predefined target contract (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address.
      critical:
+        true
    }
```

```diff
    contract BridgedToken (eth:0x36f274C1C197F277EA3C57859729398FCc8a3763) [linea/BridgedToken] {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x41fAD3Df1B07B647D120D055259E474fE8046eb5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract LidoStVaultYieldProvider (eth:0x486D8cADc10489B30b64c890aEc747F1220eEEC3) [linea/LidoStakingVaultYieldProvider] {
    +++ description: Yield provider adaptor, delegatecalled by the YieldManager, that deploys rollup ETH into a Lido V3 staking vault (stVault) and its beacon chain validators. Withdrawals back to the reserve are requested via EIP-7002 partial validator withdrawals, so refilling the reserve is subject to beacon chain latency; while the reserve is in deficit anyone can trigger them with a validator proof.
      critical:
+        true
    }
```

```diff
    contract AddressFilter (eth:0x526AE78F0103Ae73F05449ae30eb626C1003784E) [linea/AddressFilter] {
    +++ description: Blocklist consulted by the LineaRollup forced-transaction path: an address on this list cannot force-include transactions from L1, so the contract gates the escape hatch.
+++ description: Addresses barred from sending forced transactions from L1 through the LineaRollup.
+++ severity: HIGH
      values.filteredAddresses:
+        ["eth:0x0000000000000000000000000000000000000001","eth:0x0000000000000000000000000000000000000002","eth:0x0000000000000000000000000000000000000003","eth:0x0000000000000000000000000000000000000004","eth:0x0000000000000000000000000000000000000005","eth:0x0000000000000000000000000000000000000006","eth:0x0000000000000000000000000000000000000007","eth:0x0000000000000000000000000000000000000008","eth:0x0000000000000000000000000000000000000009","eth:0x000000000000000000000000000000000000000A","eth:0x000000000000000000000000000000000000000b","eth:0x000000000000000000000000000000000000000C","eth:0x000000000000000000000000000000000000000d","eth:0x000000000000000000000000000000000000000E","eth:0x000000000000000000000000000000000000000F","eth:0x0000000000000000000000000000000000000010","eth:0x0000000000000000000000000000000000000011","eth:0x0000000000000000000000000000000000000100"]
      description:
+        "Blocklist consulted by the LineaRollup forced-transaction path: an address on this list cannot force-include transactions from L1, so the contract gates the escape hatch."
      critical:
+        true
      fieldMeta:
+        {"filteredAddresses":{"severity":"HIGH","description":"Addresses barred from sending forced transactions from L1 through the LineaRollup."}}
    }
```

```diff
    contract Delay (eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436) [gnosisSafeModules/ZodiacDelay] {
    +++ description: A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 3mo, if registered as a module there.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"},"ZodiacModule_modules":{"severity":"HIGH"},"target":{"severity":"HIGH"},"guard":{"severity":"HIGH"},"txCooldown":{"severity":"HIGH"},"txExpiration":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeableBeacon (eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
      critical:
+        true
    }
```

```diff
    contract PlonkVerifierFull (eth:0xAFF26999780901ee8B48f0a1271a177ff46fD53F) [N/A] {
    +++ description: None
      critical:
+        true
    }
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.2:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.3:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.4:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.5:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.6:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.7:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.8:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.9:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.10:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.11:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.12:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
+++ severity: HIGH
      values.verifiers.13:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.livenessRecoveryOperator:
-        {"severity":"HIGH"}
      fieldMeta.verifiers.severity:
+        "HIGH"
      fieldMeta.isPaused_GENERAL.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_L1_L2.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_L2_L1.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_FINALIZATION.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_INITIATE_TOKEN_BRIDGING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_COMPLETE_TOKEN_BRIDGING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_STAKING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_UNSTAKING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_REPORTING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_STATE_DATA_SUBMISSION.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.limitInWei.severity:
+        "HIGH"
      fieldMeta.nonSecurityCouncilCooldownEnd.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.periodInSeconds:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract Timelock (eth:0xd6B95c960779c72B8C6752119849318E5d550574) [global/Timelock] {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      critical:
+        true
      fieldMeta:
+        {"minDelayFormatted":{"severity":"HIGH"},"accessControl":{"severity":"HIGH"}}
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
      fieldMeta.yieldStakingOperatorAC.severity:
-        "HIGH"
      fieldMeta.yieldStakingManagerAC.severity:
-        "HIGH"
      fieldMeta.isWithdrawalReserveBelowMinimum.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.yieldProviderCount:
-        {"severity":"HIGH"}
      fieldMeta.minimumWithdrawalReserveAmount.severity:
+        "HIGH"
      fieldMeta.minimumWithdrawalReservePercentageBps.severity:
+        "HIGH"
      fieldMeta.targetWithdrawalReserveAmount.severity:
+        "HIGH"
      fieldMeta.targetWithdrawalReservePercentageBps.severity:
+        "HIGH"
      fieldMeta.yieldProviderByIndex:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) [global/ProxyAdmin] {
    +++ description: None
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (linea:0x1E1f6F22f97b4a7522D8B62e983953639239774E) [global/ProxyAdmin] {
    +++ description: None
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract TokenBridge (linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      fieldMeta.isPaused_GENERAL.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_L1_L2.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_L2_L1.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_FINALIZATION.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_INITIATE_TOKEN_BRIDGING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_COMPLETE_TOKEN_BRIDGING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_STAKING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_UNSTAKING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_REPORTING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_STATE_DATA_SUBMISSION.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.nonSecurityCouncilCooldownEnd.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.remoteSender:
+        {"severity":"HIGH","description":"The trusted TokenBridge counterpart on the other layer whose crosschain messages authorize releasing or minting tokens here."}
      fieldMeta.messageService:
+        {"severity":"HIGH","description":"The message service whose crosschain sender context authenticates bridge messages."}
      critical:
+        true
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) [linea/L2MessageService_v1_0] {
    +++ description: None
      fieldMeta.limitInWei.severity:
+        "HIGH"
      fieldMeta.periodInSeconds.severity:
+        "HIGH"
      fieldMeta.isPaused_GENERAL.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_L1_L2.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_L2_L1.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_FINALIZATION.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_INITIATE_TOKEN_BRIDGING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_COMPLETE_TOKEN_BRIDGING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_STAKING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_UNSTAKING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_NATIVE_YIELD_REPORTING.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPaused_STATE_DATA_SUBMISSION.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.nonSecurityCouncilCooldownEnd.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.minimumFeeInWei:
+        {"severity":"MEDIUM"}
      critical:
+        true
    }
```

```diff
    contract L2Timelock (linea:0xc808BfCBeD34D90fa9579CAa664e67B9A03C56ca) [global/Timelock] {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      critical:
+        true
      fieldMeta:
+        {"minDelayFormatted":{"severity":"HIGH"},"accessControl":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (linea:0xcB04d0AD0D3ceA5aEc1B480957Ddb20CA47EA30c) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract BridgedToken (linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF) [linea/BridgedToken] {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      critical:
+        true
    }
```

```diff
    contract UpgradeableBeacon (linea:0xE798695d2e78f7caeb5BbF3385433959324c02c0) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF. Beacon proxy contracts pointing to this beacon will all use its implementation.
      critical:
+        true
    }
```

Generated with discovered.json: 0x6b15637a54b553071b15be52d7d7b0d352bf8d53

# Diff at Fri, 04 Sep 2026 14:04:49 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@48e31e2bc53412fcaaefb47c7ce1970ccdb072a8 block: 1788435170
- current timestamp: 1788530615

## Description

ETH withdrawal reserve was topped-up, so withdrawal reserve is above minimum again.

Also, verifier 0 was upgraded. It is not yet reproduced from the sources.

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierFull (eth:0x218C3339ff3fea595c02Ac31Ca8A782f5028C4dc) [N/A]
    +++ description: None
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.0:
-        "eth:0x218C3339ff3fea595c02Ac31Ca8A782f5028C4dc"
+        "eth:0xAFF26999780901ee8B48f0a1271a177ff46fD53F"
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
+++ description: True when the LineaRollup ETH balance (the withdrawal reserve backing L2 exits) is below the effective minimum reserve. While true, no more ETH can be moved to the YieldManager or staked, and anyone can permissionlessly trigger unstaking from yield providers (with beacon chain proofs) and replenish the reserve up to the target. Refilling a deficit depends on beacon chain withdrawal latency.
+++ severity: HIGH
      values.isWithdrawalReserveBelowMinimum:
-        true
+        false
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierFull (eth:0xAFF26999780901ee8B48f0a1271a177ff46fD53F) [N/A]
    +++ description: None
```

## Source code changes

```diff
...0xAFF26999780901ee8B48f0a1271a177ff46fD53F.sol} | 50 +++++++++++-----------
 1 file changed, 25 insertions(+), 25 deletions(-)
```

Generated with discovered.json: 0xe985fda43c2b47e91bd53b6d34cc1250616aa483

# Diff at Thu, 03 Sep 2026 11:50:51 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1cf70ad7158229fcad098b8a04d22c969a0de6c2 block: 1788264976
- current timestamp: 1788435170

## Description

Withdrawal reserve (LineaRollup ETH balance) fell below the 17,500 ETH minimum after a bridge-relayer EOA claimed ~5,087 ETH in three L2->L1 messages on Sep 2, one day after 23,408 ETH was staked into the Lido vault down to the exact 20,000 ETH target. The operator paused staking and requested 5,091 ETH of partial validator withdrawals (EIP-7002) the same hour; the ETH is pending on the beacon chain and will be routed back to the rollup. While the flag is true, no new ETH can be staked and reserve replenishment / unstaking are permissionless.

## Watched changes

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
+++ description: True when the LineaRollup ETH balance (the withdrawal reserve backing L2 exits) is below the effective minimum reserve. While true, no more ETH can be moved to the YieldManager or staked, and anyone can permissionlessly trigger unstaking from yield providers (with beacon chain proofs) and replenish the reserve up to the target. Refilling a deficit depends on beacon chain withdrawal latency.
+++ severity: HIGH
      values.isWithdrawalReserveBelowMinimum:
-        false
+        true
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788264976 (main branch discovery), not current.

```diff
    contract LidoStVaultYieldProvider (eth:0x486D8cADc10489B30b64c890aEc747F1220eEEC3) [linea/LidoStakingVaultYieldProvider] {
    +++ description: Yield provider adaptor, delegatecalled by the YieldManager, that deploys rollup ETH into a Lido V3 staking vault (stVault) and its beacon chain validators. Withdrawals back to the reserve are requested via EIP-7002 partial validator withdrawals, so refilling the reserve is subject to beacon chain latency; while the reserve is in deficit anyone can trigger them with a validator proof.
      description:
+        "Yield provider adaptor, delegatecalled by the YieldManager, that deploys rollup ETH into a Lido V3 staking vault (stVault) and its beacon chain validators. Withdrawals back to the reserve are requested via EIP-7002 partial validator withdrawals, so refilling the reserve is subject to beacon chain latency; while the reserve is in deficit anyone can trigger them with a validator proof."
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
      fieldMeta.isWithdrawalReserveBelowMinimum.description:
-        "If true, no more ETH can be staked and users can permissionlessly withdraw staked ETH."
+        "True when the LineaRollup ETH balance (the withdrawal reserve backing L2 exits) is below the effective minimum reserve. While true, no more ETH can be moved to the YieldManager or staked, and anyone can permissionlessly trigger unstaking from yield providers (with beacon chain proofs) and replenish the reserve up to the target. Refilling a deficit depends on beacon chain withdrawal latency."
      fieldMeta.minimumWithdrawalReserveAmount.description:
-        "Absolute value, part of the computation of minimal rollup ETH reserve."
+        "Absolute minimum ETH balance the LineaRollup must hold as withdrawal reserve. The effective minimum is the larger of this and the percentage-based minimum."
      fieldMeta.minimumWithdrawalReservePercentageBps.description:
-        "Value relative to TVS, part of the computation of minimal rollup ETH reserve."
+        "Minimum withdrawal reserve in basis points of the total ETH in the native yield system (rollup balance + YieldManager balance + ETH deployed in yield providers). The effective minimum is the larger of this and minimumWithdrawalReserveAmount."
      fieldMeta.targetWithdrawalReserveAmount.description:
-        "Absolute value, part of the computation of target rollup ETH reserve."
+        "Absolute target ETH balance for the LineaRollup withdrawal reserve. Unstaking and replenishment (permissionless while in deficit) refill the reserve up to the effective target, the larger of this and the percentage-based target."
      fieldMeta.targetWithdrawalReservePercentageBps.description:
-        "Value relative to TVS, part of the computation of target rollup ETH reserve."
+        "Target withdrawal reserve in basis points of the total ETH in the native yield system (rollup balance + YieldManager balance + ETH deployed in yield providers). The effective target is the larger of this and targetWithdrawalReserveAmount; staking is only allowed while the reserve is at or above it."
      fieldMeta.userFundsInYieldProvidersTotal:
+        {"description":"User ETH principal currently deployed into yield providers (staked), excluding accrued yield. Together with the rollup and YieldManager balances it forms the total system balance used for the reserve thresholds."}
    }
```

Generated with discovered.json: 0x41195e2fb72761156676bf194d1ba2e6d59d7c82

# Diff at Tue, 01 Sep 2026 12:50:55 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@971c51541a4e32a7dcee1adc458d42516d2950ec block: 1784543140
- current timestamp: 1788264976

## Description

Single line change (replace msg.sender) in the rollup: https://disco.l2beat.com/diff/eth:0x59290394dDC1cF84e671701A929710643c343530/eth:0x052b73d934E9412045Bf731574463Fd026D74645

min and target Reserve percentage ~halved in the yield manager.

## Watched changes

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
      sourceHashes.1:
-        "0xf3482110e327210ee9824abef6aa6fea72bf9a49a46187d08853a978c2210c65"
+        "0x99448a403aaba56b396cab263fdccd1a13345cb737178fc7813f1a5bf8d927d5"
      values.$implementation:
-        "eth:0x59290394dDC1cF84e671701A929710643c343530"
+        "eth:0x052b73d934E9412045Bf731574463Fd026D74645"
      values.$pastUpgrades.12:
+        ["2026-09-01T09:07:47.000Z","0x0e551aff381b8c6c4c73eafddb326906ac0d3599295444324cee8b988aaa6a6a",["eth:0x052b73d934E9412045Bf731574463Fd026D74645"]]
      values.$upgradeCount:
-        12
+        13
      implementationNames.eth:0x59290394dDC1cF84e671701A929710643c343530:
-        "LineaRollup"
      implementationNames.eth:0x052b73d934E9412045Bf731574463Fd026D74645:
+        "LineaRollup"
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
+++ description: Value relative to TVS, part of the computation of minimal rollup ETH reserve.
      values.minimumWithdrawalReservePercentageBps:
-        8500
+        3500
+++ description: Value relative to TVS, part of the computation of target rollup ETH reserve.
      values.targetWithdrawalReservePercentageBps:
-        9000
+        4000
    }
```

## Source code changes

```diff
.../linea/{.flat@1784543140 => .flat}/LineaRollup/LineaRollup.sol       | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Generated with discovered.json: 0x0d6f59f8d2f6768e737166b99a0a8e9c3ad49fb0

# Diff at Thu, 27 Aug 2026 08:52:50 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fe0597dfc044814c2211715fa77b5f9f3ec22e2a block: 1784543140
- current timestamp: 1784543140

## Description

Add HIGH severity to beacon implementation in global/UpgradeableBeacon template (no value changes).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784543140 (main branch discovery), not current.

```diff
    contract UpgradeableBeacon (eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta:
+        {"implementation":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeableBeacon (linea:0xE798695d2e78f7caeb5BbF3385433959324c02c0) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta:
+        {"implementation":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x7d5ab043524bbfa6e5ad3f4c520c7cd2e771e40d

# Diff at Mon, 20 Jul 2026 10:28:28 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@7377ac7e3e345e802eb1ede5f0ed37baf517c024 block: 1784278215
- current timestamp: 1784543140

## Description

Cleaned up spam from the v8.0 upgrade.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784278215 (main branch discovery), not current.

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
      values.getRequiredForcedTransactionFields:
-        {"finalizedState":"0x6af94bc910a5facbc347462f6b2bc840940b7c99ae3cb483742dfd2c74c9d60f","previousForcedTransactionRollingHash":"0x0000000000000000000000000000000000000000000000000000000000000000","previousForcedTransactionBlockDeadline":0,"currentFinalizedL2BlockNumber":31407522,"forcedTransactionFeeAmount":1000000000000000}
    }
```

Generated with discovered.json: 0x097f79051ae4be768c4bafbba91da6ce27bf75d5

# Diff at Fri, 17 Jul 2026 10:59:45 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@da1cdcadd8fbcc84c2ca46f8a53802d0c8dfe5fe block: 1777891456
- current timestamp: 1784278215

## Description

Upgraded Linea rollup contract to v8.0, diff: https://disco.l2beat.com/diff/eth:0xE68697690E8ff196A6aBB3E1385156D87Df85332/eth:0x59290394dDC1cF84e671701A929710643c343530.

The upgrade sets the stage for forced L1 transactions, however they are not live yet. `FORCED_TRANSACTION_SENDER_ROLE` can send a forced transaction, which defines L2 block number deadline by which the trx must be included, otherwise the rollup operation stops. `SET_ADDRESS_FILTER_ROLE` can set address filterer, addresses on this list are not allowed to force include trxs on L1 (OFAC compliance is cited). `FORCED_TRANSACTION_SENDER_ROLE` is not held by anyone yet, preventing from using forced transactions.

More precise code changes:
- Forced trxs could now be added to the state of the rollup (`nextForcedTransactionNumber`, `forcedTransactionL2BlockNumbers`, `forcedTransactionRollingHashes`).
- `storeForcedTransaction` adds a forced trx to the state, it could be called only by `FORCED_TRANSACTION_SENDER_ROLE`. It doesn't check whether the forced trx fee was paid, whether the `_blockNumberDeadline` is sufficiently in future or whether the sender address is not filtered. Probably these checks will be done in another contract with `FORCED_TRANSACTION_SENDER_ROLE` permissions.
- In `_finalizeBlocks`, several checks are added, including whether all addresses filtered by the sequencer are registered in the filter, whether no forced trx has expired.

Also, removed L2Roles Linea ms module on L2.

Also, upgraded Linea verifier, not reproduced yet.

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierFull (eth:0x0D0f070386edC441A63fB8FAe8FB937Bbd88c5Cb) [N/A]
    +++ description: None
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_ForcedTrx_v8_0] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
      template:
-        "linea/LineaRollup_NativeYield_v7_1"
+        "linea/LineaRollup_ForcedTrx_v8_0"
      sourceHashes.1:
-        "0x61e0da7291b49dc345bdfe09390ff5f67c0d1ad182602ba2b4c238eb023dda50"
+        "0xf3482110e327210ee9824abef6aa6fea72bf9a49a46187d08853a978c2210c65"
      values.$implementation:
-        "eth:0xE68697690E8ff196A6aBB3E1385156D87Df85332"
+        "eth:0x59290394dDC1cF84e671701A929710643c343530"
      values.$pastUpgrades.11:
+        ["2026-07-16T11:32:59.000Z","0x4bcfe7ea1724555288f7cf4d7a0de608182483a41d670e3027b89c3e989240c9",["eth:0x59290394dDC1cF84e671701A929710643c343530"]]
      values.$upgradeCount:
-        11
+        12
      values.CONTRACT_VERSION:
-        "7.1"
+        "8.0"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.1:
-        "eth:0x0D0f070386edC441A63fB8FAe8FB937Bbd88c5Cb"
+        "eth:0x09ac9f7E5Fb37e241e0B1e52aaF01eFE0a488a77"
      values.addressFilter:
+        "eth:0x526AE78F0103Ae73F05449ae30eb626C1003784E"
      values.FORCED_TRANSACTION_FEE_SETTER_ROLE:
+        "0xdaafd36d8da81d5104d4fd21e3ccc58683c62ba08cd23875bcfbc0583a3f49dd"
      values.FORCED_TRANSACTION_SENDER_ROLE:
+        "0xb63b70db607c764adad98a6745fc4efcea212ebc7b501d5753c57d675f377a66"
      values.forcedTransactionFeeInWei:
+        1000000000000000
      values.getRequiredForcedTransactionFields:
+        {"finalizedState":"0x6af94bc910a5facbc347462f6b2bc840940b7c99ae3cb483742dfd2c74c9d60f","previousForcedTransactionRollingHash":"0x0000000000000000000000000000000000000000000000000000000000000000","previousForcedTransactionBlockDeadline":0,"currentFinalizedL2BlockNumber":31407522,"forcedTransactionFeeAmount":1000000000000000}
      values.SET_ADDRESS_FILTER_ROLE:
+        "0x012c76ef7f96cd7eb95acbdc250ad5696bbe3fd2fcf0207571939fa40c2e0167"
      implementationNames.eth:0xE68697690E8ff196A6aBB3E1385156D87Df85332:
-        "LineaRollup"
      implementationNames.eth:0x59290394dDC1cF84e671701A929710643c343530:
+        "LineaRollup"
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
+++ description: Value relative to TVS, part of the computation of minimal rollup ETH reserve.
      values.minimumWithdrawalReservePercentageBps:
-        9000
+        8500
+++ description: Value relative to TVS, part of the computation of target rollup ETH reserve.
      values.targetWithdrawalReservePercentageBps:
-        9888
+        9000
    }
```

```diff
-   Status: DELETED
    contract L2Roles (linea:0x3886a948eA7b4053312c3aE31a13776144aA6239) [linea/L2Roles]
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
```

```diff
    contract Linea Multisig 3 (linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD) [GnosisSafe] {
    +++ description: None
      values.GnosisSafe_modules.0:
-        "linea:0x3886a948eA7b4053312c3aE31a13776144aA6239"
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierFull (eth:0x09ac9f7E5Fb37e241e0B1e52aaF01eFE0a488a77) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressFilter (eth:0x526AE78F0103Ae73F05449ae30eb626C1003784E) [linea/AddressFilter]
    +++ description: None
```

## Source code changes

```diff
.../src/projects/linea/.flat/AddressFilter.sol     |  976 ++++++++++
 .../.flat@1777891456/L2Roles.sol => /dev/null      | 1992 --------------------
 .../LineaRollup/LineaRollup.sol                    |  719 +++++--
 ...0x09ac9f7E5Fb37e241e0B1e52aaF01eFE0a488a77.sol} |   50 +-
 4 files changed, 1615 insertions(+), 2122 deletions(-)
```

Generated with discovered.json: 0x0f25d1441482987af549abc9b4d5fa1563054146

# Diff at Tue, 09 Jun 2026 12:43:35 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1777891456
- current timestamp: 1777891456

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891456 (main branch discovery), not current.

```diff
    EOA  (eth:0x46d2F319fd42165D4318F099E143dEA8124E9E3e) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to prove blocks and post the corresponding transaction data."
      receivedPermissions.0.permission:
-        "operateLinea"
+        "interact"
    }
```

```diff
    EOA  (eth:0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to prove blocks and post the corresponding transaction data."
      receivedPermissions.0.permission:
-        "operateLinea"
+        "interact"
    }
```

Generated with discovered.json: 0xde4305153fcded99391871bc9021bf3433e48b83

# Diff at Fri, 08 May 2026 07:51:33 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777891456
- current timestamp: 1777891456

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891456 (main branch discovery), not current.

```diff
    contract TokenBridge (eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      sourceHashes.1:
-        "0x9ef484e431e7c68a8c882205b5bfa7b266f67c9c5423cf7ac480938a86c78c23"
+        "0x9980be97cab8f3dd79332a9be0ed66420c1170262dff641eabaf803f137140b1"
    }
```

```diff
    contract PlonkVerifierFull (eth:0x0D0f070386edC441A63fB8FAe8FB937Bbd88c5Cb) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x9b55def99da5eeaf99eb27a930f5bf9d2b6ed2a2922160dc86392354d74186a6"
+        "0x180040d76cf1ef0b9c2587fabd541095ee5b3ff72a334bd4c25e818ffa85d80a"
    }
```

```diff
    contract PlonkVerifierFull (eth:0x218C3339ff3fea595c02Ac31Ca8A782f5028C4dc) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x7ab788a440162efc35a7039c3e15ea987e376bbf99d4f58bba72caf376914e99"
+        "0x691eadb19ab093ff1d8d4aaba79c0c056580ed53b4f399896da767a43907d2a0"
    }
```

```diff
    contract BridgedToken (eth:0x36f274C1C197F277EA3C57859729398FCc8a3763) [linea/BridgedToken] {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      sourceHashes.0:
-        "0x8a6c3f5b047664111c8f981a4cb5d8a79c5652771665343ffdd15ae64fa253bf"
+        "0x19cff41e35081bc695b8c401d8e37e9efb9cf310df4afda87f5054b2a4f42077"
    }
```

```diff
    contract LidoStVaultYieldProvider (eth:0x486D8cADc10489B30b64c890aEc747F1220eEEC3) [linea/LidoStakingVaultYieldProvider] {
    +++ description: None
      sourceHashes.0:
-        "0x7ee148e011c8bede6032fd936b398fc91310895ff79d18c8da7c538e1dd75140"
+        "0x2175bed044eb0a1c87005be4bea72f81fdbca7c576d10074b7bec17cf3c2756a"
    }
```

```diff
    contract L1USDCBridge (eth:0x504A330327A089d8364C4ab3811Ee26976d388ce) [linea/L1USDCBridge] {
    +++ description: L1 side of the old and now unused USDC bridge.
      sourceHashes.1:
-        "0xf678573abd85e88b327027262fe80c5008f18138d6f2a4b3558ccf78d535c94f"
+        "0x673a81c99ead8d79104152557dcada94e507d46f1dffa85cf2ea9ab55d1aecfd"
    }
```

```diff
    contract Delay (eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436) [gnosisSafeModules/ZodiacDelay] {
    +++ description: A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 3mo, if registered as a module there.
      sourceHashes.0:
-        "0x6fa89ecef1d104e0b7fd7adc29f3bbfbd1a0fb71fe67422181d1201980ec2d56"
+        "0x82210f5bd49b39905e4835b6f5c65d3c4d3bcee3e32908336aaa936dd0cf4190"
    }
```

```diff
    contract Linea Security Council (eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract UpgradeableBeacon (eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
      sourceHashes.0:
-        "0x02777a2575f23718a66224f10ac65db704c8c844f66d08dd5f9afd58b869f133"
+        "0xd9cf0eec93e95085d5fac84bb3d87285b88caaf45ae89a67943a17d1f76cc73a"
    }
```

```diff
    contract Linea Multisig 2 (eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) [linea/LineaRollup_NativeYield_v7_1] {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
      sourceHashes.1:
-        "0xc79888514ff3b0780c3947bdc52c7fb27664029407ec70360023b494f725f7b3"
+        "0x61e0da7291b49dc345bdfe09390ff5f67c0d1ad182602ba2b4c238eb023dda50"
    }
```

```diff
    contract Safe (eth:0xD6481cC92eD746EbC679788654723Ce49D45EbeA) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract Timelock (eth:0xd6B95c960779c72B8C6752119849318E5d550574) [global/Timelock] {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      sourceHashes.0:
-        "0xaf04cf94ef4bf759d6466fa262a5e8e54f6d5c9652286fe5d71c9a904de27e5c"
+        "0x3f348a2aad587f26daad2b7e934dd869eb41fc1c07fc27a5c11d4c0ce80c18f7"
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) [linea/YieldManager] {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
      sourceHashes.1:
-        "0xc3427bd2db97b44ddfb965b33a9835e0a46de0edee605a4400e662e0e099e9f8"
+        "0xc1b68783dd333a6fd0c6fd3dedc61e2e561eda412bd31cf5c85d144bc50da857"
    }
```

```diff
    contract TokenBridge (linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) [linea/L1TokenBridge_v1_1] {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      sourceHashes.1:
-        "0x9ef484e431e7c68a8c882205b5bfa7b266f67c9c5423cf7ac480938a86c78c23"
+        "0x9980be97cab8f3dd79332a9be0ed66420c1170262dff641eabaf803f137140b1"
    }
```

```diff
    contract L2Roles (linea:0x3886a948eA7b4053312c3aE31a13776144aA6239) [linea/L2Roles] {
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
      sourceHashes.0:
-        "0xd525e4c8c7b277954ecc3d7968759765db786739ef557a1e96711e5829dfc907"
+        "0x194f2bead2718a73472e2c0ab16dd358c890893f490ffeed84433f7a05b92c6a"
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) [linea/L2MessageService_v1_0] {
    +++ description: None
      sourceHashes.1:
-        "0x6239c25539f3ab00e89f637a6f0c8c125ada5ac83bb623a815236dfa315e293c"
+        "0x56a0fcd479f6728490feadda405a466779d6640c892dbf6e6120f159015b07a9"
    }
```

```diff
    contract L2USDCBridge (linea:0xA2Ee6Fce4ACB62D95448729cDb781e3BEb62504A) [linea/OldL2USDCBridge] {
    +++ description: L2 side of the old and now unused USDC bridge.
      sourceHashes.1:
-        "0xada2bd06bab20673a23b4757fbbceab4ffc5b705f52244de79d7b7442916fe4d"
+        "0xaa510e8f499f8381646bf3323377e5110d00f9b5481678fb070807d398212aaa"
    }
```

```diff
    contract Linea Multisig 4 (linea:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x618c83d2fbbe19fd6f2d6ee6ee79a60e6206e48bf361eaf4812e1c1fc14b4527"
+        "0x076f4dffc7979344d7d248e876b1a947d75ebdf18b5746e3e2305d62eab1ab05"
    }
```

```diff
    contract L2Timelock (linea:0xc808BfCBeD34D90fa9579CAa664e67B9A03C56ca) [global/Timelock] {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      sourceHashes.0:
-        "0xaf04cf94ef4bf759d6466fa262a5e8e54f6d5c9652286fe5d71c9a904de27e5c"
+        "0x3f348a2aad587f26daad2b7e934dd869eb41fc1c07fc27a5c11d4c0ce80c18f7"
    }
```

```diff
    contract LineaVoyageXP (linea:0xd83af4fbD77f3AB65C3B1Dc4B38D7e67AEcf599A) [linea/LineaVoyageXP] {
    +++ description: Voyage XP tokens are non-transferrable, soulbound tokens that are distributed to recognize the community’s contribution toward the growth of the Linea ecosystem.
      sourceHashes.0:
-        "0x27c154755b817aa7f568ee6f2c163f981b6af18c0c3a1708d6a79932467ff12c"
+        "0xbfb28171d4e8e4c64903b1346a9b3c975d6f9828af32a529b01cbadf28a8556d"
    }
```

```diff
    contract BridgedToken (linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF) [linea/BridgedToken] {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      sourceHashes.0:
-        "0x8a6c3f5b047664111c8f981a4cb5d8a79c5652771665343ffdd15ae64fa253bf"
+        "0x19cff41e35081bc695b8c401d8e37e9efb9cf310df4afda87f5054b2a4f42077"
    }
```

```diff
    contract UpgradeableBeacon (linea:0xE798695d2e78f7caeb5BbF3385433959324c02c0) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF. Beacon proxy contracts pointing to this beacon will all use its implementation.
      sourceHashes.0:
-        "0x02777a2575f23718a66224f10ac65db704c8c844f66d08dd5f9afd58b869f133"
+        "0xd9cf0eec93e95085d5fac84bb3d87285b88caaf45ae89a67943a17d1f76cc73a"
    }
```

```diff
    contract Linea Multisig 3 (linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x618c83d2fbbe19fd6f2d6ee6ee79a60e6206e48bf361eaf4812e1c1fc14b4527"
+        "0x076f4dffc7979344d7d248e876b1a947d75ebdf18b5746e3e2305d62eab1ab05"
    }
```

Generated with discovered.json: 0x3f70be671f4e4b30b6e4af44fbe4e9abb23e0f90

# Diff at Tue, 05 May 2026 10:22:22 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777891456
- current timestamp: 1777891456

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891456 (main branch discovery), not current.

```diff
    contract TokenBridge (eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract PlonkVerifierFull (eth:0x0D0f070386edC441A63fB8FAe8FB937Bbd88c5Cb) {
    +++ description: None
      deployerAddress:
+        "eth:0x89F1668D215Bb5839A0A7a1A4619b1541258388c"
    }
```

```diff
    contract PlonkVerifierFull (eth:0x218C3339ff3fea595c02Ac31Ca8A782f5028C4dc) {
    +++ description: None
      deployerAddress:
+        "eth:0x89F1668D215Bb5839A0A7a1A4619b1541258388c"
    }
```

```diff
    contract CallForwardingProxy (eth:0x3697bD0bC6C050135b8321F989a5316eACbF367D) {
    +++ description: A public proxy contract forwarding calls to a predefined target contract (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address.
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract BridgedToken (eth:0x36f274C1C197F277EA3C57859729398FCc8a3763) {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract ProxyAdmin (eth:0x41fAD3Df1B07B647D120D055259E474fE8046eb5) {
    +++ description: None
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract LidoStVaultYieldProvider (eth:0x486D8cADc10489B30b64c890aEc747F1220eEEC3) {
    +++ description: None
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract L1USDCBridge (eth:0x504A330327A089d8364C4ab3811Ee26976d388ce) {
    +++ description: L1 side of the old and now unused USDC bridge.
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract Delay (eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436) {
    +++ description: A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 3mo, if registered as a module there.
      deployerAddress:
+        "eth:0x3acC729EdE75355EDab57aB82bEb32011cB1B079"
    }
```

```diff
    contract Linea Security Council (eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract UpgradeableBeacon (eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB) {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract Linea Multisig 2 (eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) {
    +++ description: None
      deployerAddress:
+        "eth:0x12d674b7eCc0302977E956Cd2d5AC8D030fdbea9"
    }
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract Safe (eth:0xD6481cC92eD746EbC679788654723Ce49D45EbeA) {
    +++ description: None
      deployerAddress:
+        "eth:0x73d8e9e5D4EF80153d6e7662572479567a89C0Da"
    }
```

```diff
    contract Timelock (eth:0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract ProxyAdmin (eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) {
    +++ description: None
      deployerAddress:
+        "eth:0x6dD3120E329dC5FaA3d2Cf65705Ef4f6486F65F7"
    }
```

```diff
    contract ProxyAdmin (linea:0x1E1f6F22f97b4a7522D8B62e983953639239774E) {
    +++ description: None
      deployerAddress:
+        "linea:0x49ee40140E522651744e1C27828c76eE92802833"
    }
```

```diff
    contract TokenBridge (linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      deployerAddress:
+        "linea:0x49ee40140E522651744e1C27828c76eE92802833"
    }
```

```diff
    contract L2Roles (linea:0x3886a948eA7b4053312c3aE31a13776144aA6239) {
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
      deployerAddress:
+        "linea:0x12d674b7eCc0302977E956Cd2d5AC8D030fdbea9"
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) {
    +++ description: None
      deployerAddress:
+        "linea:0x49ee40140E522651744e1C27828c76eE92802833"
    }
```

```diff
    contract L2USDCBridge (linea:0xA2Ee6Fce4ACB62D95448729cDb781e3BEb62504A) {
    +++ description: L2 side of the old and now unused USDC bridge.
      deployerAddress:
+        "linea:0x49ee40140E522651744e1C27828c76eE92802833"
    }
```

```diff
    contract Linea Multisig 4 (linea:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) {
    +++ description: None
      deployerAddress:
+        "linea:0x3acC729EdE75355EDab57aB82bEb32011cB1B079"
    }
```

```diff
    contract L2Timelock (linea:0xc808BfCBeD34D90fa9579CAa664e67B9A03C56ca) {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      deployerAddress:
+        "linea:0xF06B7BD371e46e96DF807d45ED1298BeeE8894BA"
    }
```

```diff
    contract ProxyAdmin (linea:0xcB04d0AD0D3ceA5aEc1B480957Ddb20CA47EA30c) {
    +++ description: None
      deployerAddress:
+        "linea:0x49ee40140E522651744e1C27828c76eE92802833"
    }
```

```diff
    contract LineaVoyageXP (linea:0xd83af4fbD77f3AB65C3B1Dc4B38D7e67AEcf599A) {
    +++ description: Voyage XP tokens are non-transferrable, soulbound tokens that are distributed to recognize the community’s contribution toward the growth of the Linea ecosystem.
      deployerAddress:
+        "linea:0x49ee40140E522651744e1C27828c76eE92802833"
    }
```

```diff
    contract BridgedToken (linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF) {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      deployerAddress:
+        "linea:0x49ee40140E522651744e1C27828c76eE92802833"
    }
```

```diff
    contract UpgradeableBeacon (linea:0xE798695d2e78f7caeb5BbF3385433959324c02c0) {
    +++ description: A beacon with an upgradeable implementation currently set as linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF. Beacon proxy contracts pointing to this beacon will all use its implementation.
      deployerAddress:
+        "linea:0x49ee40140E522651744e1C27828c76eE92802833"
    }
```

```diff
    contract Linea Multisig 3 (linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD) {
    +++ description: None
      deployerAddress:
+        "linea:0xF06B7BD371e46e96DF807d45ED1298BeeE8894BA"
    }
```

Generated with discovered.json: 0x5117362d8a1234754fcb2fb0073af49d675ba664

# Diff at Mon, 04 May 2026 10:46:10 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@49e04c9893b7bab5ccd06ae4d7a23fa1d10918a8 block: 1776857404
- current timestamp: 1777891456

## Description

Upgraded Linea SC to Safe v1.4.1: https://github.com/safe-fndn/safe-smart-account/blob/release/v1.4.1/contracts/Safe.sol, upgraded Linea Multisig 3 to SafeL2 v1.4.1: https://github.com/safe-fndn/safe-smart-account/blob/release/v1.4.1/contracts/SafeL2.sol.

Adjusted `targetWithdrawalReservePercentageBps` yield parameter, reduced the total amount of ether that can leave L2MessageService on Linea L2 per day.

## Watched changes

```diff
    contract Linea Security Council (eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
      values.$implementation:
-        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.1:
-        "eth:0x497515578b0BE54d2f0f32cF3F08B85Bf8cEB6aB"
+        "eth:0xD6481cC92eD746EbC679788654723Ce49D45EbeA"
      values.$members.7:
-        "eth:0x99234cd9B532F30538ac797D33c212e3B69Fd087"
+        "eth:0x0F4df4939a6B126a088A40B4Bbf9F30337ACBFE4"
      values.VERSION:
-        "1.3.0"
+        "1.4.1"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
+++ description: Value relative to TVS, part of the computation of target rollup ETH reserve.
      values.targetWithdrawalReservePercentageBps:
-        9980
+        9888
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) {
    +++ description: None
+++ description: The cap on the total amount of ether that can leave the contract via L1 -> L2 message claims per period given by periodInSeconds.
      values.limitInWei:
-        "24000000000000000000000"
+        "8000000000000000000000"
    }
```

```diff
    contract Linea Multisig 3 (linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD) {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0x618c83d2fbbe19fd6f2d6ee6ee79a60e6206e48bf361eaf4812e1c1fc14b4527"
      values.$implementation:
-        "linea:0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
+        "linea:0x29fcB43b46531BcA003ddC8FCB67FFE91900C762"
      values.$members.2:
-        "linea:0x497515578b0BE54d2f0f32cF3F08B85Bf8cEB6aB"
+        "linea:0xD6481cC92eD746EbC679788654723Ce49D45EbeA"
      values.$members.8:
-        "linea:0x99234cd9B532F30538ac797D33c212e3B69Fd087"
+        "linea:0x0F4df4939a6B126a088A40B4Bbf9F30337ACBFE4"
      values.VERSION:
-        "1.3.0"
+        "1.4.1"
      implementationNames.linea:0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
-        "GnosisSafeL2"
      implementationNames.linea:0x29fcB43b46531BcA003ddC8FCB67FFE91900C762:
+        "SafeL2"
    }
```

```diff
+   Status: CREATED
    contract Safe (eth:0xD6481cC92eD746EbC679788654723Ce49D45EbeA)
    +++ description: None
```

## Source code changes

```diff
.../Linea Multisig 3/SafeL2.sol}                   |  878 ++++++++------
 .../Linea Security Council/Safe.sol}               |  848 ++++++++------
 .../src/projects/linea/.flat/Safe/Safe.sol         | 1216 ++++++++++++++++++++
 .../src/projects/linea/.flat/Safe/SafeProxy.p.sol  |   42 +
 4 files changed, 2305 insertions(+), 679 deletions(-)
```

Generated with discovered.json: 0x343660c1cc7a486664c9920e1cb08bee3338a34b

# Diff at Wed, 22 Apr 2026 11:31:09 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@f66126aa8fe736c462a5f9a4879a81733bce88d9 block: 1776683677
- current timestamp: 1776857404

## Description

Prover upgraded to the new version. I have regenerated it from the sources.

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierMainnetFull (eth:0xC83ed08E2262fBa264D528C749c051f8fC526897)
    +++ description: None
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
+++ description: The cap on the total amount of ether that can leave rollup contract via L2 -> L1 message claims per period given by periodInSeconds.
      values.limitInWei:
-        "30000000000000000000000"
+        "10000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.0:
-        "eth:0xC83ed08E2262fBa264D528C749c051f8fC526897"
+        "eth:0x218C3339ff3fea595c02Ac31Ca8A782f5028C4dc"
    }
```

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
+++ description: Value relative to TVS, part of the computation of target rollup ETH reserve.
      values.targetWithdrawalReservePercentageBps:
-        9985
+        9980
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierFull (eth:0x218C3339ff3fea595c02Ac31Ca8A782f5028C4dc)
    +++ description: None
```

## Source code changes

```diff
...0x0D0f070386edC441A63fB8FAe8FB937Bbd88c5Cb.sol} |   0
 ...0x218C3339ff3fea595c02Ac31Ca8A782f5028C4dc.sol} | 812 ++++++++++++++++++++-
 2 files changed, 789 insertions(+), 23 deletions(-)
```

Generated with discovered.json: 0x730e83d95d7679b2f415665fe0a4954bc6241507

# Diff at Mon, 20 Apr 2026 14:15:07 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@d9425d72430f52ecfaaa73cd408cc555f17ba016 block: 1775561168
- current timestamp: 1776683677

## Description

Added Lido yield provider for Linea native yield. Currently there is total of 1 ETH (exactly) deployed via Lido Yield Provider, the contracts are fully ready for wider usage of the yield feature.

## Watched changes

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
      values.yieldProviderByIndex.0:
+        "eth:0x486D8cADc10489B30b64c890aEc747F1220eEEC3"
+++ severity: HIGH
      values.yieldProviderCount:
-        0
+        1
    }
```

```diff
+   Status: CREATED
    contract LidoStVaultYieldProvider (eth:0x486D8cADc10489B30b64c890aEc747F1220eEEC3)
    +++ description: None
```

## Source code changes

```diff
.../linea/.flat/LidoStVaultYieldProvider.sol       | 938 +++++++++++++++++++++
 1 file changed, 938 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775561168 (main branch discovery), not current.

```diff
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94) {
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
      values.yieldProviderByIndex:
+        []
    }
```

Generated with discovered.json: 0x506dc6dc6e784aeda0696c193e708085ac60a85a

# Diff at Tue, 07 Apr 2026 11:27:14 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@6939c1061ac26e2572f4c6c6aafc9329a8ef2113 block: 1775037483
- current timestamp: 1775561168

## Description

Updated Type 1 verifier to a new version. Chain config is the same as the previous verifier.

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierFull (eth:0x1442833180e253844897339aFb5800c797547987)
    +++ description: None
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.1:
-        "eth:0x1442833180e253844897339aFb5800c797547987"
+        "eth:0x0D0f070386edC441A63fB8FAe8FB937Bbd88c5Cb"
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierFull (eth:0x0D0f070386edC441A63fB8FAe8FB937Bbd88c5Cb)
    +++ description: None
```

## Source code changes

```diff
.../linea/{.flat@1775037483 => .flat}/PlonkVerifierFull.sol       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x495e92b69516d7f7ce306b27fbc4565c1972eaeb

# Diff at Thu, 02 Apr 2026 11:09:54 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@5445bef09c974966a397a84d1af27e8a50f5ae3e block: 1774434780
- current timestamp: 1775037483

## Description

Upgraded Rollup contract: https://disco.l2beat.com/diff/eth:0x04728BF704a716C26F9EF4085013b760AC885631/eth:0xE68697690E8ff196A6aBB3E1385156D87Df85332. Changes:

- SC can pause indefinitely now, other entities for 48 hours with a 48 hour cooldown afterwards.
- Refactored Fallback Operator to Liveness Recovery Operator address that gets OPERATOR_ROLE after 6 months of non-finalization.
- Refactored querying shnarf (blob commitment) existence into a separate interface.
- Added chain configuration to verifier smart contract.
- Refactored transient storage and calling keccak.

Also upgraded TokenBridge contract (on L1 and L2): https://disco.l2beat.com/diff/eth:0x2B6A2F8880220a66DfB9059FCB76F7dB54104a34/eth:0xF0e003F0dE2d583Ae28FA8cBF66aa096CdAce3ff and L2MessageService on L2 (https://disco.l2beat.com/diff/linea:0x05d43713B7E333d2D54be65cE3b5F3698aB960Fd/linea:0x9976fD7edDb78156a002DE74c9158E884702273d) They have similar changes:

- SC can pause indefinitely now, other entities for 48 hours with a 48 hour cooldown afterwards.
- Refactored transient storage and calling keccak.

## Watched changes

```diff
    contract TokenBridge (eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      template:
-        "linea/L1TokenBridge"
+        "linea/L1TokenBridge_v1_1"
      sourceHashes.1:
-        "0x49bdbe79d2cc9cefee03245e4b48260f4a71e7976af51741005758e7236d687d"
+        "0x9ef484e431e7c68a8c882205b5bfa7b266f67c9c5423cf7ac480938a86c78c23"
      values.$implementation:
-        "eth:0x2B6A2F8880220a66DfB9059FCB76F7dB54104a34"
+        "eth:0xF0e003F0dE2d583Ae28FA8cBF66aa096CdAce3ff"
      values.$pastUpgrades.3:
+        ["2026-03-31T15:26:47.000Z","0x2956910285297bc330ad8b1e31f6dd7866e58c26164fe126f09a44df6a65ce9b",["eth:0xF0e003F0dE2d583Ae28FA8cBF66aa096CdAce3ff"]]
      values.$upgradeCount:
-        3
+        4
      values.accessControl.PAUSE_ALL_ROLE.members.1:
+        "eth:0x2532bfdc9Ba58B13358A9C5C05136d6938Bc42d0"
      values.accessControl.SET_REMOTE_TOKENBRIDGE_ROLE:
-        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.0xbf094fe3c005c553ff0d33c7dff9d1273add12fb3f258b992f8d36224dd35b24:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.SECURITY_COUNCIL_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.allPausers.1:
+        "eth:0x2532bfdc9Ba58B13358A9C5C05136d6938Bc42d0"
      values.CONTRACT_VERSION:
-        "1.0"
+        "1.1"
      values.isPaused_BLOB_SUBMISSION:
-        false
      values.isPaused_CALLDATA_SUBMISSION:
-        false
      values.remoteTokenBridgeSetters:
-        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.SET_REMOTE_TOKENBRIDGE_ROLE:
-        "0xbf094fe3c005c553ff0d33c7dff9d1273add12fb3f258b992f8d36224dd35b24"
      values.COOLDOWN_DURATION:
+        172800
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_REPORTING:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_STAKING:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_UNSTAKING:
+        false
+++ severity: HIGH
      values.isPaused_STATE_DATA_SUBMISSION:
+        false
+++ description: Timestamp until which non security council entities can't pause the rollup.
+++ severity: HIGH
      values.nonSecurityCouncilCooldownEnd:
+        0
      values.PAUSE_DURATION:
+        172800
      values.SECURITY_COUNCIL_ROLE:
+        "0x1453a531db80c85f2d944d498709d84959bc5bf839eefe9acb784571e5a32118"
      errors:
-        {"@template":"Processing error occurred."}
      fieldMeta.isPaused_BLOB_SUBMISSION:
-        {"severity":"HIGH"}
      fieldMeta.isPaused_CALLDATA_SUBMISSION:
-        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_STAKING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_UNSTAKING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_REPORTING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_STATE_DATA_SUBMISSION:
+        {"severity":"HIGH"}
      fieldMeta.nonSecurityCouncilCooldownEnd:
+        {"severity":"HIGH","description":"Timestamp until which non security council entities can't pause the rollup."}
      implementationNames.eth:0x2B6A2F8880220a66DfB9059FCB76F7dB54104a34:
-        "TokenBridge"
      implementationNames.eth:0xF0e003F0dE2d583Ae28FA8cBF66aa096CdAce3ff:
+        "TokenBridge"
    }
```

```diff
    contract CallForwardingProxy (eth:0x3697bD0bC6C050135b8321F989a5316eACbF367D) {
    +++ description: A public proxy contract forwarding calls to a predefined target contract (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address.
      receivedPermissions.0.role:
-        ".fallbackOperator"
+        ".livenessRecoveryOperator"
    }
```

```diff
-   Status: DELETED
    contract PlonkVerifierMainnetFull (eth:0x66355689a9f067eeb9dc9d899E4192676988279C)
    +++ description: None
```

```diff
    contract Linea Security Council (eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      receivedPermissions.10:
-        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can set the contract that is recognized to be the token bridge contract on the other side.","role":".remoteTokenBridgeSetters"}
      receivedPermissions.17:
+        {"permission":"interact","from":"eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F","description":"pause the rollup for 2d, followed by 2d cooldown, during which the rollup cannot be paused, except by the Security Council.","role":".pauseAllAC"}
      receivedPermissions.18:
+        {"permission":"interact","from":"eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F","description":"pause the rollup indefinitely.","role":".securityCouncilAC"}
    }
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
      template:
-        "linea/LineaRollup_NativeYield"
+        "linea/LineaRollup_NativeYield_v7_1"
      sourceHashes.1:
-        "0x7f1b1a08526c142b2843c2e0d1fb7d8511f9fe0da9001aa980e58eea6ddd3fb1"
+        "0xc79888514ff3b0780c3947bdc52c7fb27664029407ec70360023b494f725f7b3"
      values.$implementation:
-        "eth:0x04728BF704a716C26F9EF4085013b760AC885631"
+        "eth:0xE68697690E8ff196A6aBB3E1385156D87Df85332"
      values.$pastUpgrades.10:
+        ["2026-03-31T15:26:47.000Z","0x2956910285297bc330ad8b1e31f6dd7866e58c26164fe126f09a44df6a65ce9b",["eth:0xE68697690E8ff196A6aBB3E1385156D87Df85332"]]
      values.$upgradeCount:
-        10
+        11
      values.accessControl.PAUSE_ALL_ROLE.members.1:
+        "eth:0x2532bfdc9Ba58B13358A9C5C05136d6938Bc42d0"
      values.accessControl.PAUSE_BLOB_SUBMISSION_ROLE:
-        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.UNPAUSE_BLOB_SUBMISSION_ROLE:
-        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.0x67c2dca7476ee0fe1dd3cba13428c6760bfe2599a6dfe26a9ad7ef27317c6e77:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.0xe4831f9e4316ac2c65117d1f602fbf56d38128a9973d5e3fdbc5b77265c18d40:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.SECURITY_COUNCIL_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.PAUSE_STATE_DATA_SUBMISSION_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.UNPAUSE_STATE_DATA_SUBMISSION_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.CONTRACT_VERSION:
-        "7.0"
+        "7.1"
      values.fallbackOperator:
-        "eth:0x3697bD0bC6C050135b8321F989a5316eACbF367D"
      values.isPaused_BLOB_SUBMISSION:
-        false
      values.isPaused_CALLDATA_SUBMISSION:
-        false
      values.PAUSE_BLOB_SUBMISSION_ROLE:
-        "0x67c2dca7476ee0fe1dd3cba13428c6760bfe2599a6dfe26a9ad7ef27317c6e77"
      values.UNPAUSE_BLOB_SUBMISSION_ROLE:
-        "0xe4831f9e4316ac2c65117d1f602fbf56d38128a9973d5e3fdbc5b77265c18d40"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.1:
-        "eth:0x66355689a9f067eeb9dc9d899E4192676988279C"
+        "eth:0x1442833180e253844897339aFb5800c797547987"
      values.COOLDOWN_DURATION:
+        172800
+++ description: The duration of pausing cooldown period, for which rollup could not be paused after a previous pause. SC can always pause indefinitely.
      values.COOLDOWN_DURATION_fmt:
+        "2d"
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_REPORTING:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_STAKING:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_UNSTAKING:
+        false
+++ severity: HIGH
      values.isPaused_STATE_DATA_SUBMISSION:
+        false
+++ severity: HIGH
      values.livenessRecoveryOperator:
+        "eth:0x3697bD0bC6C050135b8321F989a5316eACbF367D"
+++ description: Timestamp until which non security council entities can't pause the rollup.
+++ severity: HIGH
      values.nonSecurityCouncilCooldownEnd:
+        0
      values.PAUSE_DURATION:
+        172800
      values.PAUSE_STATE_DATA_SUBMISSION_ROLE:
+        "0x21aba2dd4535739d4ca4cddb3c024036bfcc88cfce067cb0847e7ad0f9cfaa55"
      values.pauseAllAC:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3","eth:0x2532bfdc9Ba58B13358A9C5C05136d6938Bc42d0"]
+++ description: The duration of the rate limit window over which the withdrawal amounts are accumulated.
      values.pauseDuration_fmt:
+        "2d"
      values.SECURITY_COUNCIL_ROLE:
+        "0x1453a531db80c85f2d944d498709d84959bc5bf839eefe9acb784571e5a32118"
      values.securityCouncilAC:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
+++ description: Smart contract that attests existence of blob commitments (shnarfs).
+++ severity: HIGH
      values.shnarfProvider:
+        "eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      values.UNPAUSE_STATE_DATA_SUBMISSION_ROLE:
+        "0x4df33217c89b6f12af38ba46035cb312b5e88de78d22279286830fe079b642cd"
      fieldMeta.isPaused_BLOB_SUBMISSION:
-        {"severity":"HIGH"}
      fieldMeta.isPaused_CALLDATA_SUBMISSION:
-        {"severity":"HIGH"}
      fieldMeta.periodInSeconds:
-        {"description":"The duration of the rate limit window over which the withdrawal amounts are accumulated."}
      fieldMeta.livenessRecoveryOperator:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_STAKING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_UNSTAKING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_REPORTING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_STATE_DATA_SUBMISSION:
+        {"severity":"HIGH"}
      fieldMeta.pauseDuration_fmt:
+        {"description":"The duration of the rate limit window over which the withdrawal amounts are accumulated."}
      fieldMeta.COOLDOWN_DURATION_fmt:
+        {"description":"The duration of pausing cooldown period, for which rollup could not be paused after a previous pause. SC can always pause indefinitely."}
      fieldMeta.shnarfProvider:
+        {"severity":"HIGH","description":"Smart contract that attests existence of blob commitments (shnarfs)."}
      fieldMeta.nonSecurityCouncilCooldownEnd:
+        {"severity":"HIGH","description":"Timestamp until which non security council entities can't pause the rollup."}
      implementationNames.eth:0x04728BF704a716C26F9EF4085013b760AC885631:
-        "LineaRollup"
      implementationNames.eth:0xE68697690E8ff196A6aBB3E1385156D87Df85332:
+        "LineaRollup"
    }
```

```diff
    contract TokenBridge (linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      template:
-        "linea/L1TokenBridge"
+        "linea/L1TokenBridge_v1_1"
      sourceHashes.1:
-        "0x49bdbe79d2cc9cefee03245e4b48260f4a71e7976af51741005758e7236d687d"
+        "0x9ef484e431e7c68a8c882205b5bfa7b266f67c9c5423cf7ac480938a86c78c23"
      values.$implementation:
-        "linea:0xD90ed3D4f9d11262d3D346a4369058d5B3777137"
+        "linea:0x4a496167F187A97379e763f693A499cE1182848b"
      values.$pastUpgrades.3:
+        ["2026-03-31T15:28:55.000Z","0xee1773eabf52589c20884aceed118949ea8e03afc7bfd1df008206d2d69e1b01",["linea:0x4a496167F187A97379e763f693A499cE1182848b"]]
      values.$upgradeCount:
-        3
+        4
      values.accessControl.PAUSE_ALL_ROLE.members.1:
+        "linea:0x2532bfdc9Ba58B13358A9C5C05136d6938Bc42d0"
      values.accessControl.SET_REMOTE_TOKENBRIDGE_ROLE:
-        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD"]}
      values.accessControl.0xbf094fe3c005c553ff0d33c7dff9d1273add12fb3f258b992f8d36224dd35b24:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD"]}
      values.accessControl.SECURITY_COUNCIL_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD"]}
      values.allPausers.1:
+        "linea:0x2532bfdc9Ba58B13358A9C5C05136d6938Bc42d0"
      values.CONTRACT_VERSION:
-        "1.0"
+        "1.1"
      values.isPaused_BLOB_SUBMISSION:
-        false
      values.isPaused_CALLDATA_SUBMISSION:
-        false
      values.remoteTokenBridgeSetters:
-        ["linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD"]
      values.SET_REMOTE_TOKENBRIDGE_ROLE:
-        "0xbf094fe3c005c553ff0d33c7dff9d1273add12fb3f258b992f8d36224dd35b24"
      values.COOLDOWN_DURATION:
+        172800
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_REPORTING:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_STAKING:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_UNSTAKING:
+        false
+++ severity: HIGH
      values.isPaused_STATE_DATA_SUBMISSION:
+        false
+++ description: Timestamp until which non security council entities can't pause the rollup.
+++ severity: HIGH
      values.nonSecurityCouncilCooldownEnd:
+        0
      values.PAUSE_DURATION:
+        172800
      values.SECURITY_COUNCIL_ROLE:
+        "0x1453a531db80c85f2d944d498709d84959bc5bf839eefe9acb784571e5a32118"
      errors:
-        {"@template":"Processing error occurred."}
      fieldMeta.isPaused_BLOB_SUBMISSION:
-        {"severity":"HIGH"}
      fieldMeta.isPaused_CALLDATA_SUBMISSION:
-        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_STAKING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_UNSTAKING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_REPORTING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_STATE_DATA_SUBMISSION:
+        {"severity":"HIGH"}
      fieldMeta.nonSecurityCouncilCooldownEnd:
+        {"severity":"HIGH","description":"Timestamp until which non security council entities can't pause the rollup."}
      implementationNames.linea:0xD90ed3D4f9d11262d3D346a4369058d5B3777137:
-        "TokenBridge"
      implementationNames.linea:0x4a496167F187A97379e763f693A499cE1182848b:
+        "TokenBridge"
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) {
    +++ description: None
      template:
-        "linea/L2MessageService"
+        "linea/L2MessageService_v1_0"
      sourceHashes.1:
-        "0x9436ff273e587ee919293672a7a5ba7bf371053a92565ee236a004932a5dda66"
+        "0x6239c25539f3ab00e89f637a6f0c8c125ada5ac83bb623a815236dfa315e293c"
      values.$implementation:
-        "linea:0x05d43713B7E333d2D54be65cE3b5F3698aB960Fd"
+        "linea:0x9976fD7edDb78156a002DE74c9158E884702273d"
      values.$pastUpgrades.6:
+        ["2026-03-31T15:28:55.000Z","0xee1773eabf52589c20884aceed118949ea8e03afc7bfd1df008206d2d69e1b01",["linea:0x9976fD7edDb78156a002DE74c9158E884702273d"]]
      values.$upgradeCount:
-        6
+        7
      values.accessControl.PAUSE_ALL_ROLE.members.1:
+        "linea:0x2532bfdc9Ba58B13358A9C5C05136d6938Bc42d0"
      values.accessControl.SECURITY_COUNCIL_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD"]}
+++ description: Value used to identify the crosschain caller during a crosschain call. It defaults to a inaccessible address outside of calls.
      values.sender:
-        "linea:0x00000000000000000000000000000000075BCd15"
+        "linea:0x0000000000000000000000000000000000000000"
      values.COOLDOWN_DURATION:
+        172800
+++ severity: HIGH
      values.isPaused_COMPLETE_TOKEN_BRIDGING:
+        false
+++ severity: HIGH
      values.isPaused_FINALIZATION:
+        false
+++ severity: HIGH
      values.isPaused_GENERAL:
+        false
+++ severity: HIGH
      values.isPaused_INITIATE_TOKEN_BRIDGING:
+        false
+++ severity: HIGH
      values.isPaused_L1_L2:
+        false
+++ severity: HIGH
      values.isPaused_L2_L1:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_REPORTING:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_STAKING:
+        false
+++ severity: HIGH
      values.isPaused_NATIVE_YIELD_UNSTAKING:
+        false
+++ severity: HIGH
      values.isPaused_STATE_DATA_SUBMISSION:
+        false
+++ description: Timestamp until which non security council entities can't pause the rollup.
+++ severity: HIGH
      values.nonSecurityCouncilCooldownEnd:
+        0
      values.PAUSE_DURATION:
+        172800
      values.SECURITY_COUNCIL_ROLE:
+        "0x1453a531db80c85f2d944d498709d84959bc5bf839eefe9acb784571e5a32118"
      fieldMeta.isPaused_GENERAL:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_L1_L2:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_L2_L1:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_FINALIZATION:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_INITIATE_TOKEN_BRIDGING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_COMPLETE_TOKEN_BRIDGING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_STAKING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_UNSTAKING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_PERMISSIONLESS_ACTIONS:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_NATIVE_YIELD_REPORTING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_STATE_DATA_SUBMISSION:
+        {"severity":"HIGH"}
      fieldMeta.nonSecurityCouncilCooldownEnd:
+        {"severity":"HIGH","description":"Timestamp until which non security council entities can't pause the rollup."}
      implementationNames.linea:0x05d43713B7E333d2D54be65cE3b5F3698aB960Fd:
-        "L2MessageService"
      implementationNames.linea:0x9976fD7edDb78156a002DE74c9158E884702273d:
+        "L2MessageService"
    }
```

```diff
    contract Linea Multisig 3 (linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD) {
    +++ description: None
      receivedPermissions.7:
-        {"permission":"interact","from":"linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9","description":"can set the contract that is recognized to be the token bridge contract on the other side.","role":".remoteTokenBridgeSetters"}
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierFull (eth:0x1442833180e253844897339aFb5800c797547987)
    +++ description: None
```

## Source code changes

```diff
.../L2MessageService/L2MessageService.sol          | 3300 +++++-----
 .../LineaRollup/LineaRollup.sol                    | 6309 ++++++++++----------
 .../PlonkVerifierFull.sol}                         |  812 ++-
 .../PlonkVerifierMainnetFull.sol}                  |    0
 .../TokenBridge.sol                                | 4048 +++++++------
 .../TokenBridge.sol                                | 4048 +++++++------
 6 files changed, 10201 insertions(+), 8316 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1774434780 (main branch discovery), not current.

```diff
    contract TokenBridge (eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      errors:
+        {"@template":"Processing error occurred."}
    }
```

```diff
    contract Linea Security Council (eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      name:
-        "Linea Multisig 1"
+        "Linea Security Council"
    }
```

```diff
    contract TokenBridge (linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      template:
-        "linea/L2TokenBridge"
+        "linea/L1TokenBridge"
      values.remoteSender:
-        "eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "linea:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      usedTypes.0.arg.prefix:
-        "eth"
+        "linea"
      errors:
+        {"@template":"Processing error occurred."}
    }
```

Generated with discovered.json: 0x817d94eae8ec263e258c9a10be21699d997f9cc0

# Diff at Wed, 25 Mar 2026 10:34:04 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@987d24ffeda681f8398eee54cc913598017a3226 block: 1774257638
- current timestamp: 1774434780

## Description

Updated the verifier (disabled old, added new).

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierMainnetFull (eth:0x8f8EC9608223C0b8D13238950c03F5D42ceeBb9b)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.1:
+        "eth:0x66355689a9f067eeb9dc9d899E4192676988279C"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.4:
-        "eth:0x8f8EC9608223C0b8D13238950c03F5D42ceeBb9b"
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (eth:0x66355689a9f067eeb9dc9d899E4192676988279C)
    +++ description: None
```

## Source code changes

```diff
...0x66355689a9f067eeb9dc9d899E4192676988279C.sol} | 368 +++++++++++----------
 1 file changed, 188 insertions(+), 180 deletions(-)
```

Generated with discovered.json: 0x3b9ccf6c03d08728a84fc2e798e0a72c008af0d2

# Diff at Mon, 23 Mar 2026 09:21:43 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@6e8ea0b2bd2cedfd977918617d444e8201fbb4ac block: 1772786430
- current timestamp: 1774257638

## Description

Updated the verifier (disabled old, added new).

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierMainnetFull (eth:0x814D80782aA8c508aBABE9C6956D8F1f90E5177a)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.0:
+        "eth:0xC83ed08E2262fBa264D528C749c051f8fC526897"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.3:
-        "eth:0x814D80782aA8c508aBABE9C6956D8F1f90E5177a"
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (eth:0xC83ed08E2262fBa264D528C749c051f8fC526897)
    +++ description: None
```

## Source code changes

```diff
...0xC83ed08E2262fBa264D528C749c051f8fC526897.sol} | 53 +++++++++++-----------
 1 file changed, 26 insertions(+), 27 deletions(-)
```

Generated with discovered.json: 0xe547286be9afb53810d664f1fc9defc8b98128c1

# Diff at Fri, 06 Mar 2026 08:41:36 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@464f5fa94dac665b855f973e6cbee143f2fbb4bd block: 1772533779
- current timestamp: 1772786430

## Description

Rotated L1 to L2 message settler (role on Linea L2).

## Watched changes

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) {
    +++ description: None
      values.accessControl.L1_L2_MESSAGE_SETTER_ROLE.members.0:
-        "linea:0xc1C6B09D1eB6fCA0fF3cA11027E5Bc4AeDb47F67"
+        "linea:0x2b0F9C76970975aec03784EFd763623757EF7652"
      values.l1l2MessageSetter.0:
-        "linea:0xc1C6B09D1eB6fCA0fF3cA11027E5Bc4AeDb47F67"
+        "linea:0x2b0F9C76970975aec03784EFd763623757EF7652"
    }
```

Generated with discovered.json: 0xba51707d98600208cf93084f406a51f922540191

# Diff at Wed, 04 Mar 2026 12:04:51 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@1f1cf4fcbeb4c2ad86765920452b33a7c90a15a5 block: 1765276326
- current timestamp: 1772533779

## Description

Upgraded LineaRollup contract to version 7 to add native ETH yield. 

Permissioned entities can now move ETH from the rollup contract into yield providers via YieldManager. Accrued interest is paid to users on L2. YieldManager sets minimal and target reserve values. If ETH reserves are below the minimal value, users can permissionlessly replenish the reserve up to target by unstaking. 

Diff for LineaRollup: https://disco.l2beat.com/diff/eth:0x07ddce60658A61dc1732Cacf2220FcE4A01C49B0/eth:0x04728BF704a716C26F9EF4085013b760AC885631.

Also, removed Safe Zodiac roles on L1.

## Watched changes

```diff
    contract Linea Multisig 1 (eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      values.GnosisSafe_modules.0:
-        "eth:0xF24f1DC519d88246809B660eb56D94048575d083"
      receivedPermissions.18:
+        {"permission":"interact","from":"eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F","description":"send ETH from the rollup bridge to the YieldManager.","role":".ethStakerAC"}
      receivedPermissions.19:
+        {"permission":"interact","from":"eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F","description":"set the address of the yield manager contract that receives ETH from rollup bridge.","role":".yieldManagerSetterAC"}
      receivedPermissions.25:
+        {"permission":"interact","from":"eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94","description":"manage native yield staking: modify reserve parameters, set yield pools, set yield receiver addresses.","role":".yieldStakingManagerAC"}
      receivedPermissions.26:
+        {"permission":"interact","from":"eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94","description":"operate native yield staking: stake and unstake, collect yield, pause and unpause, ossify yield managers.","role":".yieldStakingOperatorAC"}
      receivedPermissions.30:
+        {"permission":"upgrade","from":"eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94","role":"admin","via":[{"address":"eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"eth:0xd6B95c960779c72B8C6752119849318E5d550574"}]}
    }
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol.
      template:
-        "linea/LineaRollup"
+        "linea/LineaRollup_NativeYield"
      sourceHashes.1:
-        "0xd9038151917d14b4d25257789abe9a10cecf3a5b4c0c2520860ce1338757ceff"
+        "0x7f1b1a08526c142b2843c2e0d1fb7d8511f9fe0da9001aa980e58eea6ddd3fb1"
      description:
-        "The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2."
+        "The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2. ETH deployed to the rollup contract can be transfered to a yield protocol."
      values.$implementation:
-        "eth:0x07ddce60658A61dc1732Cacf2220FcE4A01C49B0"
+        "eth:0x04728BF704a716C26F9EF4085013b760AC885631"
      values.$pastUpgrades.9:
+        ["2026-03-01T14:25:35.000Z","0xac24732952f9eea514ba28030218267575bb42dd5f713dab7c29f3d330086d8f",["eth:0x04728BF704a716C26F9EF4085013b760AC885631"]]
      values.$upgradeCount:
-        9
+        10
      values.accessControl.SET_YIELD_MANAGER_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.YIELD_PROVIDER_STAKING_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3","eth:0xcEE1f08Bcae342E950e88c209F7e6327ABB6d448"]}
      values.accessControl.PAUSE_NATIVE_YIELD_STAKING_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.UNPAUSE_NATIVE_YIELD_STAKING_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.CONTRACT_VERSION:
-        "6.0"
+        "7.0"
      values.GENESIS_SHNARF:
-        "0x47452a1b9ebadfe02bdd02f580fa1eba17680d57eec968a591644d05d78ee84f"
      values.ethStakerAC:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3","eth:0xcEE1f08Bcae342E950e88c209F7e6327ABB6d448"]
      values.isWithdrawLSTAllowed:
+        false
      values.PAUSE_NATIVE_YIELD_STAKING_ROLE:
+        "0xcc10d6eec3c757d645e27b3f3001a3ba52f692da0bce25fabf58c6ecaf376450"
      values.SET_YIELD_MANAGER_ROLE:
+        "0x76ef52a5344b10ed112c1d48c7c06f51e919518ea6fb005f9b25b359b955e3be"
      values.UNPAUSE_NATIVE_YIELD_STAKING_ROLE:
+        "0x4b4665d8754e6ea0608430ef3e91c1b45c72aafe8800e289cd35f38d85361858"
      values.YIELD_PROVIDER_STAKING_ROLE:
+        "0x220bd22ef7c53d75fe3eac0a09e90815a0c5ba4f9e8da8b039542cd3db347258"
+++ severity: HIGH
      values.yieldManager:
+        "eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94"
      values.yieldManagerSetterAC:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      fieldMeta.yieldManager:
+        {"severity":"HIGH"}
      implementationNames.eth:0x07ddce60658A61dc1732Cacf2220FcE4A01C49B0:
-        "LineaRollup"
      implementationNames.eth:0x04728BF704a716C26F9EF4085013b760AC885631:
+        "LineaRollup"
    }
```

```diff
-   Status: DELETED
    contract Roles (eth:0xF24f1DC519d88246809B660eb56D94048575d083)
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
```

```diff
    contract ProxyAdmin (eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) {
    +++ description: None
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94","role":"admin"}
    }
```

```diff
+   Status: CREATED
    contract YieldManager (eth:0xeb63cABDd78537b9b72A2AFB573F7caa91bd8D94)
    +++ description: Manages flows of ETH and staked ETH in and out of rollup contract reserves. Tracks the available ETH balance for L2 exits, configures target parameters for amount of staked ETH, communicates with yield provider adaptors.
```

## Source code changes

```diff
.../LineaRollup/LineaRollup.sol                    | 4114 +++++++++++---------
 .../linea/.flat@1765276326/Roles.sol => /dev/null  | 1753 ---------
 .../YieldManager/TransparentUpgradeableProxy.p.sol |  695 ++++
 .../linea/.flat/YieldManager/YieldManager.sol      | 3719 ++++++++++++++++++
 4 files changed, 6683 insertions(+), 3598 deletions(-)
```

Generated with discovered.json: 0x2539feb622b1cabeebee8f8f33dd1080acca93c3

# Diff at Tue, 09 Dec 2025 10:38:14 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@04275b546f812ce77c24c8dee6392da7b07741e9 block: 1764667818
- current timestamp: 1765276326

## Description

Removed Type0 verifier, added new Type4 verifier.

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierMainnetFull (eth:0xA12E79C375FB0aaddfDA597BBe7b4e9A92e9b3De)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.0:
-        "eth:0xA12E79C375FB0aaddfDA597BBe7b4e9A92e9b3De"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.4:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x8f8EC9608223C0b8D13238950c03F5D42ceeBb9b"
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (eth:0x8f8EC9608223C0b8D13238950c03F5D42ceeBb9b)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

## Source code changes

```diff
...0x8f8EC9608223C0b8D13238950c03F5D42ceeBb9b.sol} | 44 +++++++++++-----------
 1 file changed, 22 insertions(+), 22 deletions(-)
```

Generated with discovered.json: 0x3a1c6a363038e14cf3b28374631c5fcdf9e43eb8

# Diff at Tue, 02 Dec 2025 09:31:23 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2ff2c0fcad19f3cf20f79b990ed6b3c41d29f33f block: 1761668177
- current timestamp: 1764667818

## Description

Removed one unused verifier (Type 1), changed other verifier (Type 4 -> Type 3).

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierMainnetFull (eth:0x8421D1e3fb9A737A85dC7FF531c39f324FB2aC5d)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
-   Status: DELETED
    contract PlonkVerifierMainnetFull (eth:0x8CAE7ff138e401384df88a408314e4E9a92f274E)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.1:
-        "eth:0x8421D1e3fb9A737A85dC7FF531c39f324FB2aC5d"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.3:
+        "eth:0x814D80782aA8c508aBABE9C6956D8F1f90E5177a"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.4:
-        "eth:0x8CAE7ff138e401384df88a408314e4E9a92f274E"
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (eth:0x814D80782aA8c508aBABE9C6956D8F1f90E5177a)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

## Source code changes

```diff
...0x814D80782aA8c508aBABE9C6956D8F1f90E5177a.sol} |  367 +++---
 .../dev/null                                       | 1324 --------------------
 2 files changed, 188 insertions(+), 1503 deletions(-)
```

Generated with discovered.json: 0xda441d5c91f3783767b6f8607bdc19f5103a1970

# Diff at Wed, 05 Nov 2025 12:47:01 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bc0ecd2e43db8badee0981759f26dbc0b38299e3 block: 1761668177
- current timestamp: 1761668177

## Description

Libraries are opt-in

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1761668177 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract Permissions (eth:0x33D1C5A5B6a7f3885c7467e829aaa21698937597)
    +++ description: None
```

```diff
    contract Roles (eth:0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
      values.$libraries:
-        ["eth:0x33D1C5A5B6a7f3885c7467e829aaa21698937597"]
    }
```

Generated with discovered.json: 0x651700b0004fb3a386c38c69c1e61bf606817a42

# Diff at Fri, 31 Oct 2025 11:10:01 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@03b105955032cf1d17dbaa7be1e98258a77944f6 block: 1761668177
- current timestamp: 1761668177

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1761668177 (main branch discovery), not current.

```diff
    contract Roles (eth:0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
      values.$libraries:
+        ["eth:0x33D1C5A5B6a7f3885c7467e829aaa21698937597"]
    }
```

```diff
+   Status: CREATED
    contract Permissions (eth:0x33D1C5A5B6a7f3885c7467e829aaa21698937597)
    +++ description: None
```

Generated with discovered.json: 0x21b71892768b708faa4114b197fb43baf6ab2ec6

# Diff at Tue, 28 Oct 2025 16:17:31 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@090e135db1084f4a9678d6bf1cb0ff5e854903ea block: 1759250766
- current timestamp: 1761668177

## Description

Presumably [Beta 4.1 upgrade](https://docs.linea.build/release-notes#beta-v41):

Updated Linea verifiers for different forks, see details here: https://docs.linea.build/security-council-record.

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierMainnetFull (eth:0x9473C37A9fE76fbbc3Fd7d3b59E1b550415bd873)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.0:
-        "eth:0xED39C0C41A7651006953AB58Ecb3039363620995"
+        "eth:0xA12E79C375FB0aaddfDA597BBe7b4e9A92e9b3De"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.1:
-        "eth:0x9473C37A9fE76fbbc3Fd7d3b59E1b550415bd873"
+        "eth:0x8421D1e3fb9A737A85dC7FF531c39f324FB2aC5d"
+++ description: Mapping of proof type to ZK Plonk Verifier contract.
      values.verifiers.4:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x8CAE7ff138e401384df88a408314e4E9a92f274E"
    }
```

```diff
-   Status: DELETED
    contract PlonkVerifierMainnetFull (eth:0xED39C0C41A7651006953AB58Ecb3039363620995)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (eth:0x8421D1e3fb9A737A85dC7FF531c39f324FB2aC5d)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (eth:0x8CAE7ff138e401384df88a408314e4E9a92f274E)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (eth:0xA12E79C375FB0aaddfDA597BBe7b4e9A92e9b3De)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

## Source code changes

```diff
...0x8421D1e3fb9A737A85dC7FF531c39f324FB2aC5d.sol} |  367 +++---
 ...0x8CAE7ff138e401384df88a408314e4E9a92f274E.sol} |  397 +++---
 ...:0xA12E79C375FB0aaddfDA597BBe7b4e9A92e9b3De.sol | 1324 ++++++++++++++++++++
 3 files changed, 1697 insertions(+), 391 deletions(-)
```

Generated with discovered.json: 0x3305d3d53dc03ee2d1f569c0ca1f664ba05dbd2d

# Diff at Tue, 30 Sep 2025 16:48:29 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@c66a02d28b2467edd595f8a8468988549dd6d3cf block: 1758624268
- current timestamp: 1759250766

## Description

Period formatting change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758624268 (main branch discovery), not current.

```diff
    contract Delay (eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436) {
    +++ description: A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 3mo, if registered as a module there.
      description:
-        "A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 90d, if registered as a module there."
+        "A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 3mo, if registered as a module there."
      values.txCooldownFmt:
-        "90d"
+        "3mo"
    }
```

Generated with discovered.json: 0x1c823f09f82109d2dd65a934539a03a4d5455b66

# Diff at Tue, 23 Sep 2025 10:45:53 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@b6e19f60c69fa605df017b3852b7ffb8d92b60cf block: 1758270123
- current timestamp: 1758624268

## Description

Increased daily limits on moving Ether between L1 and L2. Also added a new multisig address.

## Watched changes

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
+++ description: The cap on the total amount of ether that can leave rollup contract via L2 -> L1 message claims per period given by periodInSeconds.
      values.limitInWei:
-        "18750000000000000000000"
+        "30000000000000000000000"
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) {
    +++ description: None
+++ description: The cap on the total amount of ether that can leave the contract via L1 -> L2 message claims per period given by periodInSeconds.
      values.limitInWei:
-        "15000000000000000000000"
+        "24000000000000000000000"
    }
```

```diff
    contract Linea Multisig 3 (linea:0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD) {
    +++ description: None
      values.$members.0:
+        "linea:0x1f0cdfb6aa74293E06f3A6D3B7958b6d36563c4f"
      values.$members.0:
-        "linea:0x239d9B860399366F8d25F6e2962Fb2B9D070aEFE"
+        "linea:0xD30373335C6d71499EE6CDcF832b5BcB731BAe8d"
      values.$threshold:
-        4
+        5
      values.multisigThreshold:
-        "4 of 8 (50%)"
+        "5 of 9 (56%)"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758270123 (main branch discovery), not current.

```diff
    contract LineaRollup (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
      fieldMeta.verifiers.description:
-        "Mapping of proof type to ZK Plonk Verifier contract"
+        "Mapping of proof type to ZK Plonk Verifier contract."
      fieldMeta.limitInWei:
+        {"description":"The cap on the total amount of ether that can leave rollup contract via L2 -> L1 message claims per period given by periodInSeconds."}
      fieldMeta.periodInSeconds:
+        {"description":"The duration of the rate limit window over which the withdrawal amounts are accumulated."}
    }
```

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) {
    +++ description: None
      fieldMeta.limitInWei:
+        {"description":"The cap on the total amount of ether that can leave the contract via L1 -> L2 message claims per period given by periodInSeconds."}
      fieldMeta.periodInSeconds:
+        {"description":"The duration of the rate limit window over which the withdrawal amounts are accumulated."}
    }
```

Generated with discovered.json: 0x25faf88efb8cede7069dfca91df9e8df6a5df564

# Diff at Fri, 19 Sep 2025 08:23:31 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@db1760252dd9dd68603e4c71d0f4e284d5d0d15f block: 1756720779
- current timestamp: 1758270123

## Description

Added new member to Linea Multisig 1, rotated another member and incremented threshold.

## Watched changes

```diff
    contract Linea Multisig 1 (eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      values.$members.0:
+        "eth:0x1f0cdfb6aa74293E06f3A6D3B7958b6d36563c4f"
      values.$members.1:
-        "eth:0x239d9B860399366F8d25F6e2962Fb2B9D070aEFE"
+        "eth:0xD30373335C6d71499EE6CDcF832b5BcB731BAe8d"
      values.$threshold:
-        4
+        5
      values.multisigThreshold:
-        "4 of 8 (50%)"
+        "5 of 9 (56%)"
    }
```

Generated with discovered.json: 0x5678846ddf45997be0cbeb9c6f7948a673698320

# Diff at Mon, 01 Sep 2025 12:53:18 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@7eff8455e0ad9da942f60c025235f897aa05b120 block: 1756214374
- current timestamp: 1756720779

## Description

Added a description and fixed a permission that was not showing.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756214374 (main branch discovery), not current.

```diff
    contract L2MessageService (linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec) {
    +++ description: None
      values.l1l2MessageSetter:
+        ["linea:0xc1C6B09D1eB6fCA0fF3cA11027E5Bc4AeDb47F67"]
      fieldMeta:
+        {"sender":{"description":"Value used to identify the crosschain caller during a crosschain call. It defaults to a inaccessible address outside of calls."}}
    }
```

```diff
    EOA  (linea:0xc1C6B09D1eB6fCA0fF3cA11027E5Bc4AeDb47F67) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec","description":"Can anchor L1 data on the L2. A check is supposed to be added to the proof system on L1 so that it is not possible to settle if the anchor is not correct. The function is permissioned because otherwise anyone can cause a liveness failure by posting an invalid anchor.","role":".l1l2MessageSetter"}]
    }
```

Generated with discovered.json: 0xec517b1d3e1a935133c544a973c0be76d95a0cca

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x49689d20c48dce3c84516b6d1680f2491bfd205e

# Diff at Tue, 26 Aug 2025 13:20:59 GMT:

- chain: linea
- author: Luca Donno (<donnoh99@gmail.com>)
- current timestamp: 1756214374

## Description

Discovery rerun on the same block number with only config-related changes.

## Initial discovery

```diff
+   Status: CREATED
    contract ProxyAdmin (0x1E1f6F22f97b4a7522D8B62e983953639239774E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract TokenBridge (0x353012dc4a9A6cF55c941bADC267f82004A8ceB9)
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
```

```diff
+   Status: CREATED
    contract L2Roles (0x3886a948eA7b4053312c3aE31a13776144aA6239)
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract L2MessageService (0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2USDCBridge (0xA2Ee6Fce4ACB62D95448729cDb781e3BEb62504A)
    +++ description: L2 side of the old and now unused USDC bridge.
```

```diff
+   Status: CREATED
    contract Linea Multisig 4 (0xB8F5524D73f549Cf14A0587a3C7810723f9c0051)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2Timelock (0xc808BfCBeD34D90fa9579CAa664e67B9A03C56ca)
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xcB04d0AD0D3ceA5aEc1B480957Ddb20CA47EA30c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LineaVoyageXP (0xd83af4fbD77f3AB65C3B1Dc4B38D7e67AEcf599A)
    +++ description: Voyage XP tokens are non-transferrable, soulbound tokens that are distributed to recognize the community’s contribution toward the growth of the Linea ecosystem.
```

```diff
+   Status: CREATED
    contract BridgedToken (0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF)
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
```

```diff
+   Status: CREATED
    contract UpgradeableBeacon (0xE798695d2e78f7caeb5BbF3385433959324c02c0)
    +++ description: A beacon with an upgradeable implementation currently set as linea:0xda8AEFCf0F9B0b81915a2C124f913e58212D49dF. Beacon proxy contracts pointing to this beacon will all use its implementation.
```

```diff
+   Status: CREATED
    contract Linea Multisig 3 (0xf5cc7604a5ef3565b4D2050D65729A06B68AA0bD)
    +++ description: None
```

Generated with discovered.json: 0x3943f0ea0cbf7cb57663e5006ee300628a1d5b15

# Diff at Tue, 26 Aug 2025 13:20:59 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@e10932be0db538f3a760bbc29232375f08915af7 block: 1756122271
- current timestamp: 1756214374

## Description

Discovery rerun on the same block number with only config-related changes.

## Watched changes

```diff
    contract Linea Multisig 1 (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      values.$members.3:
-        "eth:0x5822D8457c00FB82203918ED92907b935B9D40AE"
+        "eth:0xC263178AC471C4411abAf5c22cD4D8D67033bc82"
      values.$members.6:
-        "eth:0xab23f8E6c3288952fdf193A17ad49b15F5EE55A1"
+        "eth:0x99234cd9B532F30538ac797D33c212e3B69Fd087"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756122271 (main branch discovery), not current.

```diff
    contract TokenBridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      template:
-        "linea/TokenBridge"
+        "linea/L1TokenBridge"
      values.remoteSender:
-        "eth:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9"
+        "linea:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9"
      values.allPausers:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.allUnpausers:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.completeTokenBridgingPausers:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.completeTokenBridgingUnpausers:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.customContractSetters:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3","eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"]
      values.initiateTokenBridgingPausers:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.initiateTokenBridgingUnpausers:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.messageServiceSetters:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.pauseTypeToRole:
+        {"1":"0x56bdc3c9ec86cb7db110a7699b2ade72f0b8819727d9f7d906b012641505fa77","7":"0x3900d9d72d5177a154375317154fdc0e08377e3134a8a5d21cadccf831cc231c","8":"0x50962b2d10066f5051f78d5ea04a3ab09b9c87dd1002962f0b1e30e66eeb80a5"}
      values.remoteTokenBridgeSetters:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.reserveTokenRemovers:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3","eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"]
      values.reserveTokenSetters:
+        ["eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3","eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"]
      values.unpauseTypeToRole:
+        {"1":"0xd8b4c34c2ec1f3194471108c64ad2beda340c0337ee4ca35592f9ef270f4228b","7":"0x46e34517dc946faf87aabe65eb5b4fa06b974e5c8d72c5df73b9fb6ff7b6d802","8":"0x8a7b208fd13ab36d18025be4f62b53d46aeb2cbe8958d2e13de74c040dddcddd"}
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"linea"}}]
    }
```

```diff
    contract BridgedToken (0x36f274C1C197F277EA3C57859729398FCc8a3763) {
    +++ description: Standard implementation used for assets that are native to the other layer and are bridged to this layer.
      description:
-        "Standard implementation used for assets that are native to the Linea L2 and bridged back to ethereum."
+        "Standard implementation used for assets that are native to the other layer and are bridged to this layer."
    }
```

```diff
    contract Linea Multisig 1 (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can pause the bridge.","role":".allPausers"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can pause the bridge.","role":".allUnpausers"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can pause token bridging actions initiated from the other layer.","role":".completeTokenBridgingPausers"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can pause token bridging actions initiated from this layer.","role":".initiateTokenBridgingPausers"}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can prevent tokens that have not been bridged already from being bridged by assigning them a reserved status.","role":".reserveTokenSetters","via":[{"address":"eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"},{"address":"eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436","delay":7776000}]}
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can prevent tokens that have not been bridged already from being bridged by assigning them a reserved status.","role":".reserveTokenSetters"}
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can remove the reserved status from a token, meaning that it is allowed to be bridged again.","role":".reserveTokenRemovers","via":[{"address":"eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"},{"address":"eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436","delay":7776000}]}
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can remove the reserved status from a token, meaning that it is allowed to be bridged again.","role":".reserveTokenRemovers"}
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can set custom ERC20 contracts for specific ERC20s.","role":".customContractSetters","via":[{"address":"eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"},{"address":"eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436","delay":7776000}]}
      receivedPermissions.9:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can set custom ERC20 contracts for specific ERC20s.","role":".customContractSetters"}
      receivedPermissions.10:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can set the contract that is recognized to be the token bridge contract on the other side.","role":".remoteTokenBridgeSetters"}
      receivedPermissions.11:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can set the contract used as the source of truth from crosschain messages.","role":".messageServiceSetters"}
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can unpause token bridging actions initiated from the other layer.","role":".completeTokenBridgingUnpausers"}
      receivedPermissions.13:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can unpause token bridging actions initiated from this layer.","role":".initiateTokenBridgingUnpausers"}
      receivedPermissions.24:
+        {"permission":"upgrade","from":"eth:0x504A330327A089d8364C4ab3811Ee26976d388ce","role":"admin","via":[{"address":"eth:0x41fAD3Df1B07B647D120D055259E474fE8046eb5"}]}
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"eth:0x41fAD3Df1B07B647D120D055259E474fE8046eb5","role":".owner"}
    }
```

```diff
    contract Linea Multisig 2 (0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can prevent tokens that have not been bridged already from being bridged by assigning them a reserved status.","role":".reserveTokenSetters"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can remove the reserved status from a token, meaning that it is allowed to be bridged again.","role":".reserveTokenRemovers"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"can set custom ERC20 contracts for specific ERC20s.","role":".customContractSetters"}
    }
```

```diff
    contract Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      name:
-        "L1Timelock"
+        "Timelock"
    }
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x41fAD3Df1B07B647D120D055259E474fE8046eb5)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1USDCBridge (0x504A330327A089d8364C4ab3811Ee26976d388ce)
    +++ description: L1 side of the old and now unused USDC bridge.
```

Generated with discovered.json: 0x85145d8a8597f76d047759ceb5e4ad5736d575f0

# Diff at Mon, 25 Aug 2025 13:11:29 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@ad220cb66b2845d84a69889aeb34f71bc5a0a6b0 block: 1753682855
- current timestamp: 1756122271

## Description

Removed type 4 verifier and added a new type 1 verifier, which is now used.

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierMainnetFull (0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
    contract LineaRollup (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.1:
+        "eth:0x9473C37A9fE76fbbc3Fd7d3b59E1b550415bd873"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.4:
-        "eth:0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7"
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (0x9473C37A9fE76fbbc3Fd7d3b59E1b550415bd873)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

## Source code changes

```diff
...0x9473C37A9fE76fbbc3Fd7d3b59E1b550415bd873.sol} | 54 +++++++++++-----------
 1 file changed, 27 insertions(+), 27 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753682855 (main branch discovery), not current.

```diff
    contract PlonkVerifierMainnetFull (0xED39C0C41A7651006953AB58Ecb3039363620995) {
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
      template:
+        "linea/Verifier"
      description:
+        "Smart contract used to verify the proofs of Linea zkEVM execution."
    }
```

Generated with discovered.json: 0x06497220bef4213ad8618280125b221a39d9e971

# Diff at Mon, 28 Jul 2025 07:11:06 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e540d8d4e2ea097e63a067c52194d1bf06f9b4a block: 22673062
- current block number: 23015753

## Description

Linea Multisig 2: one member changed and delay module added.

## Watched changes

```diff
    contract Linea Multisig 1 (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436","description":"enable/disable the module, set delays and expiration of transactions, set the target.","role":".owner","via":[{"address":"eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"},{"address":"eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436","delay":7776000}]}
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0xd6B95c960779c72B8C6752119849318E5d550574","description":"propose transactions.","role":".proposerAC","via":[{"address":"eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"},{"address":"eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436","delay":7776000}]}
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436","delay":7776000,"role":".ZodiacModule_modules"}
    }
```

```diff
    contract Linea Multisig 2 (0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) {
    +++ description: None
      values.$members.2:
-        "eth:0xF112a2438a4e08836046D587350f9315C0eAE300"
+        "eth:0x7E55b79A01BD9125CD213Bc9F533d21Eb3bD68c5"
      values.GnosisSafe_modules.0:
+        "eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436"
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436","description":"enable/disable the module, set delays and expiration of transactions, set the target.","role":".owner"}
    }
```

```diff
+   Status: CREATED
    contract Delay (0x784CCeE002E259Fc38C4b36C2D8bd8a457e55436)
    +++ description: A simple Safe module for that can queue and execute transactions as eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051 after a delay of currently 90d, if registered as a module there.
```

## Source code changes

```diff
.../src/projects/linea/ethereum/.flat/Delay.sol    | 600 +++++++++++++++++++++
 1 file changed, 600 insertions(+)
```

Generated with discovered.json: 0x6418dcbe0cbc8e4ecee265d24fc387958daed07b

# Diff at Mon, 14 Jul 2025 12:45:19 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22673062
- current block number: 22673062

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22673062 (main branch discovery), not current.

```diff
    contract TokenBridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      address:
-        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      values.$admin:
-        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
      values.$implementation:
-        "0x2B6A2F8880220a66DfB9059FCB76F7dB54104a34"
+        "eth:0x2B6A2F8880220a66DfB9059FCB76F7dB54104a34"
      values.$pastUpgrades.0.2.0:
-        "0x6ccfD65b0b14F67259C77Ca6267104e058dDB292"
+        "eth:0x6ccfD65b0b14F67259C77Ca6267104e058dDB292"
      values.$pastUpgrades.1.2.0:
-        "0xd52c09E67aF3BE0977B52b4817366e9BaB5dCFA2"
+        "eth:0xd52c09E67aF3BE0977B52b4817366e9BaB5dCFA2"
      values.$pastUpgrades.2.2.0:
-        "0x2B6A2F8880220a66DfB9059FCB76F7dB54104a34"
+        "eth:0x2B6A2F8880220a66DfB9059FCB76F7dB54104a34"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.PAUSE_ALL_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.UNPAUSE_ALL_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.PAUSE_INITIATE_TOKEN_BRIDGING_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.UNPAUSE_INITIATE_TOKEN_BRIDGING_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.PAUSE_COMPLETE_TOKEN_BRIDGING_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.UNPAUSE_COMPLETE_TOKEN_BRIDGING_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.SET_CUSTOM_CONTRACT_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.SET_CUSTOM_CONTRACT_ROLE.members.1:
-        "0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
+        "eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
      values.accessControl.REMOVE_RESERVED_TOKEN_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.REMOVE_RESERVED_TOKEN_ROLE.members.1:
-        "0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
+        "eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
      values.accessControl.SET_MESSAGE_SERVICE_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.SET_REMOTE_TOKENBRIDGE_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.SET_RESERVED_TOKEN_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.SET_RESERVED_TOKEN_ROLE.members.1:
-        "0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
+        "eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
      values.defaultAdminAC.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.messageService:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      values.remoteSender:
-        "0x353012dc4a9A6cF55c941bADC267f82004A8ceB9"
+        "eth:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9"
      values.tokenBeacon:
-        "0x971f46a2852d11D59dbF0909e837cfd06f357DeB"
+        "eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB"
      implementationNames.0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319:
-        "TransparentUpgradeableProxy"
      implementationNames.0x2B6A2F8880220a66DfB9059FCB76F7dB54104a34:
-        "TokenBridge"
      implementationNames.eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x2B6A2F8880220a66DfB9059FCB76F7dB54104a34:
+        "TokenBridge"
    }
```

```diff
    EOA  (0x0645A95411C3431BB2fc58Fa61BC837FFA2e12F2) {
    +++ description: None
      address:
-        "0x0645A95411C3431BB2fc58Fa61BC837FFA2e12F2"
+        "eth:0x0645A95411C3431BB2fc58Fa61BC837FFA2e12F2"
    }
```

```diff
    EOA  (0x239d9B860399366F8d25F6e2962Fb2B9D070aEFE) {
    +++ description: None
      address:
-        "0x239d9B860399366F8d25F6e2962Fb2B9D070aEFE"
+        "eth:0x239d9B860399366F8d25F6e2962Fb2B9D070aEFE"
    }
```

```diff
    EOA  (0x353012dc4a9A6cF55c941bADC267f82004A8ceB9) {
    +++ description: None
      address:
-        "0x353012dc4a9A6cF55c941bADC267f82004A8ceB9"
+        "eth:0x353012dc4a9A6cF55c941bADC267f82004A8ceB9"
    }
```

```diff
    contract CallForwardingProxy (0x3697bD0bC6C050135b8321F989a5316eACbF367D) {
    +++ description: A public proxy contract forwarding calls to a predefined target contract (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address.
      address:
-        "0x3697bD0bC6C050135b8321F989a5316eACbF367D"
+        "eth:0x3697bD0bC6C050135b8321F989a5316eACbF367D"
      description:
-        "A public proxy contract forwarding calls to a predefined target contract (0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address."
+        "A public proxy contract forwarding calls to a predefined target contract (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address."
      values.target:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      implementationNames.0x3697bD0bC6C050135b8321F989a5316eACbF367D:
-        "CallForwardingProxy"
      implementationNames.eth:0x3697bD0bC6C050135b8321F989a5316eACbF367D:
+        "CallForwardingProxy"
    }
```

```diff
    contract BridgedToken (0x36f274C1C197F277EA3C57859729398FCc8a3763) {
    +++ description: Standard implementation used for assets that are native to the Linea L2 and bridged back to ethereum.
      address:
-        "0x36f274C1C197F277EA3C57859729398FCc8a3763"
+        "eth:0x36f274C1C197F277EA3C57859729398FCc8a3763"
      values.bridge:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.eip712Domain.verifyingContract:
-        "0x36f274C1C197F277EA3C57859729398FCc8a3763"
+        "eth:0x36f274C1C197F277EA3C57859729398FCc8a3763"
      implementationNames.0x36f274C1C197F277EA3C57859729398FCc8a3763:
-        "BridgedToken"
      implementationNames.eth:0x36f274C1C197F277EA3C57859729398FCc8a3763:
+        "BridgedToken"
    }
```

```diff
    EOA  (0x3acC729EdE75355EDab57aB82bEb32011cB1B079) {
    +++ description: None
      address:
-        "0x3acC729EdE75355EDab57aB82bEb32011cB1B079"
+        "eth:0x3acC729EdE75355EDab57aB82bEb32011cB1B079"
    }
```

```diff
    contract PlonkVerifierMainnetFull (0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7) {
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
      address:
-        "0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7"
+        "eth:0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7"
      implementationNames.0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7:
-        "PlonkVerifierMainnetFull"
      implementationNames.eth:0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7:
+        "PlonkVerifierMainnetFull"
    }
```

```diff
    EOA  (0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8) {
    +++ description: None
      address:
-        "0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8"
+        "eth:0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8"
    }
```

```diff
    EOA  (0x46d2F319fd42165D4318F099E143dEA8124E9E3e) {
    +++ description: None
      address:
-        "0x46d2F319fd42165D4318F099E143dEA8124E9E3e"
+        "eth:0x46d2F319fd42165D4318F099E143dEA8124E9E3e"
    }
```

```diff
    EOA  (0x497515578b0BE54d2f0f32cF3F08B85Bf8cEB6aB) {
    +++ description: None
      address:
-        "0x497515578b0BE54d2f0f32cF3F08B85Bf8cEB6aB"
+        "eth:0x497515578b0BE54d2f0f32cF3F08B85Bf8cEB6aB"
    }
```

```diff
    EOA  (0x4CB4da1D1C198E506031C0Aa8480BA8b57C0fAD4) {
    +++ description: None
      address:
-        "0x4CB4da1D1C198E506031C0Aa8480BA8b57C0fAD4"
+        "eth:0x4CB4da1D1C198E506031C0Aa8480BA8b57C0fAD4"
    }
```

```diff
    EOA  (0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754) {
    +++ description: None
      address:
-        "0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754"
+        "eth:0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754"
    }
```

```diff
    EOA  (0x535dE1e2A961529AA84EF208981f8cF4e7dcbdF5) {
    +++ description: None
      address:
-        "0x535dE1e2A961529AA84EF208981f8cF4e7dcbdF5"
+        "eth:0x535dE1e2A961529AA84EF208981f8cF4e7dcbdF5"
    }
```

```diff
    EOA  (0x5822D8457c00FB82203918ED92907b935B9D40AE) {
    +++ description: None
      address:
-        "0x5822D8457c00FB82203918ED92907b935B9D40AE"
+        "eth:0x5822D8457c00FB82203918ED92907b935B9D40AE"
    }
```

```diff
    EOA  (0x727833aB68F32a7f2ab96f15aD67336660eCBBD0) {
    +++ description: None
      address:
-        "0x727833aB68F32a7f2ab96f15aD67336660eCBBD0"
+        "eth:0x727833aB68F32a7f2ab96f15aD67336660eCBBD0"
    }
```

```diff
    contract Linea Multisig 1 (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      address:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x497515578b0BE54d2f0f32cF3F08B85Bf8cEB6aB"
+        "eth:0x497515578b0BE54d2f0f32cF3F08B85Bf8cEB6aB"
      values.$members.1:
-        "0x239d9B860399366F8d25F6e2962Fb2B9D070aEFE"
+        "eth:0x239d9B860399366F8d25F6e2962Fb2B9D070aEFE"
      values.$members.2:
-        "0x535dE1e2A961529AA84EF208981f8cF4e7dcbdF5"
+        "eth:0x535dE1e2A961529AA84EF208981f8cF4e7dcbdF5"
      values.$members.3:
-        "0x5822D8457c00FB82203918ED92907b935B9D40AE"
+        "eth:0x5822D8457c00FB82203918ED92907b935B9D40AE"
      values.$members.4:
-        "0x9376c137AF5124FFc39bD8940A3D88D1cd508992"
+        "eth:0x9376c137AF5124FFc39bD8940A3D88D1cd508992"
      values.$members.5:
-        "0x4CB4da1D1C198E506031C0Aa8480BA8b57C0fAD4"
+        "eth:0x4CB4da1D1C198E506031C0Aa8480BA8b57C0fAD4"
      values.$members.6:
-        "0xab23f8E6c3288952fdf193A17ad49b15F5EE55A1"
+        "eth:0xab23f8E6c3288952fdf193A17ad49b15F5EE55A1"
      values.$members.7:
-        "0xB4dAebe4D01f467701F95f0196fc29033c54dBcb"
+        "eth:0xB4dAebe4D01f467701F95f0196fc29033c54dBcb"
      values.GnosisSafe_modules.0:
-        "0xF24f1DC519d88246809B660eb56D94048575d083"
+        "eth:0xF24f1DC519d88246809B660eb56D94048575d083"
      implementationNames.0x892bb7EeD71efB060ab90140e7825d8127991DD3:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x9376c137AF5124FFc39bD8940A3D88D1cd508992) {
    +++ description: None
      address:
-        "0x9376c137AF5124FFc39bD8940A3D88D1cd508992"
+        "eth:0x9376c137AF5124FFc39bD8940A3D88D1cd508992"
    }
```

```diff
    contract UpgradeableBeacon (0x971f46a2852d11D59dbF0909e837cfd06f357DeB) {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
      address:
-        "0x971f46a2852d11D59dbF0909e837cfd06f357DeB"
+        "eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB"
      description:
-        "A beacon with an upgradeable implementation currently set as 0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation."
+        "A beacon with an upgradeable implementation currently set as eth:0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation."
      values.implementation:
-        "0x36f274C1C197F277EA3C57859729398FCc8a3763"
+        "eth:0x36f274C1C197F277EA3C57859729398FCc8a3763"
      values.owner:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      implementationNames.0x971f46a2852d11D59dbF0909e837cfd06f357DeB:
-        "UpgradeableBeacon"
      implementationNames.eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB:
+        "UpgradeableBeacon"
    }
```

```diff
    EOA  (0xA9714aE1A9FBd20E1bc0BD03A1B7755aBF73A451) {
    +++ description: None
      address:
-        "0xA9714aE1A9FBd20E1bc0BD03A1B7755aBF73A451"
+        "eth:0xA9714aE1A9FBd20E1bc0BD03A1B7755aBF73A451"
    }
```

```diff
    EOA  (0xab23f8E6c3288952fdf193A17ad49b15F5EE55A1) {
    +++ description: None
      address:
-        "0xab23f8E6c3288952fdf193A17ad49b15F5EE55A1"
+        "eth:0xab23f8E6c3288952fdf193A17ad49b15F5EE55A1"
    }
```

```diff
    EOA  (0xB4dAebe4D01f467701F95f0196fc29033c54dBcb) {
    +++ description: None
      address:
-        "0xB4dAebe4D01f467701F95f0196fc29033c54dBcb"
+        "eth:0xB4dAebe4D01f467701F95f0196fc29033c54dBcb"
    }
```

```diff
    contract Linea Multisig 2 (0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) {
    +++ description: None
      address:
-        "0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
+        "eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0x3acC729EdE75355EDab57aB82bEb32011cB1B079"
+        "eth:0x3acC729EdE75355EDab57aB82bEb32011cB1B079"
      values.$members.1:
-        "0x727833aB68F32a7f2ab96f15aD67336660eCBBD0"
+        "eth:0x727833aB68F32a7f2ab96f15aD67336660eCBBD0"
      values.$members.2:
-        "0xF112a2438a4e08836046D587350f9315C0eAE300"
+        "eth:0xF112a2438a4e08836046D587350f9315C0eAE300"
      values.$members.3:
-        "0xA9714aE1A9FBd20E1bc0BD03A1B7755aBF73A451"
+        "eth:0xA9714aE1A9FBd20E1bc0BD03A1B7755aBF73A451"
      values.$members.4:
-        "0x0645A95411C3431BB2fc58Fa61BC837FFA2e12F2"
+        "eth:0x0645A95411C3431BB2fc58Fa61BC837FFA2e12F2"
      implementationNames.0xB8F5524D73f549Cf14A0587a3C7810723f9c0051:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    contract LineaRollup (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
      address:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      values.$admin:
-        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
      values.$implementation:
-        "0x07ddce60658A61dc1732Cacf2220FcE4A01C49B0"
+        "eth:0x07ddce60658A61dc1732Cacf2220FcE4A01C49B0"
      values.$pastUpgrades.0.2.0:
-        "0xE8f627df6Cb02e415b2e6d6e112323BD269b4706"
+        "eth:0xE8f627df6Cb02e415b2e6d6e112323BD269b4706"
      values.$pastUpgrades.1.2.0:
-        "0xE8f627df6Cb02e415b2e6d6e112323BD269b4706"
+        "eth:0xE8f627df6Cb02e415b2e6d6e112323BD269b4706"
      values.$pastUpgrades.2.2.0:
-        "0x4c8d4Ce72afAA417d1F7E833725FdB4E793cd6b3"
+        "eth:0x4c8d4Ce72afAA417d1F7E833725FdB4E793cd6b3"
      values.$pastUpgrades.3.2.0:
-        "0xb32c3D0dDb0063FfB15E8a50b40cC62230D820B3"
+        "eth:0xb32c3D0dDb0063FfB15E8a50b40cC62230D820B3"
      values.$pastUpgrades.4.2.0:
-        "0xAA4b3a9515c921996Abe7930bF75Eff7466a4457"
+        "eth:0xAA4b3a9515c921996Abe7930bF75Eff7466a4457"
      values.$pastUpgrades.5.2.0:
-        "0x934Dd4C63E285551CEceF8459103554D0096c179"
+        "eth:0x934Dd4C63E285551CEceF8459103554D0096c179"
      values.$pastUpgrades.6.2.0:
-        "0x53fC68bFfC03D17804e5A901DE42d1eeF2e64562"
+        "eth:0x53fC68bFfC03D17804e5A901DE42d1eeF2e64562"
      values.$pastUpgrades.7.2.0:
-        "0x1825242411792536469Cbb5843fd27Ce3e9e583A"
+        "eth:0x1825242411792536469Cbb5843fd27Ce3e9e583A"
      values.$pastUpgrades.8.2.0:
-        "0x07ddce60658A61dc1732Cacf2220FcE4A01C49B0"
+        "eth:0x07ddce60658A61dc1732Cacf2220FcE4A01C49B0"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.OPERATOR_ROLE.members.0:
-        "0x46d2F319fd42165D4318F099E143dEA8124E9E3e"
+        "eth:0x46d2F319fd42165D4318F099E143dEA8124E9E3e"
      values.accessControl.OPERATOR_ROLE.members.1:
-        "0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754"
+        "eth:0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754"
      values.accessControl.RATE_LIMIT_SETTER_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.PAUSE_MANAGER.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.VERIFIER_SETTER_ROLE.members.0:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      values.accessControl.PAUSE_ALL_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.PAUSE_L1_L2_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.PAUSE_L2_L1_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.UNPAUSE_ALL_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.UNPAUSE_L1_L2_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.UNPAUSE_L2_L1_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.PAUSE_BLOB_SUBMISSION_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.UNPAUSE_BLOB_SUBMISSION_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.PAUSE_FINALIZATION_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.UNPAUSE_FINALIZATION_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.USED_RATE_LIMIT_RESETTER_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.VERIFIER_UNSETTER_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.defaultAdminAC.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.fallbackOperator:
-        "0x3697bD0bC6C050135b8321F989a5316eACbF367D"
+        "eth:0x3697bD0bC6C050135b8321F989a5316eACbF367D"
      values.Operators.0:
-        "0x46d2F319fd42165D4318F099E143dEA8124E9E3e"
+        "eth:0x46d2F319fd42165D4318F099E143dEA8124E9E3e"
      values.Operators.1:
-        "0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754"
+        "eth:0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754"
      values.sender:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.0:
-        "0xED39C0C41A7651006953AB58Ecb3039363620995"
+        "eth:0xED39C0C41A7651006953AB58Ecb3039363620995"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.1:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.2:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.3:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.4:
-        "0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7"
+        "eth:0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.5:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.6:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.7:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.8:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.9:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.10:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.11:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.12:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.13:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.14:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.15:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.16:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.17:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.18:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.19:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0xd19d4B5d358258f05D7B411E21A1460D11B0876F:
-        "TransparentUpgradeableProxy"
      implementationNames.0x07ddce60658A61dc1732Cacf2220FcE4A01C49B0:
-        "LineaRollup"
      implementationNames.eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x07ddce60658A61dc1732Cacf2220FcE4A01C49B0:
+        "LineaRollup"
    }
```

```diff
    contract L1Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      address:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      values.accessControl.TIMELOCK_ADMIN_ROLE.members.0:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      values.accessControl.PROPOSER_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.PROPOSER_ROLE.members.1:
-        "0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
+        "eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.CANCELLER_ROLE.members.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.cancellerAC.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.executorAC.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.proposerAC.0:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.proposerAC.1:
-        "0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
+        "eth:0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
      values.timelockAdminAC.0:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      implementationNames.0xd6B95c960779c72B8C6752119849318E5d550574:
-        "TimeLock"
      implementationNames.eth:0xd6B95c960779c72B8C6752119849318E5d550574:
+        "TimeLock"
    }
```

```diff
    contract PlonkVerifierMainnetFull (0xED39C0C41A7651006953AB58Ecb3039363620995) {
    +++ description: None
      address:
-        "0xED39C0C41A7651006953AB58Ecb3039363620995"
+        "eth:0xED39C0C41A7651006953AB58Ecb3039363620995"
      implementationNames.0xED39C0C41A7651006953AB58Ecb3039363620995:
-        "PlonkVerifierMainnetFull"
      implementationNames.eth:0xED39C0C41A7651006953AB58Ecb3039363620995:
+        "PlonkVerifierMainnetFull"
    }
```

```diff
    EOA  (0xF112a2438a4e08836046D587350f9315C0eAE300) {
    +++ description: None
      address:
-        "0xF112a2438a4e08836046D587350f9315C0eAE300"
+        "eth:0xF112a2438a4e08836046D587350f9315C0eAE300"
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
      address:
-        "0xF24f1DC519d88246809B660eb56D94048575d083"
+        "eth:0xF24f1DC519d88246809B660eb56D94048575d083"
      values.avatar:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.getGuard:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.guard:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.multisend:
-        "0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761"
+        "eth:0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761"
      values.owner:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.pausers:
-        "0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8"
+        "eth:0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8"
      values.roles.roles.1.members.0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8:
-        true
      values.roles.roles.1.members.eth:0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8:
+        true
      values.roles.roles.1.targets.0xd19d4B5d358258f05D7B411E21A1460D11B0876F:
-        {"clearance":"Function","options":"None"}
      values.roles.roles.1.targets.0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319:
-        {"clearance":"Function","options":"None"}
      values.roles.roles.1.targets.0x504A330327A089d8364C4ab3811Ee26976d388ce:
-        {"clearance":"Function","options":"None"}
      values.roles.roles.1.targets.eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F:
+        {"clearance":"Function","options":"None"}
      values.roles.roles.1.targets.eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319:
+        {"clearance":"Function","options":"None"}
      values.roles.roles.1.targets.eth:0x504A330327A089d8364C4ab3811Ee26976d388ce:
+        {"clearance":"Function","options":"None"}
      values.roles.roles.1.functions.0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319:
-        {"pause()":{"options":"None","wildcarded":true,"parameters":[]}}
      values.roles.roles.1.functions.0x504A330327A089d8364C4ab3811Ee26976d388ce:
-        {"pause()":{"options":"None","wildcarded":true,"parameters":[]}}
      values.roles.roles.1.functions.0xd19d4B5d358258f05D7B411E21A1460D11B0876F:
-        {"pauseByType(uint8)":{"options":"None","wildcarded":true,"parameters":[]}}
      values.roles.roles.1.functions.eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319:
+        {"pause()":{"options":"None","wildcarded":true,"parameters":[]}}
      values.roles.roles.1.functions.eth:0x504A330327A089d8364C4ab3811Ee26976d388ce:
+        {"pause()":{"options":"None","wildcarded":true,"parameters":[]}}
      values.roles.roles.1.functions.eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F:
+        {"pauseByType(uint8)":{"options":"None","wildcarded":true,"parameters":[]}}
      values.target:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.ZodiacModule_avatar:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.ZodiacModule_guard:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.ZodiacModule_modules.0:
-        "0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8"
+        "eth:0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8"
      values.ZodiacModule_target:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      implementationNames.0xF24f1DC519d88246809B660eb56D94048575d083:
-        "Roles"
      implementationNames.eth:0xF24f1DC519d88246809B660eb56D94048575d083:
+        "Roles"
    }
```

```diff
    contract ProxyAdmin (0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) {
    +++ description: None
      address:
-        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
      values.owner:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      implementationNames.0xF5058616517C068C7b8c7EbC69FF636Ade9066d6:
-        "ProxyAdmin"
      implementationNames.eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6:
+        "ProxyAdmin"
    }
```

```diff
+   Status: CREATED
    contract TokenBridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319)
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
```

```diff
+   Status: CREATED
    contract CallForwardingProxy (0x3697bD0bC6C050135b8321F989a5316eACbF367D)
    +++ description: A public proxy contract forwarding calls to a predefined target contract (eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address.
```

```diff
+   Status: CREATED
    contract BridgedToken (0x36f274C1C197F277EA3C57859729398FCc8a3763)
    +++ description: Standard implementation used for assets that are native to the Linea L2 and bridged back to ethereum.
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
+   Status: CREATED
    contract Linea Multisig 1 (0x892bb7EeD71efB060ab90140e7825d8127991DD3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract UpgradeableBeacon (0x971f46a2852d11D59dbF0909e837cfd06f357DeB)
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
```

```diff
+   Status: CREATED
    contract Linea Multisig 2 (0xB8F5524D73f549Cf14A0587a3C7810723f9c0051)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LineaRollup (0xd19d4B5d358258f05D7B411E21A1460D11B0876F)
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
```

```diff
+   Status: CREATED
    contract L1Timelock (0xd6B95c960779c72B8C6752119849318E5d550574)
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (0xED39C0C41A7651006953AB58Ecb3039363620995)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083)
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xF5058616517C068C7b8c7EbC69FF636Ade9066d6)
    +++ description: None
```

Generated with discovered.json: 0xe92de2ef8956dd39f3816bc745167e8e5459129c

# Diff at Fri, 04 Jul 2025 12:19:07 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22673062
- current block number: 22673062

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22673062 (main branch discovery), not current.

```diff
    contract CallForwardingProxy (0x3697bD0bC6C050135b8321F989a5316eACbF367D) {
    +++ description: A public proxy contract forwarding calls to a predefined target contract (0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address.
      receivedPermissions.0.from:
-        "ethereum:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
    }
```

```diff
    EOA  (0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xF24f1DC519d88246809B660eb56D94048575d083"
+        "eth:0xF24f1DC519d88246809B660eb56D94048575d083"
    }
```

```diff
    EOA  (0x46d2F319fd42165D4318F099E143dEA8124E9E3e) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
    }
```

```diff
    EOA  (0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
    }
```

```diff
    contract Linea Multisig 1 (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.1.from:
-        "ethereum:0x971f46a2852d11D59dbF0909e837cfd06f357DeB"
+        "eth:0x971f46a2852d11D59dbF0909e837cfd06f357DeB"
      receivedPermissions.2.from:
-        "ethereum:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      receivedPermissions.3.from:
-        "ethereum:0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.4.from:
-        "ethereum:0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.5.via.0.address:
-        "ethereum:0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.5.from:
-        "ethereum:0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.6.from:
-        "ethereum:0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.7.via.1.address:
-        "ethereum:0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.7.via.0.address:
-        "ethereum:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
      receivedPermissions.7.from:
-        "ethereum:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.8.via.1.address:
-        "ethereum:0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.8.via.0.address:
-        "ethereum:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
      receivedPermissions.8.from:
-        "ethereum:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
    }
```

```diff
    contract Linea Multisig 2 (0xB8F5524D73f549Cf14A0587a3C7810723f9c0051) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
    }
```

```diff
    contract L1Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      directlyReceivedPermissions.0.from:
-        "ethereum:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "eth:0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
      directlyReceivedPermissions.1.from:
-        "ethereum:0xd6B95c960779c72B8C6752119849318E5d550574"
+        "eth:0xd6B95c960779c72B8C6752119849318E5d550574"
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
      directlyReceivedPermissions.0.from:
-        "ethereum:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "eth:0x892bb7EeD71efB060ab90140e7825d8127991DD3"
    }
```

```diff
    contract ProxyAdmin (0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "eth:0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      directlyReceivedPermissions.1.from:
-        "ethereum:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
    }
```

Generated with discovered.json: 0xbb32dad497b3f3d10f705237f59f3503b54dd98e

# Diff at Tue, 10 Jun 2025 08:47:10 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@06eb023461c50e23c02be21b7bad307e0e7e3b73 block: 22415188
- current block number: 22673062

## Description

the incomplete plonkverifier `0xBfF4a03A355eEF7dA720bBC7878F9BdBBE81fe6F` is removed. 

new proposer Multisig for the main timelock added.

06/10: new validator added: 0xED with new keys. (via telegram this is the 100% complete verifier, waiting for the `0x41` vali to be removed)

context from telegram:

> - Alpha verifiers: were removed on Monday
> - Beta v1.4 verifier (99% prover completeness): were activated a few weeks back and should be removed next week [this week]
> - Beta v2.0 verifier (100% prover completeness): will be activated on Thursday and removed early next week [this week], once the upgrade is successful on Monday.

linea confirms their backend is fully upgraded to and using the 0xED verifier and the old 99% verifier will be removed this week.

## Watched changes

```diff
    contract TokenBridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      values.accessControl.SET_CUSTOM_CONTRACT_ROLE.members.1:
+        "0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
      values.accessControl.REMOVE_RESERVED_TOKEN_ROLE.members.1:
+        "0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
      values.accessControl.SET_RESERVED_TOKEN_ROLE.members.1:
+        "0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
    }
```

```diff
    contract Linea Multisig 1 (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      values.$members.7:
-        "0x497515578b0BE54d2f0f32cF3F08B85Bf8cEB6aB"
+        "0x535dE1e2A961529AA84EF208981f8cF4e7dcbdF5"
      values.$members.6:
-        "0x239d9B860399366F8d25F6e2962Fb2B9D070aEFE"
+        "0x497515578b0BE54d2f0f32cF3F08B85Bf8cEB6aB"
      values.$members.5:
-        "0xab23f8E6c3288952fdf193A17ad49b15F5EE55A1"
+        "0x239d9B860399366F8d25F6e2962Fb2B9D070aEFE"
      values.$members.4:
-        "0x4CB4da1D1C198E506031C0Aa8480BA8b57C0fAD4"
+        "0xab23f8E6c3288952fdf193A17ad49b15F5EE55A1"
      values.$members.3:
-        "0xB4dAebe4D01f467701F95f0196fc29033c54dBcb"
+        "0x4CB4da1D1C198E506031C0Aa8480BA8b57C0fAD4"
      values.$members.2:
-        "0x12d674b7eCc0302977E956Cd2d5AC8D030fdbea9"
+        "0xB4dAebe4D01f467701F95f0196fc29033c54dBcb"
    }
```

```diff
-   Status: DELETED
    contract PlonkVerifierForMultiTypeDataAggregation (0xBfF4a03A355eEF7dA720bBC7878F9BdBBE81fe6F)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

```diff
    contract LineaRollup (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.19:
-        "0x1111111111111111111111111111111111111111"
+        "0xED39C0C41A7651006953AB58Ecb3039363620995"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.18:
-        "0x1111111111111111111111111111111111111111"
+        "0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.17:
-        "0x1111111111111111111111111111111111111111"
+        "0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.16:
-        "0xBfF4a03A355eEF7dA720bBC7878F9BdBBE81fe6F"
+        "0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.15:
-        "0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7"
+        "0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      values.accessControl.PROPOSER_ROLE.members.1:
+        "0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
      values.proposerAC.1:
+        "0xB8F5524D73f549Cf14A0587a3C7810723f9c0051"
    }
```

```diff
+   Status: CREATED
    contract Linea Multisig 2 (0xB8F5524D73f549Cf14A0587a3C7810723f9c0051)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (0xED39C0C41A7651006953AB58Ecb3039363620995)
    +++ description: None
```

## Source code changes

```diff
.../linea/ethereum/.flat/Linea Multisig 2/Safe.sol | 1088 ++++++++++++++++++++
 .../.flat/Linea Multisig 2/SafeProxy.p.sol         |   37 +
 ...0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7.sol} |    0
 ...0xED39C0C41A7651006953AB58Ecb3039363620995.sol} |  487 +++++----
 4 files changed, 1361 insertions(+), 251 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22415188 (main branch discovery), not current.

```diff
    contract Linea Multisig 1 (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      name:
-        "Linea Multisig"
+        "Linea Multisig 1"
    }
```

Generated with discovered.json: 0xbae205992a75ec7ace3eff9c93cca2e6e78d0f31

# Diff at Fri, 23 May 2025 09:40:59 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22415188
- current block number: 22415188

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22415188 (main branch discovery), not current.

```diff
    contract CallForwardingProxy (0x3697bD0bC6C050135b8321F989a5316eACbF367D) {
    +++ description: A public proxy contract forwarding calls to a predefined target contract (0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address.
      receivedPermissions.0.role:
+        ".fallbackOperator"
    }
```

```diff
    EOA  (0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8) {
    +++ description: None
      receivedPermissions.0.role:
+        ".pausers"
    }
```

```diff
    EOA  (0x46d2F319fd42165D4318F099E143dEA8124E9E3e) {
    +++ description: None
      receivedPermissions.0.role:
+        ".Operators"
    }
```

```diff
    EOA  (0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754) {
    +++ description: None
      receivedPermissions.0.role:
+        ".Operators"
    }
```

```diff
    contract Linea Multisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      receivedPermissions.8.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.8.from:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      receivedPermissions.8.description:
-        "execute transactions that are ready."
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.8.via:
+        [{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]
      receivedPermissions.7.from:
-        "0x971f46a2852d11D59dbF0909e837cfd06f357DeB"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.7.description:
-        "change the beacon implementation."
+        "propose transactions."
      receivedPermissions.7.role:
+        ".proposerAC"
      receivedPermissions.6.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.6.from:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.6.description:
-        "manage all critical access control roles and permissions (full admin of the rollup system)."
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.6.via:
+        [{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]
      receivedPermissions.5.description:
-        "propose transactions."
+        "execute transactions that are ready."
      receivedPermissions.5.role:
+        ".executorAC"
      receivedPermissions.4.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.4.from:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.4.via:
-        [{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]
      receivedPermissions.4.description:
+        "cancel queued transactions."
      receivedPermissions.4.role:
+        ".cancellerAC"
      receivedPermissions.3.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.3.from:
-        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      receivedPermissions.3.via:
-        [{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]
      receivedPermissions.3.description:
+        "manage all critical access control roles and permissions (full admin of the rollup system)."
      receivedPermissions.3.role:
+        ".defaultAdminAC"
      receivedPermissions.2.from:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "0x971f46a2852d11D59dbF0909e837cfd06f357DeB"
      receivedPermissions.2.description:
-        "cancel queued transactions."
+        "change the beacon implementation."
      receivedPermissions.2.role:
+        ".owner"
      receivedPermissions.1.role:
+        ".defaultAdminAC"
      receivedPermissions.0.role:
+        ".timelockAdminAC"
      directlyReceivedPermissions.0.role:
+        ".executorAC"
    }
```

```diff
    contract L1Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      directlyReceivedPermissions.1.role:
+        ".timelockAdminAC"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

```diff
    contract ProxyAdmin (0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) {
    +++ description: None
      directlyReceivedPermissions.1.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0x24a1cd6f8eef7ea640c58d3e5b83e0efc96cfd6d

# Diff at Mon, 05 May 2025 04:35:32 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@30ca054bbefa91d57a0e71a49c313444ab339496 block: 22273396
- current block number: 22415188

## Description

Linea beta v1.4 upgrade: State Reconstruction! (added state derivation section.)

New verifier: PlonkVerifierMainnetFull name suggests completeness but this will only be shipped [with Beta v2 in May](https://docs.linea.build/release-notes).

## Watched changes

```diff
    contract LineaRollup (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.16:
-        "0x1111111111111111111111111111111111111111"
+        "0xBfF4a03A355eEF7dA720bBC7878F9BdBBE81fe6F"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.15:
-        "0xBfF4a03A355eEF7dA720bBC7878F9BdBBE81fe6F"
+        "0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7"
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierMainnetFull (0x41A4d93d09f4718fe899D12A4aD2C8a09104bdc7)
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
```

## Source code changes

```diff
.../ethereum/.flat/PlonkVerifierMainnetFull.sol    | 1333 ++++++++++++++++++++
 1 file changed, 1333 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22273396 (main branch discovery), not current.

```diff
    contract PlonkVerifierForMultiTypeDataAggregation (0xBfF4a03A355eEF7dA720bBC7878F9BdBBE81fe6F) {
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
      template:
-        "linea/PlonkVerifierForMultiTypeDataAggregation"
+        "linea/Verifier"
    }
```

Generated with discovered.json: 0xe363e6dca0a119148715f2542881b49b1a482978

# Diff at Tue, 29 Apr 2025 09:46:34 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22273396
- current block number: 22273396

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22273396 (main branch discovery), not current.

```diff
    contract TokenBridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      issuedPermissions:
-        [{"permission":"interact","to":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","description":"manage all critical access control roles and permissions (full admin of the main bridge escrow).","via":[]},{"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"manage all critical access control roles and permissions (full admin of the main bridge escrow).","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"upgrade","to":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","via":[{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}]},{"permission":"upgrade","to":"0xF24f1DC519d88246809B660eb56D94048575d083","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}]}]
    }
```

```diff
    contract UpgradeableBeacon (0x971f46a2852d11D59dbF0909e837cfd06f357DeB) {
    +++ description: A beacon with an upgradeable implementation currently set as 0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
      issuedPermissions:
-        [{"permission":"interact","to":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","description":"change the beacon implementation.","via":[]},{"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"change the beacon implementation.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}]
    }
```

```diff
    contract LineaRollup (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
      issuedPermissions:
-        [{"permission":"interact","to":"0x3697bD0bC6C050135b8321F989a5316eACbF367D","description":"submit and finalize blocks as the Operator role when 6 months of no finalizations have passed.","via":[]},{"permission":"interact","to":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","description":"manage all critical access control roles and permissions (full admin of the rollup system).","via":[]},{"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"manage all critical access control roles and permissions (full admin of the rollup system).","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"operateLinea","to":"0x46d2F319fd42165D4318F099E143dEA8124E9E3e","via":[]},{"permission":"operateLinea","to":"0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754","via":[]},{"permission":"upgrade","to":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","via":[{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}]},{"permission":"upgrade","to":"0xF24f1DC519d88246809B660eb56D94048575d083","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}]}]
    }
```

```diff
    contract L1Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      issuedPermissions:
-        [{"permission":"interact","to":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","description":"cancel queued transactions.","via":[]},{"permission":"interact","to":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","description":"execute transactions that are ready.","via":[]},{"permission":"interact","to":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","description":"manage all access control roles and change the minimum delay.","via":[{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]},{"permission":"interact","to":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","description":"propose transactions.","via":[]},{"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"cancel queued transactions.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"execute transactions that are ready.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"manage all access control roles and change the minimum delay.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]},{"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"propose transactions.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}]
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
      issuedPermissions:
-        [{"permission":"interact","to":"0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8","description":"pause the TokenBridge, the USDCBridge and the core functionalities of the system (via Roles module, LineaRollup contract).","via":[]}]
      receivedPermissions:
-        [{"permission":"interact","from":"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","description":"manage all critical access control roles and permissions (full admin of the main bridge escrow).","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"interact","from":"0x971f46a2852d11D59dbF0909e837cfd06f357DeB","description":"change the beacon implementation.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"interact","from":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","description":"manage all critical access control roles and permissions (full admin of the rollup system).","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"interact","from":"0xd6B95c960779c72B8C6752119849318E5d550574","description":"cancel queued transactions.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"interact","from":"0xd6B95c960779c72B8C6752119849318E5d550574","description":"execute transactions that are ready.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"interact","from":"0xd6B95c960779c72B8C6752119849318E5d550574","description":"manage all access control roles and change the minimum delay.","via":[{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"interact","from":"0xd6B95c960779c72B8C6752119849318E5d550574","description":"propose transactions.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"upgrade","from":"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"upgrade","from":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}]
    }
```

Generated with discovered.json: 0x34d7a2525f6fd0096fdbf257bba1abd997d35415

# Diff at Tue, 15 Apr 2025 09:10:02 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b0857850157d265e4d429d336d4517950f5340c block: 22073290
- current block number: 22273396

## Description

discodrive.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22073290 (main branch discovery), not current.

```diff
    contract TokenBridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      issuedPermissions.3:
+        {"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"manage all critical access control roles and permissions (full admin of the main bridge escrow).","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      issuedPermissions.2:
+        {"permission":"upgrade","to":"0xF24f1DC519d88246809B660eb56D94048575d083","via":[{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      issuedPermissions.1.to:
-        "0xF24f1DC519d88246809B660eb56D94048575d083"
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      issuedPermissions.1.via.2:
-        {"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}
      issuedPermissions.0.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.0.via.1:
-        {"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}
      issuedPermissions.0.via.0:
-        {"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}
      issuedPermissions.0.description:
+        "manage all critical access control roles and permissions (full admin of the main bridge escrow)."
      values.defaultAdminAC:
+        ["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
+++ severity: HIGH
      values.isPaused_BLOB_SUBMISSION:
+        false
+++ severity: HIGH
      values.isPaused_CALLDATA_SUBMISSION:
+        false
+++ severity: HIGH
      values.isPaused_COMPLETE_TOKEN_BRIDGING:
+        false
+++ severity: HIGH
      values.isPaused_FINALIZATION:
+        false
+++ severity: HIGH
      values.isPaused_GENERAL:
+        false
+++ severity: HIGH
      values.isPaused_INITIATE_TOKEN_BRIDGING:
+        false
+++ severity: HIGH
      values.isPaused_L1_L2:
+        false
+++ severity: HIGH
      values.isPaused_L2_L1:
+        false
      fieldMeta:
+        {"isPaused_GENERAL":{"severity":"HIGH"},"isPaused_L1_L2":{"severity":"HIGH"},"isPaused_L2_L1":{"severity":"HIGH"},"isPaused_BLOB_SUBMISSION":{"severity":"HIGH"},"isPaused_CALLDATA_SUBMISSION":{"severity":"HIGH"},"isPaused_FINALIZATION":{"severity":"HIGH"},"isPaused_INITIATE_TOKEN_BRIDGING":{"severity":"HIGH"},"isPaused_COMPLETE_TOKEN_BRIDGING":{"severity":"HIGH"}}
    }
```

```diff
    contract CallForwardingProxy (0x3697bD0bC6C050135b8321F989a5316eACbF367D) {
    +++ description: A public proxy contract forwarding calls to a predefined target contract (0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address.
      description:
-        "A proxy contract forwarding calls to a predefined (immutable) target contract."
+        "A public proxy contract forwarding calls to a predefined target contract (0xd19d4B5d358258f05D7B411E21A1460D11B0876F). Can be called by any address."
      template:
+        "linea/CallForwardingProxy"
      receivedPermissions:
+        [{"permission":"interact","from":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","description":"submit and finalize blocks as the Operator role when 6 months of no finalizations have passed."}]
    }
```

```diff
    contract BridgedToken (0x36f274C1C197F277EA3C57859729398FCc8a3763) {
    +++ description: Standard implementation used for assets that are native to the Linea L2 and bridged back to ethereum.
      template:
+        "linea/BridgedToken"
      description:
+        "Standard implementation used for assets that are native to the Linea L2 and bridged back to ethereum."
    }
```

```diff
-   Status: DELETED
    contract USDCBridgeProxyAdmin (0x41fAD3Df1B07B647D120D055259E474fE8046eb5)
    +++ description: None
```

```diff
    contract undefined (0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"pause the TokenBridge, the USDCBridge and the core functionalities of the system (via Roles module, LineaRollup contract)."}]
    }
```

```diff
-   Status: DELETED
    contract USDCBridge (0x504A330327A089d8364C4ab3811Ee26976d388ce)
    +++ description: None
```

```diff
    contract Linea Multisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      receivedPermissions.8:
+        {"permission":"interact","from":"0xd6B95c960779c72B8C6752119849318E5d550574","description":"execute transactions that are ready."}
      receivedPermissions.7:
+        {"permission":"interact","from":"0x971f46a2852d11D59dbF0909e837cfd06f357DeB","description":"change the beacon implementation."}
      receivedPermissions.6:
+        {"permission":"interact","from":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","description":"manage all critical access control roles and permissions (full admin of the rollup system)."}
      receivedPermissions.5.description:
-        "execute transactions that are ready."
+        "propose transactions."
      receivedPermissions.4.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.4.from:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      receivedPermissions.4.description:
-        "propose transactions."
      receivedPermissions.4.via:
+        [{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}]
      receivedPermissions.3.from:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.2.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.2.from:
-        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.2.via:
-        [{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]
      receivedPermissions.2.description:
+        "cancel queued transactions."
      receivedPermissions.1.from:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.1.description:
-        "cancel queued transactions."
+        "manage all critical access control roles and permissions (full admin of the main bridge escrow)."
    }
```

```diff
    contract UpgradeableBeacon (0x971f46a2852d11D59dbF0909e837cfd06f357DeB) {
    +++ description: A beacon with an upgradeable implementation currently set as 0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation.
      name:
-        "ERC20UpgradableBeacon"
+        "UpgradeableBeacon"
      template:
+        "global/UpgradeableBeacon"
      description:
+        "A beacon with an upgradeable implementation currently set as 0x36f274C1C197F277EA3C57859729398FCc8a3763. Beacon proxy contracts pointing to this beacon will all use its implementation."
      issuedPermissions:
+        [{"permission":"interact","to":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","description":"change the beacon implementation.","via":[]},{"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"change the beacon implementation.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}]
    }
```

```diff
-   Status: DELETED
    contract MultiSend (0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761)
    +++ description: None
```

```diff
    contract PlonkVerifierForMultiTypeDataAggregation (0xBfF4a03A355eEF7dA720bBC7878F9BdBBE81fe6F) {
    +++ description: Smart contract used to verify the proofs of Linea zkEVM execution.
      name:
-        "VerifierProofType3"
+        "PlonkVerifierForMultiTypeDataAggregation"
      template:
+        "linea/PlonkVerifierForMultiTypeDataAggregation"
      description:
+        "Smart contract used to verify the proofs of Linea zkEVM execution."
    }
```

```diff
    contract LineaRollup (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
      issuedPermissions.6:
+        {"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"manage all critical access control roles and permissions (full admin of the rollup system).","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      issuedPermissions.5:
+        {"permission":"upgrade","to":"0xF24f1DC519d88246809B660eb56D94048575d083","via":[{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      issuedPermissions.4:
+        {"permission":"interact","to":"0x3697bD0bC6C050135b8321F989a5316eACbF367D","description":"submit and finalize blocks as the Operator role when 6 months of no finalizations have passed.","via":[]}
      issuedPermissions.3.to:
-        "0xF24f1DC519d88246809B660eb56D94048575d083"
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      issuedPermissions.3.via.2:
-        {"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}
      issuedPermissions.2.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.2.via.1:
-        {"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}
      issuedPermissions.2.via.0:
-        {"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}
      issuedPermissions.2.description:
+        "manage all critical access control roles and permissions (full admin of the rollup system)."
      values.defaultAdminAC:
+        ["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      fieldMeta.isPaused_GENERAL:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_L1_L2:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_L2_L1:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_BLOB_SUBMISSION:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_CALLDATA_SUBMISSION:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_FINALIZATION:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_INITIATE_TOKEN_BRIDGING:
+        {"severity":"HIGH"}
      fieldMeta.isPaused_COMPLETE_TOKEN_BRIDGING:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      name:
-        "Timelock"
+        "L1Timelock"
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe.
      description:
-        "The Zodiac roles module for Safe multisigs allows defining roles that are allowed to call preconfigured targets on behalf of the Gnosis Safe."
+        "The Zodiac 'Roles' module for Safe multisigs allows defining roles that can call preconfigured targets on behalf of the Gnosis Safe."
      receivedPermissions.8:
+        {"permission":"interact","from":"0xd6B95c960779c72B8C6752119849318E5d550574","description":"execute transactions that are ready.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      receivedPermissions.7:
+        {"permission":"interact","from":"0x971f46a2852d11D59dbF0909e837cfd06f357DeB","description":"change the beacon implementation.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      receivedPermissions.6:
+        {"permission":"interact","from":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","description":"manage all critical access control roles and permissions (full admin of the rollup system).","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      receivedPermissions.5.description:
-        "execute transactions that are ready."
+        "propose transactions."
      receivedPermissions.4.description:
-        "propose transactions."
+        "cancel queued transactions."
      receivedPermissions.3.from:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.3.description:
-        "cancel queued transactions."
+        "manage all critical access control roles and permissions (full admin of the main bridge escrow)."
      values.pausers:
+        "0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8"
      template:
+        "linea/Roles"
      issuedPermissions:
+        [{"permission":"interact","to":"0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8","description":"pause the TokenBridge, the USDCBridge and the core functionalities of the system (via Roles module, LineaRollup contract).","via":[]}]
    }
```

Generated with discovered.json: 0xd68ff1f87cc1128bfa6bc1657cd80fb02545ec7f

# Diff at Thu, 10 Apr 2025 14:42:40 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 22073290
- current block number: 22073290

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22073290 (main branch discovery), not current.

```diff
    contract Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      displayName:
-        "L1Timelock"
    }
```

Generated with discovered.json: 0x03420feeee1ba43cd09c3c31108e3f6f457358ba

# Diff at Tue, 18 Mar 2025 10:53:25 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8a389387016e20fe96cd5cb775e4b943b3aaa832 block: 21434844
- current block number: 22073290

## Description

Linea USDC bridge paused [in preparation for the USDC bridged->native migration](https://www.circle.com/blog/linea-to-become-the-first-bridged-usdc-standard-blockchain-to-upgrade-to-native-usdc).

## Watched changes

```diff
    contract USDCBridge (0x504A330327A089d8364C4ab3811Ee26976d388ce) {
    +++ description: None
      sourceHashes.1:
-        "0x27a9694e3bfad3a6ec23be7f15d8e6093b4d3a12eba4d10de0d9c660f5a47d30"
+        "0xf678573abd85e88b327027262fe80c5008f18138d6f2a4b3558ccf78d535c94f"
      values.$implementation:
-        "0x0eC393209674090368C592A591B25811e490BF36"
+        "0x66CFD1562d6Aa4629e9e4142662c1A403528Df00"
      values.$pastUpgrades.2:
+        ["2023-09-01T20:25:47.000Z","0xe752ce539119fc11af6239e8b26a79d80c9e84cec19ac6aca060f466853f5b7d",["0x0eC393209674090368C592A591B25811e490BF36"]]
      values.$pastUpgrades.1.2:
-        "0xe752ce539119fc11af6239e8b26a79d80c9e84cec19ac6aca060f466853f5b7d"
+        ["0x66CFD1562d6Aa4629e9e4142662c1A403528Df00"]
      values.$pastUpgrades.1.1:
-        "2023-09-01T20:25:47.000Z"
+        "0xd61b29009aa7f628ff1b04138e30ebd39805e40a2e3e4a3e43050fd8b0f75548"
      values.$pastUpgrades.1.0:
-        ["0x0eC393209674090368C592A591B25811e490BF36"]
+        "2025-03-16T19:57:11.000Z"
      values.$upgradeCount:
-        2
+        3
      values.paused:
-        false
+        true
    }
```

## Source code changes

```diff
.../USDCBridge/L1USDCBridge.sol                    | 42 +++++++++++++++++++++-
 1 file changed, 41 insertions(+), 1 deletion(-)
```

Generated with discovered.json: 0x237fef947af146f2431caf0e74ab78bdf6433e57

# Diff at Tue, 18 Mar 2025 08:13:06 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 21434844
- current block number: 21434844

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21434844 (main branch discovery), not current.

```diff
    contract Linea Multisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      name:
-        "LineaAdminMultisig"
+        "Linea Multisig"
    }
```

Generated with discovered.json: 0x7d6da8f43ad842769a200f337ac45b02302c4bba

# Diff at Thu, 06 Mar 2025 15:18:48 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@64eed24a033030dd2d128180f3ee3f87c3c39f7c block: 21434844
- current block number: 21434844

## Description

config: updates timelock templates, added starknet proghashes to global config.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21434844 (main branch discovery), not current.

```diff
    contract LineaAdminMultisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      receivedPermissions.5:
+        {"permission":"upgrade","from":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","from":"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]}
      receivedPermissions.3.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.3.from:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.3.via:
-        [{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]
      receivedPermissions.3.description:
+        "propose transactions."
      receivedPermissions.2.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.2.from:
-        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.2.via.1:
-        {"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}
      receivedPermissions.2.via.0.address:
-        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.2.description:
+        "manage all access control roles and change the minimum delay."
      receivedPermissions.1.description:
-        "propose transactions in the Timelock."
+        "execute transactions that are ready."
      receivedPermissions.0.description:
-        "cancel transactions that are waiting in the Timelock."
+        "cancel queued transactions."
    }
```

```diff
    contract Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A standard timelock with access control. The current minimum delay is 0s.
      template:
-        "linea/Timelock"
+        "global/Timelock"
      description:
-        "A Timelock with currently 0s minimum delay."
+        "A standard timelock with access control. The current minimum delay is 0s."
      issuedPermissions.7:
+        {"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"propose transactions.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      issuedPermissions.6:
+        {"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"manage all access control roles and change the minimum delay.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]}
      issuedPermissions.5:
+        {"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"execute transactions that are ready.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      issuedPermissions.4:
+        {"permission":"interact","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"cancel queued transactions.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      issuedPermissions.3.to:
-        "0xF24f1DC519d88246809B660eb56D94048575d083"
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      issuedPermissions.3.description:
-        "propose transactions in the Timelock."
+        "propose transactions."
      issuedPermissions.3.via.0:
-        {"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}
      issuedPermissions.2.to:
-        "0xF24f1DC519d88246809B660eb56D94048575d083"
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      issuedPermissions.2.description:
-        "cancel transactions that are waiting in the Timelock."
+        "manage all access control roles and change the minimum delay."
      issuedPermissions.2.via.0.address:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      issuedPermissions.1.description:
-        "propose transactions in the Timelock."
+        "execute transactions that are ready."
      issuedPermissions.0.description:
-        "cancel transactions that are waiting in the Timelock."
+        "cancel queued transactions."
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"0xd6B95c960779c72B8C6752119849318E5d550574","description":"manage all access control roles and change the minimum delay."}
      values.Canceller:
-        ["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.delayFormatted:
-        "0s"
      values.Executor:
-        ["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.Proposer:
-        ["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.cancellerAC:
+        ["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.executorAC:
+        ["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.minDelayFormatted:
+        "0s"
      values.proposerAC:
+        ["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.timelockAdminAC:
+        ["0xd6B95c960779c72B8C6752119849318E5d550574"]
      displayName:
+        "L1Timelock"
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac roles module for Safe multisigs allows defining roles that are allowed to call preconfigured targets on behalf of the Gnosis Safe.
      receivedPermissions.5:
+        {"permission":"upgrade","from":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","from":"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      receivedPermissions.3.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.3.from:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.3.via.2:
-        {"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}
      receivedPermissions.3.via.1:
-        {"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}
      receivedPermissions.3.via.0.address:
-        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      receivedPermissions.3.description:
+        "propose transactions."
      receivedPermissions.2.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.2.from:
-        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.2.via.2:
-        {"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}
      receivedPermissions.2.via.1.address:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      receivedPermissions.2.via.0.address:
-        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.2.description:
+        "manage all access control roles and change the minimum delay."
      receivedPermissions.1.description:
-        "propose transactions in the Timelock."
+        "execute transactions that are ready."
      receivedPermissions.0.description:
-        "cancel transactions that are waiting in the Timelock."
+        "cancel queued transactions."
    }
```

Generated with discovered.json: 0xe3f1d6d950a414cc9a2239609bb82e1651353cfa

# Diff at Tue, 04 Mar 2025 10:39:22 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21434844
- current block number: 21434844

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21434844 (main branch discovery), not current.

```diff
    contract TokenBridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      sinceBlock:
+        17834649
    }
```

```diff
    contract CallForwardingProxy (0x3697bD0bC6C050135b8321F989a5316eACbF367D) {
    +++ description: A proxy contract forwarding calls to a predefined (immutable) target contract.
      sinceBlock:
+        21321239
    }
```

```diff
    contract BridgedToken (0x36f274C1C197F277EA3C57859729398FCc8a3763) {
    +++ description: None
      sinceBlock:
+        17834645
    }
```

```diff
    contract USDCBridgeProxyAdmin (0x41fAD3Df1B07B647D120D055259E474fE8046eb5) {
    +++ description: None
      sinceBlock:
+        17836169
    }
```

```diff
    contract USDCBridge (0x504A330327A089d8364C4ab3811Ee26976d388ce) {
    +++ description: None
      sinceBlock:
+        17836170
    }
```

```diff
    contract LineaAdminMultisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      sinceBlock:
+        17676233
    }
```

```diff
    contract ERC20UpgradableBeacon (0x971f46a2852d11D59dbF0909e837cfd06f357DeB) {
    +++ description: None
      sinceBlock:
+        17834646
    }
```

```diff
    contract MultiSend (0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761) {
    +++ description: None
      sinceBlock:
+        12504265
    }
```

```diff
    contract VerifierProofType3 (0xBfF4a03A355eEF7dA720bBC7878F9BdBBE81fe6F) {
    +++ description: None
      sinceBlock:
+        20311286
    }
```

```diff
    contract LineaRollup (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
      sinceBlock:
+        17677070
    }
```

```diff
    contract Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A Timelock with currently 0s minimum delay.
      sinceBlock:
+        17676332
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac roles module for Safe multisigs allows defining roles that are allowed to call preconfigured targets on behalf of the Gnosis Safe.
      sinceBlock:
+        18614911
    }
```

```diff
    contract ProxyAdmin (0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) {
    +++ description: None
      sinceBlock:
+        17676969
    }
```

Generated with discovered.json: 0xc9703b0a44abd12c0eacba0069dfcfdc0ab54f00

# Diff at Tue, 04 Feb 2025 12:31:38 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21434844
- current block number: 21434844

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21434844 (main branch discovery), not current.

```diff
    contract LineaAdminMultisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      receivedPermissions.1.permission:
-        "configure"
+        "interact"
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A Timelock with currently 0s minimum delay.
      issuedPermissions.3.permission:
-        "configure"
+        "interact"
      issuedPermissions.2.permission:
-        "configure"
+        "interact"
      issuedPermissions.1.permission:
-        "configure"
+        "interact"
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac roles module for Safe multisigs allows defining roles that are allowed to call preconfigured targets on behalf of the Gnosis Safe.
      receivedPermissions.1.permission:
-        "configure"
+        "interact"
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x874bd8e09d9a59b1655c8a383934c39acfab39fd

# Diff at Wed, 29 Jan 2025 09:52:05 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@5741cb966172a3b26ba8279dd9fe4323805a53c2 block: 21434844
- current block number: 21434844

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21434844 (main branch discovery), not current.

```diff
    contract LineaAdminMultisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"upgrade","from":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]}
      receivedPermissions.2.from:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.1.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.1.from:
-        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.1.via:
-        [{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]
      receivedPermissions.1.description:
+        "propose transactions in the Timelock."
      receivedPermissions.0.description:
-        "propose transactions in the Timelock."
+        "cancel transactions that are waiting in the Timelock."
    }
```

```diff
    contract Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A Timelock with currently 0s minimum delay.
      issuedPermissions.3:
+        {"permission":"configure","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"propose transactions in the Timelock.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      issuedPermissions.2:
+        {"permission":"configure","to":"0xF24f1DC519d88246809B660eb56D94048575d083","description":"cancel transactions that are waiting in the Timelock.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      issuedPermissions.1.to:
-        "0xF24f1DC519d88246809B660eb56D94048575d083"
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      issuedPermissions.1.via.0:
-        {"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}
      issuedPermissions.0.description:
-        "propose transactions in the Timelock."
+        "cancel transactions that are waiting in the Timelock."
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac roles module for Safe multisigs allows defining roles that are allowed to call preconfigured targets on behalf of the Gnosis Safe.
      receivedPermissions.3:
+        {"permission":"upgrade","from":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}
      receivedPermissions.2.from:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.1.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.1.from:
-        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.1.via.2:
-        {"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}
      receivedPermissions.1.via.1:
-        {"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}
      receivedPermissions.1.via.0.address:
-        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      receivedPermissions.1.description:
+        "propose transactions in the Timelock."
      receivedPermissions.0.description:
-        "propose transactions in the Timelock."
+        "cancel transactions that are waiting in the Timelock."
    }
```

Generated with discovered.json: 0x72516bc727c7c6f1a4b40a5e8bc54fa05c8c22a8

# Diff at Mon, 20 Jan 2025 11:09:42 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21434844
- current block number: 21434844

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21434844 (main branch discovery), not current.

```diff
    contract TokenBridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      issuedPermissions.1.target:
-        "0xF24f1DC519d88246809B660eb56D94048575d083"
      issuedPermissions.1.via.2.delay:
-        0
      issuedPermissions.1.via.1.delay:
-        0
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0xF24f1DC519d88246809B660eb56D94048575d083"
      issuedPermissions.0.target:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
    }
```

```diff
    contract USDCBridgeProxyAdmin (0x41fAD3Df1B07B647D120D055259E474fE8046eb5) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x504A330327A089d8364C4ab3811Ee26976d388ce"
      receivedPermissions.0.from:
+        "0x504A330327A089d8364C4ab3811Ee26976d388ce"
    }
```

```diff
    contract USDCBridge (0x504A330327A089d8364C4ab3811Ee26976d388ce) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x41fAD3Df1B07B647D120D055259E474fE8046eb5"
      issuedPermissions.0.to:
+        "0x41fAD3Df1B07B647D120D055259E474fE8046eb5"
    }
```

```diff
    contract LineaAdminMultisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      receivedPermissions.2.target:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      receivedPermissions.2.from:
+        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      receivedPermissions.1.target:
-        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.1.from:
+        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.0.target:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.0.from:
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      directlyReceivedPermissions.0.target:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
      directlyReceivedPermissions.0.from:
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
    }
```

```diff
    contract LineaRollup (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
      issuedPermissions.3.target:
-        "0xF24f1DC519d88246809B660eb56D94048575d083"
      issuedPermissions.3.via.2.delay:
-        0
      issuedPermissions.3.via.1.delay:
-        0
      issuedPermissions.3.via.0.delay:
-        0
      issuedPermissions.3.to:
+        "0xF24f1DC519d88246809B660eb56D94048575d083"
      issuedPermissions.2.target:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      issuedPermissions.2.via.1.delay:
-        0
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      issuedPermissions.1.target:
-        "0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754"
      issuedPermissions.1.to:
+        "0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754"
      issuedPermissions.0.target:
-        "0x46d2F319fd42165D4318F099E143dEA8124E9E3e"
      issuedPermissions.0.to:
+        "0x46d2F319fd42165D4318F099E143dEA8124E9E3e"
    }
```

```diff
    contract Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A Timelock with currently 0s minimum delay.
      issuedPermissions.1.target:
-        "0xF24f1DC519d88246809B660eb56D94048575d083"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.via.0.description:
-        "propose transactions in the Timelock."
      issuedPermissions.1.to:
+        "0xF24f1DC519d88246809B660eb56D94048575d083"
      issuedPermissions.1.description:
+        "propose transactions in the Timelock."
      issuedPermissions.0.target:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      issuedPermissions.0.to:
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      issuedPermissions.0.description:
+        "propose transactions in the Timelock."
      directlyReceivedPermissions.0.target:
-        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
      directlyReceivedPermissions.0.from:
+        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac roles module for Safe multisigs allows defining roles that are allowed to call preconfigured targets on behalf of the Gnosis Safe.
      receivedPermissions.2.target:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      receivedPermissions.2.from:
+        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      receivedPermissions.1.target:
-        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.1.from:
+        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      receivedPermissions.0.target:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
      receivedPermissions.0.from:
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      directlyReceivedPermissions.0.target:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      directlyReceivedPermissions.0.from:
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
    }
```

```diff
    contract ProxyAdmin (0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) {
    +++ description: None
      directlyReceivedPermissions.1.target:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      directlyReceivedPermissions.1.from:
+        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      directlyReceivedPermissions.0.target:
-        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
      directlyReceivedPermissions.0.from:
+        "0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"
    }
```

Generated with discovered.json: 0x6fdf9898969d773a717bb79403088b72fdecd3d6

# Diff at Thu, 19 Dec 2024 06:41:43 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ba3abe5bc7194f8b3495f894c1b7e7b769bcdbb1 block: 21078909
- current block number: 21434844

## Description

Linea upgrades to [alpha v4](https://docs.linea.build/release-notes#alpha-v4)!

This upgrade adds new roles, deprecates `finalizeBlocksWithoutProof` and adds self-proposing/-proving if there weren't any finalized batches by the operator in the previous 6 months, among smaller changes.

## Watched changes

```diff
    contract TokenBridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      sourceHashes.1:
-        "0x4c5d4e5696bc435eefd0ba909c6a8a7748c4c49260fcb51a360f07af3c38d76f"
+        "0x49bdbe79d2cc9cefee03245e4b48260f4a71e7976af51741005758e7236d687d"
      values.$implementation:
-        "0xd52c09E67aF3BE0977B52b4817366e9BaB5dCFA2"
+        "0x2B6A2F8880220a66DfB9059FCB76F7dB54104a34"
      values.$pastUpgrades.2:
+        ["2024-12-16T13:52:11.000Z","0x96b88112de2e594cb763bc625cc2dcb6920825bb642eb1a62ff577f0c29f616d",["0x2B6A2F8880220a66DfB9059FCB76F7dB54104a34"]]
      values.$upgradeCount:
-        2
+        3
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.accessControl.PAUSE_ALL_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.UNPAUSE_ALL_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.PAUSE_INITIATE_TOKEN_BRIDGING_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.UNPAUSE_INITIATE_TOKEN_BRIDGING_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.PAUSE_COMPLETE_TOKEN_BRIDGING_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.UNPAUSE_COMPLETE_TOKEN_BRIDGING_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.SET_CUSTOM_CONTRACT_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.REMOVE_RESERVED_TOKEN_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.SET_MESSAGE_SERVICE_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.SET_REMOTE_TOKENBRIDGE_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.SET_RESERVED_TOKEN_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.owner:
-        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      values.paused:
-        false
      values.pendingOwner:
-        "0x0000000000000000000000000000000000000000"
      values.CONTRACT_VERSION:
+        "1.0"
      values.DEFAULT_ADMIN_ROLE:
+        "0x0000000000000000000000000000000000000000000000000000000000000000"
      values.PAUSE_ALL_ROLE:
+        "0x56bdc3c9ec86cb7db110a7699b2ade72f0b8819727d9f7d906b012641505fa77"
      values.PAUSE_COMPLETE_TOKEN_BRIDGING_ROLE:
+        "0x50962b2d10066f5051f78d5ea04a3ab09b9c87dd1002962f0b1e30e66eeb80a5"
      values.PAUSE_INITIATE_TOKEN_BRIDGING_ROLE:
+        "0x3900d9d72d5177a154375317154fdc0e08377e3134a8a5d21cadccf831cc231c"
      values.REMOVE_RESERVED_TOKEN_ROLE:
+        "0x19bf281d118073c159a713666aba52e0d403520cd01e03f42e0f62a0b3bd4a35"
      values.SET_CUSTOM_CONTRACT_ROLE:
+        "0x550554a677c8e7b73b62db78b0ef06c5f237da4ef30b88196a899ccf591041fe"
      values.SET_MESSAGE_SERVICE_ROLE:
+        "0x77974cc9cb5bafc9bb265be792d93fa46355c05701895b82f6d3b4b448c8ce00"
      values.SET_REMOTE_TOKENBRIDGE_ROLE:
+        "0xbf094fe3c005c553ff0d33c7dff9d1273add12fb3f258b992f8d36224dd35b24"
      values.SET_RESERVED_TOKEN_ROLE:
+        "0xeaf25fcc6b7d45bda16c56628df3f435e20319ef53b065c11ee4510083f0ae2d"
      values.UNPAUSE_ALL_ROLE:
+        "0xd8b4c34c2ec1f3194471108c64ad2beda340c0337ee4ca35592f9ef270f4228b"
      values.UNPAUSE_COMPLETE_TOKEN_BRIDGING_ROLE:
+        "0x8a7b208fd13ab36d18025be4f62b53d46aeb2cbe8958d2e13de74c040dddcddd"
      values.UNPAUSE_INITIATE_TOKEN_BRIDGING_ROLE:
+        "0x46e34517dc946faf87aabe65eb5b4fa06b974e5c8d72c5df73b9fb6ff7b6d802"
    }
```

```diff
    contract LineaRollup (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
      sourceHashes.1:
-        "0x6eace22f38b33b52c0608ca553753365c7aaa2ac2e9efba018e6f2c4864b9e40"
+        "0xd9038151917d14b4d25257789abe9a10cecf3a5b4c0c2520860ce1338757ceff"
      values.$implementation:
-        "0x1825242411792536469Cbb5843fd27Ce3e9e583A"
+        "0x07ddce60658A61dc1732Cacf2220FcE4A01C49B0"
      values.$pastUpgrades.8:
+        ["2024-12-16T13:52:11.000Z","0x96b88112de2e594cb763bc625cc2dcb6920825bb642eb1a62ff577f0c29f616d",["0x07ddce60658A61dc1732Cacf2220FcE4A01C49B0"]]
      values.$upgradeCount:
-        8
+        9
      values.accessControl.PAUSE_MANAGER_ROLE:
-        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.PAUSE_MANAGER:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.PAUSE_ALL_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.PAUSE_L1_L2_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.PAUSE_L2_L1_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.UNPAUSE_ALL_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.UNPAUSE_L1_L2_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.UNPAUSE_L2_L1_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.PAUSE_BLOB_SUBMISSION_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.UNPAUSE_BLOB_SUBMISSION_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.PAUSE_FINALIZATION_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.UNPAUSE_FINALIZATION_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.USED_RATE_LIMIT_RESETTER_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.accessControl.VERIFIER_UNSETTER_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]}
      values.GENERAL_PAUSE_TYPE:
-        1
      values.L1_L2_PAUSE_TYPE:
-        2
      values.L2_L1_PAUSE_TYPE:
-        3
      values.PAUSE_MANAGER_ROLE:
-        "0x356a809dfdea9198dd76fb76bf6d403ecf13ea675eb89e1eda2db2c4a4676a26"
      values.PROVING_SYSTEM_PAUSE_TYPE:
-        4
      values.CONTRACT_VERSION:
+        "6.0"
      values.fallbackOperator:
+        "0x3697bD0bC6C050135b8321F989a5316eACbF367D"
      values.PAUSE_ALL_ROLE:
+        "0x56bdc3c9ec86cb7db110a7699b2ade72f0b8819727d9f7d906b012641505fa77"
      values.PAUSE_BLOB_SUBMISSION_ROLE:
+        "0x67c2dca7476ee0fe1dd3cba13428c6760bfe2599a6dfe26a9ad7ef27317c6e77"
      values.PAUSE_FINALIZATION_ROLE:
+        "0xe37c272ea30e2bb381ad7cf89ae754b49153250609f36d0cbdad8b64c184bb5c"
      values.PAUSE_L1_L2_ROLE:
+        "0x430a7f0cb00b5ebbe63cecc96e82cf959a883e7c13a95110854f1fa6b3fbf598"
      values.PAUSE_L2_L1_ROLE:
+        "0xe1fce82838dd7a42cfe783f60dc6233c8aa2c4fc66e77817805e767ec5e349b6"
      values.UNPAUSE_ALL_ROLE:
+        "0xd8b4c34c2ec1f3194471108c64ad2beda340c0337ee4ca35592f9ef270f4228b"
      values.UNPAUSE_BLOB_SUBMISSION_ROLE:
+        "0xe4831f9e4316ac2c65117d1f602fbf56d38128a9973d5e3fdbc5b77265c18d40"
      values.UNPAUSE_FINALIZATION_ROLE:
+        "0x1ab87f7458c0e3d07e9881c14ee67f0141703614fd48ea5b15ed987e5f4b030e"
      values.UNPAUSE_L1_L2_ROLE:
+        "0xe8cb6172fcf5cbaae022b7c910224a4f0c20d53227e630056efff182155a5abc"
      values.UNPAUSE_L2_L1_ROLE:
+        "0xb6cc65f42901ed602aec1619cc1ead29d487cd489094a37615153eaeb991d770"
      values.USED_RATE_LIMIT_RESETTER_ROLE:
+        "0x0cf0d2deb70d7bdac2fa48c4ac99bc558170be0ce5fcb994caefa4bf7b96edf9"
      values.VERIFIER_UNSETTER_ROLE:
+        "0x6b5661ddfbd1fbd525c902a513e0f47d9c74f1c1ee8a2d4f1937ad305fb8f41a"
    }
```

```diff
+   Status: CREATED
    contract CallForwardingProxy (0x3697bD0bC6C050135b8321F989a5316eACbF367D)
    +++ description: A proxy contract forwarding calls to a predefined (immutable) target contract.
```

## Source code changes

```diff
.../linea/ethereum/.flat/CallForwardingProxy.sol   |   23 +
 .../LineaRollup/LineaRollup.sol                    | 2267 +++++++++++---------
 .../TokenBridge/TokenBridge.sol                    | 1798 +++++++++++++---
 3 files changed, 2743 insertions(+), 1345 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21078909 (main branch discovery), not current.

```diff
    contract TokenBridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: Contract used to bridge and escrow ERC-20 tokens.
      name:
-        "ERC20Bridge"
+        "TokenBridge"
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0xF24f1DC519d88246809B660eb56D94048575d083","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","delay":0},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574","delay":0},{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6","delay":0}]}
      issuedPermissions.0.target:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "0x892bb7EeD71efB060ab90140e7825d8127991DD3"
      issuedPermissions.0.via.1:
+        {"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6","delay":0}
      issuedPermissions.0.via.0.address:
-        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":[]}}
      template:
+        "linea/TokenBridge"
      description:
+        "Contract used to bridge and escrow ERC-20 tokens."
    }
```

```diff
    contract LineaAdminMultisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      name:
-        "AdminMultisig"
+        "LineaAdminMultisig"
      receivedPermissions:
+        [{"permission":"configure","target":"0xd6B95c960779c72B8C6752119849318E5d550574","description":"propose transactions in the Timelock."},{"permission":"upgrade","target":"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]},{"permission":"upgrade","target":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0xd6B95c960779c72B8C6752119849318E5d550574"}]
    }
```

```diff
    contract LineaRollup (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2.
      name:
-        "zkEVM"
+        "LineaRollup"
      issuedPermissions.3:
+        {"permission":"upgrade","target":"0xF24f1DC519d88246809B660eb56D94048575d083","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","delay":0},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574","delay":0},{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6","delay":0}]}
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","via":[{"address":"0xd6B95c960779c72B8C6752119849318E5d550574","delay":0},{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6","delay":0}]}
      issuedPermissions.1:
+        {"permission":"operateLinea","target":"0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "operateLinea"
      issuedPermissions.0.target:
-        "0xd6B95c960779c72B8C6752119849318E5d550574"
+        "0x46d2F319fd42165D4318F099E143dEA8124E9E3e"
      issuedPermissions.0.via.0:
-        {"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6","delay":0}
      values.generalPause:
-        false
      values.l1l2Pause:
-        false
      values.l2l1Pause:
-        false
      values.provenCompressedBlocksWithoutProof:
-        [2242752]
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.19:
+        "0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.18:
+        "0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.17:
+        "0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.16:
+        "0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.15:
+        "0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.14:
+        "0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.13:
+        "0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.12:
+        "0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.11:
+        "0x0000000000000000000000000000000000000000"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.10:
+        "0x0000000000000000000000000000000000000000"
      values.isPaused_BLOB_SUBMISSION:
+        false
      values.isPaused_CALLDATA_SUBMISSION:
+        false
      values.isPaused_COMPLETE_TOKEN_BRIDGING:
+        false
      values.isPaused_FINALIZATION:
+        false
      values.isPaused_GENERAL:
+        false
      values.isPaused_INITIATE_TOKEN_BRIDGING:
+        false
      values.isPaused_L1_L2:
+        false
      values.isPaused_L2_L1:
+        false
      values.Operators:
+        ["0x46d2F319fd42165D4318F099E143dEA8124E9E3e","0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754"]
      template:
+        "linea/LineaRollup"
      description:
+        "The main contract of the Linea zkEVM rollup. Contains state roots, the verifier addresses and manages messages between L1 and the L2."
    }
```

```diff
    contract Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: A Timelock with currently 0s minimum delay.
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}]},{"permission":"upgrade","target":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}]}]
      values.Canceller:
+        ["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.delayFormatted:
+        "0s"
      values.Executor:
+        ["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      values.Proposer:
+        ["0x892bb7EeD71efB060ab90140e7825d8127991DD3"]
      template:
+        "linea/Timelock"
      description:
+        "A Timelock with currently 0s minimum delay."
      issuedPermissions:
+        [{"permission":"configure","target":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","via":[]},{"permission":"configure","target":"0xF24f1DC519d88246809B660eb56D94048575d083","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3","delay":0,"description":"propose transactions in the Timelock."}]}]
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: The Zodiac roles module for Safe multisigs allows defining roles that are allowed to call preconfigured targets on behalf of the Gnosis Safe.
      description:
+        "The Zodiac roles module for Safe multisigs allows defining roles that are allowed to call preconfigured targets on behalf of the Gnosis Safe."
      receivedPermissions:
+        [{"permission":"configure","target":"0xd6B95c960779c72B8C6752119849318E5d550574","description":"propose transactions in the Timelock.","via":[{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"upgrade","target":"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]},{"permission":"upgrade","target":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"},{"address":"0xd6B95c960779c72B8C6752119849318E5d550574"},{"address":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]}]
    }
```

Generated with discovered.json: 0x36a3a62508cac2618869c642a34cd0abe5d19e63

# Diff at Wed, 30 Oct 2024 14:01:12 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0a8a53530022c6c5edd257c3682a3e7f80d0c550 block: 20997821
- current block number: 21078909

## Description

Minor (2 lines) upgrade to the assembly part of `_computePublicInput()`.

The old discovery value depending on `BlockFinalized` is removed as it was empty and the event was deprecated in the contracts some time ago.

## Watched changes

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
      sourceHashes.1:
-        "0x9107909af0d0c9abd3904984ff1b8b0824d489b8b1ac2902b805ce7d417e2e9f"
+        "0x6eace22f38b33b52c0608ca553753365c7aaa2ac2e9efba018e6f2c4864b9e40"
      values.$implementation:
-        "0x53fC68bFfC03D17804e5A901DE42d1eeF2e64562"
+        "0x1825242411792536469Cbb5843fd27Ce3e9e583A"
      values.$pastUpgrades.7:
+        ["2024-10-29T15:35:47.000Z","0x0970f422c80627f28916f9c5583ff6298070893debd191ead0cf39778e4bae14",["0x1825242411792536469Cbb5843fd27Ce3e9e583A"]]
      values.$upgradeCount:
-        7
+        8
    }
```

## Source code changes

```diff
.../ethereum/{.flat@20997821 => .flat}/zkEVM/LineaRollup.sol     | 9 +++++----
 1 file changed, 5 insertions(+), 4 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20997821 (main branch discovery), not current.

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
      values.provenNonCompressedBlocksWithoutProof:
-        []
    }
```

Generated with discovered.json: 0xd2a3b998732812ae4b169116d1e878b0136cc29e

# Diff at Mon, 21 Oct 2024 11:07:14 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20997821
- current block number: 20997821

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20997821 (main branch discovery), not current.

```diff
    contract ERC20Bridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xd52c09E67aF3BE0977B52b4817366e9BaB5dCFA2"]
      values.$pastUpgrades.1.1:
-        ["0xd52c09E67aF3BE0977B52b4817366e9BaB5dCFA2"]
+        "0x497bdab1d3fb97eed72a55fc6e3672694195b08f949c2e0e84ea4b36428ee9c6"
      values.$pastUpgrades.0.2:
+        ["0x6ccfD65b0b14F67259C77Ca6267104e058dDB292"]
      values.$pastUpgrades.0.1:
-        ["0x6ccfD65b0b14F67259C77Ca6267104e058dDB292"]
+        "0xbc08c4596eeee0a2e2527f03c0f2e85ec9e76e062b5f86eb435a67bca8f21122"
    }
```

```diff
    contract USDCBridge (0x504A330327A089d8364C4ab3811Ee26976d388ce) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x0eC393209674090368C592A591B25811e490BF36"]
      values.$pastUpgrades.1.1:
-        ["0x0eC393209674090368C592A591B25811e490BF36"]
+        "0xe752ce539119fc11af6239e8b26a79d80c9e84cec19ac6aca060f466853f5b7d"
      values.$pastUpgrades.0.2:
+        ["0x16Db542C30fB3519D11CF8F632077c62c1a944fd"]
      values.$pastUpgrades.0.1:
-        ["0x16Db542C30fB3519D11CF8F632077c62c1a944fd"]
+        "0xa93648a8d01d65bea363bc2f6e19897e42f9af999370c07cb2a0ea6a5401b6b0"
    }
```

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
      values.$pastUpgrades.6.2:
+        ["0x53fC68bFfC03D17804e5A901DE42d1eeF2e64562"]
      values.$pastUpgrades.6.1:
-        ["0x53fC68bFfC03D17804e5A901DE42d1eeF2e64562"]
+        "0x497bdab1d3fb97eed72a55fc6e3672694195b08f949c2e0e84ea4b36428ee9c6"
      values.$pastUpgrades.5.2:
+        ["0x934Dd4C63E285551CEceF8459103554D0096c179"]
      values.$pastUpgrades.5.1:
-        ["0x934Dd4C63E285551CEceF8459103554D0096c179"]
+        "0x565c77e109aac4df41d81457bdfbdd17782d8bca9a1330c68a271c64f35d05e5"
      values.$pastUpgrades.4.2:
+        ["0xAA4b3a9515c921996Abe7930bF75Eff7466a4457"]
      values.$pastUpgrades.4.1:
-        ["0xAA4b3a9515c921996Abe7930bF75Eff7466a4457"]
+        "0xb4ed5b2646e45744945a4fc51da0e5e687ffe26f570b7aa3abb7b1fd4a460ea4"
      values.$pastUpgrades.3.2:
+        ["0xb32c3D0dDb0063FfB15E8a50b40cC62230D820B3"]
      values.$pastUpgrades.3.1:
-        ["0xb32c3D0dDb0063FfB15E8a50b40cC62230D820B3"]
+        "0xdff29a7f65b6bec4e8288673a5ca55e12081b4d55879e600817484f28c5a80b1"
      values.$pastUpgrades.2.2:
+        ["0x4c8d4Ce72afAA417d1F7E833725FdB4E793cd6b3"]
      values.$pastUpgrades.2.1:
-        ["0x4c8d4Ce72afAA417d1F7E833725FdB4E793cd6b3"]
+        "0x628efc29f5b2267f23cf613720003fafe671ee47db60b4f6610f5ae1ab838555"
      values.$pastUpgrades.1.2:
+        ["0xE8f627df6Cb02e415b2e6d6e112323BD269b4706"]
      values.$pastUpgrades.1.1:
-        ["0xE8f627df6Cb02e415b2e6d6e112323BD269b4706"]
+        "0x8ee4253600d68665e8d52a522d8ba7136639187b87f8079b881de9e6d1f20d2a"
      values.$pastUpgrades.0.2:
+        ["0xE8f627df6Cb02e415b2e6d6e112323BD269b4706"]
      values.$pastUpgrades.0.1:
-        ["0xE8f627df6Cb02e415b2e6d6e112323BD269b4706"]
+        "0x3564f15a274bdc49a6ad8af161113d20a678d87efbd3d708540a9b4d026f1122"
    }
```

Generated with discovered.json: 0xe090f9a24a0d1e75044c61472210a93dbe843519

# Diff at Sat, 19 Oct 2024 06:28:17 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@493c96785a6a32c6417182bb9548d3a990297dbe block: 20934247
- current block number: 20997821

## Description

The two operator addresses are changed, which will be reflected in the permissions section.
Context: Team also helpfully notified us in advance on telegram.

## Watched changes

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
      values.accessControl.OPERATOR_ROLE.members.1:
-        "0xa9268341831eFa4937537bc3e9EB36DbecE83C7e"
+        "0x52FF08F313A00A54e3Beffb5C4a7F7446eFb6754"
      values.accessControl.OPERATOR_ROLE.members.0:
-        "0x9228624C3185FCBcf24c1c9dB76D8Bef5f5DAd64"
+        "0x46d2F319fd42165D4318F099E143dEA8124E9E3e"
    }
```

Generated with discovered.json: 0x5f40de8e0cb83216d42503be0c8d068da862a1db

# Diff at Fri, 18 Oct 2024 10:56:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@0295165a89d86b7450439f24f100d1baa74381fc block: 20934247
- current block number: 20934247

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20934247 (main branch discovery), not current.

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x892bb7EeD71efB060ab90140e7825d8127991DD3"}]
    }
```

Generated with discovered.json: 0x88c0a18d920ef566720eea6c23276ed64b5884f5

# Diff at Mon, 14 Oct 2024 10:52:28 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20934247
- current block number: 20934247

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20934247 (main branch discovery), not current.

```diff
    contract ERC20Bridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      issuedPermissions.0.via.0:
+        {"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6","delay":0}
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0x4c5d4e5696bc435eefd0ba909c6a8a7748c4c49260fcb51a360f07af3c38d76f"]
    }
```

```diff
    contract BridgedToken (0x36f274C1C197F277EA3C57859729398FCc8a3763) {
    +++ description: None
      sourceHashes:
+        ["0x8a6c3f5b047664111c8f981a4cb5d8a79c5652771665343ffdd15ae64fa253bf"]
    }
```

```diff
    contract USDCBridgeProxyAdmin (0x41fAD3Df1B07B647D120D055259E474fE8046eb5) {
    +++ description: None
      sourceHashes:
+        ["0x31b987ba8db4fc147856ec1375d9df4f40d58c4dc97e16be5b38ee2e3c3cc6f9"]
    }
```

```diff
    contract USDCBridge (0x504A330327A089d8364C4ab3811Ee26976d388ce) {
    +++ description: None
      sourceHashes:
+        ["0x6d1bbfb1ed7d88848e594dc11366fbed3d53c5a507022c04dbeea72ef549cd6a","0x27a9694e3bfad3a6ec23be7f15d8e6093b4d3a12eba4d10de0d9c660f5a47d30"]
    }
```

```diff
    contract AdminMultisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract ERC20UpgradableBeacon (0x971f46a2852d11D59dbF0909e837cfd06f357DeB) {
    +++ description: None
      sourceHashes:
+        ["0x02777a2575f23718a66224f10ac65db704c8c844f66d08dd5f9afd58b869f133"]
    }
```

```diff
    contract MultiSend (0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761) {
    +++ description: None
      sourceHashes:
+        ["0x3b1182a0432445f884d447d11823ec4b120a198eeaa3d9f3024384d87ee77cf1"]
    }
```

```diff
    contract VerifierProofType3 (0xBfF4a03A355eEF7dA720bBC7878F9BdBBE81fe6F) {
    +++ description: None
      sourceHashes:
+        ["0x47f89dc90dfffe4c8914bdac8b7c92bc4cbee0df1bf52f3926e43fe0934a2ff4"]
    }
```

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
+        "0xd6B95c960779c72B8C6752119849318E5d550574"
      issuedPermissions.0.via.0:
+        {"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6","delay":0}
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0x9107909af0d0c9abd3904984ff1b8b0824d489b8b1ac2902b805ce7d417e2e9f"]
    }
```

```diff
    contract Timelock (0xd6B95c960779c72B8C6752119849318E5d550574) {
    +++ description: None
      sourceHashes:
+        ["0xaf04cf94ef4bf759d6466fa262a5e8e54f6d5c9652286fe5d71c9a904de27e5c"]
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}]},{"permission":"upgrade","target":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","via":[{"address":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"}]
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    +++ description: None
      sourceHashes:
+        ["0x699a67bde09c0d73c29ec9de66133bfee484544494865d954ac01f9736efed30"]
    }
```

```diff
    contract ProxyAdmin (0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"},{"permission":"upgrade","target":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F"}]
      template:
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x68f689a23d3badd91255602a1eb13d4789baedc16d904c3103244642fc78ca8f"]
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319"},{"permission":"upgrade","target":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F"}]
    }
```

Generated with discovered.json: 0xa513efaf6e24057f268b8cace31dbb24a947c021

# Diff at Thu, 10 Oct 2024 09:15:27 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@cb5ff535ffc194baf7396bd6db8232883e2ad088 block: 20389671
- current block number: 20934247

## Description

Signer swapped in AdminMultisig.

## Watched changes

```diff
    contract AdminMultisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      values.$members.4:
-        "0x36a0b60162d7F407d74bd1def01410D20437F87B"
+        "0x9376c137AF5124FFc39bD8940A3D88D1cd508992"
    }
```

Generated with discovered.json: 0xe6232787bad87e3865c174553e77fde10d29dcbf

# Diff at Tue, 01 Oct 2024 10:52:12 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20389671
- current block number: 20389671

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389671 (main branch discovery), not current.

```diff
    contract ERC20Bridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-08-03T13:04:35.000Z",["0x6ccfD65b0b14F67259C77Ca6267104e058dDB292"]],["2024-06-05T11:49:35.000Z",["0xd52c09E67aF3BE0977B52b4817366e9BaB5dCFA2"]]]
    }
```

```diff
    contract USDCBridge (0x504A330327A089d8364C4ab3811Ee26976d388ce) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-08-03T18:11:11.000Z",["0x16Db542C30fB3519D11CF8F632077c62c1a944fd"]],["2023-09-01T20:25:47.000Z",["0x0eC393209674090368C592A591B25811e490BF36"]]]
    }
```

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-07-12T11:05:23.000Z",["0xE8f627df6Cb02e415b2e6d6e112323BD269b4706"]],["2023-07-12T12:57:47.000Z",["0xE8f627df6Cb02e415b2e6d6e112323BD269b4706"]],["2023-07-15T13:31:23.000Z",["0x4c8d4Ce72afAA417d1F7E833725FdB4E793cd6b3"]],["2023-08-08T16:58:47.000Z",["0xb32c3D0dDb0063FfB15E8a50b40cC62230D820B3"]],["2024-02-13T08:39:59.000Z",["0xAA4b3a9515c921996Abe7930bF75Eff7466a4457"]],["2024-03-26T10:29:47.000Z",["0x934Dd4C63E285551CEceF8459103554D0096c179"]],["2024-06-05T11:49:35.000Z",["0x53fC68bFfC03D17804e5A901DE42d1eeF2e64562"]]]
    }
```

Generated with discovered.json: 0xf202e5cd4d42d8539223ef886681136b305c0e8a

# Diff at Fri, 30 Aug 2024 07:53:27 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20389671
- current block number: 20389671

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389671 (main branch discovery), not current.

```diff
    contract USDCBridgeProxyAdmin (0x41fAD3Df1B07B647D120D055259E474fE8046eb5) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract ProxyAdmin (0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) {
    +++ description: None
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x999c5e9f0ead3074d6ddcafb48f46ad103b1e4ac

# Diff at Fri, 23 Aug 2024 09:53:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20389671
- current block number: 20389671

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389671 (main branch discovery), not current.

```diff
    contract ERC20Bridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract USDCBridge (0x504A330327A089d8364C4ab3811Ee26976d388ce) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
      values.$upgradeCount:
+        7
    }
```

Generated with discovered.json: 0xe4b4499b3735909ae2274d239b8770be989fb87d

# Diff at Wed, 21 Aug 2024 10:03:46 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20389671
- current block number: 20389671

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389671 (main branch discovery), not current.

```diff
    contract ERC20Bridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6","via":[]}]
    }
```

```diff
    contract USDCBridgeProxyAdmin (0x41fAD3Df1B07B647D120D055259E474fE8046eb5) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x504A330327A089d8364C4ab3811Ee26976d388ce"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x504A330327A089d8364C4ab3811Ee26976d388ce","via":[]}]
    }
```

```diff
    contract USDCBridge (0x504A330327A089d8364C4ab3811Ee26976d388ce) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x41fAD3Df1B07B647D120D055259E474fE8046eb5","via":[]}]
    }
```

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xF5058616517C068C7b8c7EbC69FF636Ade9066d6","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","0xd19d4B5d358258f05D7B411E21A1460D11B0876F"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","via":[]},{"permission":"upgrade","target":"0xd19d4B5d358258f05D7B411E21A1460D11B0876F","via":[]}]
    }
```

Generated with discovered.json: 0x1633d2e251676018188de3c5690fc5885afc96b4

# Diff at Fri, 09 Aug 2024 10:10:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20389671
- current block number: 20389671

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389671 (main branch discovery), not current.

```diff
    contract USDCBridgeProxyAdmin (0x41fAD3Df1B07B647D120D055259E474fE8046eb5) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x504A330327A089d8364C4ab3811Ee26976d388ce"]
      assignedPermissions.upgrade:
+        ["0x504A330327A089d8364C4ab3811Ee26976d388ce"]
    }
```

```diff
    contract AdminMultisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      values.$multisigThreshold:
-        "4 of 8 (50%)"
      values.getOwners:
-        ["0x497515578b0BE54d2f0f32cF3F08B85Bf8cEB6aB","0x239d9B860399366F8d25F6e2962Fb2B9D070aEFE","0x12d674b7eCc0302977E956Cd2d5AC8D030fdbea9","0x5822D8457c00FB82203918ED92907b935B9D40AE","0x36a0b60162d7F407d74bd1def01410D20437F87B","0x4CB4da1D1C198E506031C0Aa8480BA8b57C0fAD4","0xab23f8E6c3288952fdf193A17ad49b15F5EE55A1","0xB4dAebe4D01f467701F95f0196fc29033c54dBcb"]
      values.getThreshold:
-        4
      values.$members:
+        ["0x497515578b0BE54d2f0f32cF3F08B85Bf8cEB6aB","0x239d9B860399366F8d25F6e2962Fb2B9D070aEFE","0x12d674b7eCc0302977E956Cd2d5AC8D030fdbea9","0x5822D8457c00FB82203918ED92907b935B9D40AE","0x36a0b60162d7F407d74bd1def01410D20437F87B","0x4CB4da1D1C198E506031C0Aa8480BA8b57C0fAD4","0xab23f8E6c3288952fdf193A17ad49b15F5EE55A1","0xB4dAebe4D01f467701F95f0196fc29033c54dBcb"]
      values.$threshold:
+        4
      values.multisigThreshold:
+        "4 of 8 (50%)"
    }
```

```diff
    contract ProxyAdmin (0xF5058616517C068C7b8c7EbC69FF636Ade9066d6) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","0xd19d4B5d358258f05D7B411E21A1460D11B0876F"]
      assignedPermissions.upgrade:
+        ["0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319","0xd19d4B5d358258f05D7B411E21A1460D11B0876F"]
    }
```

Generated with discovered.json: 0x7ce7d8aba310ba771f7246400b1c50e747a7395e

# Diff at Tue, 30 Jul 2024 11:12:28 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b2b6471ff62871f4956541f42ec025c356c08f7e block: 20389671
- current block number: 20389671

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389671 (main branch discovery), not current.

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
      fieldMeta:
+        {"verifiers":{"description":"Mapping of proof type to ZK Plonk Verifier contract"}}
    }
```

Generated with discovered.json: 0x51489b22b6b962ccd94c990e8c37495160e47993

# Diff at Fri, 26 Jul 2024 08:56:51 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f98f9bf0ba32e20ec33942af664ae6ed27e8172d block: 20340569
- current block number: 20389671

## Description

An unused verifier is removed from the registry.

## Watched changes

```diff
-   Status: DELETED
    contract VerifierProofType1 (0x8AB455030E1Ea718e445f423Bb8D993dcAd24Cc4)
    +++ description: None
```

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.1:
-        "0x8AB455030E1Ea718e445f423Bb8D993dcAd24Cc4"
+        "0x0000000000000000000000000000000000000000"
    }
```

## Source code changes

```diff
.../VerifierProofType1.sol => /dev/null            | 1347 --------------------
 1 file changed, 1347 deletions(-)
```

Generated with discovered.json: 0x20793d968ee199aa8b0f9d4a9b43b9aaff803dfe

# Diff at Fri, 19 Jul 2024 12:26:54 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@744d4e1fec0be9972ab7fde1dd4cc0ba0c91a28c block: 20059600
- current block number: 20340569

## Description

A new verifier is added for proofType 3 with almost no code diff to the old one (4 constants), probably related to [this PR](https://github.com/Consensys/linea-contracts/pull/20). Already [used in prod](https://app.blocksec.com/explorer/tx/eth/0x0f5c3d308947356409e0f048db7c8f4d5414840be0281c5368147fb6c8b758ab).

## Watched changes

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.3:
-        "0x1111111111111111111111111111111111111111"
+        "0xBfF4a03A355eEF7dA720bBC7878F9BdBBE81fe6F"
    }
```

```diff
+   Status: CREATED
    contract VerifierProofType3 (0xBfF4a03A355eEF7dA720bBC7878F9BdBBE81fe6F)
    +++ description: None
```

## Source code changes

```diff
.../linea/ethereum/.flat/VerifierProofType3.sol    | 1347 ++++++++++++++++++++
 1 file changed, 1347 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20059600 (main branch discovery), not current.

```diff
    contract PlonkVerifierForMultiTypeDataAggregation (0x8AB455030E1Ea718e445f423Bb8D993dcAd24Cc4) {
    +++ description: None
      name:
-        "PlonkVerifierForMultiTypeDataAggregation"
+        "VerifierProofType1"
    }
```

Generated with discovered.json: 0x7dd5879afdba65078bc0f42d885728316075d9e7

# Diff at Wed, 05 Jun 2024 13:36:11 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@dba0142405a65703b7e8a12a6df456ca91e8442d block: 19574554
- current block number: 20025964

## Description

This [upgrade](https://docs.linea.build/developers/linea-version#alpha-v32) is mainly about gas optimizations and does not change functionality. The bridge upgrade is minor, apart from it now being upgradeable by the timelock.

### LineaRollup.sol

- TransientStorageHelpers library added (for tstore'ing values)
- unsetVerifierAddress() function added to unset the verifier contract for a proof type
- Computation of finalized state and public input is now done using assembly

## Watched changes

```diff
    contract ERC20Bridge (0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319) {
    +++ description: None
      upgradeability.implementation:
-        "0x6ccfD65b0b14F67259C77Ca6267104e058dDB292"
+        "0xd52c09E67aF3BE0977B52b4817366e9BaB5dCFA2"
      upgradeability.admin:
-        "0x5B0bb17755FBa06028530682E2FD5bc373931768"
+        "0xF5058616517C068C7b8c7EbC69FF636Ade9066d6"
      implementations.0:
-        "0x6ccfD65b0b14F67259C77Ca6267104e058dDB292"
+        "0xd52c09E67aF3BE0977B52b4817366e9BaB5dCFA2"
    }
```

```diff
-   Status: DELETED
    contract ERC20BridgeProxyAdmin (0x5B0bb17755FBa06028530682E2FD5bc373931768)
    +++ description: None
```

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
      upgradeability.implementation:
-        "0x934Dd4C63E285551CEceF8459103554D0096c179"
+        "0x53fC68bFfC03D17804e5A901DE42d1eeF2e64562"
      implementations.0:
-        "0x934Dd4C63E285551CEceF8459103554D0096c179"
+        "0x53fC68bFfC03D17804e5A901DE42d1eeF2e64562"
      values.GENESIS_SHNARF:
-        "0x4f64fe1ce613546d34d666d8258c13c6296820fd13114d784203feb91276e838"
+        "0x47452a1b9ebadfe02bdd02f580fa1eba17680d57eec968a591644d05d78ee84f"
      values.sender:
-        "0x00000000000000000000000000000000075BCd15"
+        "0x0000000000000000000000000000000000000000"
      values.currentFinalizedState:
+        "0xdefa81791e0d707e911c19ca6336da4b78f81cf3e085e591c31b94155ede2b08"
    }
```

## Source code changes

```diff
.../ERC20Bridge/TokenBridge.sol                    | 111 ++-
 .../dev/null                                       | 146 ----
 .../zkEVM/LineaRollup.sol                          | 968 +++++++++++++--------
 3 files changed, 668 insertions(+), 557 deletions(-)
```

Generated with discovered.json: 0xb58a5128a27cb93b34481a9cfc0c0e196eef55fc

# Diff at Wed, 03 Apr 2024 10:10:46 GMT:

- chain: ethereum
- author: maciekop (<maciej.opala@l2beat.com>)
- comparing to: main@34d9eb99e785ccac44323b84405d78f9783b5cc2 block: 19538689
- current block number: 19574554

## Description

Rediscovery with new field added (upgradeability.threshold)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19538689 (main branch discovery), not current.

```diff
    contract AdminMultisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
    +++ description: None
      upgradeability.threshold:
+        "4 of 8 (50%)"
    }
```

Generated with discovered.json: 0x48387c3e14cc391fc0d151576e0a384601cfacae

# Diff at Tue, 26 Mar 2024 16:10:41 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@4e8ac43fb779e7ec6cf93295564b2550a80d90ad block: 19319390
- current block number: 19519696

## Description

This is an implementation upgrade that adds the ability to use blobs for data submission and deprecates the ability to finalize uncompressed blocks among smaller changes.

### LineaRollup

Main addition here is the submitBlobData() function and its dependencies related to kzg commitment / point evaluation.
Compressed blocks can still be finalized without proof.

### ZkEvmV2

The function for finalizing uncompressed blocks has been removed.

### PlonkVerifierForDataAggregation updated

The new verifier is the same as 0xfB0C26A89833762b65098dD66b6Ae04b34D153be but with 4 changed constants: VK_QL_COM_X, VK_QL_COM_Y, VK_QK_COM_X, VK_QK_COM_Y.
The old one was removed from the zkEVM contract. (proof type 0)

### Removed libraries

TransactionDecoder, Rlp and codec libraries have been removed due to being related to raw transaction decoding when finalizing uncompressed blocks.

## Watched changes

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
    +++ description: None
      upgradeability.implementation:
-        "0xAA4b3a9515c921996Abe7930bF75Eff7466a4457"
+        "0x934Dd4C63E285551CEceF8459103554D0096c179"
      implementations.0:
-        "0xAA4b3a9515c921996Abe7930bF75Eff7466a4457"
+        "0x934Dd4C63E285551CEceF8459103554D0096c179"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.1:
-        "0x1111111111111111111111111111111111111111"
+        "0x8AB455030E1Ea718e445f423Bb8D993dcAd24Cc4"
+++ description: Mapping of proof type to ZK Plonk Verifier contract
      values.verifiers.0:
-        "0xfB0C26A89833762b65098dD66b6Ae04b34D153be"
+        "0x1111111111111111111111111111111111111111"
      values.GENESIS_SHNARF:
+        "0x4f64fe1ce613546d34d666d8258c13c6296820fd13114d784203feb91276e838"
    }
```

```diff
-   Status: DELETED
    contract PlonkVerifierForDataAggregation (0xfB0C26A89833762b65098dD66b6Ae04b34D153be)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PlonkVerifierForMultiTypeDataAggregation (0x8AB455030E1Ea718e445f423Bb8D993dcAd24Cc4)
    +++ description: None
```

## Source code changes

```diff
.../meta.txt => /dev/null                          |   2 -
 .../PlonkVerifierForMultiTypeDataAggregation.sol}  |  12 +-
 .../meta.txt                                       |   2 +
 .../access/AccessControlUpgradeable.sol            |  12 +-
 .../security/ReentrancyGuardUpgradeable.sol        |   2 +-
 .../utils/ContextUpgradeable.sol                   |   8 +-
 .../utils/introspection/ERC165Upgradeable.sol      |   2 +-
 .../zkEVM/implementation/contracts/LineaRollup.sol | 288 +++++++++++++------
 .../zkEVM/implementation/contracts/ZkEvmV2.sol     | 188 +-----------
 .../contracts/interfaces/IGenericErrors.sol        |   2 +-
 .../contracts/interfaces/IMessageService.sol       |  16 +-
 .../contracts/interfaces/IPauseManager.sol         |  22 +-
 .../contracts/interfaces/IRateLimiter.sol          |  47 +--
 .../contracts/interfaces/l1/IL1MessageManager.sol  |  16 +-
 .../interfaces/l1/IL1MessageManagerV1.sol          |  10 +-
 .../contracts/interfaces/l1/IL1MessageService.sol  |  45 ++-
 .../contracts/interfaces/l1/ILineaRollup.sol       |  99 ++++++-
 .../contracts/interfaces/l1/IPlonkVerifier.sol     |   2 +-
 .../contracts/interfaces/l1/IZkEvmV2.sol           |  69 +----
 .../zkEVM/implementation/contracts/lib/Utils.sol   |   2 +-
 .../messageService/l1/L1MessageManager.sol         |   5 +-
 .../messageService/l1/L1MessageService.sol         |  33 +--
 .../messageService/l1/v1/L1MessageManagerV1.sol    |  49 +---
 .../messageService/l1/v1/L1MessageServiceV1.sol    |   7 +-
 .../messageService/lib/Codec.sol => /dev/null      |  28 --
 .../contracts/messageService/lib/PauseManager.sol  |   6 +-
 .../contracts/messageService/lib/RateLimiter.sol   |  12 +-
 .../messageService/lib/Rlp.sol => /dev/null        | 319 ---------------------
 .../lib/SparseMerkleTreeVerifier.sol               |   2 +-
 .../lib/TransactionDecoder.sol => /dev/null        |  94 ------
 .../zkEVM/implementation/meta.txt                  |   2 +-
 31 files changed, 457 insertions(+), 946 deletions(-)
```

Generated with discovered.json: 0xf601728a00dd36fda7e9e790618e91b1f1b4b7a2

# Diff at Tue, 27 Feb 2024 14:09:42 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@adf489177dd1f77aeea97ae8680a742bc6aec337 block: 19226416
- current block number: 19319390

## Description

Deleted two verifiers at `proofType = [6, 7]`. Both of them are identical and
only differ in the initial setup parameters.

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierFullLarge (0x2eDEa64BB8b45Fd87c05dC89286f1a60F4f4BEE0) {
    }
```

```diff
-   Status: DELETED
    contract PlonkVerifierFull (0x6312E56c17e1011dD0821558034a77BB60D06e1B) {
    }
```

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
      values.verifiers.7:
-        "0x2eDEa64BB8b45Fd87c05dC89286f1a60F4f4BEE0"
+        "0x1111111111111111111111111111111111111111"
      values.verifiers.6:
-        "0x6312E56c17e1011dD0821558034a77BB60D06e1B"
+        "0x1111111111111111111111111111111111111111"
    }
```

## Source code changes

```diff
.../verifiers/PlonkVerifierFull.sol => /dev/null   | 1337 --------------------
 .../PlonkVerifierFull/meta.txt => /dev/null        |    2 -
 .../PlonkVerifierFullLarge.sol => /dev/null        | 1337 --------------------
 .../PlonkVerifierFullLarge/meta.txt => /dev/null   |    2 -
 4 files changed, 2678 deletions(-)
```

Generated with discovered.json: 0xe1b854d9d1e0fdb4f36dc514fe720231b67a1c02

# Diff at Wed, 14 Feb 2024 13:10:31 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@c9d75a79ee568ba0a609342a536c18c36c61cf35 block: 19012997
- current block number: 19226416

## Description

Major upgrade. Mainly related to reducing fees with compression and aggregated proofs.

### ZkEvmV2

It's now inherited by the LineaRollup contract. The `setVerifierAddress` function has been moved to LineaRollup. The pause system has been tweaked but it's equivalent.
It's still possible to finalize blocks without proofs.

### LineaRollup

A VERIFIER_SETTER_ROLE is introduced that can call the `setVerifierAddress` function. Data and proof submission are now two separate steps.
Compressed data is posted using the `submitData` function and proofs are submitted with the `finalizeCompressedBlocksWithProofs` or `finalizeCompressedBlocksWithoutProof`.

### L1MessageManager

Inherited by LineaRollup. It has been renamed to L1MessageManagerV1 without big changes and it's now inherited by the new L1MessageManager. It mainly contains helper functions.

### L1MessageService

Inherited by LineaRollup. It has been renamed to L1MessageServiceV1 without big changes and it's now inherited by the new L1MessageService. It mainly contains helper functions.

Claiming messages now requires a Merkle proof. Previously, individual hashes for each message were saved but now they are aggregated.

## Watched changes

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
      upgradeability.implementation:
-        "0xb32c3D0dDb0063FfB15E8a50b40cC62230D820B3"
+        "0xAA4b3a9515c921996Abe7930bF75Eff7466a4457"
      implementations.0:
-        "0xb32c3D0dDb0063FfB15E8a50b40cC62230D820B3"
+        "0xAA4b3a9515c921996Abe7930bF75Eff7466a4457"
      values.accessControl.OPERATOR_ROLE.members[1]:
+        "0xa9268341831eFa4937537bc3e9EB36DbecE83C7e"
      values.accessControl.VERIFIER_SETTER_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xd6B95c960779c72B8C6752119849318E5d550574"]}
      values.GENERAL_PAUSE_TYPE:
-        "0x06193bb948d6b7a6fcbe51c193ccf2183bb5d979b6ae5d3a6971b8851461d3b0"
+        1
      values.L1_L2_PAUSE_TYPE:
-        "0x9a80e24e463f00a8763c4dcec6a92d07d33272fa5db895d8589be70dccb002df"
+        2
      values.L2_L1_PAUSE_TYPE:
-        "0x21ea2f4fee4bcb623de15ac222ea5c1464307d884f23394b78ddc07f9c9c7cd8"
+        3
      values.PROVING_SYSTEM_PAUSE_TYPE:
-        "0x3a56b1bd788a764cbd923badb6d0719f21f520455285bf6877e636d08708878d"
+        4
      values.verifiers.0:
-        "0x1111111111111111111111111111111111111111"
+        "0xfB0C26A89833762b65098dD66b6Ae04b34D153be"
      values.provenCompressedBlocksWithoutProof:
+        [2242752]
      values.provenNonCompressedBlocksWithoutProof:
+        []
      values.systemMigrationBlock:
+        19219000
      values.VERIFIER_SETTER_ROLE:
+        "0x32937fd5162e282df7e9a14a5073a2425321c7966eaf70ed6c838a1006d84c4c"
      errors:
-        {"provenCompressedBlocksWithoutProof":"Cannot find a matching event for DataFinalized","provenNonCompressedBlocksWithoutProof":"Cannot find a matching event for BlockFinalized"}
      derivedName:
-        "ZkEvmV2"
+        "LineaRollup"
    }
```

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
      values.roles.roles.1.functions.0xd19d4B5d358258f05D7B411E21A1460D11B0876F.pauseByType(bytes32):
-        {"options":"None","wildcarded":true,"parameters":[]}
      values.roles.roles.1.functions.0xd19d4B5d358258f05D7B411E21A1460D11B0876F.pauseByType(uint8):
+        {"options":"None","wildcarded":true,"parameters":[]}
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierForDataAggregation (0xfB0C26A89833762b65098dD66b6Ae04b34D153be) {
    }
```

## Source code changes

```diff
.../PlonkVerifierForDataAggregation.sol            | 1365 ++++++++++++++++++++
 .../.code/PlonkVerifierForDataAggregation/meta.txt |    2 +
 .../contracts/utils/structs/BitMaps.sol            |   51 +
 .../zkEVM/implementation/contracts/LineaRollup.sol |  438 +++++++
 .../zkEVM/implementation/contracts/ZkEvmV2.sol     |  156 +--
 .../contracts/interfaces/IGenericErrors.sol        |    7 +-
 .../contracts/interfaces/IMessageService.sol       |   16 +-
 .../contracts/interfaces/IPauseManager.sol         |   15 +-
 .../contracts/interfaces/IRateLimiter.sol          |   14 +-
 .../contracts/interfaces/l1/IL1MessageManager.sol  |   45 +
 .../interfaces/l1/IL1MessageManagerV1.sol}         |   16 +-
 .../contracts/interfaces/l1/IL1MessageService.sol  |   59 +
 .../contracts/interfaces/l1/ILineaRollup.sol       |  229 ++++
 .../contracts/interfaces/l1}/IPlonkVerifier.sol    |    5 +-
 .../contracts/interfaces/l1}/IZkEvmV2.sol          |   56 +-
 .../zkEVM/implementation/contracts/lib/Utils.sol   |   18 +
 .../messageService/l1/L1MessageManager.sol         |  133 +-
 .../messageService/l1/L1MessageService.sol         |  204 ++-
 .../messageService/l1/v1/L1MessageManagerV1.sol    |   94 ++
 .../messageService/l1/v1/L1MessageServiceV1.sol    |  138 ++
 .../contracts/messageService/lib/Codec.sol         |    8 +-
 .../contracts/messageService/lib/PauseManager.sol  |   91 +-
 .../contracts/messageService/lib/RateLimiter.sol   |   17 +-
 .../contracts/messageService/lib/Rlp.sol           |    5 +-
 .../lib/SparseMerkleTreeVerifier.sol               |   47 +
 .../messageService/lib/TransactionDecoder.sol      |   13 +-
 .../zkEVM/implementation/meta.txt                  |    4 +-
 27 files changed, 2829 insertions(+), 417 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19012997 (main branch discovery), not current.

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
      errors:
+        {"provenCompressedBlocksWithoutProof":"Cannot find a matching event for DataFinalized","provenNonCompressedBlocksWithoutProof":"Cannot find a matching event for BlockFinalized"}
    }
```

Generated with discovered.json: 0xf96825b03558d1edcc98e9c0f78df07f66bd73a2

# Diff at Mon, 15 Jan 2024 14:53:19 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@51b4576752b780b70ed977cf2d54041a7eb81039 block: 18618865
- current block number: 19012997

## Description

New role has been configured (`1`).
One and only member has been assigned (`0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8`).

Assigned member can now invoke:

- `pauseByType(bytes32)` on ZkEVM/MessageService (`0xd19d4B5d358258f05D7B411E21A1460D11B0876F`)
- `pause()` on ERC20Bridge (`0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319`)
- `pause()` on USDCBridge (`0x504A330327A089d8364C4ab3811Ee26976d388ce`)

## The member of this role can now invoke

## Watched changes

```diff
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
      upgradeability.modules[0]:
+        "0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8"
      values.roles.roles.1:
+        {"members":{"0x453B3A4b4d64B4E6f472A306c3D4Fc318C34bbA8":true},"targets":{"0xd19d4B5d358258f05D7B411E21A1460D11B0876F":{"clearance":"Function","options":"None"},"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319":{"clearance":"Function","options":"None"},"0x504A330327A089d8364C4ab3811Ee26976d388ce":{"clearance":"Function","options":"None"}},"functions":{"0xd19d4B5d358258f05D7B411E21A1460D11B0876F":{"pauseByType(bytes32)":{"options":"None","wildcarded":true,"parameters":[]}},"0x051F1D88f0aF5763fB888eC4378b4D8B29ea3319":{"pause()":{"options":"None","wildcarded":true,"parameters":[]}},"0x504A330327A089d8364C4ab3811Ee26976d388ce":{"pause()":{"options":"None","wildcarded":true,"parameters":[]}}},"compValues":{},"compValuesOneOf":{}}
    }
```

# Diff at Thu, 23 Nov 2023 15:07:23 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2ff45714640abe4c50d283967078888d4af81d78

## Description

Added a new module to the AdminMultisig called Roles. The owner of this module
(the AdminMultisig itself) can grant or remove access to given targets (whole
contracts) or just a certain function in a given contract per role. The module
checks if the message sender has a given role and checks if the role is allowed
to execute a given operation. This whole module seems like it solves the same
issue as AccessControl but with more granularity just like the extended
AccessControl in Scroll.

## Watched changes

```diff
    contract AdminMultisig (0x892bb7EeD71efB060ab90140e7825d8127991DD3) {
      upgradeability.modules[0]:
+        "0xF24f1DC519d88246809B660eb56D94048575d083"
    }
```

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
      values.limitInWei:
-        "6250000000000000000000"
+        "18750000000000000000000"
    }
```

```diff
+   Status: CREATED
    contract MultiSend (0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761) {
    }
```

```diff
+   Status: CREATED
    contract Roles (0xF24f1DC519d88246809B660eb56D94048575d083) {
    }
```

## Source code changes

```diff
.../linea/ethereum/.code/MultiSend/MultiSend.sol   |  66 ++
 .../linea/ethereum/.code/MultiSend/meta.txt        |   2 +
 .../safe-contracts/contracts/common/Enum.sol       |   8 +
 .../contracts/interfaces/IERC165.sol               |  15 +
 .../@gnosis.pm/zodiac/contracts/core/Modifier.sol  | 134 +++
 .../@gnosis.pm/zodiac/contracts/core/Module.sol    | 116 +++
 .../zodiac/contracts/factory/FactoryFriendly.sol   |  10 +
 .../zodiac/contracts/guard/BaseGuard.sol           |  38 +
 .../zodiac/contracts/guard/Guardable.sol           |  31 +
 .../zodiac/contracts/interfaces/IAvatar.sol        |  66 ++
 .../zodiac/contracts/interfaces/IGuard.sol         |  22 +
 .../access/OwnableUpgradeable.sol                  |  78 ++
 .../proxy/utils/Initializable.sol                  |  46 +
 .../utils/ContextUpgradeable.sol                   |  31 +
 .../ethereum/.code/Roles/contracts/Permissions.sol | 984 +++++++++++++++++++++
 .../linea/ethereum/.code/Roles/contracts/Roles.sol | 406 +++++++++
 .../linea/ethereum/.code/Roles/meta.txt            |   2 +
 17 files changed, 2055 insertions(+)
```

# Diff at Mon, 16 Oct 2023 07:14:10 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@a2d21b0282f36d2369596c2fe3bb3e7746063abe

## Description

Unused verifier contracts are set to 0x111. The reason is that every position in the array corresponds to a proof type, therefore when a new proof type is introduced, a new verifier is added, and when a proof type is removed, the corresponding verifier is set to 0x111. My guess on why it is set to 0x111 and not 0x0 is that it allows to throw a different error in the verifier contract (deprecated proof), which is more informative than the error thrown when the verifier is not found (out of bounds).

## Watched changes

```diff
-   Status: DELETED
    contract PlonkVerifierFullLarge (0xa4F1155202D36348097b7488b0D2365fA91f8CaC) {
    }
```

```diff
-   Status: DELETED
    contract PlonkVerifierFull (0xc01E6807DB9Fb9cC75E9Fe622ba8e7f3eB9f2B32) {
    }
```

```diff
-   Status: DELETED
    contract PlonkVerifierFull2 (0xC84832f69bFFbC1A94E44a157A342766E959ED27) {
    }
```

```diff
    contract zkEVM (0xd19d4B5d358258f05D7B411E21A1460D11B0876F) {
      values.verifiers[9]:
+        "0x0000000000000000000000000000000000000000"
      values.verifiers[8]:
+        "0x0000000000000000000000000000000000000000"
      values.verifiers[7]:
+        "0x2eDEa64BB8b45Fd87c05dC89286f1a60F4f4BEE0"
      values.verifiers[6]:
+        "0x6312E56c17e1011dD0821558034a77BB60D06e1B"
      values.verifiers[5]:
+        "0x0000000000000000000000000000000000000000"
      values.verifiers[4]:
+        "0x1111111111111111111111111111111111111111"
      values.verifiers.3:
-        "0xC84832f69bFFbC1A94E44a157A342766E959ED27"
+        "0x1111111111111111111111111111111111111111"
      values.verifiers.1:
-        "0xa4F1155202D36348097b7488b0D2365fA91f8CaC"
+        "0x1111111111111111111111111111111111111111"
      values.verifiers.0:
-        "0xc01E6807DB9Fb9cC75E9Fe622ba8e7f3eB9f2B32"
+        "0x1111111111111111111111111111111111111111"
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierFullLarge (0x2eDEa64BB8b45Fd87c05dC89286f1a60F4f4BEE0) {
    }
```

```diff
+   Status: CREATED
    contract PlonkVerifierFull (0x6312E56c17e1011dD0821558034a77BB60D06e1B) {
    }
```

## Source code changes

```diff
.../PlonkVerifierFull/PlonkVerifierFull.sol        | 1754 +++++++++++---------
 .../PlonkVerifierFull/Utils.sol => /dev/null       |   83 -
 .../PlonkVerifierFull/meta.txt                     |    2 +-
 .../PlonkVerifierFull.sol => /dev/null             | 1223 --------------
 .../PlonkVerifierFull2/meta.txt => /dev/null       |    2 -
 .../PlonkVerifierFullLarge.sol                     | 1154 +++++++------
 .../PlonkVerifierFullLarge/Utils.sol => /dev/null  |   83 -
 .../PlonkVerifierFullLarge/meta.txt                |    2 +-
 8 files changed, 1585 insertions(+), 2718 deletions(-)
```

