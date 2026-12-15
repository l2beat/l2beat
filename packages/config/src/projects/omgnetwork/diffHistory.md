Generated with discovered.json: 0x1f71b48b34738f8fa9e1032d0256b1d8010c0dac

# Diff at Mon, 14 Dec 2026 17:53:07 GMT:

- id: ce7cbe8b
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1670682767
- current timestamp: 1670682767

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1670682767 (main branch discovery), not current.

```diff
    contract Erc20Vault (eth:0x070cB1270A4B2bA53c81CeF89d0FD584Ed4F430B) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0x75636365656443616c6c65642066726F6d206120"]
    }
```

```diff
    contract PlasmaFramework (eth:0x0D4C1222f5e839a911e2053860e45F18921D72ac) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0x092DcEcC2d8D2C840dEEae8E0EAE840d2DcC8caF","eth:0x109b1BD8DaC8191BD95cC81b9BDD08195E1a5cdd","eth:0x15985d5B1d081A5Cc81C5d585c985B9D1A5B9959","eth:0x1908195e1A5D0819D85B594818dbDb9D1c9858dd","eth:0x24B73b30B634B210313637B1b590373Ab6B132B9"]
    }
```

```diff
    contract EthVault (eth:0x3Eed23eA148D356a72CA695DBCe2fceb40a32ce0) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PaymentExitGame (eth:0x48d7A6bbc428bca019A560cF3e8EA5364395Aad3) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0x081d7B167a94E7421Ea5D0016C3D01E0cFf6B557","eth:0x092DcEcC2d8D2C840dEEae8E0EAE840d2DcC8caF","eth:0x24B73b30B634B210313637B1b590373Ab6B132B9","eth:0x24c0a84090135AD04F257C85E10db6B4A74E0738","eth:0x426f6e642073697a6520697320746F6f206C6F77","eth:0x4f05855B6dF026726037500D10D91652b5C9e784","eth:0x5E84DF30ce17A9AC34E5474fc37a9c2267454518","eth:0x5d3EE50E31293B45A7eb8B864c0B015E169AC7D8","eth:0x6420696E20506c61736d614672616D65776F726B","eth:0x67C3E5524dBE05B54fE08c3D4af65c273B87E630","eth:0x7A8C0D7F1e6dBe36AB3A9adE0C44a0b868bB703F","eth:0x9e3108FB11cAEDA64e264B2953a0eDa81cf1a650","eth:0xEf6133d149460C9B79e132517934f77F1E62b23e","eth:0xf38380bbf08961123960fAd630a0609906849751"]
    }
```

```diff
    contract ETHDepositVerifier (eth:0x649f37203c365DE759c8fc8CA35beBF5448F70Be) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0x686f756c6420626520656E636F64656420617320"]
    }
```

```diff
    contract ERC20DepositVerifier (eth:0xD876aeb3a443FBC03B7349AAc115E9054563CD82) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0x686f756c6420626520656E636F64656420617320"]
    }
```

Generated with discovered.json: 0x7522667d21e2bf450def5c577e1f96373a090c5a

# Diff at Wed, 05 Nov 2025 12:47:15 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bc0ecd2e43db8badee0981759f26dbc0b38299e3 block: 1670682767
- current timestamp: 1670682767

## Description

Libraries are opt-in

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1670682767 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract  (eth:0x081d7B167a94E7421Ea5D0016C3D01E0cFf6B557)
    +++ description: None
```

```diff
-   Status: DELETED
    contract  (eth:0x24c0a84090135AD04F257C85E10db6B4A74E0738)
    +++ description: None
```

```diff
    contract PaymentExitGame (eth:0x48d7A6bbc428bca019A560cF3e8EA5364395Aad3) {
    +++ description: None
      values.$libraries:
-        ["eth:0xf38380bbf08961123960fAd630a0609906849751","eth:0x24c0a84090135AD04F257C85E10db6B4A74E0738","eth:0x5E84DF30ce17A9AC34E5474fc37a9c2267454518","eth:0x081d7B167a94E7421Ea5D0016C3D01E0cFf6B557","eth:0x5d3EE50E31293B45A7eb8B864c0B015E169AC7D8","eth:0x9e3108FB11cAEDA64e264B2953a0eDa81cf1a650","eth:0xEf6133d149460C9B79e132517934f77F1E62b23e","eth:0x7A8C0D7F1e6dBe36AB3A9adE0C44a0b868bB703F","eth:0x4f05855B6dF026726037500D10D91652b5C9e784","eth:0x67C3E5524dBE05B54fE08c3D4af65c273B87E630"]
    }
