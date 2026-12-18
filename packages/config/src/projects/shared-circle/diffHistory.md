Generated with discovered.json: 0xf30505d79c7b8e9d4d1caa3981083a1ad1c92314

# Diff at Thu, 17 Dec 2026 09:56:52 GMT:

- id: cf7a5efe
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@3b8d25022de66cba8b5d575cd61f34f130fbc4f0 block: 1794568206
- current timestamp: 1794568206

## Description

Add explicit UUPS upgrade permissions on owner for Circle GatewayMinter and GatewayWallet.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794568206 (main branch discovery), not current.

```diff
    EOA (eth:0x2A6A86466F181721ec8ff946967b56f1AA4758c5) {
    +++ description: None
      receivedPermissions.1.description:
+        "upgrade the GatewayWallet implementation."
      receivedPermissions.1.role:
-        "admin"
+        ".owner"
    }
```

```diff
    EOA (eth:0x3c54FFa14d01EF3A555106007A4fED6E8964aAB6) {
    +++ description: None
      receivedPermissions.1.description:
+        "upgrade the GatewayMinter implementation."
      receivedPermissions.1.role:
-        "admin"
+        ".owner"
    }
```

Generated with discovered.json: 0xb2f92a8304d71796e22157266e334652917283ee

# Diff at Mon, 14 Dec 2026 17:53:16 GMT:

- id: 34d4fff3
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1794568206
- current timestamp: 1794568206

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794568206 (main branch discovery), not current.

```diff
    contract MessageTransmitter (eth:0x0a992d191DEeC32aFe36203Ad87D7d289a738F81) [tokens/circle/MessageTransmitter] {
    +++ description: Part of CCTP
      values.$bytecodeAddresses:
+        ["eth:0x45434453413A20696E76616c6964207369676E61","eth:0x5061757361626C653A2063616C6C657220697320","eth:0x65206E6F6E63652E20417474656d707465642074","eth:0x75636365656454797065644d656D566965772F63","eth:0xB2f38107A18f8599331677C14374Fd3A952fb2c8"]
    }
```

```diff
    contract GatewayMinter (eth:0x2222222d7164433c4C09B0b0D809a9b52C04C205) [tokens/circle/GatewayMinter] {
    +++ description: Entrypoint or minter of USDC on this chain for the Gateway protocol.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0xc2ff68068362AEa1ca22a3896d05B2B812ce51B1"]
    }
```

```diff
    contract TokenMessengerV2 (eth:0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d) [tokens/circle/TokenMessenger] {
    +++ description: Part of CCTP
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x3a20696E73756666696369656e742062616C616e","eth:0x44656E796C69737461626C653a206163636f756E","eth:0x75636365656444656E796C69737461626c653A20","eth:0x81D40F21F12A8F0E3252Bccb954D722d4c464B64"]
    }
```

```diff
    contract GatewayWallet (eth:0x77777777Dcc4d5A8B6E418Fd04D8997ef11000eE) [tokens/circle/GatewayWallet] {
    +++ description: Exit point or burner of USDC on this chain for the Gateway protocol.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0xB8Fef48C49E97bAf12BC34fd53C221E00d7b2D62","eth:0xF7a6D9D7Df917c072ac8987A820c58aA27A0e798"]
    }
```

```diff
    contract MessageTransmitterV2 (eth:0x81D40F21F12A8F0E3252Bccb954D722d4c464B64) [tokens/circle/MessageTransmitter] {
    +++ description: Part of CCTP
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x20617420307868616e646c655265636569766555","eth:0x5369676e6174757265207468726573686F6C6420","eth:0x75636365656454797065644d656D566965772F63"]
    }
```

```diff
    contract USD Coin Token (eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48) [tokens/circle/USDC] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0x20616c6c6f77616E636546696174546f6B656e3A","eth:0x2062616C616E636546696174546f6b656E3a2063","eth:0x656420616C6C6F77616E63652062656c6F77207A","eth:0x75636365656446696174546F6b656E3a206e6577","eth:0x800C32EaA2a6c93cF4CB51794450ED77fBfbB172"]
    }
```

