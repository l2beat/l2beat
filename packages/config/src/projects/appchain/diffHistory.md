Generated with discovered.json: 0x128a0ff492b67cbda82e6ddaf46cd5bd1f8da9b0

# Diff at Mon, 14 Dec 2026 17:52:41 GMT:

- id: 7ac13468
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
    contract Inbox (eth:0x010aDE5d8F9DC340531140802438798C189c36E0) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0x74110Fb401469FEA31A10680e28c9C4c17aFdd36"]
    }
```

```diff
    contract Outbox (eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xf2078f19A9322E2e0Dfd02839C7D74215F2E7512"]
    }
```

```diff
    contract Bridge (eth:0x19df42E085e2c3fC4497172E412057F54D9f013E) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x480214c3B0707a1e083A3Ae97209FCb671471109"]
    }
```

```diff
    contract NitroEnclaveVerifier (eth:0x1b467761E7a125381c4f654e11B397023Fc53DD8) [espresso/Sequencing/NitroEnclaveVerifier] {
    +++ description: ZK-backed verifier for AWS Nitro enclave attestations. Verifies ZK proofs (RiscZero, Succinct SP1 or Pico) that attest AWS Nitro cert chain validation was executed correctly off-chain.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RollupEventInbox (eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1c48b5526071EB2c89ccA3F8afC061b12944eED5"]
    }
```

```diff
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.$bytecodeAddresses:
+        ["eth:0x0Aa9c8aB0A08a86A88A88be9c9E888ABe9082A69","eth:0x10D210525397D25117D393d517d0d2105391D151","eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0x24A72B20a624A22Fa2A9A1A927abAFa7ABA722A9","eth:0x24A72b20A624A22fa2A9a1A927ABAFa0a226A4A7","eth:0xD6DC5196b9E1c3fcA62CCDA876ebFFb3eDA384Ea","eth:0xa8Ae2ed62A978e2108a1C7CBfdb43a5CBfdd2aD0"]
    }
```

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ProxyAdmin (eth:0x47783CC0820d50324d03C8Dee07F8654ab24e573) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OneStepProofEntry (eth:0x5F8FE936F629AF71e7af6C7844692f98019d6163) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Safe (eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract UpgradeExecutor (eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SequencerInbox (eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473) [orbitstack/SequencerInbox_Espresso_CAS] {
    +++ description: Batch posters registered in this contract submit transaction batches or commitments here. While `espressoTEEVerifier` is set, each non-empty batch from a batch poster must be signed by a signer valid in that verifier, either as a CAS certificate in front of the batch data or as a signature passed with the batch.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x115615149057D1d054D7D393d517D55253950D8d","eth:0x346aA678208F56e4C126462a0B722653b1Ae44a4","eth:0x94F4a19a13C7B92b5bB71033245305946eF78452","eth:0x988d097EcB1d416ff9b0f2E4D8cEC4661F9E1871"]
    }
```

```diff
    contract EspressoTEEVerifier (eth:0x809375C1e76653De11AdDE7E7bB59885af89b896) [espresso/Sequencing/EspressoTEEVerifier_onlyNitro_v2] {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports AWS Nitro TEEs through modular contracts.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SafeL2 (eth:0x8b2025e6a41CEA90F3D2aE47CBE9cAFE18eb1243) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ValidatorUtils (eth:0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1) [orbitstack/ValidatorUtils] {
    +++ description: This contract implements view only utilities for validators.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ChallengeManager (eth:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xE97d5ae76694836D2e016D80469B45D7aFb2ebaB"]
    }
```

```diff
    contract EspressoNitroTEEVerifier (eth:0xD2FE79f866eB26c9af134158132aD5c7Fa119699) [espresso/Sequencing/EspressoNitroTEEVerifier_WithServices] {
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OneStepProverHostIo (eth:0xd79fd59b73c814D9607aB93C4A1aDCea06F91692) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        ["eth:0x096B48EBeA0a49e9E8Cbeaea49E9c8ebe9082a69","eth:0x4241445f534551494e424F585f4d455353414745","eth:0x57524F4e475f434f5448524541445f454D505459"]
    }
```

```diff
    contract SP1Verifier (eth:0xD9d5C8456a168Dd25561064F47bF116111131B1D) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OneStepProverMemory (eth:0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract OneStepProverMath (eth:0xFe53F58bAd7B83B01C47CC86471507911263ac91) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract OneStepProver0 (eth:0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

Generated with discovered.json: 0xdd06564060891f1875c83779e4be179ac8e82a54

# Diff at Mon, 07 Dec 2026 10:10:11 GMT:

- id: 3ddc78ad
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
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Safe (eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract EspressoTEEVerifier (eth:0x809375C1e76653De11AdDE7E7bB59885af89b896) [espresso/Sequencing/EspressoTEEVerifier_onlyNitro_v2] {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports AWS Nitro TEEs through modular contracts.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SafeL2 (eth:0x8b2025e6a41CEA90F3D2aE47CBE9cAFE18eb1243) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract OneStepProverHostIo (eth:0xd79fd59b73c814D9607aB93C4A1aDCea06F91692) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$precompiles:
+        ["kzgPointEvaluation","modexp"]
    }
```

```diff
    contract SP1Verifier (eth:0xD9d5C8456a168Dd25561064F47bF116111131B1D) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

Generated with discovered.json: 0xccda1d9284156201af8cca176a92dd2c8f1fbea8

# Diff at Tue, 01 Dec 2026 21:51:21 GMT:

- id: 4b30a630
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6c708b9586d5375deff170e55b5f84951cadd4d block: 1795013056
- current timestamp: 1796161680

## Description

EspressoNitroTEEVerifier: 1 signer added for the existing enclave hash.

## Watched changes

```diff
    contract EspressoNitroTEEVerifier (eth:0xD2FE79f866eB26c9af134158132aD5c7Fa119699) [espresso/Sequencing/EspressoNitroTEEVerifier_WithServices] {
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
      values.registeredSigners.1:
+        "eth:0x11d5D0f31A56381b7C6E0F25d6f798f3A8030756"
    }
```

Generated with discovered.json: 0xd790ac3f62331a819e1be74b20e2d9a7f924c97a

# Diff at Wed, 18 Nov 2026 14:45:22 GMT:

- id: 737077f6
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@985ce2018d26fb4e764f5dc61e5e3d905efa7234 block: 1794868381
- current timestamp: 1795013056

## Description

SequencerInbox upgraded: batches are now signed by Espresso's Chain Adjacent Service (CAS), a separate service running in a TEE that checks each batch against the blocks finalized on Espresso. Before, the batch poster itself had to run in a TEE and sign every batch. The signature goes in front of the batch data, posted through the standard Arbitrum batch functions, which reverted before. Empty batches now need no signature. Batch poster rotated. The first batch since the upgrade carries an AnyTrust DAC certificate (`sequencerVersion` 0x00 -> 0x88).

New EspressoTEEVerifier and EspressoNitroTEEVerifier, with one registered enclave hash, the CAS image's. The verifier and its ProxyAdmin are owned by a 2/2 SafeL2 of Caldera Multisig 3 and the Safe that owned the previous verifier. The NitroEnclaveVerifier is unchanged.

All 23 contracts are templatized.

Implementation diffs:

- SequencerInbox: https://disco.l2beat.com/diff/eth:0x2C381da225148f7d6390f0EE4A162F958ec40e7A/eth:0x346aA678208F56e4C126462a0B722653b1Ae44a4
- EspressoTEEVerifier: https://disco.l2beat.com/diff/eth:0x51835Bbc68679Dd236cC7ed333d1F52a181975e0/eth:0x946fb276dFD92b50458170473711fd9C8cbf0FB2
- EspressoNitroTEEVerifier: https://disco.l2beat.com/diff/eth:0x4e98A1a038831B7D756ea9214508C4b34f4e4D3a/eth:0xD2FE79f866eB26c9af134158132aD5c7Fa119699

## Watched changes

```diff
-   Status: DELETED
    contract EspressoNitroTEEVerifier (eth:0x4e98A1a038831B7D756ea9214508C4b34f4e4D3a) [espresso/Sequencing/EspressoNitroTEEVerifier_WithServices]
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

```diff
-   Status: DELETED
    contract ProxyAdmin (eth:0x546F30e936B1D01f8df1c356fa68833B9AFba99f) [global/ProxyAdmin]
    +++ description: None
```

```diff
-   Status: DELETED
    contract EspressoTEEVerifier (eth:0x5BE313094a4d35b1dB233D640176B4DD11F79b67) [espresso/Sequencing/EspressoTEEVerifier_onlyNitro]
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports AWS Nitro TEEs through modular contracts.
```

```diff
    contract Safe (eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x5BE313094a4d35b1dB233D640176B4DD11F79b67","description":"add, remove or disable supported enclave hashes.","role":".owner"},{"permission":"interact","from":"eth:0x5BE313094a4d35b1dB233D640176B4DD11F79b67","description":"change the TEE verifier contract.","role":".owner"}]
    }
```

```diff
    contract SequencerInbox (eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473) [orbitstack/SequencerInbox_Espresso_CAS] {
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
-        "eth:0x2C381da225148f7d6390f0EE4A162F958ec40e7A"
+        "eth:0x346aA678208F56e4C126462a0B722653b1Ae44a4"
      values.$pastUpgrades.4:
+        ["2026-11-17T13:34:47.000Z","0xa62438aea4f65f183df95b97bdaf4fc6315122b69be8117ec2dff95dfebee455",["eth:0x346aA678208F56e4C126462a0B722653b1Ae44a4"]]
      values.$upgradeCount:
-        4
+        5
+++ severity: LOW
      values.batchPosters.0:
-        "eth:0xC5dD640885cE582464e2fCa7b169581417822e6C"
+        "eth:0xBa7F4cd9f6ad55d1e2452cdEb356CF778E242DD1"
      values.espressoTEEVerifier:
-        "eth:0x5BE313094a4d35b1dB233D640176B4DD11F79b67"
+        "eth:0x809375C1e76653De11AdDE7E7bB59885af89b896"
      values.sequencerVersion:
-        "0x00"
+        "0x88"
      values.setIsBatchPosterCount:
-        5
+        7
      values.ESPRESSO_CERT_LEN:
+        137
      implementationNames.eth:0x2C381da225148f7d6390f0EE4A162F958ec40e7A:
-        "SequencerInbox"
      implementationNames.eth:0x346aA678208F56e4C126462a0B722653b1Ae44a4:
+        "SequencerInbox"
    }
```

```diff
    EOA (eth:0xC5dD640885cE582464e2fCa7b169581417822e6C) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473","description":"Can submit transaction batches or commitments to the SequencerInbox contract on the host chain.","role":".batchPosters"}
    }
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x47783CC0820d50324d03C8Dee07F8654ab24e573) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract EspressoTEEVerifier (eth:0x809375C1e76653De11AdDE7E7bB59885af89b896) [espresso/Sequencing/EspressoTEEVerifier_onlyNitro_v2]
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports AWS Nitro TEEs through modular contracts.
```

```diff
+   Status: CREATED
    contract SafeL2 (eth:0x8b2025e6a41CEA90F3D2aE47CBE9cAFE18eb1243) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract EspressoNitroTEEVerifier (eth:0xD2FE79f866eB26c9af134158132aD5c7Fa119699) [espresso/Sequencing/EspressoNitroTEEVerifier_WithServices]
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

## Source code changes

```diff
.../EspressoTEEVerifier.sol => /dev/null           | 7047 --------------------
 ...0x47783CC0820d50324d03C8Dee07F8654ab24e573.sol} |    0
 .../src/projects/appchain/.flat/SafeL2/SafeL2.sol  | 1286 ++++
 .../projects/appchain/.flat/SafeL2/SafeProxy.p.sol |   42 +
 .../SequencerInbox/SequencerInbox.sol              |  397 +-
 5 files changed, 1590 insertions(+), 7182 deletions(-)
