Generated with discovered.json: 0x50225a46d5a50a67bba6a3f4accee78810beee70

# Diff at Mon, 14 Dec 2026 17:53:17 GMT:

- id: 30d0c692
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1791789577
- current timestamp: 1791789577

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791789577 (main branch discovery), not current.

```diff
    contract SP1VerifierGatewayMultisig (arb1:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "arb1:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (base:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SP1VerifierGatewayOlder (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      values.$bytecodeAddresses:
+        ["eth:0x4ebb326341EFa19b0361d9130cD47B26b7488dC6","eth:0x6572726f722072616E646F6D2067656e206B7a67"]
    }
```

```diff
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x487e178c3d09410ebd120a76d22081092406016c

# Diff at Mon, 07 Dec 2026 10:11:59 GMT:

- id: 6471b801
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1791789577
- current timestamp: 1791789577

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791789577 (main branch discovery), not current.

```diff
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x9fa03f9ec20119208dc170aabbca8144bcd513ed

# Diff at Fri, 16 Oct 2026 05:36:53 GMT:

- id: ae1837ce
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1791789577
- current timestamp: 1791789577

## Description

Ossification review: perimeter and severity changes in config, template severities (role holders MEDIUM).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791789577 (main branch discovery), not current.

```diff
    contract SP1VerifierGatewayArb (arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract SP1VerifierGatewayBase (base:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract SP1VerifierGatewayOlder (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0xe127e64d0902808bc8f98e039d0a554fe942672f

# Diff at Mon, 12 Oct 2026 08:03:13 GMT:

- id: 7808de1e
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@04aa433dc68709f003e06fd592edac8330126cec block: 1783679422
- current timestamp: 1791789577

## Description

SP1 gateways permanently froze the v5.0.0 and v6.0.0 verifier routes on Ethereum, Arbitrum and Base. Older proofs through these gateways are rejected.

## Watched changes

```diff
-   Status: DELETED
    contract SP1Verifier (arb1:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
    contract SP1VerifierGatewayArb (arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
+++ severity: HIGH
      values.activeVerifiers.0:
-        {"selector":"0xd4e8ecd2","verifier":"arb1:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"}
+++ description: Verifiers that are routed to by their selector and not frozen.
+++ severity: HIGH
      values.activeVerifiers.1:
-        {"selector":"0xbb1a6f29","verifier":"arb1:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"}
    }
```

```diff
-   Status: DELETED
    contract SP1Verifier (arb1:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
-   Status: DELETED
    contract SP1Verifier (base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
    contract SP1VerifierGatewayBase (base:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
+++ severity: HIGH
      values.activeVerifiers.0:
-        {"selector":"0xd4e8ecd2","verifier":"base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"}
+++ description: Verifiers that are routed to by their selector and not frozen.
+++ severity: HIGH
      values.activeVerifiers.1:
-        {"selector":"0xbb1a6f29","verifier":"base:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"}
    }
```

```diff
-   Status: DELETED
    contract SP1Verifier (base:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
    contract SP1VerifierGatewayOlder (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
+++ severity: HIGH
      values.activeVerifiers.0:
-        {"selector":"0xa4594c59","verifier":"eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5"}
+++ description: Verifiers that are routed to by their selector and not frozen.
+++ severity: HIGH
      values.activeVerifiers.1:
-        {"selector":"0x0e78f4db","verifier":"eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508"}
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
+++ severity: HIGH
      values.activeVerifiers.0:
-        {"selector":"0xd4e8ecd2","verifier":"eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"}
+++ description: Verifiers that are routed to by their selector and not frozen.
+++ severity: HIGH
      values.activeVerifiers.1:
-        {"selector":"0xbb1a6f29","verifier":"eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"}
    }
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

## Source code changes

```diff
.../dev/null                                       | 1402 -------------------
 .../dev/null                                       | 1429 --------------------
 .../dev/null                                       | 1402 -------------------
 .../dev/null                                       | 1429 --------------------
 .../dev/null                                       | 1402 -------------------
 .../dev/null                                       |  614 ---------
 .../dev/null                                       | 1429 --------------------
 .../dev/null                                       |  661 ---------
 8 files changed, 9768 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1783679422 (main branch discovery), not current.

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      critical:
-        true
+        {"untilTimestamp":1791526391}
    }
```

```diff
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      critical:
-        true
+        {"untilTimestamp":1791526499}
    }
```

Generated with discovered.json: 0xb023560529c84f3feb61c974461471d23c534c38

# Diff at Sun, 04 Oct 2026 05:55:36 GMT:

- id: 4b8a0e22
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1783679422
- current timestamp: 1783679422

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1783679422 (main branch discovery), not current.

```diff
    contract SP1VerifierGatewayArb (arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

```diff
    contract SP1VerifierGatewayBase (base:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

```diff
    contract SP1VerifierGatewayOlder (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x1428d668e57791ff1d43eb2a7bf80d1c42fa2863

# Diff at Wed, 23 Sep 2026 05:49:39 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1783679422
- current timestamp: 1783679422

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1783679422 (main branch discovery), not current.

```diff
    contract SP1Verifier (arb1:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (arb1:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (arb1:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (base:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (base:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
-        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x0b9ca2f6c0540164397c8573f9071a11765948fc

# Diff at Mon, 21 Sep 2026 11:24:07 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1783679422
- current timestamp: 1783679422

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1783679422 (main branch discovery), not current.

```diff
    contract SP1Verifier (arb1:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (arb1:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (arb1:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (base:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (base:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      fieldMeta:
+        {"VERIFIER_HASH":{"severity":"HIGH"},"VK_ROOT":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x8b991fcafb2b9e5fc1ce6f11ecb79894751e8e27

# Diff at Fri, 18 Sep 2026 10:24:55 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1783679422
- current timestamp: 1783679422

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1783679422 (main branch discovery), not current.

```diff
    contract SP1VerifierGatewayArb (arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SP1VerifierGatewayBase (base:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      critical:
+        true
    }
```

```diff
    contract SP1VerifierGatewayOlder (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      fieldMeta.activeVerifiers.severity:
+        "HIGH"
      fieldMeta.owner:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      critical:
+        true
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      critical:
+        true
    }
```

Generated with discovered.json: 0x75243b41ff14e02b71d245a15d6043fba01a5b1c

# Diff at Thu, 30 Jul 2026 14:34:13 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@66fa629d20cb3eebcd8a566401e5b4f335fafdf2 block: 1783679422
- current timestamp: 1783679422

## Description

Make shared-sp1 use entrypoints and rediscover

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1783679422 (main branch discovery), not current.

```diff
    contract SP1Verifier (arb1:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      template:
-        "shared-sp1/SP1Verifier"
+        "succinct/SP1Verifier"
      description:
+        "Verifier contract for SP1 proofs (v6.1.0)."
    }
```

```diff
    contract SP1Verifier (base:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      template:
-        "shared-sp1/SP1Verifier"
+        "succinct/SP1Verifier"
      description:
+        "Verifier contract for SP1 proofs (v6.1.0)."
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
      template:
-        "shared-sp1/SP1Verifier"
+        "succinct/SP1Verifier"
      description:
+        "Verifier contract for SP1 proofs (v6.1.0)."
    }
```

```diff
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"}
    }
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayOlder (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B) [succinct/SP1VerifierGateway]
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
```

Generated with discovered.json: 0xda8333d541551da51c38a6ef5a5a8a2aadb508f9

# Diff at Fri, 10 Jul 2026 10:31:34 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@1e8c379b8fe786381adcddb9c648173990ad4ea3 block: 1783513569
- current timestamp: 1783679422

## Description

Config stuff (IDK what exactly).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1783513569 (main branch discovery), not current.

```diff
    contract SP1Verifier (base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
+        "base:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
      sinceTimestamp:
+        1748550043
      sinceBlock:
+        30880348
    }
```

```diff
    contract SP1VerifierGatewayBase (base:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      deployerAddress:
+        "base:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
      sinceTimestamp:
+        1719523667
      sinceBlock:
+        16367160
    }
```

```diff
    contract SP1Verifier (base:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      deployerAddress:
+        "base:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
      sinceTimestamp:
+        1771084367
      sinceBlock:
+        42147510
    }
```

```diff
    contract SP1Verifier (base:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [shared-sp1/SP1Verifier] {
    +++ description: None
      deployerAddress:
+        "base:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
      sinceTimestamp:
+        1776172423
      sinceBlock:
+        44691538
    }
```

```diff
    contract SP1VerifierGatewayMultisig (base:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      deployerAddress:
+        "base:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
      sinceTimestamp:
+        1724206353
      sinceBlock:
+        18708503
    }
```

Generated with discovered.json: 0xbad6aec48bf7f5e28d6e823a3de237b0e2103e8b

# Diff at Wed, 08 Jul 2026 12:27:24 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b07b540456fadbe70953a62e508fc92311c971c6 block: 1776418775
- current timestamp: 1783513569

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1776418775 (main branch discovery), not current.

```diff
    contract SP1Verifier (base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
-        "base:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
      sinceTimestamp:
-        1748550043
      sinceBlock:
-        30880348
    }
```

```diff
    contract SP1VerifierGatewayBase (base:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      deployerAddress:
-        "base:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
      sinceTimestamp:
-        1719523667
      sinceBlock:
-        16367160
    }
```

```diff
    contract SP1Verifier (base:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      deployerAddress:
-        "base:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
      sinceTimestamp:
-        1771084367
      sinceBlock:
-        42147510
    }
```

```diff
    contract SP1Verifier (base:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [shared-sp1/SP1Verifier] {
    +++ description: None
      deployerAddress:
-        "base:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
      sinceTimestamp:
-        1776172423
      sinceBlock:
-        44691538
    }
```

```diff
    contract SP1VerifierGatewayMultisig (base:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      deployerAddress:
-        "base:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
      sinceTimestamp:
-        1724206353
      sinceBlock:
-        18708503
    }
```

Generated with discovered.json: 0x995409be114ffb8124ac94980bfcefec090df6dc

# Diff at Fri, 08 May 2026 07:52:18 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1776418775
- current timestamp: 1776418775

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1776418775 (main branch discovery), not current.

```diff
    contract SP1Verifier (arb1:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      sourceHashes.0:
-        "0x3ffef9f4f4cd24743e4612a4c1011ca13c0b983c52bbe8f4a6d40a58e5eeae42"
+        "0x2844ea9f19c8d87b0e033bd0b25983f2503dcc86aceaacbf4785f0f2507f2278"
    }
```

```diff
    contract SP1VerifierGatewayArb (arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      sourceHashes.0:
-        "0xc651adcd746b8794c5b6c418aeb146f1b13b207cc9d2712ba66a42bd4b29af37"
+        "0xf67f0dc1760fe9589909a16bfef47f76d6dfa71427e034d759a3d8da88a42645"
    }
```

```diff
    contract SP1Verifier (arb1:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      sourceHashes.0:
-        "0x8a1f2f8a442ecce12d0692b2117333692fe151bb272cd1e8b2f92ec437bf8d9c"
+        "0xe1cb8acc21214c3652ccc33caf9aca78a1e818c7cba5652c17c9d1a67bce341b"
    }
```

```diff
    contract SP1Verifier (arb1:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [shared-sp1/SP1Verifier] {
    +++ description: None
      sourceHashes.0:
-        "0x68780a934a8768b2f68bc94eca4854522d61b8d14187d1dd49909153c10066c7"
+        "0x841e49c8753878bb522d9e0f0d5276aa39929d0cb7d6bd23ca0d5032537b8536"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (arb1:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract SP1Verifier (base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      sourceHashes.0:
-        "0x3ffef9f4f4cd24743e4612a4c1011ca13c0b983c52bbe8f4a6d40a58e5eeae42"
+        "0x2844ea9f19c8d87b0e033bd0b25983f2503dcc86aceaacbf4785f0f2507f2278"
    }
```

```diff
    contract SP1VerifierGatewayBase (base:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      sourceHashes.0:
-        "0xc651adcd746b8794c5b6c418aeb146f1b13b207cc9d2712ba66a42bd4b29af37"
+        "0xf67f0dc1760fe9589909a16bfef47f76d6dfa71427e034d759a3d8da88a42645"
    }
```

```diff
    contract SP1Verifier (base:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      sourceHashes.0:
-        "0x8a1f2f8a442ecce12d0692b2117333692fe151bb272cd1e8b2f92ec437bf8d9c"
+        "0xe1cb8acc21214c3652ccc33caf9aca78a1e818c7cba5652c17c9d1a67bce341b"
    }
```

```diff
    contract SP1Verifier (base:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [shared-sp1/SP1Verifier] {
    +++ description: None
      sourceHashes.0:
-        "0x68780a934a8768b2f68bc94eca4854522d61b8d14187d1dd49909153c10066c7"
+        "0x841e49c8753878bb522d9e0f0d5276aa39929d0cb7d6bd23ca0d5032537b8536"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (base:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      sourceHashes.0:
-        "0x3ffef9f4f4cd24743e4612a4c1011ca13c0b983c52bbe8f4a6d40a58e5eeae42"
+        "0x2844ea9f19c8d87b0e033bd0b25983f2503dcc86aceaacbf4785f0f2507f2278"
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      sourceHashes.0:
-        "0xc651adcd746b8794c5b6c418aeb146f1b13b207cc9d2712ba66a42bd4b29af37"
+        "0xf67f0dc1760fe9589909a16bfef47f76d6dfa71427e034d759a3d8da88a42645"
    }
```

```diff
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      sourceHashes.0:
-        "0x8a1f2f8a442ecce12d0692b2117333692fe151bb272cd1e8b2f92ec437bf8d9c"
+        "0xe1cb8acc21214c3652ccc33caf9aca78a1e818c7cba5652c17c9d1a67bce341b"
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [shared-sp1/SP1Verifier] {
    +++ description: None
      sourceHashes.0:
-        "0x68780a934a8768b2f68bc94eca4854522d61b8d14187d1dd49909153c10066c7"
+        "0x841e49c8753878bb522d9e0f0d5276aa39929d0cb7d6bd23ca0d5032537b8536"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

Generated with discovered.json: 0x004c6a7eaaa3de3d1d1c6ee5d622799f0c46d44a

# Diff at Tue, 05 May 2026 10:23:04 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1776418775
- current timestamp: 1776418775

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1776418775 (main branch discovery), not current.

```diff
    contract SP1Verifier (arb1:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
+        "arb1:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract SP1VerifierGatewayArb (arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      deployerAddress:
+        "arb1:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
    }
```

```diff
    contract SP1Verifier (arb1:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      deployerAddress:
+        "arb1:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
    }
```

```diff
    contract SP1Verifier (arb1:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) {
    +++ description: None
      deployerAddress:
+        "arb1:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (arb1:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      deployerAddress:
+        "arb1:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
    }
```

```diff
    contract SP1Verifier (base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
+        "base:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract SP1VerifierGatewayBase (base:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      deployerAddress:
+        "base:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
    }
```

```diff
    contract SP1Verifier (base:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      deployerAddress:
+        "base:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
    }
```

```diff
    contract SP1Verifier (base:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) {
    +++ description: None
      deployerAddress:
+        "base:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (base:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      deployerAddress:
+        "base:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
    }
```

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
+        "eth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      deployerAddress:
+        "eth:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
    }
```

```diff
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      deployerAddress:
+        "eth:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) {
    +++ description: None
      deployerAddress:
+        "eth:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      deployerAddress:
+        "eth:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
    }
```

Generated with discovered.json: 0xda8438b1a49f73451d77cbd99fcdea1b1f1a8dd2

# Diff at Fri, 17 Apr 2026 09:56:28 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@d9425d72430f52ecfaaa73cd408cc555f17ba016 block: 1771497368
- current timestamp: 1776418775

## Description

Deployed Plonk verifier v6.1 on the SP1 gateway.

## Watched changes

```diff
    contract SP1VerifierGatewayArb (arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
      values.activeVerifiers.2:
+        {"selector":"0x5a093a2f","verifier":"arb1:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}
+++ description: All verifiers that were ever routed to by this gateway.
      values.allVerifiers.11:
+        {"selector":"0x5a093a2f","verifier":"arb1:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}
    }
```

```diff
    contract SP1VerifierGatewayBase (base:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
      values.activeVerifiers.2:
+        {"selector":"0x5a093a2f","verifier":"base:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}
+++ description: All verifiers that were ever routed to by this gateway.
      values.allVerifiers.11:
+        {"selector":"0x5a093a2f","verifier":"base:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
      values.activeVerifiers.2:
+        {"selector":"0x5a093a2f","verifier":"eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}
+++ description: All verifiers that were ever routed to by this gateway.
      values.allVerifiers.11:
+        {"selector":"0x5a093a2f","verifier":"eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (arb1:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SP1Verifier (base:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A)
    +++ description: None
```

## Source code changes

```diff
...:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A.sol | 1421 ++++++++++++++++++++
 ...:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A.sol | 1421 ++++++++++++++++++++
 ...:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A.sol | 1421 ++++++++++++++++++++
 3 files changed, 4263 insertions(+)
```

Generated with discovered.json: 0xee072f21cdc2853ab5e44984cee83ad076233a61

# Diff at Tue, 24 Mar 2026 14:28:22 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@0f2989bd93540d1da7b1b07eb7ab704c5a9355e8 block: 1771497368
- current timestamp: 1771497368

## Description

Renamed SP1VerifierGateway on other chains for convenient processing of Ethereum-based contracts.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771497368 (main branch discovery), not current.

```diff
    contract SP1VerifierGatewayArb (arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      name:
-        "SP1VerifierGateway"
+        "SP1VerifierGatewayArb"
    }
```

```diff
    contract SP1VerifierGatewayBase (base:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      name:
-        "SP1VerifierGateway"
+        "SP1VerifierGatewayBase"
    }
```

Generated with discovered.json: 0x7ad39bdc8dcc0c4b78308517adcbb95572485aa8

# Diff at Thu, 19 Feb 2026 10:37:18 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@2b96f087639b90912cc82e06e34e7b0beefda5ab block: 1752073781
- current timestamp: 1771497368

## Description

New SP1Verifier (v6.0.0) registered on all three SP1VerifierGateway instances (eth, arb1, base) with selector `0xbb1a6f29`. Same contract address `0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C` on all chains.

## Watched changes

```diff
    contract SP1VerifierGateway (arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
      values.activeVerifiers.1:
+        {"selector":"0xbb1a6f29","verifier":"arb1:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"}
+++ description: All verifiers that were ever routed to by this gateway.
      values.allVerifiers.10:
+        {"selector":"0xbb1a6f29","verifier":"arb1:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"}
    }
```

```diff
    contract SP1VerifierGateway (base:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
      values.activeVerifiers.1:
+        {"selector":"0xbb1a6f29","verifier":"base:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"}
+++ description: All verifiers that were ever routed to by this gateway.
      values.allVerifiers.10:
+        {"selector":"0xbb1a6f29","verifier":"base:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"}
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
+++ description: Verifiers that are routed to by their selector and not frozen.
      values.activeVerifiers.1:
+        {"selector":"0xbb1a6f29","verifier":"eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"}
+++ description: All verifiers that were ever routed to by this gateway.
      values.allVerifiers.10:
+        {"selector":"0xbb1a6f29","verifier":"eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"}
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (arb1:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C)
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
+   Status: CREATED
    contract SP1Verifier (base:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C)
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C)
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

## Source code changes

```diff
...:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C.sol | 1423 ++++++++++++++++++++
 ...:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C.sol | 1423 ++++++++++++++++++++
 ...:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C.sol | 1423 ++++++++++++++++++++
 3 files changed, 4269 insertions(+)
```

Generated with discovered.json: 0x9e05799087cc7c11c2ecd822f4dbd574f380dd36

# Diff at Tue, 16 Sep 2025 14:35:10 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@788220608af88f1041aa4ba3b574ca2667bb6047 block: 1752073781
- current timestamp: 1752073781

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1752073781 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract SP1Verifier (oeth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
-   Status: DELETED
    contract SP1VerifierGateway (oeth:0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
-   Status: DELETED
    contract SP1VerifierGatewayMultisig (oeth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

```diff
-   Status: DELETED
    contract SP1Verifier (scr:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
-   Status: DELETED
    contract SP1VerifierGateway (scr:0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
-   Status: DELETED
    contract SP1VerifierGatewayMultisig (scr:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

Generated with discovered.json: 0xf20d5273ed3d8acc81301b254d511eb1e45f7b66

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x406edddce089b3b27df30450f555fcd3dc2adedd

# Diff at Mon, 14 Jul 2025 12:47:11 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 138237502
- current block number: 138237502

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 138237502 (main branch discovery), not current.

```diff
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      address:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "oeth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      implementationNames.0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459:
-        "SP1Verifier"
      implementationNames.oeth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459:
+        "SP1Verifier"
    }
```

```diff
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      address:
-        "0x3B6041173B80E77f038f3F2C0f9744f04837185e"
+        "oeth:0x3B6041173B80E77f038f3F2C0f9744f04837185e"
      values.activeVerifiers.0.verifier:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "oeth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      values.allVerifiers.0.verifier:
-        "0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"
+        "oeth:0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"
      values.allVerifiers.1.verifier:
-        "0x1764C29FBd94865198588f10FC75D4f6636d158d"
+        "oeth:0x1764C29FBd94865198588f10FC75D4f6636d158d"
      values.allVerifiers.2.verifier:
-        "0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"
+        "oeth:0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"
      values.allVerifiers.3.verifier:
-        "0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"
+        "oeth:0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"
      values.allVerifiers.4.verifier:
-        "0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"
+        "oeth:0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"
      values.allVerifiers.5.verifier:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "oeth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      values.owner:
-        "0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
+        "oeth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
      implementationNames.0x3B6041173B80E77f038f3F2C0f9744f04837185e:
-        "SP1VerifierGateway"
      implementationNames.oeth:0x3B6041173B80E77f038f3F2C0f9744f04837185e:
+        "SP1VerifierGateway"
    }
```

```diff
    EOA  (0x72Ff26D9517324eEFA89A48B75c5df41132c4f54) {
    +++ description: None
      address:
-        "0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
+        "oeth:0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
    }
```

```diff
    EOA  (0x9395e83720bf2D8ac6435f9c520b48E289Cb8885) {
    +++ description: None
      address:
-        "0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
+        "oeth:0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
    }
```

```diff
    EOA  (0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126) {
    +++ description: None
      address:
-        "0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
+        "oeth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      address:
-        "0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
+        "oeth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "oeth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
+        "oeth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
      values.$members.1:
-        "0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
+        "oeth:0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
      values.$members.2:
-        "0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
+        "oeth:0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
      implementationNames.0xCafEf00d348Adbd57c37d1B77e0619C6244C6878:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.oeth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878:
+        "GnosisSafeProxy"
      implementationNames.oeth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

Generated with discovered.json: 0x9b9b0b72fa13ee0e212b3080501afbc3eb276f91

# Diff at Mon, 14 Jul 2025 12:47:11 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 17075744
- current block number: 17075744

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17075744 (main branch discovery), not current.

```diff
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      address:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "scr:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      implementationNames.0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459:
-        "SP1Verifier"
      implementationNames.scr:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459:
+        "SP1Verifier"
    }
```

```diff
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      address:
-        "0x3B6041173B80E77f038f3F2C0f9744f04837185e"
+        "scr:0x3B6041173B80E77f038f3F2C0f9744f04837185e"
      values.activeVerifiers.0.verifier:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "scr:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      values.allVerifiers.0.verifier:
-        "0x331b350dDA287d0A65ce43103984CD44cb4Da9f0"
+        "scr:0x331b350dDA287d0A65ce43103984CD44cb4Da9f0"
      values.allVerifiers.1.verifier:
-        "0xfE2bb0Ad7F2c44Bd1289234Af08aD6FDEC0d54a2"
+        "scr:0xfE2bb0Ad7F2c44Bd1289234Af08aD6FDEC0d54a2"
      values.allVerifiers.2.verifier:
-        "0x36B353776AF6EF3A2bD707049e783F52c4209017"
+        "scr:0x36B353776AF6EF3A2bD707049e783F52c4209017"
      values.allVerifiers.3.verifier:
-        "0xc350F063C13a3Ca21331610fe159E697a5c9c2FB"
+        "scr:0xc350F063C13a3Ca21331610fe159E697a5c9c2FB"
      values.allVerifiers.4.verifier:
-        "0x5072B31595B579dDFE3e88Ddb953ef7618FcB58E"
+        "scr:0x5072B31595B579dDFE3e88Ddb953ef7618FcB58E"
      values.allVerifiers.5.verifier:
-        "0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"
+        "scr:0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"
      values.allVerifiers.6.verifier:
-        "0xaeE21CeadF7A03b3034DAE4f190bFE5F861b6ebf"
+        "scr:0xaeE21CeadF7A03b3034DAE4f190bFE5F861b6ebf"
      values.allVerifiers.7.verifier:
-        "0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"
+        "scr:0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"
      values.allVerifiers.8.verifier:
-        "0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"
+        "scr:0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"
      values.allVerifiers.9.verifier:
-        "0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"
+        "scr:0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"
      values.allVerifiers.10.verifier:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "scr:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      values.owner:
-        "0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
+        "scr:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
      implementationNames.0x3B6041173B80E77f038f3F2C0f9744f04837185e:
-        "SP1VerifierGateway"
      implementationNames.scr:0x3B6041173B80E77f038f3F2C0f9744f04837185e:
+        "SP1VerifierGateway"
    }
```

```diff
    EOA  (0x72Ff26D9517324eEFA89A48B75c5df41132c4f54) {
    +++ description: None
      address:
-        "0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
+        "scr:0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
    }
```

```diff
    EOA  (0x9395e83720bf2D8ac6435f9c520b48E289Cb8885) {
    +++ description: None
      address:
-        "0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
+        "scr:0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
    }
```

```diff
    EOA  (0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126) {
    +++ description: None
      address:
-        "0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
+        "scr:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      address:
-        "0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
+        "scr:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "scr:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
+        "scr:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
      values.$members.1:
-        "0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
+        "scr:0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
      values.$members.2:
-        "0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
+        "scr:0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
      implementationNames.0xCafEf00d348Adbd57c37d1B77e0619C6244C6878:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.scr:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878:
+        "GnosisSafeProxy"
      implementationNames.scr:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

Generated with discovered.json: 0xb78a957a504b951d44417ca4b686ce6ebeb0ad88

# Diff at Mon, 14 Jul 2025 12:47:11 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 355918538
- current block number: 355918538

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 355918538 (main branch discovery), not current.

```diff
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      address:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "arb1:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      implementationNames.0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459:
-        "SP1Verifier"
      implementationNames.arb1:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459:
+        "SP1Verifier"
    }
```

```diff
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      address:
-        "0x3B6041173B80E77f038f3F2C0f9744f04837185e"
+        "arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e"
      values.activeVerifiers.0.verifier:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "arb1:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      values.allVerifiers.0.verifier:
-        "0x331b350dDA287d0A65ce43103984CD44cb4Da9f0"
+        "arb1:0x331b350dDA287d0A65ce43103984CD44cb4Da9f0"
      values.allVerifiers.1.verifier:
-        "0xfE2bb0Ad7F2c44Bd1289234Af08aD6FDEC0d54a2"
+        "arb1:0xfE2bb0Ad7F2c44Bd1289234Af08aD6FDEC0d54a2"
      values.allVerifiers.2.verifier:
-        "0x36B353776AF6EF3A2bD707049e783F52c4209017"
+        "arb1:0x36B353776AF6EF3A2bD707049e783F52c4209017"
      values.allVerifiers.3.verifier:
-        "0xc350F063C13a3Ca21331610fe159E697a5c9c2FB"
+        "arb1:0xc350F063C13a3Ca21331610fe159E697a5c9c2FB"
      values.allVerifiers.4.verifier:
-        "0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"
+        "arb1:0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"
      values.allVerifiers.5.verifier:
-        "0x1764C29FBd94865198588f10FC75D4f6636d158d"
+        "arb1:0x1764C29FBd94865198588f10FC75D4f6636d158d"
      values.allVerifiers.6.verifier:
-        "0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"
+        "arb1:0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"
      values.allVerifiers.7.verifier:
-        "0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"
+        "arb1:0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"
      values.allVerifiers.8.verifier:
-        "0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"
+        "arb1:0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"
      values.allVerifiers.9.verifier:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "arb1:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      values.owner:
-        "0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
+        "arb1:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
      implementationNames.0x3B6041173B80E77f038f3F2C0f9744f04837185e:
-        "SP1VerifierGateway"
      implementationNames.arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e:
+        "SP1VerifierGateway"
    }
```

```diff
    EOA  (0x72Ff26D9517324eEFA89A48B75c5df41132c4f54) {
    +++ description: None
      address:
-        "0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
+        "arb1:0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
    }
```

```diff
    EOA  (0x9395e83720bf2D8ac6435f9c520b48E289Cb8885) {
    +++ description: None
      address:
-        "0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
+        "arb1:0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
    }
```

```diff
    EOA  (0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126) {
    +++ description: None
      address:
-        "0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
+        "arb1:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      address:
-        "0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
+        "arb1:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "arb1:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
+        "arb1:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
      values.$members.1:
-        "0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
+        "arb1:0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
      values.$members.2:
-        "0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
+        "arb1:0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
      implementationNames.0xCafEf00d348Adbd57c37d1B77e0619C6244C6878:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.arb1:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878:
+        "GnosisSafeProxy"
      implementationNames.arb1:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

Generated with discovered.json: 0xcfeb09eed1b263b01df920672a1a39c58be6082d

# Diff at Mon, 14 Jul 2025 12:47:11 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 32642215
- current block number: 32642215

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 32642215 (main branch discovery), not current.

```diff
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      address:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      implementationNames.0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459:
-        "SP1Verifier"
      implementationNames.base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459:
+        "SP1Verifier"
    }
```

```diff
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      address:
-        "0x3B6041173B80E77f038f3F2C0f9744f04837185e"
+        "base:0x3B6041173B80E77f038f3F2C0f9744f04837185e"
      values.activeVerifiers.0.verifier:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      values.allVerifiers.0.verifier:
-        "0x331b350dDA287d0A65ce43103984CD44cb4Da9f0"
+        "base:0x331b350dDA287d0A65ce43103984CD44cb4Da9f0"
      values.allVerifiers.1.verifier:
-        "0xfE2bb0Ad7F2c44Bd1289234Af08aD6FDEC0d54a2"
+        "base:0xfE2bb0Ad7F2c44Bd1289234Af08aD6FDEC0d54a2"
      values.allVerifiers.2.verifier:
-        "0x36B353776AF6EF3A2bD707049e783F52c4209017"
+        "base:0x36B353776AF6EF3A2bD707049e783F52c4209017"
      values.allVerifiers.3.verifier:
-        "0xc350F063C13a3Ca21331610fe159E697a5c9c2FB"
+        "base:0xc350F063C13a3Ca21331610fe159E697a5c9c2FB"
      values.allVerifiers.4.verifier:
-        "0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"
+        "base:0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"
      values.allVerifiers.5.verifier:
-        "0x1764C29FBd94865198588f10FC75D4f6636d158d"
+        "base:0x1764C29FBd94865198588f10FC75D4f6636d158d"
      values.allVerifiers.6.verifier:
-        "0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"
+        "base:0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"
      values.allVerifiers.7.verifier:
-        "0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"
+        "base:0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"
      values.allVerifiers.8.verifier:
-        "0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"
+        "base:0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"
      values.allVerifiers.9.verifier:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "base:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      values.owner:
-        "0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
+        "base:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
      implementationNames.0x3B6041173B80E77f038f3F2C0f9744f04837185e:
-        "SP1VerifierGateway"
      implementationNames.base:0x3B6041173B80E77f038f3F2C0f9744f04837185e:
+        "SP1VerifierGateway"
    }
```

```diff
    EOA  (0x72Ff26D9517324eEFA89A48B75c5df41132c4f54) {
    +++ description: None
      address:
-        "0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
+        "base:0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
    }
```

```diff
    EOA  (0x9395e83720bf2D8ac6435f9c520b48E289Cb8885) {
    +++ description: None
      address:
-        "0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
+        "base:0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
    }
```

```diff
    EOA  (0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126) {
    +++ description: None
      address:
-        "0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
+        "base:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      address:
-        "0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
+        "base:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "base:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
+        "base:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
      values.$members.1:
-        "0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
+        "base:0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
      values.$members.2:
-        "0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
+        "base:0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
      implementationNames.0xCafEf00d348Adbd57c37d1B77e0619C6244C6878:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.base:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878:
+        "GnosisSafeProxy"
      implementationNames.base:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

Generated with discovered.json: 0x091d1a006871cad23b43f37f1a79915140d7f864

# Diff at Mon, 14 Jul 2025 12:47:11 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22882427
- current block number: 22882427

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22882427 (main branch discovery), not current.

```diff
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      address:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      implementationNames.0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459:
-        "SP1Verifier"
      implementationNames.eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459:
+        "SP1Verifier"
    }
```

```diff
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      address:
-        "0x3B6041173B80E77f038f3F2C0f9744f04837185e"
+        "eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e"
      values.activeVerifiers.0.verifier:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      values.allVerifiers.0.verifier:
-        "0xfE2bb0Ad7F2c44Bd1289234Af08aD6FDEC0d54a2"
+        "eth:0xfE2bb0Ad7F2c44Bd1289234Af08aD6FDEC0d54a2"
      values.allVerifiers.1.verifier:
-        "0x331b350dDA287d0A65ce43103984CD44cb4Da9f0"
+        "eth:0x331b350dDA287d0A65ce43103984CD44cb4Da9f0"
      values.allVerifiers.2.verifier:
-        "0x36B353776AF6EF3A2bD707049e783F52c4209017"
+        "eth:0x36B353776AF6EF3A2bD707049e783F52c4209017"
      values.allVerifiers.3.verifier:
-        "0xc350F063C13a3Ca21331610fe159E697a5c9c2FB"
+        "eth:0xc350F063C13a3Ca21331610fe159E697a5c9c2FB"
      values.allVerifiers.4.verifier:
-        "0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"
+        "eth:0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"
      values.allVerifiers.5.verifier:
-        "0x1764C29FBd94865198588f10FC75D4f6636d158d"
+        "eth:0x1764C29FBd94865198588f10FC75D4f6636d158d"
      values.allVerifiers.6.verifier:
-        "0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"
+        "eth:0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"
      values.allVerifiers.7.verifier:
-        "0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"
+        "eth:0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"
      values.allVerifiers.8.verifier:
-        "0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"
+        "eth:0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"
      values.allVerifiers.9.verifier:
-        "0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
      values.owner:
-        "0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
+        "eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
      implementationNames.0x3B6041173B80E77f038f3F2C0f9744f04837185e:
-        "SP1VerifierGateway"
      implementationNames.eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e:
+        "SP1VerifierGateway"
    }
```

```diff
    EOA  (0x72Ff26D9517324eEFA89A48B75c5df41132c4f54) {
    +++ description: None
      address:
-        "0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
+        "eth:0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
    }
```

```diff
    EOA  (0x9395e83720bf2D8ac6435f9c520b48E289Cb8885) {
    +++ description: None
      address:
-        "0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
+        "eth:0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
    }
```

```diff
    EOA  (0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126) {
    +++ description: None
      address:
-        "0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
+        "eth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      address:
-        "0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
+        "eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
+        "eth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
      values.$members.1:
-        "0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
+        "eth:0x72Ff26D9517324eEFA89A48B75c5df41132c4f54"
      values.$members.2:
-        "0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
+        "eth:0x9395e83720bf2D8ac6435f9c520b48E289Cb8885"
      implementationNames.0xCafEf00d348Adbd57c37d1B77e0619C6244C6878:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
+   Status: CREATED
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

Generated with discovered.json: 0xb59b2ef6eee3de7fd6b0df7f032bd08e3c5cbecc

# Diff at Wed, 09 Jul 2025 15:09:45 GMT:

- chain: optimism
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- current block number: 138237502

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

Generated with discovered.json: 0x2e479474899967d49527a59e6d7377a328fbd831

# Diff at Wed, 09 Jul 2025 15:09:45 GMT:

- chain: scroll
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- current block number: 17075744

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

Generated with discovered.json: 0xf1dce07804a55aad970287fc3171c5bd520dfd7d

# Diff at Wed, 09 Jul 2025 15:09:45 GMT:

- chain: ethereum
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- current block number: 22882427

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

Generated with discovered.json: 0x63d398eb8a2ea6b5174fa6f966573a5d5e68e1a7

# Diff at Wed, 09 Jul 2025 15:09:44 GMT:

- chain: arbitrum
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- current block number: 355918538

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

Generated with discovered.json: 0x7f3c2df6d36e193f00ca6ea9429550704a2cd0eb

# Diff at Wed, 09 Jul 2025 15:09:44 GMT:

- chain: base
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- current block number: 32642215

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract SP1Verifier (0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

