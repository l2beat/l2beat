Generated with discovered.json: 0x62268f46c04796d3ca2ec1f34b370bd93675cb18

# Diff at Mon, 14 Dec 2026 17:52:50 GMT:

- id: a38c94fb
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1794834166
- current timestamp: 1794834166

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794834166 (main branch discovery), not current.

```diff
    contract EAS (eth:0xA1207F3BBa224E2c9c3c6D5aF63D0eb1582Ce587) [eas/EAS] {
    +++ description: Records attestations: statements an attester makes under a registered schema, optionally about a recipient address. Each one is stored under a unique id, and only its attester can revoke it. Calls the schema's resolver, if it has one, on every attestation and revocation and forwards the ETH assigned to it. Also timestamps arbitrary 32-byte values. Immutable, with no owner.
      values.$bytecodeAddresses:
+        ["eth:0xA1207F3BBa224E2c9c3c6D5aF63D0eb1582Ce587","eth:0xA7b39296258348C78294F95B872b282326A97BDF"]
    }
```

```diff
    contract SchemaRegistry (eth:0xA7b39296258348C78294F95B872b282326A97BDF) [eas/SchemaRegistry] {
    +++ description: Registers schemas for EAS. A schema is a field layout, an optional resolver contract and a flag for whether its attestations can be revoked. Its id is the hash of the three, so a registered schema never changes. Anyone can register one. Immutable, with no owner.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x51650da9c674c053367b4cd0f9c26b8dc2dea9ca

# Diff at Mon, 07 Dec 2026 10:10:37 GMT:

- id: fd4ace69
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1794834166
- current timestamp: 1794834166

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794834166 (main branch discovery), not current.

```diff
    contract EAS (eth:0xA1207F3BBa224E2c9c3c6D5aF63D0eb1582Ce587) [eas/EAS] {
    +++ description: Records attestations: statements an attester makes under a registered schema, optionally about a recipient address. Each one is stored under a unique id, and only its attester can revoke it. Calls the schema's resolver, if it has one, on every attestation and revocation and forwards the ETH assigned to it. Also timestamps arbitrary 32-byte values. Immutable, with no owner.
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0xd4b65b886f7b4a18d3904e11877af7861e4f808d

# Diff at Mon, 16 Nov 2026 13:24:39 GMT:

- id: 654894a6
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1794834166

## Description

Initial discovery of EAS v0.26 on Ethereum: the EAS contract and its SchemaRegistry, both immutable and without an owner.

## Initial discovery

```diff
+   Status: CREATED
    contract EAS (eth:0xA1207F3BBa224E2c9c3c6D5aF63D0eb1582Ce587) [eas/EAS]
    +++ description: Records attestations: statements an attester makes under a registered schema, optionally about a recipient address. Each one is stored under a unique id, and only its attester can revoke it. Calls the schema's resolver, if it has one, on every attestation and revocation and forwards the ETH assigned to it. Also timestamps arbitrary 32-byte values. Immutable, with no owner.
```

```diff
+   Status: CREATED
    contract SchemaRegistry (eth:0xA7b39296258348C78294F95B872b282326A97BDF) [eas/SchemaRegistry]
    +++ description: Registers schemas for EAS. A schema is a field layout, an optional resolver contract and a flag for whether its attestations can be revoked. Its id is the hash of the three, so a registered schema never changes. Anyone can register one. Immutable, with no owner.
```