```

Generated with discovered.json: 0xdd68704d3cdb20f53550527cc8f231cf6d8770d1

# Diff at Mon, 16 Nov 2026 22:34:21 GMT:

- id: 9adcbbce
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@33953ebfd29755f915c8500adce5cced0fbc9449 block: 1793982721
- current timestamp: 1794868381

## Description

SequencerInbox `sequencerVersion` 0x88 → 0x00: batches are posted in full since batch 4102 on 2026-11-07 (block 26360756).

## Watched changes

```diff
    contract SequencerInbox (eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.sequencerVersion:
-        "0x88"
+        "0x00"
    }
```

Generated with discovered.json: 0xeb16b1b3e247bf82ca9884c9174b5a2ba5b60f5d

# Diff at Fri, 06 Nov 2026 16:33:08 GMT:

- id: 24c5b7a0
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@42d599abc7be8cc38122c72abc4da1c1dda6fbeb block: 1793113693
- current timestamp: 1793982721

## Description

Caldera Multisig 3: two signers removed, threshold now 3/5.

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) [GnosisSafe] {
    +++ description: None
      values.$members.4:
-        "eth:0x9e14B1baFCEB80B67934aBE4fB00a7291aCfBcD0"
      values.$members.5:
-        "eth:0xe62a4A1e6D237d6fc40d88F819D5cE580a996A6b"
      values.multisigThreshold:
-        "3 of 7 (43%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0xc520f766c324650d7d5ee6b4321118de877df863

# Diff at Tue, 27 Oct 2026 15:09:17 GMT:

- id: 39e05a3c
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b3346aafa392488900d7a556a206cfabc7acf611 block: 1791533604
- current timestamp: 1793113693

## Description

RollupProxy: ArbOS v40 → v61 wasm module root.
Caldera Multisig 3: 1 member added, threshold 3/6 → 3/7.
EspressoNitroTEEVerifier: 1 enclave hash and 1 signer added.

## Watched changes

```diff
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "ArbOS v40 wasmModuleRoot"
+        "ArbOS v61 wasmModuleRoot"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
+++ severity: HIGH
      values.wasmModuleRoot:
-        "0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a"
+        "0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97"
    }
```

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x9ed35515aAF24a6d236ff2C95c67e29a335bE291"
      values.multisigThreshold:
-        "3 of 6 (50%)"
+        "3 of 7 (43%)"
    }
```

```diff
    contract EspressoNitroTEEVerifier (eth:0x4e98A1a038831B7D756ea9214508C4b34f4e4D3a) [espresso/Sequencing/EspressoNitroTEEVerifier_WithServices] {
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
      values.registeredSigners.1:
+        "eth:0x18a3DB98cc57DF0ba57393dC9226c067daccD39F"
+++ severity: HIGH
      values.validEnclaveHashes.1:
+        "0xe01fc6daa6f80128ffd381ffef639c7b1531b21406e3f3bfbbd09f3920f63f98"
    }
```

Generated with discovered.json: 0x4fbdb9de147977565070df6070e92e0e019cfb2d

# Diff at Fri, 16 Oct 2026 09:37:44 GMT:

- id: 55ba2e9b
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1791533604
- current timestamp: 1791533604

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791533604 (main branch discovery), not current.

```diff
    contract Inbox (eth:0x010aDE5d8F9DC340531140802438798C189c36E0) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Outbox (eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Bridge (eth:0x19df42E085e2c3fC4497172E412057F54D9f013E) [orbitstack/Bridge] {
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
    contract RollupEventInbox (eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ProxyAdmin (eth:0x546F30e936B1D01f8df1c356fa68833B9AFba99f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract UpgradeExecutor (eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3) [orbitstack/UpgradeExecutor] {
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
    contract ProxyAdmin (eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x5f813892d5bf513bc7bd43ff9dcd193041f6c4ac

# Diff at Fri, 09 Oct 2026 08:14:55 GMT:

- id: 8a4c830b
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bc9f5581c70968e9dc5db1fc5cc83d8a0b243555 block: 1787668931
- current timestamp: 1791533604

## Description

EspressoTEEVerifier owner Safe: member rotated.

## Watched changes

```diff
    contract Safe (eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      values.$members.2:
-        "eth:0x00B96a8454dc757240e475B5e6e7DcAAf401930f"
+        "eth:0xd16384742f34511ade0555bC6312A284Ab1339bA"
    }
