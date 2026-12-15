Generated with discovered.json: 0xa2fd89c6317870b20ec18eed63b324c3dceb3082

# Diff at Mon, 14 Dec 2026 17:54:03 GMT:

- id: 8696fe42
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1792751506
- current timestamp: 1792751506

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks (including HypernativeGuard discovery via $safeGuard on adi and paradex).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792751506 (main branch discovery), not current.

```diff
    contract ERC20PeggedToken (eth:0x056fD0A3eD85c6ae1Ec1c398B33581951Ed4b090) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0xF0052301Ea5c5135154355712E03dCdE35E2B793"]
    }
```

```diff
    contract Blacklist (eth:0x05C5d46a5e6f92fB9CdA9A8b03E4440A175D1484) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0xB9E397C9506F71590be1f24da3f219bedE38b845"]
    }
```

```diff
    contract FluentRollup (eth:0x1cF53Fd9CD0b713be29F2b41cA17A943f138727f) [fluent/FluentRollup] {
    +++ description: Core Fluent rollup contract. Sequencers commit batch roots and EIP-4844 blob hashes; an AWS Nitro Enclave preconfirms each batch via a signature whose key is bound to a PCR0 measurement verified by SP1; participants holding CHALLENGER_ROLE can dispute and the prover resolves disputes with SP1 ZK proofs; batches finalize after a block-count delay or immediately once all blocks are proven.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0xF6ad498c8B9bfbD2F26EcD9665aC71d9032245c1"]
    }
```

```diff
    contract NitroVerifier (eth:0x207FBb4AC5227Ab598B8072BdC1E150dF687AC5B) [fluent/NitroVerifier] {
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
      values.$bytecodeAddresses:
+        ["eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B"]
    }
```

```diff
    contract FluentMultisig (eth:0x33C0B99F3210a9578d81d5B13dEC03160F58ff11) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract FastWithdrawalList (eth:0x3eFc3c84ecf259Da36E33692f2a107A0AB88D30E) [fluent/FastWithdrawalList] {
    +++ description: Per-token rate-limit registry for the optimistic (preconfirmed) fast-withdrawal path. Enforces hourly and daily caps using rolling windows keyed by block timestamp; related tokens (e.g. ETH and WETH) can be aliased to a shared bucket to prevent cap evasion.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x94F068ee9A23F3F883bdE060502a46E9C4EeAb25"]
    }
```

```diff
    contract FluentTimeLock (eth:0x7846C001835d889A29ba659f67A5B7ac98E73bF4) [fluent/FluentTimeLock] {
    +++ description: OpenZeppelin TimelockController used to delay privileged operations. PROPOSER_ROLE schedules calls; the configured minimum delay must elapse before EXECUTOR_ROLE can execute them; CANCELLER_ROLE can drop scheduled calls.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract NativeGateway (eth:0x8976Ca4E0c8467097Da675399fB7DB454a1b56dd) [fluent/NativeGateway] {
    +++ description: L1 entry point for ETH deposits into Fluent. Forwards ETH to L1FluentBridge for actual escrow custody and emits the corresponding bridge message. UUPS-upgradeable; upgrades are gated by the contract owner.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x025f11FedA181E2Ba63bb86536DD987E0769f586"]
    }
```

```diff
    contract L1FluentBridge (eth:0x9CAcf613fC29015893728563f423fD26dCdB8Ddc) [fluent/L1FluentBridge] {
    +++ description: Bridge core for Fluent. Routes deposits from L1 gateways into a FIFO queue consumed by the sequencer, and lets anyone process L2->L1 messages with two Merkle proofs against a preconfirmed or finalized batch root. Custodies bridged ETH on L1 (gateways forward ETH here on deposit). UUPS-upgradeable; upgrades and gateway-whitelist / oracle / pause changes are gated by DEFAULT_ADMIN_ROLE.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0xF67255be817061139C9DeeA757f7276916cBF849"]
    }
```

```diff
    contract UpgradeableBeacon (eth:0xdD283a04cc711aB9c08d79e665835821BEef710B) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x056fD0A3eD85c6ae1Ec1c398B33581951Ed4b090. Beacon proxy contracts pointing to this beacon will all use its implementation.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ERC20TokenFactory (eth:0xF6d49E874Cb64b8ee56D6F99BD340134B30AB225) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0xeDB323c7406d534B301355913717EC0B2F7b350d"]
    }
```

