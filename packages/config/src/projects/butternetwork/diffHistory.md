Generated with discovered.json: 0x7cee8ee9e997d436662a0bcb3cc69c8bcae3032e

# Diff at Mon, 21 Dec 2026 22:12:15 GMT:

- id: c3fa6f76
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@190a858fda2900ca46e0b90e492e350256aa7da6 block: 1794824811
- current timestamp: 1797891071

## Description

On Ethereum and Base:
- The Butter Reserve pays out with 1 of 4 release signatures (before: 2 of 7).
- The freeze window before a payout is 90s (before: 180s).
- Safe 0xAAAa (2/3) is no longer an admin. One 3/5 Safe controls the bridge and another 3/5 Safe the reserve.
- One new relayer, five in total.

## Watched changes

```diff
    contract Butter Bridge (base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [butternetwork/Bridge] {
    +++ description: Butter's bridge endpoint. Inbound messages from the MAP relay chain need a proof that the verifier accepts and become pending payments. After the release delay, a payment that is not frozen is released from the reserve with release signatures for the reserve to check. Relaying, releasing, freezing and all configuration are restricted by the authority.
+++ description: Seconds between an inbound message and the earliest release of its payment, the window to freeze it.
+++ severity: HIGH
      values.releaseDelay:
-        180
+        90
    }
```

```diff
    contract SafeL2 (base:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA) [GnosisSafe] {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"base:0xACC31A6756B60304C03d6626fc98c062E4539CCA","description":"upgrade the Butter Bridge, replace its verifier and reserve, replace the verifier's signer set and quorum, shorten the release delay, unfreeze payments and change all roles, without delay.","role":".adminRole"},{"permission":"interact","from":"base:0xcCC7B6cb4BE1E57787e76Ab8989F4C34726aEccC","description":"allow any address as a withdrawal target and withdraw the reserve's funds to it without release signatures, and change all roles of the reserve, without delay.","role":".adminRole"}]
    }
```

```diff
    contract Butter AuthorityManager (base:0xACC31A6756B60304C03d6626fc98c062E4539CCA) [butternetwork/AuthorityManager] {
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
+++ description: Members of ADMIN_ROLE can reconfigure the AuthorityManager itself, including role membership and the function-to-role mappings that govern attached Butter contracts.
+++ severity: HIGH
      values.adminRole.1:
-        "base:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA"
      values.relayers.4:
+        "base:0x9c9A4b36da9C3dc7161CcE8e70EaD290055Df9d1"
    }
```

```diff
    contract Butter AuthorityManager (base:0xcCC7B6cb4BE1E57787e76Ab8989F4C34726aEccC) [butternetwork/AuthorityManager] {
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
+++ description: Members of ADMIN_ROLE can reconfigure the AuthorityManager itself, including role membership and the function-to-role mappings that govern attached Butter contracts.
+++ severity: HIGH
      values.adminRole.1:
-        "base:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA"
    }
```

```diff
    contract Butter Reserve (base:0xf95f0359704A66DB38d159e5A99721F069f30D9c) [N/A] {
    +++ description: Liquidity reserve of the Butter Bridge, running unverified code.
+++ severity: HIGH
      values.releaseSigners.0:
-        "base:0xF3F2F289f5b4698A9Aa57c530174157430EF9325"
+++ severity: HIGH
      values.releaseSigners.1:
-        "base:0x15C39a3C937B06DA2be9Ff4c533Dd253B085bbcc"
+++ severity: HIGH
      values.releaseSigners.2:
-        "base:0x67Dbe4A22215607DC71B21fFC540Eb6089Fc455d"
+++ severity: HIGH
      values.releaseSigners.3:
-        "base:0xB29Ae6Cd54F572Bc6c0C363094ac4E604adAFE96"
+++ severity: HIGH
      values.releaseSigners.1:
+        "base:0x02f1B31db486A97Beeb3ef7A89fED19cFebc41fF"
+++ severity: HIGH
      values.releaseSigners.6:
-        "base:0x02f1B31db486A97Beeb3ef7A89fED19cFebc41fF"
+        "base:0xB29Ae6Cd54F572Bc6c0C363094ac4E604adAFE96"
+++ severity: HIGH
      values.releaseThreshold:
-        2
+        1
    }
```

```diff
    contract Butter Bridge (eth:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [butternetwork/Bridge] {
    +++ description: Butter's bridge endpoint. Inbound messages from the MAP relay chain need a proof that the verifier accepts and become pending payments. After the release delay, a payment that is not frozen is released from the reserve with release signatures for the reserve to check. Relaying, releasing, freezing and all configuration are restricted by the authority.
+++ description: Seconds between an inbound message and the earliest release of its payment, the window to freeze it.
+++ severity: HIGH
      values.releaseDelay:
-        180
+        90
    }
```

```diff
    contract SafeL2 (eth:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0xACC31A6756B60304C03d6626fc98c062E4539CCA","description":"upgrade the Butter Bridge, replace its verifier and reserve, replace the verifier's signer set and quorum, shorten the release delay, unfreeze payments and change all roles, without delay.","role":".adminRole"}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0xcCC7B6cb4BE1E57787e76Ab8989F4C34726aEccC","description":"allow any address as a withdrawal target and withdraw the reserve's funds to it without release signatures, and change all roles of the reserve, without delay.","role":".adminRole"}
    }
```

```diff
    contract Butter AuthorityManager (eth:0xACC31A6756B60304C03d6626fc98c062E4539CCA) [butternetwork/AuthorityManager] {
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
+++ description: Members of ADMIN_ROLE can reconfigure the AuthorityManager itself, including role membership and the function-to-role mappings that govern attached Butter contracts.
+++ severity: HIGH
      values.adminRole.1:
-        "eth:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA"
      values.relayers.4:
+        "eth:0x9c9A4b36da9C3dc7161CcE8e70EaD290055Df9d1"
    }
```

```diff
    contract Butter AuthorityManager (eth:0xcCC7B6cb4BE1E57787e76Ab8989F4C34726aEccC) [butternetwork/AuthorityManager] {
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
+++ description: Members of ADMIN_ROLE can reconfigure the AuthorityManager itself, including role membership and the function-to-role mappings that govern attached Butter contracts.
+++ severity: HIGH
      values.adminRole.1:
-        "eth:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA"
    }
```