```

Generated with discovered.json: 0x97844ac70bd9f35bb095e40ba12f26b9cedeab9c

# Diff at Wed, 23 Sep 2026 05:45:17 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1787668931
- current timestamp: 1787668931

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668931 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x546F30e936B1D01f8df1c356fa68833B9AFba99f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0xD9d5C8456a168Dd25561064F47bF116111131B1D) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xf8bdc9ba049bc8274ccd1a910dee90dd732fac87

# Diff at Mon, 21 Sep 2026 11:23:57 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1787668931
- current timestamp: 1787668931

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668931 (main branch discovery), not current.

```diff
    contract Inbox (eth:0x010aDE5d8F9DC340531140802438798C189c36E0) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"allowListEnabled":{"severity":"HIGH"},"sequencerInbox":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract Outbox (eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta:
+        {"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract Bridge (eth:0x19df42E085e2c3fC4497172E412057F54D9f013E) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract RollupEventInbox (eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta:
+        {"rollup":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x546F30e936B1D01f8df1c356fa68833B9AFba99f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract OneStepProofEntry (eth:0x5F8FE936F629AF71e7af6C7844692f98019d6163) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      fieldMeta:
+        {"proverMem":{"severity":"HIGH"},"proverMath":{"severity":"HIGH"},"proverHostIo":{"severity":"HIGH"},"prover0":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeExecutor (eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SP1Verifier (eth:0xD9d5C8456a168Dd25561064F47bF116111131B1D) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x7232fed02dc0ff4287daa511ce9c78d3e3c5792c

# Diff at Fri, 18 Sep 2026 10:24:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1787668931
- current timestamp: 1787668931

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668931 (main branch discovery), not current.

```diff
    contract Inbox (eth:0x010aDE5d8F9DC340531140802438798C189c36E0) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      critical:
+        true
    }
```

```diff
    contract Outbox (eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      critical:
+        true
    }
```

```diff
    contract Bridge (eth:0x19df42E085e2c3fC4497172E412057F54D9f013E) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      critical:
+        true
    }
```

```diff
    contract RollupEventInbox (eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      critical:
+        true
    }
```

```diff
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) [orbitstack/RollupProxy_fastConfirm] {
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
    contract ProxyAdmin (eth:0x546F30e936B1D01f8df1c356fa68833B9AFba99f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProofEntry (eth:0x5F8FE936F629AF71e7af6C7844692f98019d6163) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract UpgradeExecutor (eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
    }
```

```diff
    contract SequencerInbox (eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473) [orbitstack/SequencerInbox_Espresso] {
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
    contract ChallengeManager (eth:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      critical:
+        true
    }
```

```diff
    contract OneStepProverHostIo (eth:0xd79fd59b73c814D9607aB93C4A1aDCea06F91692) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProverMemory (eth:0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMath (eth:0xFe53F58bAd7B83B01C47CC86471507911263ac91) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract OneStepProver0 (eth:0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

Generated with discovered.json: 0x20faf4a18165fed87bb2a714a9ec70e508ae98a0

# Diff at Tue, 25 Aug 2026 14:43:16 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bba6c9e66ca2dd99590b6f233fe8f6509dc767a0 block: 1782746581
- current timestamp: 1787668931

## Description

Config-related: the shared wasmModuleRoot type map gained the ArbOS v61 label. No onchain changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746581 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97:
+        "ArbOS v61 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x1c03f0bf8229ab11080a5aa6372b81b40f570b4e

# Diff at Mon, 29 Jun 2026 15:24:34 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6a4cf0104ece715f88d9597c7e158a2841e88fd block: 1780654139
- current timestamp: 1782746581

## Description

Caldera Multisig 3 (shared with capx, form, oevnetwork, sxt): member rotated.

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) [GnosisSafe] {
    +++ description: None
      values.$members.2:
-        "eth:0xEC114946E7213d113c9B9481028271B5E9e09371"
+        "eth:0xFcB26a1DbFafF84b91f1b7D9026DA63007b88D3c"
    }
```

Generated with discovered.json: 0x70598007ac9aab81f908fedc1052b815a10004cc

# Diff at Fri, 12 Jun 2026 10:18:40 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1780654139
- current timestamp: 1780654139

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780654139 (main branch discovery), not current.

```diff
    EOA  (eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B) {
    +++ description: None
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xc1f28bb545e9326e60e3103d76cbb7eb263fc8d6

# Diff at Tue, 09 Jun 2026 12:43:31 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780654139
- current timestamp: 1780654139

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780654139 (main branch discovery), not current.

```diff
    EOA  (eth:0xC5dD640885cE582464e2fCa7b169581417822e6C) {
    +++ description: None
      receivedPermissions.1.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xef6Ef32bcC96B9D94f50A51A42dB4825D6337780) {
    +++ description: None
      receivedPermissions.0.permission:
-        "validate"
+        "interact"
    }
```

Generated with discovered.json: 0x094080cb6b6973e34da8222d04ef150e4b839eb3

# Diff at Fri, 05 Jun 2026 10:10:05 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@3501d14787f111a20580bca1fdb97e32abfb1f2c block: 1779719407
- current timestamp: 1780654139

## Description

Changes in `EspressoTEEVerifier` (high-level gateway): https://disco.l2beat.com/diff/eth:0xcC758349CBd99bAA7fAD0558634dAaB176c777D0/eth:0x51835Bbc68679Dd236cC7ed333d1F52a181975e0. Summary:

- Removed Intel SGX TEE support (only Nitro TEE attestations now)
- Migrated to upgradeable TEE verifier
- Added some admin / owner functions: `setNitroEnclaveVerifier`, `deleteEnclaveHashes`, `setEnclaveHash`, `setEspressoNitroTEEVerifier`

Changes in `EspressoNitroTEEVerifier`: https://disco.l2beat.com/diff/eth:0x9E490ce0203d191Cae0ABF5614D561cC6fdc771f/eth:0x4e98A1a038831B7D756ea9214508C4b34f4e4D3a. Summary:

- Removed explicit owner address, now this role is taken by `EspressoTEEVerifier` contract.
- Refactored, e.g. added `TEEHelper`.

## Watched changes

```diff
-   Status: DELETED
    contract NitroEnclaveVerifier (eth:0x0d1AD56885440A92799dC766D65B5C8377c60A35) [espresso/Sequencing/NitroEnclaveVerifier]
    +++ description: ZK-backed verifier for AWS Nitro enclave attestations. Verifies ZK proofs (RiscZero, Succinct SP1 or Pico) that attest AWS Nitro cert chain validation was executed correctly off-chain.
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x294a1Ee119C4B2510530572481A6a50892A9ae9f) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
    contract Safe (eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x98206aBE6bdB21765458f27F199fd813343a3C3b","description":"set the enclaveHash (hash of enclave's code and initial data) and delete all registered signers.","role":".owner"}
      receivedPermissions.1.description:
-        "set the enclaveHash (hash of enclave's code and initial data) and delete all registered signers."
+        "add, remove or disable supported enclave hashes."
      receivedPermissions.1.from:
-        "eth:0x9E490ce0203d191Cae0ABF5614D561cC6fdc771f"
+        "eth:0x5BE313094a4d35b1dB233D640176B4DD11F79b67"
      receivedPermissions.2.description:
-        "change the modular TEE verifier contracts."
+        "change the TEE verifier contract."
      receivedPermissions.2.from:
-        "eth:0xcC758349CBd99bAA7fAD0558634dAaB176c777D0"
+        "eth:0x5BE313094a4d35b1dB233D640176B4DD11F79b67"
    }
```

```diff
    contract SequencerInbox (eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.espressoTEEVerifier:
-        "eth:0xcC758349CBd99bAA7fAD0558634dAaB176c777D0"
+        "eth:0x5BE313094a4d35b1dB233D640176B4DD11F79b67"
    }
```

```diff
-   Status: DELETED
    contract QuoteVerifier (eth:0x816ADa3B63F3c643fb04152eA32B58Db89aadd89) [espresso/Sequencing/QuoteVerifier]
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (eth:0xe20C4d54afBbea5123728d5b7dAcD9CB3c65C39a), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
```

```diff
-   Status: DELETED
    contract EspressoSGXTEEVerifier (eth:0x98206aBE6bdB21765458f27F199fd813343a3C3b) [espresso/Sequencing/EspressoSGXTEEVerifier]
    +++ description: Verifies attestations of an Intel SGX TEE.
```

```diff
-   Status: DELETED
    contract EspressoNitroTEEVerifier (eth:0x9E490ce0203d191Cae0ABF5614D561cC6fdc771f) [espresso/Sequencing/EspressoNitroTEEVerifier]
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

```diff
-   Status: DELETED
    contract EspressoTEEVerifier (eth:0xcC758349CBd99bAA7fAD0558634dAaB176c777D0) [espresso/Sequencing/EspressoTEEVerifier_gateway]
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
```

```diff
    EOA  (eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B) {
    +++ description: None
      receivedPermissions.0.via:
+        [{"address":"eth:0x546F30e936B1D01f8df1c356fa68833B9AFba99f"}]
      receivedPermissions.0.role:
-        ".owner"
+        "admin"
      receivedPermissions.0.description:
-        "set the root certificate, add/remove ZK verifier routes, update verifier and aggregator program IDs, and change the ZK coprocessor configuration."
      receivedPermissions.0.from:
-        "eth:0x0d1AD56885440A92799dC766D65B5C8377c60A35"
+        "eth:0x5BE313094a4d35b1dB233D640176B4DD11F79b67"
      receivedPermissions.0.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x546F30e936B1D01f8df1c356fa68833B9AFba99f","role":".owner"}]
    }
```

```diff
+   Status: CREATED
    contract NitroEnclaveVerifier (eth:0x1b467761E7a125381c4f654e11B397023Fc53DD8) [espresso/Sequencing/NitroEnclaveVerifier]
    +++ description: ZK-backed verifier for AWS Nitro enclave attestations. Verifies ZK proofs (RiscZero, Succinct SP1 or Pico) that attest AWS Nitro cert chain validation was executed correctly off-chain.
```

```diff
+   Status: CREATED
    contract EspressoNitroTEEVerifier (eth:0x4e98A1a038831B7D756ea9214508C4b34f4e4D3a) [espresso/Sequencing/EspressoNitroTEEVerifier_WithServices]
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x546F30e936B1D01f8df1c356fa68833B9AFba99f) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract EspressoTEEVerifier (eth:0x5BE313094a4d35b1dB233D640176B4DD11F79b67) [espresso/Sequencing/EspressoTEEVerifier_onlyNitro]
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports AWS Nitro TEEs through modular contracts.
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0xD9d5C8456a168Dd25561064F47bF116111131B1D) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
```

## Source code changes

```diff
.../EspressoNitroTEEVerifier.sol                   |  809 ++-
 .../EspressoSGXTEEVerifier.sol => /dev/null        | 4167 ------------
 .../EspressoTEEVerifier/EspressoTEEVerifier.sol    | 7047 ++++++++++++++++++++
 .../TransparentUpgradeableProxy.p.sol              | 1038 +++
 .../EspressoTEEVerifier.sol => /dev/null           | 1030 ---
 ...:0x546F30e936B1D01f8df1c356fa68833B9AFba99f.sol |  189 +
 ...0xF025D25aE360D0D33a275dF74863CCc6600E6f8E.sol} |    0
 .../QuoteVerifier.sol => /dev/null                 | 4107 ------------
 .../{.flat@1779719407 => .flat}/SP1Verifier.sol    |  112 +-
 9 files changed, 8914 insertions(+), 9585 deletions(-)
```

Generated with discovered.json: 0x992d4f84d241faf2134ce9039c2f15dd480db7e8

# Diff at Mon, 25 May 2026 14:31:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@6898129972dbc5b1b4f1389afaf9cb3fb7fd3380 block: 1778232916
- current timestamp: 1779719407

## Description

Caldera Multisig 3 (shared chain-admin Safe upgrading appchain/capx/form/oevnetwork/sxt) rotated out one member and lowered threshold from 4/7 to 3/6.

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "eth:0xbCDb12b7a5bDe037e342a6BE7fd5582b9D93C232"
      values.$threshold:
-        4
+        3
      values.multisigThreshold:
-        "4 of 7 (57%)"
+        "3 of 6 (50%)"
    }
```

Generated with discovered.json: 0x60e99331dff89be8e82323c78103f142ef764be0

# Diff at Fri, 22 May 2026 15:38:11 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1b7024bc804124af9b25421eca5fac952454cb09 block: 1778232916
- current timestamp: 1778232916

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778232916 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xc2c02df561d4afaf9a1d6785f70098ec3874765c638e3cb6dbe8d3c83333e14c:
+        "ArbOS v51.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xadb6c8a1061da2462a868d5816e4568c6eca51d7

# Diff at Fri, 15 May 2026 12:35:39 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1778232916
- current timestamp: 1778232916

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778232916 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.1:
-        "0x689a6510e734cb5e6032f5fca6ce6cb72b6e3af01d74b228d9d2cfd926a25b66"
+        "0x6639f412df425cd0592b0ca4cf5e4ad9d39436f0e7255e83726bb7ac6a9e37b4"
    }
```

```diff
    contract OneStepProofEntry (eth:0x5F8FE936F629AF71e7af6C7844692f98019d6163) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xb926f057e4fad7ff5b169aeec58691133fd46de25932d8356d3dc28e4e793d3a"
+        "0x294155e99018f1d390be420f29ef940f9843f3ce54ed4e515d998653e2ce4293"
    }
```

```diff
    contract ChallengeManager (eth:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x8a2753d8b3f1ce86250bd4a4e7e502d04dd36a5a670b519b7510af6b33618693"
+        "0x1eba00857f5477dbcd075b48ce8af9c74d5cb4f93a5e714dd27b3df498737e54"
    }
```

```diff
    contract OneStepProverHostIo (eth:0xd79fd59b73c814D9607aB93C4A1aDCea06F91692) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xd64745a0edbb2ada69b81d849f2737d7c082d18ca14a715c23c4165e4eecc637"
+        "0x081875b93df655e91ec23245390ad21db0990c12125dad497f1cbf118501ccc2"
    }
```

```diff
    contract OneStepProverMemory (eth:0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xa163417851e926098130f55736a5b43084164e0070f9647198131e57b45a947d"
+        "0x9e22e05e7953684e6f00507684bb902908d6d4383b2e82ecdce789027bebc33a"
    }
```

```diff
    contract OneStepProver0 (eth:0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xdec29538ea8b9a7f83edc119a9fbd3761ab24c5e0b512ecfdecc46dcdefccdc1"
+        "0x063a1b3c4451e69f827acd833c42e986c2c617bfaabb13884fb438185b192407"
    }
```

Generated with discovered.json: 0xf031b5d8dcf40925bf2791d377a2c99b64e07519

# Diff at Fri, 08 May 2026 09:36:21 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@870293220bb235daca193a6127d1bc5cc991c38c block: 1776422736
- current timestamp: 1778232916

## Description

Shared Safe (`eth:0x6Dc61D9E...`) — signer `0x5582a8A4` removed. Threshold unchanged at 2; total signers 4 → 3 (50% → 67%). Same shared multisig is referenced on `apechain`, `molten`, `rari` (arb1 deployments).

## Watched changes

```diff
    contract Safe (eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      values.$members.1:
-        "eth:0x5582a8A4f2B04341697cEA4Cf4289a01814C26e6"
      values.multisigThreshold:
-        "2 of 4 (50%)"
+        "2 of 3 (67%)"
    }
```

Generated with discovered.json: 0x4bfc8c730d71d84451644fdd17826a7abed9fa63

# Diff at Fri, 08 May 2026 07:51:03 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1776422736
- current timestamp: 1776422736

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1776422736 (main branch discovery), not current.

```diff
    contract Inbox (eth:0x010aDE5d8F9DC340531140802438798C189c36E0) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x84cd273689e720a0b7c657b57d9fb127684f3abb87fc4b337a2f0decd9464120"
+        "0x079413b2ba56c63471a9435a6cbf3759e7d14eb942e6ce789b0b893ec3e6f947"
    }
```

```diff
    contract NitroEnclaveVerifier (eth:0x0d1AD56885440A92799dC766D65B5C8377c60A35) [espresso/Sequencing/NitroEnclaveVerifier] {
    +++ description: ZK-backed verifier for AWS Nitro enclave attestations. Verifies ZK proofs (RiscZero, Succinct SP1 or Pico) that attest AWS Nitro cert chain validation was executed correctly off-chain.
      sourceHashes.0:
-        "0x17b0e343334d9d6d39fead84d7cfc2adec7c0a43842d1ad09bd2674f4cd1c813"
+        "0xf656ce2d63c52a1771ea6f9603f0b5af9463f80b497d23d4a26cd8ed015fb107"
    }
```

```diff
    contract Bridge (eth:0x19df42E085e2c3fC4497172E412057F54D9f013E) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0x51c0020e16ab14fa334bbb0c637103c261dee3865d1816e88356aaaa5b629bb9"
+        "0x27dcae4ee9636f0fad2d26decd5b663003bb957d045d1f1bd1b6559e2819aa93"
    }
```

```diff
    contract RollupEventInbox (eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sourceHashes.1:
-        "0x6ce471861570d55dc6e9a09337d990c13efb0c7abb47f36a5de48a9a7086f6e8"
+        "0x6aedbb6059216584b86626e8ce4bc3f123bb7cdf3890b83063e1d3ef2b16be19"
    }
```

```diff
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) [orbitstack/RollupProxy_fastConfirm] {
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
    contract SP1Verifier (eth:0x294a1Ee119C4B2510530572481A6a50892A9ae9f) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      sourceHashes.0:
-        "0x3a6132d983fd1e502fe3b75fbf74f0debc0d183b404d144b5220d8d5b3645582"
+        "0x3430123e1fec5a2451a38fcf0a62fdd0cc482b69740ab632ef580e1a44122702"
    }
```

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract OneStepProofEntry (eth:0x5F8FE936F629AF71e7af6C7844692f98019d6163) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x96f85480073b58d0e985cd6c68956f4a52f5ed8b2ce751b18868e2e830be3678"
+        "0xb926f057e4fad7ff5b169aeec58691133fd46de25932d8356d3dc28e4e793d3a"
    }
```

```diff
    contract Safe (eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract UpgradeExecutor (eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sourceHashes.1:
-        "0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"
+        "0x11607080f3c3b6b77778e75183e140bfe8604333e71de324adebee0f02b9dbcc"
    }
```

```diff
    contract SequencerInbox (eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473) [orbitstack/SequencerInbox_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x724a7b4f0fa3a5ce6b00cc932e70b6b83a05d1a846a341cbf8477dc95f6c916c"
+        "0x02b5ed4b727632bc3bef07ea342e78a72508a1be7313d874dfd5ee7511a4e571"
    }
```

```diff
    contract QuoteVerifier (eth:0x816ADa3B63F3c643fb04152eA32B58Db89aadd89) [espresso/Sequencing/QuoteVerifier] {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (eth:0xe20C4d54afBbea5123728d5b7dAcD9CB3c65C39a), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      sourceHashes.0:
-        "0x17cf7a67e150ce8a604a58eacd58d5a05651d1783698d5782148bdaf167b3236"
+        "0x3a2d0c56ad02170b854c91e68bf5664f91e6ffeaf6e4c03da8815afea464c874"
    }
```

```diff
    contract EspressoSGXTEEVerifier (eth:0x98206aBE6bdB21765458f27F199fd813343a3C3b) [espresso/Sequencing/EspressoSGXTEEVerifier] {
    +++ description: Verifies attestations of an Intel SGX TEE.
      sourceHashes.0:
-        "0xb506b0038120d7c5021a0964fa2fa3ac35c16fe8c6d8942f99102c158074d57a"
+        "0xbbe9c2cadf076bfa995abfadb25ecea15fdba6af89aefc39fca6442113844b93"
    }
```

```diff
    contract EspressoNitroTEEVerifier (eth:0x9E490ce0203d191Cae0ABF5614D561cC6fdc771f) [espresso/Sequencing/EspressoNitroTEEVerifier] {
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
      sourceHashes.0:
-        "0x2962b9a9d9e69990175a96ba7720ca7314ad014f804211ba3f1f588c406a349e"
+        "0x2605440fbb12f634b4f76ca3df637bfb0ac30ae84b0c455e6dee76bd20010c2f"
    }
```

```diff
    contract ValidatorUtils (eth:0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1) [orbitstack/ValidatorUtils] {
    +++ description: This contract implements view only utilities for validators.
      sourceHashes.0:
-        "0xd9b36ec321be937cc727b5bdb0afa0e1a0a28448ef1a202d4f181a01ce57bdc8"
+        "0xebcd95194086ae9c3b9095578172a3192d9d209e5b159956f1d266910d248334"
    }
```

```diff
    contract ChallengeManager (eth:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x1a095768302d7d1c3d02375eaa3341833b4f1aaac707e1c608bce478c87cbf27"
+        "0x8a2753d8b3f1ce86250bd4a4e7e502d04dd36a5a670b519b7510af6b33618693"
    }
```

```diff
    contract EspressoTEEVerifier (eth:0xcC758349CBd99bAA7fAD0558634dAaB176c777D0) [espresso/Sequencing/EspressoTEEVerifier_gateway] {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
      sourceHashes.0:
-        "0x6ccdd5bbf0ec94df446cc0d8fb3fc929c373c8d1dcbaced844d6e39997b294cb"
+        "0x01a9491f3fb770154d17c7bba9803dedc2c226526e22ef5f13a068811dac8b75"
    }
```

```diff
    contract OneStepProverHostIo (eth:0xd79fd59b73c814D9607aB93C4A1aDCea06F91692) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x2e969e0e83aea53307795f6826413e39bb416a64bc6da18f3a339ffeef444d32"
+        "0xd64745a0edbb2ada69b81d849f2737d7c082d18ca14a715c23c4165e4eecc637"
    }
```

```diff
    contract OneStepProverMemory (eth:0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3955092d1dbd80f0910d7782a25da1e3da45533c7890928a1c6c63cbf5def5bf"
+        "0xa163417851e926098130f55736a5b43084164e0070f9647198131e57b45a947d"
    }
```

```diff
    contract OneStepProverMath (eth:0xFe53F58bAd7B83B01C47CC86471507911263ac91) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3de1ddc210fe283d7298c5f06879df577c6a475329a206b1928c74d10db656d5"
+        "0xd38b92884347e76d4ce463bc343cbf508eefb150146ed51cb80c2aee8c565122"
    }
```

```diff
    contract OneStepProver0 (eth:0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x642d283934aef1189cf62e1bcd34a5081762b33fdd3ec8e823f304f874e48748"
+        "0xdec29538ea8b9a7f83edc119a9fbd3761ab24c5e0b512ecfdecc46dcdefccdc1"
    }
```

Generated with discovered.json: 0xfc23b1e375442e1c0f24092558e5cb719638939a

# Diff at Tue, 05 May 2026 10:21:55 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1776422736
- current timestamp: 1776422736

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1776422736 (main branch discovery), not current.

```diff
    contract Inbox (eth:0x010aDE5d8F9DC340531140802438798C189c36E0) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      deployerAddress:
+        "eth:0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
    }
```

```diff
    contract NitroEnclaveVerifier (eth:0x0d1AD56885440A92799dC766D65B5C8377c60A35) {
    +++ description: ZK-backed verifier for AWS Nitro enclave attestations. Verifies ZK proofs (RiscZero, Succinct SP1 or Pico) that attest AWS Nitro cert chain validation was executed correctly off-chain.
      deployerAddress:
+        "eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
    }
```

```diff
    contract Outbox (eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
+        "eth:0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
    }
```

```diff
    contract Bridge (eth:0x19df42E085e2c3fC4497172E412057F54D9f013E) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      deployerAddress:
+        "eth:0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
    }