```diff
    contract ERC20Gateway (eth:0xFD4C62647A34FF6d6802092F5fbe176099223B61) [fluent/ERC20Gateway] {
    +++ description: L1 entry point for ERC-20 deposits into Fluent. Custodies ERC-20 tokens directly on L1 and emits the corresponding bridge message; on the L2 side the canonical pegged token is minted via the ERC20TokenFactory. UUPS-upgradeable; upgrades are gated by the contract owner.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x81e1158368bD28Cc6E8380852087a9512A9670fB"]
    }
```

```diff
    contract NitroVerifier (eth:0xFdB04b67ecD8352bA3885F66fFfddf1f5f25292F) [fluent/NitroVerifier] {
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
      values.$bytecodeAddresses:
+        ["eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B"]
    }
```

Generated with discovered.json: 0x806ee1d7f42b8979567778d726f8d00b97992bba

# Diff at Mon, 07 Dec 2026 10:10:43 GMT:

- id: 9c1f7afe
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1792751506
- current timestamp: 1792751506

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792751506 (main branch discovery), not current.

```diff
    contract NitroVerifier (eth:0x207FBb4AC5227Ab598B8072BdC1E150dF687AC5B) [fluent/NitroVerifier] {
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract FluentMultisig (eth:0x33C0B99F3210a9578d81d5B13dEC03160F58ff11) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract NitroVerifier (eth:0xFdB04b67ecD8352bA3885F66fFfddf1f5f25292F) [fluent/NitroVerifier] {
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x60f27aeff17f530bbf1321fc44deaa4c7cb2606a

# Diff at Tue, 03 Nov 2026 11:22:18 GMT:

- id: 59fd0e45
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@fc159c853c5f8d531c99eea56f0d0e8595b6625f block: 1792751506
- current timestamp: 1792751506

## Description

Flattener now keeps contracts whose bytecode is read with type(C).creationCode instead of turning them into interfaces. Only source hashes and flat files change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792751506 (main branch discovery), not current.

```diff
    contract ERC20TokenFactory (eth:0xF6d49E874Cb64b8ee56D6F99BD340134B30AB225) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0x45b490e7750475c1972ebf94ceb72dc1ba853862cfeb57ccdca8c329c87e29d2"
+        "0xe08e520a09a3a6d0f45f328d1a6fce54e9bc3f4714c501fd4b8dd3877e144142"
    }
```

```diff
    contract ERC20Gateway (eth:0xFD4C62647A34FF6d6802092F5fbe176099223B61) [fluent/ERC20Gateway] {
    +++ description: L1 entry point for ERC-20 deposits into Fluent. Custodies ERC-20 tokens directly on L1 and emits the corresponding bridge message; on the L2 side the canonical pegged token is minted via the ERC20TokenFactory. UUPS-upgradeable; upgrades are gated by the contract owner.
      sourceHashes.1:
-        "0x75765e6ca5a359f6ea9c2c65faa01bb0fd2d6e5c3c171b1b016161b01542ea27"
+        "0xcdfc5e39c72221b6c82946c620b4231785b6fa983765ebdbb6c79a3cfe277da7"
    }
```

Generated with discovered.json: 0xd112149cf6472fafbea92d8d540fc481f0c52172

# Diff at Fri, 23 Oct 2026 10:32:48 GMT:

- id: 628e5140
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@e5da6875dac4af99f827db5faa99b87f99ca760f block: 1790592672
- current timestamp: 1792751506

## Description

Upgraded TEE verification SP1 program to v1.0.9, program hash reproduced.

## Watched changes

```diff
    contract NitroVerifier (eth:0xFdB04b67ecD8352bA3885F66fFfddf1f5f25292F) [fluent/NitroVerifier] {
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
      values.getProgramVKey:
-        "0x00f291835495d0af627923c963f18395bb9a7e6783b694497460f757866ea34b"
+        "0x0031cd16db870b6b18b417b17a976071016ad8b7c134a914f24d300f618ce157"
    }
