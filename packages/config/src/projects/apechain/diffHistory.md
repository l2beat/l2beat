Generated with discovered.json: 0xd97db0c95d3f6bb5a651b08e8fda41f65e92374e

# Diff at Tue, 15 Dec 2026 10:16:45 GMT:

- id: 92172f9b
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@adda166467f19d10fcc0b6962679b4ef6eeeeda7 block: 1796161680
- current timestamp: 1797289455

## Description

SequencerInbox upgraded: batches are now signed by Espresso's Chain Adjacent Service (CAS), a separate service running in a TEE that checks each batch against the blocks finalized on Espresso. Before, the batch poster itself had to run in a TEE and sign every batch. The signature goes in front of the batch data, posted through the standard Arbitrum batch functions, which reverted before. Empty batches now need no signature. Batch poster rotated.

DAC keyset changed from 5/7 to 2/3, keeping three of the previous members. Force-inclusion delay increased from 3d to 9d (`delayBlocks` 21600 -> 64800).

New EspressoTEEVerifier and EspressoNitroTEEVerifier, with one registered enclave hash, the CAS image's. The EspressoNitroTEEVerifier keeps the same code. The verifier and its ProxyAdmin are owned by a 2/2 SafeL2 of Caldera Multisig 1 and the SafeL2 that owned the previous verifier, replacing the EOA that owned the previous ProxyAdmin. The NitroEnclaveVerifier is unchanged.

RollupProxy `wasmModuleRoot` changed to an unpublished root. The ArbOS version is unchanged (v59).

All 24 contracts are templatized.

Implementation diffs:

- SequencerInbox: https://disco.l2beat.com/diff/arb1:0xCfAfB803EF1FEc576138Cebc79Ad41Aa6760C575/arb1:0x3ec8672572fFcd965cdE23f91bc1EC99CBb43527
- EspressoTEEVerifier: https://disco.l2beat.com/diff/arb1:0xDc015036Da095a8453bd6bBf06D877377c6064B7/arb1:0xD7C4EfC464A6dFF9f8886d1cb826eFc521a078FD

## Watched changes

```diff
    contract RollupProxy (arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "0x2dc824fed99dcdf659f2523ad68d1ec70bd5f08e3c533996be3a2d2b19813e83"
+        "0x2d3acbadc839b74d7a12f88f4d9246b61211cd97e314887a48f43635b7831473"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
+++ severity: HIGH
      values.wasmModuleRoot:
-        "0x2dc824fed99dcdf659f2523ad68d1ec70bd5f08e3c533996be3a2d2b19813e83"
+        "0x2d3acbadc839b74d7a12f88f4d9246b61211cd97e314887a48f43635b7831473"
    }
```

```diff
    EOA (arb1:0x3918b6ecc471211a942B0A904fbFb36302348f6B) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C","description":"Can submit transaction batches or commitments to the SequencerInbox contract on the host chain.","role":".batchPosters"}
    }
```

```diff
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"arb1:0x9440e52851706A261965c128A6CB3b5C455177Fb","description":"add, remove or disable supported enclave hashes.","role":".owner"},{"permission":"interact","from":"arb1:0x9440e52851706A261965c128A6CB3b5C455177Fb","description":"change the TEE verifier contract.","role":".owner"}]
    }
```

```diff
-   Status: DELETED
    contract ProxyAdmin (arb1:0x927dCF5D08795eEFd7C2bEC89777CFCD67950870) [global/ProxyAdmin]
    +++ description: None
```

```diff
-   Status: DELETED
    contract EspressoTEEVerifier (arb1:0x9440e52851706A261965c128A6CB3b5C455177Fb) [espresso/Sequencing/EspressoTEEVerifier_onlyNitro]
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports AWS Nitro TEEs through modular contracts.
```

```diff
-   Status: DELETED
    contract EspressoNitroTEEVerifier (arb1:0xBA7E3C18A16FfD8062047422c63027459105BB35) [espresso/Sequencing/EspressoNitroTEEVerifier_WithServices]
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) [orbitstack/SequencerInbox_Espresso_CAS] {
    +++ description: Batch posters registered in this contract submit transaction batches or commitments here. While `espressoTEEVerifier` is set, each non-empty batch from a batch poster must be signed by a signer valid in that verifier, either as a CAS certificate in front of the batch data or as a signature passed with the batch.
      template:
-        "orbitstack/SequencerInbox_Espresso"
+        "orbitstack/SequencerInbox_Espresso_CAS"
      sourceHashes.1:
-        "0x02b5ed4b727632bc3bef07ea342e78a72508a1be7313d874dfd5ee7511a4e571"
+        "0x8ed81f5b8a4aad6e8e716e8dd885c13f5d8c82ea0bf065dbe075357d0c5c94d8"
      description:
-        "The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here."
+        "Batch posters registered in this contract submit transaction batches or commitments here. While `espressoTEEVerifier` is set, each non-empty batch from a batch poster must be signed by a signer valid in that verifier, either as a CAS certificate in front of the batch data or as a signature passed with the batch."
      values.$implementation:
-        "arb1:0xCfAfB803EF1FEc576138Cebc79Ad41Aa6760C575"
+        "arb1:0x3ec8672572fFcd965cdE23f91bc1EC99CBb43527"
      values.$pastUpgrades.3:
+        ["2026-12-08T23:41:48.000Z","0x38f45c9198b10ae5901cc1b92571d5fe4c1b1a997637497d22109fdb9cdc0304",["arb1:0x3ec8672572fFcd965cdE23f91bc1EC99CBb43527"]]
      values.$upgradeCount:
-        3
+        4
+++ severity: LOW
      values.batchPosters.0:
-        "arb1:0x3918b6ecc471211a942B0A904fbFb36302348f6B"
+        "arb1:0x9FF10437A160d676ef4DdA530fE4a577E6bFA54B"
      values.dacKeyset.requiredSignatures:
-        5
+        2
      values.dacKeyset.membersCount:
-        7
+        3
      values.dacKeyset.blsSignatures.0:
+        "YBYz7pq52RdV2sy0RXzbdAC5lxMj9jfJ5er3kIoCExnq5Y5sMcvjnSyhnbX4p+Tugg7UkX+1ZYZJmbdpynjLqmoFP2EBEFU1xS43apaOGLi3dzHefw9PqK2KTmiOL9hAlQQypV4qurFOqyZ3uT2QRADoFSHJgb91wRaqHiRfxlYa2hvUfjlkZGU7lGn9ARqI/hJsFG48feHCZVnbyu6tfR95qGnoIb7Ag0n/68vD8dhmfgdjbANHjj08+qPd4YW25AAadZDXUfESz4eMI1rfFjsz1FJspycxYS23KanYs22WMt0pp5p2EmNXP0RDtTUh4AkZOGNl3S5R9JS+FDFOdl5OrSgJEBgsUZ/gR/rzH9AGqG8phbynGBcy4DmtTfm/Lg=="
      values.dacKeyset.blsSignatures.1:
-        "YAdccOhhdoR5ebeCBUcvB3zjr4PdODevdDf0apPH2L8OCWg43TM0guKRXrjBmpjLuBcESfCL46t/cOIHJKIxMWAoUuN/7iCFH0OlwNocn54eBd9h8+JY3G6f3o5oCneT1BIWORoXDL2QcjT6CBPT4ozcMx+zlE6JC8HwBo2YTte6XEuZ4ohTHgvbLCVay4GxcBLvO+W67sFglvcq93gXUN2jkWQLQf0PdxCAUv9N4tAZDdj1KCkDP3Q1hzrTe7s89xHT7fH1pHeJPvqfXlO5Tx0JdG1HxfXiDTFj+/yvUQtRzPqG0N1s8INJpAmPje2UXA+OYRgbE0YHcjZPshExGyji5I2JINMXZlF5EK/fMPtnl9+l2nJbL8HcNHkKHDcFRw=="
      values.dacKeyset.blsSignatures.2:
-        "YAXjOqC2gc4lRXpkO/FjZc/NnLS2XqqEkuKXQQEZo0XEODZ1VMJ9SqUUFagcKcaaiAKiAzPA0MtWhAv5qAs5o84USo/1s2ul5GJGzOVgX4zF9ugLBkP6QHApvh84yW1utwIv9iFHgE6Kzy/pzjVyJ2PUPlZrdu3lK4PZtyW6YAQjoLuzzfzO1ptc/iZieCOjTQ6UCCzS6Ag8YzkkLqSYCxOSPvJKUIBUlD8LxSnaPF+5l0VSTGw2Xlpwl7ZORurfTQe6rCaqRSn6bJqY48V1jHB1R1c0z8hIvNrDrd8bJzbg3Mw0vhYNxz6o3dgyNcDmixAG4cv5kmKiWnKLFmUcgq2Ay6dflAauELpfILtgYanZtVlndgEHaOnprzrFKoS9gQ=="
      values.dacKeyset.blsSignatures.3:
-        "YBMdsmrIuvbmaOrRKmRJFWi/+jDtQrEVHkfPZYyhCuc+6DH75M9LZz2mOq+4E1xFOxe8vmZiqXMFi2BQ4INK/ADW6wq6z6XijEbgyP6z1gkHCBNjRC97eJqix+GVdeV+OASNy+3mRPcWFABm0IXREhcQCBU2MNeMHBBw/UdQ6JX3LUHAsMBgIHBU72yT2DljgwDLuaZJu8C/WXiQvM8kTzb/4vMiSoPuuEzyhACu2JdBuxIXZrugr1WIejjpuZN1Zg/q3XtqoyucQQDddZVHnXxtEOMwNp6X9eWjFeBWnCXsz/DDjBTL986n/Kr43o7BdRXX9JZxTqVdVBrUY9an5Acg8P71088NESuILnJ6f4EZas52K2Sb5z6zOl8ntOTiDQ=="
      values.dacKeyset.blsSignatures.4:
-        "YBW9i8DrZvh+IE2YBRep19lmgDUy2CdHSgpC8/22ZqoThpA9IPUN+VspgsTMb4z60xLoUcArng8j3kcVagIY5nPsB9vefk/6HSWYlOMwsirVXIYt59+w6B90uq2ca+Npog/6coVFJvdvOVXDa4A0mqwAgLI0BX4RClX/aTIT5LzxkBFUcvk0/p0iu7FGqeedywbmZjTAfA8YUOD/uoFU1bFUFJ5SYj5w5Dxv6BSFAiKdpxrEMQ2XiHFCfXSQ4WYyVgn9fpDlFDFBhyRRZTzJjoJA8B9IyeG7gF18Gz7gNIAY3Fge8EzKv7StfW3kIh1B7wXCTnXWm9fLG8a8bSYX3iDScWVOPT1xid05ISKN3OLhVZE506Lgz0z9YOp348Q8xg=="
      values.dacKeyset.blsSignatures.6:
-        "YBYz7pq52RdV2sy0RXzbdAC5lxMj9jfJ5er3kIoCExnq5Y5sMcvjnSyhnbX4p+Tugg7UkX+1ZYZJmbdpynjLqmoFP2EBEFU1xS43apaOGLi3dzHefw9PqK2KTmiOL9hAlQQypV4qurFOqyZ3uT2QRADoFSHJgb91wRaqHiRfxlYa2hvUfjlkZGU7lGn9ARqI/hJsFG48feHCZVnbyu6tfR95qGnoIb7Ag0n/68vD8dhmfgdjbANHjj08+qPd4YW25AAadZDXUfESz4eMI1rfFjsz1FJspycxYS23KanYs22WMt0pp5p2EmNXP0RDtTUh4AkZOGNl3S5R9JS+FDFOdl5OrSgJEBgsUZ/gR/rzH9AGqG8phbynGBcy4DmtTfm/Lg=="
      values.espressoTEEVerifier:
-        "arb1:0x9440e52851706A261965c128A6CB3b5C455177Fb"
+        "arb1:0xe20a8248419A3Cc4fC03e8c06bC9e812cbdC3475"
      values.keySetUpdates:
-        1
+        2
      values.maxTimeVariation.delayBlocks:
-        21600
+        64800
      values.maxTimeVariation.delaySeconds:
-        259200
+        777600
      values.setIsBatchPosterCount:
-        3
+        5
      values.ESPRESSO_CERT_LEN:
+        137
      implementationNames.arb1:0xCfAfB803EF1FEc576138Cebc79Ad41Aa6760C575:
-        "SequencerInbox"
      implementationNames.arb1:0x3ec8672572fFcd965cdE23f91bc1EC99CBb43527:
+        "SequencerInbox"
    }
```

```diff
+   Status: CREATED
    contract Caldera Multisig 1 (arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (arb1:0xA28B3f010ceee06874Df24054F7342C18E54C23e) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SafeL2 (arb1:0xd285bd0d728Fb0d360CB169D181801f1428A1744) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract EspressoTEEVerifier (arb1:0xe20a8248419A3Cc4fC03e8c06bC9e812cbdC3475) [espresso/Sequencing/EspressoTEEVerifier_onlyNitro_v2]
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports AWS Nitro TEEs through modular contracts.
```

```diff
+   Status: CREATED
    contract EspressoNitroTEEVerifier (arb1:0xf4Fc4267dE33a03aBf417d425F528bBA7A8b673E) [espresso/Sequencing/EspressoNitroTEEVerifier_WithServices]
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

## Source code changes

```diff
.../.flat/Caldera Multisig 1/GnosisSafeL2.sol      | 1108 +++
 .../.flat/Caldera Multisig 1/GnosisSafeProxy.p.sol |   38 +
 .../EspressoTEEVerifier.sol => /dev/null           | 7047 --------------------
 ...0xA28B3f010ceee06874Df24054F7342C18E54C23e.sol} |    0
 .../SafeL2.sol                                     |    0
 .../SafeProxy.p.sol                                |    0
 .../SafeL2.sol                                     | 1286 ++++
 .../SafeProxy.p.sol                                |   42 +
 .../SequencerInbox/SequencerInbox.sol              |  397 +-
 9 files changed, 2736 insertions(+), 7182 deletions(-)
```

Generated with discovered.json: 0x67c26ac271e474451693763c898375c4cc3167d1

# Diff at Mon, 14 Dec 2026 17:52:40 GMT:

- id: 94a9e37f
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
    contract Inbox (arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract ApeChainMultisig (arb1:0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "arb1:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Outbox (arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract Bridge (arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "arb1:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract EspressoTEEVerifier (arb1:0x9440e52851706A261965c128A6CB3b5C455177Fb) [espresso/Sequencing/EspressoTEEVerifier_onlyNitro] {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports AWS Nitro TEEs through modular contracts.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract ChallengeManager (arb1:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract UpgradeExecutor (arb1:0xe032d15909e90f9A36901abB08944653e9E87d72) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract RollupEventInbox (arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      values.$adminProvenance:
+        "slot"
    }
```