```

```diff
-   Status: DELETED
    contract  (eth:0x4f05855B6dF026726037500D10D91652b5C9e784)
    +++ description: None
```

```diff
-   Status: DELETED
    contract  (eth:0x5d3EE50E31293B45A7eb8B864c0B015E169AC7D8)
    +++ description: None
```

```diff
-   Status: DELETED
    contract  (eth:0x5E84DF30ce17A9AC34E5474fc37a9c2267454518)
    +++ description: None
```

```diff
-   Status: DELETED
    contract  (eth:0x67C3E5524dBE05B54fE08c3D4af65c273B87E630)
    +++ description: None
```

```diff
-   Status: DELETED
    contract  (eth:0x7A8C0D7F1e6dBe36AB3A9adE0C44a0b868bB703F)
    +++ description: None
```

```diff
-   Status: DELETED
    contract  (eth:0x9e3108FB11cAEDA64e264B2953a0eDa81cf1a650)
    +++ description: None
```

```diff
-   Status: DELETED
    contract  (eth:0xEf6133d149460C9B79e132517934f77F1E62b23e)
    +++ description: None
```

```diff
-   Status: DELETED
    contract  (eth:0xf38380bbf08961123960fAd630a0609906849751)
    +++ description: None
```

Generated with discovered.json: 0x1f8048537a461604e8e7bf1759df87b8f8497e0b

# Diff at Tue, 04 Nov 2025 11:33:45 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1670682767
- current timestamp: 1670682767

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1670682767 (main branch discovery), not current.

```diff
    contract PaymentExitGame (eth:0x48d7A6bbc428bca019A560cF3e8EA5364395Aad3) {
    +++ description: None
      values.$libraries:
+        ["eth:0xf38380bbf08961123960fAd630a0609906849751","eth:0x24c0a84090135AD04F257C85E10db6B4A74E0738","eth:0x5E84DF30ce17A9AC34E5474fc37a9c2267454518","eth:0x081d7B167a94E7421Ea5D0016C3D01E0cFf6B557","eth:0x5d3EE50E31293B45A7eb8B864c0B015E169AC7D8","eth:0x9e3108FB11cAEDA64e264B2953a0eDa81cf1a650","eth:0xEf6133d149460C9B79e132517934f77F1E62b23e","eth:0x7A8C0D7F1e6dBe36AB3A9adE0C44a0b868bB703F","eth:0x4f05855B6dF026726037500D10D91652b5C9e784","eth:0x67C3E5524dBE05B54fE08c3D4af65c273B87E630"]
    }