```

Generated with discovered.json: 0xcdccbd5450a05a828d2b1785987090c04b1db3e0

# Diff at Fri, 16 Oct 2026 05:36:49 GMT:

- id: d52293ce
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1790592672
- current timestamp: 1790592672

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790592672 (main branch discovery), not current.

```diff
    contract UpgradeableBeacon (eth:0xdD283a04cc711aB9c08d79e665835821BEef710B) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x056fD0A3eD85c6ae1Ec1c398B33581951Ed4b090. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0x2d2894cc642b320eee2b15e6bb6f51cf502aba07

# Diff at Mon, 28 Sep 2026 13:34:25 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@fbb62178514657dac087ecb2d9e8937daa7f4e31 block: 1788432124
- current timestamp: 1790592672

## Description

Upgraded TEE verification SP1 program to v1.0.7, program hash reproduced.

## Watched changes

```diff
    contract NitroVerifier (eth:0xFdB04b67ecD8352bA3885F66fFfddf1f5f25292F) [fluent/NitroVerifier] {
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
      values.getProgramVKey:
-        "0x00022b9b7769bd21b7bc4171ba458ffc80b46cab6f5fbd5629fa2d873df676fc"
+        "0x00f291835495d0af627923c963f18395bb9a7e6783b694497460f757866ea34b"
    }
```

Generated with discovered.json: 0x669305c8a92447cd9c1e43a9d547421b09da1b34

# Diff at Fri, 25 Sep 2026 12:12:21 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c54798b83fbfc4919dbd395e330e0bc4be5f7f26 block: 1788432124
- current timestamp: 1788432124

## Description

Replace naive config merge with explicit assignment

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788432124 (main branch discovery), not current.

```diff
    contract UpgradeableBeacon (eth:0xdD283a04cc711aB9c08d79e665835821BEef710B) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x056fD0A3eD85c6ae1Ec1c398B33581951Ed4b090. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xa6df8c418c1f8967e6c9f9cdc805f0f77056dddf

# Diff at Mon, 21 Sep 2026 07:13:40 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cb454ea5283bcf30e392f86e07ac240d516636b4 block: 1788432124
- current timestamp: 1788432124

## Description

ossification re-review: pause-role holders are identity, not mechanism (HIGH -> MEDIUM)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788432124 (main branch discovery), not current.

```diff
    contract UpgradeableBeacon (eth:0xdD283a04cc711aB9c08d79e665835821BEef710B) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x056fD0A3eD85c6ae1Ec1c398B33581951Ed4b090. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x9532ac328224caa88c82c5f509e88231fea1c7ba

# Diff at Mon, 07 Sep 2026 08:37:46 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@25578f132c6c06c4de07ab98ad602d8239829c04 block: 1788432124
- current timestamp: 1788432124

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788432124 (main branch discovery), not current.

```diff
    external contract (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"},{"permission":"interact","from":"eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"}]
    }
```

Generated with discovered.json: 0x14103510bcda0987e4d2ed3427166160f69656fb

# Diff at Thu, 03 Sep 2026 10:43:06 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@9f7b07492346f74d16743dd75dd367045293d930 block: 1787738150
- current timestamp: 1788432124

## Description

Upgraded TEE verification SP1 program to v1.0.6, program hash reproduced.

## Watched changes

```diff
    contract NitroVerifier (eth:0xFdB04b67ecD8352bA3885F66fFfddf1f5f25292F) [fluent/NitroVerifier] {
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
      values.getProgramVKey:
-        "0x00637b56bd0f68aa55fa7128386e6a61a73df18a3d7a50a47c8c02d672346915"
+        "0x00022b9b7769bd21b7bc4171ba458ffc80b46cab6f5fbd5629fa2d873df676fc"
    }
```

Generated with discovered.json: 0xbf3b8920c47a32329e350323e85d0744aa8ab7d3

# Diff at Thu, 27 Aug 2026 08:52:46 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fe0597dfc044814c2211715fa77b5f9f3ec22e2a block: 1787738150
- current timestamp: 1787738150

## Description

Add HIGH severity to beacon implementation in global/UpgradeableBeacon template (no value changes).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787738150 (main branch discovery), not current.