```

```diff
    contract RollupEventInbox (eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
+        "eth:0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
    }
```

```diff
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      deployerAddress:
+        "eth:0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
    }
```

```diff
    contract SP1Verifier (eth:0x294a1Ee119C4B2510530572481A6a50892A9ae9f) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
+        "eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
    }
```

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      deployerAddress:
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    contract OneStepProofEntry (eth:0x5F8FE936F629AF71e7af6C7844692f98019d6163) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract Safe (eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) {
    +++ description: None
      deployerAddress:
+        "eth:0x5582a8A4f2B04341697cEA4Cf4289a01814C26e6"
    }
```

```diff
    contract UpgradeExecutor (eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      deployerAddress:
+        "eth:0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
    }
```

```diff
    contract SequencerInbox (eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      deployerAddress:
+        "eth:0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
    }
```

```diff
    contract QuoteVerifier (eth:0x816ADa3B63F3c643fb04152eA32B58Db89aadd89) {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (eth:0xe20C4d54afBbea5123728d5b7dAcD9CB3c65C39a), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      deployerAddress:
+        "eth:0xDf841B239bE7a6b37366005107069b7410da4Ff9"
    }
```

```diff
    contract EspressoSGXTEEVerifier (eth:0x98206aBE6bdB21765458f27F199fd813343a3C3b) {
    +++ description: Verifies attestations of an Intel SGX TEE.
      deployerAddress:
+        "eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
    }
```

```diff
    contract EspressoNitroTEEVerifier (eth:0x9E490ce0203d191Cae0ABF5614D561cC6fdc771f) {
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
      deployerAddress:
+        "eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
    }
```

```diff
    contract ValidatorUtils (eth:0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1) {
    +++ description: This contract implements view only utilities for validators.
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract ChallengeManager (eth:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      deployerAddress:
+        "eth:0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
    }
```

```diff
    contract EspressoTEEVerifier (eth:0xcC758349CBd99bAA7fAD0558634dAaB176c777D0) {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
      deployerAddress:
+        "eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
    }
```

```diff
    contract OneStepProverHostIo (eth:0xd79fd59b73c814D9607aB93C4A1aDCea06F91692) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract ProxyAdmin (eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E) {
    +++ description: None
      deployerAddress:
+        "eth:0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
    }
```

```diff
    contract OneStepProverMemory (eth:0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract OneStepProverMath (eth:0xFe53F58bAd7B83B01C47CC86471507911263ac91) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract OneStepProver0 (eth:0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

Generated with discovered.json: 0x8385e42c21620aa4cc88c2ac061b0494ae03a45a

# Diff at Fri, 17 Apr 2026 10:47:08 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@839471cf1965b99b29c3fe4ae5662d8aee71c676 block: 1776252265
- current timestamp: 1776422736

## Description

New TEE signer (0xEb2b1CE6) registered in EspressoNitroTEEVerifier. This is a new AWS Nitro enclave-derived signer authorized to submit batches via the sequencer flow.

## Watched changes

```diff
    contract EspressoNitroTEEVerifier (eth:0x9E490ce0203d191Cae0ABF5614D561cC6fdc771f) {
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
      values.registeredSigners.0:
+        "eth:0xEb2b1CE6Ed647a91Ceab0D3B598f69F268f3Fc0D"
    }
```

Generated with discovered.json: 0x2073e49aae1e5aa29e9b61985d8474174de1d589

# Diff at Wed, 15 Apr 2026 11:26:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d59bd3e4deb0e2eb3efe1c6ec1ca5032fc282467 block: 1771857553
- current timestamp: 1776252265

## Description

Espresso TEE verification architecture upgraded (same pattern as Molten on 2026-04-09): AWS Nitro enclave attestations are now verified via ZK proofs (RiscZero, Succinct SP1, or Pico) instead of on-chain X.509 certificate chain validation.

- Old EspressoNitroTEEVerifier (0xDa72802) + CertManager (0x1Ff280d) deleted.
- New EspressoNitroTEEVerifier (0x9E490ce) delegates attestation verification to a new NitroEnclaveVerifier (0x0d1AD56) that accepts ZK proofs of off-chain attestation validation.
- New SP1Verifier (0x294a1Ee, v5.0.0) added for SP1 proof verification.
- EspressoTEEVerifier (0xcC75834, unchanged) now points to the new NitroTEEVerifier.
- Safe (0x6Dc61D) interact permission migrated from old to new verifier.

Security implications: same TEE trust model (AWS Nitro), but adds trust in the ZK verifier (RiscZero/Succinct/Pico) and configured program IDs. Owner of EspressoNitroTEEVerifier can still register signers and set valid enclave hashes.

EspressoNitroTEEVerifier: [diff](https://disco.l2beat.com/diff/eth:0xDa72802AaF0a7af96d9FF7d0D94A7388B85f9f24/eth:0x9E490ce0203d191Cae0ABF5614D561cC6fdc771f)

## Watched changes

```diff
-   Status: DELETED
    contract CertManager (eth:0x1Ff280d8B34E97E2CcA0bdb461F4bA2CF9b8E494)
    +++ description: The CertManager is used for anchoring TEE attestation keys to a trusted Certificate Authority (CA).
```

```diff
    contract Safe (eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x9E490ce0203d191Cae0ABF5614D561cC6fdc771f","description":"set the enclaveHash (hash of enclave's code and initial data) and delete all registered signers.","role":".owner"}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0xDa72802AaF0a7af96d9FF7d0D94A7388B85f9f24","description":"set the enclaveHash (hash of enclave's code and initial data) and delete all registered signers.","role":".owner"}
    }
```

```diff
    contract EspressoTEEVerifier (eth:0xcC758349CBd99bAA7fAD0558634dAaB176c777D0) {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
+++ severity: HIGH
      values.espressoNitroTEEVerifier:
-        "eth:0xDa72802AaF0a7af96d9FF7d0D94A7388B85f9f24"
+        "eth:0x9E490ce0203d191Cae0ABF5614D561cC6fdc771f"
    }
```

```diff
-   Status: DELETED
    contract EspressoNitroTEEVerifier (eth:0xDa72802AaF0a7af96d9FF7d0D94A7388B85f9f24)
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

```diff
+   Status: CREATED
    contract NitroEnclaveVerifier (eth:0x0d1AD56885440A92799dC766D65B5C8377c60A35)
    +++ description: ZK-backed verifier for AWS Nitro enclave attestations. Verifies ZK proofs (RiscZero, Succinct SP1 or Pico) that attest AWS Nitro cert chain validation was executed correctly off-chain.
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x294a1Ee119C4B2510530572481A6a50892A9ae9f)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract EspressoNitroTEEVerifier (eth:0x9E490ce0203d191Cae0ABF5614D561cC6fdc771f)
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
```

## Source code changes

```diff
.../.flat@1771857553/CertManager.sol => /dev/null  | 1978 ---------
 .../EspressoNitroTEEVerifier.sol                   | 1893 +--------
 .../appchain/.flat/NitroEnclaveVerifier.sol        | 4283 ++++++++++++++++++++
 .../src/projects/appchain/.flat/SP1Verifier.sol    |  602 +++
 4 files changed, 4981 insertions(+), 3775 deletions(-)
```

Generated with discovered.json: 0x299563e2dc26babfa9ad32fd419c1a65505de967

# Diff at Tue, 14 Apr 2026 11:01:10 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@cab23b784a70bbaea251f1f4559cea26a4d51f77 block: 1771857553
- current timestamp: 1771857553

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771857553 (main branch discovery), not current.

