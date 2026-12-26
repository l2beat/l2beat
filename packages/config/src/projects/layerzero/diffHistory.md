Generated with discovered.json: 0x3a6b224ab141eadebb4760cb72acd3d50190a2bf

# Diff at Wed, 23 Dec 2026 08:13:26 GMT:

- id: ce7ad7c6
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@883586fdf0bb8fdd10c5a25bdf7284c0317ad603 block: 1797890880
- current timestamp: 1798013533

## Description

The implementation the Executor was upgraded to in October is now read as verified: it is an exact match on Sourcify, which Ethereum discovery asks when Etherscan has no source. Compared to the previous implementation, admins can exempt senders from the USD fee floor and can set the V1 receive library (`receiveUln301`) without an upgrade.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1797890880 (main branch discovery), not current.

```diff
    contract Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) [layerzero/LayerZeroExecutor] {
    +++ description: Contract that can be used to execute LayerZero message payloads at the destination. Also manages fee logic, gas drop and permissioned addresses who can call this contract.
      unverified:
-        true
      description:
-        "Upgradeable contract referenced as an executor by LayerZero message libraries. Its current implementation is unverified, so execution and fee handling cannot be checked against source."
+        "Contract that can be used to execute LayerZero message payloads at the destination. Also manages fee logic, gas drop and permissioned addresses who can call this contract."
      values.allowlistSize:
+        0
      values.DEFAULT_ADMIN_ROLE:
+        "0x0000000000000000000000000000000000000000000000000000000000000000"
      values.defaultMultiplierBps:
+        12000
      values.endpoint:
+        "eth:0x1a44076050125825900e736c501f859c50fE728c"
      values.localEidV2:
+        30101
      values.paused:
+        false
      values.priceFeed:
+        "eth:0xC03f31fD86a9077785b7bCf6598Ce3598Fa91113"
      values.receiveUln301:
+        "eth:0x245B6e8FFE9ea5Fc301e32d16F66bD4C2123eEfC"
      values.workerFeeLib:
+        "eth:0x4e9C57FD2Bd0f47C43F2D62642C1b05894fb9ed0"
      implementationNames.eth:0x1Ed8E51E8AB2A00B2805aEcf2C6aC0BB6521eaE0:
-        ""
+        "Executor"
      template:
+        "layerzero/LayerZeroExecutor"
      sourceHashes:
+        ["0x4a43bdaa7c21f911802bc9e3457cf5fef469f43b372ea6944d53823caf2f53f2","0x6891a8076175399ab81d0c341d602a7f434c139a76a7b651648bd5ec324062ce"]
    }
```

Generated with discovered.json: 0x205faf7202d5dd4825ceea45bf96efd00eeabf73

# Diff at Tue, 22 Dec 2026 08:14:51 GMT:

- id: 9668160e
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@190a858fda2900ca46e0b90e492e350256aa7da6 block: 1795438904
- current timestamp: 1797890880

## Description

- The rsETH adapter is owned by a timelock with a 10d delay, which is also its LayerZero delegate. Changes to its peers, DVNs and libraries wait 10d. The former owner, a 6/10 Safe, is the only proposer and canceller.
- The Canary DVN has a new signer (1/1).

## Watched changes

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) [layerzero/EndpointV2] {
    +++ description: Part of the LayerZero messaging protocol. OApp owners or their delegates can configure custom verification- (message libraries) and execution settings here.
+++ description: The address delegated by the rsETH OFT adapter to configure its LayerZero endpoint settings.
      values.rsETHAdapterDelegate:
-        "eth:0xb3696a817D01C8623E66D156B6798291fa10a46d"
+        "eth:0x49bD9989E31aD35B0A62c20BE86335196A3135B1"
    }
```

```diff
    contract RsETHOFTAdapter (eth:0x85d456B2DfF1fd8245387C0BfB64Dfb700e98Ef3) [layerzero/OFTAdapter] {
    +++ description: An OApp in the LayerZero protocol that adapts an existing ERC20 token into the OFT standard. Its owner can configure peers and LayerZero security settings for connected routes.
      values.owner:
-        "eth:0xb3696a817D01C8623E66D156B6798291fa10a46d"
+        "eth:0x49bD9989E31aD35B0A62c20BE86335196A3135B1"
    }
```

```diff
    contract Canary DVN (eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      values.getSigners.0:
-        "eth:0x6d695bDb416274d37fb877f5f46A3F20c9343D80"
+        "eth:0x6a2FD45C6d6070Ed25e5cd7d7142b9a54AfEbA5A"
    }