```diff
    contract UpgradeableBeacon (eth:0xdD283a04cc711aB9c08d79e665835821BEef710B) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x056fD0A3eD85c6ae1Ec1c398B33581951Ed4b090. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta:
+        {"implementation":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x73136e41c34c81975853f0e99cbc7387702f0f4f

# Diff at Wed, 26 Aug 2026 09:56:52 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@00448b8c7fc6d3a3b8b155e386f5ffa195696a81 block: 1784884231
- current timestamp: 1787738150

## Description

Upgraded TEE verification SP1 program, program hash reproduced.

## Watched changes

```diff
    contract NitroVerifier (eth:0xFdB04b67ecD8352bA3885F66fFfddf1f5f25292F) [fluent/NitroVerifier] {
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
      values.getProgramVKey:
-        "0x00e726560b91ff68e7e232d79536f4a8fb951f1f0197f97f7377b3f21e7e641e"
+        "0x00637b56bd0f68aa55fa7128386e6a61a73df18a3d7a50a47c8c02d672346915"
    }
```

Generated with discovered.json: 0x2996eac49f580b11fbe2de42e52b69b13d3060f8

# Diff at Thu, 30 Jul 2026 11:25:53 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@582e1a34fd1cba95db9957343b373cd84374dd99 block: 1784884231
- current timestamp: 1784884231

## Description

Make shared-sp1 use entrypoints and rediscover

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784884231 (main branch discovery), not current.

```diff
    reference SP1VerifierGateway (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B) {
    +++ description: None
      type:
-        "Contract"
+        "Reference"
      template:
-        "succinct/SP1VerifierGateway"
      sourceHashes:
-        ["0xf67f0dc1760fe9589909a16bfef47f76d6dfa71427e034d759a3d8da88a42645"]
      proxyType:
-        "immutable"
      description:
-        "This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract."
      deployerAddress:
-        "eth:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
      sinceTimestamp:
-        1730486951
      sinceBlock:
-        21094694
      values:
-        {"$immutable":true,"activeVerifiers":[{"selector":"0xa4594c59","verifier":"eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5"},{"selector":"0x0e78f4db","verifier":"eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508"},{"selector":"0x4388a21c","verifier":"eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2"}],"allVerifiers":[{"selector":"0x09069090","verifier":"eth:0xE780809121774D06aD9B0EEeC620fF4B3913Ced1"},{"selector":"0x11b6a09d","verifier":"eth:0xa27A057CAb1a4798c6242F6eE5b2416B7Cd45E5D"},{"selector":"0xa4594c59","verifier":"eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5"},{"selector":"0x0e78f4db","verifier":"eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508"},{"selector":"0x4388a21c","verifier":"eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2"}],"owner":"eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"}
      fieldMeta:
-        {"activeVerifiers":{"description":"Verifiers that are routed to by their selector and not frozen."},"allVerifiers":{"description":"All verifiers that were ever routed to by this gateway."}}
      targetType:
+        "Contract"
      targetProject:
+        "shared-sp1"
    }
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
```

```diff
-   Status: DELETED
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe]
    +++ description: None
```

Generated with discovered.json: 0x22dc460d65154a0b771b5244640de3634b0ff645

# Diff at Mon, 27 Jul 2026 15:26:08 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@eb7eedf8fcfcefaf8536d9aec4c193caa20949d5 block: 1784884231
- current timestamp: 1784884231

## Description

Config related: new template match.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784884231 (main branch discovery), not current.

```diff
    contract UpgradeableBeacon (eth:0xdD283a04cc711aB9c08d79e665835821BEef710B) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x056fD0A3eD85c6ae1Ec1c398B33581951Ed4b090. Beacon proxy contracts pointing to this beacon will all use its implementation.
      template:
+        "global/UpgradeableBeacon"
      description:
+        "A beacon with an upgradeable implementation currently set as eth:0x056fD0A3eD85c6ae1Ec1c398B33581951Ed4b090. Beacon proxy contracts pointing to this beacon will all use its implementation."
    }
```

```diff
    contract ERC20TokenFactory (eth:0xF6d49E874Cb64b8ee56D6F99BD340134B30AB225) [N/A] {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xdD283a04cc711aB9c08d79e665835821BEef710B","description":"change the beacon implementation.","role":".owner"}]
    }
