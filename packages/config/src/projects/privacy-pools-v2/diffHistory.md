Generated with discovered.json: 0xdbbfebedad7200f601f54b6524366d9f4fe8056f

# Diff at Tue, 15 Dec 2026 11:59:51 GMT:

- id: c79628c9
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e0a2dddca01af07540114e2475dfd1aac059cc6 block: 1796886488
- current timestamp: 1796886488

## Description

No onchain change. PoolVault, Entrypoint, Keystore and ASPRegistry are upgradable by the UPGRADER_ROLE holder in AccessRouter.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886488 (main branch discovery), not current.

```diff
    contract PoolVault (eth:0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed) [privacy-pools-v2/PoolVault] {
    +++ description: Holds every pool asset and the state tree of note commitments and spent nullifiers.
+++ description: Accounts holding UPGRADER_ROLE in AccessRouter, authorized to upgrade PoolVault and replace its verifiers.
+++ severity: HIGH
      values.upgraders:
+        ["eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"]
      fieldMeta.upgraders:
+        {"severity":"HIGH","description":"Accounts holding UPGRADER_ROLE in AccessRouter, authorized to upgrade PoolVault and replace its verifiers.","type":"PERMISSION"}
    }
```

```diff
    contract ASPRegistry (eth:0x259C0BEa1d783c202509BD3b2688d23b8AEf58B0) [privacy-pools-v2/ASPRegistry] {
    +++ description: Publishes the association set provider's approved-label roots with their IPFS CIDs, and receives the data that ties each deposit to its label, encrypted to the ASP.
+++ description: Accounts holding UPGRADER_ROLE in AccessRouter, authorized to upgrade ASPRegistry.
+++ severity: HIGH
      values.upgraders:
+        ["eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"]
      fieldMeta:
+        {"upgraders":{"severity":"HIGH","description":"Accounts holding UPGRADER_ROLE in AccessRouter, authorized to upgrade ASPRegistry.","type":"PERMISSION"}}
    }
```

```diff
    contract Keystore (eth:0x6E463391c79b7e1A88eF26E0B023f9A6C9938a71) [privacy-pools-v2/Keystore] {
    +++ description: Account registry of Privacy Pools v2: one leaf per account with its nullifying key hash and auth policy, plus an optional X25519 viewing public key.
+++ description: Accounts holding UPGRADER_ROLE in AccessRouter, authorized to upgrade Keystore.
+++ severity: HIGH
      values.upgraders:
+        ["eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"]
      fieldMeta.upgraders:
+        {"severity":"HIGH","description":"Accounts holding UPGRADER_ROLE in AccessRouter, authorized to upgrade Keystore.","type":"PERMISSION"}
    }
```

```diff
    contract Entrypoint (eth:0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3) [privacy-pools-v2/Entrypoint] {
    +++ description: Deposit gate of Privacy Pools v2. It checks each deposit against its asset's configuration and keeps the vetting fee.
+++ description: Accounts holding UPGRADER_ROLE in AccessRouter, authorized to upgrade Entrypoint.
+++ severity: HIGH
      values.upgraders:
+        ["eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"]
      fieldMeta.upgraders:
+        {"severity":"HIGH","description":"Accounts holding UPGRADER_ROLE in AccessRouter, authorized to upgrade Entrypoint.","type":"PERMISSION"}
    }
```

```diff
    contract SafeL2 (eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6) [GnosisSafe] {
    +++ description: None
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160","description":"replace the vault's verifiers, registries and tree limits.","role":".upgraders"}
      receivedPermissions.5:
-        {"permission":"interact","from":"eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160","description":"upgrade the PoolVault, Entrypoint, Keystore and ASPRegistry, and replace the vault's verifiers, registries and tree limits.","role":".upgraders"}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed","role":".upgraders"}
      receivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0x259C0BEa1d783c202509BD3b2688d23b8AEf58B0","role":".upgraders"}
      receivedPermissions.12:
+        {"permission":"upgrade","from":"eth:0x6E463391c79b7e1A88eF26E0B023f9A6C9938a71","role":".upgraders"}
      receivedPermissions.13:
+        {"permission":"upgrade","from":"eth:0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3","role":".upgraders"}
    }
```

Generated with discovered.json: 0x16eed20267fb3fa1d360651066b8446394cc7e59

# Diff at Mon, 14 Dec 2026 17:53:12 GMT:

- id: 316b7bd9
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796886488
- current timestamp: 1796886488

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886488 (main branch discovery), not current.

```diff
    contract PrivacyPoolRelay (eth:0x01a8Fa4dbb60187aD8d3c3d08E7Fb8C14198A461) [privacy-pools-v2/PrivacyPoolRelay] {
    +++ description: Withdrawal processor that submits the transact proof and pays the recipient and the relayer's fee, capped per asset.
      values.$bytecodeAddresses:
+        ["eth:0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed","eth:0x55649E01B5Df198D18D95b5cc5051630cfD45564","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","eth:0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3"]
    }
```