```

```diff
    contract GnosisSafe (eth:0xb3696a817D01C8623E66D156B6798291fa10a46d) [GnosisSafe] {
    +++ description: None
      values.$members.4:
-        "eth:0x3392fd462d9710Fbf3A5703818b9920C119DC080"
+        "eth:0xB93fc6823EF3EA58F20Cb1d67e68ED46FD8Bc2b1"
      values.$members.8:
-        "eth:0x61f45F63e06aa0DAE039BcFDa2c4Aab017441Ee7"
+        "eth:0x27F1F5EAD369D989e339d6315122878C338CB051"
      values.$members.10:
-        "eth:0x746d6a9f789999799AE7f5d62Aa70422F86826b6"
      values.multisigThreshold:
-        "6 of 11 (55%)"
+        "6 of 10 (60%)"
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x1a44076050125825900e736c501f859c50fE728c","description":"manage all settings of the LZ crosschain security stack for the respective OApp: change libraries, DVN configs etc.","role":".rsETHAdapterDelegate","via":[{"address":"eth:0x49bD9989E31aD35B0A62c20BE86335196A3135B1","delay":864000}]}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x49bD9989E31aD35B0A62c20BE86335196A3135B1","description":"cancel queued transactions.","role":".Canceller"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x49bD9989E31aD35B0A62c20BE86335196A3135B1","description":"propose transactions.","role":".Proposer"}
      receivedPermissions.0.via:
+        [{"address":"eth:0x49bD9989E31aD35B0A62c20BE86335196A3135B1","delay":864000}]
      receivedPermissions.0.role:
-        ".rsETHAdapterDelegate"
+        ".timelockAdminAC"
      receivedPermissions.0.description:
-        "manage all settings of the LZ crosschain security stack for the respective OApp: change libraries, DVN configs etc."
+        "update the minimum delay and manage all access control roles of the timelock."
      receivedPermissions.0.from:
-        "eth:0x1a44076050125825900e736c501f859c50fE728c"
+        "eth:0x49bD9989E31aD35B0A62c20BE86335196A3135B1"
      receivedPermissions.1.via:
+        [{"address":"eth:0x49bD9989E31aD35B0A62c20BE86335196A3135B1","delay":864000}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x49bD9989E31aD35B0A62c20BE86335196A3135B1","delay":864000,"role":".Proposer"}]
    }
```

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.1:
-        "eth:0x5bC6AA6ad117A8B50ABf9E1658971f5DA1968c5c"
+        "eth:0xF215c7478359A9150261Ca877d9094A17e5d4AAE"
      values.$members.2:
-        "eth:0x73E9c017Ad37e2113e709D8070Cc9E1b28180e1e"
+        "eth:0x67898c4420E25E83c90dC247cF20aa27AFb9B53A"
      values.$members.7:
-        "eth:0x67898c4420E25E83c90dC247cF20aa27AFb9B53A"
+        "eth:0xfF68E4635FD0BB2685DA6c6553b33A6b7F6188d9"
      values.$members.8:
-        "eth:0xF215c7478359A9150261Ca877d9094A17e5d4AAE"
+        "eth:0xAeFD7fC77Cc80532b5Ef4cE786B8f0c6D93D5f33"
    }
```

```diff
+   Status: CREATED
    contract RsETHOFTAdapter Timelock (eth:0x49bD9989E31aD35B0A62c20BE86335196A3135B1) [scroll/L1Timelock]
    +++ description: A timelock with access control. The current minimum delay is 10d. Proposals that passed their minimum delay can be executed by anyone.
```

## Source code changes

```diff
.../layerzero/.flat/RsETHOFTAdapter Timelock.sol   | 1466 ++++++++++++++++++++
 1 file changed, 1466 insertions(+)
```

Generated with discovered.json: 0x9db77d5f38b724cce7a07b79ac8167f7277444e6

# Diff at Mon, 14 Dec 2026 17:53:02 GMT:

- id: 39b32ea3
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1795438904
- current timestamp: 1795438904

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795438904 (main branch discovery), not current.

```diff
    contract Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) [N/A] {
    +++ description: Upgradeable contract referenced as an executor by LayerZero message libraries. Its current implementation is unverified, so execution and fee handling cannot be checked against source.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) [layerzero/EndpointV2] {
    +++ description: Part of the LayerZero messaging protocol. OApp owners or their delegates can configure custom verification- (message libraries) and execution settings here.
      values.$bytecodeAddresses:
+        ["eth:0x1ccBf0db9C192d969de57E25B3fF09A25bb1D862"]
    }
```

```diff
    contract BlockedMessageLib (eth:0x1ccBf0db9C192d969de57E25B3fF09A25bb1D862) [layerzero/BlockedMessageLib] {
    +++ description: Simple LayerZero library that blocks all messages if selected.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Horizen DVN (eth:0x380275805876Ff19055EA900CDb2B46a94ecF20D) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract LayerZero DVN (eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ReadLib1002 (eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D) [layerzero/ReadLib1002] {
    +++ description: LayerZero library used to read state from remote blockchains.
      values.$bytecodeAddresses:
+        ["eth:0x1a44076050125825900e736c501f859c50fE728c"]
    }
```

```diff
    contract RsETHOFTAdapter (eth:0x85d456B2DfF1fd8245387C0BfB64Dfb700e98Ef3) [layerzero/OFTAdapter] {
    +++ description: An OApp in the LayerZero protocol that adapts an existing ERC20 token into the OFT standard. Its owner can configure peers and LayerZero security settings for connected routes.
      values.$bytecodeAddresses:
+        ["eth:0x1a44076050125825900e736c501f859c50fE728c","eth:0xA1290d69c65A6Fe4DF752f95823fae25cB99e5A7"]
    }
```

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Canary DVN (eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Netherming DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract GnosisSafe (eth:0xb3696a817D01C8623E66D156B6798291fa10a46d) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SendUln302 (eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1) [layerzero/SendUln302] {
    +++ description: Send Library used by LayerZero, defining the protocol/execution of sent messages.
      values.$bytecodeAddresses:
+        ["eth:0x1a44076050125825900e736c501f859c50fE728c"]
    }
```

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2) [layerzero/ReceiveUln302] {
    +++ description: LayerZero-deployed receive library, defining the validation of received messages.
      values.$bytecodeAddresses:
+        ["eth:0x1a44076050125825900e736c501f859c50fE728c"]
    }
```

Generated with discovered.json: 0xee001b84c0e8a6d14f5cf2ca8d877d65e70fdda2

# Diff at Mon, 07 Dec 2026 10:11:05 GMT:

- id: d14f2b94
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1795438904
- current timestamp: 1795438904

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795438904 (main branch discovery), not current.

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) [layerzero/EndpointV2] {
    +++ description: Part of the LayerZero messaging protocol. OApp owners or their delegates can configure custom verification- (message libraries) and execution settings here.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Horizen DVN (eth:0x380275805876Ff19055EA900CDb2B46a94ecF20D) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract LayerZero DVN (eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Canary DVN (eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Netherming DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract GnosisSafe (eth:0xb3696a817D01C8623E66D156B6798291fa10a46d) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x08012ff352376aff6d7eb30f7eb7101fcc480008

# Diff at Mon, 23 Nov 2026 13:15:12 GMT:

- id: c0266254
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cbbd6f48aaf404a6ee31dd19d75c5784adc4ae84 block: 1794986363
- current timestamp: 1795438904

## Description

The LayerZero Multisig (OneSig) swapped two signers, 0x0cb72C1F and 0xe67DB04d out, 0x67898c44 and 0xF215c747 in. It stays 5 of 9.

## Watched changes

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.0:
-        "eth:0x0cb72C1F6a36c225A7E2B21712E8853A4A1acc47"
+        "eth:0x67D4d42CEB2144C7CB92e820CA74000910563B23"
      values.$members.4:
-        "eth:0xe67DB04d7eFF4e9ec282eD929632D4FF058112d7"
+        "eth:0xD144dad189f060Bf6fda615CcA60479329Dd9e35"
      values.$members.7:
-        "eth:0xD144dad189f060Bf6fda615CcA60479329Dd9e35"
+        "eth:0x67898c4420E25E83c90dC247cF20aa27AFb9B53A"
      values.$members.8:
-        "eth:0x67D4d42CEB2144C7CB92e820CA74000910563B23"
+        "eth:0xF215c7478359A9150261Ca877d9094A17e5d4AAE"
    }
```

Generated with discovered.json: 0xe47dbada3894444b51a8fe2d676b820d7bbb11fa

# Diff at Wed, 18 Nov 2026 08:06:32 GMT:

- id: 765346ac
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fa80c425ecedcb44587e1b61eab58150a95b0145 block: 1794568200
- current timestamp: 1794986363

## Description

The rsETH OFT adapter moved its ownership and its endpoint delegate in one [transaction](https://etherscan.io/tx/0x8d1ba241520ee255cfec426158b1036a642a347cab1af6205ce634a23bf952c7), from a 3 of 6 Safe to the 6 of 11 Safe eth:0xb3696a817D01C8623E66D156B6798291fa10a46d. Four of the eleven signers were already signers of the old Safe. The new Safe alone can now change the peers, message libraries and DVN configs of the adapter, which decide who can release the escrowed rsETH. The configs themselves are unchanged.

## Watched changes

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) [layerzero/EndpointV2] {
    +++ description: Part of the LayerZero messaging protocol. OApp owners or their delegates can configure custom verification- (message libraries) and execution settings here.
+++ description: The address delegated by the rsETH OFT adapter to configure its LayerZero endpoint settings.
      values.rsETHAdapterDelegate:
-        "eth:0xCbcdd778AA25476F203814214dD3E9b9c46829A1"
+        "eth:0xb3696a817D01C8623E66D156B6798291fa10a46d"
    }
```

```diff
    contract RsETHOFTAdapter (eth:0x85d456B2DfF1fd8245387C0BfB64Dfb700e98Ef3) [layerzero/OFTAdapter] {
    +++ description: An OApp in the LayerZero protocol that adapts an existing ERC20 token into the OFT standard. Its owner can configure peers and LayerZero security settings for connected routes.
      values.owner:
-        "eth:0xCbcdd778AA25476F203814214dD3E9b9c46829A1"
+        "eth:0xb3696a817D01C8623E66D156B6798291fa10a46d"
    }
```

```diff
-   Status: DELETED
    contract GnosisSafe (eth:0xCbcdd778AA25476F203814214dD3E9b9c46829A1) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract GnosisSafe (eth:0xb3696a817D01C8623E66D156B6798291fa10a46d) [GnosisSafe]
    +++ description: None
```

Generated with discovered.json: 0x9fa3add5e6f5aef18590fd77ce035f8210eabdfa

# Diff at Fri, 13 Nov 2026 13:04:04 GMT:

- id: 67ffbdbb
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ced572b97485e6dc1fc02f958ee2a731593430e block: 1793874781
- current timestamp: 1794568200

## Description

The LayerZero Multisig (OneSig) added a ninth signer and is 5 of 9.

## Watched changes

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.8:
+        "eth:0x67D4d42CEB2144C7CB92e820CA74000910563B23"
      values.totalSigners:
-        8
+        9
    }
```

Generated with discovered.json: 0x03bb1e716239929bb12b9a199e167bb2af021de9

# Diff at Thu, 05 Nov 2026 10:34:13 GMT:

- id: 0b402e5a
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ed3b78ee5d7973829dff175055ab7e54cc7df91 block: 1792144369
- current timestamp: 1793874781

## Description

The LayerZero Multisig (OneSig) added an eighth signer, 0xD144dad1. The threshold stays at 5, now 5 of 8.

## Watched changes

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.7:
+        "eth:0xD144dad189f060Bf6fda615CcA60479329Dd9e35"
      values.totalSigners:
-        7
+        8
    }
```

Generated with discovered.json: 0xb67f4678a980616c3571f22148767fe09f4a09ab

# Diff at Tue, 27 Oct 2026 11:31:32 GMT:

- id: 04f36f28
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@de2e3d4ee6aef60add0cf0b261ced3c797f9fb6e block: 1792144369
- current timestamp: 1792144369

## Description

Mark the Executor non-critical. It holds no role in the endpoint or the message libraries, so its EOA upgrade admin does not get the red warning.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792144369 (main branch discovery), not current.

```diff
    contract Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) [N/A] {
    +++ description: Upgradeable contract referenced as an executor by LayerZero message libraries. Its current implementation is unverified, so execution and fee handling cannot be checked against source.
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    EOA (eth:0x76F6d257CEB5736CbcAAb5c48E4225a45F74d6e5) {
    +++ description: None
      eoaWithUpgradePermissions:
-        true
    }
```

Generated with discovered.json: 0xad8886b5b84ea7a7ddb531f8772cd3fa36712856

# Diff at Fri, 16 Oct 2026 10:35:39 GMT:

- id: 0185d817
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d86f6d9efd21b822dadfa4bb3cc3726c79b200fd block: 1791789568
- current timestamp: 1792144369

## Description

Nethermind DVN rotated its signers: one removed, two added. The quorum stays 1, so either key alone can verify messages.

## Watched changes

```diff
    contract Netherming DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      values.signerSize:
-        1
+        2
    }
```

Generated with discovered.json: 0x00942a1633aa726e69ee8812a0c66ec43a6e56f0

# Diff at Fri, 16 Oct 2026 05:36:50 GMT:

- id: 063849b3
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1791789568
- current timestamp: 1791789568

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791789568 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x05fb6315a508468f62aa68fc915ecd9d0096b1ab

# Diff at Mon, 12 Oct 2026 08:03:19 GMT:

- id: 88a5944c
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@04aa433dc68709f003e06fd592edac8330126cec block: 1786352489
- current timestamp: 1791789568

## Description

The Ethereum executor upgraded to an unverified implementation.

[Executor diff](https://disco.l2beat.com/diff/eth:0xfE9AB78eD4f9f3DbB168d9f5E5213d78605C9805/eth:0x1Ed8E51E8AB2A00B2805aEcf2C6aC0BB6521eaE0).

## Watched changes

```diff
    contract Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) [N/A] {
    +++ description: Upgradeable contract referenced as an executor by LayerZero message libraries. Its current implementation is unverified, so execution and fee handling cannot be checked against source.
      template:
-        "layerzero/LayerZeroExecutor"
      sourceHashes:
-        ["0x4a43bdaa7c21f911802bc9e3457cf5fef469f43b372ea6944d53823caf2f53f2","0x914fbceaba4b6418a09bd2104433bfcb47eed119a783154a8f7f6301c06a6d2b"]
      values.$implementation:
-        "eth:0xfE9AB78eD4f9f3DbB168d9f5E5213d78605C9805"
+        "eth:0x1Ed8E51E8AB2A00B2805aEcf2C6aC0BB6521eaE0"
      values.$pastUpgrades.3:
+        ["2026-10-02T00:08:11.000Z","0x682248f5070d80b5c52e90030913f204331e1f0516ed6a0e5d471e6417c3fb52",["eth:0x1Ed8E51E8AB2A00B2805aEcf2C6aC0BB6521eaE0"]]
      values.$upgradeCount:
-        3
+        4
      values.allowlistSize:
-        0
      values.DEFAULT_ADMIN_ROLE:
-        "0x0000000000000000000000000000000000000000000000000000000000000000"
      values.defaultMultiplierBps:
-        12000
      values.endpoint:
-        "eth:0x1a44076050125825900e736c501f859c50fE728c"
      values.localEidV2:
-        30101
      values.paused:
-        false
      values.priceFeed:
-        "eth:0xC03f31fD86a9077785b7bCf6598Ce3598Fa91113"
      values.receiveUln301:
-        "eth:0x245B6e8FFE9ea5Fc301e32d16F66bD4C2123eEfC"
      values.workerFeeLib:
-        "eth:0x4e9C57FD2Bd0f47C43F2D62642C1b05894fb9ed0"
      implementationNames.eth:0xfE9AB78eD4f9f3DbB168d9f5E5213d78605C9805:
-        "Executor"
      implementationNames.eth:0x1Ed8E51E8AB2A00B2805aEcf2C6aC0BB6521eaE0:
+        ""
      unverified:
+        true
    }
```

## Source code changes

```diff
.../Executor/Executor.sol => /dev/null             | 2928 --------------------
 1 file changed, 2928 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786352489 (main branch discovery), not current.

```diff
    contract Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) [layerzero/LayerZeroExecutor] {
    +++ description: Upgradeable contract referenced as an executor by LayerZero message libraries. Its current implementation is unverified, so execution and fee handling cannot be checked against source.
      description:
-        "Contract that can be used to execute LayerZero message payloads at the destination. Also manages fee logic, gas drop and permissioned addresses who can call this contract."
+        "Upgradeable contract referenced as an executor by LayerZero message libraries. Its current implementation is unverified, so execution and fee handling cannot be checked against source."
    }
```

Generated with discovered.json: 0x29a06568dd7e6d923aeef194b4c4a04e918a30d3

# Diff at Wed, 23 Sep 2026 05:47:36 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1786352489
- current timestamp: 1786352489

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786352489 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x217d0228a9b29f8d8133aabdb22a2a077865b281

# Diff at Mon, 21 Sep 2026 11:24:02 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1786352489
- current timestamp: 1786352489

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786352489 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x8dea3b96e52c25c09b7f857b2eaa0fdbbedccbfe

# Diff at Fri, 18 Sep 2026 10:24:50 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1786352489
- current timestamp: 1786352489

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786352489 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xe301ebc19d2dba7ac30b0f958d2ff1d196617571

# Diff at Mon, 10 Aug 2026 09:02:39 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@be83079eed365197a392b6bfd65fa6506007093c block: 1784814910
- current timestamp: 1786352489

## Description

Multisig member change.

## Watched changes

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      values.$members.5:
+        "eth:0xdFE4027209C795B84d39FfBfF86bf73572571BAd"
      values.$members.6:
+        "eth:0x2be094F1C9AaF76aD3A789EA4f047BBE7D1DB552"
      values.$threshold:
-        3
+        5
      values.totalSigners:
-        5
+        7
    }
```

Generated with discovered.json: 0x479d6b65bb1111ff43d5e53f296377575a5a2e4d

# Diff at Thu, 23 Jul 2026 13:56:17 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@efd03446560a8d585747f124c71622cbfa33fca4 block: 1784274500
- current timestamp: 1784814910

## Description

One Safe signer was rotated.

## Watched changes

```diff
    contract GnosisSafe (eth:0xCbcdd778AA25476F203814214dD3E9b9c46829A1) [GnosisSafe] {
    +++ description: None
      values.$members.3:
-        "eth:0x86CbBAEB08861D005fD2147A5123E43e558db167"
+        "eth:0xb859DD2Cb50F19a53Ad25b279750ba5DEC76D306"
    }
```

Generated with discovered.json: 0x15dc33d0d7a05c4ded07820ef7b4984f3277674b

# Diff at Fri, 17 Jul 2026 07:49:26 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5a5b552776f13efe49c744667945e52e0a8f9718 block: 1781603942
- current timestamp: 1784274500

## Description

Single signer change.

## Watched changes

```diff
    contract GnosisSafe (eth:0xCbcdd778AA25476F203814214dD3E9b9c46829A1) [GnosisSafe] {
    +++ description: None
      values.$members.5:
-        "eth:0xFbF8084Fb81da2e24f9EdD821172efef1b74F218"
+        "eth:0xa85B57bD7433dCC4679d638b87d80F155A689Fc1"
    }
```

Generated with discovered.json: 0x4a58a3500fa2244c29fda481586d2a127c8f7207

# Diff at Tue, 16 Jun 2026 10:00:27 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b8fe7ad12211d67626f7d23839b5be1f7ba15bb5 block: 1777285916
- current timestamp: 1781603942

## Description

Unichain peer blocked in ethereum rsETH OApp.

## Watched changes

```diff
    contract RsETHOFTAdapter (eth:0x85d456B2DfF1fd8245387C0BfB64Dfb700e98Ef3) [layerzero/OFTAdapter] {
    +++ description: An OApp in the LayerZero protocol that adapts an existing ERC20 token into the OFT standard. Its owner can configure peers and LayerZero security settings for connected routes.
+++ description: The configured peer for the rsETH OFT route from Unichain.
      values.peerUnichain:
-        "unichain:0xc3eACf0612346366Db554C991D7858716db09f58"
+        "unichain:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x9921aa9eaabd740f707a49d2755d084d0b189441

# Diff at Fri, 12 Jun 2026 10:18:53 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1777285916
- current timestamp: 1777285916

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777285916 (main branch discovery), not current.

```diff
    EOA  (eth:0x76F6d257CEB5736CbcAAb5c48E4225a45F74d6e5) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xfcde0409fb986436d88dc3c24c25b3f1d0cff1fd

# Diff at Mon, 11 May 2026 11:10:28 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@16c27951daab8bc6e3065fb400714a6b714e9f73 block: 1777285916
- current timestamp: 1777285916

## Description

Config: some adjustments before publishing to FE.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777285916 (main branch discovery), not current.

```diff
    contract Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) [layerzero/LayerZeroExecutor] {
    +++ description: Contract that can be used to execute LayerZero message payloads at the destination. Also manages fee logic, gas drop and permissioned addresses who can call this contract.
      description:
-        "Used to execute LayerZero message payloads at the destination. Also manages fee logic, gas drop and access control."
+        "Contract that can be used to execute LayerZero message payloads at the destination. Also manages fee logic, gas drop and permissioned addresses who can call this contract."
      receivedPermissions.0.description:
-        "execute rsETH OFT messages sent to Unichain through LayerZero."
+        "receive execution fees for rsETH OFT messages sent to Unichain through LayerZero."
    }
```

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) [layerzero/EndpointV2] {
    +++ description: Part of the LayerZero messaging protocol. OApp owners or their delegates can configure custom verification- (message libraries) and execution settings here.
      description:
-        "Part of the LayerZero messaging protocol. The rsETH OFT adapter owner can configure custom receive libraries and verification settings here."
+        "Part of the LayerZero messaging protocol. OApp owners or their delegates can configure custom verification- (message libraries) and execution settings here."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract BlockedMessageLib (eth:0x1ccBf0db9C192d969de57E25B3fF09A25bb1D862) [layerzero/BlockedMessageLib] {
    +++ description: Simple LayerZero library that blocks all messages if selected.
      description:
-        "Simple LayerZero library that blocks all messages if configured."
+        "Simple LayerZero library that blocks all messages if selected."
    }
```

```diff
    contract Horizen DVN (eth:0x380275805876Ff19055EA900CDb2B46a94ecF20D) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      receivedPermissions.0.description:
-        "verify rsETH OFT messages sent to Unichain through LayerZero."
+        "receive validation fees for rsETH OFT messages sent to Unichain through LayerZero (the incoming vaidating DVN is defined on Unichain)."
    }
```

```diff
    contract LayerZero DVN (eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      receivedPermissions.0.description:
-        "verify rsETH OFT messages sent to Unichain through LayerZero."
+        "receive validation fees for rsETH OFT messages sent to Unichain through LayerZero (the incoming vaidating DVN is defined on Unichain)."
    }
```

```diff
    EOA  (eth:0x76F6d257CEB5736CbcAAb5c48E4225a45F74d6e5) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
+        true
      receivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x173272739Bd7Aa6e4e214714048a9fE699453059","role":"admin","via":[{"address":"eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3","role":".owner"}]
    }