```

Generated with discovered.json: 0x7bd2d9efc5770d3dc63fbf9e415f775cbf90cf19

# Diff at Fri, 24 Jul 2026 09:11:37 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@e4bae6c708e972febd09837213f50ce9cdf09201 block: 1782901376
- current timestamp: 1784884231

## Description

Upgraded TEE verification SP1 program, program hash reproduced.

## Watched changes

```diff
    contract NitroVerifier (eth:0xFdB04b67ecD8352bA3885F66fFfddf1f5f25292F) [fluent/NitroVerifier] {
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
      values.getProgramVKey:
-        "0x00fb9ae7af3b4852bd4524789cb15dbf188ee47b1d3838bdd39062821c6182e6"
+        "0x00e726560b91ff68e7e232d79536f4a8fb951f1f0197f97f7377b3f21e7e641e"
    }
```

Generated with discovered.json: 0x00aa16fb1067501e68e21d2cd8542ad42955a2ea

# Diff at Wed, 01 Jul 2026 10:23:59 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@ddc641881a6870ab0c9e9ee1c517ed9eb73306bc block: 1782384456
- current timestamp: 1782901376

## Description

Updated Fluent TEE program attestation verifier SP1 program to v1.0.3. Regenerated from sources.

## Watched changes

```diff
    contract NitroVerifier (eth:0xFdB04b67ecD8352bA3885F66fFfddf1f5f25292F) [fluent/NitroVerifier] {
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
      values.getProgramVKey:
-        "0x0085924e73e2b0d0e2626c592825fe092d3cfb63b108757965b2a6c06c8c311b"
+        "0x00fb9ae7af3b4852bd4524789cb15dbf188ee47b1d3838bdd39062821c6182e6"
    }
```

Generated with discovered.json: 0x9e89818bde3567af20dc52741c5b1f1fae3a1d21

# Diff at Tue, 09 Jun 2026 12:43:33 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780653849
- current timestamp: 1780653849

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780653849 (main branch discovery), not current.

```diff
    EOA FluentAdminEOA (eth:0x9ec3f0d76A6d3847d86374c791C6E170CAd9518D) {
    +++ description: None
      receivedPermissions.1.permission:
-        "propose"
+        "interact"
    }
```

```diff
    EOA FluentProverEOA (eth:0xB9E6f78a0F35F96b806D0359AbB251117aCe255C) {
    +++ description: None
      receivedPermissions.0.permission:
-        "validate"
+        "interact"
    }
```

```diff
    EOA FluentEnclaveAttesterEOA (eth:0xef9Dc1F87BAA090a35B985DAad9c8096440F2012) {
    +++ description: None
      receivedPermissions.0.permission:
-        "fastconfirm"
+        "interact"
    }
```

```diff
    EOA FluentSequencerEOA (eth:0xFd58Bc438d910088C413b889Eaa0aded5C0d1c26) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0x1b7b5494de277dc6ffcba400e196521568ca4bb0

# Diff at Fri, 05 Jun 2026 10:05:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1778589577
- current timestamp: 1780653849

## Description