```diff
    contract Transact4x5Verifier (eth:0x01b4954E3b3C1F68785f60D7465c38C31266bfab) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact1x2Verifier (eth:0x0e13d94235d8a0d8f9fC3B63BB41D666eF0677Ed) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract PoolVault (eth:0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed) [privacy-pools-v2/PoolVault] {
    +++ description: Holds every pool asset and the state tree of note commitments and spent nullifiers.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160","eth:0x4443338EF595F44e0121df4C21102677B142ECF0","eth:0x5F89cD5c3610c2AD870B1b33126d209fECdb69c7","eth:0x615CCfBe2d6A018993bb398FBEEA410a861Ce02A","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract PPRouterUSDT (eth:0x13a0b86bac3e0C29bd64fED7BCD2EE84f371f41C) [privacy-pools-v2/PPRouter] {
    +++ description: Yield router for one share token. It wraps deposits of the underlying into shares, and unwraps withdrawn shares to pay the recipient and the relayer fee.
      values.$bytecodeAddresses:
+        ["eth:0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed","eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92","eth:0x23878914EFE38d27C4D67Ab83ed1b93A74D4086a","eth:0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2","eth:0xA4cF419558Ef36CC6FfB666195684dC963910426","eth:0xDC3D922df81FC7B7f58229431ED91acB0482f3A5","eth:0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract Transact5x3Verifier (eth:0x20D4B794A2A1ae7A34AF184172dd931d3ff2Fa32) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact1x1Verifier (eth:0x21347145497569b34efAB7d73952208866520042) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract ASPRegistry (eth:0x259C0BEa1d783c202509BD3b2688d23b8AEf58B0) [privacy-pools-v2/ASPRegistry] {
    +++ description: Publishes the association set provider's approved-label roots with their IPFS CIDs, and receives the data that ties each deposit to its label, encrypted to the ASP.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x046991310B099e86af239d3A4F3AB3e196F24EC7","eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160"]
    }
```

```diff
    contract Transact2x1Verifier (eth:0x338625F2199675D2aC4Fbf7A89567864ac990710) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract PPYieldTokenZapETH (eth:0x33c1eEf370bBb447414156CFc4fDABD434776EAf) [privacy-pools-v2/PPYieldTokenZap] {
    +++ description: Converts between a share token and its underlying in one call, through Aave v3.
      values.$bytecodeAddresses:
+        ["eth:0x4d5F47FA6A74757f35C14fD3a6Ef8E3C9BC514E8","eth:0x66051920D25af4E3596A8a46309F4D045F9D83B7","eth:0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"]
    }
```

```diff
    contract Transact1x4Verifier (eth:0x3ee4A00e0ba1AC0Ef8aD3e4b541CA42FBB4592c3) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract AccessRouter (eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160) [privacy-pools-v2/AccessRouter] {
    +++ description: Role registry the Privacy Pools v2 core contracts check. No role has a delay.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Transact4x2Verifier (eth:0x454F1Da26DD4c7c89a849019BeC4c7C7C404d3A4) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact4x4Verifier (eth:0x4Cb752CEF56a5095321Ed72699cD7A699D48F4b5) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact3x1Verifier (eth:0x579f6734d35937b8432BA8FfC17C3120eb657c82) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract RagequitVerifier (eth:0x5a06582115953E2cAbeD8e6A0EeAE35BA430118f) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Transact5x1Verifier (eth:0x61573Cf3c3A20C9739b68B8e742Ca51971387Cb5) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact2x5Verifier (eth:0x62Cf8963300F284016daE0cD19f5D9BC60846a46) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract ppETH (eth:0x66051920D25af4E3596A8a46309F4D045F9D83B7) [privacy-pools-v2/PPYieldToken] {
    +++ description: ERC-4626 share token over an Aave v3 aToken, the asset the pool holds for a yield deposit. The admin's fee applies to the yield only.
      values.$bytecodeAddresses:
+        ["eth:0x4d5F47FA6A74757f35C14fD3a6Ef8E3C9BC514E8"]
    }
```

```diff
    contract Keystore (eth:0x6E463391c79b7e1A88eF26E0B023f9A6C9938a71) [privacy-pools-v2/Keystore] {
    +++ description: Account registry of Privacy Pools v2: one leaf per account with its nullifying key hash and auth policy, plus an optional X25519 viewing public key.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160","eth:0x4443338EF595F44e0121df4C21102677B142ECF0","eth:0x615CCfBe2d6A018993bb398FBEEA410a861Ce02A","eth:0x7b915008ffa267271e9E328430FE328eA02C5F04"]
    }
```