```

```diff
    contract RsETHOFTAdapter (eth:0x85d456B2DfF1fd8245387C0BfB64Dfb700e98Ef3) [layerzero/OFTAdapter] {
    +++ description: An OApp in the LayerZero protocol that adapts an existing ERC20 token into the OFT standard. Its owner can configure peers and LayerZero security settings for connected routes.
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) [global/ProxyAdmin] {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"eth:0x173272739Bd7Aa6e4e214714048a9fE699453059","role":"admin"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x173272739Bd7Aa6e4e214714048a9fE699453059","role":"admin"}]
    }
```

```diff
    contract Canary DVN (eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      receivedPermissions.0.description:
-        "verify rsETH OFT messages sent to Unichain through LayerZero."
+        "receive validation fees for rsETH OFT messages sent to Unichain through LayerZero (the incoming vaidating DVN is defined on Unichain)."
    }
```

```diff
    contract Netherming DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      receivedPermissions.0.description:
-        "verify rsETH OFT messages sent to Unichain through LayerZero."
+        "receive validation fees for rsETH OFT messages sent to Unichain through LayerZero (the incoming vaidating DVN is defined on Unichain)."
    }
```

```diff
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2) [layerzero/ReceiveUln302] {
    +++ description: LayerZero-deployed receive library, defining the validation of received messages.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x9c1f5c9c507af35f5cc76855285ee1d66e8277b5

# Diff at Fri, 08 May 2026 07:51:31 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777285916
- current timestamp: 1777285916

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777285916 (main branch discovery), not current.

```diff
    contract Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) [layerzero/LayerZeroExecutor] {
    +++ description: Used to execute LayerZero message payloads at the destination. Also manages fee logic, gas drop and access control.
      sourceHashes.1:
-        "0x6e8f82f43688d48f99f42fc176fd1250c7e5b217d551c5482e0dd168744017bf"
+        "0x914fbceaba4b6418a09bd2104433bfcb47eed119a783154a8f7f6301c06a6d2b"
    }
```

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) [layerzero/EndpointV2] {
    +++ description: Part of the LayerZero messaging protocol. The rsETH OFT adapter owner can configure custom receive libraries and verification settings here.
      sourceHashes.0:
-        "0x399160e7d36a21fca31097d7875daed8f421f788b77f2a71974d51938c3ea520"
+        "0x48b52fa395fcfec46c79e54baead635a6ab7d473cd9194eb5085ae4c92dc3b56"
    }