Generated with discovered.json: 0x2c400f93df7859f9b6a32734fecf0d01015d0d8c

# Diff at Tue, 01 Dec 2026 21:50:58 GMT:

- id: e79613a8
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6c708b9586d5375deff170e55b5f84951cadd4d block: 1795716090
- current timestamp: 1796161680

## Description

SequencerInbox `sequencerVersion` 0x00 → 0x88: batches are DAC certificates again since 2026-11-30.

## Watched changes

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.sequencerVersion:
-        "0x00"
+        "0x88"
    }
```

Generated with discovered.json: 0x799830fe480ab495e315159217e5727bc8607a87

# Diff at Thu, 26 Nov 2026 18:09:44 GMT:

- id: 646b3927
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@19a3e421c28364d0b3fbae939e5b34aa5bea4896 block: 1793113693
- current timestamp: 1795716090

## Description

SequencerInbox: since 2026-11-26 batches are posted as calldata on Arbitrum One instead of AnyTrust DAC certificates.

## Watched changes

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.sequencerVersion:
-        "0x88"
+        "0x00"
    }
```

Generated with discovered.json: 0x5ab2b2615ae31f233ddf3a29656fbff8e62f0aee

# Diff at Tue, 27 Oct 2026 15:09:03 GMT:

- id: e7b32daf
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b3346aafa392488900d7a556a206cfabc7acf611 block: 1792490944
- current timestamp: 1793113693

## Description

EspressoNitroTEEVerifier: 1 enclave hash and 1 signer added.

## Watched changes

```diff
    contract EspressoNitroTEEVerifier (arb1:0xBA7E3C18A16FfD8062047422c63027459105BB35) [espresso/Sequencing/EspressoNitroTEEVerifier_WithServices] {
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
      values.registeredSigners.1:
+        "arb1:0x12Ca394893d368ac9Eca0Daf9eFb3589B2088E0E"
+++ severity: HIGH
      values.validEnclaveHashes.1:
+        "0x583e7aa038d9dbd6ac02ff85270ad47c76b68899886f63563c59e7e1589d2145"
    }
```

Generated with discovered.json: 0x84347359a960fccbb5242c6d974a3854714ba3b4

# Diff at Tue, 20 Oct 2026 10:10:15 GMT:

- id: 125c2130
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1ba3576884d933c7211cbdf7f349e25838d56bb7 block: 1791533574
- current timestamp: 1792490944

## Description

SequencerInbox `sequencerVersion` 0x00 → 0x88: batches are DAC certificates again since 2026-10-15.

## Watched changes

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.sequencerVersion:
-        "0x00"
+        "0x88"
    }
