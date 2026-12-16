Generated with discovered.json: 0xd41afe40693d861e7144106acd80ce852f22edd2

# Diff at Mon, 14 Dec 2026 17:52:54 GMT:

- id: 586386ad
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1736518679
- current timestamp: 1736518679

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1736518679 (main branch discovery), not current.

```diff
    contract Fuel (eth:0x6880f6Fd960D1581C2730a451A22EED1081cfD72) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x19cacd7c1c92e1822ad20612b0e3971f78c8c051

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x002119dd96d59c406e28ebb151b2f1e6315a895d

# Diff at Mon, 14 Jul 2025 12:45:06 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 21594621
- current block number: 21594621

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21594621 (main branch discovery), not current.

```diff
    contract Fuel (0x6880f6Fd960D1581C2730a451A22EED1081cfD72) {
    +++ description: None
      address:
-        "0x6880f6Fd960D1581C2730a451A22EED1081cfD72"
+        "eth:0x6880f6Fd960D1581C2730a451A22EED1081cfD72"
      implementationNames.0x6880f6Fd960D1581C2730a451A22EED1081cfD72:
-        ""
      implementationNames.eth:0x6880f6Fd960D1581C2730a451A22EED1081cfD72:
+        ""
    }
```

```diff
+   Status: CREATED
    contract Fuel (0x6880f6Fd960D1581C2730a451A22EED1081cfD72)
    +++ description: None
```

Generated with discovered.json: 0xad9e9a8fc8f953ccc7d8013f15105a48e5d59093

# Diff at Tue, 04 Mar 2025 10:39:11 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21594621
- current block number: 21594621

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21594621 (main branch discovery), not current.

```diff
    contract Fuel (0x6880f6Fd960D1581C2730a451A22EED1081cfD72) {
    +++ description: None
      sinceBlock:
+        11787727
    }
```

Generated with discovered.json: 0x14b280e8502411d30caebdd4a5a7c5c6c507d367

# Diff at Fri, 10 Jan 2025 15:24:09 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- current block number: 21594621

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract Fuel (0x6880f6Fd960D1581C2730a451A22EED1081cfD72)
    +++ description: None
```