```

```diff
    contract BlockedMessageLib (eth:0x1ccBf0db9C192d969de57E25B3fF09A25bb1D862) [layerzero/BlockedMessageLib] {
    +++ description: Simple LayerZero library that blocks all messages if configured.
      sourceHashes.0:
-        "0xf00c4e5b1b0f8da8f50ec8b06aa9f6c7275c5f03398e8b607c0ed093e7c4fe40"
+        "0x75d37f7b316a2accab28129969c0434143f38f945ef4dc05ae6e2d32a2253567"
    }
```

```diff
    contract Horizen DVN (eth:0x380275805876Ff19055EA900CDb2B46a94ecF20D) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      sourceHashes.0:
-        "0x67b975b3ef00e71be27727f49933e41872aa848504565806e3e3482a2245f99c"
+        "0xe14c8b49fee1ac4a89c3a3335072e4e7713ef67747686d0d8a5a70b1297ef7e8"
    }
```

```diff
    contract LayerZero DVN (eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      sourceHashes.0:
-        "0x67b975b3ef00e71be27727f49933e41872aa848504565806e3e3482a2245f99c"
+        "0xe14c8b49fee1ac4a89c3a3335072e4e7713ef67747686d0d8a5a70b1297ef7e8"
    }
```

```diff
    contract ReadLib1002 (eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D) [layerzero/ReadLib1002] {
    +++ description: LayerZero library used to read state from remote blockchains.
      sourceHashes.0:
-        "0xf7800be6fd99520201da1404c35bac8a1ed826bbc2134f0a77547e0d7a74c9c1"
+        "0x63667c2b85a023336c85af02869d5f3dbf9f789566540354555921e0c204c589"
    }