```

Generated with discovered.json: 0xa9661fd3cf463dec0b4665c4c666e810ae820775

# Diff at Fri, 16 Oct 2026 09:37:44 GMT:

- id: f408d93c
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1791533574
- current timestamp: 1791533574

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791533574 (main branch discovery), not current.

```diff
    contract Inbox (arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ProxyAdmin (arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract Outbox (arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Bridge (arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) [orbitstack/Bridge] {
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
    contract ProxyAdmin (arb1:0x927dCF5D08795eEFd7C2bEC89777CFCD67950870) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract UpgradeExecutor (arb1:0xe032d15909e90f9A36901abB08944653e9E87d72) [orbitstack/UpgradeExecutor] {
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
    contract RollupEventInbox (arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x74e047e3042359549ee22afb58d8d6e730bbd122

# Diff at Fri, 09 Oct 2026 08:14:24 GMT:

- id: 3155cbda
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bc9f5581c70968e9dc5db1fc5cc83d8a0b243555 block: 1790891964
- current timestamp: 1791533574

## Description

EspressoTEEVerifier owner Safe: member rotated.

## Watched changes

```diff
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      values.$members.2:
-        "arb1:0x00B96a8454dc757240e475B5e6e7DcAAf401930f"
+        "arb1:0xd16384742f34511ade0555bC6312A284Ab1339bA"
    }
```

Generated with discovered.json: 0x0b8324367e7d79a45dd61cc4f403123f834b3599

# Diff at Thu, 01 Oct 2026 22:02:56 GMT:

- id: b43ed98f
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b5f330a01ef3aa93e43410554711e807e6a63b92 block: 1787668924
- current timestamp: 1790891964

## Description

SequencerInbox: since 2026-08-31 batches are posted as calldata on Arbitrum One instead of AnyTrust DAC certificates.

## Watched changes

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.sequencerVersion:
-        "0x88"
+        "0x00"
    }
```

Generated with discovered.json: 0xb51ce86619a61c91ac5aaa73326d893b14be9ea8

# Diff at Wed, 23 Sep 2026 05:45:16 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1787668924
- current timestamp: 1787668924

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668924 (main branch discovery), not current.

```diff
    contract ProxyAdmin (arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (arb1:0x927dCF5D08795eEFd7C2bEC89777CFCD67950870) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (arb1:0xD9d5C8456a168Dd25561064F47bF116111131B1D) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x24230e07a9cda8b13c31e633082cc863c3698bb8

# Diff at Mon, 21 Sep 2026 11:23:57 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1787668924
- current timestamp: 1787668924

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668924 (main branch discovery), not current.

```diff
    contract Inbox (arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"allowListEnabled":{"severity":"HIGH"},"sequencerInbox":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Outbox (arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta:
+        {"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract Bridge (arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (arb1:0x927dCF5D08795eEFd7C2bEC89777CFCD67950870) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract OneStepProofEntry (arb1:0xa3180c7a17dd46DEf808477093592D8231e024a8) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      fieldMeta:
+        {"proverMem":{"severity":"HIGH"},"proverMath":{"severity":"HIGH"},"proverHostIo":{"severity":"HIGH"},"prover0":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (arb1:0xD9d5C8456a168Dd25561064F47bF116111131B1D) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeExecutor (arb1:0xe032d15909e90f9A36901abB08944653e9E87d72) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RollupEventInbox (arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta:
+        {"rollup":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x7135e4317947c4cce0e55409541a5e8f8e9acf91

# Diff at Fri, 18 Sep 2026 10:24:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1787668924
- current timestamp: 1787668924

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668924 (main branch discovery), not current.

```diff
    contract Inbox (arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract RollupProxy (arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      fieldMeta.wasmModuleRoot.severity:
+        "HIGH"
      fieldMeta.validators:
+        {"severity":"LOW"}
      fieldMeta.anyTrustFastConfirmer:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Outbox (arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMemory (arb1:0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Bridge (arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMath (arb1:0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (arb1:0x927dCF5D08795eEFd7C2bEC89777CFCD67950870) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProver0 (arb1:0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract OneStepProofEntry (arb1:0xa3180c7a17dd46DEf808477093592D8231e024a8) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract ChallengeManager (arb1:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      critical:
+        true
    }
```

```diff
    contract UpgradeExecutor (arb1:0xe032d15909e90f9A36901abB08944653e9E87d72) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
    }
```

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.batchPosters:
+        {"severity":"LOW"}
      fieldMeta.dacKeyset:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract RollupEventInbox (arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      critical:
+        true
    }
```

Generated with discovered.json: 0x26cedcc48e7dd26897ab8dde0130789fb1d54951

# Diff at Tue, 25 Aug 2026 14:43:10 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bba6c9e66ca2dd99590b6f233fe8f6509dc767a0 block: 1786359767
- current timestamp: 1787668924

## Description

Config-related: the shared wasmModuleRoot type map gained the ArbOS v61 label. No onchain changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786359767 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97:
+        "ArbOS v61 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xd2b77653e6b7d3b4e85cdecd1ad80b62c6b15a28

# Diff at Mon, 10 Aug 2026 11:03:54 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b69b5b6595d9041cb4e6d7872e95451210cc7bd7 block: 1783073499
- current timestamp: 1786359767

## Description

SequencerInbox: the latest batch was posted as an AnyTrust DAC certificate rather than as data on the host chain.

## Watched changes

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.sequencerVersion:
-        "0x00"
+        "0x88"
    }
```

Generated with discovered.json: 0x76869a79df2f4f45c7004f654c3ebdfb8f4c5d06

# Diff at Fri, 03 Jul 2026 10:13:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@4572e5b954c85d78517dc66fc4a82b8ddc679e2a block: 1782463184
- current timestamp: 1783073499

## Description

SequencerInbox `sequencerVersion` flipped `0x88` → `0x00`: latest batch posted as Ethereum calldata instead of a DAC certificate (AnyTrust fall-back). ApeChainMultisig dropped one signer; threshold 3/7 → 3/6.

## Watched changes

```diff
    contract ApeChainMultisig (arb1:0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) [GnosisSafe] {
    +++ description: None
      values.$members.3:
-        "arb1:0x83F58bBB1a940E364ED2dE775D1FD5218135cCE3"
      values.multisigThreshold:
-        "3 of 7 (43%)"
+        "3 of 6 (50%)"
    }
```

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.sequencerVersion:
-        "0x88"
+        "0x00"
    }
```

Generated with discovered.json: 0x9082fd2c9987833518ccc834d3f11691122095c5

# Diff at Fri, 26 Jun 2026 08:41:02 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@cf24a6eb45e0c4c6be4d66ee4e477ba0cce45b01 block: 1780654151
- current timestamp: 1782463184

## Description

Removed SGX TEE verifier flow from tee attestation verification, leaving only Nitro. 

Registered new wasm module root (ArbOS commitment) and valid TEE enclave hash. Both are not known from other depoloyments and are not verified.

Also, rotated one Apechain ms member and added two more.

## Watched changes

```diff
-   Status: DELETED
    contract EspressoSGXTEEVerifier (arb1:0x05A16513BF74629b834878731f07b075Cca33f55) [espresso/Sequencing/EspressoSGXTEEVerifier]
    +++ description: Verifies attestations of an Intel SGX TEE.
```

```diff
    contract ApeChainMultisig (arb1:0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "arb1:0xe2d8761a2a87b06413e39D08C31b683cDD4dF4a4"
      values.$members.1:
+        "arb1:0x6c447467FED500eEa91309c0b0c302Aa9763412d"
      values.$members.2:
-        "arb1:0x651cF50272Ffa8f6D954080DF743410Bb0aa7AFa"
+        "arb1:0xbc1Cb7133f080eB61262dafB77788B95e208B77F"
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "3 of 7 (43%)"
    }
```

```diff
    contract RollupProxy (arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "0x5b82aa008989d331bf6f3cf75b85a04c9ee809447c19b85fecaf3b7d749a6576"
+        "0x2dc824fed99dcdf659f2523ad68d1ec70bd5f08e3c533996be3a2d2b19813e83"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0x5b82aa008989d331bf6f3cf75b85a04c9ee809447c19b85fecaf3b7d749a6576"
+        "0x2dc824fed99dcdf659f2523ad68d1ec70bd5f08e3c533996be3a2d2b19813e83"
    }
```

```diff
-   Status: DELETED
    contract EspressoTEEVerifier (arb1:0x4fd6D0995B3016726D5674992c1Ec1bDe0989cF5) [espresso/Sequencing/EspressoTEEVerifier_gateway]
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
```

```diff
-   Status: DELETED
    contract QuoteVerifier (arb1:0x69523d25E25e5c78d828Df90459b75F189D40Cf7) [espresso/Sequencing/QuoteVerifier]
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (arb1:0x0d089B3fA00CBAD0a5098025519e9e4620622acF), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
```

```diff
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "set the enclaveHash (hash of enclave's code and initial data) and delete all registered signers."
+        "add, remove or disable supported enclave hashes."
      receivedPermissions.0.from:
-        "arb1:0x05A16513BF74629b834878731f07b075Cca33f55"
+        "arb1:0x9440e52851706A261965c128A6CB3b5C455177Fb"
      receivedPermissions.1.description:
-        "change the modular TEE verifier contracts."
+        "change the TEE verifier contract."
      receivedPermissions.1.from:
-        "arb1:0x4fd6D0995B3016726D5674992c1Ec1bDe0989cF5"
+        "arb1:0x9440e52851706A261965c128A6CB3b5C455177Fb"
    }
```

```diff
-   Status: DELETED
    contract EspressoNitroTEEVerifier (arb1:0x9bE8dA826D2C6E6708372f0d056f57B97e6dB029) [apechain/EspressoNitroTEEVerifier_modifiableVerifier]
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.espressoTEEVerifier:
-        "arb1:0x4fd6D0995B3016726D5674992c1Ec1bDe0989cF5"
+        "arb1:0x9440e52851706A261965c128A6CB3b5C455177Fb"
    }
```

```diff
    EOA  (arb1:0xFb259F30199B4f4AB9c9a26019f83b195837075E) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"arb1:0x9bE8dA826D2C6E6708372f0d056f57B97e6dB029","description":"set the enclaveHash (hash of enclave's code and initial data) and delete all registered signers.","role":".owner"}
      receivedPermissions.1.via:
+        [{"address":"arb1:0x927dCF5D08795eEFd7C2bEC89777CFCD67950870"}]
      receivedPermissions.1.role:
-        ".owner"
+        "admin"
      receivedPermissions.1.description:
-        "set the nitro enclave verifier that checks the TEE attestations."
      receivedPermissions.1.from:
-        "arb1:0x9bE8dA826D2C6E6708372f0d056f57B97e6dB029"
+        "arb1:0x9440e52851706A261965c128A6CB3b5C455177Fb"
      receivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      eoaWithUpgradePermissions:
+        true
      directlyReceivedPermissions:
+        [{"permission":"act","from":"arb1:0x927dCF5D08795eEFd7C2bEC89777CFCD67950870","role":".owner"}]
    }
```

```diff
+   Status: CREATED
    contract ProxyAdmin (arb1:0x927dCF5D08795eEFd7C2bEC89777CFCD67950870) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract EspressoTEEVerifier (arb1:0x9440e52851706A261965c128A6CB3b5C455177Fb) [espresso/Sequencing/EspressoTEEVerifier_onlyNitro]
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports AWS Nitro TEEs through modular contracts.
```

```diff
+   Status: CREATED
    contract EspressoNitroTEEVerifier (arb1:0xBA7E3C18A16FfD8062047422c63027459105BB35) [espresso/Sequencing/EspressoNitroTEEVerifier_WithServices]
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

## Source code changes

```diff
.../EspressoNitroTEEVerifier.sol                   |  817 ++-
 .../EspressoSGXTEEVerifier.sol => /dev/null        | 4167 ------------
 .../EspressoTEEVerifier/EspressoTEEVerifier.sol    | 7047 ++++++++++++++++++++
 .../TransparentUpgradeableProxy.p.sol              | 1038 +++
 .../EspressoTEEVerifier.sol => /dev/null           | 1030 ---
 ...0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507.sol} |    0
 ...:0x927dCF5D08795eEFd7C2bEC89777CFCD67950870.sol |  189 +
 .../QuoteVerifier.sol => /dev/null                 | 4107 ------------
 8 files changed, 8831 insertions(+), 9564 deletions(-)
```

Generated with discovered.json: 0xb88d7db6ae178185024a23b7c886921be4c50c69

# Diff at Tue, 09 Jun 2026 12:43:31 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780654151
- current timestamp: 1780654151

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780654151 (main branch discovery), not current.

```diff
    EOA  (arb1:0x3918b6ecc471211a942B0A904fbFb36302348f6B) {
    +++ description: None
      receivedPermissions.1.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a) {
    +++ description: None
      receivedPermissions.0.permission:
-        "validate"
+        "interact"
    }
```

Generated with discovered.json: 0x5b5316a3a71600f5c6ac888260ed07ab4fd35fa4

# Diff at Fri, 05 Jun 2026 10:10:30 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@3501d14787f111a20580bca1fdb97e32abfb1f2c block: 1778232906
- current timestamp: 1780654151

## Description

Switched to checking TEE attestations with zk in the style of Appchain. Appchain contracts resued (a slightly older version though): https://disco.l2beat.com/diff/eth:0x9E490ce0203d191Cae0ABF5614D561cC6fdc771f/arb1:0x9bE8dA826D2C6E6708372f0d056f57B97e6dB029, the only difference is that owner can change the TEE verifier contact.
## Watched changes

```diff
-   Status: DELETED
    contract CertManager (arb1:0x27CA506AC6567Ef79d364b56cf4dE9C4141d803A) [espresso/Sequencing]
    +++ description: The CertManager is used for anchoring TEE attestation keys to a trusted Certificate Authority (CA).
```

```diff
    contract EspressoTEEVerifier (arb1:0x4fd6D0995B3016726D5674992c1Ec1bDe0989cF5) [espresso/Sequencing/EspressoTEEVerifier_gateway] {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
+++ severity: HIGH
      values.espressoNitroTEEVerifier:
-        "arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C"
+        "arb1:0x9bE8dA826D2C6E6708372f0d056f57B97e6dB029"
    }
```

```diff
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
-        {"permission":"interact","from":"arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C","description":"set the enclaveHash (hash of enclave's code and initial data) and delete all registered signers.","role":".owner"}
    }
```

```diff
-   Status: DELETED
    contract EspressoNitroTEEVerifier (arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C) [espresso/Sequencing/EspressoNitroTEEVerifier]
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

```diff
+   Status: CREATED
    contract NitroEnclaveVerifier (arb1:0x1b467761E7a125381c4f654e11B397023Fc53DD8) [espresso/Sequencing/NitroEnclaveVerifier]
    +++ description: ZK-backed verifier for AWS Nitro enclave attestations. Verifies ZK proofs (RiscZero, Succinct SP1 or Pico) that attest AWS Nitro cert chain validation was executed correctly off-chain.
```

```diff
+   Status: CREATED
    contract EspressoNitroTEEVerifier (arb1:0x9bE8dA826D2C6E6708372f0d056f57B97e6dB029) [apechain/EspressoNitroTEEVerifier_modifiableVerifier]
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

```diff
+   Status: CREATED
    contract SP1Verifier (arb1:0xD9d5C8456a168Dd25561064F47bF116111131B1D) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
```

## Source code changes

```diff
.../.flat@1778232906/CertManager.sol => /dev/null  | 2003 ---------
 .../EspressoNitroTEEVerifier.sol                   | 2124 ++-------
 .../apechain/.flat/NitroEnclaveVerifier.sol        | 4563 ++++++++++++++++++++
 .../src/projects/apechain/.flat/SP1Verifier.sol    |  664 +++
 4 files changed, 5487 insertions(+), 3867 deletions(-)
```

Generated with discovered.json: 0x17c2993c61f1ef7fa490d2571211f93e994ee764

# Diff at Fri, 22 May 2026 15:38:10 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1b7024bc804124af9b25421eca5fac952454cb09 block: 1778232906
- current timestamp: 1778232906

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778232906 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xc2c02df561d4afaf9a1d6785f70098ec3874765c638e3cb6dbe8d3c83333e14c:
+        "ArbOS v51.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x1442d739dd339e65a415f82e8ff701a3ebb00522

# Diff at Fri, 15 May 2026 12:35:38 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1778232906
- current timestamp: 1778232906

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778232906 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.1:
-        "0x689a6510e734cb5e6032f5fca6ce6cb72b6e3af01d74b228d9d2cfd926a25b66"
+        "0x6639f412df425cd0592b0ca4cf5e4ad9d39436f0e7255e83726bb7ac6a9e37b4"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xd64745a0edbb2ada69b81d849f2737d7c082d18ca14a715c23c4165e4eecc637"
+        "0x081875b93df655e91ec23245390ad21db0990c12125dad497f1cbf118501ccc2"
    }
```

```diff
    contract OneStepProverMemory (arb1:0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xa163417851e926098130f55736a5b43084164e0070f9647198131e57b45a947d"
+        "0x9e22e05e7953684e6f00507684bb902908d6d4383b2e82ecdce789027bebc33a"
    }
```

```diff
    contract OneStepProver0 (arb1:0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xdec29538ea8b9a7f83edc119a9fbd3761ab24c5e0b512ecfdecc46dcdefccdc1"
+        "0x063a1b3c4451e69f827acd833c42e986c2c617bfaabb13884fb438185b192407"
    }
```

```diff
    contract OneStepProofEntry (arb1:0xa3180c7a17dd46DEf808477093592D8231e024a8) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xb926f057e4fad7ff5b169aeec58691133fd46de25932d8356d3dc28e4e793d3a"
+        "0x294155e99018f1d390be420f29ef940f9843f3ce54ed4e515d998653e2ce4293"
    }
```

```diff
    contract ChallengeManager (arb1:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x8a2753d8b3f1ce86250bd4a4e7e502d04dd36a5a670b519b7510af6b33618693"
+        "0x1eba00857f5477dbcd075b48ce8af9c74d5cb4f93a5e714dd27b3df498737e54"
    }
```

Generated with discovered.json: 0x9317fa6b16cb7668a68d6370a3b5f94c2756f026

# Diff at Fri, 08 May 2026 09:36:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@870293220bb235daca193a6127d1bc5cc991c38c block: 1770822607
- current timestamp: 1778232906

## Description

Shared SafeL2 (`0x6Dc61D9E...`) — signer `0x5582a8A4` removed. Threshold unchanged at 2; total signers 4 → 3 (50% → 67%). Same shared multisig change observed on `appchain` (same address on Ethereum), `molten`, `rari`.

## Watched changes

```diff
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      values.$members.1:
-        "arb1:0x5582a8A4f2B04341697cEA4Cf4289a01814C26e6"
      values.multisigThreshold:
-        "2 of 4 (50%)"
+        "2 of 3 (67%)"
    }
```

Generated with discovered.json: 0xa8b57a45cfe7ec3992b7ebac478e654f0bae81eb

# Diff at Fri, 08 May 2026 07:51:03 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1770822607
- current timestamp: 1770822607

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1770822607 (main branch discovery), not current.

```diff
    contract EspressoSGXTEEVerifier (arb1:0x05A16513BF74629b834878731f07b075Cca33f55) [espresso/Sequencing/EspressoSGXTEEVerifier] {
    +++ description: Verifies attestations of an Intel SGX TEE.
      sourceHashes.0:
-        "0xb506b0038120d7c5021a0964fa2fa3ac35c16fe8c6d8942f99102c158074d57a"
+        "0xbbe9c2cadf076bfa995abfadb25ecea15fdba6af89aefc39fca6442113844b93"
    }
```

```diff
    contract Inbox (arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x25984fdfffb8141859c99299fb29e7a7460732d77111e5fe23792baa99f336a3"
+        "0xb33f29d585cf178f81b64440ee9a3c598cd398ad18d2b3c6dc6c711eaf63d5e4"
    }
```

```diff
    contract CertManager (arb1:0x27CA506AC6567Ef79d364b56cf4dE9C4141d803A) [espresso/Sequencing] {
    +++ description: The CertManager is used for anchoring TEE attestation keys to a trusted Certificate Authority (CA).
      sourceHashes.0:
-        "0xe2fe482c8972a84ccf0c6bb6c2b0d3540f1fcf9b21bb5ec08a14cd11659e3e9d"
+        "0x3a983e75da37a70f97d545b6bd52264966b7517ca0a0fe43e3c296f514433a53"
    }
```

```diff
    contract ApeChainMultisig (arb1:0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x618c83d2fbbe19fd6f2d6ee6ee79a60e6206e48bf361eaf4812e1c1fc14b4527"
+        "0x076f4dffc7979344d7d248e876b1a947d75ebdf18b5746e3e2305d62eab1ab05"
    }
```

```diff
    contract RollupProxy (arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.0:
-        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
+        "0xb739f8156f36efd1dca81c7048413241da1e5bf4a5f98001523a474136b8defd"
      sourceHashes.1:
-        "0x86c7032e0f4b5468f1eb92c79b73ab4c7f053fc7bdfc88fdd360e2fe7baa1072"
+        "0x689a6510e734cb5e6032f5fca6ce6cb72b6e3af01d74b228d9d2cfd926a25b66"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x2e969e0e83aea53307795f6826413e39bb416a64bc6da18f3a339ffeef444d32"
+        "0xd64745a0edbb2ada69b81d849f2737d7c082d18ca14a715c23c4165e4eecc637"
    }
```

```diff
    contract Outbox (arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      sourceHashes.1:
-        "0xfc1c087eedce3e4be0593d2e01fcd357b4980c69e03399574b4606e4f3b9ee04"
+        "0xb9f7bc73978fab23b0df754fac230d706fee0d774d97b8533b62b3014d5561a8"
    }
```

```diff
    contract EspressoTEEVerifier (arb1:0x4fd6D0995B3016726D5674992c1Ec1bDe0989cF5) [espresso/Sequencing/EspressoTEEVerifier_gateway] {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
      sourceHashes.0:
-        "0x6ccdd5bbf0ec94df446cc0d8fb3fc929c373c8d1dcbaced844d6e39997b294cb"
+        "0x01a9491f3fb770154d17c7bba9803dedc2c226526e22ef5f13a068811dac8b75"
    }
```

```diff
    contract OneStepProverMemory (arb1:0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3955092d1dbd80f0910d7782a25da1e3da45533c7890928a1c6c63cbf5def5bf"
+        "0xa163417851e926098130f55736a5b43084164e0070f9647198131e57b45a947d"
    }
```

```diff
    contract QuoteVerifier (arb1:0x69523d25E25e5c78d828Df90459b75F189D40Cf7) [espresso/Sequencing/QuoteVerifier] {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (arb1:0x0d089B3fA00CBAD0a5098025519e9e4620622acF), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      sourceHashes.0:
-        "0x17cf7a67e150ce8a604a58eacd58d5a05651d1783698d5782148bdaf167b3236"
+        "0x3a2d0c56ad02170b854c91e68bf5664f91e6ffeaf6e4c03da8815afea464c874"
    }
```

```diff
    contract Bridge (arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0x730e8c5ec2de9c1ede82d8374adbf127fb1b095f21f58aad54f58469ae135857"
+        "0x3ae7d1a64d1b6246f11c17592a7ef468e2bb5341a25aecdab86b3b13e6cea484"
    }
```

```diff
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x618c83d2fbbe19fd6f2d6ee6ee79a60e6206e48bf361eaf4812e1c1fc14b4527"
+        "0x076f4dffc7979344d7d248e876b1a947d75ebdf18b5746e3e2305d62eab1ab05"
    }
```

```diff
    contract OneStepProverMath (arb1:0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3de1ddc210fe283d7298c5f06879df577c6a475329a206b1928c74d10db656d5"
+        "0xd38b92884347e76d4ce463bc343cbf508eefb150146ed51cb80c2aee8c565122"
    }
```

```diff
    contract OneStepProver0 (arb1:0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x642d283934aef1189cf62e1bcd34a5081762b33fdd3ec8e823f304f874e48748"
+        "0xdec29538ea8b9a7f83edc119a9fbd3761ab24c5e0b512ecfdecc46dcdefccdc1"
    }
```

```diff
    contract OneStepProofEntry (arb1:0xa3180c7a17dd46DEf808477093592D8231e024a8) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x96f85480073b58d0e985cd6c68956f4a52f5ed8b2ce751b18868e2e830be3678"
+        "0xb926f057e4fad7ff5b169aeec58691133fd46de25932d8356d3dc28e4e793d3a"
    }
```

```diff
    contract ChallengeManager (arb1:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x1a095768302d7d1c3d02375eaa3341833b4f1aaac707e1c608bce478c87cbf27"
+        "0x8a2753d8b3f1ce86250bd4a4e7e502d04dd36a5a670b519b7510af6b33618693"
    }
```

```diff
    contract ValidatorUtils (arb1:0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa) [orbitstack/ValidatorUtils] {
    +++ description: This contract implements view only utilities for validators.
      sourceHashes.0:
-        "0xd9b36ec321be937cc727b5bdb0afa0e1a0a28448ef1a202d4f181a01ce57bdc8"
+        "0xebcd95194086ae9c3b9095578172a3192d9d209e5b159956f1d266910d248334"
    }
```

```diff
    contract EspressoNitroTEEVerifier (arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C) [espresso/Sequencing/EspressoNitroTEEVerifier] {
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
      sourceHashes.0:
-        "0x9a0f84345e9dc0b83470c088eba1df01ac6baf465d028aff97b004efb39f7054"
+        "0x54ecb15af1fc51c1b9502089b11ef5ff5a3691ee76062cb44b2a8e3f536bca6b"
    }
```

```diff
    contract UpgradeExecutor (arb1:0xe032d15909e90f9A36901abB08944653e9E87d72) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sourceHashes.1:
-        "0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"
+        "0x11607080f3c3b6b77778e75183e140bfe8604333e71de324adebee0f02b9dbcc"
    }
```

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x724a7b4f0fa3a5ce6b00cc932e70b6b83a05d1a846a341cbf8477dc95f6c916c"
+        "0x02b5ed4b727632bc3bef07ea342e78a72508a1be7313d874dfd5ee7511a4e571"
    }
```

Generated with discovered.json: 0x3fb274921f9a3bca13f9f89c2a206edd6855b87e

# Diff at Tue, 05 May 2026 10:21:54 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1770822607
- current timestamp: 1770822607

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1770822607 (main branch discovery), not current.

```diff
    contract EspressoSGXTEEVerifier (arb1:0x05A16513BF74629b834878731f07b075Cca33f55) {
    +++ description: Verifies attestations of an Intel SGX TEE.
      deployerAddress:
+        "arb1:0xFb259F30199B4f4AB9c9a26019f83b195837075E"
    }
```

```diff
    contract Inbox (arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      deployerAddress:
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
    }
```

```diff
    contract ProxyAdmin (arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507) {
    +++ description: None
      deployerAddress:
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
    }
```

```diff
    contract CertManager (arb1:0x27CA506AC6567Ef79d364b56cf4dE9C4141d803A) {
    +++ description: The CertManager is used for anchoring TEE attestation keys to a trusted Certificate Authority (CA).
      deployerAddress:
+        "arb1:0xf37831515e1ddf6bB30eE612545bf87047946602"
    }
```

```diff
    contract ApeChainMultisig (arb1:0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      deployerAddress:
+        "arb1:0x83F58bBB1a940E364ED2dE775D1FD5218135cCE3"
    }
```

```diff
    contract RollupProxy (arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      deployerAddress:
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract Outbox (arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
    }
```

```diff
    contract EspressoTEEVerifier (arb1:0x4fd6D0995B3016726D5674992c1Ec1bDe0989cF5) {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
      deployerAddress:
+        "arb1:0xFb259F30199B4f4AB9c9a26019f83b195837075E"
    }
```

```diff
    contract OneStepProverMemory (arb1:0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract QuoteVerifier (arb1:0x69523d25E25e5c78d828Df90459b75F189D40Cf7) {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (arb1:0x0d089B3fA00CBAD0a5098025519e9e4620622acF), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      deployerAddress:
+        "arb1:0xDf841B239bE7a6b37366005107069b7410da4Ff9"
    }
```

```diff
    contract Bridge (arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      deployerAddress:
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
    }
```

```diff
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) {
    +++ description: None
      deployerAddress:
+        "arb1:0xba9A3c0a22bAebE8c4926227BdE32d6EdC0D5d28"
    }
```

```diff
    contract OneStepProverMath (arb1:0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract OneStepProver0 (arb1:0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract OneStepProofEntry (arb1:0xa3180c7a17dd46DEf808477093592D8231e024a8) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract ChallengeManager (arb1:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      deployerAddress:
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
    }
```

```diff
    contract ValidatorUtils (arb1:0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa) {
    +++ description: This contract implements view only utilities for validators.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract EspressoNitroTEEVerifier (arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C) {
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
      deployerAddress:
+        "arb1:0xFb259F30199B4f4AB9c9a26019f83b195837075E"
    }
```

```diff
    contract UpgradeExecutor (arb1:0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      deployerAddress:
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
    }
```

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      deployerAddress:
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
    }
```

```diff
    contract RollupEventInbox (arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
    }
```

Generated with discovered.json: 0x9012c77267f76ee42e5e23e8b750740323d22215

# Diff at Tue, 14 Apr 2026 11:01:10 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@cab23b784a70bbaea251f1f4559cea26a4d51f77 block: 1770822607
- current timestamp: 1770822607

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1770822607 (main branch discovery), not current.

```diff
    contract EspressoNitroTEEVerifier (arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C) {
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
      description:
-        "Verifies attestations of an AWS Nitro TEE."
+        "Verifies attestations of an AWS Nitro TEE. \nNote: currently only Succinct proofs are used."
    }
```

Generated with discovered.json: 0xde170299c6b3f10fe808cc430d07da4f03a4c33e

# Diff at Tue, 10 Feb 2026 15:08:50 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@f50179f538296b663a83471c3dbf59e9be12a4a3 block: 1764750880
- current timestamp: 1770736061

## Description

Ownership of Espresso TEE verifier contracts (EspressoSGXTEEVerifier, EspressoTEEVerifier, EspressoNitroTEEVerifier) transferred from EOA to new SafeL2 multisig.

## Watched changes

```diff
    contract EspressoSGXTEEVerifier (arb1:0x05A16513BF74629b834878731f07b075Cca33f55) {
    +++ description: Verifies attestations of an Intel SGX TEE.
+++ severity: HIGH
      values.owner:
-        "arb1:0xFb259F30199B4f4AB9c9a26019f83b195837075E"
+        "arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5"
    }
```

```diff
    contract EspressoTEEVerifier (arb1:0x4fd6D0995B3016726D5674992c1Ec1bDe0989cF5) {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
+++ severity: HIGH
      values.owner:
-        "arb1:0xFb259F30199B4f4AB9c9a26019f83b195837075E"
+        "arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5"
    }
```

```diff
    contract EspressoNitroTEEVerifier (arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C) {
    +++ description: Verifies attestations of an AWS Nitro TEE.
+++ severity: HIGH
      values.owner:
-        "arb1:0xFb259F30199B4f4AB9c9a26019f83b195837075E"
+        "arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5"
    }
```

```diff
+   Status: CREATED
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5)
    +++ description: None
```

## Source code changes

```diff
.../src/projects/apechain/.flat/SafeL2/SafeL2.sol  | 1152 ++++++++++++++++++++
 .../projects/apechain/.flat/SafeL2/SafeProxy.p.sol |   37 +
 2 files changed, 1189 insertions(+)
```

Generated with discovered.json: 0x58049932f75ddd9130a3f3357f663510be310a71

# Diff at Mon, 05 Jan 2026 17:44:00 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c679543996c33dd4145a38ea0d7fccd3b24d8951 block: 1764750880
- current timestamp: 1764750880

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1764750880 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x8a7513bf7bb3e3db04b0d982d0e973bcf57bf8b88aef7c6d03dba3a81a56a499:
+        "ArbOS v51 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xf42c9c8e97729135931bbf14c4b5b5b43ece3075

# Diff at Wed, 03 Dec 2025 08:35:56 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cb61f5ec5bdfe1b0d99f8a8bbf88c803aa243605 block: 1763974293
- current timestamp: 1764750880

## Description

Reintroduce known standard EspressoNitroTEEVerifier.

## Watched changes

```diff
-   Status: DELETED
    contract EspressoNitroTEEVerifier_neutered (arb1:0x27d3F7fB1F155F81E633f4E29b2322b7ffafe8e4)
    +++ description: [NEUTERED] Usually verifies attestations of an AWS Nitro TEE, but this version of the contract does not verify anything and always returns true for certificate verifications. It also allows the owner to register any signer without a TEE attestation.
```

```diff
    contract EspressoTEEVerifier (arb1:0x4fd6D0995B3016726D5674992c1Ec1bDe0989cF5) {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
+++ severity: HIGH
      values.espressoNitroTEEVerifier:
-        "arb1:0x27d3F7fB1F155F81E633f4E29b2322b7ffafe8e4"
+        "arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C"
    }
```

```diff
    EOA  (arb1:0xFb259F30199B4f4AB9c9a26019f83b195837075E) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"arb1:0x27d3F7fB1F155F81E633f4E29b2322b7ffafe8e4","description":"register any signer without attestation by the TEE and spoof signatures.","role":".owner"}
      receivedPermissions.2:
+        {"permission":"interact","from":"arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C","description":"set the enclaveHash (hash of enclave's code and initial data) and delete all registered signers.","role":".owner"}
    }
```

```diff
+   Status: CREATED
    contract EspressoNitroTEEVerifier (arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C)
    +++ description: Verifies attestations of an AWS Nitro TEE.
```

## Source code changes

```diff
.../EspressoNitroTEEVerifier.sol}                  | 50 ++++++++++------------
 1 file changed, 23 insertions(+), 27 deletions(-)
```

Generated with discovered.json: 0x5c8734578a2e0aae7e871e1056c9c1ae556191d9

# Diff at Mon, 24 Nov 2025 09:17:15 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a7f22580fca8d48e9cc5f7f28da38d6b8725e891 block: 1763465887
- current timestamp: 1763974293

## Description

upgrade: espressoNitroTEEVerifier is bypassed with `return True` and `onlyOwner` funcs. The new contract can be used to spoof any signature.
https://disco.l2beat.com/diff/arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C/arb1:0x27d3F7fB1F155F81E633f4E29b2322b7ffafe8e4

## Watched changes

```diff
    contract EspressoTEEVerifier (arb1:0x4fd6D0995B3016726D5674992c1Ec1bDe0989cF5) {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
+++ severity: HIGH
      values.espressoNitroTEEVerifier:
-        "arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C"
+        "arb1:0x27d3F7fB1F155F81E633f4E29b2322b7ffafe8e4"
    }
```

```diff
-   Status: DELETED
    contract EspressoNitroTEEVerifier (arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C)
    +++ description: Verifies attestations of an AWS Nitro TEE.
```

```diff
    EOA  (arb1:0xFb259F30199B4f4AB9c9a26019f83b195837075E) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"arb1:0x27d3F7fB1F155F81E633f4E29b2322b7ffafe8e4","description":"register any signer without attestation by the TEE and spoof signatures.","role":".owner"}
      receivedPermissions.2:
-        {"permission":"interact","from":"arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C","description":"set the enclaveHash (hash of enclave's code and initial data) and delete all registered signers.","role":".owner"}
    }
```

```diff
+   Status: CREATED
    contract EspressoNitroTEEVerifier_neutered (arb1:0x27d3F7fB1F155F81E633f4E29b2322b7ffafe8e4)
    +++ description: [NEUTERED] Usually verifies attestations of an AWS Nitro TEE, but this version of the contract does not verify anything and always returns true for certificate verifications. It also allows the owner to register any signer without a TEE attestation.
```

## Source code changes

```diff
.../EspressoNitroTEEVerifier_neutered.sol}         | 50 ++++++++++++----------
 1 file changed, 27 insertions(+), 23 deletions(-)
```

Generated with discovered.json: 0x9ff98123a5eb3403d44754ecd2eb4e54ab589a91

# Diff at Tue, 18 Nov 2025 11:39:34 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c3835bcdcb7588e6060ac6cbd4b3d2d9049082ba block: 1762381395
- current timestamp: 1763465887

## Description

New registered AWS TEE signer.

## Watched changes

```diff
    contract EspressoNitroTEEVerifier (arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C) {
    +++ description: Verifies attestations of an AWS Nitro TEE.
      values.registeredSigners.6:
+        "arb1:0xfbf3197115695CaB806CDAe742470374a5c18d24"
    }
```

Generated with discovered.json: 0x25dae8348bfd88343f0d7e930ec2b5ad9dbecd23

# Diff at Wed, 05 Nov 2025 22:24:27 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@2369552edf4e3d745fb05d6aea795be46115ba13 block: 1760538265
- current timestamp: 1762381395

## Description

New registered AWS TEE signers.

## Watched changes

```diff
    contract EspressoNitroTEEVerifier (arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C) {
    +++ description: Verifies attestations of an AWS Nitro TEE.
      values.registeredSigners.4:
+        "arb1:0x6480ec7c5bA30bAa4c7F32fbB6eD5299117c5397"
      values.registeredSigners.5:
+        "arb1:0x37aa7921D4a65d4D224d9C733E3E26c750A79D81"
    }
```

Generated with discovered.json: 0xdf65af09d961fe678a04cd142ba73cc6f85937f8

# Diff at Tue, 04 Nov 2025 11:32:21 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1760538265
- current timestamp: 1760538265

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1760538265 (main branch discovery), not current.

```diff
    contract QuoteVerifier (arb1:0x69523d25E25e5c78d828Df90459b75F189D40Cf7) {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (arb1:0x0d089B3fA00CBAD0a5098025519e9e4620622acF), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      sourceHashes.0:
-        "0x2ce21f391e19a4d7b963b79fced06804cb79a44416a35e9e11b229a9a6957b2e"
+        "0x17cf7a67e150ce8a604a58eacd58d5a05651d1783698d5782148bdaf167b3236"
    }
```

Generated with discovered.json: 0x59797193bd1e4fa693846e318c9ce567fc8f877a

# Diff at Wed, 15 Oct 2025 14:25:32 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e6369d132630f14e783254ffb9e866e883328b9b block: 1750247636
- current timestamp: 1760538265

## Description

Apechain now uses Espresso sequencer.

## Watched changes

```diff
    EOA  (arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C","description":"Add/remove batchPosters (Sequencers).","role":".batchPosterManager"}]
    }
```

```diff
    contract SequencerInbox (arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      template:
-        "orbitstack/SequencerInbox"
+        "orbitstack/SequencerInbox_Espresso"
      sourceHashes.1:
-        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
+        "0x724a7b4f0fa3a5ce6b00cc932e70b6b83a05d1a846a341cbf8477dc95f6c916c"
      description:
-        "A sequencer (registered in this contract) can submit transaction batches or commitments here."
+        "The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here."
      values.$implementation:
-        "arb1:0x0DD7dA1805d207511bb3Edabe9352B9E316048bE"
+        "arb1:0xCfAfB803EF1FEc576138Cebc79Ad41Aa6760C575"
      values.$pastUpgrades.2:
+        ["2025-10-14T19:31:30.000Z","0xf2787805eb5c45529aacb68a446f51693fa2ffabbbe77585921d236a9b43d97a",["arb1:0xCfAfB803EF1FEc576138Cebc79Ad41Aa6760C575"]]
      values.$upgradeCount:
-        2
+        3
      values.batchPosterManager:
-        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
+        "arb1:0x3918b6ecc471211a942B0A904fbFb36302348f6B"
      values.batchPosters.0:
-        "arb1:0x845205C0F5109282954Bba4217aDA2a27Fdd89fF"
+        "arb1:0x3918b6ecc471211a942B0A904fbFb36302348f6B"
      values.setIsBatchPosterCount:
-        1
+        3
      values.espressoTEEVerifier:
+        "arb1:0x4fd6D0995B3016726D5674992c1Ec1bDe0989cF5"
      implementationNames.arb1:0x0DD7dA1805d207511bb3Edabe9352B9E316048bE:
-        "SequencerInbox"
      implementationNames.arb1:0xCfAfB803EF1FEc576138Cebc79Ad41Aa6760C575:
+        "SequencerInbox"
    }
```

```diff
+   Status: CREATED
    contract EspressoSGXTEEVerifier (arb1:0x05A16513BF74629b834878731f07b075Cca33f55)
    +++ description: Verifies attestations of an Intel SGX TEE.
```

```diff
+   Status: CREATED
    contract CertManager (arb1:0x27CA506AC6567Ef79d364b56cf4dE9C4141d803A)
    +++ description: The CertManager is used for anchoring TEE attestation keys to a trusted Certificate Authority (CA).
```

```diff
+   Status: CREATED
    contract EspressoTEEVerifier (arb1:0x4fd6D0995B3016726D5674992c1Ec1bDe0989cF5)
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
```

```diff
+   Status: CREATED
    contract QuoteVerifier (arb1:0x69523d25E25e5c78d828Df90459b75F189D40Cf7)
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (arb1:0x0d089B3fA00CBAD0a5098025519e9e4620622acF), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
```

```diff
+   Status: CREATED
    contract EspressoNitroTEEVerifier (arb1:0xC17cd192bd0aF90a0a5c6021ee038E9223bf390C)
    +++ description: Verifies attestations of an AWS Nitro TEE.
```

## Source code changes

```diff
.../src/projects/apechain/.flat/CertManager.sol    | 1978 +++++++++++++++
 .../apechain/.flat/EspressoNitroTEEVerifier.sol    | 1973 +++++++++++++++
 .../apechain/.flat/EspressoSGXTEEVerifier.sol      |  697 ++++++
 .../apechain/.flat/EspressoTEEVerifier.sol         |  884 +++++++
 .../src/projects/apechain/.flat/QuoteVerifier.sol  | 2597 ++++++++++++++++++++
 .../SequencerInbox/SequencerInbox.sol              |  367 ++-
 6 files changed, 8410 insertions(+), 86 deletions(-)
```

Generated with discovered.json: 0x727fbcca366c826bbdb2faf4d7103617d06b7493

# Diff at Fri, 26 Sep 2025 12:44:41 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec4b16fd723bf2a8625a616c4b3a1119ce79fb29 block: 1750247636
- current timestamp: 1750247636

## Description

add new celestia nitro wasmmoduleroot

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1750247636 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x597de35fc2ee60e5b2840157370d037542d6a4bc587af7f88202636c54e6bd8d:
+        "Celestia Nitro ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x6cf67e28bf0ee5593130a0a395edb3e0cbbc0165

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x5322659aa6370e81de1b282b57d750f9de42eb11

# Diff at Mon, 14 Jul 2025 13:11:47 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 348632330
- current block number: 348632330

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 348632330 (main branch discovery), not current.

```diff
    contract Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      address:
-        "0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
+        "arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
      values.$admin:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      values.$implementation:
-        "0xFa76A234b41f932Fa769f92d85574e1BEEfE8218"
+        "arb1:0xFa76A234b41f932Fa769f92d85574e1BEEfE8218"
      values.$pastUpgrades.0.2.0:
-        "0xCd26Db56B29e88b5394063aEA727DB1a03E961a7"
+        "arb1:0xCd26Db56B29e88b5394063aEA727DB1a03E961a7"
      values.$pastUpgrades.1.2.0:
-        "0xFa76A234b41f932Fa769f92d85574e1BEEfE8218"
+        "arb1:0xFa76A234b41f932Fa769f92d85574e1BEEfE8218"
      values.bridge:
-        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
+        "arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      values.getProxyAdmin:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      values.sequencerInbox:
-        "0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
+        "arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      implementationNames.0x1B98e4ED82Ee1a91A65a38C690e2266364064D15:
-        "TransparentUpgradeableProxy"
      implementationNames.0xFa76A234b41f932Fa769f92d85574e1BEEfE8218:
-        "ERC20Inbox"
      implementationNames.arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xFa76A234b41f932Fa769f92d85574e1BEEfE8218:
+        "ERC20Inbox"
    }
```

```diff
    contract ProxyAdmin (0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507) {
    +++ description: None
      address:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      values.owner:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      implementationNames.0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507:
-        "ProxyAdmin"
      implementationNames.arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507:
+        "ProxyAdmin"
    }
```

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      address:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
+        "arb1:0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      values.$implementation:
-        "0x29fcB43b46531BcA003ddC8FCB67FFE91900C762"
+        "arb1:0x29fcB43b46531BcA003ddC8FCB67FFE91900C762"
      values.$members.0:
-        "0xd125c9222160C308EdC5Cf642573Ca8a14D9d33c"
+        "arb1:0xd125c9222160C308EdC5Cf642573Ca8a14D9d33c"
      values.$members.1:
-        "0x83F58bBB1a940E364ED2dE775D1FD5218135cCE3"
+        "arb1:0x83F58bBB1a940E364ED2dE775D1FD5218135cCE3"
      values.$members.2:
-        "0x651cF50272Ffa8f6D954080DF743410Bb0aa7AFa"
+        "arb1:0x651cF50272Ffa8f6D954080DF743410Bb0aa7AFa"
      values.$members.3:
-        "0x8765bb776b00A14198025283988c23F72D330E2a"
+        "arb1:0x8765bb776b00A14198025283988c23F72D330E2a"
      values.$members.4:
-        "0x65c10dD3d50B10D0E1Bb459675b03367B1b52eD1"
+        "arb1:0x65c10dD3d50B10D0E1Bb459675b03367B1b52eD1"
      implementationNames.0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF:
-        "SafeProxy"
      implementationNames.0x29fcB43b46531BcA003ddC8FCB67FFE91900C762:
-        "SafeL2"
      implementationNames.arb1:0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF:
+        "SafeProxy"
      implementationNames.arb1:0x29fcB43b46531BcA003ddC8FCB67FFE91900C762:
+        "SafeL2"
    }
```

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      address:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      values.$admin:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      values.$implementation.0:
-        "0x2733fc1C97f6562466E9B29D64bCc6dC833cC88d"
+        "arb1:0x2733fc1C97f6562466E9B29D64bCc6dC833cC88d"
      values.$implementation.1:
-        "0x230cf5A0FE4cC58deaf8a147A42ACF3f3C20A8C4"
+        "arb1:0x230cf5A0FE4cC58deaf8a147A42ACF3f3C20A8C4"
      values.$pastUpgrades.0.2.0:
-        "0x2733fc1C97f6562466E9B29D64bCc6dC833cC88d"
+        "arb1:0x2733fc1C97f6562466E9B29D64bCc6dC833cC88d"
      values.$pastUpgrades.0.2.1:
-        "0x230cf5A0FE4cC58deaf8a147A42ACF3f3C20A8C4"
+        "arb1:0x230cf5A0FE4cC58deaf8a147A42ACF3f3C20A8C4"
      values.anyTrustFastConfirmer:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.bridge:
-        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
+        "arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      values.challengeManager:
-        "0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
+        "arb1:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
      values.inbox:
-        "0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
+        "arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
      values.loserStakeEscrow:
-        "0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
      values.outbox:
-        "0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
+        "arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
      values.owner:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      values.rollupEventInbox:
-        "0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
+        "arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
      values.sequencerInbox:
-        "0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
+        "arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      values.stakeToken:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.validators.0:
-        "0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a"
+        "arb1:0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a"
      values.validatorUtils:
-        "0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa"
+        "arb1:0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa"
      values.validatorWalletCreator:
-        "0x5a6C98F6A60BDC02cE4d8AD43b4Fc88Fe5b38856"
+        "arb1:0x5a6C98F6A60BDC02cE4d8AD43b4Fc88Fe5b38856"
      implementationNames.0x374de579AE15aD59eD0519aeAf1A23F348Df259c:
-        "RollupProxy"
      implementationNames.0x2733fc1C97f6562466E9B29D64bCc6dC833cC88d:
-        "RollupAdminLogic"
      implementationNames.0x230cf5A0FE4cC58deaf8a147A42ACF3f3C20A8C4:
-        "RollupUserLogic"
      implementationNames.arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c:
+        "RollupProxy"
      implementationNames.arb1:0x2733fc1C97f6562466E9B29D64bCc6dC833cC88d:
+        "RollupAdminLogic"
      implementationNames.arb1:0x230cf5A0FE4cC58deaf8a147A42ACF3f3C20A8C4:
+        "RollupUserLogic"
    }
```

```diff
    contract OneStepProverHostIo (0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca"
+        "arb1:0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca"
      implementationNames.0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca:
-        "OneStepProverHostIo"
      implementationNames.arb1:0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca:
+        "OneStepProverHostIo"
    }
```

```diff
    contract Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      address:
-        "0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
+        "arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
      values.$admin:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      values.$implementation:
-        "0x4D92EE5cCA2A93b30549a6398C063861F18B6726"
+        "arb1:0x4D92EE5cCA2A93b30549a6398C063861F18B6726"
      values.$pastUpgrades.0.2.0:
-        "0x4D92EE5cCA2A93b30549a6398C063861F18B6726"
+        "arb1:0x4D92EE5cCA2A93b30549a6398C063861F18B6726"
      values.bridge:
-        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
+        "arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      values.l2ToL1Sender:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      implementationNames.0x4F405BA65291063d8A524c2bDf55d4e67405c2aF:
-        "TransparentUpgradeableProxy"
      implementationNames.0x4D92EE5cCA2A93b30549a6398C063861F18B6726:
-        "ERC20Outbox"
      implementationNames.arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x4D92EE5cCA2A93b30549a6398C063861F18B6726:
+        "ERC20Outbox"
    }
```

```diff
    contract OneStepProverMemory (0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19"
+        "arb1:0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19"
      implementationNames.0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19:
-        "OneStepProverMemory"
      implementationNames.arb1:0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19:
+        "OneStepProverMemory"
    }
```

```diff
    EOA  (0x5737CDBb3a67001441C0DA8b86e6b1826705601c) {
    +++ description: None
      address:
-        "0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
    }
```

```diff
    EOA  (0x651cF50272Ffa8f6D954080DF743410Bb0aa7AFa) {
    +++ description: None
      address:
-        "0x651cF50272Ffa8f6D954080DF743410Bb0aa7AFa"
+        "arb1:0x651cF50272Ffa8f6D954080DF743410Bb0aa7AFa"
    }
```

```diff
    EOA  (0x65c10dD3d50B10D0E1Bb459675b03367B1b52eD1) {
    +++ description: None
      address:
-        "0x65c10dD3d50B10D0E1Bb459675b03367B1b52eD1"
+        "arb1:0x65c10dD3d50B10D0E1Bb459675b03367B1b52eD1"
    }
```

```diff
    contract Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      address:
-        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
+        "arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      values.$admin:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      values.$implementation:
-        "0x20B3C55fe4ecd989beB56E13b2A726110f0c3619"
+        "arb1:0x20B3C55fe4ecd989beB56E13b2A726110f0c3619"
      values.$pastUpgrades.0.2.0:
-        "0x20B3C55fe4ecd989beB56E13b2A726110f0c3619"
+        "arb1:0x20B3C55fe4ecd989beB56E13b2A726110f0c3619"
      values.activeOutbox:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.0:
-        "0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
+        "arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.1:
-        "0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
+        "arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
+++ description: Can make calls as the bridge, steal all funds.
+++ severity: HIGH
      values.allowedOutboxList.0:
-        "0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
+        "arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.0:
-        "0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
+        "arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.1:
-        "0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
+        "arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.2:
-        "0x04577832300ca28cE7e21ddEC3E304af8739710c"
+        "arb1:0x04577832300ca28cE7e21ddEC3E304af8739710c"
      values.nativeToken:
-        "0x7f9FBf9bDd3F4105C478b996B648FE6e828a1e98"
+        "arb1:0x7f9FBf9bDd3F4105C478b996B648FE6e828a1e98"
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory.0:
-        "0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
+        "arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
      values.rollup:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      values.sequencerInbox:
-        "0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
+        "arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      implementationNames.0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8:
-        "TransparentUpgradeableProxy"
      implementationNames.0x20B3C55fe4ecd989beB56E13b2A726110f0c3619:
-        "ERC20Bridge"
      implementationNames.arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x20B3C55fe4ecd989beB56E13b2A726110f0c3619:
+        "ERC20Bridge"
    }
```

```diff
    EOA  (0x83F58bBB1a940E364ED2dE775D1FD5218135cCE3) {
    +++ description: None
      address:
-        "0x83F58bBB1a940E364ED2dE775D1FD5218135cCE3"
+        "arb1:0x83F58bBB1a940E364ED2dE775D1FD5218135cCE3"
    }
```

```diff
    EOA  (0x845205C0F5109282954Bba4217aDA2a27Fdd89fF) {
    +++ description: None
      address:
-        "0x845205C0F5109282954Bba4217aDA2a27Fdd89fF"
+        "arb1:0x845205C0F5109282954Bba4217aDA2a27Fdd89fF"
    }
```

```diff
    EOA  (0x8765bb776b00A14198025283988c23F72D330E2a) {
    +++ description: None
      address:
-        "0x8765bb776b00A14198025283988c23F72D330E2a"
+        "arb1:0x8765bb776b00A14198025283988c23F72D330E2a"
    }
```

```diff
    contract OneStepProverMath (0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3"
+        "arb1:0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3"
      implementationNames.0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3:
-        "OneStepProverMath"
      implementationNames.arb1:0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3:
+        "OneStepProverMath"
    }
```

```diff
    contract OneStepProver0 (0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F"
+        "arb1:0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F"
      implementationNames.0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F:
-        "OneStepProver0"
      implementationNames.arb1:0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F:
+        "OneStepProver0"
    }
```

```diff
    contract OneStepProofEntry (0xa3180c7a17dd46DEf808477093592D8231e024a8) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xa3180c7a17dd46DEf808477093592D8231e024a8"
+        "arb1:0xa3180c7a17dd46DEf808477093592D8231e024a8"
      values.prover0:
-        "0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F"
+        "arb1:0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F"
      values.proverHostIo:
-        "0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca"
+        "arb1:0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca"
      values.proverMath:
-        "0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3"
+        "arb1:0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3"
      values.proverMem:
-        "0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19"
+        "arb1:0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19"
      implementationNames.0xa3180c7a17dd46DEf808477093592D8231e024a8:
-        "OneStepProofEntry"
      implementationNames.arb1:0xa3180c7a17dd46DEf808477093592D8231e024a8:
+        "OneStepProofEntry"
    }
```

```diff
    contract ChallengeManager (0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      address:
-        "0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
+        "arb1:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
      values.$admin:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      values.$implementation:
-        "0x6Feb471ce7D32ee16047F1A983ac4f592df96526"
+        "arb1:0x6Feb471ce7D32ee16047F1A983ac4f592df96526"
      values.$pastUpgrades.0.2.0:
-        "0x6Feb471ce7D32ee16047F1A983ac4f592df96526"
+        "arb1:0x6Feb471ce7D32ee16047F1A983ac4f592df96526"
      values.bridge:
-        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
+        "arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      values.osp:
-        "0xa3180c7a17dd46DEf808477093592D8231e024a8"
+        "arb1:0xa3180c7a17dd46DEf808477093592D8231e024a8"
      values.resultReceiver:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      values.sequencerInbox:
-        "0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
+        "arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      implementationNames.0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1:
-        "TransparentUpgradeableProxy"
      implementationNames.0x6Feb471ce7D32ee16047F1A983ac4f592df96526:
-        "ChallengeManager"
      implementationNames.arb1:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x6Feb471ce7D32ee16047F1A983ac4f592df96526:
+        "ChallengeManager"
    }
```

```diff
    contract ValidatorUtils (0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa) {
    +++ description: This contract implements view only utilities for validators.
      address:
-        "0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa"
+        "arb1:0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa"
      implementationNames.0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa:
-        "ValidatorUtils"
      implementationNames.arb1:0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa:
+        "ValidatorUtils"
    }
```

```diff
    EOA  (0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a) {
    +++ description: None
      address:
-        "0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a"
+        "arb1:0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a"
    }
```

```diff
    EOA  (0xd125c9222160C308EdC5Cf642573Ca8a14D9d33c) {
    +++ description: None
      address:
-        "0xd125c9222160C308EdC5Cf642573Ca8a14D9d33c"
+        "arb1:0xd125c9222160C308EdC5Cf642573Ca8a14D9d33c"
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      address:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      values.$admin:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      values.$implementation:
-        "0xdbE68E9e47c4AC96Ab1300902b4B87A7E6470786"
+        "arb1:0xdbE68E9e47c4AC96Ab1300902b4B87A7E6470786"
      values.$pastUpgrades.0.2.0:
-        "0xdbE68E9e47c4AC96Ab1300902b4B87A7E6470786"
+        "arb1:0xdbE68E9e47c4AC96Ab1300902b4B87A7E6470786"
      values.accessControl.ADMIN_ROLE.members.0:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
+        "arb1:0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      values.executors.0:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
+        "arb1:0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      implementationNames.0xe032d15909e90f9A36901abB08944653e9E87d72:
-        "TransparentUpgradeableProxy"
      implementationNames.0xdbE68E9e47c4AC96Ab1300902b4B87A7E6470786:
-        "UpgradeExecutor"
      implementationNames.arb1:0xe032d15909e90f9A36901abB08944653e9E87d72:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xdbE68E9e47c4AC96Ab1300902b4B87A7E6470786:
+        "UpgradeExecutor"
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      address:
-        "0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
+        "arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      values.$admin:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      values.$implementation:
-        "0x0DD7dA1805d207511bb3Edabe9352B9E316048bE"
+        "arb1:0x0DD7dA1805d207511bb3Edabe9352B9E316048bE"
      values.$pastUpgrades.0.2.0:
-        "0x51120FA6D564A70E9F80874c0a55A4ee0c7396Fe"
+        "arb1:0x51120FA6D564A70E9F80874c0a55A4ee0c7396Fe"
      values.$pastUpgrades.1.2.0:
-        "0x0DD7dA1805d207511bb3Edabe9352B9E316048bE"
+        "arb1:0x0DD7dA1805d207511bb3Edabe9352B9E316048bE"
      values.batchPosterManager:
-        "0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
+        "arb1:0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
      values.batchPosters.0:
-        "0x845205C0F5109282954Bba4217aDA2a27Fdd89fF"
+        "arb1:0x845205C0F5109282954Bba4217aDA2a27Fdd89fF"
      values.bridge:
-        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
+        "arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      values.reader4844:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      implementationNames.0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C:
-        "TransparentUpgradeableProxy"
      implementationNames.0x0DD7dA1805d207511bb3Edabe9352B9E316048bE:
-        "SequencerInbox"
      implementationNames.arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x0DD7dA1805d207511bb3Edabe9352B9E316048bE:
+        "SequencerInbox"
    }
```

```diff
    contract RollupEventInbox (0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      address:
-        "0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
+        "arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
      values.$admin:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      values.$implementation:
-        "0xF088dccfD7d39b24Ce0D4c91a4fEC3F56e3DBC96"
+        "arb1:0xF088dccfD7d39b24Ce0D4c91a4fEC3F56e3DBC96"
      values.$pastUpgrades.0.2.0:
-        "0xF088dccfD7d39b24Ce0D4c91a4fEC3F56e3DBC96"
+        "arb1:0xF088dccfD7d39b24Ce0D4c91a4fEC3F56e3DBC96"
      values.bridge:
-        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
+        "arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      values.rollup:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      implementationNames.0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F:
-        "TransparentUpgradeableProxy"
      implementationNames.0xF088dccfD7d39b24Ce0D4c91a4fEC3F56e3DBC96:
-        "ERC20RollupEventInbox"
      implementationNames.arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xF088dccfD7d39b24Ce0D4c91a4fEC3F56e3DBC96:
+        "ERC20RollupEventInbox"
    }
```

```diff
+   Status: CREATED
    contract Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0xa3180c7a17dd46DEf808477093592D8231e024a8)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

Generated with discovered.json: 0x3fa36c52ce856b5f0169648acd9b42ff49cfd642

# Diff at Fri, 04 Jul 2025 12:18:51 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 348632330
- current block number: 348632330

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 348632330 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
+        "arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
+        "arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
+        "arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      directlyReceivedPermissions.3.from:
-        "arbitrum:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
+        "arb1:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
      directlyReceivedPermissions.4.from:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      directlyReceivedPermissions.5.from:
-        "arbitrum:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
+        "arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      directlyReceivedPermissions.6.from:
-        "arbitrum:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
+        "arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
    }
```

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.0.from:
-        "arbitrum:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      receivedPermissions.1.via.1.address:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.1.via.0.address:
-        "arbitrum:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      receivedPermissions.1.from:
-        "arbitrum:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
+        "arb1:0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
      receivedPermissions.2.via.0.address:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.2.from:
-        "arbitrum:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      receivedPermissions.3.via.1.address:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.3.via.0.address:
-        "arbitrum:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      receivedPermissions.3.from:
-        "arbitrum:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
+        "arb1:0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
      receivedPermissions.4.via.1.address:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.4.via.0.address:
-        "arbitrum:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      receivedPermissions.4.from:
-        "arbitrum:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
+        "arb1:0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      receivedPermissions.5.via.1.address:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.5.via.0.address:
-        "arbitrum:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      receivedPermissions.5.from:
-        "arbitrum:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
+        "arb1:0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
      receivedPermissions.6.via.1.address:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.6.via.0.address:
-        "arbitrum:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      receivedPermissions.6.from:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.7.via.1.address:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.7.via.0.address:
-        "arbitrum:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      receivedPermissions.7.from:
-        "arbitrum:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
+        "arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      receivedPermissions.8.via.1.address:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.8.via.0.address:
-        "arbitrum:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      receivedPermissions.8.from:
-        "arbitrum:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
+        "arb1:0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
      directlyReceivedPermissions.0.from:
-        "arbitrum:0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "arb1:0xe032d15909e90f9A36901abB08944653e9E87d72"
    }
```

```diff
    EOA  (0x5737CDBb3a67001441C0DA8b86e6b1826705601c) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
+        "arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
    }
```

```diff
    EOA  (0x845205C0F5109282954Bba4217aDA2a27Fdd89fF) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
+        "arb1:0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
    }
```

```diff
    EOA  (0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "arb1:0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "arb1:0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
    }
```

Generated with discovered.json: 0xdbd16d4e72be493d483faf49a78ed8244b5c7e76

# Diff at Wed, 18 Jun 2025 11:54:22 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 287770407
- current block number: 348632330

## Description

late upgrade to standard orbit implementations.

## Watched changes

```diff
    contract Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.0:
-        "0xb2c117c2e00734a82fe4ab27d5fe91a6e152c06bbcdbf83db021ad32b6be3e60"
+        "0x25984fdfffb8141859c99299fb29e7a7460732d77111e5fe23792baa99f336a3"
      values.$implementation:
-        "0xCd26Db56B29e88b5394063aEA727DB1a03E961a7"
+        "0xFa76A234b41f932Fa769f92d85574e1BEEfE8218"
      values.$pastUpgrades.1:
+        ["2025-06-13T13:06:09.000Z","0xe385aeb814e7282eac24484389ea3b1f4e6b612a750b25b547bacc5dffb70544",["0xFa76A234b41f932Fa769f92d85574e1BEEfE8218"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.0xCd26Db56B29e88b5394063aEA727DB1a03E961a7:
-        "ERC20Inbox"
      implementationNames.0xFa76A234b41f932Fa769f92d85574e1BEEfE8218:
+        "ERC20Inbox"
    }
```

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      values.$members.4:
+        "0xd125c9222160C308EdC5Cf642573Ca8a14D9d33c"
      values.multisigThreshold:
-        "3 of 4 (75%)"
+        "3 of 5 (60%)"
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.0:
-        "0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"
+        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
      values.$implementation:
-        "0x51120FA6D564A70E9F80874c0a55A4ee0c7396Fe"
+        "0x0DD7dA1805d207511bb3Edabe9352B9E316048bE"
      values.$pastUpgrades.1:
+        ["2025-06-13T13:06:09.000Z","0xe385aeb814e7282eac24484389ea3b1f4e6b612a750b25b547bacc5dffb70544",["0x0DD7dA1805d207511bb3Edabe9352B9E316048bE"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.0x51120FA6D564A70E9F80874c0a55A4ee0c7396Fe:
-        "SequencerInbox"
      implementationNames.0x0DD7dA1805d207511bb3Edabe9352B9E316048bE:
+        "SequencerInbox"
    }
```

## Source code changes

```diff
.../Inbox/ERC20Inbox.sol                           | 16 +++++++++++++--
 .../SequencerInbox/SequencerInbox.sol              | 24 +++++++++++++++-------
 2 files changed, 31 insertions(+), 9 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a:
+        "ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x3d6e4368a1eb33fc5c402f4372d9357d61a61bd8

# Diff at Tue, 27 May 2025 08:30:51 GMT:

- chain: arbitrum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@fd658a9ed4bbd45fc5705d23b1906ca057d0d8b0 block: 287770407
- current block number: 287770407

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.2:
-        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
      sourceHashes.1:
-        "0x9349e73cbc2d2b818c1d79711574ba210b56249d8d3845bc78c776caf8f8ff42"
+        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
      sourceHashes.0:
-        "0x7ee21b18b2e18c636bfafc08ff72692cc43302b2599ba75f0abad67282866dd5"
+        "0x86c7032e0f4b5468f1eb92c79b73ab4c7f053fc7bdfc88fdd360e2fe7baa1072"
    }
```

Generated with discovered.json: 0x7f4c786489f518d01b25d24ef057c3a1f988e94b

# Diff at Fri, 23 May 2025 09:41:11 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 287770407
- current block number: 287770407

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507) {
    +++ description: None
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
+        "admin"
    }
```

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".executors"
    }
```

```diff
    EOA  (0x5737CDBb3a67001441C0DA8b86e6b1826705601c) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batchPosterManager"
    }
```

```diff
    EOA  (0x845205C0F5109282954Bba4217aDA2a27Fdd89fF) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batchPosters"
    }
```

```diff
    EOA  (0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a) {
    +++ description: None
      receivedPermissions.0.role:
+        ".validators"
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0xc67b0ba87485962e42df1382fe7c4d7be917cd29

# Diff at Fri, 02 May 2025 17:25:15 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c598e33a0c469175b7abbd6c2a13b47b63d6b6a4 block: 287770407
- current block number: 287770407

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xaf1dbdfceb871c00bfbb1675983133df04f0ed04e89647812513c091e3a982b3:
+        "Celestia Nitro 3.3.2 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xa7cc55d7e84cbc25707c3948c456e27432d282c7

# Diff at Tue, 29 Apr 2025 08:19:19 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 287770407
- current block number: 287770407

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"},{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}]
    }
```

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions:
-        [{"permission":"interact","to":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]},{"permission":"upgrade","to":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]},{"permission":"validate","to":"0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}]
    }
```

```diff
    contract Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"},{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}]
    }
```

```diff
    contract Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"},{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}]
    }
```

```diff
    contract ChallengeManager (0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"},{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}]
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"},{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}]
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions:
-        [{"permission":"interact","to":"0x5737CDBb3a67001441C0DA8b86e6b1826705601c","description":"Add/remove batchPosters (Sequencers).","via":[]},{"permission":"sequence","to":"0x845205C0F5109282954Bba4217aDA2a27Fdd89fF","description":"Can submit transaction batches or commitments to the SequencerInbox contract on the host chain.","via":[]},{"permission":"upgrade","to":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"},{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}]
    }
```

```diff
    contract RollupEventInbox (0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"},{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}]
    }
```

Generated with discovered.json: 0xd212274765f66a286cfe203d74ea35d69f38ec40

# Diff at Thu, 06 Mar 2025 14:21:06 GMT:

- chain: arbitrum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@454ef41fea41bcea030780b23fd1f11519ff78d2 block: 287770407
- current block number: 287770407

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.isPostBoLD:
+        false
    }
```

Generated with discovered.json: 0x3d5f54e1900076824a77019a9d8c3b8a1929de6c

# Diff at Thu, 06 Mar 2025 09:39:08 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7119c715545bc86a4194761f42815f811ac6307a block: 287770407
- current block number: 287770407

## Description

Config related: set severity for arbitrum inbox/outbox changes to high and add historical In- and Outboxes via events.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory:
+        ["0x1B98e4ED82Ee1a91A65a38C690e2266364064D15","0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F","0x04577832300ca28cE7e21ddEC3E304af8739710c"]
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory:
+        ["0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"]
      fieldMeta:
+        {"allowedOutboxList":{"severity":"HIGH","description":"Can make calls as the bridge, steal all funds."},"outboxHistory":{"severity":"HIGH","description":"All Outboxes that were ever set as allowed in the bridge."},"allowedDelayedInboxList":{"severity":"HIGH","description":"Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge."},"inboxHistory":{"severity":"HIGH","description":"All Inboxes that were ever set as allowed in the bridge."}}
    }
```

Generated with discovered.json: 0x205f47214926ce6401e1822a95daedec87803877

# Diff at Tue, 04 Mar 2025 10:40:22 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 287770407
- current block number: 287770407

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sinceBlock:
+        247653199
    }
```

```diff
    contract ProxyAdmin (0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507) {
    +++ description: None
      sinceBlock:
+        247653199
    }
```

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      sinceBlock:
+        259640900
    }
```

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sinceBlock:
+        247653199
    }
```

```diff
    contract OneStepProverHostIo (0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        240992264
    }
```

```diff
    contract Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      sinceBlock:
+        247653199
    }
```

```diff
    contract OneStepProverMemory (0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        240991609
    }
```

```diff
    contract Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sinceBlock:
+        247653199
    }
```

```diff
    contract OneStepProverMath (0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        240991948
    }
```

```diff
    contract OneStepProver0 (0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        240991280
    }
```

```diff
    contract OneStepProofEntry (0xa3180c7a17dd46DEf808477093592D8231e024a8) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        240992619
    }
```

```diff
    contract ChallengeManager (0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sinceBlock:
+        247653199
    }
```

```diff
    contract ValidatorUtils (0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa) {
    +++ description: This contract implements view only utilities for validators.
      sinceBlock:
+        240994094
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sinceBlock:
+        247653199
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sinceBlock:
+        247653199
    }
```

```diff
    contract RollupEventInbox (0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sinceBlock:
+        247653199
    }
```

Generated with discovered.json: 0x97f5701ff28642e0a8a7b5c5293263fb55c15de6

# Diff at Thu, 27 Feb 2025 11:47:20 GMT:

- chain: arbitrum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 287770407
- current block number: 287770407

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      name:
-        "ERC20Inbox"
+        "Inbox"
      displayName:
-        "Inbox"
    }
```

```diff
    contract Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      name:
-        "ERC20Outbox"
+        "Outbox"
      displayName:
-        "Outbox"
    }
```

```diff
    contract Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      name:
-        "ERC20Bridge"
+        "Bridge"
      displayName:
-        "Bridge"
    }
```

```diff
    contract RollupEventInbox (0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      name:
-        "ERC20RollupEventInbox"
+        "RollupEventInbox"
      displayName:
-        "RollupEventInbox"
    }
```

Generated with discovered.json: 0xa70cc9affaa2eea3c0fa14034bbf6a81c7ab19ab

# Diff at Fri, 21 Feb 2025 14:12:21 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 287770407
- current block number: 287770407

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract ERC20Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ERC20Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract ERC20Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ChallengeManager (0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0xbe0cde1a26716d6b434e0b35b44cfa057d8430c5

# Diff at Tue, 04 Feb 2025 12:33:46 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 287770407
- current block number: 287770407

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0xf5c710feb7246afcd7c7f163c168a7ae730c99be

# Diff at Mon, 20 Jan 2025 11:10:27 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 287770407
- current block number: 287770407

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract ERC20Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions.0.target:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
    }
```

```diff
    contract ProxyAdmin (0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507) {
    +++ description: None
      directlyReceivedPermissions.6.target:
-        "0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
      directlyReceivedPermissions.6.from:
+        "0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
      directlyReceivedPermissions.5.target:
-        "0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      directlyReceivedPermissions.5.from:
+        "0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      directlyReceivedPermissions.4.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      directlyReceivedPermissions.4.from:
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      directlyReceivedPermissions.3.target:
-        "0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
      directlyReceivedPermissions.3.from:
+        "0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
      directlyReceivedPermissions.2.target:
-        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      directlyReceivedPermissions.2.from:
+        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      directlyReceivedPermissions.1.target:
-        "0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
      directlyReceivedPermissions.1.from:
+        "0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
      directlyReceivedPermissions.0.target:
-        "0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
      directlyReceivedPermissions.0.from:
+        "0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
    }
```

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      receivedPermissions.8.target:
-        "0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
      receivedPermissions.8.from:
+        "0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
      receivedPermissions.7.target:
-        "0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      receivedPermissions.7.from:
+        "0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      receivedPermissions.6.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.6.from:
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.5.target:
-        "0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
      receivedPermissions.5.from:
+        "0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
      receivedPermissions.4.target:
-        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      receivedPermissions.4.from:
+        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      receivedPermissions.3.target:
-        "0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
      receivedPermissions.3.from:
+        "0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
      receivedPermissions.2.target:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      receivedPermissions.2.from:
+        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      receivedPermissions.1.target:
-        "0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
      receivedPermissions.1.from:
+        "0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
      receivedPermissions.0.target:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      receivedPermissions.0.from:
+        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      directlyReceivedPermissions.0.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      directlyReceivedPermissions.0.from:
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
    }
```

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.2.target:
-        "0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a"
      issuedPermissions.2.to:
+        "0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a"
      issuedPermissions.2.description:
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.1.target:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.target:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.0.to:
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract ERC20Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions.0.target:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
    }
```

```diff
    contract ERC20Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions.0.target:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
    }
```

```diff
    contract ChallengeManager (0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions.0.target:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      directlyReceivedPermissions.2.target:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      directlyReceivedPermissions.2.from:
+        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      directlyReceivedPermissions.1.target:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      directlyReceivedPermissions.1.from:
+        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      directlyReceivedPermissions.0.target:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      directlyReceivedPermissions.0.from:
+        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.2.target:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.2.via.1.delay:
-        0
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.1.target:
-        "0x845205C0F5109282954Bba4217aDA2a27Fdd89fF"
      issuedPermissions.1.to:
+        "0x845205C0F5109282954Bba4217aDA2a27Fdd89fF"
      issuedPermissions.1.description:
+        "Can submit transaction batches or commitments to the SequencerInbox contract on the host chain."
      issuedPermissions.0.target:
-        "0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
      issuedPermissions.0.to:
+        "0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
      issuedPermissions.0.description:
+        "Add/remove batchPosters (Sequencers)."
    }
```

```diff
    contract ERC20RollupEventInbox (0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions.0.target:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
    }
```

Generated with discovered.json: 0x5292f048d45d18abb5264c287697164a34a32402

# Diff at Wed, 08 Jan 2025 10:44:56 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@20bf0eaa1dce373e2c004314fef59d2d1bdf5502 block: 287770407
- current block number: 287770407

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 287770407 (main branch discovery), not current.

```diff
    contract ERC20Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      description:
-        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
+        "Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
    }
```

Generated with discovered.json: 0xe053fb77ee9f9a3f836f3a6257cfaf665e3c767c

# Diff at Mon, 23 Dec 2024 12:42:35 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18325a975c44684702f30ee366361589e4c2ed8c block: 279474286
- current block number: 287770407

## Description

Config related: Celestia-Nitro wmroot added.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 279474286 (main branch discovery), not current.

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xe81f986823a85105c5fd91bb53b4493d38c0c26652d23f76a7405ac889908287:
+        "Celestia Nitro 3.2.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x90319b12d430dde70561631298a17d10e7bb7430

# Diff at Thu, 05 Dec 2024 11:53:38 GMT:

- chain: arbitrum
- author: Piotr Szlachciak (<szlachciak.piotr@gmail.com>)
- comparing to: main@f9ded76f7930b0c86788e4c4595d553b165b87d1 block: 279474286
- current block number: 279474286

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 279474286 (main branch discovery), not current.

```diff
    contract ValidatorUtils (0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa) {
    +++ description: This contract implements view only utilities for validators.
      template:
+        "orbitstack/ValidatorUtils"
      description:
+        "This contract implements view only utilities for validators."
    }
```

Generated with discovered.json: 0x05b8b11b44ab1d943d7a501c8d9254e2bc52047d

# Diff at Fri, 29 Nov 2024 11:28:46 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9776abb8b1f960f6f1ec6ec27558b5eff7eb5b87 block: 279474286
- current block number: 279474286

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 279474286 (main branch discovery), not current.

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      receivedPermissions.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.via.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72","delay":0},{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.1.target:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
+        "0x845205C0F5109282954Bba4217aDA2a27Fdd89fF"
      issuedPermissions.1.via.1:
-        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
      issuedPermissions.1.via.0:
-        {"address":"0xe032d15909e90f9A36901abB08944653e9E87d72","delay":0}
      issuedPermissions.0.permission:
-        "sequence"
+        "configure"
      issuedPermissions.0.target:
-        "0x845205C0F5109282954Bba4217aDA2a27Fdd89fF"
+        "0x5737CDBb3a67001441C0DA8b86e6b1826705601c"
    }