L1FluentBridge implementation swapped by FluentMultisig on 2026-05-20: `0x047A…C227` → `0xF67255…F849` ([diff](https://disco.l2beat.com/diff/eth:0x047AaDf25df7D17bB5B6b1FF31cecD1E4973C227/eth:0xF67255be817061139C9DeeA757f7276916cBF849)). Key changes:

- `receiveMessageWithProof` is now **permissionless** — the `onlyRole(RELAYER_ROLE)` gate was removed, so anyone can relay an L2→L1 message from a preconfirmed or finalized batch. `RELAYER_ROLE` no longer gates the live L1 receive path.
- Message execution gas is now bounded by `executeGasLimit` instead of `gasleft()` (`_receiveMessage(getExecuteGasLimit(), …)`); the configured limit changed 5000 → 550000, and a `ReceivedMessage(hash, success, data)` event is emitted.
- Bare ETH transfers to the bridge are rejected — the `receive() external payable {}` fallback was deleted, so ETH must go through `NativeGateway`.
- `_beforeReceiveMessage` hook gains a `bytes32 messageHash` parameter (propagated through `receiveMessageWithProof` and `receiveFailedMessage`).
- `registerGateway` now requires the target to be a contract and rejects double-registration; `unregisterGateway` rejects unknown addresses.
- `rollbackMessageWithProof` still reverts `NOT_IMPLEMENTED`.

## Watched changes

```diff
    contract L1FluentBridge (eth:0x9CAcf613fC29015893728563f423fD26dCdB8Ddc) [fluent/L1FluentBridge] {
    +++ description: Bridge core for Fluent. Routes deposits from L1 gateways into a FIFO queue consumed by the sequencer, and lets anyone process L2->L1 messages with two Merkle proofs against a preconfirmed or finalized batch root. Custodies bridged ETH on L1 (gateways forward ETH here on deposit). UUPS-upgradeable; upgrades and gateway-whitelist / oracle / pause changes are gated by DEFAULT_ADMIN_ROLE.
      sourceHashes.1:
-        "0x7bda96bf482f46806c7ec01435c28a85aa1cac36fddebecc38ed1b28e23ebc12"
+        "0x73f59c197fe2e902ffd1c1e9ee49d52d05e0df7bf001e7e56cc3d82339a457ea"
      values.$implementation:
-        "eth:0x047AaDf25df7D17bB5B6b1FF31cecD1E4973C227"
+        "eth:0xF67255be817061139C9DeeA757f7276916cBF849"
      values.$pastUpgrades.6:
+        ["2026-05-20T15:00:23.000Z","0x5683f1be2880db1238db0cafc17623f895de685541543b5fd577efdfec53429c",["eth:0xF67255be817061139C9DeeA757f7276916cBF849"]]
      values.$upgradeCount:
-        6
+        7
      implementationNames.eth:0x047AaDf25df7D17bB5B6b1FF31cecD1E4973C227:
-        "L1FluentBridge"
      implementationNames.eth:0xF67255be817061139C9DeeA757f7276916cBF849:
+        "L1FluentBridge"
    }
```

## Source code changes

```diff
.../L1FluentBridge/L1FluentBridge.sol              | 471 ++++++++++++++-------
 1 file changed, 319 insertions(+), 152 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778589577 (main branch discovery), not current.

```diff
    EOA  (eth:0x4A0e88275dC08a15Bad0d12e7805574Ca0853A48) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"relay","from":"eth:0x9CAcf613fC29015893728563f423fD26dCdB8Ddc","description":"deliver L2->L1 messages on L1 via receiveMessageWithProof; this is the only entry point for first-time delivery, so user withdrawals progress only when a holder of this role acts (failed-execution retries via receiveFailedMessage are permissionless once a message has been delivered at least once).","role":".relayerAC"}]
    }
```

```diff
    contract SP1Verifier (eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      template:
+        "succinct/SP1Verifier"
      description:
+        "Verifier contract for SP1 proofs (v6.0.0)."
    }
```

```diff
    contract L1FluentBridge (eth:0x9CAcf613fC29015893728563f423fD26dCdB8Ddc) [fluent/L1FluentBridge] {
    +++ description: Bridge core for Fluent. Routes deposits from L1 gateways into a FIFO queue consumed by the sequencer, and lets anyone process L2->L1 messages with two Merkle proofs against a preconfirmed or finalized batch root. Custodies bridged ETH on L1 (gateways forward ETH here on deposit). UUPS-upgradeable; upgrades and gateway-whitelist / oracle / pause changes are gated by DEFAULT_ADMIN_ROLE.
      description:
-        "Bridge core for Fluent. Routes deposits from L1 gateways into a FIFO queue consumed by the sequencer, and lets relayers process L2->L1 messages with two Merkle proofs against the latest preconfirmed or finalized batch root. Custodies bridged ETH on L1 (gateways forward ETH here on deposit). UUPS-upgradeable; upgrades and gateway-whitelist / oracle / pause changes are gated by DEFAULT_ADMIN_ROLE."
+        "Bridge core for Fluent. Routes deposits from L1 gateways into a FIFO queue consumed by the sequencer, and lets anyone process L2->L1 messages with two Merkle proofs against a preconfirmed or finalized batch root. Custodies bridged ETH on L1 (gateways forward ETH here on deposit). UUPS-upgradeable; upgrades and gateway-whitelist / oracle / pause changes are gated by DEFAULT_ADMIN_ROLE."
      values.relayerAC:
-        ["eth:0x4A0e88275dC08a15Bad0d12e7805574Ca0853A48"]
    }
```

```diff
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      template:
+        "succinct/SP1Verifier"
      description:
+        "Verifier contract for SP1 proofs (v6.1.0)."
    }