```

```diff
    contract RsETHOFTAdapter (eth:0x85d456B2DfF1fd8245387C0BfB64Dfb700e98Ef3) [layerzero/OFTAdapter] {
    +++ description: An OApp in the LayerZero protocol that adapts an existing ERC20 token into the OFT standard. Its owner can configure peers and LayerZero security settings for connected routes.
      sourceHashes.0:
-        "0x846cd86e3fbb7c7164e6107fcf83b92b24b0f4cf399c4b7b39e01cc88f44c91a"
+        "0x8e747ea537f6ad5dadfeed406255d8ac95c47880198374a17bd470328a673974"
    }
```

```diff
    contract Canary DVN (eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      sourceHashes.0:
-        "0x6891d5860b39102382c883ddfe5fb9bce9b432c06b70c867ea830ab74e5755a5"
+        "0x15af06d40884e87fb02496ccba2e672b9d7029e4a65d508bc519c657981216f9"
    }
```

```diff
    contract Netherming DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) [layerzero/DVN] {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      sourceHashes.0:
-        "0x67b975b3ef00e71be27727f49933e41872aa848504565806e3e3482a2245f99c"
+        "0xe14c8b49fee1ac4a89c3a3335072e4e7713ef67747686d0d8a5a70b1297ef7e8"
    }