```diff
    contract Transact5x4Verifier (eth:0x766c2F31483935CD55355fcE00fc5eDB82A15acC) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact3x2Verifier (eth:0x76D574559765fd4b90903fFa682964Ae7e7e878a) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract PPRouterETH (eth:0x77613D670BB9fD48A9898D0eac8ebf21B566F960) [privacy-pools-v2/PPRouter] {
    +++ description: Yield router for one share token. It wraps deposits of the underlying into shares, and unwraps withdrawn shares to pay the recipient and the relayer fee.
      values.$bytecodeAddresses:
+        ["eth:0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed","eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92","eth:0x33c1eEf370bBb447414156CFc4fDABD434776EAf","eth:0x4d5F47FA6A74757f35C14fD3a6Ef8E3C9BC514E8","eth:0x66051920D25af4E3596A8a46309F4D045F9D83B7","eth:0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3"]
    }
```

```diff
    contract Transact5x5Verifier (eth:0x7BeE2554970A749D7671424DFa3fAbE15d7e4BD8) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact5x2Verifier (eth:0x8ABfb288dAc87392EaFdD59F6809825fcA0e8b85) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact4x1Verifier (eth:0x909ECAF2A4959726a2BC3d82Fc837B8D3F1c61d3) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact4x3Verifier (eth:0x95dEC97ac78E8C0FfDc6315FDc0A0791238b93A3) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract PPYieldTokenZapUSDC (eth:0x9Ea986BcDF6784D85B518b15bEEE1E65b585817B) [privacy-pools-v2/PPYieldTokenZap] {
    +++ description: Converts between a share token and its underlying in one call, through Aave v3.
      values.$bytecodeAddresses:
+        ["eth:0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2","eth:0x98C23E9d8f34FEFb1B7BD6a91B7FF122F4e16F5c","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xC246aFb23482fF9596E9cee5f1f678eFe0EB1ad6"]
    }
```

```diff
    contract ppUSDT (eth:0xA4cF419558Ef36CC6FfB666195684dC963910426) [privacy-pools-v2/PPYieldToken] {
    +++ description: ERC-4626 share token over an Aave v3 aToken, the asset the pool holds for a yield deposit. The admin's fee applies to the yield only.
      values.$bytecodeAddresses:
+        ["eth:0x23878914EFE38d27C4D67Ab83ed1b93A74D4086a"]
    }
```

```diff
    contract Transact2x2Verifier (eth:0xAc716f21626994c4264eA457Fe208071050611B5) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact3x3Verifier (eth:0xAeCDf3E27A602f23cEc2E5CE250093b3E806D041) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact2x3Verifier (eth:0xB8aa00333b8D6958da72A15D59179BbDD1e49064) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract ppUSDC (eth:0xC246aFb23482fF9596E9cee5f1f678eFe0EB1ad6) [privacy-pools-v2/PPYieldToken] {
    +++ description: ERC-4626 share token over an Aave v3 aToken, the asset the pool holds for a yield deposit. The admin's fee applies to the yield only.
      values.$bytecodeAddresses:
+        ["eth:0x98C23E9d8f34FEFb1B7BD6a91B7FF122F4e16F5c"]
    }
```

```diff
    contract Transact1x3Verifier (eth:0xC5E1D9D9CF12E796Ec8E072646c6BF29A1e55382) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Entrypoint (eth:0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3) [privacy-pools-v2/Entrypoint] {
    +++ description: Deposit gate of Privacy Pools v2. It checks each deposit against its asset's configuration and keeps the vetting fee.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160","eth:0xCe641ED02c54b074BE5d04CE345D1CedEaAF39eD","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract RelaySwaps (eth:0xd0395c08DD8eA7671a7A65bDca8E473e8E8260a8) [privacy-pools-v2/RelaySwaps] {
    +++ description: Withdrawal processor that swaps the withdrawn asset through an approved aggregator router, unwrapping yield shares through an approved zap first where needed, with the swap calldata bound into the proof.
      values.$bytecodeAddresses:
+        ["eth:0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed","eth:0x2066616C6c6261636B416464726573732C616464","eth:0x20726563697069656E742c616464726573732066","eth:0x70656e64696E675075624b65792C627974657320","eth:0x73206F7574707574546f6B656e2C616464726573","eth:0x745265736375652875696E743235362063686169","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","eth:0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3"]
    }
```

```diff
    contract SafeL2 (eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract PPYieldTokenZapUSDT (eth:0xDC3D922df81FC7B7f58229431ED91acB0482f3A5) [privacy-pools-v2/PPYieldTokenZap] {
    +++ description: Converts between a share token and its underlying in one call, through Aave v3.
      values.$bytecodeAddresses:
+        ["eth:0x23878914EFE38d27C4D67Ab83ed1b93A74D4086a","eth:0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2","eth:0xA4cF419558Ef36CC6FfB666195684dC963910426","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract Transact3x4Verifier (eth:0xe0aec1eE10eBfCDcB09b6e5a7ea6Ae34D066219d) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract PPRouterUSDC (eth:0xe76E793d776c1e207aD7a7fa7C57d27420d85110) [privacy-pools-v2/PPRouter] {
    +++ description: Yield router for one share token. It wraps deposits of the underlying into shares, and unwraps withdrawn shares to pay the recipient and the relayer fee.
      values.$bytecodeAddresses:
+        ["eth:0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed","eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92","eth:0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2","eth:0x98C23E9d8f34FEFb1B7BD6a91B7FF122F4e16F5c","eth:0x9Ea986BcDF6784D85B518b15bEEE1E65b585817B","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xC246aFb23482fF9596E9cee5f1f678eFe0EB1ad6","eth:0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3"]
    }
```