```

Generated with discovered.json: 0x074b9d9bdd7cad50bfcff3657c16294b351517c0

# Diff at Fri, 29 Nov 2024 09:31:36 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c60f4ba86fcd7b86d6876d1634b83081095f33d7 block: 276713373
- current block number: 279474286

## Description

Provide description of changes. This section will be preserved.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 276713373 (main branch discovery), not current.

```diff
    contract ERC20Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      name:
-        "Inbox"
+        "ERC20Inbox"
      template:
+        "orbitstack/Inbox"
      displayName:
+        "Inbox"
      description:
+        "Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds."
    }
```

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      receivedPermissions.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      template:
-        "orbitstack/RollupProxy"
+        "orbitstack/RollupProxy_fastConfirm"
      issuedPermissions.0.via.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      fieldMeta.minimumAssertionPeriod:
+        {"description":"Minimum time delta between newly created nodes (stateUpdates). This is checked on `stakeOnNewNode()`. Format is number of ETHEREUM blocks, even for L3s. "}
    }
```

```diff
    contract ERC20Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      name:
-        "Outbox"
+        "ERC20Outbox"
      template:
+        "orbitstack/Outbox"
      displayName:
+        "Outbox"
      description:
+        "Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1."
    }
```

```diff
    contract ERC20Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      name:
-        "Bridge"
+        "ERC20Bridge"
      template:
+        "orbitstack/Bridge"
      displayName:
+        "Bridge"
      description:
+        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract ERC20RollupEventInbox (0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      template:
+        "orbitstack/RollupEventInbox"
      displayName:
+        "RollupEventInbox"
      description:
+        "Helper contract sending configuration data over the bridge during the systems initialization."
    }
```