```

```diff
    contract SendUln302 (eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1) [layerzero/SendUln302] {
    +++ description: Send Library used by LayerZero, defining the protocol/execution of sent messages.
      sourceHashes.0:
-        "0x159d8f84a5100285a7401e1ccb3d40a64fe944d9beb951c81749de40279a5876"
+        "0xed0d939d416a37a8dd5608191bbb9c6ae79642d6a707cbaa8ae0ed3877499037"
    }
```

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) [layerzero/OneSigMultisig] {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      sourceHashes.0:
-        "0x6a2feeb0055614ee29c746b6052e64dc677ffa602b25dfeb74cbf948bc6d9b74"
+        "0x412a3c42c1e7d8239049258ff828a77b62ab1822711221e5a276d4572edbfe49"
    }
```

```diff
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2) [layerzero/ReceiveUln302] {
    +++ description: LayerZero-deployed receive library, defining the validation of received messages.
      sourceHashes.0:
-        "0x3904c78c7b0abf91f9544ebb9f08f2d2bc83028df65c912a7f7a6ca1ca109dde"
+        "0xc8412ab2ff002dd3b40a167c6532c54e7cb46c1f0718bfaf038f211e3a333a07"
    }
```

```diff
    contract GnosisSafe (eth:0xCbcdd778AA25476F203814214dD3E9b9c46829A1) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

Generated with discovered.json: 0xda3ab97bf056cfe55e85d7721b344b77a1e81ba6

# Diff at Tue, 05 May 2026 10:22:21 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777285916
- current timestamp: 1777285916

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777285916 (main branch discovery), not current.

```diff
    contract Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059) {
    +++ description: Used to execute LayerZero message payloads at the destination. Also manages fee logic, gas drop and access control.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) {
    +++ description: Part of the LayerZero messaging protocol. The rsETH OFT adapter owner can configure custom receive libraries and verification settings here.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract BlockedMessageLib (eth:0x1ccBf0db9C192d969de57E25B3fF09A25bb1D862) {
    +++ description: Simple LayerZero library that blocks all messages if configured.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract Horizen DVN (eth:0x380275805876Ff19055EA900CDb2B46a94ecF20D) {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      deployerAddress:
+        "eth:0xB52Fa54FC261398058c3Ac7B8dD442D7d8B9F0B6"
    }
```

```diff
    contract LayerZero DVN (eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b) {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract ReadLib1002 (eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D) {
    +++ description: LayerZero library used to read state from remote blockchains.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract RsETHOFTAdapter (eth:0x85d456B2DfF1fd8245387C0BfB64Dfb700e98Ef3) {
    +++ description: An OApp in the LayerZero protocol that adapts an existing ERC20 token into the OFT standard. Its owner can configure peers and LayerZero security settings for connected routes.
      deployerAddress:
+        "eth:0x1f7A03b70C5448DFd0a2C5a7865169253c2C769b"
    }
```

```diff
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3) {
    +++ description: None
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract Canary DVN (eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd) {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      deployerAddress:
+        "eth:0xB52Fa54FC261398058c3Ac7B8dD442D7d8B9F0B6"
    }
```

```diff
    contract Netherming DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      deployerAddress:
+        "eth:0xB52Fa54FC261398058c3Ac7B8dD442D7d8B9F0B6"
    }
```

```diff
    contract SendUln302 (eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1) {
    +++ description: Send Library used by LayerZero, defining the protocol/execution of sent messages.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      deployerAddress:
+        "eth:0x39f86ECef62c5bcE23428d6b7c7050D9Ecb0e346"
    }
```

```diff
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2) {
    +++ description: LayerZero-deployed receive library, defining the validation of received messages.
      deployerAddress:
+        "eth:0x9F403140Bc0574D7d36eA472b82DAa1Bbd4eF327"
    }
```

```diff
    contract GnosisSafe (eth:0xCbcdd778AA25476F203814214dD3E9b9c46829A1) {
    +++ description: None
      deployerAddress:
+        "eth:0x7AAd74b7f0d60D5867B59dbD377a71783425af47"
    }
```

Generated with discovered.json: 0x6f32a3a63a8285870da7dcd6e25b905ddb90b393

# Diff at Tue, 28 Apr 2026 10:00:05 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f7f6f213cad5e56b3adf52a416d571e104063136 block: 1777285916
- current timestamp: 1777285916

## Description

tidy up config after ai changes and make it FE-ready.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777285916 (main branch discovery), not current.

```diff
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c) {
    +++ description: Part of the LayerZero messaging protocol. The rsETH OFT adapter owner can configure custom receive libraries and verification settings here.
+++ description: The send MessageLib used by the Ethereum rsETH OFT adapter for messages to its Unichain peer.
      values.rsETHSendLibraryToUnichain:
+        "eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1"
      fieldMeta.rsETHSendLibraryToUnichain:
+        {"description":"The send MessageLib used by the Ethereum rsETH OFT adapter for messages to its Unichain peer."}
    }
```

```diff
    contract Horizen DVN (eth:0x380275805876Ff19055EA900CDb2B46a94ecF20D) {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      name:
-        "DVN"
+        "Horizen DVN"
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"verify rsETH OFT messages sent to Unichain through LayerZero.","role":".getUlnConfig"}
    }