```diff
    contract DepositVerifier (eth:0xEe96Ca04d2Ab2eC9A8803eb78F39b2875dFF6fdf) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact2x4Verifier (eth:0xF1C6c55B70EC3Df923f5E9bcd64aee5c3073C42c) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact1x5Verifier (eth:0xfa0138C5dE45E520AbA349BE38a827DAb470f70A) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Transact3x5Verifier (eth:0xFdF4EbC7645E1F4c04aE33285b6e3f78e4A3a275) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

Generated with discovered.json: 0x3b24d11211ca7d900ded16d0a389a850028a9bcc

# Diff at Mon, 07 Dec 2026 10:11:27 GMT:

- id: c1197eaa
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796203527
- current timestamp: 1796203527

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796203527 (main branch discovery), not current.

```diff
    contract PrivacyPoolRelay (eth:0x01a8Fa4dbb60187aD8d3c3d08E7Fb8C14198A461) [privacy-pools-v2/PrivacyPoolRelay] {
    +++ description: Withdrawal processor that submits the transact proof and pays the recipient and the relayer's fee, capped per asset.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Transact4x5Verifier (eth:0x01b4954E3b3C1F68785f60D7465c38C31266bfab) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact1x2Verifier (eth:0x0e13d94235d8a0d8f9fC3B63BB41D666eF0677Ed) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact5x3Verifier (eth:0x20D4B794A2A1ae7A34AF184172dd931d3ff2Fa32) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact1x1Verifier (eth:0x21347145497569b34efAB7d73952208866520042) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact2x1Verifier (eth:0x338625F2199675D2aC4Fbf7A89567864ac990710) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact1x4Verifier (eth:0x3ee4A00e0ba1AC0Ef8aD3e4b541CA42FBB4592c3) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact4x2Verifier (eth:0x454F1Da26DD4c7c89a849019BeC4c7C7C404d3A4) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact4x4Verifier (eth:0x4Cb752CEF56a5095321Ed72699cD7A699D48F4b5) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact3x1Verifier (eth:0x579f6734d35937b8432BA8FfC17C3120eb657c82) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract RagequitVerifier (eth:0x5a06582115953E2cAbeD8e6A0EeAE35BA430118f) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact5x1Verifier (eth:0x61573Cf3c3A20C9739b68B8e742Ca51971387Cb5) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact2x5Verifier (eth:0x62Cf8963300F284016daE0cD19f5D9BC60846a46) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Keystore (eth:0x6E463391c79b7e1A88eF26E0B023f9A6C9938a71) [privacy-pools-v2/Keystore] {
    +++ description: Account registry of Privacy Pools v2: one leaf per account with its nullifying key hash and auth policy, plus an optional X25519 viewing public key.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Transact5x4Verifier (eth:0x766c2F31483935CD55355fcE00fc5eDB82A15acC) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact3x2Verifier (eth:0x76D574559765fd4b90903fFa682964Ae7e7e878a) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact5x5Verifier (eth:0x7BeE2554970A749D7671424DFa3fAbE15d7e4BD8) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact5x2Verifier (eth:0x8ABfb288dAc87392EaFdD59F6809825fcA0e8b85) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact4x1Verifier (eth:0x909ECAF2A4959726a2BC3d82Fc837B8D3F1c61d3) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact4x3Verifier (eth:0x95dEC97ac78E8C0FfDc6315FDc0A0791238b93A3) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact2x2Verifier (eth:0xAc716f21626994c4264eA457Fe208071050611B5) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact3x3Verifier (eth:0xAeCDf3E27A602f23cEc2E5CE250093b3E806D041) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact2x3Verifier (eth:0xB8aa00333b8D6958da72A15D59179BbDD1e49064) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact1x3Verifier (eth:0xC5E1D9D9CF12E796Ec8E072646c6BF29A1e55382) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract SafeL2 (eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Transact3x4Verifier (eth:0xe0aec1eE10eBfCDcB09b6e5a7ea6Ae34D066219d) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract DepositVerifier (eth:0xEe96Ca04d2Ab2eC9A8803eb78F39b2875dFF6fdf) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact2x4Verifier (eth:0xF1C6c55B70EC3Df923f5E9bcd64aee5c3073C42c) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact1x5Verifier (eth:0xfa0138C5dE45E520AbA349BE38a827DAb470f70A) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Transact3x5Verifier (eth:0xFdF4EbC7645E1F4c04aE33285b6e3f78e4A3a275) [privacy-pools-v2/Groth16Verifier] {
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

Generated with discovered.json: 0x91156fc679826a4f5ebd4d8cfff691cfb1ca7259

# Diff at Thu, 03 Dec 2026 12:03:39 GMT:

- id: 5e81e4f7
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2e23e0d06cc2f6fb5ec0a5960885d37bd3fb88b8
- current timestamp: 1796299419

## Description

Start monitoring published audit reports

## Offchain changes

```diff
    audits {
+     {"0xbow-io/privacy-pools-v2-monorepo:audits/2026-08-auditware.md":{"sha":"6b3fced916fc622b37b1c4c7688127171fc2e5aa","size":10821},"0xbow-io/privacy-pools-v2-monorepo:audits/2026-09-consensys-diligence.md":{"sha":"733d08603c1b6731fbd10fd9151dfd3324586a7d","size":669321}}
    }
```

# Diff at Fri, 13 Nov 2026 13:04:08 GMT:

- id: c7307c41
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ced572b97485e6dc1fc02f958ee2a731593430e block: 1793024667
- current timestamp: 1794568065

## Description

The EOA owner of RelaySwaps transferred ownership to the 2/4 Safe eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6, which already holds every AccessRouter admin role. Approving swap routers and zaps and rescuing tokens now takes 2 of 4 signers instead of one key.

## Watched changes

```diff
-   Status: DELETED
    EOA (eth:0x0967755AfA2016866D12EefB820705026842dCe8)
    +++ description: None
```

```diff
    contract RelaySwaps (eth:0xd0395c08DD8eA7671a7A65bDca8E473e8E8260a8) [privacy-pools-v2/RelaySwaps] {
    +++ description: Withdrawal processor that swaps the withdrawn asset through an approved aggregator router, unwrapping yield shares through an approved zap first where needed, with the swap calldata bound into the proof.
+++ severity: HIGH
      values.owner:
-        "eth:0x0967755AfA2016866D12EefB820705026842dCe8"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
    }
```

```diff
    contract SafeL2 (eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6) [GnosisSafe] {
    +++ description: None
      receivedPermissions.9:
+        {"permission":"interact","from":"eth:0xd0395c08DD8eA7671a7A65bDca8E473e8E8260a8","description":"approve the aggregator routers and yield zaps that RelaySwaps sends withdrawn funds through, and rescue any token it holds, such as bridge refunds.","role":".owner"}
    }
```

Generated with discovered.json: 0xd07b7d499fcdc84534e3de731a65ff864d91a2ba

# Diff at Mon, 26 Oct 2026 14:25:49 GMT:

- id: 6bd52cf6
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2fdfb735f35d3ca1562723ce81893cc4afb9f5f6 block: 1792559137
- current timestamp: 1793024667

## Description

Every AccessRouter admin role and the three yield shares moved from an EOA to a 2/4 Safe, without a delay. RelaySwaps is verified now and gets a template. maxStateTreeSize is HIGH, since lowering it stops ragequit.

## Watched changes

```diff
    EOA (eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160","description":"enable or disable assets, set minimum deposits, vetting fees of up to 99.99% and relayer fee caps, and sweep fees held by the Entrypoint.","role":".entrypointManagers"},{"permission":"interact","from":"eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160","description":"grant and revoke the ops admin, upgrader, unpauser and depositor roles.","role":".defaultAdmins"},{"permission":"interact","from":"eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160","description":"grant and revoke the pauser, entrypoint manager and postman roles.","role":".opsAdmins"},{"permission":"interact","from":"eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160","description":"pause deposits and transacts in the PoolVault.","role":".pausers"},{"permission":"interact","from":"eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160","description":"unpause the PoolVault.","role":".unpausers"},{"permission":"interact","from":"eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160","description":"upgrade the PoolVault, Entrypoint, Keystore and ASPRegistry, and replace the vault's verifiers, registries and tree limits.","role":".upgraders"},{"permission":"interact","from":"eth:0x66051920D25af4E3596A8a46309F4D045F9D83B7","description":"set the yield fee up to 20%, claim fees, pause minting, set a rewards controller and rescue tokens other than the backing aToken.","role":".owner"},{"permission":"interact","from":"eth:0xA4cF419558Ef36CC6FfB666195684dC963910426","description":"set the yield fee up to 20%, claim fees, pause minting, set a rewards controller and rescue tokens other than the backing aToken.","role":".owner"},{"permission":"interact","from":"eth:0xC246aFb23482fF9596E9cee5f1f678eFe0EB1ad6","description":"set the yield fee up to 20%, claim fees, pause minting, set a rewards controller and rescue tokens other than the backing aToken.","role":".owner"}]
    }
```

```diff
    contract AccessRouter (eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160) [privacy-pools-v2/AccessRouter] {
    +++ description: Role registry the Privacy Pools v2 core contracts check. No role has a delay.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
      values.accessControl.PAUSER_ROLE.members.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
      values.accessControl.ENTRYPOINT_MANAGER_ROLE.members.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
      values.accessControl.OPS_ADMIN_ROLE.members.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
      values.accessControl.UPGRADER_ROLE.members.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
      values.accessControl.UNPAUSER_ROLE.members.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
+++ severity: HIGH
      values.defaultAdmins.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
+++ severity: MEDIUM
      values.entrypointManagers.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
+++ severity: HIGH
      values.opsAdmins.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
+++ severity: MEDIUM
      values.pausers.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
+++ severity: MEDIUM
      values.unpausers.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
+++ severity: HIGH
      values.upgraders.0:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
    }
```

```diff
    contract ppETH (eth:0x66051920D25af4E3596A8a46309F4D045F9D83B7) [privacy-pools-v2/PPYieldToken] {
    +++ description: ERC-4626 share token over an Aave v3 aToken, the asset the pool holds for a yield deposit. The admin's fee applies to the yield only.
      values.admin:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
      values.owner:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
    }
```

```diff
    contract ppUSDT (eth:0xA4cF419558Ef36CC6FfB666195684dC963910426) [privacy-pools-v2/PPYieldToken] {
    +++ description: ERC-4626 share token over an Aave v3 aToken, the asset the pool holds for a yield deposit. The admin's fee applies to the yield only.
      values.admin:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
      values.owner:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
    }
```

```diff
    contract ppUSDC (eth:0xC246aFb23482fF9596E9cee5f1f678eFe0EB1ad6) [privacy-pools-v2/PPYieldToken] {
    +++ description: ERC-4626 share token over an Aave v3 aToken, the asset the pool holds for a yield deposit. The admin's fee applies to the yield only.
      values.admin:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
      values.owner:
-        "eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92"
+        "eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6"
    }
```

```diff
+   Status: CREATED
    EOA (eth:0x98AdDcc75931795eB66c52cA954541c18535E3c0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SafeL2 (eth:0xd563affc5ccA233514426e725c2d0b12C516a3e6) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
.../privacy-pools-v2/.flat/SafeL2/SafeL2.sol       | 1286 ++++++++++++++++++++
 .../privacy-pools-v2/.flat/SafeL2/SafeProxy.p.sol  |   42 +
 2 files changed, 1328 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792559137 (main branch discovery), not current.

```diff
    EOA (eth:0x0967755AfA2016866D12EefB820705026842dCe8) {
    +++ description: None
      receivedPermissions.0.description:
-        "approve the aggregator routers and yield zaps that RelaySwaps sends withdrawn funds through."
+        "approve the aggregator routers and yield zaps that RelaySwaps sends withdrawn funds through, and rescue any token it holds, such as bridge refunds."
    }
```

```diff
    contract PoolVault (eth:0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed) [privacy-pools-v2/PoolVault] {
    +++ description: Holds every pool asset and the state tree of note commitments and spent nullifiers.
      fieldMeta.maxStateTreeSize.severity:
-        "LOW"
+        "HIGH"
    }
```

```diff
    EOA (eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92) {
    +++ description: None
      receivedPermissions.6.description:
-        "set the yield fee up to 20%, claim fees, pause minting, set the Aave rewards controller and rescue tokens other than the backing aToken."
+        "set the yield fee up to 20%, claim fees, pause minting, set a rewards controller and rescue tokens other than the backing aToken."
      receivedPermissions.7.description:
-        "set the yield fee up to 20%, claim fees, pause minting, set the Aave rewards controller and rescue tokens other than the backing aToken."
+        "set the yield fee up to 20%, claim fees, pause minting, set a rewards controller and rescue tokens other than the backing aToken."
      receivedPermissions.8.description:
-        "set the yield fee up to 20%, claim fees, pause minting, set the Aave rewards controller and rescue tokens other than the backing aToken."
+        "set the yield fee up to 20%, claim fees, pause minting, set a rewards controller and rescue tokens other than the backing aToken."
    }
```

```diff
    contract RelaySwaps (eth:0xd0395c08DD8eA7671a7A65bDca8E473e8E8260a8) [privacy-pools-v2/RelaySwaps] {
    +++ description: Withdrawal processor that swaps the withdrawn asset through an approved aggregator router, unwrapping yield shares through an approved zap first where needed, with the swap calldata bound into the proof.
      unverified:
-        true
      description:
-        "Withdrawal processor that swaps the withdrawn asset through an approved aggregator router, with the swap calldata bound into the proof."
+        "Withdrawal processor that swaps the withdrawn asset through an approved aggregator router, unwrapping yield shares through an approved zap first where needed, with the swap calldata bound into the proof."
      values.approvedZapList:
+        ["eth:0x9Ea986BcDF6784D85B518b15bEEE1E65b585817B","eth:0xDC3D922df81FC7B7f58229431ED91acB0482f3A5","eth:0x33c1eEf370bBb447414156CFc4fDABD434776EAf"]
      values.ENTRYPOINT:
+        "eth:0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3"
      values.NATIVE_ASSET:
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.POOL:
+        "eth:0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed"
      values.ROUTING_TYPEHASH:
+        "0xe11f9c010588c4c3c1b43d85f2825f9bb06ba076295d1e7b89d5e0a8b3ad1f7e"
      implementationNames.eth:0xd0395c08DD8eA7671a7A65bDca8E473e8E8260a8:
-        ""
+        "RelaySwaps"
      template:
+        "privacy-pools-v2/RelaySwaps"
      sourceHashes:
+        ["0xd7dea0ccf32266bccfea5f538324c1c915194aaf691347720a0f2f5a26e91459"]
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0xe957b0db264a854916d1c5a44bbc64e6f1576170

# Diff at Thu, 22 Oct 2026 10:01:44 GMT:

- id: 75f84d35
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1792559137

## Description

Initial discovery of Privacy Pools v2 on Ethereum: Entrypoint, PoolVault, Keystore, ASPRegistry, AccessRouter, PrivacyPoolRelay, RelaySwaps, the yield routers, shares and zaps, and the 27 Groth16 verifiers.

## Initial discovery

```diff
+   Status: CREATED
    contract PrivacyPoolRelay (eth:0x01a8Fa4dbb60187aD8d3c3d08E7Fb8C14198A461) [privacy-pools-v2/PrivacyPoolRelay]
    +++ description: Withdrawal processor that submits the transact proof and pays the recipient and the relayer's fee, capped per asset.
```

```diff
+   Status: CREATED
    contract Transact4x5Verifier (eth:0x01b4954E3b3C1F68785f60D7465c38C31266bfab) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    EOA (eth:0x0967755AfA2016866D12EefB820705026842dCe8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Transact1x2Verifier (eth:0x0e13d94235d8a0d8f9fC3B63BB41D666eF0677Ed) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract PoolVault (eth:0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed) [privacy-pools-v2/PoolVault]
    +++ description: Holds every pool asset and the state tree of note commitments and spent nullifiers.
```

```diff
+   Status: CREATED
    EOA (eth:0x12Dbd6335d7f529F8922420Ba9c15c9E7A324c92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PPRouterUSDT (eth:0x13a0b86bac3e0C29bd64fED7BCD2EE84f371f41C) [privacy-pools-v2/PPRouter]
    +++ description: Yield router for one share token. It wraps deposits of the underlying into shares, and unwraps withdrawn shares to pay the recipient and the relayer fee.
```

```diff
+   Status: CREATED
    contract Transact5x3Verifier (eth:0x20D4B794A2A1ae7A34AF184172dd931d3ff2Fa32) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact1x1Verifier (eth:0x21347145497569b34efAB7d73952208866520042) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract ASPRegistry (eth:0x259C0BEa1d783c202509BD3b2688d23b8AEf58B0) [privacy-pools-v2/ASPRegistry]
    +++ description: Publishes the association set provider's approved-label roots with their IPFS CIDs, and receives the data that ties each deposit to its label, encrypted to the ASP.
```

```diff
+   Status: CREATED
    contract Transact2x1Verifier (eth:0x338625F2199675D2aC4Fbf7A89567864ac990710) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract PPYieldTokenZapETH (eth:0x33c1eEf370bBb447414156CFc4fDABD434776EAf) [privacy-pools-v2/PPYieldTokenZap]
    +++ description: Converts between a share token and its underlying in one call, through Aave v3.
```

```diff
+   Status: CREATED
    contract Transact1x4Verifier (eth:0x3ee4A00e0ba1AC0Ef8aD3e4b541CA42FBB4592c3) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract AccessRouter (eth:0x40a6bC296D87f71Ab31Ca3Bfb50513441fBD5160) [privacy-pools-v2/AccessRouter]
    +++ description: Role registry the Privacy Pools v2 core contracts check. No role has a delay.
```

```diff
+   Status: CREATED
    contract Transact4x2Verifier (eth:0x454F1Da26DD4c7c89a849019BeC4c7C7C404d3A4) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact4x4Verifier (eth:0x4Cb752CEF56a5095321Ed72699cD7A699D48F4b5) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact3x1Verifier (eth:0x579f6734d35937b8432BA8FfC17C3120eb657c82) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract RagequitVerifier (eth:0x5a06582115953E2cAbeD8e6A0EeAE35BA430118f) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact5x1Verifier (eth:0x61573Cf3c3A20C9739b68B8e742Ca51971387Cb5) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact2x5Verifier (eth:0x62Cf8963300F284016daE0cD19f5D9BC60846a46) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract ppETH (eth:0x66051920D25af4E3596A8a46309F4D045F9D83B7) [privacy-pools-v2/PPYieldToken]
    +++ description: ERC-4626 share token over an Aave v3 aToken, the asset the pool holds for a yield deposit. The admin's fee applies to the yield only.
```

```diff
+   Status: CREATED
    contract Keystore (eth:0x6E463391c79b7e1A88eF26E0B023f9A6C9938a71) [privacy-pools-v2/Keystore]
    +++ description: Account registry of Privacy Pools v2: one leaf per account with its nullifying key hash and auth policy, plus an optional X25519 viewing public key.
```

```diff
+   Status: CREATED
    contract Transact5x4Verifier (eth:0x766c2F31483935CD55355fcE00fc5eDB82A15acC) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact3x2Verifier (eth:0x76D574559765fd4b90903fFa682964Ae7e7e878a) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract PPRouterETH (eth:0x77613D670BB9fD48A9898D0eac8ebf21B566F960) [privacy-pools-v2/PPRouter]
    +++ description: Yield router for one share token. It wraps deposits of the underlying into shares, and unwraps withdrawn shares to pay the recipient and the relayer fee.
```

```diff
+   Status: CREATED
    contract Transact5x5Verifier (eth:0x7BeE2554970A749D7671424DFa3fAbE15d7e4BD8) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact5x2Verifier (eth:0x8ABfb288dAc87392EaFdD59F6809825fcA0e8b85) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact4x1Verifier (eth:0x909ECAF2A4959726a2BC3d82Fc837B8D3F1c61d3) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact4x3Verifier (eth:0x95dEC97ac78E8C0FfDc6315FDc0A0791238b93A3) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract PPYieldTokenZapUSDC (eth:0x9Ea986BcDF6784D85B518b15bEEE1E65b585817B) [privacy-pools-v2/PPYieldTokenZap]
    +++ description: Converts between a share token and its underlying in one call, through Aave v3.
```

```diff
+   Status: CREATED
    contract ppUSDT (eth:0xA4cF419558Ef36CC6FfB666195684dC963910426) [privacy-pools-v2/PPYieldToken]
    +++ description: ERC-4626 share token over an Aave v3 aToken, the asset the pool holds for a yield deposit. The admin's fee applies to the yield only.
```

```diff
+   Status: CREATED
    contract Transact2x2Verifier (eth:0xAc716f21626994c4264eA457Fe208071050611B5) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact3x3Verifier (eth:0xAeCDf3E27A602f23cEc2E5CE250093b3E806D041) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact2x3Verifier (eth:0xB8aa00333b8D6958da72A15D59179BbDD1e49064) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract ppUSDC (eth:0xC246aFb23482fF9596E9cee5f1f678eFe0EB1ad6) [privacy-pools-v2/PPYieldToken]
    +++ description: ERC-4626 share token over an Aave v3 aToken, the asset the pool holds for a yield deposit. The admin's fee applies to the yield only.
```

```diff
+   Status: CREATED
    contract Transact1x3Verifier (eth:0xC5E1D9D9CF12E796Ec8E072646c6BF29A1e55382) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Entrypoint (eth:0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3) [privacy-pools-v2/Entrypoint]
    +++ description: Deposit gate of Privacy Pools v2. It checks each deposit against its asset's configuration and keeps the vetting fee.
```

```diff
+   Status: CREATED
    contract RelaySwaps (eth:0xd0395c08DD8eA7671a7A65bDca8E473e8E8260a8) [N/A]
    +++ description: Withdrawal processor that swaps the withdrawn asset through an approved aggregator router, with the swap calldata bound into the proof.
```

```diff
+   Status: CREATED
    contract PPYieldTokenZapUSDT (eth:0xDC3D922df81FC7B7f58229431ED91acB0482f3A5) [privacy-pools-v2/PPYieldTokenZap]
    +++ description: Converts between a share token and its underlying in one call, through Aave v3.
```

```diff
+   Status: CREATED
    contract Transact3x4Verifier (eth:0xe0aec1eE10eBfCDcB09b6e5a7ea6Ae34D066219d) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract PPRouterUSDC (eth:0xe76E793d776c1e207aD7a7fa7C57d27420d85110) [privacy-pools-v2/PPRouter]
    +++ description: Yield router for one share token. It wraps deposits of the underlying into shares, and unwraps withdrawn shares to pay the recipient and the relayer fee.
```

```diff
+   Status: CREATED
    contract DepositVerifier (eth:0xEe96Ca04d2Ab2eC9A8803eb78F39b2875dFF6fdf) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact2x4Verifier (eth:0xF1C6c55B70EC3Df923f5E9bcd64aee5c3073C42c) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact1x5Verifier (eth:0xfa0138C5dE45E520AbA349BE38a827DAb470f70A) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```

```diff
+   Status: CREATED
    contract Transact3x5Verifier (eth:0xFdF4EbC7645E1F4c04aE33285b6e3f78e4A3a275) [privacy-pools-v2/Groth16Verifier]
    +++ description: Groth16 verifier for one Privacy Pools v2 circuit, with that circuit's trusted-setup verification key hard-coded.
```