```

```diff
+   Status: CREATED
    contract  (eth:0x081d7B167a94E7421Ea5D0016C3D01E0cFf6B557)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (eth:0x24c0a84090135AD04F257C85E10db6B4A74E0738)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (eth:0x4f05855B6dF026726037500D10D91652b5C9e784)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (eth:0x5d3EE50E31293B45A7eb8B864c0B015E169AC7D8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (eth:0x5E84DF30ce17A9AC34E5474fc37a9c2267454518)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (eth:0x67C3E5524dBE05B54fE08c3D4af65c273B87E630)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (eth:0x7A8C0D7F1e6dBe36AB3A9adE0C44a0b868bB703F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (eth:0x9e3108FB11cAEDA64e264B2953a0eDa81cf1a650)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (eth:0xEf6133d149460C9B79e132517934f77F1E62b23e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (eth:0xf38380bbf08961123960fAd630a0609906849751)
    +++ description: None
```

Generated with discovered.json: 0xb99409115ed3bc3dcea6b50b2cb2816a0632be36

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x08b2c136a90ac44d67b174b104ce052d91ddcab9

# Diff at Mon, 14 Jul 2025 12:45:30 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 16154924
- current block number: 16154924

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 16154924 (main branch discovery), not current.

```diff
    contract Erc20Vault (0x070cB1270A4B2bA53c81CeF89d0FD584Ed4F430B) {
    +++ description: None
      address:
-        "0x070cB1270A4B2bA53c81CeF89d0FD584Ed4F430B"
+        "eth:0x070cB1270A4B2bA53c81CeF89d0FD584Ed4F430B"
      values.depositVerifiers.0:
-        "0xD876aeb3a443FBC03B7349AAc115E9054563CD82"
+        "eth:0xD876aeb3a443FBC03B7349AAc115E9054563CD82"
      values.depositVerifiers.1:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.getEffectiveDepositVerifier:
-        "0xD876aeb3a443FBC03B7349AAc115E9054563CD82"
+        "eth:0xD876aeb3a443FBC03B7349AAc115E9054563CD82"
      implementationNames.0x070cB1270A4B2bA53c81CeF89d0FD584Ed4F430B:
-        "Erc20Vault"
      implementationNames.eth:0x070cB1270A4B2bA53c81CeF89d0FD584Ed4F430B:
+        "Erc20Vault"
    }
```

```diff
    contract PlasmaFramework (0x0D4C1222f5e839a911e2053860e45F18921D72ac) {
    +++ description: None
      address:
-        "0x0D4C1222f5e839a911e2053860e45F18921D72ac"
+        "eth:0x0D4C1222f5e839a911e2053860e45F18921D72ac"
      values.authority:
-        "0x22405c1782913fb676bc74Ef54a60727B0e1026F"
+        "eth:0x22405c1782913fb676bc74Ef54a60727B0e1026F"
      values.getMaintainer:
-        "0x27b4C9e627F66eB3c7Bf0E98751Bd721615D3B21"
+        "eth:0x27b4C9e627F66eB3c7Bf0E98751Bd721615D3B21"
      implementationNames.0x0D4C1222f5e839a911e2053860e45F18921D72ac:
-        "PlasmaFramework"
      implementationNames.eth:0x0D4C1222f5e839a911e2053860e45F18921D72ac:
+        "PlasmaFramework"
    }
```

```diff
    EOA  (0x22405c1782913fb676bc74Ef54a60727B0e1026F) {
    +++ description: None
      address:
-        "0x22405c1782913fb676bc74Ef54a60727B0e1026F"
+        "eth:0x22405c1782913fb676bc74Ef54a60727B0e1026F"
    }
```

```diff
    EOA  (0x27b4C9e627F66eB3c7Bf0E98751Bd721615D3B21) {
    +++ description: None
      address:
-        "0x27b4C9e627F66eB3c7Bf0E98751Bd721615D3B21"
+        "eth:0x27b4C9e627F66eB3c7Bf0E98751Bd721615D3B21"
    }
```

```diff
    contract EthVault (0x3Eed23eA148D356a72CA695DBCe2fceb40a32ce0) {
    +++ description: None
      address:
-        "0x3Eed23eA148D356a72CA695DBCe2fceb40a32ce0"
+        "eth:0x3Eed23eA148D356a72CA695DBCe2fceb40a32ce0"
      values.depositVerifiers.0:
-        "0x649f37203c365DE759c8fc8CA35beBF5448F70Be"
+        "eth:0x649f37203c365DE759c8fc8CA35beBF5448F70Be"
      values.depositVerifiers.1:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.getEffectiveDepositVerifier:
-        "0x649f37203c365DE759c8fc8CA35beBF5448F70Be"
+        "eth:0x649f37203c365DE759c8fc8CA35beBF5448F70Be"
      implementationNames.0x3Eed23eA148D356a72CA695DBCe2fceb40a32ce0:
-        "EthVault"
      implementationNames.eth:0x3Eed23eA148D356a72CA695DBCe2fceb40a32ce0:
+        "EthVault"
    }
```

```diff
    contract PaymentExitGame (0x48d7A6bbc428bca019A560cF3e8EA5364395Aad3) {
    +++ description: None
      address:
-        "0x48d7A6bbc428bca019A560cF3e8EA5364395Aad3"
+        "eth:0x48d7A6bbc428bca019A560cF3e8EA5364395Aad3"
      implementationNames.0x48d7A6bbc428bca019A560cF3e8EA5364395Aad3:
-        "PaymentExitGame"
      implementationNames.eth:0x48d7A6bbc428bca019A560cF3e8EA5364395Aad3:
+        "PaymentExitGame"
    }
```

```diff
    contract ETHDepositVerifier (0x649f37203c365DE759c8fc8CA35beBF5448F70Be) {
    +++ description: None
      address:
-        "0x649f37203c365DE759c8fc8CA35beBF5448F70Be"
+        "eth:0x649f37203c365DE759c8fc8CA35beBF5448F70Be"
      implementationNames.0x649f37203c365DE759c8fc8CA35beBF5448F70Be:
-        ""
      implementationNames.eth:0x649f37203c365DE759c8fc8CA35beBF5448F70Be:
+        ""
    }
```

```diff
    contract ERC20DepositVerifier (0xD876aeb3a443FBC03B7349AAc115E9054563CD82) {
    +++ description: None
      address:
-        "0xD876aeb3a443FBC03B7349AAc115E9054563CD82"
+        "eth:0xD876aeb3a443FBC03B7349AAc115E9054563CD82"
      implementationNames.0xD876aeb3a443FBC03B7349AAc115E9054563CD82:
-        ""
      implementationNames.eth:0xD876aeb3a443FBC03B7349AAc115E9054563CD82:
+        ""
    }
```

```diff
+   Status: CREATED
    contract Erc20Vault (0x070cB1270A4B2bA53c81CeF89d0FD584Ed4F430B)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PlasmaFramework (0x0D4C1222f5e839a911e2053860e45F18921D72ac)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EthVault (0x3Eed23eA148D356a72CA695DBCe2fceb40a32ce0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PaymentExitGame (0x48d7A6bbc428bca019A560cF3e8EA5364395Aad3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ETHDepositVerifier (0x649f37203c365DE759c8fc8CA35beBF5448F70Be)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20DepositVerifier (0xD876aeb3a443FBC03B7349AAc115E9054563CD82)
    +++ description: None
```

Generated with discovered.json: 0x7c42df5a50647ccf64eea3493ecc9a7bf689e16d

# Diff at Tue, 04 Mar 2025 10:39:30 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 16154924
- current block number: 16154924

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 16154924 (main branch discovery), not current.

```diff
    contract Erc20Vault (0x070cB1270A4B2bA53c81CeF89d0FD584Ed4F430B) {
    +++ description: None
      sinceBlock:
+        9687286
    }
```

```diff
    contract PlasmaFramework (0x0D4C1222f5e839a911e2053860e45F18921D72ac) {
    +++ description: None
      sinceBlock:
+        9687257
    }
```

```diff
    contract EthVault (0x3Eed23eA148D356a72CA695DBCe2fceb40a32ce0) {
    +++ description: None
      sinceBlock:
+        9687270
    }
```

```diff
    contract PaymentExitGame (0x48d7A6bbc428bca019A560cF3e8EA5364395Aad3) {
    +++ description: None
      sinceBlock:
+        9687476
    }
```

```diff
    contract ETHDepositVerifier (0x649f37203c365DE759c8fc8CA35beBF5448F70Be) {
    +++ description: None
      sinceBlock:
+        9687268
    }
```

```diff
    contract ERC20DepositVerifier (0xD876aeb3a443FBC03B7349AAc115E9054563CD82) {
    +++ description: None
      sinceBlock:
+        9687281
    }
```

Generated with discovered.json: 0x22c4d8b727e2092da7ce1b8640f331872e8be9a5

# Diff at Mon, 14 Oct 2024 10:53:27 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 16154924
- current block number: 16154924

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 16154924 (main branch discovery), not current.

```diff
    contract Erc20Vault (0x070cB1270A4B2bA53c81CeF89d0FD584Ed4F430B) {
    +++ description: None
      sourceHashes:
+        ["0xd782393522c4b13f91b789a821bd38ba6238b49e1488e701aefe6e9402344572"]
    }
```

```diff
    contract PlasmaFramework (0x0D4C1222f5e839a911e2053860e45F18921D72ac) {
    +++ description: None
      sourceHashes:
+        ["0x4337d3128a631d1b4f82a9ac02d2a461ef9b0aa7221fee00fd10a49736acbb6e"]
    }
```

```diff
    contract EthVault (0x3Eed23eA148D356a72CA695DBCe2fceb40a32ce0) {
    +++ description: None
      sourceHashes:
+        ["0x63a556881f43e9c0e34ce5ecc046e510dbaa80fa44c7805dcf06d8644bc509e8"]
    }
```

```diff
    contract PaymentExitGame (0x48d7A6bbc428bca019A560cF3e8EA5364395Aad3) {
    +++ description: None
      sourceHashes:
+        ["0xfd5384956dd8b536ce35315bd551abba275ef61d520ece5dadca2c751e09ff0f"]
    }
```