```

```diff
    contract LayerZero DVN (eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b) {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      name:
-        "DVN"
+        "LayerZero DVN"
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"verify rsETH OFT messages sent to Unichain through LayerZero.","role":".getUlnConfig"}
    }
```

```diff
    contract RsETHOFTAdapter (eth:0x85d456B2DfF1fd8245387C0BfB64Dfb700e98Ef3) {
    +++ description: An OApp in the LayerZero protocol that adapts an existing ERC20 token into the OFT standard. Its owner can configure peers and LayerZero security settings for connected routes.
      values.isUnichainPeer:
-        true
+++ description: The configured peer for the rsETH OFT route from Unichain.
      values.peerUnichain:
-        "0x000000000000000000000000c3eacf0612346366db554c991d7858716db09f58"
+        "unichain:0xc3eACf0612346366Db554C991D7858716db09f58"
      fieldMeta.isUnichainPeer:
-        {"description":"True if the configured Unichain rsETH OFT peer matches 0xc3eacf0612346366db554c991d7858716db09f58."}
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"unichain"}}]
    }
```

```diff
    contract Canary DVN (eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd) {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      name:
-        "DVN"
+        "Canary DVN"
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"verify rsETH OFT messages sent to Unichain through LayerZero.","role":".getUlnConfig"}
    }