```diff
    contract SeizureRegistry (eth:0xA669f564133A1612dbd6f5E579863aA0a34448Bd) [N/A] {
    +++ description: USDC minter that re-mints seized balances: the secondary market burner records the balance of a blocklisted address once per address and CCTP domain and mints the same amount of USDC on Ethereum to an allowlisted recipient. The blocklisted balance stays frozen and is not burned, and the recorded amount is not verified onchain.
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x58bAC990b6BAaB92140bC0eFA849e7A0c50237bC","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"]
    }
```

```diff
    contract TokenMessenger (eth:0xBd3fa81B58Ba92a82136038B25aDec7066af3155) [tokens/circle/TokenMessenger] {
    +++ description: Part of CCTP
      values.$bytecodeAddresses:
+        ["eth:0x0a992d191DEeC32aFe36203Ad87D7d289a738F81","eth:0x52656D6f746520546f6B656e4d657373656e6765","eth:0x5361666545524332303A204552433230206f7065","eth:0xB2f38107A18f8599331677C14374Fd3A952fb2c8"]
    }
```

```diff
    contract TokenMinter (eth:0xc4922d64a24675E16e1586e3e3Aa56C06fABe907) [tokens/circle/TokenMinter] {
    +++ description: Part of CCTP: Used for automated access control for minting.
      values.$bytecodeAddresses:
+        ["eth:0x416464726573733a20696E73756666696369656E"]
    }
```

```diff
    contract MasterMinter (eth:0xE982615d461DD5cD06575BbeA87624fda4e3de17) [shared-circle/MasterMinter] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract TokenMinterV2 (eth:0xfd78EE919681417d192449715b2594ab58f5D002) [tokens/circle/TokenMinter] {
    +++ description: Part of CCTP: Used for automated access control for minting.
      values.$bytecodeAddresses:
+        ["eth:0x416464726573733a20696E73756666696369656E"]
    }
```

Generated with discovered.json: 0x97ccde58608ca55ab43bfa105bf534c1799519b3

# Diff at Mon, 07 Dec 2026 10:11:40 GMT:

- id: 063e5b4a
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1794568206
- current timestamp: 1794568206

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794568206 (main branch discovery), not current.

```diff
    contract MessageTransmitter (eth:0x0a992d191DEeC32aFe36203Ad87D7d289a738F81) [tokens/circle/MessageTransmitter] {
    +++ description: Part of CCTP
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract GatewayMinter (eth:0x2222222d7164433c4C09B0b0D809a9b52C04C205) [tokens/circle/GatewayMinter] {
    +++ description: Entrypoint or minter of USDC on this chain for the Gateway protocol.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract GatewayWallet (eth:0x77777777Dcc4d5A8B6E418Fd04D8997ef11000eE) [tokens/circle/GatewayWallet] {
    +++ description: Exit point or burner of USDC on this chain for the Gateway protocol.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract MessageTransmitterV2 (eth:0x81D40F21F12A8F0E3252Bccb954D722d4c464B64) [tokens/circle/MessageTransmitter] {
    +++ description: Part of CCTP
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SeizureRegistry (eth:0xA669f564133A1612dbd6f5E579863aA0a34448Bd) [N/A] {
    +++ description: USDC minter that re-mints seized balances: the secondary market burner records the balance of a blocklisted address once per address and CCTP domain and mints the same amount of USDC on Ethereum to an allowlisted recipient. The blocklisted balance stays frozen and is not burned, and the recorded amount is not verified onchain.
      values.$precompilesIncomplete:
+        true
    }
```

Generated with discovered.json: 0x2d2aeb6eaf3a7b6908955f2ffffac0565258c3dd

# Diff at Fri, 13 Nov 2026 13:04:09 GMT:

- id: 10752709
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ced572b97485e6dc1fc02f958ee2a731593430e block: 1794319734
- current timestamp: 1794568206

## Description

The SeizureRegistry address manager allowlisted a third recipient, the EOA eth:0x2C09c8D14BEbC30eA924c97288aace9cc379f8A6. The secondary market burner then recorded the balance of the blocklisted address 0xcc47af4deb357882331e0776f0d7a7a495a40bfa on Arbitrum (domain 3) and minted 300,000 USDC on Ethereum to that recipient. On Arbitrum the address still holds its 300,000.006 USDC, frozen.

## Watched changes

```diff
    contract SeizureRegistry (eth:0xA669f564133A1612dbd6f5E579863aA0a34448Bd) [N/A] {
    +++ description: USDC minter that re-mints seized balances: the secondary market burner records the balance of a blocklisted address once per address and CCTP domain and mints the same amount of USDC on Ethereum to an allowlisted recipient. The blocklisted balance stays frozen and is not burned, and the recorded amount is not verified onchain.
+++ description: Recipients that re-minted USDC can be sent to, managed by the address manager.
      values.allowedRecipients.2:
+        "eth:0x2C09c8D14BEbC30eA924c97288aace9cc379f8A6"
      values.totalSecondaryMarketBurnedAmount:
-        4561333500000
+        4861333500000
    }
```

Generated with discovered.json: 0x5f1f84e9ee1684da75d880cc964b94f9a4e0c25b

# Diff at Tue, 10 Nov 2026 17:10:23 GMT:

- id: 21d6d469
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3e7f80c2eb530702e907f902d428416a31e27855 block: 1791379304
- current timestamp: 1794319734

## Description

The SeizureRegistry address manager allowlisted a second recipient, the EOA eth:0xd1E1fa2056096499aF88F2Ebbf1b15Df81b271B4. The secondary market burner then recorded the balances of the blocklisted address 0x290b6eBBdCA04EE984fB8617E1B92DeEA23052e3 on five CCTP domains (Ethereum, Avalanche, Arbitrum, Base, Polygon PoS) and minted 4,180,098.5 USDC on Ethereum to that recipient. Nothing is burned: on Ethereum the blocklisted address still holds its 4,103,255.55 USDC, frozen. The recorded balances are not verified onchain.

Config: the SeizureRegistry description says that the blocklisted balance stays frozen instead of calling it written off.

## Watched changes

```diff
    contract SeizureRegistry (eth:0xA669f564133A1612dbd6f5E579863aA0a34448Bd) [N/A] {
    +++ description: USDC minter that re-mints seized balances: the secondary market burner records the balance of a blocklisted address once per address and CCTP domain and mints the same amount of USDC on Ethereum to an allowlisted recipient. The blocklisted balance stays frozen and is not burned, and the recorded amount is not verified onchain.
+++ description: Recipients that re-minted USDC can be sent to, managed by the address manager.
      values.allowedRecipients.1:
+        "eth:0xd1E1fa2056096499aF88F2Ebbf1b15Df81b271B4"
      values.totalSecondaryMarketBurnedAmount:
-        381235000000
+        4561333500000
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791379304 (main branch discovery), not current.

```diff
    EOA (eth:0x0837EDBb99E3e8Fc740337014f690F92102a0038) {
    +++ description: None
      receivedPermissions.0.description:
-        "record the written-off balance of a blocklisted address and mint the same amount of USDC to an allowlisted recipient, within the minter allowance."
+        "record the frozen balance of a blocklisted address and mint the same amount of USDC to an allowlisted recipient, within the minter allowance."
    }