Generated with discovered.json: 0xc2fa9c9d82bedfa50bbda3ddb073feb6a87bda6c

# Diff at Thu, 21 Nov 2024 07:27:22 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@de1745323b367dd0fbb18ad6c862147dd90e90b0 block: 267469765
- current block number: 276713373

## Description

Config related: new gnosisSafe template match.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267469765 (main branch discovery), not current.

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      values.getOwners:
-        ["0x83F58bBB1a940E364ED2dE775D1FD5218135cCE3","0x651cF50272Ffa8f6D954080DF743410Bb0aa7AFa","0x8765bb776b00A14198025283988c23F72D330E2a","0x65c10dD3d50B10D0E1Bb459675b03367B1b52eD1"]
      values.getThreshold:
-        3
      template:
+        "GnosisSafe"
    }
```

Generated with discovered.json: 0xb9db02fba53339cc04259d6fa9097baff18c1fd6

# Diff at Fri, 15 Nov 2024 08:18:15 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a00c2a67d12a174a45864b549412045028598606 block: 267469765
- current block number: 267469765

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267469765 (main branch discovery), not current.

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.3:
-        {"permission":"upgrade","target":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72","delay":0}]}
      issuedPermissions.2.permission:
-        "propose"
+        "validate"
      issuedPermissions.1.permission:
-        "configure"
+        "upgrade"
      issuedPermissions.1.via.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.0.permission:
-        "challenge"
+        "configure"
      issuedPermissions.0.target:
-        "0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a"
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.0:
+        {"address":"0xe032d15909e90f9A36901abB08944653e9E87d72","delay":0,"description":"can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."}
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      description:
-        "Central contract defining the access control for upgrading the system contract implementations."
+        "Central contract defining the access control permissions for upgrading the system contract implementations."
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.maxTimeVariation.description:
-        "Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
+        "Settable by the Rollup Owner. Transactions can only be force-included after the `delayBlocks` window (Sequencer-only) has passed."
    }
```