```

```diff
    contract Netherming DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5) {
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
      name:
-        "DVN"
+        "Netherming DVN"
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"verify rsETH OFT messages sent to Unichain through LayerZero.","role":".getUlnConfig"}
    }
```

```diff
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478) {
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1","description":"configure the settings of this library, affecting all OApps that have not set up a custom security config.","role":".owner"}
    }
```

```diff
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2) {
    +++ description: LayerZero-deployed receive library, defining the validation of received messages.
      description:
-        "Receive Library used by LayerZero, defining the validation of received messages."
+        "LayerZero-deployed receive library, defining the validation of received messages."
    }
```

```diff
    contract GnosisSafe (eth:0xCbcdd778AA25476F203814214dD3E9b9c46829A1) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x1a44076050125825900e736c501f859c50fE728c","description":"manage all settings of the LZ crosschain security stack for the respective OApp: change libraries, DVN configs etc.","role":".rsETHAdapterDelegate"}
    }
```

```diff
+   Status: CREATED
    contract Executor (eth:0x173272739Bd7Aa6e4e214714048a9fE699453059)
    +++ description: Used to execute LayerZero message payloads at the destination. Also manages fee logic, gas drop and access control.
```

```diff
+   Status: CREATED
    contract ReadLib1002 (eth:0x74F55Bc2a79A27A0bF1D1A35dB5d0Fc36b9FDB9D)
    +++ description: LayerZero library used to read state from remote blockchains.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0xa36797bA947b378AefE5f726Cd87766CD3c25Ee3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SendUln302 (eth:0xbB2Ea70C9E858123480642Cf96acbcCE1372dCe1)
    +++ description: Send Library used by LayerZero, defining the protocol/execution of sent messages.
```

Generated with discovered.json: 0x2ffa2e0cfb0f905386edf2abd6df024d42aa356d

# Diff at Mon, 27 Apr 2026 10:38:19 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1777285916

## Description

initial ai-disco with skill after revive.

## Initial discovery

```diff
+   Status: CREATED
    contract EndpointV2 (eth:0x1a44076050125825900e736c501f859c50fE728c)
    +++ description: Part of the LayerZero messaging protocol. The rsETH OFT adapter owner can configure custom receive libraries and verification settings here.
```

```diff
+   Status: CREATED
    contract BlockedMessageLib (eth:0x1ccBf0db9C192d969de57E25B3fF09A25bb1D862)
    +++ description: Simple LayerZero library that blocks all messages if configured.
```

```diff
+   Status: CREATED
    contract DVN (eth:0x380275805876Ff19055EA900CDb2B46a94ecF20D)
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
```

```diff
+   Status: CREATED
    contract DVN (eth:0x589dEDbD617e0CBcB916A9223F4d1300c294236b)
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
```

```diff
+   Status: CREATED
    contract RsETHOFTAdapter (eth:0x85d456B2DfF1fd8245387C0BfB64Dfb700e98Ef3)
    +++ description: An OApp in the LayerZero protocol that adapts an existing ERC20 token into the OFT standard. Its owner can configure peers and LayerZero security settings for connected routes.
```

```diff
+   Status: CREATED
    contract DVN (eth:0xa4fE5A5B9A846458a70Cd0748228aED3bF65c2cd)
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
```

```diff
+   Status: CREATED
    contract DVN (eth:0xa59BA433ac34D2927232918Ef5B2eaAfcF130BA5)
    +++ description: Defines the logic that validates LayerZero Packets for this DVN.
```

```diff
+   Status: CREATED
    contract LayerZero Multisig (eth:0xBe010A7e3686FdF65E93344ab664D065A0B02478)
    +++ description: Custom multisignature contract allowing offchain signing and execution on multiple target chains.
```

```diff
+   Status: CREATED
    contract ReceiveUln302 (eth:0xc02Ab410f0734EFa3F14628780e6e695156024C2)
    +++ description: Receive Library used by LayerZero, defining the validation of received messages.
```

```diff
+   Status: CREATED
    contract GnosisSafe (eth:0xCbcdd778AA25476F203814214dD3E9b9c46829A1)
    +++ description: None
```