```

```diff
    contract SeizureRegistry (eth:0xA669f564133A1612dbd6f5E579863aA0a34448Bd) [N/A] {
    +++ description: USDC minter that re-mints seized balances: the secondary market burner records the balance of a blocklisted address once per address and CCTP domain and mints the same amount of USDC on Ethereum to an allowlisted recipient. The blocklisted balance stays frozen and is not burned, and the recorded amount is not verified onchain.
      description:
-        "USDC minter that re-mints seized balances. When the balance of a blocklisted address on any CCTP domain is written off, the secondary market burner records it once per address and domain and mints the same amount of USDC on Ethereum to an allowlisted recipient. The written-off balance is not verified onchain, so minting is bounded only by the allowance the MasterMinter controllers grant this contract."
+        "USDC minter that re-mints seized balances: the secondary market burner records the balance of a blocklisted address once per address and CCTP domain and mints the same amount of USDC on Ethereum to an allowlisted recipient. The blocklisted balance stays frozen and is not burned, and the recorded amount is not verified onchain."
    }
```

Generated with discovered.json: 0x7e7a0c98e032cfcd6c0e4488e1e55c2d08759802

# Diff at Wed, 07 Oct 2026 13:25:53 GMT:

- id: 84ae3c9d
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@55f4b3477e6346921fce4e816d219b472a5aacf0 block: 1790852086
- current timestamp: 1791379304

## Description

The USDC minter added on Sep 28 (0xA669) is now verified as SeizureRegistry and named and described accordingly. It lets a secondary market burner role record the written-off USDC balance of a blocklisted address on any CCTP domain and mint the same amount on Ethereum to an allowlisted recipient; the written-off balance is not verified onchain. Its first re-mint, on Oct 5, minted 381,235 USDC for the blocklisted Ethereum address 0x3f77 to the only allowed recipient, the EOA 0xb3E3. The owner (an EOA, which can also upgrade it) and the role holders are now modelled as permissions.

## Watched changes

```diff
    contract SeizureRegistry (eth:0xA669f564133A1612dbd6f5E579863aA0a34448Bd) [N/A] {
    +++ description: USDC minter that re-mints seized balances. When the balance of a blocklisted address on any CCTP domain is written off, the secondary market burner records it once per address and domain and mints the same amount of USDC on Ethereum to an allowlisted recipient. The written-off balance is not verified onchain, so minting is bounded only by the allowance the MasterMinter controllers grant this contract.
+++ description: Recipients that re-minted USDC can be sent to, managed by the address manager.
      values.allowedRecipients.0:
+        "eth:0xb3E33c0375E4BD50A5255B8292bA08EbFa759933"
      values.totalSecondaryMarketBurnedAmount:
-        0
+        381235000000
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790852086 (main branch discovery), not current.

```diff
    EOA (eth:0x162aB6063C172013F03F55D10e8531F3436E31B5) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xA669f564133A1612dbd6f5E579863aA0a34448Bd","description":"replace the secondary market burner, hash updater, rescuer and address manager.","role":".owner"}
      receivedPermissions.0.description:
+        "upgrade the implementation."
      receivedPermissions.0.role:
-        "admin"
+        ".owner"
    }
```

```diff
    contract SeizureRegistry (eth:0xA669f564133A1612dbd6f5E579863aA0a34448Bd) [N/A] {
    +++ description: USDC minter that re-mints seized balances. When the balance of a blocklisted address on any CCTP domain is written off, the secondary market burner records it once per address and domain and mints the same amount of USDC on Ethereum to an allowlisted recipient. The written-off balance is not verified onchain, so minting is bounded only by the allowance the MasterMinter controllers grant this contract.
      name:
-        "UnverifiedUSDCMinter"
+        "SeizureRegistry"
      unverified:
-        true
      description:
-        "Upgradeable contract with an unverified implementation that is registered as a USDC minter in the USDC token contract. Its minting allowance is set by its MasterMinter controllers."
+        "USDC minter that re-mints seized balances. When the balance of a blocklisted address on any CCTP domain is written off, the secondary market burner records it once per address and domain and mints the same amount of USDC on Ethereum to an allowlisted recipient. The written-off balance is not verified onchain, so minting is bounded only by the allowance the MasterMinter controllers grant this contract."
      values.addressManager:
+        "eth:0xD8192E257630394aBf289fb350482264aa700cB2"
+++ description: Recipients that re-minted USDC can be sent to, managed by the address manager.
      values.allowedRecipients:
+        []
      values.hashUpdater:
+        "eth:0x96cc15F1920E700c2fDC06546071BC44c6D62Ae2"
      values.owner:
+        "eth:0x162aB6063C172013F03F55D10e8531F3436E31B5"
      values.pendingOwner:
+        "eth:0x0000000000000000000000000000000000000000"
      values.rescuer:
+        "eth:0xEAc54284b1Eb10132c7204cF6265ae1ae122BC86"
      values.secondaryMarketBurner:
+        "eth:0x0837EDBb99E3e8Fc740337014f690F92102a0038"
      values.TOKEN:
+        "eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
      values.totalSecondaryMarketBurnedAmount:
+        0
      values.UPGRADE_INTERFACE_VERSION:
+        "5.0.0"
      implementationNames.eth:0x58bAC990b6BAaB92140bC0eFA849e7A0c50237bC:
-        ""
+        "SeizureRegistry"
      sourceHashes:
+        ["0xf66f390c3291bc5b8725bf8fa36d64494b91e8cfb2b717b52e85adcc68dcdd50","0x69d58c583f7c1689f33f52112c458212177cc01844f86873c742231206d49e50"]
      fieldMeta:
+        {"allowedRecipients":{"description":"Recipients that re-minted USDC can be sent to, managed by the address manager."}}
    }
```

Generated with discovered.json: 0x46218e18424428617ce5cde598a2c9ec3f36973b

# Diff at Thu, 01 Oct 2026 11:10:44 GMT:

- id: 6a2a9ffc
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed7cdd77b1978c118fb9b1f824ae6cb10dfb566e block: 1788793431
- current timestamp: 1790852086

## Description

New USDC minter eth:0xA669f564133A1612dbd6f5E579863aA0a34448Bd added, with two new MasterMinter controllers (EOAs) managing it. Its minting allowance is currently 0.

## Watched changes

```diff
    contract USD Coin Token (eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48) [tokens/circle/USDC] {
    +++ description: None
+++ description: All minters, ignoring their 'allowed amount'
      values.minters.31:
+        "eth:0xA669f564133A1612dbd6f5E579863aA0a34448Bd"
    }
```

```diff
    contract MasterMinter (eth:0xE982615d461DD5cD06575BbeA87624fda4e3de17) [shared-circle/MasterMinter] {
    +++ description: None
+++ description: Can manage minters in USDC contracts refering to this contract as masterMinter
      values.controllers.41:
+        "eth:0xfB9a1Af976e70113b6879a70144cDECe1EA8C42c"
+++ description: Can manage minters in USDC contracts refering to this contract as masterMinter
      values.controllers.42:
+        "eth:0x1238060eedfF5cBc9929f53DFee5C986F52b27f3"
    }
```

```diff
+   Status: CREATED
    contract UnverifiedUSDCMinter (eth:0xA669f564133A1612dbd6f5E579863aA0a34448Bd) [N/A]
    +++ description: Upgradeable contract with an unverified implementation that is registered as a USDC minter in the USDC token contract. Its minting allowance is set by its MasterMinter controllers.
```

## Source code changes

```diff
.../.flat/UnverifiedUSDCMinter/ERC1967Proxy.p.sol  | 612 +++++++++++++++++++++
 1 file changed, 612 insertions(+)
```

Generated with discovered.json: 0xe4b0d85c98a40ed022276b4faad8b4b68f0c4cf4

# Diff at Mon, 07 Sep 2026 15:05:06 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@041f4be232de31648e9a26f8b80fa8f2d65fc60d block: 1788265075
- current timestamp: 1788793431

## Description

Minters added.

## Watched changes

```diff
    contract USD Coin Token (eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48) [tokens/circle/USDC] {
    +++ description: None
+++ description: All minters, ignoring their 'allowed amount'
      values.minters.27:
+        "eth:0x89661a593106fF15B24B8DD25ab8Efad63cFEEA7"
+++ description: All minters, ignoring their 'allowed amount'
      values.minters.28:
+        "eth:0xe898a5C06C1166178495e0faf27dae8dd4C97096"
+++ description: All minters, ignoring their 'allowed amount'
      values.minters.29:
+        "eth:0x93Cb3290185Be000AfAeAd63c47C40EBcE86Bf7E"
+++ description: All minters, ignoring their 'allowed amount'
      values.minters.30:
+        "eth:0x7BdDBa3607517a3a06B75C1Fad1744D571De9A2D"
    }
```

```diff
    contract MasterMinter (eth:0xE982615d461DD5cD06575BbeA87624fda4e3de17) [shared-circle/MasterMinter] {
    +++ description: None
+++ description: Can manage minters in USDC contracts refering to this contract as masterMinter
      values.controllers.37:
+        "eth:0xFe1e61E23698d619235B88936eF670AcF9FB398B"
+++ description: Can manage minters in USDC contracts refering to this contract as masterMinter
      values.controllers.38:
+        "eth:0x162Bd3604c3bAfF49F91bA845ad79c6B2Cc7682E"
+++ description: Can manage minters in USDC contracts refering to this contract as masterMinter
      values.controllers.39:
+        "eth:0x3F1d9e1b241C918eFd1564018eE0e1Dc3C429d2f"
+++ description: Can manage minters in USDC contracts refering to this contract as masterMinter
      values.controllers.40:
+        "eth:0x6e1965bA05D34E0772754779B9e8Fb5EF7e73F2D"
    }
```

Generated with discovered.json: 0x9ee3fb3bbe2758a687b27294533d2123d3062164

# Diff at Tue, 01 Sep 2026 12:19:06 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@971c51541a4e32a7dcee1adc458d42516d2950ec block: 1785844480
- current timestamp: 1788265075

## Description

Minters added.

## Watched changes

```diff
    contract MasterMinter (eth:0xE982615d461DD5cD06575BbeA87624fda4e3de17) [shared-circle/MasterMinter] {
    +++ description: None
+++ description: Can manage minters in USDC contracts refering to this contract as masterMinter
      values.controllers.33:
+        "eth:0x9138a70014749f7F3f9B7a5b5c159b14779EdB6d"
+++ description: Can manage minters in USDC contracts refering to this contract as masterMinter
      values.controllers.34:
+        "eth:0xD05850359114bfE0b37A0Af048E1E8F9f7ce8275"
+++ description: Can manage minters in USDC contracts refering to this contract as masterMinter
      values.controllers.35:
+        "eth:0xfe0F536D7Ea2eD598fd54993F03208B03de1916E"
+++ description: Can manage minters in USDC contracts refering to this contract as masterMinter
      values.controllers.36:
+        "eth:0x86274d6Ed4301f40d5E28D5805cEa0E7DC4ee049"
    }
```

Generated with discovered.json: 0x061709928cfddc7e1223ac5c7bc1b4fa6436a8c9

# Diff at Tue, 04 Aug 2026 13:19:46 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@36c0588f2e6fd433fcb60f558353b75cea40247d block: 1785325389
- current timestamp: 1785844480

## Description

The increased address limit lets discovery reach the two enabled CCTP V2 attesters. The transitive USDC minting permission now resolves through MessageTransmitterV2 to those attesters instead of stopping at the transmitter.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785325389 (main branch discovery), not current.

```diff
    contract MessageTransmitterV2 (eth:0x81D40F21F12A8F0E3252Bccb954D722d4c464B64) [tokens/circle/MessageTransmitter] {
    +++ description: Part of CCTP
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","description":"mint the token in the bounds of a preset minting allowance","role":".minters","via":[{"address":"eth:0xfd78EE919681417d192449715b2594ab58f5D002"},{"address":"eth:0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d"}]}]
    }
```

Generated with discovered.json: 0x30eaac3c7e667993bac9dbd203174b79f87eea0a

# Diff at Wed, 29 Jul 2026 12:10:59 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@aa8a66c60dd068866cc6883eb64714f2f3e69afa block: 1780925583
- current timestamp: 1785325389

## Description

GatewayWallet was upgraded. The new implementation separates the power to remove EIP-1271 contract signers from the allowlister, adds owner-managed TEE signers that can vouch for burn intents on behalf of contract accounts, and disables ownership renunciation. A new disallowlister and TEE signer were configured; the existing burn signer remains active.

GatewayWallet diff: https://disco.l2beat.com/diff/eth:0x09E3740c97C7413693B7e07C32D42C53CD050d27/eth:0xF7a6D9D7Df917c072ac8987A820c58aA27A0e798

## Watched changes

```diff
    contract GatewayWallet (eth:0x77777777Dcc4d5A8B6E418Fd04D8997ef11000eE) [tokens/circle/GatewayWallet] {
    +++ description: Exit point or burner of USDC on this chain for the Gateway protocol.
      sourceHashes.1:
-        "0x58abac7a9c89cc1bb5e3008040a2a14acbee3ba234aab0da096e9163c2ba3962"
+        "0x9be4bc0a852d86d084188555ae4446289dbb638f0ac69478dffed14c6f9925af"
      values.$implementation:
-        "eth:0x09E3740c97C7413693B7e07C32D42C53CD050d27"
+        "eth:0xF7a6D9D7Df917c072ac8987A820c58aA27A0e798"
      values.$pastUpgrades.4:
+        ["2026-07-23T19:32:11.000Z","0x9032a846cd5f1fe703f17ab9b6015966a4f953412483a90d822992eeec99699d",["eth:0xF7a6D9D7Df917c072ac8987A820c58aA27A0e798"]]
      values.$upgradeCount:
-        4
+        5
      values.contractSignersDisallowlister:
+        "eth:0xaf8f5B407023a4b0a1861E69Bff4BCa151f15444"
      implementationNames.eth:0x09E3740c97C7413693B7e07C32D42C53CD050d27:
-        "GatewayWallet"
      implementationNames.eth:0xF7a6D9D7Df917c072ac8987A820c58aA27A0e798:
+        "GatewayWallet"
    }
```

```diff
    contract MessageTransmitterV2 (eth:0x81D40F21F12A8F0E3252Bccb954D722d4c464B64) [tokens/circle/MessageTransmitter] {
    +++ description: Part of CCTP
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","description":"mint the token in the bounds of a preset minting allowance","role":".minters","via":[{"address":"eth:0xfd78EE919681417d192449715b2594ab58f5D002"},{"address":"eth:0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d"}]}]
    }
```

## Source code changes

```diff
.../GatewayWallet/GatewayWallet.sol                | 279 ++++++++++++++++++---
 1 file changed, 238 insertions(+), 41 deletions(-)
```

Generated with discovered.json: 0x2dfc931693fc9e1b350509014ab4f02baaf2998c

# Diff at Fri, 12 Jun 2026 10:19:02 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1780925583
- current timestamp: 1780925583

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780925583 (main branch discovery), not current.

```diff
    contract MessageTransmitter (eth:0x0a992d191DEeC32aFe36203Ad87D7d289a738F81) [tokens/circle/MessageTransmitter] {
    +++ description: Part of CCTP
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract GatewayMinter (eth:0x2222222d7164433c4C09B0b0D809a9b52C04C205) [tokens/circle/GatewayMinter] {
    +++ description: Entrypoint or minter of USDC on this chain for the Gateway protocol.
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract TokenMessengerV2 (eth:0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d) [tokens/circle/TokenMessenger] {
    +++ description: Part of CCTP
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    EOA  (eth:0x2A6A86466F181721ec8ff946967b56f1AA4758c5) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
    }
```

```diff
    EOA  (eth:0x3c54FFa14d01EF3A555106007A4fED6E8964aAB6) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
    }
```

```diff
    contract GatewayWallet (eth:0x77777777Dcc4d5A8B6E418Fd04D8997ef11000eE) [tokens/circle/GatewayWallet] {
    +++ description: Exit point or burner of USDC on this chain for the Gateway protocol.
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    EOA  (eth:0x807a96288A1A408dBC13DE2b1d087d10356395d2) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
    }
```

```diff
    contract MessageTransmitterV2 (eth:0x81D40F21F12A8F0E3252Bccb954D722d4c464B64) [tokens/circle/MessageTransmitter] {
    +++ description: Part of CCTP
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract USD Coin Token (eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48) [tokens/circle/USDC] {
    +++ description: None
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    EOA  (eth:0xa820A620F638114F3Eb45df87382383322dDBC49) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
    }
```

```diff
    EOA  (eth:0xB7569E9eB64eaEd5C4166E510b4F6fF54ef42258) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
    }
```

```diff
    contract TokenMessenger (eth:0xBd3fa81B58Ba92a82136038B25aDec7066af3155) [tokens/circle/TokenMessenger] {
    +++ description: Part of CCTP
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

Generated with discovered.json: 0x8db925cfda4eecd0daac9c67eeb525c719a4d62c

# Diff at Mon, 08 Jun 2026 14:18:41 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1780925583

## Description

initial discovery of cctp v1, v2 and gateway.

## Initial discovery

```diff
+   Status: CREATED
    contract MessageTransmitter (eth:0x0a992d191DEeC32aFe36203Ad87D7d289a738F81) [tokens/circle/MessageTransmitter]
    +++ description: Part of CCTP
```

```diff
+   Status: CREATED
    contract GatewayMinter (eth:0x2222222d7164433c4C09B0b0D809a9b52C04C205) [tokens/circle/GatewayMinter]
    +++ description: Entrypoint or minter of USDC on this chain for the Gateway protocol.
```

```diff
+   Status: CREATED
    contract TokenMessengerV2 (eth:0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d) [tokens/circle/TokenMessenger]
    +++ description: Part of CCTP
```

```diff
+   Status: CREATED
    contract GatewayWallet (eth:0x77777777Dcc4d5A8B6E418Fd04D8997ef11000eE) [tokens/circle/GatewayWallet]
    +++ description: Exit point or burner of USDC on this chain for the Gateway protocol.
```

```diff
+   Status: CREATED
    contract MessageTransmitterV2 (eth:0x81D40F21F12A8F0E3252Bccb954D722d4c464B64) [tokens/circle/MessageTransmitter]
    +++ description: Part of CCTP
```

```diff
+   Status: CREATED
    contract USD Coin Token (eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48) [tokens/circle/USDC]
    +++ description: None
```

```diff
+   Status: CREATED
    contract TokenMessenger (eth:0xBd3fa81B58Ba92a82136038B25aDec7066af3155) [tokens/circle/TokenMessenger]
    +++ description: Part of CCTP
```

```diff
+   Status: CREATED
    contract TokenMinter (eth:0xc4922d64a24675E16e1586e3e3Aa56C06fABe907) [tokens/circle/TokenMinter]
    +++ description: Part of CCTP: Used for automated access control for minting.
```

```diff
+   Status: CREATED
    contract MasterMinter (eth:0xE982615d461DD5cD06575BbeA87624fda4e3de17) [shared-circle/MasterMinter]
    +++ description: None
```

```diff
+   Status: CREATED
    contract TokenMinterV2 (eth:0xfd78EE919681417d192449715b2594ab58f5D002) [tokens/circle/TokenMinter]
    +++ description: Part of CCTP: Used for automated access control for minting.
```