Generated with discovered.json: 0x7bf0b52d291db056a359381c3bd5955bccabbe97

# Diff at Mon, 04 Nov 2024 08:01:01 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@950c85bf556f084c302d2b03100375cf3c7ed376 block: 267469765
- current block number: 267469765

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267469765 (main branch discovery), not current.

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      receivedPermissions.8:
+        {"permission":"upgrade","target":"0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"},{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]}
      receivedPermissions.7.target:
-        "0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"
+        "0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
      receivedPermissions.6.target:
-        "0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.5.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
      receivedPermissions.4.target:
-        "0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"
+        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
      receivedPermissions.3.target:
-        "0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"
+        "0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
      receivedPermissions.2.target:
-        "0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"
+        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      receivedPermissions.2.via.1:
-        {"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}
      receivedPermissions.2.via.0.address:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.1.target:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
      receivedPermissions.1.via.1:
+        {"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}
      receivedPermissions.1.via.0.address:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
      receivedPermissions.0.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.0.target:
-        "0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
+        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
      receivedPermissions.0.via.1:
-        {"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}
      receivedPermissions.0.via.0.address:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions.0.description:
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.3:
+        {"permission":"upgrade","target":"0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72","delay":0}]}
      issuedPermissions.2.permission:
-        "upgrade"
+        "propose"
      issuedPermissions.2.target:
-        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
+        "0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a"
      issuedPermissions.2.via.0:
-        {"address":"0xe032d15909e90f9A36901abB08944653e9E87d72","delay":0}
      issuedPermissions.1.permission:
-        "propose"
+        "configure"
      issuedPermissions.1.target:
-        "0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a"
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.1.via.0:
+        {"address":"0xe032d15909e90f9A36901abB08944653e9E87d72","delay":0,"description":"can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."}
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","target":"0x374de579AE15aD59eD0519aeAf1A23F348Df259c"}
      directlyReceivedPermissions.1.permission:
-        "upgrade"
+        "configure"
      directlyReceivedPermissions.1.description:
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
+++ description: Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed.
      values.maxTimeVariation:
-        [21600,300,259200,3600]
+        {"delayBlocks":21600,"futureBlocks":300,"delaySeconds":259200,"futureSeconds":3600}
      values.postsBlobs:
+        false
      fieldMeta.maxTimeVariation.description:
-        "Struct: delayBlocks, futureBlocks, delaySeconds, futureSeconds. onlyRollupOwner settable. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
+        "Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
    }