```diff
    contract EspressoNitroTEEVerifier (eth:0xDa72802AaF0a7af96d9FF7d0D94A7388B85f9f24) {
    +++ description: Verifies attestations of an AWS Nitro TEE. 
Note: currently only Succinct proofs are used.
      description:
-        "Verifies attestations of an AWS Nitro TEE."
+        "Verifies attestations of an AWS Nitro TEE. \nNote: currently only Succinct proofs are used."
    }
```

Generated with discovered.json: 0x40d59ff91278bcfa61a45a93b33bdbc005aff62b

# Diff at Mon, 23 Feb 2026 14:40:22 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@223ad9100b05447b13e88b350a283f0fcdd967a4 block: 1770822537
- current timestamp: 1771857553

## Description

Caldera signer rotation: one member removed from Caldera Multisig 3, threshold unchanged at 4 but now "4 of 7 (57%)" instead of "4 of 8 (50%)".

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.5:
-        "eth:0xc4548687682246e5B6ee8f914635c9f47836eDFe"
      values.multisigThreshold:
-        "4 of 8 (50%)"
+        "4 of 7 (57%)"
    }
```

Generated with discovered.json: 0x3133e5f833eea45ffb5ec67ca5edf8e912a2d573

# Diff at Tue, 10 Feb 2026 15:08:45 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@f50179f538296b663a83471c3dbf59e9be12a4a3 block: 1769773236
- current timestamp: 1770736056

## Description

New member added to Safe multisig, threshold changed from 2 of 3 to 2 of 4.

## Watched changes

```diff
    contract Safe (eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) {
    +++ description: None
      values.$members.0:
+        "eth:0xb9e40b6E60CcD5361774cf4D36d1fCe66B649b63"
      values.multisigThreshold:
-        "2 of 3 (67%)"
+        "2 of 4 (50%)"
    }
```

Generated with discovered.json: 0x0d7758403a806c7131be79cfd81d186c7ef3858a

# Diff at Fri, 30 Jan 2026 11:41:43 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@179241847ec22c24aeac96158d21e3a19cd42138 block: 1768394426
- current timestamp: 1769773236

## Description

Caldera Multisig 3 added a new signer, increasing from 4 of 7 (57%) to 4 of 8 (50%) threshold.

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.0:
+        "eth:0xbCDb12b7a5bDe037e342a6BE7fd5582b9D93C232"
      values.multisigThreshold:
-        "4 of 7 (57%)"
+        "4 of 8 (50%)"
    }
```

Generated with discovered.json: 0x42e38188f930bc5588a5ccbe498fe791beac5416

# Diff at Wed, 14 Jan 2026 12:44:38 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@e7f517859f6f313e4c82beba4300d1738b863a5d block: 1760538476
- current timestamp: 1768394426

## Description

Ownership of the three Espresso TEE verifier contracts (EspressoSGXTEEVerifier, EspressoTEEVerifier, EspressoNitroTEEVerifier) was transferred from an EOA to a Safe multisig. 

## Watched changes

```diff
    contract EspressoSGXTEEVerifier (eth:0x98206aBE6bdB21765458f27F199fd813343a3C3b) {
    +++ description: Verifies attestations of an Intel SGX TEE.
+++ severity: HIGH
      values.owner:
-        "eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
+        "eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5"
    }
```

```diff
    contract EspressoTEEVerifier (eth:0xcC758349CBd99bAA7fAD0558634dAaB176c777D0) {
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
+++ severity: HIGH
      values.owner:
-        "eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
+        "eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5"
    }
```

```diff
    contract EspressoNitroTEEVerifier (eth:0xDa72802AaF0a7af96d9FF7d0D94A7388B85f9f24) {
    +++ description: Verifies attestations of an AWS Nitro TEE.
+++ severity: HIGH
      values.owner:
-        "eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
+        "eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5"
    }
```

```diff
+   Status: CREATED
    contract Safe (eth:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5)
    +++ description: None
```

## Source code changes

```diff
.../src/projects/appchain/.flat/Safe/Safe.sol      | 1088 ++++++++++++++++++++
 .../projects/appchain/.flat/Safe/SafeProxy.p.sol   |   37 +
 2 files changed, 1125 insertions(+)
```

Generated with discovered.json: 0xe26da9cf2a4225beb0fcf45d4b0ce609285c2a52

# Diff at Mon, 05 Jan 2026 17:44:00 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c679543996c33dd4145a38ea0d7fccd3b24d8951 block: 1760538476
- current timestamp: 1760538476

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1760538476 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x8a7513bf7bb3e3db04b0d982d0e973bcf57bf8b88aef7c6d03dba3a81a56a499:
+        "ArbOS v51 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x27006db10506824c759f5f7fe7749667dbb41374

# Diff at Tue, 04 Nov 2025 11:32:21 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1760538476
- current timestamp: 1760538476

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1760538476 (main branch discovery), not current.

```diff
    contract QuoteVerifier (eth:0x816ADa3B63F3c643fb04152eA32B58Db89aadd89) {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (eth:0xe20C4d54afBbea5123728d5b7dAcD9CB3c65C39a), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      sourceHashes.0:
-        "0x2ce21f391e19a4d7b963b79fced06804cb79a44416a35e9e11b229a9a6957b2e"
+        "0x17cf7a67e150ce8a604a58eacd58d5a05651d1783698d5782148bdaf167b3236"
    }
```

Generated with discovered.json: 0xd5bdffbcd42074f185e7f82e73232292e166c43c

# Diff at Wed, 15 Oct 2025 14:29:01 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e6369d132630f14e783254ffb9e866e883328b9b block: 1759830301
- current timestamp: 1760538476

## Description

Templatized CertManager.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759830301 (main branch discovery), not current.

```diff
    contract CertManager (eth:0x1Ff280d8B34E97E2CcA0bdb461F4bA2CF9b8E494) {
    +++ description: The CertManager is used for anchoring TEE attestation keys to a trusted Certificate Authority (CA).
      template:
+        "espresso/Sequencing"
      description:
+        "The CertManager is used for anchoring TEE attestation keys to a trusted Certificate Authority (CA)."
    }
```

Generated with discovered.json: 0xc6775cfa81760c17a8063e608737575bca3c3b15

# Diff at Tue, 07 Oct 2025 09:46:09 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@5e88ba37ad7744f9d7831779a58849b5d00ec673 block: 1759388912
- current timestamp: 1759830301

## Description

Two members removed from multisig.

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.5:
-        "eth:0x2F2d46D3dD36c8d1ae2Cb81c0cD2c05C68DBA675"
      values.$members.7:
-        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      values.multisigThreshold:
-        "4 of 9 (44%)"
+        "4 of 7 (57%)"
    }
```

Generated with discovered.json: 0xca2f5cd14b058741eb9945f283f2efa3ee7811eb

# Diff at Thu, 02 Oct 2025 07:09:56 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@b1cfb9bd1821e27488215e4364f565cfd7d54c2e block: 1759250204
- current timestamp: 1759388912

## Description

Caldera multisig members decrease.

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.9:
-        "eth:0xbf853295743511e8DC5F03809d209C33fC136d24"
      values.$members.10:
-        "eth:0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 9 (44%)"
    }
```

Generated with discovered.json: 0xc7d38e037f440dd3867b96856003c1ad36b40878

# Diff at Tue, 30 Sep 2025 16:37:50 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@c66a02d28b2467edd595f8a8468988549dd6d3cf block: 1758875899
- current timestamp: 1759250204

## Description

Upgrade to ArbOS v40. Caldera multisig threshold increase.

## Watched changes

```diff
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "ArbOS v32 wasmModuleRoot"
+        "ArbOS v40 wasmModuleRoot"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0x184884e1eb9fefdc158f6c8ac912bb183bf3cf83f0090317e0bc4ac5860baa39"
+        "0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a"
    }
```

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.0:
+        "eth:0x62ea938a30826c8794C8B8BbA775B91cAE3B849A"
      values.$members.1:
+        "eth:0xe5219fe14E2FD520Ff80be036790913053d1575d"
      values.$members.2:
+        "eth:0xEC114946E7213d113c9B9481028271B5E9e09371"
      values.multisigThreshold:
-        "4 of 8 (50%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0x925f931ab8b5688b53a5f7032de3e4387eb7c2cc

# Diff at Fri, 26 Sep 2025 12:44:46 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec4b16fd723bf2a8625a616c4b3a1119ce79fb29 block: 1758875899
- current timestamp: 1758875899

## Description

add new celestia nitro wasmmoduleroot

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758875899 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x28293c7855797B0441000EF144119727f3cBCA9B) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x597de35fc2ee60e5b2840157370d037542d6a4bc587af7f88202636c54e6bd8d:
+        "Celestia Nitro ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x6742cf06c46c635779a7019484745d33391fcb49

# Diff at Fri, 26 Sep 2025 08:39:24 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@331e0b266e6f6c50461cccad15ef48f094014214 block: 1755010019
- current timestamp: 1758875899

## Description

Caldera multisig threshold change.

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.0:
+        "eth:0x9e14B1baFCEB80B67934aBE4fB00a7291aCfBcD0"
      values.multisigThreshold:
-        "4 of 7 (57%)"
+        "4 of 8 (50%)"
    }
```

Generated with discovered.json: 0xfa8c7d91a7b846542fc632ec7e2948adc8e10df8

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x480cb217296413f4950df47696b051d8d7be4033

# Diff at Mon, 11 Aug 2025 09:51:18 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@32817e35c9fe0ba1a1c24a734c37d91068b1565d block: 1753200443
- current timestamp: 1754901900

## Description

Espresso integration update (add aws TEE): 

EspressoTEENitroVerifier: [diff to the previous one does not make sense due to new architecture](https://disco.l2beat.com/diff/eth:0x64189bd57B1b281C9EC3f5295B75797ddcB1572c/eth:0xDa72802AaF0a7af96d9FF7d0D94A7388B85f9f24), [diff to the one used in molten](https://disco.l2beat.com/diff/arb1:0xf55BeB891B11084B923F3Fc8e6221Db1Ca61B7f5/eth:0xDa72802AaF0a7af96d9FF7d0D94A7388B85f9f24) (minimal). This adds the AWS TEE as supported, like in Molten.

[SequencerInbox](https://disco.l2beat.com/diff/eth:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134/eth:0x2C381da225148f7d6390f0EE4A162F958ec40e7A)
- minor changes to integrate the new Espresso archi ([similar to the molten upgrade](https://disco.l2beat.com/diff/arb1:0x481863c96f949F5E13932ec2F65470C0CF83808d/eth:0x2C381da225148f7d6390f0EE4A162F958ec40e7A))

the other contracts match the templates or are unverified

## Watched changes

```diff
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.6:
-        "eth:0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
      values.$members.7:
-        "eth:0xb004d94314a34627C09E4b8f83D9E7420d99BbFC"
      values.multisigThreshold:
-        "4 of 9 (44%)"
+        "4 of 7 (57%)"
    }
```

```diff
-   Status: DELETED
    contract EspressoTEEVerifier (0x64189bd57B1b281C9EC3f5295B75797ddcB1572c)
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
```

```diff
    contract SequencerInbox (0x8045B2aa6b823CbA8f99ef3D3404F711619d3473) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x0a398182f2a6b3798d40b111a9b690e9e8dcd3203805d462cdd68b528c4807d5"
+        "0x724a7b4f0fa3a5ce6b00cc932e70b6b83a05d1a846a341cbf8477dc95f6c916c"
      values.$implementation:
-        "eth:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134"
+        "eth:0x2C381da225148f7d6390f0EE4A162F958ec40e7A"
      values.$pastUpgrades.3:
+        ["2025-08-08T06:20:59.000Z","0xfb159898c69ee602cf7e18b6c24e60b05cddb75a74c11050dc3600650c0ab7f0",["eth:0x2C381da225148f7d6390f0EE4A162F958ec40e7A"]]
      values.$upgradeCount:
-        3
+        4
      values.espressoTEEVerifier:
-        "eth:0x64189bd57B1b281C9EC3f5295B75797ddcB1572c"
+        "eth:0xcC758349CBd99bAA7fAD0558634dAaB176c777D0"
      values.setIsBatchPosterCount:
-        3
+        5
      implementationNames.eth:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134:
-        "SequencerInbox"
      implementationNames.eth:0x2C381da225148f7d6390f0EE4A162F958ec40e7A:
+        "SequencerInbox"
    }
```

```diff
    EOA  (0xDA8E38FEf4d5cF1997061e51945775a393E4965B) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x98206aBE6bdB21765458f27F199fd813343a3C3b","description":"set the enclaveHash (hash of enclave's code and initial data) and delete all registered signers.","role":".owner"},{"permission":"interact","from":"eth:0xcC758349CBd99bAA7fAD0558634dAaB176c777D0","description":"change the modular TEE verifier contracts.","role":".owner"},{"permission":"interact","from":"eth:0xDa72802AaF0a7af96d9FF7d0D94A7388B85f9f24","description":"set the enclaveHash (hash of enclave's code and initial data) and delete all registered signers.","role":".owner"}]
    }
```

```diff
+   Status: CREATED
    contract CertManager (0x1Ff280d8B34E97E2CcA0bdb461F4bA2CF9b8E494)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EspressoSGXTEEVerifier (0x98206aBE6bdB21765458f27F199fd813343a3C3b)
    +++ description: Verifies attestations of an Intel SGX TEE.
```

```diff
+   Status: CREATED
    contract EspressoTEEVerifier (0xcC758349CBd99bAA7fAD0558634dAaB176c777D0)
    +++ description: TEE gateway contract that can be used to 1) register signers that were generated inside a TEE and 2) verify the signatures of such signers. It supports both Intel SGX and AWS Nitro TEEs through modular contracts.
```

```diff
+   Status: CREATED
    contract EspressoNitroTEEVerifier (0xDa72802AaF0a7af96d9FF7d0D94A7388B85f9f24)
    +++ description: Verifies attestations of an AWS Nitro TEE.
```

## Source code changes

```diff
.../appchain/ethereum/.flat/CertManager.sol        | 1978 ++++++++++++++++++++
 .../ethereum/.flat/EspressoNitroTEEVerifier.sol    | 1973 +++++++++++++++++++
 .../ethereum/.flat/EspressoSGXTEEVerifier.sol      |  697 +++++++
 .../EspressoTEEVerifier.sol                        | 1110 ++++++-----
 .../SequencerInbox/SequencerInbox.sol              |   77 +-
 5 files changed, 5373 insertions(+), 462 deletions(-)
```

Generated with discovered.json: 0x4361d2c63395be7206bb2101a4089e7e9bdef594

# Diff at Tue, 22 Jul 2025 16:08:00 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@83bf55f537ce86d3d1dac9f1a98f31f9169b801f block: 22779991
- current block number: 22975805

## Description

Caldera MS 3 signers added.

## Watched changes

```diff
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.0:
+        "eth:0xc4548687682246e5B6ee8f914635c9f47836eDFe"
      values.$members.1:
+        "eth:0x2F2d46D3dD36c8d1ae2Cb81c0cD2c05C68DBA675"
      values.$members.2:
+        "eth:0xe62a4A1e6D237d6fc40d88F819D5cE580a996A6b"
      values.multisigThreshold:
-        "4 of 6 (67%)"
+        "4 of 9 (44%)"
    }
```

Generated with discovered.json: 0xde037af32457564ffc6369eb84189598325d0f08

# Diff at Mon, 14 Jul 2025 12:44:44 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22779991
- current block number: 22779991

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22779991 (main branch discovery), not current.

```diff
    contract Inbox (0x010aDE5d8F9DC340531140802438798C189c36E0) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      address:
-        "0x010aDE5d8F9DC340531140802438798C189c36E0"
+        "eth:0x010aDE5d8F9DC340531140802438798C189c36E0"
      values.$admin:
-        "0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      values.$implementation:
-        "0x74110Fb401469FEA31A10680e28c9C4c17aFdd36"
+        "eth:0x74110Fb401469FEA31A10680e28c9C4c17aFdd36"
      values.$pastUpgrades.0.2.0:
-        "0x0e76997707dd87D80d39597e3D2253453A3A02Fc"
+        "eth:0x0e76997707dd87D80d39597e3D2253453A3A02Fc"
      values.$pastUpgrades.1.2.0:
-        "0x74110Fb401469FEA31A10680e28c9C4c17aFdd36"
+        "eth:0x74110Fb401469FEA31A10680e28c9C4c17aFdd36"
      values.bridge:
-        "0x19df42E085e2c3fC4497172E412057F54D9f013E"
+        "eth:0x19df42E085e2c3fC4497172E412057F54D9f013E"
      values.getProxyAdmin:
-        "0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      values.sequencerInbox:
-        "0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
+        "eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
      implementationNames.0x010aDE5d8F9DC340531140802438798C189c36E0:
-        "TransparentUpgradeableProxy"
      implementationNames.0x74110Fb401469FEA31A10680e28c9C4c17aFdd36:
-        "Inbox"
      implementationNames.eth:0x010aDE5d8F9DC340531140802438798C189c36E0:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x74110Fb401469FEA31A10680e28c9C4c17aFdd36:
+        "Inbox"
    }
```

```diff
    EOA  (0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A) {
    +++ description: None
      address:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    EOA  (0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A) {
    +++ description: None
      address:
-        "0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A"
+        "eth:0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A"
    }
```

```diff
    contract Outbox (0x190C720892d0786BF75B77B4acD21c726ea8FDEd) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      address:
-        "0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
+        "eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
      values.$admin:
-        "0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      values.$implementation:
-        "0xf2078f19A9322E2e0Dfd02839C7D74215F2E7512"
+        "eth:0xf2078f19A9322E2e0Dfd02839C7D74215F2E7512"
      values.$pastUpgrades.0.2.0:
-        "0xf2078f19A9322E2e0Dfd02839C7D74215F2E7512"
+        "eth:0xf2078f19A9322E2e0Dfd02839C7D74215F2E7512"
      values.bridge:
-        "0x19df42E085e2c3fC4497172E412057F54D9f013E"
+        "eth:0x19df42E085e2c3fC4497172E412057F54D9f013E"
      values.l2ToL1Sender:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x28293c7855797B0441000EF144119727f3cBCA9B"
+        "eth:0x28293c7855797B0441000EF144119727f3cBCA9B"
      implementationNames.0x190C720892d0786BF75B77B4acD21c726ea8FDEd:
-        "TransparentUpgradeableProxy"
      implementationNames.0xf2078f19A9322E2e0Dfd02839C7D74215F2E7512:
-        "Outbox"
      implementationNames.eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xf2078f19A9322E2e0Dfd02839C7D74215F2E7512:
+        "Outbox"
    }
```

```diff
    contract Bridge (0x19df42E085e2c3fC4497172E412057F54D9f013E) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      address:
-        "0x19df42E085e2c3fC4497172E412057F54D9f013E"
+        "eth:0x19df42E085e2c3fC4497172E412057F54D9f013E"
      values.$admin:
-        "0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      values.$implementation:
-        "0x480214c3B0707a1e083A3Ae97209FCb671471109"
+        "eth:0x480214c3B0707a1e083A3Ae97209FCb671471109"
      values.$pastUpgrades.0.2.0:
-        "0x480214c3B0707a1e083A3Ae97209FCb671471109"
+        "eth:0x480214c3B0707a1e083A3Ae97209FCb671471109"
      values.activeOutbox:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.0:
-        "0x010aDE5d8F9DC340531140802438798C189c36E0"
+        "eth:0x010aDE5d8F9DC340531140802438798C189c36E0"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.1:
-        "0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
+        "eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
+++ description: Can make calls as the bridge, steal all funds.
+++ severity: HIGH
      values.allowedOutboxList.0:
-        "0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
+        "eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.0:
-        "0x010aDE5d8F9DC340531140802438798C189c36E0"
+        "eth:0x010aDE5d8F9DC340531140802438798C189c36E0"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.1:
-        "0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
+        "eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory.0:
-        "0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
+        "eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
      values.rollup:
-        "0x28293c7855797B0441000EF144119727f3cBCA9B"
+        "eth:0x28293c7855797B0441000EF144119727f3cBCA9B"
      values.sequencerInbox:
-        "0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
+        "eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
      implementationNames.0x19df42E085e2c3fC4497172E412057F54D9f013E:
-        "TransparentUpgradeableProxy"
      implementationNames.0x480214c3B0707a1e083A3Ae97209FCb671471109:
-        "Bridge"
      implementationNames.eth:0x19df42E085e2c3fC4497172E412057F54D9f013E:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x480214c3B0707a1e083A3Ae97209FCb671471109:
+        "Bridge"
    }
```

```diff
    contract RollupEventInbox (0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      address:
-        "0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
+        "eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
      values.$admin:
-        "0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      values.$implementation:
-        "0x1c48b5526071EB2c89ccA3F8afC061b12944eED5"
+        "eth:0x1c48b5526071EB2c89ccA3F8afC061b12944eED5"
      values.$pastUpgrades.0.2.0:
-        "0x1c48b5526071EB2c89ccA3F8afC061b12944eED5"
+        "eth:0x1c48b5526071EB2c89ccA3F8afC061b12944eED5"
      values.bridge:
-        "0x19df42E085e2c3fC4497172E412057F54D9f013E"
+        "eth:0x19df42E085e2c3fC4497172E412057F54D9f013E"
      values.rollup:
-        "0x28293c7855797B0441000EF144119727f3cBCA9B"
+        "eth:0x28293c7855797B0441000EF144119727f3cBCA9B"
      implementationNames.0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed:
-        "TransparentUpgradeableProxy"
      implementationNames.0x1c48b5526071EB2c89ccA3F8afC061b12944eED5:
-        "RollupEventInbox"
      implementationNames.eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x1c48b5526071EB2c89ccA3F8afC061b12944eED5:
+        "RollupEventInbox"
    }
```

```diff
    contract RollupProxy (0x28293c7855797B0441000EF144119727f3cBCA9B) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      address:
-        "0x28293c7855797B0441000EF144119727f3cBCA9B"
+        "eth:0x28293c7855797B0441000EF144119727f3cBCA9B"
      values.$admin:
-        "0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      values.$implementation.0:
-        "0xD6DC5196b9E1c3fcA62CCDA876ebFFb3eDA384Ea"
+        "eth:0xD6DC5196b9E1c3fcA62CCDA876ebFFb3eDA384Ea"
      values.$implementation.1:
-        "0xa8Ae2ed62A978e2108a1C7CBfdb43a5CBfdd2aD0"
+        "eth:0xa8Ae2ed62A978e2108a1C7CBfdb43a5CBfdd2aD0"
      values.$pastUpgrades.0.2.0:
-        "0xD6DC5196b9E1c3fcA62CCDA876ebFFb3eDA384Ea"
+        "eth:0xD6DC5196b9E1c3fcA62CCDA876ebFFb3eDA384Ea"
      values.$pastUpgrades.0.2.1:
-        "0xa8Ae2ed62A978e2108a1C7CBfdb43a5CBfdd2aD0"
+        "eth:0xa8Ae2ed62A978e2108a1C7CBfdb43a5CBfdd2aD0"
      values.anyTrustFastConfirmer:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.bridge:
-        "0x19df42E085e2c3fC4497172E412057F54D9f013E"
+        "eth:0x19df42E085e2c3fC4497172E412057F54D9f013E"
      values.challengeManager:
-        "0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C"
+        "eth:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C"
      values.inbox:
-        "0x010aDE5d8F9DC340531140802438798C189c36E0"
+        "eth:0x010aDE5d8F9DC340531140802438798C189c36E0"
      values.loserStakeEscrow:
-        "0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
+        "eth:0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
      values.outbox:
-        "0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
+        "eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
      values.owner:
-        "0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      values.rollupEventInbox:
-        "0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
+        "eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
      values.sequencerInbox:
-        "0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
+        "eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
      values.stakeToken:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.validators.0:
-        "0xef6Ef32bcC96B9D94f50A51A42dB4825D6337780"
+        "eth:0xef6Ef32bcC96B9D94f50A51A42dB4825D6337780"
      values.validatorUtils:
-        "0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1"
+        "eth:0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1"
      values.validatorWalletCreator:
-        "0x6FB4500c12E1303aD174085FDEce0a097f578ED7"
+        "eth:0x6FB4500c12E1303aD174085FDEce0a097f578ED7"
      implementationNames.0x28293c7855797B0441000EF144119727f3cBCA9B:
-        "RollupProxy"
      implementationNames.0xD6DC5196b9E1c3fcA62CCDA876ebFFb3eDA384Ea:
-        "RollupAdminLogic"
      implementationNames.0xa8Ae2ed62A978e2108a1C7CBfdb43a5CBfdd2aD0:
-        "RollupUserLogic"
      implementationNames.eth:0x28293c7855797B0441000EF144119727f3cBCA9B:
+        "RollupProxy"
      implementationNames.eth:0xD6DC5196b9E1c3fcA62CCDA876ebFFb3eDA384Ea:
+        "RollupAdminLogic"
      implementationNames.eth:0xa8Ae2ed62A978e2108a1C7CBfdb43a5CBfdd2aD0:
+        "RollupUserLogic"
    }
```

```diff
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      address:
-        "0x2bf43034b9559643e986A2fE3cE015a18247b904"
+        "eth:0x2bf43034b9559643e986A2fE3cE015a18247b904"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      values.$members.1:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "eth:0x356000Cec4fC967f8FC372381D983426760A0391"
      values.$members.2:
-        "0xbf853295743511e8DC5F03809d209C33fC136d24"
+        "eth:0xbf853295743511e8DC5F03809d209C33fC136d24"
      values.$members.3:
-        "0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
+        "eth:0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
      values.$members.4:
-        "0xb004d94314a34627C09E4b8f83D9E7420d99BbFC"
+        "eth:0xb004d94314a34627C09E4b8f83D9E7420d99BbFC"
      values.$members.5:
-        "0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A"
+        "eth:0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A"
      implementationNames.0x2bf43034b9559643e986A2fE3cE015a18247b904:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x2bf43034b9559643e986A2fE3cE015a18247b904:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA Caldera (0x356000Cec4fC967f8FC372381D983426760A0391) {
    +++ description: None
      address:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "eth:0x356000Cec4fC967f8FC372381D983426760A0391"
    }
```

```diff
    EOA  (0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4) {
    +++ description: None
      address:
-        "0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
+        "eth:0x4fb280195D13e352CE8a9b9b0B41f3e3756066A4"
    }
```

```diff
    contract OneStepProofEntry (0x5F8FE936F629AF71e7af6C7844692f98019d6163) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x5F8FE936F629AF71e7af6C7844692f98019d6163"
+        "eth:0x5F8FE936F629AF71e7af6C7844692f98019d6163"
      values.prover0:
-        "0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69"
+        "eth:0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69"
      values.proverHostIo:
-        "0xd79fd59b73c814D9607aB93C4A1aDCea06F91692"
+        "eth:0xd79fd59b73c814D9607aB93C4A1aDCea06F91692"
      values.proverMath:
-        "0xFe53F58bAd7B83B01C47CC86471507911263ac91"
+        "eth:0xFe53F58bAd7B83B01C47CC86471507911263ac91"
      values.proverMem:
-        "0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f"
+        "eth:0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f"
      implementationNames.0x5F8FE936F629AF71e7af6C7844692f98019d6163:
-        "OneStepProofEntry"
      implementationNames.eth:0x5F8FE936F629AF71e7af6C7844692f98019d6163:
+        "OneStepProofEntry"
    }
```

```diff
    contract EspressoTEEVerifier (0x64189bd57B1b281C9EC3f5295B75797ddcB1572c) {
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
      address:
-        "0x64189bd57B1b281C9EC3f5295B75797ddcB1572c"
+        "eth:0x64189bd57B1b281C9EC3f5295B75797ddcB1572c"
      values.owner:
-        "0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
+        "eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
      values.pendingOwner:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.quoteVerifier:
-        "0x816ADa3B63F3c643fb04152eA32B58Db89aadd89"
+        "eth:0x816ADa3B63F3c643fb04152eA32B58Db89aadd89"
      implementationNames.0x64189bd57B1b281C9EC3f5295B75797ddcB1572c:
-        "EspressoTEEVerifier"
      implementationNames.eth:0x64189bd57B1b281C9EC3f5295B75797ddcB1572c:
+        "EspressoTEEVerifier"
    }
```

```diff
    contract UpgradeExecutor (0x7c4e8195FB560D1557C52f051dCdA4724a2894b3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      address:
-        "0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      values.$admin:
-        "0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      values.$implementation:
-        "0x31c97a0A216CCd730bd8ab3ecAA97eACbA27b11a"
+        "eth:0x31c97a0A216CCd730bd8ab3ecAA97eACbA27b11a"
      values.$pastUpgrades.0.2.0:
-        "0x31c97a0A216CCd730bd8ab3ecAA97eACbA27b11a"
+        "eth:0x31c97a0A216CCd730bd8ab3ecAA97eACbA27b11a"
      values.accessControl.ADMIN_ROLE.members.0:
-        "0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0x2bf43034b9559643e986A2fE3cE015a18247b904"
+        "eth:0x2bf43034b9559643e986A2fE3cE015a18247b904"
      values.executors.0:
-        "0x2bf43034b9559643e986A2fE3cE015a18247b904"
+        "eth:0x2bf43034b9559643e986A2fE3cE015a18247b904"
      implementationNames.0x7c4e8195FB560D1557C52f051dCdA4724a2894b3:
-        "TransparentUpgradeableProxy"
      implementationNames.0x31c97a0A216CCd730bd8ab3ecAA97eACbA27b11a:
-        "UpgradeExecutor"
      implementationNames.eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x31c97a0A216CCd730bd8ab3ecAA97eACbA27b11a:
+        "UpgradeExecutor"
    }
```

```diff
    contract SequencerInbox (0x8045B2aa6b823CbA8f99ef3D3404F711619d3473) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
      address:
-        "0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
+        "eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
      values.$admin:
-        "0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      values.$implementation:
-        "0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134"
+        "eth:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134"
      values.$pastUpgrades.0.2.0:
-        "0xA9e877a129d0b77d11876184fe6eE38A7CeAffc8"
+        "eth:0xA9e877a129d0b77d11876184fe6eE38A7CeAffc8"
      values.$pastUpgrades.1.2.0:
-        "0x5EE6B586F1F8651dFd5432DEcd6D4dF1EbAdD203"
+        "eth:0x5EE6B586F1F8651dFd5432DEcd6D4dF1EbAdD203"
      values.$pastUpgrades.2.2.0:
-        "0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134"
+        "eth:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134"
      values.batchPosterManager:
-        "0xC5dD640885cE582464e2fCa7b169581417822e6C"
+        "eth:0xC5dD640885cE582464e2fCa7b169581417822e6C"
      values.batchPosters.0:
-        "0xC5dD640885cE582464e2fCa7b169581417822e6C"
+        "eth:0xC5dD640885cE582464e2fCa7b169581417822e6C"
      values.bridge:
-        "0x19df42E085e2c3fC4497172E412057F54D9f013E"
+        "eth:0x19df42E085e2c3fC4497172E412057F54D9f013E"
      values.espressoTEEVerifier:
-        "0x64189bd57B1b281C9EC3f5295B75797ddcB1572c"
+        "eth:0x64189bd57B1b281C9EC3f5295B75797ddcB1572c"
      values.reader4844:
-        "0x988d097EcB1d416ff9b0f2E4D8cEC4661F9E1871"
+        "eth:0x988d097EcB1d416ff9b0f2E4D8cEC4661F9E1871"
      values.rollup:
-        "0x28293c7855797B0441000EF144119727f3cBCA9B"
+        "eth:0x28293c7855797B0441000EF144119727f3cBCA9B"
      implementationNames.0x8045B2aa6b823CbA8f99ef3D3404F711619d3473:
-        "TransparentUpgradeableProxy"
      implementationNames.0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134:
-        "SequencerInbox"
      implementationNames.eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134:
+        "SequencerInbox"
    }
```

```diff
    contract QuoteVerifier (0x816ADa3B63F3c643fb04152eA32B58Db89aadd89) {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (eth:0xe20C4d54afBbea5123728d5b7dAcD9CB3c65C39a), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      address:
-        "0x816ADa3B63F3c643fb04152eA32B58Db89aadd89"
+        "eth:0x816ADa3B63F3c643fb04152eA32B58Db89aadd89"
      description:
-        "The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (0xe20C4d54afBbea5123728d5b7dAcD9CB3c65C39a), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified."
+        "The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (eth:0xe20C4d54afBbea5123728d5b7dAcD9CB3c65C39a), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified."
      values.P256_VERIFIER:
-        "0xc2b78104907F722DABAc4C69f826a522B2754De4"
+        "eth:0xc2b78104907F722DABAc4C69f826a522B2754De4"
      values.pccsRouter:
-        "0xe20C4d54afBbea5123728d5b7dAcD9CB3c65C39a"
+        "eth:0xe20C4d54afBbea5123728d5b7dAcD9CB3c65C39a"
      implementationNames.0x816ADa3B63F3c643fb04152eA32B58Db89aadd89:
-        "V3QuoteVerifier"
      implementationNames.eth:0x816ADa3B63F3c643fb04152eA32B58Db89aadd89:
+        "V3QuoteVerifier"
    }
```

```diff
    contract ValidatorUtils (0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1) {
    +++ description: This contract implements view only utilities for validators.
      address:
-        "0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1"
+        "eth:0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1"
      implementationNames.0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1:
-        "ValidatorUtils"
      implementationNames.eth:0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1:
+        "ValidatorUtils"
    }
```

```diff
    EOA  (0xb004d94314a34627C09E4b8f83D9E7420d99BbFC) {
    +++ description: None
      address:
-        "0xb004d94314a34627C09E4b8f83D9E7420d99BbFC"
+        "eth:0xb004d94314a34627C09E4b8f83D9E7420d99BbFC"
    }
```

```diff
    contract ChallengeManager (0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      address:
-        "0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C"
+        "eth:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C"
      values.$admin:
-        "0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      values.$implementation:
-        "0xE97d5ae76694836D2e016D80469B45D7aFb2ebaB"
+        "eth:0xE97d5ae76694836D2e016D80469B45D7aFb2ebaB"
      values.$pastUpgrades.0.2.0:
-        "0xE97d5ae76694836D2e016D80469B45D7aFb2ebaB"
+        "eth:0xE97d5ae76694836D2e016D80469B45D7aFb2ebaB"
      values.bridge:
-        "0x19df42E085e2c3fC4497172E412057F54D9f013E"
+        "eth:0x19df42E085e2c3fC4497172E412057F54D9f013E"
      values.osp:
-        "0x5F8FE936F629AF71e7af6C7844692f98019d6163"
+        "eth:0x5F8FE936F629AF71e7af6C7844692f98019d6163"
      values.resultReceiver:
-        "0x28293c7855797B0441000EF144119727f3cBCA9B"
+        "eth:0x28293c7855797B0441000EF144119727f3cBCA9B"
      values.sequencerInbox:
-        "0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
+        "eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
      implementationNames.0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C:
-        "TransparentUpgradeableProxy"
      implementationNames.0xE97d5ae76694836D2e016D80469B45D7aFb2ebaB:
-        "ChallengeManager"
      implementationNames.eth:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xE97d5ae76694836D2e016D80469B45D7aFb2ebaB:
+        "ChallengeManager"
    }
```

```diff
    EOA  (0xbf853295743511e8DC5F03809d209C33fC136d24) {
    +++ description: None
      address:
-        "0xbf853295743511e8DC5F03809d209C33fC136d24"
+        "eth:0xbf853295743511e8DC5F03809d209C33fC136d24"
    }