```diff
    contract Butter Reserve (eth:0xf95f0359704A66DB38d159e5A99721F069f30D9c) [N/A] {
    +++ description: Liquidity reserve of the Butter Bridge, running unverified code.
+++ severity: HIGH
      values.releaseSigners.0:
-        "eth:0xF3F2F289f5b4698A9Aa57c530174157430EF9325"
+++ severity: HIGH
      values.releaseSigners.1:
-        "eth:0x15C39a3C937B06DA2be9Ff4c533Dd253B085bbcc"
+++ severity: HIGH
      values.releaseSigners.2:
-        "eth:0x67Dbe4A22215607DC71B21fFC540Eb6089Fc455d"
+++ severity: HIGH
      values.releaseSigners.3:
-        "eth:0xB29Ae6Cd54F572Bc6c0C363094ac4E604adAFE96"
+++ severity: HIGH
      values.releaseSigners.1:
+        "eth:0x02f1B31db486A97Beeb3ef7A89fED19cFebc41fF"
+++ severity: HIGH
      values.releaseSigners.6:
-        "eth:0x02f1B31db486A97Beeb3ef7A89fED19cFebc41fF"
+        "eth:0xB29Ae6Cd54F572Bc6c0C363094ac4E604adAFE96"
+++ severity: HIGH
      values.releaseThreshold:
-        2
+        1
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794824811 (main branch discovery), not current.

```diff
    contract Butter Reserve (base:0xf95f0359704A66DB38d159e5A99721F069f30D9c) [N/A] {
    +++ description: Liquidity reserve of the Butter Bridge, running unverified code.
+++ severity: HIGH
      values.releaseSigners:
+        ["base:0xF3F2F289f5b4698A9Aa57c530174157430EF9325","base:0x15C39a3C937B06DA2be9Ff4c533Dd253B085bbcc","base:0x67Dbe4A22215607DC71B21fFC540Eb6089Fc455d","base:0xB29Ae6Cd54F572Bc6c0C363094ac4E604adAFE96","base:0x753553071C45bFD953862a96c31A2AA4184DC05b","base:0x98e86Bf8f703B98151e03379F01911FD168991EA","base:0x02f1B31db486A97Beeb3ef7A89fED19cFebc41fF"]
      fieldMeta.releaseSigners:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Butter Reserve (eth:0xf95f0359704A66DB38d159e5A99721F069f30D9c) [N/A] {
    +++ description: Liquidity reserve of the Butter Bridge, running unverified code.
+++ severity: HIGH
      values.releaseSigners:
+        ["eth:0xF3F2F289f5b4698A9Aa57c530174157430EF9325","eth:0x15C39a3C937B06DA2be9Ff4c533Dd253B085bbcc","eth:0x67Dbe4A22215607DC71B21fFC540Eb6089Fc455d","eth:0xB29Ae6Cd54F572Bc6c0C363094ac4E604adAFE96","eth:0x753553071C45bFD953862a96c31A2AA4184DC05b","eth:0x98e86Bf8f703B98151e03379F01911FD168991EA","eth:0x02f1B31db486A97Beeb3ef7A89fED19cFebc41fF"]
      fieldMeta.releaseSigners:
+        {"severity":"HIGH"}
    }
```

```diff
+   Status: CREATED
    EOA (base:0x02f1B31db486A97Beeb3ef7A89fED19cFebc41fF)
    +++ description: None
```

```diff
+   Status: CREATED
    EOA (base:0x753553071C45bFD953862a96c31A2AA4184DC05b)
    +++ description: None
```

Generated with discovered.json: 0x117d12f3b3628c4d8cb7369db3a31b5177f59275

# Diff at Mon, 14 Dec 2026 17:52:44 GMT:

- id: e96b5641
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1794824811
- current timestamp: 1794824811

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794824811 (main branch discovery), not current.

```diff
    contract Butter Bridge (base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [butternetwork/Bridge] {
    +++ description: Butter's bridge endpoint. Inbound messages from the MAP relay chain need a proof that the verifier accepts and become pending payments. After the release delay, a payment that is not frozen is released from the reserve with release signatures for the reserve to check. Relaying, releasing, freezing and all configuration are restricted by the authority.
      values.$adminProvenance:
+        "zero"
    }
```

```diff
    contract SafeL2 (base:0x9987463102993e177b107e0cE97a0420428D1999) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SafeL2 (base:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Butter Verifier (base:0xC1eFc08ab7481a9303D1670e8f955ABb38Cd69D4) [N/A] {
    +++ description: Verifier of inbound Butter Bridge messages from the MAP relay chain, running unverified code. Its getters name a signer set and a quorum.
      values.$adminProvenance:
+        "zero"
    }
```

```diff
    contract SafeL2 (base:0xfF0d780312BE250abA9Ef3Ba85166D3F7807CFFF) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Butter Bridge (eth:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [butternetwork/Bridge] {
    +++ description: Butter's bridge endpoint. Inbound messages from the MAP relay chain need a proof that the verifier accepts and become pending payments. After the release delay, a payment that is not frozen is released from the reserve with release signatures for the reserve to check. Relaying, releasing, freezing and all configuration are restricted by the authority.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x57ab46D8aF007aB3FdB9Af81Da189e1068feFdC0","eth:0x5d287A93366C0ADa471440699966B34B6cd6bFa6","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","eth:0xa614f803B6FD780986A42c78Ec9c7f77e6DeD13C"]
    }
```

```diff
    contract SafeL2 (eth:0x9987463102993e177b107e0cE97a0420428D1999) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Butter Verifier (eth:0xA6a02d654c9a941EB95e8A925655903aD77BBe6B) [N/A] {
    +++ description: Verifier of inbound Butter Bridge messages from the MAP relay chain, running unverified code. Its getters name a signer set and a quorum.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x0000317Bec33Af037b5fAb2028f52d14658F6A56","eth:0x57ab46D8aF007aB3FdB9Af81Da189e1068feFdC0","eth:0x5e55955D31eC6632eaC30aa10Ef35185E9cd1cE3"]
    }
```

```diff
    contract SafeL2 (eth:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Butter AuthorityManager (eth:0xACC31A6756B60304C03d6626fc98c062E4539CCA) [butternetwork/AuthorityManager] {
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
      values.$bytecodeAddresses:
+        ["eth:0xffFffFFfffFFffFFFFFfffFFFFff000000000000"]
    }
```

```diff
    contract Butter AuthorityManager (eth:0xcCC7B6cb4BE1E57787e76Ab8989F4C34726aEccC) [butternetwork/AuthorityManager] {
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
      values.$bytecodeAddresses:
+        ["eth:0xffFffFFfffFFffFFFFFfffFFFFff000000000000"]
    }
```

```diff
    contract Butter Reserve (eth:0xf95f0359704A66DB38d159e5A99721F069f30D9c) [N/A] {
    +++ description: Liquidity reserve of the Butter Bridge, running unverified code.
      values.$bytecodeAddresses:
+        ["eth:0x0000317Bec33Af037b5fAb2028f52d14658F6A56","eth:0xa614f803B6FD780986A42c78Ec9c7f77e6DeD13C","eth:0xf95f0359704A66DB38d159e5A99721F069f30D9c"]
    }
```

```diff
    contract Safe (eth:0xfF0d780312BE250abA9Ef3Ba85166D3F7807CFFF) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x2f2c9d4ca665e41f5cf561317b7c0177154f18f1

# Diff at Mon, 07 Dec 2026 10:10:25 GMT:

- id: fc872a86
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1794824811
- current timestamp: 1794824811

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794824811 (main branch discovery), not current.

```diff
    contract SafeL2 (eth:0x9987463102993e177b107e0cE97a0420428D1999) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Butter Verifier (eth:0xA6a02d654c9a941EB95e8A925655903aD77BBe6B) [N/A] {
    +++ description: Verifier of inbound Butter Bridge messages from the MAP relay chain, running unverified code. Its getters name a signer set and a quorum.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SafeL2 (eth:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Butter Reserve (eth:0xf95f0359704A66DB38d159e5A99721F069f30D9c) [N/A] {
    +++ description: Liquidity reserve of the Butter Bridge, running unverified code.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Safe (eth:0xfF0d780312BE250abA9Ef3Ba85166D3F7807CFFF) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x9ee1550c6d026f9b851993d33a216c3d8723e023

# Diff at Mon, 16 Nov 2026 10:28:08 GMT:

- id: 5aa16a25
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a804ec828ab17a3a4cb8da9318a87814cec12858 block: 1794320084
- current timestamp: 1794824811

## Description

The 2/3 Safe 0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA upgraded the Butter Bridge on Base through the AuthorityManager, re-initialized and unpaused it: https://disco.l2beat.com/diff/base:0xa2bd213E4e5655125A8c18D716184b6b11F45F25/base:0x23fF8a1bB41FAa8A491aacF8e466AdeF2051200F. The Ethereum bridge at the same address runs the same code with the same roles, and discovery now watches it too. The new code is a rewrite:
- Inbound messages from the MAP relay chain (22776) need a proof that a new verifier accepts (base:0xC1eFc08ab7481a9303D1670e8f955ABb38Cd69D4, eth:0xA6a02d654c9a941EB95e8A925655903aD77BBe6B). Its implementation is unverified and its getters show a signer set of 2 of 3 EOAs. The bridge no longer uses the MAP LightNode and VerifyTool, so the trust moves from MAP's validator set to these 3 keys and the bridge admins.
- An accepted message becomes a pending payment. After the releaseDelay of 180 s it is released from a new reserve, 0xf95f0359704A66DB38d159e5A99721F069f30D9c on both chains, with release signatures that the reserve checks. The reserve is unverified, has releaseThreshold 2 and its own AuthorityManager. On Ethereum it holds about 30k USDC, 30k USDT and 10 WETH, on Base nothing.
- Admins act without delay, and each Safe alone is enough. On forks of both chains, the 2/3 Safe replaced the verifier's signers with a 1 of 1 set of its choice, and as reserve admin it allowed an address and withdrew the reserve's funds to it without release signatures. The bridge admins are the 2/3 Safe and the 3/5 Safe 0x9987463102993e177b107e0cE97a0420428D1999, the reserve admins the 2/3 Safe and the 3/5 Safe 0xfF0d780312BE250abA9Ef3Ba85166D3F7807CFFF. The bridge admins can also upgrade, replace the verifier and reserve, shorten the delay and unfreeze.
- 4 relayer EOAs submit messages and release payments. Guardian EOAs (2 on Base, 3 on Ethereum) can pause, freeze payments, extend the delay, lower limits, close routes, disable tokens, sweep stray balances to the reserve and remove verifier signers.
- retryMessageIn and emergencyWithdraw are gone. rescue moves only tokens the bridge never listed, sweep moves stray balances to the reserve. A payout that fails to reach the recipient goes to failedReceiver, the 2/3 Safe.

ETHBEAT verified the bridge implementation on Basescan from an exact Sourcify match, and the two verifier proxies (plain ERC1967Proxy) on Etherscan. No public source exists for the verifier implementations and the reserve.

Config: Ethereum added to discovery. Bridge template for the new code, the AuthorityManager tracks the role of each restricted function, and the admin, guardian and relayer permissions name what each role can do. Full-ABI fields for the unverified verifier and reserve. The LightNode and VerifyTool templates match nothing anymore and are removed. The GnosisSafe template gets the Safe 1.5.0 L2 shape.

## Watched changes

```diff
    contract Butter Bridge (base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [butternetwork/Bridge] {
    +++ description: Butter's bridge endpoint. Inbound messages from the MAP relay chain need a proof that the verifier accepts and become pending payments. After the release delay, a payment that is not frozen is released from the reserve with release signatures for the reserve to check. Relaying, releasing, freezing and all configuration are restricted by the authority.
      name:
-        "Bridge"
+        "Butter Bridge"
      sourceHashes.1:
-        "0xcdcece1862e16da26424ca2364fc88c7dc2ac699b0bb37e0540a885a07c6b585"
+        "0xb4587cd94ae4de51e134b442a936b6f2cac4b01cc2c67aceefe5b7828d095993"
      values.$implementation:
-        "base:0xa2bd213E4e5655125A8c18D716184b6b11F45F25"
+        "base:0x23fF8a1bB41FAa8A491aacF8e466AdeF2051200F"
      values.$pastUpgrades.6:
+        ["2026-11-12T14:50:38.000Z","0x47a79ef6598215e1f5e1264fb4a7fccee8c35a6dbca65091ebc8834bf8c54922",["base:0x23fF8a1bB41FAa8A491aacF8e466AdeF2051200F"]]
      values.$upgradeCount:
-        6
+        7
      values.getImplementation:
-        "base:0xa2bd213E4e5655125A8c18D716184b6b11F45F25"
      values.getRelay:
-        [22776,"base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56"]
      values.getServiceContract:
-        ["base:0x4200000000000000000000000000000000000006","base:0x0001805c0B57DBd48B5c5c26E237a135dDC678ae","base:0xfeE31a1FD7FcA0E05428ff751242e46F6D5769a6","base:0x0000000000000000000000000000000000000000","base:0x0000000000000000000000000000000000000000"]
      values.getTransferOutFailedReceiver:
-        "base:0x0000000000000000000000000000000000000000"
+++ severity: MEDIUM
      values.paused:
-        true
+        false
+++ description: Receives a payout when the transfer to the recipient fails.
+++ severity: HIGH
      values.failedReceiver:
+        "base:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA"
      values.relayChainId:
+        22776
+++ description: Bridge contract on the MAP relay chain that messages are sent to.
      values.relayMos:
+        "base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56"
+++ description: Seconds between an inbound message and the earliest release of its payment, the window to freeze it.
+++ severity: HIGH
      values.releaseDelay:
+        180
+++ description: Contract that holds the liquidity and pays out released payments.
+++ severity: HIGH
      values.reserve:
+        "base:0xf95f0359704A66DB38d159e5A99721F069f30D9c"
+++ description: Contract that checks the proof of each inbound message.
+++ severity: HIGH
      values.verifier:
+        "base:0xC1eFc08ab7481a9303D1670e8f955ABb38Cd69D4"
      values.wToken:
+        "base:0x4200000000000000000000000000000000000006"
      errors:
-        {"getServiceContract":"Processing error occurred.","proxiableUUID":"Processing error occurred."}
      implementationNames.base:0xa2bd213E4e5655125A8c18D716184b6b11F45F25:
-        "Bridge"
      implementationNames.base:0x23fF8a1bB41FAa8A491aacF8e466AdeF2051200F:
+        "Bridge"
      template:
+        "butternetwork/Bridge"
      description:
+        "Butter's bridge endpoint. Inbound messages from the MAP relay chain need a proof that the verifier accepts and become pending payments. After the release delay, a payment that is not frozen is released from the reserve with release signatures for the reserve to check. Relaying, releasing, freezing and all configuration are restricted by the authority."
      fieldMeta:
+        {"authority":{"severity":"HIGH","description":"AccessManager that decides who can call the restricted functions, upgrades included."},"verifier":{"severity":"HIGH","description":"Contract that checks the proof of each inbound message."},"reserve":{"severity":"HIGH","description":"Contract that holds the liquidity and pays out released payments."},"releaseDelay":{"severity":"HIGH","description":"Seconds between an inbound message and the earliest release of its payment, the window to freeze it."},"failedReceiver":{"severity":"HIGH","description":"Receives a payout when the transfer to the recipient fails."},"relayMos":{"description":"Bridge contract on the MAP relay chain that messages are sent to."},"paused":{"severity":"MEDIUM"}}
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
-   Status: DELETED
    contract LightNode (base:0x0001805c0B57DBd48B5c5c26E237a135dDC678ae) [N/A]
    +++ description: None
```

```diff
-   Status: DELETED
    contract Wrapped Ether Token (base:0x4200000000000000000000000000000000000006) [N/A]
    +++ description: None
```

```diff
    contract SafeL2 (base:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"base:0xcCC7B6cb4BE1E57787e76Ab8989F4C34726aEccC","description":"allow any address as a withdrawal target and withdraw the reserve's funds to it without release signatures, and change all roles of the reserve, without delay.","role":".adminRole"}
    }
```

```diff
    contract Butter AuthorityManager (base:0xACC31A6756B60304C03d6626fc98c062E4539CCA) [butternetwork/AuthorityManager] {
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
      values.guardians.0:
+        "base:0xDB3fF8ab8C1B853B0fA6B56f53b6bB181F51828B"
      values.guardians.1:
+        "base:0x617DEBa6b5C2466E29790134eDA768f4C752A2B4"
      values.relayers.0:
+        "base:0x8d2823A8E8351a7FB9E7BeDF71f02A17efa142fE"
      values.relayers.1:
+        "base:0x5C32207180259DA36B698E30Bc08cc62efA46d57"
      values.relayers.2:
+        "base:0xBb0D81cadF3A905a12E4f4238eA354BB703C22d0"
      values.relayers.3:
+        "base:0x369CE683d79bEE60806fb1D06eC5eAb536Befd2c"
      values.targetFunctionRoles.base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56:
+        [{"selector":"0xb0052121","roleId":1},{"selector":"0xff1d8a56","roleId":1},{"selector":"0x23e27a64","roleId":1},{"selector":"0x8456cb59","roleId":1},{"selector":"0xec13cc7b","roleId":1},{"selector":"0x3582c451","roleId":1},{"selector":"0xef9654f7","roleId":1},{"selector":"0x01681a62","roleId":1},{"selector":"0x8d66016a","roleId":1},{"selector":"0xad914bd6","roleId":1},{"selector":"0xe6443600","roleId":3},{"selector":"0x1da886be","roleId":3},{"selector":"0x70e160e3","roleId":3}]
      values.targetFunctionRoles.base:0xC1eFc08ab7481a9303D1670e8f955ABb38Cd69D4:
+        [{"selector":"0x3bad5426","roleId":1},{"selector":"0xb13289e4","roleId":1}]
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56","role":".authority"}
      directlyReceivedPermissions.1:
+        {"permission":"act","from":"base:0xC1eFc08ab7481a9303D1670e8f955ABb38Cd69D4","role":".authority"}
    }
```

```diff
-   Status: DELETED
    contract VerifyTool (base:0xc3393567DC2F1d071254E880c9f501641491471f) [N/A]
    +++ description: None
```

```diff
    contract Butter Bridge (eth:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [butternetwork/Bridge] {
    +++ description: Butter's bridge endpoint. Inbound messages from the MAP relay chain need a proof that the verifier accepts and become pending payments. After the release delay, a payment that is not frozen is released from the reserve with release signatures for the reserve to check. Relaying, releasing, freezing and all configuration are restricted by the authority.
      name:
-        "Bridge"
+        "Butter Bridge"
      sourceHashes.1:
-        "0xcdcece1862e16da26424ca2364fc88c7dc2ac699b0bb37e0540a885a07c6b585"
+        "0xb4587cd94ae4de51e134b442a936b6f2cac4b01cc2c67aceefe5b7828d095993"
      values.$implementation:
-        "eth:0x121355fc24792745F58d3153165017f0A0Eb2d1a"
+        "eth:0x5d287A93366C0ADa471440699966B34B6cd6bFa6"
      values.$pastUpgrades.7:
+        ["2026-11-12T02:02:23.000Z","0x4d5dfaa562322a87abefc16a73ecbd9a25d4e083678fdb641355876c8af45dd6",["eth:0x5d287A93366C0ADa471440699966B34B6cd6bFa6"]]
      values.$upgradeCount:
-        7
+        8
      values.getImplementation:
-        "eth:0x121355fc24792745F58d3153165017f0A0Eb2d1a"
      values.getRelay:
-        [22776,"eth:0x0000317Bec33Af037b5fAb2028f52d14658F6A56"]
      values.getServiceContract:
-        ["eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0x00071196A9129b7068404523E2047ef79F4Ed0de","eth:0xfeE31a1FD7FcA0E05428ff751242e46F6D5769a6","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000"]
      values.getTransferOutFailedReceiver:
-        "eth:0x0000000000000000000000000000000000000000"
+++ severity: MEDIUM
      values.paused:
-        true
+        false
+++ description: Receives a payout when the transfer to the recipient fails.
+++ severity: HIGH
      values.failedReceiver:
+        "eth:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA"
      values.relayChainId:
+        22776
+++ description: Bridge contract on the MAP relay chain that messages are sent to.
      values.relayMos:
+        "eth:0x0000317Bec33Af037b5fAb2028f52d14658F6A56"
+++ description: Seconds between an inbound message and the earliest release of its payment, the window to freeze it.
+++ severity: HIGH
      values.releaseDelay:
+        180
+++ description: Contract that holds the liquidity and pays out released payments.
+++ severity: HIGH
      values.reserve:
+        "eth:0xf95f0359704A66DB38d159e5A99721F069f30D9c"
+++ description: Contract that checks the proof of each inbound message.
+++ severity: HIGH
      values.verifier:
+        "eth:0xA6a02d654c9a941EB95e8A925655903aD77BBe6B"
      values.wToken:
+        "eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"
      errors:
-        {"getServiceContract":"Processing error occurred.","proxiableUUID":"Processing error occurred."}
      implementationNames.eth:0x121355fc24792745F58d3153165017f0A0Eb2d1a:
-        "Bridge"
      implementationNames.eth:0x5d287A93366C0ADa471440699966B34B6cd6bFa6:
+        "Bridge"
      template:
+        "butternetwork/Bridge"
      description:
+        "Butter's bridge endpoint. Inbound messages from the MAP relay chain need a proof that the verifier accepts and become pending payments. After the release delay, a payment that is not frozen is released from the reserve with release signatures for the reserve to check. Relaying, releasing, freezing and all configuration are restricted by the authority."
      fieldMeta:
+        {"authority":{"severity":"HIGH","description":"AccessManager that decides who can call the restricted functions, upgrades included."},"verifier":{"severity":"HIGH","description":"Contract that checks the proof of each inbound message."},"reserve":{"severity":"HIGH","description":"Contract that holds the liquidity and pays out released payments."},"releaseDelay":{"severity":"HIGH","description":"Seconds between an inbound message and the earliest release of its payment, the window to freeze it."},"failedReceiver":{"severity":"HIGH","description":"Receives a payout when the transfer to the recipient fails."},"relayMos":{"description":"Bridge contract on the MAP relay chain that messages are sent to."},"paused":{"severity":"MEDIUM"}}
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
-   Status: DELETED
    contract  (eth:0x00071196A9129b7068404523E2047ef79F4Ed0de) [N/A]
    +++ description: None
```

```diff
    contract SafeL2 (eth:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xACC31A6756B60304C03d6626fc98c062E4539CCA","description":"pause the Butter Bridge, freeze pending payments, extend the release delay, lower limits, close routes, disable tokens, revoke trusted addresses, sweep stray balances into the reserve and remove signers from the verifier.","role":".guardians"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xcCC7B6cb4BE1E57787e76Ab8989F4C34726aEccC","description":"allow any address as a withdrawal target and withdraw the reserve's funds to it without release signatures, and change all roles of the reserve, without delay.","role":".adminRole"}
    }
```

```diff
    contract Butter AuthorityManager (eth:0xACC31A6756B60304C03d6626fc98c062E4539CCA) [butternetwork/AuthorityManager] {
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
      values.guardians.0:
+        "eth:0xDB3fF8ab8C1B853B0fA6B56f53b6bB181F51828B"
      values.guardians.1:
+        "eth:0x617DEBa6b5C2466E29790134eDA768f4C752A2B4"
      values.guardians.2:
+        "eth:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA"
      values.relayers.0:
+        "eth:0x8d2823A8E8351a7FB9E7BeDF71f02A17efa142fE"
      values.relayers.1:
+        "eth:0x5C32207180259DA36B698E30Bc08cc62efA46d57"
      values.relayers.2:
+        "eth:0xBb0D81cadF3A905a12E4f4238eA354BB703C22d0"
      values.relayers.3:
+        "eth:0x369CE683d79bEE60806fb1D06eC5eAb536Befd2c"
      values.targetFunctionRoles.eth:0x0000317Bec33Af037b5fAb2028f52d14658F6A56:
+        [{"selector":"0xb0052121","roleId":1},{"selector":"0xff1d8a56","roleId":1},{"selector":"0x23e27a64","roleId":1},{"selector":"0x8456cb59","roleId":1},{"selector":"0xec13cc7b","roleId":1},{"selector":"0x3582c451","roleId":1},{"selector":"0xef9654f7","roleId":1},{"selector":"0x01681a62","roleId":1},{"selector":"0x8d66016a","roleId":1},{"selector":"0xad914bd6","roleId":1},{"selector":"0xe6443600","roleId":3},{"selector":"0x1da886be","roleId":3},{"selector":"0x70e160e3","roleId":3}]
      values.targetFunctionRoles.eth:0xA6a02d654c9a941EB95e8A925655903aD77BBe6B:
+        [{"selector":"0x3bad5426","roleId":1},{"selector":"0xb13289e4","roleId":1}]
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"eth:0x0000317Bec33Af037b5fAb2028f52d14658F6A56","role":".authority"}
      directlyReceivedPermissions.0.from:
-        "eth:0xfeE31a1FD7FcA0E05428ff751242e46F6D5769a6"
+        "eth:0xA6a02d654c9a941EB95e8A925655903aD77BBe6B"
    }
```

```diff
-   Status: DELETED
    contract Wrapped Ether Token (eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2) [N/A]
    +++ description: None
```

```diff
-   Status: DELETED
    contract Butter FeeService (eth:0xfeE31a1FD7FcA0E05428ff751242e46F6D5769a6) [butternetwork/FeeService]
    +++ description: Fee configuration contract used by Butter Bridge to calculate cross-chain message fees and select the fee recipient.
```

```diff
+   Status: CREATED
    contract Butter Verifier (base:0xC1eFc08ab7481a9303D1670e8f955ABb38Cd69D4) [N/A]
    +++ description: Verifier of inbound Butter Bridge messages from the MAP relay chain, running unverified code. Its getters name a signer set and a quorum.
```

```diff
+   Status: CREATED
    contract Butter AuthorityManager (base:0xcCC7B6cb4BE1E57787e76Ab8989F4C34726aEccC) [butternetwork/AuthorityManager]
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
```

```diff
+   Status: CREATED
    contract Butter Reserve (base:0xf95f0359704A66DB38d159e5A99721F069f30D9c) [N/A]
    +++ description: Liquidity reserve of the Butter Bridge, running unverified code.
```

```diff
+   Status: CREATED
    contract SafeL2 (base:0xfF0d780312BE250abA9Ef3Ba85166D3F7807CFFF) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Butter Verifier (eth:0xA6a02d654c9a941EB95e8A925655903aD77BBe6B) [N/A]
    +++ description: Verifier of inbound Butter Bridge messages from the MAP relay chain, running unverified code. Its getters name a signer set and a quorum.
```

```diff
+   Status: CREATED
    contract Butter AuthorityManager (eth:0xcCC7B6cb4BE1E57787e76Ab8989F4C34726aEccC) [butternetwork/AuthorityManager]
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
```

```diff
+   Status: CREATED
    contract Butter Reserve (eth:0xf95f0359704A66DB38d159e5A99721F069f30D9c) [N/A]
    +++ description: Liquidity reserve of the Butter Bridge, running unverified code.
```

```diff
+   Status: CREATED
    contract Safe (eth:0xfF0d780312BE250abA9Ef3Ba85166D3F7807CFFF) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
...:0xcCC7B6cb4BE1E57787e76Ab8989F4C34726aEccC.sol | 3813 ++++++++++++++++++++
 ...:0xcCC7B6cb4BE1E57787e76Ab8989F4C34726aEccC.sol | 3813 ++++++++++++++++++++
 .../Bridge.sol                                     | 2515 ++++++++-----
 .../OmniServiceProxy.p.sol                         |    0
 .../Bridge.sol                                     | 2515 ++++++++-----
 .../OmniServiceProxy.p.sol                         |    0
 .../dev/null                                       |  684 ----
 .../Butter FeeService.sol}                         |    0
 .../ERC1967Proxy.p.sol                             |  612 ++++
 .../ERC1967Proxy.p.sol                             |  612 ++++
 .../LightNode/LightNode.sol => /dev/null           | 2177 -----------
 .../LightNode/LightNodeProxy.p.sol => /dev/null    |  685 ----
 .../LightNodeProxy.p.sol => /dev/null              |  621 ----
 .../src/projects/butternetwork/.flat/Safe/Safe.sol | 1797 +++++++++
 .../butternetwork/.flat/Safe/SafeProxy.p.sol       |   42 +
 .../SafeL2.sol                                     | 1864 ++++++++++
 .../SafeProxy.p.sol                                |   42 +
 .../.flat@1794320084/VerifyTool.sol => /dev/null   | 2071 -----------
 .../dev/null                                       |   63 -
 .../dev/null                                       |   63 -
 20 files changed, 15653 insertions(+), 8336 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794320084 (main branch discovery), not current.

```diff
    contract Bridge (base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [N/A] {
    +++ description: None
      name:
-        "Butter Bridge"
+        "Bridge"
      template:
-        "butternetwork/Bridge"
      description:
-        "Butter's Base bridge endpoint. Outbound transfers lock or burn assets and emit messages for the MAP relay chain; inbound transfers execute only after a LightNode-validated receipt proof for the configured MAP relay contract. The bridge can mint configured mintable tokens, release escrowed assets, and invoke receiver callbacks, so compromise of validation, relay configuration, or management authority can lead to loss of bridged funds."
      values.feeService:
-        "base:0xfeE31a1FD7FcA0E05428ff751242e46F6D5769a6"
      values.lightNode:
-        "base:0x0001805c0B57DBd48B5c5c26E237a135dDC678ae"
      values.getServiceContract:
+        ["base:0x4200000000000000000000000000000000000006","base:0x0001805c0B57DBd48B5c5c26E237a135dDC678ae","base:0xfeE31a1FD7FcA0E05428ff751242e46F6D5769a6","base:0x0000000000000000000000000000000000000000","base:0x0000000000000000000000000000000000000000"]
      fieldMeta:
-        {"$implementation":{"severity":"HIGH","description":"Current implementation of the upgradeable Butter Bridge proxy.","type":"CODE_CHANGE"},"authority":{"severity":"HIGH","description":"Authority contract consulted by all Bridge management functions marked restricted. Its role members can pause the bridge, change supported tokens and service contracts, change the relay, configure trust-list entries, upgrade the Bridge implementation and, in implementations that have `emergencyWithdraw()`, withdraw any asset held by the Bridge.","type":"PERMISSION"},"getRelay":{"severity":"HIGH","description":"MAP relay contract whose MessageRelay events are accepted by this Bridge. A malicious or incorrectly configured relay address could make otherwise valid proofs execute the wrong messages."},"lightNode":{"severity":"HIGH","description":"LightNode used to validate MAP relay-chain headers and receipt proofs before Bridge messages are executed."},"feeService":{"severity":"HIGH","description":"FeeService used to calculate and route message fees. Its authority can change gas prices, base gas values, token decimals, and the fee receiver."},"paused":{"severity":"HIGH","description":"Whether bridge transfers and message execution are paused. The authority can toggle this circuit breaker.","type":"RISK_PARAMETER"},"getTransferOutFailedReceiver":{"severity":"HIGH","description":"Fallback recipient for assets when a destination-side receiver or swap callback fails. The configured authority can change where such recovered assets are sent."}}
      category:
-        {"name":"External Bridges","priority":1}
      errors:
+        {"getServiceContract":"Processing error occurred.","proxiableUUID":"Processing error occurred."}
    }
```

```diff
    contract LightNode (base:0x0001805c0B57DBd48B5c5c26E237a135dDC678ae) [N/A] {
    +++ description: None
      name:
-        "Butter MAP LightNode"
+        "LightNode"
      template:
-        "butternetwork/LightNode"
      description:
-        "Upgradeable MAP relay-chain light client used by Butter bridges. It verifies relay-chain headers with the stored BLS validator set and verifies receipt Merkle proofs against accepted headers. It is the destination-chain validation boundary for bridged messages."
      values.epochSummary:
-        {"epoch":535,"length":24}
      values.quorum:
-        16
      values.epochs:
+        [[510,16],[511,16],[512,16],[513,16],[514,16]]
      values.getEpoch:
+        [[510,24,"4780061539060024730768399828648754645399941339270215873607800507969595953734","19985217934364647596135268709052398002882852302894369071337808325189198473377"],[511,24,"4780061539060024730768399828648754645399941339270215873607800507969595953734","19985217934364647596135268709052398002882852302894369071337808325189198473377"],[512,24,"4780061539060024730768399828648754645399941339270215873607800507969595953734","19985217934364647596135268709052398002882852302894369071337808325189198473377"],[513,24,"4780061539060024730768399828648754645399941339270215873607800507969595953734","19985217934364647596135268709052398002882852302894369071337808325189198473377"],[514,24,"4780061539060024730768399828648754645399941339270215873607800507969595953734","19985217934364647596135268709052398002882852302894369071337808325189198473377"]]
      values.getValidators:
+        [["8739369211259850241880252225124298289681511544638005360915539035509473538633","19670414877542524056605759401625463891587619718145891947676095295477043727299","6424813397467225939383372278149399058808235725680367533883342514272214830936","13073832876269493091972331042652570758910831878888423708164201447728766912587","21452759790495502256614640843725439656680683420296314740045127533127135250450","13767090244337620434616708370081134099510133828569660461893524166872995670121","2710131206867674148611061880799548771833986675584159133445686366321858100902","6224868491248229244615605251908002776899941838059374017363681169942258565905","4704324463832528370473632964340859300871439762494446743596366728055687719718","15436177844858328816458056450930484234242889603505032568146414288634858255901","12446941716945247592251477942379730131503974918888001338402476131220778706703","14902059794046483296489399242686767122744314928460072627973610865831637389464","13562368493051191450775384853432301047272140294552644925205312002065273098779","10882435973950206990408514555535375445013195525914214031813460557135021741034","21059825912077455430564928123833869157811433011415943411524880484782421789134","21139573396046834931655302210579939209827463947813811892480640784135434047665","19807835492323094955690382758480318191918469788723625772912961249703551088438","10528848469061315958714692100132145106993350116319425156686055770548340814160","3632737238172217076225899763766220294129856947088044987957953664427645651103","4558343339871413968233268357844291820784952528366289864512620547402606548541","21517618609333764759938025483422665946678826499560843386100272365344035288793","17906863909342768432651345085285633197216126153007363545841232705006548340074","8269327874493734590170499855950828089608801215910647324443243908476195244331","20354674907652882245616791165713361038385113042280985346780827082635266692497","21800761313082184485904902224863807268638169436702110736679434992862952594464","693883408995402687633305249072370429637919133783155015094696678463515892108","20466959811760031078135731651052037479913903017181899752192383067820253538095","4228086908968889525920577064771026946424152390405662843464731159832479533131","6310117738495665580698890673376173444034574576911045176750279733808500708599","21191955023066462527086351988355838572391333952674574912291390155374374971765","8215638336238847337877451155719723635865238688780706140682653603428130678769","4688169267055480856180882124499177173899461765954530903271861401466082530669","15740354650190683059334612190443673082684637974077669621615221818508329071355","18999382110721731062668127325393653137190318112997732972253953611433131438963","10546345870017523117798018073687772268638321539701601164331466345903715206705","14708527659728808435920907450155581444521894592932277460489260768008252325108","20461390671709832957190289288324688710389694801321428017039500946902947579587","14954771723210420943145605508828735868040354113775017999732667169306927781123","1513007301856195395382487005021797514342949380328772126670981119838056402147","15276602686097677286256321962142618960639400099284326612142159313174478668760","2933017823923825806198602287052720191186207992085023384545455381385450735365","3980979643014095412095163061241257317420318528432464389953297811762004142281","19758143152162473845587260814353275537201659611547351603620117708176898237669","6532375777045141576247943213264352110176087956937306501666203889459619071595","443037107672888252457752774319680965248156197111853102264027787712953226748","17449055708895135370616713404224202233746494689810830309819676612437465816561","20220906140684084288674031370134938937568113504771379027940642046737331383328","14942254128356485914484117318678643968143148369697627743477255490257397935370"],["8739369211259850241880252225124298289681511544638005360915539035509473538633","19670414877542524056605759401625463891587619718145891947676095295477043727299","6424813397467225939383372278149399058808235725680367533883342514272214830936","13073832876269493091972331042652570758910831878888423708164201447728766912587","21452759790495502256614640843725439656680683420296314740045127533127135250450","13767090244337620434616708370081134099510133828569660461893524166872995670121","2710131206867674148611061880799548771833986675584159133445686366321858100902","6224868491248229244615605251908002776899941838059374017363681169942258565905","4704324463832528370473632964340859300871439762494446743596366728055687719718","15436177844858328816458056450930484234242889603505032568146414288634858255901","12446941716945247592251477942379730131503974918888001338402476131220778706703","14902059794046483296489399242686767122744314928460072627973610865831637389464","13562368493051191450775384853432301047272140294552644925205312002065273098779","10882435973950206990408514555535375445013195525914214031813460557135021741034","21059825912077455430564928123833869157811433011415943411524880484782421789134","21139573396046834931655302210579939209827463947813811892480640784135434047665","19807835492323094955690382758480318191918469788723625772912961249703551088438","10528848469061315958714692100132145106993350116319425156686055770548340814160","3632737238172217076225899763766220294129856947088044987957953664427645651103","4558343339871413968233268357844291820784952528366289864512620547402606548541","21517618609333764759938025483422665946678826499560843386100272365344035288793","17906863909342768432651345085285633197216126153007363545841232705006548340074","8269327874493734590170499855950828089608801215910647324443243908476195244331","20354674907652882245616791165713361038385113042280985346780827082635266692497","21800761313082184485904902224863807268638169436702110736679434992862952594464","693883408995402687633305249072370429637919133783155015094696678463515892108","20466959811760031078135731651052037479913903017181899752192383067820253538095","4228086908968889525920577064771026946424152390405662843464731159832479533131","6310117738495665580698890673376173444034574576911045176750279733808500708599","21191955023066462527086351988355838572391333952674574912291390155374374971765","8215638336238847337877451155719723635865238688780706140682653603428130678769","4688169267055480856180882124499177173899461765954530903271861401466082530669","15740354650190683059334612190443673082684637974077669621615221818508329071355","18999382110721731062668127325393653137190318112997732972253953611433131438963","10546345870017523117798018073687772268638321539701601164331466345903715206705","14708527659728808435920907450155581444521894592932277460489260768008252325108","20461390671709832957190289288324688710389694801321428017039500946902947579587","14954771723210420943145605508828735868040354113775017999732667169306927781123","1513007301856195395382487005021797514342949380328772126670981119838056402147","15276602686097677286256321962142618960639400099284326612142159313174478668760","2933017823923825806198602287052720191186207992085023384545455381385450735365","3980979643014095412095163061241257317420318528432464389953297811762004142281","19758143152162473845587260814353275537201659611547351603620117708176898237669","6532375777045141576247943213264352110176087956937306501666203889459619071595","443037107672888252457752774319680965248156197111853102264027787712953226748","17449055708895135370616713404224202233746494689810830309819676612437465816561","20220906140684084288674031370134938937568113504771379027940642046737331383328","14942254128356485914484117318678643968143148369697627743477255490257397935370"],["8739369211259850241880252225124298289681511544638005360915539035509473538633","19670414877542524056605759401625463891587619718145891947676095295477043727299","6424813397467225939383372278149399058808235725680367533883342514272214830936","13073832876269493091972331042652570758910831878888423708164201447728766912587","21452759790495502256614640843725439656680683420296314740045127533127135250450","13767090244337620434616708370081134099510133828569660461893524166872995670121","2710131206867674148611061880799548771833986675584159133445686366321858100902","6224868491248229244615605251908002776899941838059374017363681169942258565905","4704324463832528370473632964340859300871439762494446743596366728055687719718","15436177844858328816458056450930484234242889603505032568146414288634858255901","12446941716945247592251477942379730131503974918888001338402476131220778706703","14902059794046483296489399242686767122744314928460072627973610865831637389464","13562368493051191450775384853432301047272140294552644925205312002065273098779","10882435973950206990408514555535375445013195525914214031813460557135021741034","21059825912077455430564928123833869157811433011415943411524880484782421789134","21139573396046834931655302210579939209827463947813811892480640784135434047665","19807835492323094955690382758480318191918469788723625772912961249703551088438","10528848469061315958714692100132145106993350116319425156686055770548340814160","3632737238172217076225899763766220294129856947088044987957953664427645651103","4558343339871413968233268357844291820784952528366289864512620547402606548541","21517618609333764759938025483422665946678826499560843386100272365344035288793","17906863909342768432651345085285633197216126153007363545841232705006548340074","8269327874493734590170499855950828089608801215910647324443243908476195244331","20354674907652882245616791165713361038385113042280985346780827082635266692497","21800761313082184485904902224863807268638169436702110736679434992862952594464","693883408995402687633305249072370429637919133783155015094696678463515892108","20466959811760031078135731651052037479913903017181899752192383067820253538095","4228086908968889525920577064771026946424152390405662843464731159832479533131","6310117738495665580698890673376173444034574576911045176750279733808500708599","21191955023066462527086351988355838572391333952674574912291390155374374971765","8215638336238847337877451155719723635865238688780706140682653603428130678769","4688169267055480856180882124499177173899461765954530903271861401466082530669","15740354650190683059334612190443673082684637974077669621615221818508329071355","18999382110721731062668127325393653137190318112997732972253953611433131438963","10546345870017523117798018073687772268638321539701601164331466345903715206705","14708527659728808435920907450155581444521894592932277460489260768008252325108","20461390671709832957190289288324688710389694801321428017039500946902947579587","14954771723210420943145605508828735868040354113775017999732667169306927781123","1513007301856195395382487005021797514342949380328772126670981119838056402147","15276602686097677286256321962142618960639400099284326612142159313174478668760","2933017823923825806198602287052720191186207992085023384545455381385450735365","3980979643014095412095163061241257317420318528432464389953297811762004142281","19758143152162473845587260814353275537201659611547351603620117708176898237669","6532375777045141576247943213264352110176087956937306501666203889459619071595","443037107672888252457752774319680965248156197111853102264027787712953226748","17449055708895135370616713404224202233746494689810830309819676612437465816561","20220906140684084288674031370134938937568113504771379027940642046737331383328","14942254128356485914484117318678643968143148369697627743477255490257397935370"],["8739369211259850241880252225124298289681511544638005360915539035509473538633","19670414877542524056605759401625463891587619718145891947676095295477043727299","6424813397467225939383372278149399058808235725680367533883342514272214830936","13073832876269493091972331042652570758910831878888423708164201447728766912587","21452759790495502256614640843725439656680683420296314740045127533127135250450","13767090244337620434616708370081134099510133828569660461893524166872995670121","2710131206867674148611061880799548771833986675584159133445686366321858100902","6224868491248229244615605251908002776899941838059374017363681169942258565905","4704324463832528370473632964340859300871439762494446743596366728055687719718","15436177844858328816458056450930484234242889603505032568146414288634858255901","12446941716945247592251477942379730131503974918888001338402476131220778706703","14902059794046483296489399242686767122744314928460072627973610865831637389464","13562368493051191450775384853432301047272140294552644925205312002065273098779","10882435973950206990408514555535375445013195525914214031813460557135021741034","21059825912077455430564928123833869157811433011415943411524880484782421789134","21139573396046834931655302210579939209827463947813811892480640784135434047665","19807835492323094955690382758480318191918469788723625772912961249703551088438","10528848469061315958714692100132145106993350116319425156686055770548340814160","3632737238172217076225899763766220294129856947088044987957953664427645651103","4558343339871413968233268357844291820784952528366289864512620547402606548541","21517618609333764759938025483422665946678826499560843386100272365344035288793","17906863909342768432651345085285633197216126153007363545841232705006548340074","8269327874493734590170499855950828089608801215910647324443243908476195244331","20354674907652882245616791165713361038385113042280985346780827082635266692497","21800761313082184485904902224863807268638169436702110736679434992862952594464","693883408995402687633305249072370429637919133783155015094696678463515892108","20466959811760031078135731651052037479913903017181899752192383067820253538095","4228086908968889525920577064771026946424152390405662843464731159832479533131","6310117738495665580698890673376173444034574576911045176750279733808500708599","21191955023066462527086351988355838572391333952674574912291390155374374971765","8215638336238847337877451155719723635865238688780706140682653603428130678769","4688169267055480856180882124499177173899461765954530903271861401466082530669","15740354650190683059334612190443673082684637974077669621615221818508329071355","18999382110721731062668127325393653137190318112997732972253953611433131438963","10546345870017523117798018073687772268638321539701601164331466345903715206705","14708527659728808435920907450155581444521894592932277460489260768008252325108","20461390671709832957190289288324688710389694801321428017039500946902947579587","14954771723210420943145605508828735868040354113775017999732667169306927781123","1513007301856195395382487005021797514342949380328772126670981119838056402147","15276602686097677286256321962142618960639400099284326612142159313174478668760","2933017823923825806198602287052720191186207992085023384545455381385450735365","3980979643014095412095163061241257317420318528432464389953297811762004142281","19758143152162473845587260814353275537201659611547351603620117708176898237669","6532375777045141576247943213264352110176087956937306501666203889459619071595","443037107672888252457752774319680965248156197111853102264027787712953226748","17449055708895135370616713404224202233746494689810830309819676612437465816561","20220906140684084288674031370134938937568113504771379027940642046737331383328","14942254128356485914484117318678643968143148369697627743477255490257397935370"],["8739369211259850241880252225124298289681511544638005360915539035509473538633","19670414877542524056605759401625463891587619718145891947676095295477043727299","6424813397467225939383372278149399058808235725680367533883342514272214830936","13073832876269493091972331042652570758910831878888423708164201447728766912587","21452759790495502256614640843725439656680683420296314740045127533127135250450","13767090244337620434616708370081134099510133828569660461893524166872995670121","2710131206867674148611061880799548771833986675584159133445686366321858100902","6224868491248229244615605251908002776899941838059374017363681169942258565905","4704324463832528370473632964340859300871439762494446743596366728055687719718","15436177844858328816458056450930484234242889603505032568146414288634858255901","12446941716945247592251477942379730131503974918888001338402476131220778706703","14902059794046483296489399242686767122744314928460072627973610865831637389464","13562368493051191450775384853432301047272140294552644925205312002065273098779","10882435973950206990408514555535375445013195525914214031813460557135021741034","21059825912077455430564928123833869157811433011415943411524880484782421789134","21139573396046834931655302210579939209827463947813811892480640784135434047665","19807835492323094955690382758480318191918469788723625772912961249703551088438","10528848469061315958714692100132145106993350116319425156686055770548340814160","3632737238172217076225899763766220294129856947088044987957953664427645651103","4558343339871413968233268357844291820784952528366289864512620547402606548541","21517618609333764759938025483422665946678826499560843386100272365344035288793","17906863909342768432651345085285633197216126153007363545841232705006548340074","8269327874493734590170499855950828089608801215910647324443243908476195244331","20354674907652882245616791165713361038385113042280985346780827082635266692497","21800761313082184485904902224863807268638169436702110736679434992862952594464","693883408995402687633305249072370429637919133783155015094696678463515892108","20466959811760031078135731651052037479913903017181899752192383067820253538095","4228086908968889525920577064771026946424152390405662843464731159832479533131","6310117738495665580698890673376173444034574576911045176750279733808500708599","21191955023066462527086351988355838572391333952674574912291390155374374971765","8215638336238847337877451155719723635865238688780706140682653603428130678769","4688169267055480856180882124499177173899461765954530903271861401466082530669","15740354650190683059334612190443673082684637974077669621615221818508329071355","18999382110721731062668127325393653137190318112997732972253953611433131438963","10546345870017523117798018073687772268638321539701601164331466345903715206705","14708527659728808435920907450155581444521894592932277460489260768008252325108","20461390671709832957190289288324688710389694801321428017039500946902947579587","14954771723210420943145605508828735868040354113775017999732667169306927781123","1513007301856195395382487005021797514342949380328772126670981119838056402147","15276602686097677286256321962142618960639400099284326612142159313174478668760","2933017823923825806198602287052720191186207992085023384545455381385450735365","3980979643014095412095163061241257317420318528432464389953297811762004142281","19758143152162473845587260814353275537201659611547351603620117708176898237669","6532375777045141576247943213264352110176087956937306501666203889459619071595","443037107672888252457752774319680965248156197111853102264027787712953226748","17449055708895135370616713404224202233746494689810830309819676612437465816561","20220906140684084288674031370134938937568113504771379027940642046737331383328","14942254128356485914484117318678643968143148369697627743477255490257397935370"]]
      fieldMeta:
-        {"verifyTool":{"severity":"HIGH","description":"VerifyTool contract used for header-signature and receipt Merkle-proof primitives. Replacing it changes the cryptographic validation logic used by the LightNode.","type":"CODE_CHANGE"},"headerHeight":{"description":"Highest MAP relay-chain header accepted by this LightNode. Receipt proofs outside the rolling verifiable range cannot be used by the Bridge.","type":"RISK_PARAMETER"},"epochSize":{"severity":"HIGH","description":"Number of MAP relay-chain blocks in one LightNode epoch. It determines the required spacing between accepted validator-set checkpoints and the block-height boundaries used for header validation.","type":"RISK_PARAMETER"},"epochSummary":{"description":"Latest epoch stats (vali set size). Complicated handler because of the ring buffer.","type":"RISK_PARAMETER"},"quorum":{"severity":"HIGH","description":"Signature threshold for the latest initialized LightNode epoch.","type":"RISK_PARAMETER"},"verifiableHeaderRange":{"description":"Current range of MAP relay-chain block heights accepted by the LightNode. The range is derived from the last accepted header and the configured epoch retention window.","type":"RISK_PARAMETER"},"getValidators":{"severity":"HIGH","description":"Stored BLS validator public keys used to authenticate MAP relay-chain headers. The active set and its 2/3-style threshold determine which relay-chain history the Bridge accepts.","type":"RISK_PARAMETER"}}
      category:
-        {"name":"External Bridges","priority":1}
      errors:
+        {"epochs":"Processing error occurred.","getEpoch":"Processing error occurred.","getValidators":"Processing error occurred.","proxiableUUID":"Processing error occurred."}
    }
```

```diff
    EOA (base:0x7F4cBa3D7f20bF5146e4e5F8929b676CA05a5545) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"base:0x0001805c0B57DBd48B5c5c26E237a135dDC678ae","description":"change the pending LightNode administrator or the VerifyTool used by proof verification.","role":".$admin"}
    }
```

```diff
    contract SafeL2 (base:0x9987463102993e177b107e0cE97a0420428D1999) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "change AuthorityManager permissions and execute restricted Bridge and FeeService management operations without delay, including the withdrawal of all assets held by the Bridge."
+        "upgrade the Butter Bridge, replace its verifier and reserve, replace the verifier's signer set and quorum, shorten the release delay, unfreeze payments and change all roles, without delay."
    }
```

```diff
    contract SafeL2 (base:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "change AuthorityManager permissions and execute restricted Bridge and FeeService management operations without delay, including the withdrawal of all assets held by the Bridge."
+        "upgrade the Butter Bridge, replace its verifier and reserve, replace the verifier's signer set and quorum, shorten the release delay, unfreeze payments and change all roles, without delay."
    }
```

```diff
    contract Butter AuthorityManager (base:0xACC31A6756B60304C03d6626fc98c062E4539CCA) [butternetwork/AuthorityManager] {
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
      description:
-        "OpenZeppelin AccessManager-derived authority for Butter's restricted Bridge and FeeService functions. Its role configuration controls who can change bridge validation dependencies, relay and token settings, fee parameters, pause state, and implementation upgrades."
+        "OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them."
      values.guardians:
+        []
      values.relayers:
+        []
+++ description: Role id that may call each restricted function, per target contract and function selector.
+++ severity: HIGH
      values.targetFunctionRoles:
+        {}
      fieldMeta.adminRole.description:
-        "Current ADMIN_ROLE members of the AuthorityManager. They control the role and target-function configuration used to authorize Butter Bridge and FeeService management calls."
+        "Members of ADMIN_ROLE can reconfigure the AuthorityManager itself, including role membership and the function-to-role mappings that govern attached Butter contracts."
      fieldMeta.targetFunctionRoles:
+        {"severity":"HIGH","description":"Role id that may call each restricted function, per target contract and function selector."}
      directlyReceivedPermissions.0:
-        {"permission":"act","from":"base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56","role":".authority"}
    }
```

```diff
    contract VerifyTool (base:0xc3393567DC2F1d071254E880c9f501641491471f) [N/A] {
    +++ description: None
      name:
-        "Butter VerifyTool"
+        "VerifyTool"
      template:
-        "butternetwork/VerifyTool"
      description:
-        "Cryptographic and RLP/Merkle-proof helper contract called by the Butter MAP LightNode to validate relay-chain headers and transaction receipts."
      category:
-        {"name":"External Bridges","priority":1}
    }
```

```diff
+   Status: CREATED
    contract Wrapped Ether Token (base:0x4200000000000000000000000000000000000006) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Bridge (eth:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (eth:0x00071196A9129b7068404523E2047ef79F4Ed0de) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SafeL2 (eth:0x9987463102993e177b107e0cE97a0420428D1999) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SafeL2 (eth:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Butter AuthorityManager (eth:0xACC31A6756B60304C03d6626fc98c062E4539CCA) [butternetwork/AuthorityManager]
    +++ description: OpenZeppelin AccessManager-derived authority for the restricted functions of the Butter contracts that name it. Its role configuration controls who can change their validation, token and fee settings, pause them and upgrade them.
```

```diff
+   Status: CREATED
    contract Wrapped Ether Token (eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Butter FeeService (eth:0xfeE31a1FD7FcA0E05428ff751242e46F6D5769a6) [butternetwork/FeeService]
    +++ description: Fee configuration contract used by Butter Bridge to calculate cross-chain message fees and select the fee recipient.
```

Generated with discovered.json: 0x53051bd603c4a411a8667ed7b63c9d6236dcdf48

# Diff at Tue, 10 Nov 2026 17:10:28 GMT:

- id: 95eda926
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3e7f80c2eb530702e907f902d428416a31e27855 block: 1793874658
- current timestamp: 1794320084

## Description

The Butter Bridge on Base, still paused, was upgraded by the 2/3 Safe base:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA through the AuthorityManager: https://disco.l2beat.com/diff/base:0x862761D6D52E9e812A8c22E6e6A39E186e59a33d/base:0xa2bd213E4e5655125A8c18D716184b6b11F45F25. The only code change is a new `emergencyWithdraw(token, to, amount)`: ADMIN_ROLE members of the AuthorityManager (both Safes, no delay) can send any asset held by the Bridge to any address, also while it is paused.

The same Safe then used it to move all USDC (94,176) and WETH (22.27) held by the Bridge to the 3/5 Safe base:0x9987463102993e177b107e0cE97a0420428D1999: https://basescan.org/tx/0x92f287eec13a8d25e9eb10d1d45c6b16e050e515ae09865e5940cbe58fd0c57c and https://basescan.org/tx/0x9e89a766ce74e84a25cc5c12084afbff1dcd37ecfc5baec200c4ccaf5d826e14. The Base bridge now holds no USDC or WETH to fill inbound transfers (other tokens not checked).

Message validation is unchanged: LightNode, VerifyTool, FeeService and relay are the same. The admins could already move the funds through an instant upgrade, so the trust assumption is the same with a more direct path.

Config: new Bridge shape, the admin permission names the withdrawal.

## Watched changes

```diff
    contract Butter Bridge (base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [butternetwork/Bridge] {
    +++ description: Butter's Base bridge endpoint. Outbound transfers lock or burn assets and emit messages for the MAP relay chain; inbound transfers execute only after a LightNode-validated receipt proof for the configured MAP relay contract. The bridge can mint configured mintable tokens, release escrowed assets, and invoke receiver callbacks, so compromise of validation, relay configuration, or management authority can lead to loss of bridged funds.
      sourceHashes.1:
-        "0x4fbfa6dffeb7b0631c9754128ce823ee45e589dc9d6a230e444db8381a124cd6"
+        "0xcdcece1862e16da26424ca2364fc88c7dc2ac699b0bb37e0540a885a07c6b585"
+++ description: Current implementation of the upgradeable Butter Bridge proxy.
+++ severity: HIGH
      values.$implementation:
-        "base:0x862761D6D52E9e812A8c22E6e6A39E186e59a33d"
+        "base:0xa2bd213E4e5655125A8c18D716184b6b11F45F25"
      values.$pastUpgrades.5:
+        ["2026-11-10T07:53:20.000Z","0xb5a59a8d60bdfefe215aa6b7baeb1b676f9342aec11ef978b05d1a75049a039e",["base:0xa2bd213E4e5655125A8c18D716184b6b11F45F25"]]
      values.$upgradeCount:
-        5
+        6
      values.getImplementation:
-        "base:0x862761D6D52E9e812A8c22E6e6A39E186e59a33d"
+        "base:0xa2bd213E4e5655125A8c18D716184b6b11F45F25"
      implementationNames.base:0x862761D6D52E9e812A8c22E6e6A39E186e59a33d:
-        "Bridge"
      implementationNames.base:0xa2bd213E4e5655125A8c18D716184b6b11F45F25:
+        "Bridge"
    }
```

## Source code changes

```diff
.../{.flat@1793874658 => .flat}/Butter Bridge/Bridge.sol   | 14 ++++++++++++++
 1 file changed, 14 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793874658 (main branch discovery), not current.

```diff
    contract Butter Bridge (base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [butternetwork/Bridge] {
    +++ description: Butter's Base bridge endpoint. Outbound transfers lock or burn assets and emit messages for the MAP relay chain; inbound transfers execute only after a LightNode-validated receipt proof for the configured MAP relay contract. The bridge can mint configured mintable tokens, release escrowed assets, and invoke receiver callbacks, so compromise of validation, relay configuration, or management authority can lead to loss of bridged funds.
      fieldMeta.authority.description:
-        "Authority contract consulted by all Bridge management functions marked restricted. Its role members can pause the bridge, change supported tokens and service contracts, change the relay, configure trust-list entries, and upgrade the Bridge implementation."
+        "Authority contract consulted by all Bridge management functions marked restricted. Its role members can pause the bridge, change supported tokens and service contracts, change the relay, configure trust-list entries, upgrade the Bridge implementation and, in implementations that have `emergencyWithdraw()`, withdraw any asset held by the Bridge."
    }
```

```diff
    contract SafeL2 (base:0x9987463102993e177b107e0cE97a0420428D1999) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "change AuthorityManager permissions and execute restricted Bridge and FeeService management operations."
+        "change AuthorityManager permissions and execute restricted Bridge and FeeService management operations without delay, including the withdrawal of all assets held by the Bridge."
    }
```

```diff
    contract SafeL2 (base:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "change AuthorityManager permissions and execute restricted Bridge and FeeService management operations."
+        "change AuthorityManager permissions and execute restricted Bridge and FeeService management operations without delay, including the withdrawal of all assets held by the Bridge."
    }
```

Generated with discovered.json: 0x555fc5b4a07e392070b5b1bd3a236f2392d178ed

# Diff at Thu, 05 Nov 2026 10:43:20 GMT:

- id: d6529c54
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ed3b78ee5d7973829dff175055ab7e54cc7df91 block: 1792144328
- current timestamp: 1793874658

## Description

The Safe member base:0x386ce1a1 revoked its EIP-7702 delegation to a SmartWallet contract and is a plain EOA again. Its key signs for the Safe as before, so the signer set is unchanged. Removed the override that silenced the SmartWallet getters.

## Watched changes

```diff
    EOA (base:0x386ce1a187eC7329CFb8E467EB02FB07c698256A) {
    +++ description: None
      sourceHashes:
-        ["0x75edcc789e2feb6dd3863127fde1296f7df029e9ba2e9a8aa0ea96c257bc9432"]
      proxyType:
-        "EIP7702 EOA"
+        "EOA"
      values:
-        {"$implementation":"base:0xe40ccB2D94975c51bff0C004eFDfd9B3a5796fA4","CUSTOM_STORAGE_ROOT":"0x653ff6dcbda533c3c7d8ffb646da3e510d0de40f237170c4da3f874472aecb00","eip712Domain":{"fields":"0x0f","name":"SmartWallet","version":"1.1.0","chainId":8453,"verifyingContract":"base:0x386ce1a187eC7329CFb8E467EB02FB07c698256A","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"base:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getExpiration":[0,0,0,0,0],"getHook":["base:0x0000000000000000000000000000000000000000","base:0x0000000000000000000000000000000000000001","base:0x0000000000000000000000000000000000000002","base:0x0000000000000000000000000000000000000003","base:0x0000000000000000000000000000000000000004"],"getOwnerKeys":[],"IMPLEMENTATION":"base:0xe40ccB2D94975c51bff0C004eFDfd9B3a5796fA4","isAdmin":[false,false,false,false,false],"isSettingsExpired":[false,false,false,false,false],"namespace":"SmartWallet.ERC7201.CustomStorage","ownerAt":[],"ownerCount":0}
      errors:
-        {"getExpiration":"Processing error occurred.","getHook":"Processing error occurred.","getImmutableFactory":"Processing error occurred.","isAdmin":"Processing error occurred.","isSettingsExpired":"Processing error occurred.","proxiableUUID":"Processing error occurred."}
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792144328 (main branch discovery), not current.

```diff
    EOA (base:0x386ce1a187eC7329CFb8E467EB02FB07c698256A) {
    +++ description: None
      values.getExpiration:
+        [0,0,0,0,0]
      values.getHook:
+        ["base:0x0000000000000000000000000000000000000000","base:0x0000000000000000000000000000000000000001","base:0x0000000000000000000000000000000000000002","base:0x0000000000000000000000000000000000000003","base:0x0000000000000000000000000000000000000004"]
      values.isAdmin:
+        [false,false,false,false,false]
      values.isSettingsExpired:
+        [false,false,false,false,false]
      errors:
+        {"getExpiration":"Processing error occurred.","getHook":"Processing error occurred.","getImmutableFactory":"Processing error occurred.","isAdmin":"Processing error occurred.","isSettingsExpired":"Processing error occurred.","proxiableUUID":"Processing error occurred."}
    }
```

Generated with discovered.json: 0x5eca13bdc7be918527718ed40b80568e73556faa

# Diff at Fri, 16 Oct 2026 10:13:24 GMT:

- id: 7172ce00
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1790850942
- current timestamp: 1792144328

## Description

The Butter Bridge on Base is paused. The Safe at the same address paused the bridge on Ethereum, Arbitrum, Optimism, Polygon PoS and BSC within the same 2h. Linea and Avalanche have stayed paused since the May 2026 exploit. Outbound transfers and inbound message execution are halted. https://x.com/ButterNetworkio/status/2110682522564825340 .

## Watched changes

```diff
    contract Butter Bridge (base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [butternetwork/Bridge] {
    +++ description: Butter's Base bridge endpoint. Outbound transfers lock or burn assets and emit messages for the MAP relay chain; inbound transfers execute only after a LightNode-validated receipt proof for the configured MAP relay contract. The bridge can mint configured mintable tokens, release escrowed assets, and invoke receiver callbacks, so compromise of validation, relay configuration, or management authority can lead to loss of bridged funds.
+++ description: Whether bridge transfers and message execution are paused. The authority can toggle this circuit breaker.
+++ severity: HIGH
      values.paused:
-        false
+        true
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790850942 (main branch discovery), not current.

```diff
    EOA (base:0x386ce1a187eC7329CFb8E467EB02FB07c698256A) {
    +++ description: None
      unverified:
-        true
      values.CUSTOM_STORAGE_ROOT:
+        "0x653ff6dcbda533c3c7d8ffb646da3e510d0de40f237170c4da3f874472aecb00"
      values.eip712Domain:
+        {"fields":"0x0f","name":"SmartWallet","version":"1.1.0","chainId":8453,"verifyingContract":"base:0x386ce1a187eC7329CFb8E467EB02FB07c698256A","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]}
      values.entryPoint:
+        "base:0x0000000071727De22E5E9d8BAf0edAc6f37da032"
      values.getOwnerKeys:
+        []
      values.IMPLEMENTATION:
+        "base:0xe40ccB2D94975c51bff0C004eFDfd9B3a5796fA4"
      values.namespace:
+        "SmartWallet.ERC7201.CustomStorage"
      values.ownerAt:
+        []
      values.ownerCount:
+        0
      sourceHashes:
+        ["0x75edcc789e2feb6dd3863127fde1296f7df029e9ba2e9a8aa0ea96c257bc9432"]
    }
```

Generated with discovered.json: 0xb42e981bfa9ea03ee9955be0b048d01c75d6a971

# Diff at Thu, 01 Oct 2026 11:10:27 GMT:

- id: c540e3bd
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed7cdd77b1978c118fb9b1f824ae6cb10dfb566e block: 1786352166
- current timestamp: 1790850942

## Description

7702 re-delegation of a multisig signer.

## Watched changes

```diff
    EOA (base:0x386ce1a187eC7329CFb8E467EB02FB07c698256A) {
    +++ description: None
      values.$implementation:
-        "base:0xa845C74344Fc9405b1Fcf712f04668979573c1bf"
+        "base:0xe40ccB2D94975c51bff0C004eFDfd9B3a5796fA4"
    }
```

Generated with discovered.json: 0xa53cbdad94c30a38aaf8d3d36d0df2d928451789

# Diff at Mon, 10 Aug 2026 09:00:05 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@be83079eed365197a392b6bfd65fa6506007093c block: 1785915246
- current timestamp: 1786352166

## Description

Config: ignore in watchmode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785915246 (main branch discovery), not current.

```diff
    contract Butter MAP LightNode (base:0x0001805c0B57DBd48B5c5c26E237a135dDC678ae) [butternetwork/LightNode] {
    +++ description: Upgradeable MAP relay-chain light client used by Butter bridges. It verifies relay-chain headers with the stored BLS validator set and verifies receipt Merkle proofs against accepted headers. It is the destination-chain validation boundary for bridged messages.
      fieldMeta.headerHeight.severity:
-        "HIGH"
      fieldMeta.epochSummary.severity:
-        "HIGH"
      fieldMeta.verifiableHeaderRange.severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0xb36c1f52ebe9cbebf0c59f41c05a60bd99ee3123

# Diff at Wed, 05 Aug 2026 09:02:43 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1785915246

## Description

Butter interop protocol init disco: validation checks BLS sigs of a validator set on an external L1 (MAP Protocol). Validators can update the set with the discovered quorum. Each bridge tx verifies a merkle proof agains validator-signed block headers from the external L1. The L1 is supposed to run light clients of all participating chains.

## Initial discovery

```diff
+   Status: CREATED
    contract Butter Bridge (base:0x0000317Bec33Af037b5fAb2028f52d14658F6A56) [butternetwork/Bridge]
    +++ description: Butter's Base bridge endpoint. Outbound transfers lock or burn assets and emit messages for the MAP relay chain; inbound transfers execute only after a LightNode-validated receipt proof for the configured MAP relay contract. The bridge can mint configured mintable tokens, release escrowed assets, and invoke receiver callbacks, so compromise of validation, relay configuration, or management authority can lead to loss of bridged funds.
```

```diff
+   Status: CREATED
    contract Butter MAP LightNode (base:0x0001805c0B57DBd48B5c5c26E237a135dDC678ae) [butternetwork/LightNode]
    +++ description: Upgradeable MAP relay-chain light client used by Butter bridges. It verifies relay-chain headers with the stored BLS validator set and verifies receipt Merkle proofs against accepted headers. It is the destination-chain validation boundary for bridged messages.
```

```diff
+   Status: CREATED
    EOA  (base:0x386ce1a187eC7329CFb8E467EB02FB07c698256A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SafeL2 (base:0x9987463102993e177b107e0cE97a0420428D1999) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SafeL2 (base:0xAAAaEE7549a61282F2B4Ca1766f46249D9e71aaA) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Butter AuthorityManager (base:0xACC31A6756B60304C03d6626fc98c062E4539CCA) [butternetwork/AuthorityManager]
    +++ description: OpenZeppelin AccessManager-derived authority for Butter's restricted Bridge and FeeService functions. Its role configuration controls who can change bridge validation dependencies, relay and token settings, fee parameters, pause state, and implementation upgrades.
```

```diff
+   Status: CREATED
    contract Butter VerifyTool (base:0xc3393567DC2F1d071254E880c9f501641491471f) [butternetwork/VerifyTool]
    +++ description: Cryptographic and RLP/Merkle-proof helper contract called by the Butter MAP LightNode to validate relay-chain headers and transaction receipts.
```

```diff
+   Status: CREATED
    contract Butter FeeService (base:0xfeE31a1FD7FcA0E05428ff751242e46F6D5769a6) [butternetwork/FeeService]
    +++ description: Fee configuration contract used by Butter Bridge to calculate cross-chain message fees and select the fee recipient.
```