```

Generated with discovered.json: 0x85e26b018da19de74dbfdc844443b962fbbdb130

# Diff at Tue, 29 Oct 2024 13:21:54 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 267469765
- current block number: 267469765

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267469765 (main branch discovery), not current.

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      fieldMeta.confirmPeriodBlocks.description:
-        "Challenge period. (Number of blocks until a node is confirmed)."
+        "Challenge period. (Number of ETHEREUM blocks until a node is confirmed, even for L3s)."
    }
```

```diff
    contract OneStepProverHostIo (0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverHostIo"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract OneStepProverMemory (0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverMemory"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract OneStepProverMath (0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverMath"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract OneStepProver0 (0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProver0"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract OneStepProofEntry (0xa3180c7a17dd46DEf808477093592D8231e024a8) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProofEntry"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract ChallengeManager (0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      template:
+        "orbitstack/ChallengeManager"
      description:
+        "Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor."
    }
```

Generated with discovered.json: 0x2944d42233ebc4561c3b3b82d3fab00ae2be2e2c

# Diff at Tue, 29 Oct 2024 08:07:45 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@dd2750779d294ea31d352eac7a7f2e0e655f6440 block: 267469765
- current block number: 267469765

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267469765 (main branch discovery), not current.

```diff
    contract Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
    }
```