```

```diff
    EOA  (0xC5dD640885cE582464e2fCa7b169581417822e6C) {
    +++ description: None
      address:
-        "0xC5dD640885cE582464e2fCa7b169581417822e6C"
+        "eth:0xC5dD640885cE582464e2fCa7b169581417822e6C"
    }
```

```diff
    EOA  (0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9) {
    +++ description: None
      address:
-        "0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
+        "eth:0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
    }
```

```diff
    contract OneStepProverHostIo (0xd79fd59b73c814D9607aB93C4A1aDCea06F91692) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xd79fd59b73c814D9607aB93C4A1aDCea06F91692"
+        "eth:0xd79fd59b73c814D9607aB93C4A1aDCea06F91692"
      implementationNames.0xd79fd59b73c814D9607aB93C4A1aDCea06F91692:
-        "OneStepProverHostIo"
      implementationNames.eth:0xd79fd59b73c814D9607aB93C4A1aDCea06F91692:
+        "OneStepProverHostIo"
    }
```

```diff
    EOA  (0xDA8E38FEf4d5cF1997061e51945775a393E4965B) {
    +++ description: None
      address:
-        "0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
+        "eth:0xDA8E38FEf4d5cF1997061e51945775a393E4965B"
    }
```

```diff
    EOA  (0xef6Ef32bcC96B9D94f50A51A42dB4825D6337780) {
    +++ description: None
      address:
-        "0xef6Ef32bcC96B9D94f50A51A42dB4825D6337780"
+        "eth:0xef6Ef32bcC96B9D94f50A51A42dB4825D6337780"
    }
```

```diff
    contract ProxyAdmin (0xF025D25aE360D0D33a275dF74863CCc6600E6f8E) {
    +++ description: None
      address:
-        "0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      values.owner:
-        "0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      implementationNames.0xF025D25aE360D0D33a275dF74863CCc6600E6f8E:
-        "ProxyAdmin"
      implementationNames.eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E:
+        "ProxyAdmin"
    }
```

```diff
    contract OneStepProverMemory (0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f"
+        "eth:0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f"
      implementationNames.0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f:
-        "OneStepProverMemory"
      implementationNames.eth:0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f:
+        "OneStepProverMemory"
    }
```

```diff
    contract OneStepProverMath (0xFe53F58bAd7B83B01C47CC86471507911263ac91) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xFe53F58bAd7B83B01C47CC86471507911263ac91"
+        "eth:0xFe53F58bAd7B83B01C47CC86471507911263ac91"
      implementationNames.0xFe53F58bAd7B83B01C47CC86471507911263ac91:
-        "OneStepProverMath"
      implementationNames.eth:0xFe53F58bAd7B83B01C47CC86471507911263ac91:
+        "OneStepProverMath"
    }
```

```diff
    contract OneStepProver0 (0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69"
+        "eth:0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69"
      implementationNames.0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69:
-        "OneStepProver0"
      implementationNames.eth:0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69:
+        "OneStepProver0"
    }
```

```diff
+   Status: CREATED
    contract Inbox (0x010aDE5d8F9DC340531140802438798C189c36E0)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract Outbox (0x190C720892d0786BF75B77B4acD21c726ea8FDEd)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract Bridge (0x19df42E085e2c3fC4497172E412057F54D9f013E)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract RollupProxy (0x28293c7855797B0441000EF144119727f3cBCA9B)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x5F8FE936F629AF71e7af6C7844692f98019d6163)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract EspressoTEEVerifier (0x64189bd57B1b281C9EC3f5295B75797ddcB1572c)
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x7c4e8195FB560D1557C52f051dCdA4724a2894b3)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0x8045B2aa6b823CbA8f99ef3D3404F711619d3473)
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract QuoteVerifier (0x816ADa3B63F3c643fb04152eA32B58Db89aadd89)
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (eth:0xe20C4d54afBbea5123728d5b7dAcD9CB3c65C39a), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0xd79fd59b73c814D9607aB93C4A1aDCea06F91692)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xF025D25aE360D0D33a275dF74863CCc6600E6f8E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xFe53F58bAd7B83B01C47CC86471507911263ac91)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

Generated with discovered.json: 0x8f2cf33e064c742833cba4879927aa04745b0a6f

# Diff at Fri, 04 Jul 2025 12:18:52 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22779991
- current block number: 22779991

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22779991 (main branch discovery), not current.

```diff
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      receivedPermissions.0.from:
-        "ethereum:0x28293c7855797B0441000EF144119727f3cBCA9B"
+        "eth:0x28293c7855797B0441000EF144119727f3cBCA9B"
      receivedPermissions.1.via.1.address:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      receivedPermissions.1.via.0.address:
-        "ethereum:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      receivedPermissions.1.from:
-        "ethereum:0x010aDE5d8F9DC340531140802438798C189c36E0"
+        "eth:0x010aDE5d8F9DC340531140802438798C189c36E0"
      receivedPermissions.2.via.1.address:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      receivedPermissions.2.via.0.address:
-        "ethereum:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      receivedPermissions.2.from:
-        "ethereum:0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
+        "eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
      receivedPermissions.3.via.1.address:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      receivedPermissions.3.via.0.address:
-        "ethereum:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      receivedPermissions.3.from:
-        "ethereum:0x19df42E085e2c3fC4497172E412057F54D9f013E"
+        "eth:0x19df42E085e2c3fC4497172E412057F54D9f013E"
      receivedPermissions.4.via.1.address:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      receivedPermissions.4.via.0.address:
-        "ethereum:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      receivedPermissions.4.from:
-        "ethereum:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
+        "eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      receivedPermissions.5.from:
-        "ethereum:0x28293c7855797B0441000EF144119727f3cBCA9B"
+        "eth:0x28293c7855797B0441000EF144119727f3cBCA9B"
      receivedPermissions.6.via.1.address:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      receivedPermissions.6.via.0.address:
-        "ethereum:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      receivedPermissions.6.from:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      receivedPermissions.7.via.1.address:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      receivedPermissions.7.via.0.address:
-        "ethereum:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      receivedPermissions.7.from:
-        "ethereum:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
+        "eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
      receivedPermissions.8.via.1.address:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      receivedPermissions.8.via.0.address:
-        "ethereum:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      receivedPermissions.8.from:
-        "ethereum:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C"
+        "eth:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
    }
```

```diff
    contract UpgradeExecutor (0x7c4e8195FB560D1557C52f051dCdA4724a2894b3) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.0.from:
-        "ethereum:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
+        "eth:0xF025D25aE360D0D33a275dF74863CCc6600E6f8E"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x28293c7855797B0441000EF144119727f3cBCA9B"
+        "eth:0x28293c7855797B0441000EF144119727f3cBCA9B"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x28293c7855797B0441000EF144119727f3cBCA9B"
+        "eth:0x28293c7855797B0441000EF144119727f3cBCA9B"
    }
```

```diff
    EOA  (0xC5dD640885cE582464e2fCa7b169581417822e6C) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
+        "eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
      receivedPermissions.1.from:
-        "ethereum:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
+        "eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
    }
```

```diff
    EOA  (0xef6Ef32bcC96B9D94f50A51A42dB4825D6337780) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x28293c7855797B0441000EF144119727f3cBCA9B"
+        "eth:0x28293c7855797B0441000EF144119727f3cBCA9B"
    }
```

```diff
    contract ProxyAdmin (0xF025D25aE360D0D33a275dF74863CCc6600E6f8E) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x010aDE5d8F9DC340531140802438798C189c36E0"
+        "eth:0x010aDE5d8F9DC340531140802438798C189c36E0"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
+        "eth:0x190C720892d0786BF75B77B4acD21c726ea8FDEd"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x19df42E085e2c3fC4497172E412057F54D9f013E"
+        "eth:0x19df42E085e2c3fC4497172E412057F54D9f013E"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
+        "eth:0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
+        "eth:0x7c4e8195FB560D1557C52f051dCdA4724a2894b3"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
+        "eth:0x8045B2aa6b823CbA8f99ef3D3404F711619d3473"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C"
+        "eth:0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C"
    }
```

Generated with discovered.json: 0x6b05dfaf4d603392a19d51bf0c0f68ddfc6c6df5

# Diff at Wed, 25 Jun 2025 07:34:45 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4bade41aedf0f9269688f2c05f04d2992bb2ca38 block: 22665848
- current block number: 22779991

## Description

mrenclave changes: hash of enclave's code and initial data.

## Watched changes

```diff
    contract EspressoTEEVerifier (0x64189bd57B1b281C9EC3f5295B75797ddcB1572c) {
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
+++ description: Identifier of the TEE code used (hash of enclave's code and initial data).
      values.mrEnclaves.2:
+        "0x1e4d5d3272ba669d22fe4d06d004df616172fb6425946dcf7dc39a031f91018f"
    }
```

Generated with discovered.json: 0xaee4bf132045c9c55658511cf483a8464e088fa2

# Diff at Wed, 18 Jun 2025 12:22:22 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 22665848
- current block number: 22665848

## Description

config: wasmmoduleroot map updated.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22665848 (main branch discovery), not current.

```diff
    contract RollupProxy (0x28293c7855797B0441000EF144119727f3cBCA9B) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a:
+        "ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x735cbcc29e932a0a4fade8af5a5e90c2b0eafa78

# Diff at Mon, 09 Jun 2025 08:58:35 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7cc006dadcc55e6cce3be3eb03d491835943fb43 block: 22623572
- current block number: 22665848

## Description

New MrEnclave (code /init data on the TEE changed).

## Watched changes

```diff
    contract EspressoTEEVerifier (0x64189bd57B1b281C9EC3f5295B75797ddcB1572c) {
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
+++ description: Identifier of the TEE code used (hash of enclave's code and initial data).
      values.mrEnclaves.1:
+        "0x7479bcebe47fb96bc3246fc30363eb438316736c49225b77667e6bdb961c0177"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22623572 (main branch discovery), not current.

```diff
    contract EspressoTEEVerifier (0x64189bd57B1b281C9EC3f5295B75797ddcB1572c) {
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
      fieldMeta:
+        {"mrEnclaves":{"description":"Identifier of the TEE code used (hash of enclave's code and initial data)."},"mrSigners":{"description":"Hash of the signer's public key (who signed the code running on the TEE)."}}
    }
```

Generated with discovered.json: 0x472d524045dc782d30bd1e31419a1954850c0c72

# Diff at Tue, 03 Jun 2025 11:45:52 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 22623572

## Description

initial discovery of an orbit stack chain with espresso sequencing and anytrust DA.

## Initial discovery

```diff
+   Status: CREATED
    contract Inbox (0x010aDE5d8F9DC340531140802438798C189c36E0)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract Outbox (0x190C720892d0786BF75B77B4acD21c726ea8FDEd)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract Bridge (0x19df42E085e2c3fC4497172E412057F54D9f013E)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0x269F6f6FC8177a5A8c475AE0e2487508634EC8Ed)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract RollupProxy (0x28293c7855797B0441000EF144119727f3cBCA9B)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x5F8FE936F629AF71e7af6C7844692f98019d6163)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract EspressoTEEVerifier (0x64189bd57B1b281C9EC3f5295B75797ddcB1572c)
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x7c4e8195FB560D1557C52f051dCdA4724a2894b3)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0x8045B2aa6b823CbA8f99ef3D3404F711619d3473)
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract QuoteVerifier (0x816ADa3B63F3c643fb04152eA32B58Db89aadd89)
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (0xe20C4d54afBbea5123728d5b7dAcD9CB3c65C39a), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0xA79305c7D5Ad6F8AF0292c863957a2488F13f0d1)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0xB9B007aE55B81dd1498Bc500a54ad9Ae53234c9C)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0xd79fd59b73c814D9607aB93C4A1aDCea06F91692)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xF025D25aE360D0D33a275dF74863CCc6600E6f8E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xf6a307A5868eB9c4a00F5efbD1EF8462AC63783f)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xFe53F58bAd7B83B01C47CC86471507911263ac91)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0xFe95b1f7cf7D7D14E9e38dEE0EFE1c9D3AaA3e69)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