```

Generated with discovered.json: 0x2a715f75d799d10de6f858c25495805742c9b703

# Diff at Tue, 12 May 2026 12:40:42 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- current timestamp: 1778589577

## Description

initial discovery

## Initial discovery

```diff
+   Status: CREATED
    contract ERC20PeggedToken (eth:0x056fD0A3eD85c6ae1Ec1c398B33581951Ed4b090) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Blacklist (eth:0x05C5d46a5e6f92fB9CdA9A8b03E4440A175D1484) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract FluentRollup (eth:0x1cF53Fd9CD0b713be29F2b41cA17A943f138727f) [fluent/FluentRollup]
    +++ description: Core Fluent rollup contract. Sequencers commit batch roots and EIP-4844 blob hashes; an AWS Nitro Enclave preconfirms each batch via a signature whose key is bound to a PCR0 measurement verified by SP1; participants holding CHALLENGER_ROLE can dispute and the prover resolves disputes with SP1 ZK proofs; batches finalize after a block-count delay or immediately once all blocks are proven.
```

```diff
+   Status: CREATED
    contract NitroVerifier (eth:0x207FBb4AC5227Ab598B8072BdC1E150dF687AC5B) [fluent/NitroVerifier]
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
```

```diff
+   Status: CREATED
    contract FluentMultisig (eth:0x33C0B99F3210a9578d81d5B13dEC03160F58ff11) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B) [succinct/SP1VerifierGateway]
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract FastWithdrawalList (eth:0x3eFc3c84ecf259Da36E33692f2a107A0AB88D30E) [fluent/FastWithdrawalList]
    +++ description: Per-token rate-limit registry for the optimistic (preconfirmed) fast-withdrawal path. Enforces hourly and daily caps using rolling windows keyed by block timestamp; related tokens (e.g. ETH and WETH) can be aliased to a shared bucket to prevent cap evasion.
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract FluentTimeLock (eth:0x7846C001835d889A29ba659f67A5B7ac98E73bF4) [fluent/FluentTimeLock]
    +++ description: OpenZeppelin TimelockController used to delay privileged operations. PROPOSER_ROLE schedules calls; the configured minimum delay must elapse before EXECUTOR_ROLE can execute them; CANCELLER_ROLE can drop scheduled calls.
```

```diff
+   Status: CREATED
    contract NativeGateway (eth:0x8976Ca4E0c8467097Da675399fB7DB454a1b56dd) [fluent/NativeGateway]
    +++ description: L1 entry point for ETH deposits into Fluent. Forwards ETH to L1FluentBridge for actual escrow custody and emits the corresponding bridge message. UUPS-upgradeable; upgrades are gated by the contract owner.
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1FluentBridge (eth:0x9CAcf613fC29015893728563f423fD26dCdB8Ddc) [fluent/L1FluentBridge]
    +++ description: Bridge core for Fluent. Routes deposits from L1 gateways into a FIFO queue consumed by the sequencer, and lets relayers process L2->L1 messages with two Merkle proofs against the latest preconfirmed or finalized batch root. Custodies bridged ETH on L1 (gateways forward ETH here on deposit). UUPS-upgradeable; upgrades and gateway-whitelist / oracle / pause changes are gated by DEFAULT_ADMIN_ROLE.
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract UpgradeableBeacon (eth:0xdD283a04cc711aB9c08d79e665835821BEef710B) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20TokenFactory (eth:0xF6d49E874Cb64b8ee56D6F99BD340134B30AB225) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20Gateway (eth:0xFD4C62647A34FF6d6802092F5fbe176099223B61) [fluent/ERC20Gateway]
    +++ description: L1 entry point for ERC-20 deposits into Fluent. Custodies ERC-20 tokens directly on L1 and emits the corresponding bridge message; on the L2 side the canonical pegged token is minted via the ERC20TokenFactory. UUPS-upgradeable; upgrades are gated by the contract owner.
```

```diff
+   Status: CREATED
    contract NitroVerifier (eth:0xFdB04b67ecD8352bA3885F66fFfddf1f5f25292F) [fluent/NitroVerifier]
    +++ description: Verifies AWS Nitro Enclave attestations onchain. The enclave's signing key is admitted only after an SP1 proof confirms its attestation matches the expected PCR0 measurement, binding preconfirmation authority to audited enclave code.
```