```diff
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x1B98e4ED82Ee1a91A65a38C690e2266364064D15","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"},{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]},{"permission":"upgrade","target":"0x374de579AE15aD59eD0519aeAf1A23F348Df259c","via":[{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]},{"permission":"upgrade","target":"0x4F405BA65291063d8A524c2bDf55d4e67405c2aF","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"},{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]},{"permission":"upgrade","target":"0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"},{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]},{"permission":"upgrade","target":"0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"},{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]},{"permission":"upgrade","target":"0xe032d15909e90f9A36901abB08944653e9E87d72","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"},{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]},{"permission":"upgrade","target":"0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"},{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]},{"permission":"upgrade","target":"0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"},{"address":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0xe032d15909e90f9A36901abB08944653e9E87d72"}]
    }
```

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.2.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.2.via.0:
+        {"address":"0xe032d15909e90f9A36901abB08944653e9E87d72","delay":0}
    }
```

```diff
    contract Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
    }
```

```diff
    contract Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
    }
```

```diff
    contract ChallengeManager (0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x1B98e4ED82Ee1a91A65a38C690e2266364064D15","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]},{"permission":"upgrade","target":"0x374de579AE15aD59eD0519aeAf1A23F348Df259c"},{"permission":"upgrade","target":"0x4F405BA65291063d8A524c2bDf55d4e67405c2aF","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]},{"permission":"upgrade","target":"0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]},{"permission":"upgrade","target":"0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]},{"permission":"upgrade","target":"0xe032d15909e90f9A36901abB08944653e9E87d72","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]},{"permission":"upgrade","target":"0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]},{"permission":"upgrade","target":"0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}]
      directlyReceivedPermissions.1:
+        {"permission":"upgrade","target":"0x374de579AE15aD59eD0519aeAf1A23F348Df259c"}
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.1.via.1:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
      issuedPermissions.1.via.0.address:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
    }
```

```diff
    contract ERC20RollupEventInbox (0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"
      issuedPermissions.0.via.1:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
    }
```

Generated with discovered.json: 0xf89287829e91ea572dde1335bc3afae5324b76f4

# Diff at Mon, 28 Oct 2024 14:06:38 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@846d03afee15838cf7b18315c02ebdb6a2071f6c block: 267469765
- current block number: 267469765

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267469765 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      values.executors:
+        ["0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF"]
    }
```

Generated with discovered.json: 0x6c2421e82c77596a559199e11d14e0f104365a4e

# Diff at Fri, 25 Oct 2024 09:57:36 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e7501f424c0cea9b5438386ee76e509448999836 block: 266079510
- current block number: 267469765

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 266079510 (main branch discovery), not current.

```diff
    contract Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      issuedPermissions.0.via.0:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
    }
```

```diff
    contract ProxyAdmin (0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"},{"permission":"upgrade","target":"0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"},{"permission":"upgrade","target":"0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"},{"permission":"upgrade","target":"0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"},{"permission":"upgrade","target":"0xe032d15909e90f9A36901abB08944653e9E87d72"},{"permission":"upgrade","target":"0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"},{"permission":"upgrade","target":"0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"},{"permission":"upgrade","target":"0x4F405BA65291063d8A524c2bDf55d4e67405c2aF"},{"permission":"upgrade","target":"0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8"},{"permission":"upgrade","target":"0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1"},{"permission":"upgrade","target":"0xe032d15909e90f9A36901abB08944653e9E87d72"},{"permission":"upgrade","target":"0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C"},{"permission":"upgrade","target":"0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F"}]
    }
```

```diff
    contract Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      issuedPermissions.0.via.0:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
    }
```

```diff
    contract Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      issuedPermissions.0.via.0:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
    }
```

```diff
    contract ChallengeManager (0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      issuedPermissions.0.via.0:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      issuedPermissions.0.via.0:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0xe032d15909e90f9A36901abB08944653e9E87d72","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","target":"0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}
      receivedPermissions.2:
+        {"permission":"upgrade","target":"0x4F405BA65291063d8A524c2bDf55d4e67405c2aF","via":[{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]}
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0x374de579AE15aD59eD0519aeAf1A23F348Df259c"}
      receivedPermissions.0.target:
-        "0x374de579AE15aD59eD0519aeAf1A23F348Df259c"
+        "0x1B98e4ED82Ee1a91A65a38C690e2266364064D15"
      receivedPermissions.0.via:
+        [{"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"}]
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      issuedPermissions.1.via.0:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
    }
```

```diff
    contract ERC20RollupEventInbox (0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507"
+        "0xe032d15909e90f9A36901abB08944653e9E87d72"
      issuedPermissions.0.via.0:
+        {"address":"0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507","delay":0}
    }
```

Generated with discovered.json: 0xc140122f6b4e53c6f7636034411904ecd847ca68

# Diff at Wed, 23 Oct 2024 14:36:36 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9cc37d16a5f0b172bb41f98d8a970963e5ca4afb block: 266079510
- current block number: 266079510

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 266079510 (main branch discovery), not current.

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      description:
-        "Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."
+        "Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators)."
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0xe032d15909e90f9A36901abB08944653e9E87d72","via":[]}
      issuedPermissions.1.permission:
-        "validate"
+        "propose"
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0xe032d15909e90f9A36901abB08944653e9E87d72"
+        "0xAcB7D670bb95144B88a5Cd1883B87bC5021FD10a"
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
+        "0x5b82aa008989d331bf6f3cf75b85a04c9ee809447c19b85fecaf3b7d749a6576"
      fieldMeta.arbOsFromWmRoot:
+        {"description":"ArbOS version derived from known wasmModuleRoots."}
      fieldMeta.setValidatorCount:
+        {"description":"Increments on each Validator change."}
      fieldMeta.challenges:
+        {"description":"Emitted on createChallenge() in RollupUserLogic."}
    }
```

```diff
-   Status: DELETED
    contract ValidatorWalletCreator (0x5a6C98F6A60BDC02cE4d8AD43b4Fc88Fe5b38856)
    +++ description: None
```

```diff
-   Status: DELETED
    contract  (0x91f0A93A188d1516193032A687533C97D634f9F4)
    +++ description: None
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      template:
+        "orbitstack/UpgradeExecutor"
      description:
+        "Central contract defining the access control for upgrading the system contract implementations."
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      description:
-        "State batches / commitments get posted here."
+        "A sequencer (registered in this contract) can submit transaction batches or commitments here."
    }
```

Generated with discovered.json: 0x3048b114ae09b50403471f3a605b6c74a439e0e7

# Diff at Mon, 21 Oct 2024 12:51:02 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 266079510
- current block number: 266079510

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 266079510 (main branch discovery), not current.

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      descriptions:
-        ["Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."]
      description:
+        "Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: State batches / commitments get posted here.
      descriptions:
-        ["State batches / commitments get posted here."]
      description:
+        "State batches / commitments get posted here."
    }
```

Generated with discovered.json: 0x9e9bcb5dfaf58c045fbb12a94c85d7030dceac20

# Diff at Mon, 21 Oct 2024 11:29:18 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@89bb82544503b2bb7544ceb7dedf56a03e0c5339 block: 266079510
- current block number: 266079510

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 266079510 (main branch discovery), not current.

```diff
    contract Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xCd26Db56B29e88b5394063aEA727DB1a03E961a7"]
      values.$pastUpgrades.0.1:
-        ["0xCd26Db56B29e88b5394063aEA727DB1a03E961a7"]
+        "0x0d8fd55271d42815ae9dcd9820e29d18690b3a49a3cbad17308afa6431334aa5"
    }
```

```diff
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      values.$pastUpgrades.0.2:
+        ["0x2733fc1C97f6562466E9B29D64bCc6dC833cC88d","0x230cf5A0FE4cC58deaf8a147A42ACF3f3C20A8C4"]
      values.$pastUpgrades.0.1:
-        ["0x2733fc1C97f6562466E9B29D64bCc6dC833cC88d","0x230cf5A0FE4cC58deaf8a147A42ACF3f3C20A8C4"]
+        "0x0d8fd55271d42815ae9dcd9820e29d18690b3a49a3cbad17308afa6431334aa5"
    }
```

```diff
    contract Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x4D92EE5cCA2A93b30549a6398C063861F18B6726"]
      values.$pastUpgrades.0.1:
-        ["0x4D92EE5cCA2A93b30549a6398C063861F18B6726"]
+        "0x0d8fd55271d42815ae9dcd9820e29d18690b3a49a3cbad17308afa6431334aa5"
    }
```

```diff
    contract Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x20B3C55fe4ecd989beB56E13b2A726110f0c3619"]
      values.$pastUpgrades.0.1:
-        ["0x20B3C55fe4ecd989beB56E13b2A726110f0c3619"]
+        "0x0d8fd55271d42815ae9dcd9820e29d18690b3a49a3cbad17308afa6431334aa5"
    }
```

```diff
    contract ChallengeManager (0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x6Feb471ce7D32ee16047F1A983ac4f592df96526"]
      values.$pastUpgrades.0.1:
-        ["0x6Feb471ce7D32ee16047F1A983ac4f592df96526"]
+        "0x0d8fd55271d42815ae9dcd9820e29d18690b3a49a3cbad17308afa6431334aa5"
    }
```

```diff
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xdbE68E9e47c4AC96Ab1300902b4B87A7E6470786"]
      values.$pastUpgrades.0.1:
-        ["0xdbE68E9e47c4AC96Ab1300902b4B87A7E6470786"]
+        "0x0d8fd55271d42815ae9dcd9820e29d18690b3a49a3cbad17308afa6431334aa5"
    }
```

```diff
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C) {
    +++ description: State batches / commitments get posted here.
      values.$pastUpgrades.0.2:
+        ["0x51120FA6D564A70E9F80874c0a55A4ee0c7396Fe"]
      values.$pastUpgrades.0.1:
-        ["0x51120FA6D564A70E9F80874c0a55A4ee0c7396Fe"]
+        "0x0d8fd55271d42815ae9dcd9820e29d18690b3a49a3cbad17308afa6431334aa5"
    }
```

```diff
    contract ERC20RollupEventInbox (0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xF088dccfD7d39b24Ce0D4c91a4fEC3F56e3DBC96"]
      values.$pastUpgrades.0.1:
-        ["0xF088dccfD7d39b24Ce0D4c91a4fEC3F56e3DBC96"]
+        "0x0d8fd55271d42815ae9dcd9820e29d18690b3a49a3cbad17308afa6431334aa5"
    }
```

Generated with discovered.json: 0xd6fa4a4ad8fc42903fa2372bb7a447c0dd4cbe1d

# Diff at Mon, 21 Oct 2024 08:58:31 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 266079510

## Description

Standard Orbit stack AnyTrust optimium with APE gas token and max supply premint (bridged via LayerZero) on L3.

## Initial discovery

```diff
+   Status: CREATED
    contract Inbox (0x1B98e4ED82Ee1a91A65a38C690e2266364064D15)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x1E5f8ff72895aEa53DD62b590dA51E92dC75b507)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ApeChainMultisig (0x2B1FbeE3c7D278bFD9E179893FF304fE49FA7DDF)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RollupProxy (0x374de579AE15aD59eD0519aeAf1A23F348Df259c)
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x4aBF0E8C011142bAb19ff3C921880B71E68150Ca)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Outbox (0x4F405BA65291063d8A524c2bDf55d4e67405c2aF)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x550B7B23Ed78BA25B3aBCBb290ADf1190aC28E19)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorWalletCreator (0x5a6C98F6A60BDC02cE4d8AD43b4Fc88Fe5b38856)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Bridge (0x6B71AFb4b7725227ab944c96FE018AB9dc0434b8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x8A4ed18B4d31bCeA908B0f96B4347a9F99e816b3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (0x91f0A93A188d1516193032A687533C97D634f9F4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0xa301f8EdD4Cdf10553b6aB39d9724c56d7ab582F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0xa3180c7a17dd46DEf808477093592D8231e024a8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ChallengeManager (0xAB2182C8c9a9d853Cf06A77967D2b3971A453ee1)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0xaB36aec5517C346D21b9C19429BAA5aa87D17fCa)
    +++ description: None
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0xe032d15909e90f9A36901abB08944653e9E87d72)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xE6a92Ae29E24C343eE66A2B3D3ECB783d65E4a3C)
    +++ description: State batches / commitments get posted here.
```

```diff
+   Status: CREATED
    contract ERC20RollupEventInbox (0xf383814AE1eD316ed7d6FeA28810C77E8a15A49F)
    +++ description: None
```

