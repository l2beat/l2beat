Generated with discovered.json: 0x8eaee4d01b7d1458af1599be72bd3f3bb7133f77

# Diff at Tue, 15 Dec 2026 00:26:11 GMT:

- id: e1131319
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@0ae9ff3075f104990f0a909efecf3b411863d765 block: 1794994625
- current timestamp: 1797289000

## Description

SuperchainConfig was re-initialized in the Superchain upgrade to OPCM 10.0.0. Its implementation and guardian are unchanged.

## Watched changes

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      values.$pastUpgrades.16:
+        ["2026-12-14T14:20:11.000Z","0x493d87bb27099cbdfb79bda86eddc4facb1a0d80e70514b4698cb3233154cd17",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.17:
+        ["2026-12-14T14:20:11.000Z","0x493d87bb27099cbdfb79bda86eddc4facb1a0d80e70514b4698cb3233154cd17",["eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"]]
      values.$pastUpgrades.18:
+        ["2026-12-14T14:20:11.000Z","0x493d87bb27099cbdfb79bda86eddc4facb1a0d80e70514b4698cb3233154cd17",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.19:
+        ["2026-12-14T14:20:11.000Z","0x493d87bb27099cbdfb79bda86eddc4facb1a0d80e70514b4698cb3233154cd17",["eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"]]
      values.$upgradeCount:
-        16
+        20
    }
```

Generated with discovered.json: 0x6853ba98e3a28f7ac574270d60dbb400ea84ca45

# Diff at Mon, 14 Dec 2026 17:53:16 GMT:

- id: 7f3c971a
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1794994625
- current timestamp: 1794994625

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794994625 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) [gnosisSafeModules/LivenessModule] {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      values.$bytecodeAddresses:
+        ["eth:0x24424336F04440b1c28685a38303aC33C9D14a25","eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92","eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"]
    }
```

```diff
    contract Optimism Guardian Multisig (eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PreimageOracle (eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) [gnosisSafeModules/LivenessGuard] {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      values.$bytecodeAddresses:
+        ["eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"]
    }
```

```diff
    contract DelayedWETH (eth:0x378B79fA4336111818Bb97162374EDF4C289D966) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SuperchainProxyAdminOwner (eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      values.$bytecodeAddresses:
+        ["eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2","eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754","eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92","eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"]
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) [gnosisSafeModules/SaferSafes] {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MIPS (eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      values.$bytecodeAddresses:
+        ["eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0"]
    }
```

```diff
    contract AddressManager (eth:0xC24C700BC65a3b15De13e489e155c81F621B1856) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x24424336F04440b1c28685a38303aC33C9D14a25"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract ProxyAdmin (eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

Generated with discovered.json: 0xd3912c705545e8ffe33851738b9a75ce46e6226d

# Diff at Mon, 07 Dec 2026 10:11:38 GMT:

- id: a332d8e1
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1794994625
- current timestamp: 1794994625

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794994625 (main branch discovery), not current.

```diff
    contract Optimism Guardian Multisig (eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract PreimageOracle (eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$precompiles:
+        ["kzgPointEvaluation"]
    }
```

```diff
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) [gnosisSafeModules/LivenessGuard] {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SuperchainProxyAdminOwner (eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x60792ab29527411702be5505d5e4196259b0f56a

# Diff at Wed, 18 Nov 2026 12:36:39 GMT:

- id: 4e02e3d6
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d27497be57c78a6ca90ab49e0af81d405b939e7c block: 1792587967
- current timestamp: 1794994625

## Description

Upgrade 21 (op-contracts/v9.0.0) upgraded the shared SuperchainConfig. The new version only adds a view that tells whether the global or a chain-specific pause is active. Pauses still expire after 3 months.

Alchemy Multisig 1: two members removed; threshold 3/8 → 3/6.

Version changes and implementation diffs:

- SuperchainConfig 2.4.3 -> 2.5.0: https://disco.l2beat.com/diff/eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504/eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7

## Watched changes

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      sourceHashes.1:
-        "0xb74ed3aa109bd981b095c02d6e3bda2b2467d40e9d1060b4c89b01de32ebad3a"
+        "0x16be77d04285e6ef110e395e6664cfa03f06bc550200439779c0b90c43ac3de9"
      values.$implementation:
-        "eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504"
+        "eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"
      values.$pastUpgrades.12:
+        ["2026-11-16T23:23:59.000Z","0x024770b5fba87683ee1466562eefb1bcb408c29c764e24abd07c7d4050a82a99",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.13:
+        ["2026-11-16T23:23:59.000Z","0x024770b5fba87683ee1466562eefb1bcb408c29c764e24abd07c7d4050a82a99",["eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"]]
      values.$pastUpgrades.14:
+        ["2026-11-16T23:23:59.000Z","0x024770b5fba87683ee1466562eefb1bcb408c29c764e24abd07c7d4050a82a99",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.15:
+        ["2026-11-16T23:23:59.000Z","0x024770b5fba87683ee1466562eefb1bcb408c29c764e24abd07c7d4050a82a99",["eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7"]]
      values.$upgradeCount:
-        12
+        16
      values.version:
-        "2.4.3"
+        "2.5.0"
      implementationNames.eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504:
-        "SuperchainConfig"
      implementationNames.eth:0xA303a644cfbC0c34f6a9dBEaFdebA4C967EA01e7:
+        "SuperchainConfig"
    }
```

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) [GnosisSafe] {
    +++ description: None
      values.$members.3:
-        "eth:0x001271c57AeC639952B5201D052767c316755512"
      values.$members.5:
-        "eth:0xd1447Dd15D9e24ddFF99f0fE3C88Bf64d23D1670"
      values.multisigThreshold:
-        "3 of 8 (38%)"
+        "3 of 6 (50%)"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol             | 19 ++++++++++++++-----
 1 file changed, 14 insertions(+), 5 deletions(-)
```

Generated with discovered.json: 0xf6d801defe0218f85731358b6b74ce77c2ac6619

# Diff at Wed, 21 Oct 2026 13:32:12 GMT:

- id: 374bfdb7
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@39da84c441e4ad2ce4105a231c0bc2276f1ddd51 block: 1790944912
- current timestamp: 1792587967

## Description

OpFoundationUpgradeSafe: Member rotated.

## Watched changes

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      values.$members.3:
-        "eth:0x7F1D4FE689B73B628285454667B93cfd09409f27"
+        "eth:0xa564C83958f7F9fA5a255a540EF5e49445873104"
    }
```

Generated with discovered.json: 0x1a86a8b1b7402b58b55013b7c508a73f846f7ddb

# Diff at Fri, 16 Oct 2026 09:37:50 GMT:

- id: 4b25ffc0
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1790944912
- current timestamp: 1790944912

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790944912 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP).
+++ severity: HIGH
      values.enabledFeatures:
+        []
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.enabledFeatures:
+        {"severity":"HIGH","description":"Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP)."}
      fieldMeta.isCustomGasToken:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AddressManager (eth:0xC24C700BC65a3b15De13e489e155c81F621B1856) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0x14519bbdef965d4b555c999dc7bb94675fbe4de8

# Diff at Sun, 04 Oct 2026 05:55:36 GMT:

- id: 6c8c113d
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1790944912
- current timestamp: 1790944912

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790944912 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      fieldMeta.retirementTimestamp.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.blacklistedGames.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.RespectedGameString:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.game5Proposer:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x3d1b16843afa3c3fdf756025b2060f5e1b5e4336

# Diff at Fri, 02 Oct 2026 12:43:02 GMT:

- id: dc6ef284
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@083c8d4892c0f44227f033385b4317b5f0a92b74 block: 1789562974
- current timestamp: 1790944912

## Description

Upgrade 19b "Karst" (op-contracts/v7.0.0), executed on 2026-09-25 by Alchemy Multisig 1 via the shared OPContractsManagerV2 (v7.1.17). SuperchainConfig upgraded to v2.4.3 on 2026-09-24.

Version changes and implementation diffs:

- OptimismPortal2 5.2.0 -> 5.6.1: https://disco.l2beat.com/diff/eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B/eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2
- SystemConfig 3.13.1 -> 3.14.2: https://disco.l2beat.com/diff/eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2/eth:0x42Ad0173051225Ac784100e9acD43349707F4db9
- DisputeGameFactory 1.4.0 -> 1.6.1: https://disco.l2beat.com/diff/eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c/eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b
- AnchorStateRegistry 3.7.0 -> 3.9.0: https://disco.l2beat.com/diff/eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5/eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281
- L1StandardBridge 2.8.0 -> 2.8.2: https://disco.l2beat.com/diff/eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A/eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891
- L1CrossDomainMessenger 2.11.0 -> 2.11.1: https://disco.l2beat.com/diff/eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0/eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0
- L1ERC721Bridge 2.9.0 -> 2.9.1: https://disco.l2beat.com/diff/eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9/eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e
- OptimismMintableERC20Factory 1.10.2 -> 1.11.0: https://disco.l2beat.com/diff/eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB/eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12
- SuperchainConfig 2.4.2 -> 2.4.3: https://disco.l2beat.com/diff/eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550/eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504
- PermissionedDisputeGame 2.2.0 -> 2.4.0: https://disco.l2beat.com/diff/eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A/eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e
- MIPS 1.9.0 -> 1.10.1: https://disco.l2beat.com/diff/eth:0x6463dEE3828677F6270d83d45408044fc5eDB908/eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA
- PreimageOracle 1.1.4 -> 1.1.5: https://disco.l2beat.com/diff/eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3/eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0
- DelayedWETH 1.5.0 -> 1.5.1: https://disco.l2beat.com/diff/eth:0x33Dadc2d1aA9BB613A7AE6B28425eA00D44c6998/eth:0xE440CC08A71694C8229323803F59024E3144630e

## Watched changes

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x703fe68eeb3d5454a8ef012933846f1ff1433fc2df39c0c94f2a550d8325f085"
+        "0x3d8e7cdbbdbf274bba0a11a060b01d5a50e3a478683af9ec079874d1758576d6"
      values.$implementation:
-        "eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2"
+        "eth:0x42Ad0173051225Ac784100e9acD43349707F4db9"
      values.$pastUpgrades.7:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.8:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x42Ad0173051225Ac784100e9acD43349707F4db9"]]
      values.$upgradeCount:
-        7
+        9
      values.delayedWETH:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x378B79fA4336111818Bb97162374EDF4C289D966"
      values.getAddresses.delayedWETH:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x378B79fA4336111818Bb97162374EDF4C289D966"
      values.getAddresses.opcm:
+        "eth:0x9Ce712Ff84E02659846dc6450BB9b7642fE8bE5D"
      values.version:
-        "3.13.1"
+        "3.14.2"
      values.lastUsedOPCM:
+        "eth:0x9Ce712Ff84E02659846dc6450BB9b7642fE8bE5D"
      values.lastUsedOPCMVersion:
+        "7.1.17"
      values.OPCM_SLOT:
+        "0x99f45962df4bc30de8d4c3c6d1ffc0f100edce16e80c7a5768b6d55ca463ff42"
      implementationNames.eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2:
-        "SystemConfig"
      implementationNames.eth:0x42Ad0173051225Ac784100e9acD43349707F4db9:
+        "SystemConfig"
    }
```

```diff
-   Status: DELETED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
-   Status: DELETED
    contract DelayedWETH (eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    contract OptimismMintableERC20Factory (eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
+        "0x11b0ed6f15cabf613492a8d54c55304a17cf60f4fd94a655d7e720d4556906d0"
      values.$implementation:
-        "eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"
+        "eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"
      values.$pastUpgrades.4:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.5:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$upgradeCount:
-        4
+        6
      values.version:
-        "1.10.2"
+        "1.11.0"
      values.proxyAdmin:
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.proxyAdminOwner:
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      implementationNames.eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12:
+        "OptimismMintableERC20Factory"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      template:
-        "opstack/AnchorStateRegistry_post13"
+        "opstack/AnchorStateRegistry_post20"
      sourceHashes.1:
-        "0xfdabc8b9b4db9b7aa78227b26e936abaf24f058502b96e8d9a293d49b1e89b47"
+        "0x10f64124093daab87c84d97148854054f9622bf86e09e98d496f123be3368122"
      description:
-        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame."
+        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation."
      values.$implementation:
-        "eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5"
+        "eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"
      values.$pastUpgrades.2:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.3:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"]]
      values.$upgradeCount:
-        2
+        4
      values.absolutePrestateFromGame:
-        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6e"
      values.challengePeriodFromOracle:
-        86400
      values.oracleFromVm:
-        "eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
      values.version:
-        "3.7.0"
+        "3.9.0"
      values.vmFromGame:
-        "eth:0x6463dEE3828677F6270d83d45408044fc5eDB908"
      values.wethFromGame:
-        "eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B"
+++ severity: HIGH
      values.blacklistedGames:
+        []
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.blacklistedGames:
+        {"severity":"HIGH"}
      implementationNames.eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5:
-        "AnchorStateRegistry"
      implementationNames.eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281:
+        "AnchorStateRegistry"
      usedTypes.0.arg.621:
+        "AggregateVerifier"
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

```diff
-   Status: DELETED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      sourceHashes.1:
-        "0x2cd597b7305a446a1df355e6909cbd75fe38aa045faf4876a8e5496eebc1734f"
+        "0xb74ed3aa109bd981b095c02d6e3bda2b2467d40e9d1060b4c89b01de32ebad3a"
      values.$implementation:
-        "eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"
+        "eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504"
      values.$pastUpgrades.8:
+        ["2026-09-24T16:51:23.000Z","0x0a0fe86f7b1a3d3d2d0be990e3f8b15628b885363ae527fa9548cb2c2375741a",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-09-24T16:51:23.000Z","0x0a0fe86f7b1a3d3d2d0be990e3f8b15628b885363ae527fa9548cb2c2375741a",["eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504"]]
      values.$pastUpgrades.10:
+        ["2026-09-24T16:51:23.000Z","0x0a0fe86f7b1a3d3d2d0be990e3f8b15628b885363ae527fa9548cb2c2375741a",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.11:
+        ["2026-09-24T16:51:23.000Z","0x0a0fe86f7b1a3d3d2d0be990e3f8b15628b885363ae527fa9548cb2c2375741a",["eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504"]]
      values.$upgradeCount:
-        8
+        12
      values.version:
-        "2.4.2"
+        "2.4.3"
      implementationNames.eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550:
-        "SuperchainConfig"
      implementationNames.eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504:
+        "SuperchainConfig"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1f2c13ad1144ce6548e578b834c33b0d65b1564aeb0d5c708ed4e7fb50535cc6"
+        "0x694050f95b40e6d92ee91ca0f60acb9c4a74d1b0325c33fd4bd7445fde90e806"
      values.$implementation:
-        "eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"
+        "eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"
      values.$pastUpgrades.6:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"]]
      values.$upgradeCount:
-        6
+        8
      values.version:
-        "2.11.0"
+        "2.11.1"
      implementationNames.eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) [GnosisSafe] {
    +++ description: None
      receivedPermissions.4.from:
-        "eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B"
+        "eth:0x378B79fA4336111818Bb97162374EDF4C289D966"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1f65fda230b6d0df44e466b06418b2e12a401ef82c07521ad18d2f4ae6c70fb2"
+        "0xc5ed62b03fb7c1340609ace7ebb0c5bf8d43b1814b1ab4f10863bfa21d13b90b"
      values.$implementation:
-        "eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"
+        "eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"
      values.$pastUpgrades.6:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$upgradeCount:
-        6
+        8
      values.version:
-        "2.9.0"
+        "2.9.1"
      implementationNames.eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9:
-        "L1ERC721Bridge"
      implementationNames.eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e:
+        "L1ERC721Bridge"
    }
```

```diff
    contract ProxyAdmin (eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.2.from:
-        "eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B"
+        "eth:0x378B79fA4336111818Bb97162374EDF4C289D966"
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      template:
-        "opstack/DisputeGameFactory"
+        "opstack/DisputeGameFactory_v2"
      sourceHashes.1:
-        "0x8f21dbc160582c568a2a925ddad1b2bb889a9f72bac2067c6e72d43b662ef538"
+        "0x8912e655e26f51d4384fc950df847ae65bccf1f5ec5458642402f385c3dadf78"
      description:
-        "The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them."
+        "The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation."
      values.$implementation:
-        "eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c"
+        "eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"
      values.$pastUpgrades.5:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.6:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$upgradeCount:
-        5
+        7
      values.game2000:
-        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls:
-        ["eth:0x0000000000000000000000000000000000000000","eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000"]
      values.initBonds:
-        [0,0,0,0,0]
      values.permissionedGameArgs:
-        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6e6463dee3828677f6270d83d45408044fc5edb90863e956115f7618a95bb968ecef2e72e99cdba80f3f1ce63c69d437fdd9f5d5ad294f677a1b7db08b00000000000000000000000000000000000000000000000000000000000014fb1bc6df949b8edc8ee61adb99d578a7a6e6ff7310a4fb12d15eb85dc9284a7df0adbc8b696edbbf1d"
+        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6eacc005dcd857b401e4732e6f7837135a22825cfa63e956115f7618a95bb968ecef2e72e99cdba80f378b79fa4336111818bb97162374edf4c289d96600000000000000000000000000000000000000000000000000000000000014fb1bc6df949b8edc8ee61adb99d578a7a6e6ff7310a4fb12d15eb85dc9284a7df0adbc8b696edbbf1d"
      values.version:
-        "1.4.0"
+        "1.6.1"
+++ severity: HIGH
      values.wethFromDGF:
-        "eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B"
+        "eth:0x378B79fA4336111818Bb97162374EDF4C289D966"
+++ severity: HIGH
      values.absolutePrestateFromDGF:
+        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6e"
+++ severity: HIGH
      values.anchorStateRegistryFromDGF:
+        "eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F"
+++ severity: HIGH
      values.chainIdFromDGF:
+        5371
+++ severity: HIGH
      values.game0:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game1:
+        "eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e"
+++ severity: HIGH
      values.game5:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game5AnchorStateRegistry:
+        "UNRESOLVED"
      values.game5Args:
+        "0x"
+++ severity: HIGH
      values.game5Proposer:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game621:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game8:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game8AbsolutePrestate:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game8AnchorStateRegistry:
+        "UNRESOLVED"
      values.game8Args:
+        "0x"
+++ severity: HIGH
      values.game8ChainId:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game8Vm:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game8Weth:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game9AbsolutePrestate:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9AnchorStateRegistry:
+        "UNRESOLVED"
      values.game9Args:
+        "0x"
+++ severity: HIGH
      values.game9Vm:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9Weth:
+        "UNRESOLVED"
      values.initBondGame0:
+        0
      values.initBondGame1:
+        0
      values.initBondGame5:
+        0
      values.initBondGame621:
+        0
      values.initBondGame8:
+        0
      values.initBondGame9:
+        0
+++ severity: HIGH
      values.vmFromDGF:
+        "eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA"
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.owner:
-        {"severity":"HIGH"}
      fieldMeta.gameImpls:
-        {"severity":"HIGH"}
      fieldMeta.game2000:
-        {"severity":"HIGH"}
      fieldMeta.game621:
+        {"severity":"HIGH"}
      fieldMeta.game0:
+        {"severity":"HIGH"}
      fieldMeta.game1:
+        {"severity":"HIGH"}
      fieldMeta.game8:
+        {"severity":"HIGH"}
      fieldMeta.game9:
+        {"severity":"HIGH"}
      fieldMeta.game5:
+        {"severity":"HIGH"}
      fieldMeta.absolutePrestateFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.vmFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.game8AbsolutePrestate:
+        {"severity":"HIGH"}
      fieldMeta.game8Vm:
+        {"severity":"HIGH"}
      fieldMeta.game8AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.game8Weth:
+        {"severity":"HIGH"}
      fieldMeta.game8ChainId:
+        {"severity":"HIGH"}
      fieldMeta.game9AbsolutePrestate:
+        {"severity":"HIGH"}
      fieldMeta.game9Vm:
+        {"severity":"HIGH"}
      fieldMeta.game9AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.game9Weth:
+        {"severity":"HIGH"}
      fieldMeta.game5AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.game5Proposer:
+        {"severity":"HIGH"}
      fieldMeta.anchorStateRegistryFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.chainIdFromDGF:
+        {"severity":"HIGH"}
      implementationNames.eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c:
-        "DisputeGameFactory"
      implementationNames.eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b:
+        "DisputeGameFactory"
      usedTypes.0:
+        {"typeCaster":"SliceBytes32","arg":{"offset":0}}
      usedTypes.1:
+        {"typeCaster":"SliceAddress","arg":{"offset":32}}
      usedTypes.2:
+        {"typeCaster":"SliceAddress","arg":{"offset":32}}
      usedTypes.3:
+        {"typeCaster":"SliceAddress","arg":{"offset":52}}
      usedTypes.4:
+        {"typeCaster":"SliceAddress","arg":{"offset":72}}
      usedTypes.5:
+        {"typeCaster":"SliceUint256","arg":{"offset":92}}
      usedTypes.6:
+        {"typeCaster":"SliceAddress","arg":{"offset":0}}
      usedTypes.7:
+        {"typeCaster":"SliceAddress","arg":{"offset":20}}
      usedTypes.2:
-        {"typeCaster":"SliceAddress","arg":{"offset":72}}
    }
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x7883f2d27d696b1fa6259a97c561d651493c2c1324e9646e04dba10adcfd8a21"
+        "0xe1df4caf26d9a0735bd53eeb020546840bd2f2fd4d0d9e2519f873306b5e19b1"
      values.$implementation:
-        "eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B"
+        "eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2"
      values.$pastUpgrades.6:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-09-25T06:05:11.000Z","0x2d0b9af348e10dfebbf2a6460e7c8625c1468584234d28d8926bdf15fd3be363",["eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2"]]
      values.$upgradeCount:
-        6
+        8
      values.version:
-        "5.2.0"
+        "5.6.1"
      implementationNames.eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B:
-        "OptimismPortal2"
      implementationNames.eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2:
+        "OptimismPortal2"
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xcacd38e7b52353ad3463da40b7e7a29b028f95500a82590d2b8f8ffd26b83f6d"
+        "0x6469155800e1489607c8fa062550a362dfa8978885df4714ca4653e5f3d25b0c"
      values.$implementation:
-        "eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"
+        "eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891"
      values.version:
-        "2.8.0"
+        "2.8.2"
      implementationNames.eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A:
-        "L1StandardBridge"
      implementationNames.eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891:
+        "L1StandardBridge"
    }
```

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x378B79fA4336111818Bb97162374EDF4C289D966) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    | 1141 +-------------
 .../DelayedWETH/DelayedWETH.sol                    |   54 +-
 .../DisputeGameFactory/DisputeGameFactory.sol      |   56 +-
 .../L1CrossDomainMessenger.sol                     | 1619 ++++++--------------
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  208 ++-
 .../L1StandardBridge/L1StandardBridge.sol          |  212 ++-
 .../settlus/{.flat@1789562974 => .flat}/MIPS.sol   |   43 +-
 .../OptimismMintableERC20Factory.sol               |  341 ++++-
 .../OptimismPortal2/OptimismPortal2.sol            | 1375 +++++------------
 .../PermissionedDisputeGame.sol                    |  605 ++++----
 .../{.flat@1789562974 => .flat}/PreimageOracle.sol |   20 +-
 .../SuperchainConfig/SuperchainConfig.sol          |    8 +-
 .../SystemConfig/SystemConfig.sol                  | 1580 +++++--------------
 13 files changed, 2354 insertions(+), 4908 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789562974 (main branch discovery), not current.

```diff
    EOA (eth:0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76","description":"Allowed to post new state roots of the current layer to the host chain.","role":".proposerFromDGF"}]
    }
```

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challengerFromDGF"}
    }
```

Generated with discovered.json: 0x03ac849f9cf1120701789835ffcaf02f1b3d9df4

# Diff at Wed, 30 Sep 2026 22:47:38 GMT:

- id: 07164bba
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@65e15aefbf807aa6fcdc89f1109068adc7f4c0e7 block: 1789562974
- current timestamp: 1789562974

## Description

Config-only rerun on the same block number. The OP Stack templates now label the Upgrade 20 super dispute game types, 9 and 5, in the respected game type mapping. No onchain state changed.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789562974 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

Generated with discovered.json: 0x9f51ed4285b73d54c983a9b0c4f1f234008cccc1

# Diff at Tue, 29 Sep 2026 17:47:01 GMT:

- id: df488b71
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1789562974
- current timestamp: 1789562974

## Description

Config: add the DisputeGameFactory owner permission to the shared templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789562974 (main branch discovery), not current.

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
    }
```

Generated with discovered.json: 0xc13b8ac93f5e46e51cd8ee963393b8de97e94dc1

# Diff at Wed, 23 Sep 2026 05:49:19 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1789562974
- current timestamp: 1789562974

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789562974 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) [gnosisSafeModules/LivenessModule] {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      fieldMeta.minOwners:
-        {"severity":"HIGH"}
      fieldMeta.thresholdPercentage:
-        {"severity":"HIGH"}
      fieldMeta.livenessInterval:
-        {"severity":"HIGH"}
      fieldMeta.fallbackOwner:
-        {"severity":"HIGH"}
      fieldMeta.livenessGuard:
-        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.owner:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.optimismPortal:
-        {"severity":"HIGH"}
      fieldMeta.l1CrossDomainMessenger:
-        {"severity":"HIGH"}
      fieldMeta.l1StandardBridge:
-        {"severity":"HIGH"}
      fieldMeta.delayedWETH:
-        {"severity":"HIGH"}
      fieldMeta.batchInbox:
-        {"severity":"HIGH"}
      fieldMeta.gasPayingToken:
-        {"severity":"HIGH"}
      fieldMeta.resourceConfig:
-        {"severity":"HIGH"}
    }
```

```diff
    contract DelayedWETH (eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.foundationSafe:
-        {"severity":"MEDIUM"}
      fieldMeta.guardianSafe:
-        {"severity":"MEDIUM"}
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.pauseExpiry:
-        {"severity":"HIGH"}
      fieldMeta.pauseExpiryFmt:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      fieldMeta.ResolvedDelegateProxy_addressManager:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.portal:
-        {"severity":"HIGH"}
      fieldMeta.PORTAL:
-        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) [GnosisSafe] {
    +++ description: None
      receivedPermissions.9.role:
-        ".$admin"
+        "admin"
      receivedPermissions.9.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract AddressManager (eth:0xC24C700BC65a3b15De13e489e155c81F621B1856) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
      directlyReceivedPermissions.9.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.9.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.permissionedGameArgs:
-        {"severity":"HIGH"}
    }
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.proofMaturityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.respectedGameType:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.messenger:
-        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.otherBridge:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
-        {"severity":"HIGH"}
      fieldMeta.l2TokenBridge:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xfeea9c06f0ffe10f67287285ff56894d0023898e

# Diff at Mon, 21 Sep 2026 11:24:06 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1789562974
- current timestamp: 1789562974

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789562974 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) [gnosisSafeModules/LivenessModule] {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      fieldMeta:
+        {"minOwners":{"severity":"HIGH"},"thresholdPercentage":{"severity":"HIGH"},"ownershipTransferredToFallback":{"severity":"HIGH"},"livenessInterval":{"severity":"HIGH"},"fallbackOwner":{"severity":"HIGH"},"livenessGuard":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.optimismPortal:
+        {"severity":"HIGH"}
      fieldMeta.l1CrossDomainMessenger:
+        {"severity":"HIGH"}
      fieldMeta.l1StandardBridge:
+        {"severity":"HIGH"}
      fieldMeta.delayedWETH:
+        {"severity":"HIGH"}
      fieldMeta.batchInbox:
+        {"severity":"HIGH"}
      fieldMeta.gasPayingToken:
+        {"severity":"HIGH"}
      fieldMeta.resourceConfig:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract DelayedWETH (eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta.delay:
+        {"severity":"HIGH"}
      fieldMeta.config:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.retirementTimestamp:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      fieldMeta:
+        {"superchainConfig":{"severity":"HIGH"},"foundationSafe":{"severity":"MEDIUM"},"guardianSafe":{"severity":"MEDIUM"},"deputy":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      fieldMeta.guardian.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.pauseExpiry:
+        {"severity":"HIGH"}
      fieldMeta.pauseExpiryFmt:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      fieldMeta.ResolvedDelegateProxy_addressManager:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.portal:
+        {"severity":"HIGH"}
      fieldMeta.PORTAL:
+        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
+        {"severity":"HIGH"}
    }
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.anchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.ethLockbox:
+        {"severity":"HIGH"}
      fieldMeta.proofMaturityDelaySeconds:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.otherBridge:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
+        {"severity":"HIGH"}
      fieldMeta.l2TokenBridge:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0x9d781e91d51a8183cbbd8b5f5eafe67a3dd27104

# Diff at Fri, 18 Sep 2026 10:24:54 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1789562974
- current timestamp: 1789562974

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789562974 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) [gnosisSafeModules/LivenessModule] {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      critical:
+        true
    }
```

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.batcherHash:
+        {"severity":"LOW"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      critical:
+        true
    }
```

```diff
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) [gnosisSafeModules/LivenessGuard] {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      critical:
+        true
    }
```

```diff
    contract DelayedWETH (eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      critical:
+        true
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      critical:
+        true
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      critical:
+        true
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.guardian:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) [gnosisSafeModules/SaferSafes] {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
      critical:
+        true
    }
```

```diff
    contract AddressManager (eth:0xC24C700BC65a3b15De13e489e155c81F621B1856) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.wethFromDGF:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x72efc1b651957b069960016955682e92e4fca899

# Diff at Wed, 16 Sep 2026 12:51:00 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@46c99238e8a0ab5dceba63616e2dee6b1d122281 block: 1789044573
- current timestamp: 1789562974

## Description

Alchemy Multisig 1: threshold lowered from `5 of 8` to `3 of 8`. Same change on settlus, shape and worldchain.

## Watched changes

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) [GnosisSafe] {
    +++ description: None
      values.$threshold:
-        5
+        3
      values.multisigThreshold:
-        "5 of 8 (63%)"
+        "3 of 8 (38%)"
    }
```

Generated with discovered.json: 0x0fdca23d04a3ecc3243183ed58d0bf940ce55b43

# Diff at Thu, 10 Sep 2026 12:50:59 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@35c16d59b7fb15cd8141bb98bfd0e5a0b6c74620 block: 1788792449
- current timestamp: 1789044573

## Description

Optimism Security Council: Member rotated.

## Watched changes

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) [GnosisSafe] {
    +++ description: None
      values.$members.9:
-        "eth:0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
+        "eth:0xd91530dB01c60C6B3b824707D33fb0771aB85930"
    }
```

Generated with discovered.json: 0xe3c69831d382f802e2ebb6d4664bb27a942f7b45

# Diff at Mon, 07 Sep 2026 14:49:01 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@041f4be232de31648e9a26f8b80fa8f2d65fc60d block: 1784283126
- current timestamp: 1788792449

## Description

Settlus switched back from Celestia to Ethereum blobs on 2026-08-31: last Celestia commitment at height 13618693, first blob batch at L1 block 25875293.

## Watched changes

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSequencerSendingBlobTx:
-        false
+        true
      values.opStackDA.isUsingCelestia:
-        true
+        false
    }
```

Generated with discovered.json: 0xde734dbe82f34d46fc4c7f690744f87ab7287f4a

# Diff at Fri, 17 Jul 2026 10:13:35 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5a5b552776f13efe49c744667945e52e0a8f9718 block: 1783324371
- current timestamp: 1784283126

## Description

OpFoundation shared Safes (UpgradeSafe + OperationsSafe): 2 members rotated.

## Watched changes

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "eth:0x6419F81580343DF023E68715C6e269aFb00a2cc7"
+        "eth:0xf1EfbdC2C0BDC4554E0f1639D7fe88cD870a4639"
      values.$members.3:
-        "eth:0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
+        "eth:0x7F1D4FE689B73B628285454667B93cfd09409f27"
    }
```

Generated with discovered.json: 0xec0969846d7d3d0f355b31c1329ccd5c7d7a9243

# Diff at Mon, 06 Jul 2026 07:54:12 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@4572e5b954c85d78517dc66fc4a82b8ddc679e2a block: 1779699347
- current timestamp: 1783324371

## Description

Shared SuperchainConfig upgraded 2.4.0 → 2.4.2 ([diff](https://disco.l2beat.com/diff/eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957/eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550)). No behavioral change — `ProxyAdminOwnedBase` import moved, misleading pause-state warning removed, and 5 new unused constants added to the shared `Constants` library (forward-plumbing for OPCM tooling).

## Watched changes

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      sourceHashes.1:
-        "0x5fb525d1572fb90d060d122143b915059cbff39e0298b345857fd4267d7f6b28"
+        "0x2cd597b7305a446a1df355e6909cbd75fe38aa045faf4876a8e5496eebc1734f"
      values.$implementation:
-        "eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"
+        "eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"
      values.$pastUpgrades.6:
+        ["2026-06-25T23:05:47.000Z","0xbfdac60c9687a2e469159bf2458e73de2915a0a5eb53c4991a7ecde2b1fb3f15",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.7:
+        ["2026-06-25T23:05:47.000Z","0xbfdac60c9687a2e469159bf2458e73de2915a0a5eb53c4991a7ecde2b1fb3f15",["eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"]]
      values.$upgradeCount:
-        6
+        8
      values.version:
-        "2.4.0"
+        "2.4.2"
      implementationNames.eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957:
-        "SuperchainConfig"
      implementationNames.eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550:
+        "SuperchainConfig"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol          | 34 ++++++++++++++++++----
 1 file changed, 28 insertions(+), 6 deletions(-)
```

Generated with discovered.json: 0xeef1119d45a274baba36c4908b4bd8993fa02230

# Diff at Tue, 30 Jun 2026 20:24:44 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6a4cf0104ece715f88d9597c7e158a2841e88fd block: 1779699347
- current timestamp: 1779699347

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779699347 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

Generated with discovered.json: 0x2700e340d2bc0601bc135e646ee1983ac06afda0

# Diff at Tue, 09 Jun 2026 12:43:38 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1779699347
- current timestamp: 1779699347

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779699347 (main branch discovery), not current.

```diff
    contract Optimism Guardian Multisig (eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) [GnosisSafe] {
    +++ description: None
      directlyReceivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      directlyReceivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    EOA Optimism EOA 1 (eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) [gnosisSafeModules/SaferSafes] {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    EOA  (eth:0xD0b4c3aC8A50B6F1B3949ADaf55Cc9805620EB57) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0x6ee52aabb55f3edb5de28684f9b7cc61747e476e

# Diff at Thu, 04 Jun 2026 17:44:12 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1779699347
- current timestamp: 1779699347

## Description

New game name (aggregateVerifier) added to portal.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779699347 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.621:
+        "AggregateVerifier"
    }
```

Generated with discovered.json: 0x244e70f9d017d1b062c53022d61d637082a2fb70

# Diff at Mon, 25 May 2026 08:57:09 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1b7024bc804124af9b25421eca5fac952454cb09 block: 1778850530
- current timestamp: 1779699347

## Description

**OP Contracts v5.2 upgrade**: `PermissionedDisputeGame` migrated to a shared implementation via CWIA clones. No permissions change.

Executed 2026-05-18 by Alchemy Multisig 1 (chain operator); same upgrade applied to `shape` and `worldchain`.

Implementation rotations:
- **OptimismPortal2** `5.1.1` → `5.2.0` — [diff](https://disco.l2beat.com/diff/eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202/eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B)
- **SystemConfig** `3.11.0` → `3.13.1` — [diff](https://disco.l2beat.com/diff/eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED/eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2) — adds `DELAYED_WETH_SLOT` (zero, not active) and `isCustomGasToken()` getter.
- **DisputeGameFactory** `1.3.0` → `1.4.0` — [diff](https://disco.l2beat.com/diff/eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50/eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c) — clone bytecode now embeds gameType + chain-specific args; `*FromDGF` getters expose existing challenger/proposer/weth (new visibility, not new permissions).
- **AnchorStateRegistry** `3.5.0` → `3.7.0` — [diff](https://disco.l2beat.com/diff/eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E/eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5) — adds `getStartingAnchorRoot`.

`gameImpls[1]` now points to shared **PermissionedDisputeGameV2** `eth:0x58bf355C…` (deployed 2025-12-22). Shared **MIPS** FPVM `eth:0x6463dEE3…` appears in discovery because the new V2 references it.

`L1CrossDomainMessenger`, `L1StandardBridge`, `L1ERC721Bridge`, `OptimismMintableERC20Factory`, `DelayedWETH`: `upgradeToAndCall` re-init only, no rotation.

## Watched changes

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xaa1b3bedab4e63198240e9dea4503f0e615e4d18a545961c9f11b72143279fbc"
+        "0x703fe68eeb3d5454a8ef012933846f1ff1433fc2df39c0c94f2a550d8325f085"
      values.$implementation:
-        "eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"
+        "eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2"
      values.$pastUpgrades.6:
+        ["2026-05-18T17:39:23.000Z","0x14780e5cb186caff569482bfa2e9778f093b33a41fcfe21ed8d09933733411ee",["eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2"]]
      values.$upgradeCount:
-        6
+        7
      values.getAddresses.delayedWETH:
+        "eth:0x0000000000000000000000000000000000000000"
      values.version:
-        "3.11.0"
+        "3.13.1"
      values.DELAYED_WETH_SLOT:
+        "0x51547f31a231e1007dca33017faa3da20d959b95087c588a7768bfb922fd58ff"
      values.delayedWETH:
+        "eth:0x0000000000000000000000000000000000000000"
      values.isCustomGasToken:
+        false
      implementationNames.eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED:
-        "SystemConfig"
      implementationNames.eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2:
+        "SystemConfig"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades.3:
+        ["2026-05-18T17:39:23.000Z","0x14780e5cb186caff569482bfa2e9778f093b33a41fcfe21ed8d09933733411ee",["eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"]]
      values.$upgradeCount:
-        3
+        4
    }
```

```diff
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0xf808a203af41f7932eb8e39985e56a7c75c940a260fb17d76d1003a3793281b5"
+        "0xfdabc8b9b4db9b7aa78227b26e936abaf24f058502b96e8d9a293d49b1e89b47"
      values.$implementation:
-        "eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E"
+        "eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5"
      values.$pastUpgrades.1:
+        ["2026-05-18T17:39:23.000Z","0x14780e5cb186caff569482bfa2e9778f093b33a41fcfe21ed8d09933733411ee",["eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "3.5.0"
+        "3.7.0"
      values.getStartingAnchorRoot:
+        {"root":"0xc424cd12a1242e670af134a4a3ac7f1fb0f3e6ce6dbaba109618d9293040f07c","l2SequenceNumber":33858173}
      implementationNames.eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E:
-        "AnchorStateRegistry"
      implementationNames.eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5:
+        "AnchorStateRegistry"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.5:
+        ["2026-05-18T17:39:23.000Z","0x14780e5cb186caff569482bfa2e9778f093b33a41fcfe21ed8d09933733411ee",["eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"]]
      values.$upgradeCount:
-        5
+        6
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0xba926Da889B3f4224C6d37F39d8433bb454ce38b) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract L1ERC721Bridge (eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.5:
+        ["2026-05-18T17:39:23.000Z","0x14780e5cb186caff569482bfa2e9778f093b33a41fcfe21ed8d09933733411ee",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$upgradeCount:
-        5
+        6
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x7daf6049672fd2ab7dc8dd3b6287e1d0a40958346c5e2857c4616a73dcac4da6"
+        "0x8f21dbc160582c568a2a925ddad1b2bb889a9f72bac2067c6e72d43b662ef538"
      values.$implementation:
-        "eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"
+        "eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c"
      values.$pastUpgrades.4:
+        ["2026-05-18T17:39:23.000Z","0x14780e5cb186caff569482bfa2e9778f093b33a41fcfe21ed8d09933733411ee",["eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c"]]
      values.$upgradeCount:
-        4
+        5
      values.challengerFromDGF:
-        "UNRESOLVED"
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0xba926Da889B3f4224C6d37F39d8433bb454ce38b"
+        "eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A"
      values.permissionedGameArgs:
-        "0x"
+        "0x033c000916b4a88cfffeceddd6cf0f4be3897a89195941e5a7c3f8209b4dbb6e6463dee3828677f6270d83d45408044fc5edb90863e956115f7618a95bb968ecef2e72e99cdba80f3f1ce63c69d437fdd9f5d5ad294f677a1b7db08b00000000000000000000000000000000000000000000000000000000000014fb1bc6df949b8edc8ee61adb99d578a7a6e6ff7310a4fb12d15eb85dc9284a7df0adbc8b696edbbf1d"
      values.proposerFromDGF:
-        "UNRESOLVED"
+        "eth:0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310"
      values.version:
-        "1.3.0"
+        "1.4.0"
      values.wethFromDGF:
-        "UNRESOLVED"
+        "eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B"
      implementationNames.eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50:
-        "DisputeGameFactory"
      implementationNames.eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c:
+        "DisputeGameFactory"
    }
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x3e7e2cb08ba995795937c9c2e8ea9d0e4d2e2de852f389055073384d5f79c59d"
+        "0x7883f2d27d696b1fa6259a97c561d651493c2c1324e9646e04dba10adcfd8a21"
      values.$implementation:
-        "eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"
+        "eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B"
      values.$pastUpgrades.5:
+        ["2026-05-18T17:39:23.000Z","0x14780e5cb186caff569482bfa2e9778f093b33a41fcfe21ed8d09933733411ee",["eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B"]]
      values.$upgradeCount:
-        5
+        6
      values.version:
-        "5.1.1"
+        "5.2.0"
      implementationNames.eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202:
-        "OptimismPortal2"
      implementationNames.eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B:
+        "OptimismPortal2"
    }
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x58bf355C5d4EdFc723eF89d99582ECCfd143266A) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |   58 +-
 .../DisputeGameFactory/DisputeGameFactory.sol      |   56 +-
 .../OptimismPortal2/OptimismPortal2.sol            |   75 +-
 .../PermissionedDisputeGame.sol                    | 4435 ++++++++++----------
 .../SystemConfig/SystemConfig.sol                  |   71 +-
 5 files changed, 2425 insertions(+), 2270 deletions(-)
```

Generated with discovered.json: 0xeba41bf2f5e693f30b91edc0b2e39dd52349b1f3

# Diff at Fri, 15 May 2026 13:11:03 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@da451cba8e944a28754be7e17bcb7555d857f312 block: 1778001299
- current timestamp: 1778850530

## Description

Scheduled signer-key rotation on shared OP Stack governance contracts (no threshold or permission changes):
- DeputyPauseModule (`0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754`): `deputy` rotated from `0x352f1defB49718e7Ea411687E850aA8d6299F7aC` to `0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c`. Executed via [superchain-ops eth/052](https://github.com/ethereum-optimism/superchain-ops/pull/1399); the [DeputyPauseModule spec](https://specs.optimism.io/protocol/deputy-pause-module.html) specifies that this is a regular rotation.
- OpFoundationUpgradeSafe: Member rotated.

## Watched changes

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      description:
-        "Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module."
+        "Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module."
      values.deputy:
-        "eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
+        "eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c"
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      values.$members.6:
-        "eth:0xc222ab08333109243B1f4E2a80e3D0A190714AB5"
+        "eth:0xa2A58E31C03C59e34ab4d996d811DA0C035BfDea"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778001299 (main branch discovery), not current.

```diff
    EOA  (eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      name:
-        "Optimism EOA 1"
    }
```

Generated with discovered.json: 0x697191aaf3027a77aa661d3d6b94e1e7cecfeed0

# Diff at Fri, 08 May 2026 07:51:58 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1778001299
- current timestamp: 1778001299

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778001299 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) [gnosisSafeModules/LivenessModule] {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract Optimism Guardian Multisig (eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x09e12b8c0307a4da75a8b84ed7c88ced81e386ec09025ec5b36873b4f69614d0"
+        "0xaa1b3bedab4e63198240e9dea4503f0e615e4d18a545961c9f11b72143279fbc"
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      sourceHashes.0:
-        "0xd9838f1f137bd5397f583f33c414ec9c0fc3dc69401213fae0f09c36d4ac8e47"
+        "0x16701fcaa0e04e5481701a81736e7c8ee2c8aa32da272bf74e0589e6a90c3615"
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) [gnosisSafeModules/LivenessGuard] {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      sourceHashes.0:
-        "0xe771f3d1c51456e08e2c93a904b12010870dc4fa79ee82e4bc90433557931f05"
+        "0xe2e33569583c3b0a8186c653cba56130fb30cb26c95500065a6394824546cc2e"
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract DelayedWETH (eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x6ad951c662b7a889a64dd91252b0b8bc9694fd4df15a08bdec6693673a44dda1"
+        "0xee6bf3279fe5b849ed7e945391e2f05982b56336bdd0c0764e365d9efe3a70b9"
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x25bad2bdb7df4347412a48e271dea1489299460192b43b8ca52ed191b4940992"
+        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "eth:0x354F3f4ECdcA5E0A7acE08d71348cdC1Dab48960"
    }
```

```diff
    contract SuperchainProxyAdminOwner (eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      deployerAddress:
+        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x1601463fd2e47d8994c28a90b556c6933f38e8685214f702dc41a5ae08d9787c"
+        "0xf808a203af41f7932eb8e39985e56a7c75c940a260fb17d76d1003a3793281b5"
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0xff203abbbb6edba7fff3caefb2752c4e7b786992b19c4f0f8ab568bc0a5fbf04"
+        "0x4a578c18a0b50fb7778c6a6b805dcb18427478d4002c8f7f28c2146dcfbf3a33"
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      sourceHashes.0:
-        "0x6d8659eec5f14dbbacd2c5fb2ebcfab040b98237fc8ea869b3317a9e425da7bf"
+        "0xd3119ff100b38f6dbd66a573658509c10d6ddd7ab9dd522bd3401928062b128f"
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
      deployerAddress:
+        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) [opstack/SuperchainConfig_expiry] {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      sourceHashes.1:
-        "0x53a6b3db7f270298025bbfef7f6c77b420a9808341212fa9cf54a5e157a18567"
+        "0x5fb525d1572fb90d060d122143b915059cbff39e0298b345857fd4267d7f6b28"
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xfa9c986019a03bd66efb7584a7064e708f6fb71956643a9d4daa2c0972a29c03"
+        "0x1f2c13ad1144ce6548e578b834c33b0d65b1564aeb0d5c708ed4e7fb50535cc6"
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      deployerAddress:
+        "eth:0xB2aa0C2C4fD6BFCBF699d4c787CD6Cc0dC461a9d"
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) [gnosisSafeModules/SaferSafes] {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
      sourceHashes.0:
-        "0x037b17d0072b90906969c37097eb5ed525df21e4a27ba101d5b0b5de87e66dd7"
+        "0xf3c2f517bc8bfc612fa686bea9f5a85b983b23a9d407b3a4fd3c0f18fc824469"
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xba926Da889B3f4224C6d37F39d8433bb454ce38b) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x284eddae8c2726c3558d3ce1656fcd222947612b13d4d440519d6a82fc68acec"
+        "0x23375b62bc80656613e6e37217856dbef4aa805d14edc5827ca5e26e87cf4af4"
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract AddressManager (eth:0xC24C700BC65a3b15De13e489e155c81F621B1856) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      deployerAddress:
+        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x75cd470a9d1c1afc343b599b1c14731f55bb36fe8a4e844ddb88a0b791918795"
+        "0x1f65fda230b6d0df44e466b06418b2e12a401ef82c07521ad18d2f4ae6c70fb2"
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract ProxyAdmin (eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x9996571372066A1545D3435C6935e3F9593A7eF5"
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x19f3f7c7ee3977705261bfb86f826d5f97b885796f2246be7cc3e815c3e95dca"
+        "0x7daf6049672fd2ab7dc8dd3b6287e1d0a40958346c5e2857c4616a73dcac4da6"
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0xec3fef2865ee3bd465fea37851bfc490f143eba36d1e45d220832d39770aa8f2"
+        "0x3e7e2cb08ba995795937c9c2e8ea9d0e4d2e2de852f389055073384d5f79c59d"
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x0114d3af66179d6404d14360203dc6bcf404f23e2db4ee1b5848e923e131bc00"
+        "0xcacd38e7b52353ad3463da40b7e7a29b028f95500a82590d2b8f8ffd26b83f6d"
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

Generated with discovered.json: 0x4a8f24c3a0564dde3cc4f03eafc72c63ab16ef7a

# Diff at Tue, 05 May 2026 17:16:31 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@64b89bcc30a16f751bceb5977051cc87d0d45934 block: 1775598688
- current timestamp: 1778001299

## Description

**OP Stack contracts upgrade on settlus.**

Implementation rotations / version bumps:
- **SystemConfig** `v3.7.0 → v3.11.0` — adds `daFootprintGasScalar` and `minBaseFee`.
- **OptimismPortal2** → `v5.1.1`.
- **DisputeGameFactory** → `v1.3.0`; PermissionedDisputeGame rotated to new address.
- **AnchorStateRegistry** rotated (v3.5.0 at new address).
- **DelayedWETH** rotated (v1.5.0 at new address).
- **MIPS** rotated: old `0x07BABE08...` deleted, new `0x6463dEE3...` (v1.9.0) created.
- **PreimageOracle** rotated.
- **OptimismMintableERC20Factory** `v1.10.1 → v1.10.2`.

Discovery also picked up several Optimism Foundation governance contracts (SaferSafes, DeputyPauseModule, OpFoundationOperationsSafe, DeputyGuardianModule, etc.) reachable from the new SystemConfig wiring.

## Watched changes

```diff
-   Status: DELETED
    contract MIPS (eth:0x07BABE08EE4D07dBA236530183B24055535A7011)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xc64176b1425d9639f5082ecef5e30b3b365111e2be71596ab1bd831edba65bd9"
+        "0x09e12b8c0307a4da75a8b84ed7c88ced81e386ec09025ec5b36873b4f69614d0"
      values.$implementation:
-        "eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"
+        "eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"
      values.$pastUpgrades.5:
+        ["2026-05-04T07:43:23.000Z","0xf40f73394b2b188378e5ad0709846d7448f9b367a6862730b5a2e96c7c2dbd72",["eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"]]
      values.$upgradeCount:
-        5
+        6
      values.version:
-        "3.7.0"
+        "3.11.0"
      values.daFootprintGasScalar:
+        0
      values.minBaseFee:
+        0
      implementationNames.eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557:
-        "SystemConfig"
      implementationNames.eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED:
+        "SystemConfig"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
+        "0x25bad2bdb7df4347412a48e271dea1489299460192b43b8ca52ed191b4940992"
      values.$implementation:
-        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
+        "eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"
      values.$pastUpgrades.2:
+        ["2026-05-04T07:43:23.000Z","0xf40f73394b2b188378e5ad0709846d7448f9b367a6862730b5a2e96c7c2dbd72",["eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "1.10.1"
+        "1.10.2"
      implementationNames.eth:0x5493f4677A186f64805fe7317D6993ba4863988F:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x12cf78bcfa479caaee8133c0f935dcdcc333cdc116805f6b81bd80f6ba52128c"
+        "0xfa9c986019a03bd66efb7584a7064e708f6fb71956643a9d4daa2c0972a29c03"
      values.$implementation:
-        "eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"
+        "eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"
      values.$pastUpgrades.4:
+        ["2026-05-04T07:43:23.000Z","0xf40f73394b2b188378e5ad0709846d7448f9b367a6862730b5a2e96c7c2dbd72",["eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"]]
      values.$upgradeCount:
-        4
+        5
      values.version:
-        "2.10.0"
+        "2.11.0"
      implementationNames.eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0:
+        "L1CrossDomainMessenger"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0xAD905147163589265C20f11D72a14626a6126133)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      values.$members.12:
-        "eth:0x92827223f6b397CE9F208eE352bacA710765cACb"
+        "eth:0xcbC7dCeb857F0b25523618cCa0A03c419a6d7eA6"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xab560cdc633c64552a47cd693ebc9aaab91fe80bec99e9e89b9d13d89a994c22"
+        "0x75cd470a9d1c1afc343b599b1c14731f55bb36fe8a4e844ddb88a0b791918795"
      values.$implementation:
-        "eth:0x7f1d12fB2911EB095278085f721e644C1f675696"
+        "eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"
      values.$pastUpgrades.4:
+        ["2026-05-04T07:43:23.000Z","0xf40f73394b2b188378e5ad0709846d7448f9b367a6862730b5a2e96c7c2dbd72",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$upgradeCount:
-        4
+        5
      values.version:
-        "2.8.0"
+        "2.9.0"
      implementationNames.eth:0x7f1d12fB2911EB095278085f721e644C1f675696:
-        "L1ERC721Bridge"
      implementationNames.eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9:
+        "L1ERC721Bridge"
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x93342e3d1e616bd6c727a5f73b09c0811bdab764dc9ad7346278593fb66b3689"
+        "0x19f3f7c7ee3977705261bfb86f826d5f97b885796f2246be7cc3e815c3e95dca"
      values.$implementation:
-        "eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"
+        "eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"
      values.$pastUpgrades.3:
+        ["2026-05-04T07:43:23.000Z","0xf40f73394b2b188378e5ad0709846d7448f9b367a6862730b5a2e96c7c2dbd72",["eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"]]
      values.$upgradeCount:
-        3
+        4
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0xAD905147163589265C20f11D72a14626a6126133"
+        "eth:0xba926Da889B3f4224C6d37F39d8433bb454ce38b"
      values.permissionedGameArgs:
-        "EXPECT_REVERT"
+        "0x"
      values.version:
-        "1.2.0"
+        "1.3.0"
      implementationNames.eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D:
-        "DisputeGameFactory"
      implementationNames.eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50:
+        "DisputeGameFactory"
    }
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x8ca0818fc584e81a5cead0efc1c32f3273182323dcbd08a60779d55cb0aa90c9"
+        "0xec3fef2865ee3bd465fea37851bfc490f143eba36d1e45d220832d39770aa8f2"
      values.$implementation:
-        "eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"
+        "eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"
      values.$pastUpgrades.4:
+        ["2026-05-04T07:43:23.000Z","0xf40f73394b2b188378e5ad0709846d7448f9b367a6862730b5a2e96c7c2dbd72",["eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"]]
      values.$upgradeCount:
-        4
+        5
      values.version:
-        "5.0.0"
+        "5.1.1"
      implementationNames.eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999:
-        "OptimismPortal2"
      implementationNames.eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202:
+        "OptimismPortal2"
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x29b630d028d2dfddff75dc128b41ae51836c874dcd31a62c9d7313599e6261fb"
+        "0x0114d3af66179d6404d14360203dc6bcf404f23e2db4ee1b5848e923e131bc00"
      values.$implementation:
-        "eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb"
+        "eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"
      values.version:
-        "2.7.0"
+        "2.8.0"
      implementationNames.eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb:
-        "L1StandardBridge"
      implementationNames.eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A:
+        "L1StandardBridge"
    }
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xba926Da889B3f4224C6d37F39d8433bb454ce38b)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

## Source code changes

```diff
.../DisputeGameFactory/DisputeGameFactory.sol      |  47 ++++++--
 .../L1CrossDomainMessenger.sol                     |  83 +++++++++-----
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  24 ++--
 .../L1StandardBridge/L1StandardBridge.sol          |  24 ++--
 .../settlus/{.flat@1775598688 => .flat}/MIPS.sol   |  33 +-----
 .../OptimismMintableERC20Factory.sol               |  16 +--
 .../OptimismPortal2/OptimismPortal2.sol            |  89 ++++++++++-----
 .../PermissionedDisputeGame.sol                    |  73 ++++++------
 .../SystemConfig/SystemConfig.sol                  | 125 ++++++++++++++-------
 9 files changed, 308 insertions(+), 206 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775598688 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      deployerAddress:
-        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract MIPS (eth:0x07BABE08EE4D07dBA236530183B24055535A7011) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      deployerAddress:
-        "eth:0x03C256F7Ae7518D0fe489F257ab4b928D37CBE16"
    }
```

```diff
    contract Optimism Guardian Multisig (eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      deployerAddress:
-        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      deployerAddress:
-        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      deployerAddress:
-        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract DelayedWETH (eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      deployerAddress:
-        "eth:0x354F3f4ECdcA5E0A7acE08d71348cdC1Dab48960"
    }
```

```diff
    contract SuperchainProxyAdminOwner (eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      deployerAddress:
-        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) {
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      deployerAddress:
-        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      deployerAddress:
-        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      deployerAddress:
-        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      deployerAddress:
-        "eth:0xB2aa0C2C4fD6BFCBF699d4c787CD6Cc0dC461a9d"
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
      deployerAddress:
-        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xAD905147163589265C20f11D72a14626a6126133) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract AddressManager (eth:0xC24C700BC65a3b15De13e489e155c81F621B1856) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      deployerAddress:
-        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract ProxyAdmin (eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) {
    +++ description: None
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
-        "eth:0x9996571372066A1545D3435C6935e3F9593A7eF5"
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
-        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

Generated with discovered.json: 0x81468be7105232753df8970c0c5bab7a5c072265

# Diff at Tue, 05 May 2026 10:22:45 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1775598688
- current timestamp: 1775598688

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775598688 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract MIPS (eth:0x07BABE08EE4D07dBA236530183B24055535A7011) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      deployerAddress:
+        "eth:0x03C256F7Ae7518D0fe489F257ab4b928D37CBE16"
    }
```

```diff
    contract Optimism Guardian Multisig (eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract DelayedWETH (eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      deployerAddress:
+        "eth:0x354F3f4ECdcA5E0A7acE08d71348cdC1Dab48960"
    }
```

```diff
    contract SuperchainProxyAdminOwner (eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      deployerAddress:
+        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) {
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      deployerAddress:
+        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      deployerAddress:
+        "eth:0xB2aa0C2C4fD6BFCBF699d4c787CD6Cc0dC461a9d"
    }
```

```diff
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a) {
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xAD905147163589265C20f11D72a14626a6126133) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract AddressManager (eth:0xC24C700BC65a3b15De13e489e155c81F621B1856) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      deployerAddress:
+        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract ProxyAdmin (eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) {
    +++ description: None
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x9996571372066A1545D3435C6935e3F9593A7eF5"
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x28fAb3A5b69711cc64B09240d2694d9F0f07eBf6"
    }
```

Generated with discovered.json: 0xa6f33b7312f11896fb9c9ad6a28125adce4cf68d

# Diff at Tue, 07 Apr 2026 21:52:40 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@0abb07b4e46d76d6e92ec02beaddc56264e90c1e block: 1775029097
- current timestamp: 1775598688

## Description

Upgrade to op-contracts v5.x. SystemConfig v3.7.0, OptimismPortal2 v5.0.0, L1CrossDomainMessenger v2.10.0, L1StandardBridge v2.7.0, L1ERC721Bridge v2.8.0, DisputeGameFactory v1.2.0.
maximumGasLimit increased from 200M to 500M. New fields: guardian, initVersion, l2ChainId, paused, proxyAdmin, proxyAdminOwner, superchainConfig. Old DelayedWETH and AnchorStateRegistry deleted, new ones created. Now uses standard SuperchainConfig (0x95703e).

SystemConfig: [diff](https://disco.l2beat.com/diff/eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647/eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557)
L1CrossDomainMessenger: [diff](https://disco.l2beat.com/diff/eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B/eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6)
OptimismPortal2: [diff](https://disco.l2beat.com/diff/eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4/eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999)
L1StandardBridge: [diff](https://disco.l2beat.com/diff/eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A/eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb)
L1ERC721Bridge: [diff](https://disco.l2beat.com/diff/eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013/eth:0x7f1d12fB2911EB095278085f721e644C1f675696)
DisputeGameFactory: [diff](https://disco.l2beat.com/diff/eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0/eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D)

## Watched changes

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x921de6fc906d159fdcef862d2b9559063f5e7b9b7588fa5f33153360ddf296e7"
+        "0xc64176b1425d9639f5082ecef5e30b3b365111e2be71596ab1bd831edba65bd9"
      values.$implementation:
-        "eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
+        "eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"
      values.$pastUpgrades.4:
+        ["2026-04-07T06:15:11.000Z","0x4885cde82d847d9b82f36ecb185e1d43ae3557d595f4c930813e0660fdd66cb9",["eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"]]
      values.$upgradeCount:
-        4
+        5
      values.DISPUTE_GAME_FACTORY_SLOT:
-        "0x52322a25d9f59ea17656545543306b7aef62bc0cc53a0e65ccfa0c75b97aa906"
      values.getAddresses.disputeGameFactory:
-        "eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
      values.maximumGasLimit:
-        200000000
+        500000000
      values.version:
-        "2.5.0"
+        "3.7.0"
      values.guardian:
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.initVersion:
+        3
      values.l2ChainId:
+        5371
      values.paused:
+        false
      values.proxyAdmin:
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.proxyAdminOwner:
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      values.superchainConfig:
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647:
-        "SystemConfig"
      implementationNames.eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557:
+        "SystemConfig"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x03bcdc719cb7bd0a1377c01bb50b30a6122b308f673b7d7b15a3bb8628e6bd8c"
+        "0x12cf78bcfa479caaee8133c0f935dcdcc333cdc116805f6b81bd80f6ba52128c"
      values.$implementation:
-        "eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"
+        "eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"
      values.$pastUpgrades.3:
+        ["2026-04-07T06:15:11.000Z","0x4885cde82d847d9b82f36ecb185e1d43ae3557d595f4c930813e0660fdd66cb9",["eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"]]
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "2.6.0"
+        "2.10.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.proxyAdminOwner:
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      values.systemConfig:
+        "eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
      implementationNames.eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0xC206D300b07cB905Cb1831d8a9172d4c66394638","description":"can pull funds from the contract in case of emergency.","role":".owner"}
      receivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B","role":"admin","via":[{"address":"eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","from":"eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F","role":"admin","via":[{"address":"eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}
      receivedPermissions.5:
-        {"permission":"upgrade","from":"eth:0xC206D300b07cB905Cb1831d8a9172d4c66394638","role":"admin","via":[{"address":"eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}
      receivedPermissions.8:
-        {"permission":"upgrade","from":"eth:0xF75ed0F9cddec16608960f4a0127Cf35be9aCc7d","role":"admin","via":[{"address":"eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}
    }
```

```diff
-   Status: DELETED
    contract DelayedWETH (eth:0xC206D300b07cB905Cb1831d8a9172d4c66394638)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    contract L1ERC721Bridge (eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
+        "0xab560cdc633c64552a47cd693ebc9aaab91fe80bec99e9e89b9d13d89a994c22"
      values.$implementation:
-        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
+        "eth:0x7f1d12fB2911EB095278085f721e644C1f675696"
      values.$pastUpgrades.3:
+        ["2026-04-07T06:15:11.000Z","0x4885cde82d847d9b82f36ecb185e1d43ae3557d595f4c930813e0660fdd66cb9",["eth:0x7f1d12fB2911EB095278085f721e644C1f675696"]]
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "2.4.0"
+        "2.8.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.proxyAdminOwner:
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      values.systemConfig:
+        "eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
      implementationNames.eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
-        "L1ERC721Bridge"
      implementationNames.eth:0x7f1d12fB2911EB095278085f721e644C1f675696:
+        "L1ERC721Bridge"
    }
```

```diff
    contract ProxyAdmin (eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) {
    +++ description: None
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B","role":"admin"}
      directlyReceivedPermissions.4:
+        {"permission":"upgrade","from":"eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F","role":"admin"}
      directlyReceivedPermissions.4:
-        {"permission":"upgrade","from":"eth:0xC206D300b07cB905Cb1831d8a9172d4c66394638","role":"admin"}
      directlyReceivedPermissions.7:
-        {"permission":"upgrade","from":"eth:0xF75ed0F9cddec16608960f4a0127Cf35be9aCc7d","role":"admin"}
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x85ca17941ef36ac6b28a4f8f89803d0d41ef419c47586dcd3acdb47ee9617285"
+        "0x93342e3d1e616bd6c727a5f73b09c0811bdab764dc9ad7346278593fb66b3689"
      values.$implementation:
-        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
+        "eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"
      values.$pastUpgrades.2:
+        ["2026-04-07T06:15:11.000Z","0x4885cde82d847d9b82f36ecb185e1d43ae3557d595f4c930813e0660fdd66cb9",["eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"]]
      values.$upgradeCount:
-        2
+        3
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0xfA071DAC93879c0f86a3C4F63c63Da0cE299f558"
+        "eth:0xAD905147163589265C20f11D72a14626a6126133"
      values.version:
-        "1.0.1"
+        "1.2.0"
      values.initVersion:
+        1
      values.proxyAdmin:
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.proxyAdminOwner:
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      implementationNames.eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
-        "DisputeGameFactory"
      implementationNames.eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D:
+        "DisputeGameFactory"
    }
```

```diff
-   Status: DELETED
    contract MIPS (eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
-   Status: DELETED
    contract AnchorStateRegistry (eth:0xF75ed0F9cddec16608960f4a0127Cf35be9aCc7d)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0xfA071DAC93879c0f86a3C4F63c63Da0cE299f558)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0xc483ef9e0a5ec2a0450732e743b3784de0cd3876b8fadfce14c0805a0846d26b"
+        "0x8ca0818fc584e81a5cead0efc1c32f3273182323dcbd08a60779d55cb0aa90c9"
      values.$implementation:
-        "eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
+        "eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"
      values.$pastUpgrades.3:
+        ["2026-04-07T06:15:11.000Z","0x4885cde82d847d9b82f36ecb185e1d43ae3557d595f4c930813e0660fdd66cb9",["eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"]]
      values.$upgradeCount:
-        3
+        4
      values.respectedGameTypeUpdatedAt:
-        1740171575
+        1775542511
      values.version:
-        "3.14.0"
+        "5.0.0"
      values.anchorStateRegistry:
+        "eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F"
      values.ethLockbox:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.proxyAdminOwner:
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      implementationNames.eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4:
-        "OptimismPortal2"
      implementationNames.eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999:
+        "OptimismPortal2"
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x4e15d99844dc5a4304c2396a66c95ec41218ea311c8e524b118fad7beed0bb53"
+        "0x29b630d028d2dfddff75dc128b41ae51836c874dcd31a62c9d7313599e6261fb"
      values.$implementation:
-        "eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A"
+        "eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb"
      values.version:
-        "2.3.0"
+        "2.7.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.proxyAdminOwner:
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      values.systemConfig:
+        "eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
      implementationNames.eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A:
-        "L1StandardBridge"
      implementationNames.eth:0xe32B192fb1DcA88fCB1C56B3ACb429e32238aDCb:
+        "L1StandardBridge"
    }
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x07BABE08EE4D07dBA236530183B24055535A7011)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x3f1cE63c69d437FDd9F5d5Ad294f677a1b7Db08B)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0x63e956115F7618A95Bb968ecEF2E72e99cdBA80F)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xAD905147163589265C20f11D72a14626a6126133)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    | 418 ++++++++-
 .../DelayedWETH/DelayedWETH.sol                    | 406 ++++++---
 .../DisputeGameFactory/DisputeGameFactory.sol      | 254 +++++-
 .../L1CrossDomainMessenger.sol                     | 373 ++++++--
 .../L1ERC721Bridge/L1ERC721Bridge.sol              | 323 ++++++-
 .../L1StandardBridge/L1StandardBridge.sol          | 323 ++++++-
 .../settlus/{.flat@1775029097 => .flat}/MIPS.sol   | 645 ++++++++------
 .../OptimismPortal2/OptimismPortal2.sol            | 962 +++++++++++++--------
 .../PermissionedDisputeGame.sol                    | 110 ++-
 .../SystemConfig/SystemConfig.sol                  | 443 +++++++---
 10 files changed, 3254 insertions(+), 1003 deletions(-)
```

Generated with discovered.json: 0x6cbcddd25e8bef3189209318059bb66657aebf4d

# Diff at Wed, 01 Apr 2026 07:39:58 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@f7ea9128001c4f5cbcec9e8c1da7ffb72aff3ffe block: 1774433040
- current timestamp: 1775029097

## Description

Upgrade 14: Isthmus L1 Contracts + MT-Cannon (op-contracts/v3.0.0). https://gov.optimism.io/t/upgrade-proposal-14-isthmus-l1-contracts-mt-cannon/9796

SystemConfig v2.5.0 adds operator fee mechanism (disabled, both scalars set to 0).
L1CrossDomainMessenger v2.6.0 adds gas estimation constants (ENCODING_OVERHEAD, FLOOR_CALLDATA_OVERHEAD, TX_BASE_GAS).
OptimismPortal2 v3.14.0, L1StandardBridge v2.3.0, L1ERC721Bridge v2.4.0 with minor internal changes.
MIPS32 replaced with MIPS64 (MT-Cannon) enabling multi-threading support. PermissionedDisputeGame redeployed to point to new MIPS64 VM.

SystemConfig: [diff](https://disco.l2beat.com/diff/eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc/eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647)
L1CrossDomainMessenger: [diff](https://disco.l2beat.com/diff/eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231/eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B)
OptimismPortal2: [diff](https://disco.l2beat.com/diff/eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd/eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4)
L1StandardBridge: [diff](https://disco.l2beat.com/diff/eth:0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6/eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A)
L1ERC721Bridge: [diff](https://disco.l2beat.com/diff/eth:0x276d3730f219f7ec22274f7263180b8452B46d47/eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013)
MIPS (MIPS32→MIPS64): [diff](https://disco.l2beat.com/diff/eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a/eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
PermissionedDisputeGame: [diff](https://disco.l2beat.com/diff/eth:0xE80D2f0D8b994fE2CFD01B4e03f118Dc4F99ca8a/eth:0xfA071DAC93879c0f86a3C4F63c63Da0cE299f558)

## Watched changes

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x6e293d82eb36a83fb5d8b06268cd4fbf46027b87eea77fcc68f78e4b010a3774"
+        "0x921de6fc906d159fdcef862d2b9559063f5e7b9b7588fa5f33153360ddf296e7"
      values.$implementation:
-        "eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc"
+        "eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
      values.$pastUpgrades.3:
+        ["2026-03-30T17:48:35.000Z","0x5fdafef75018bf815bd1af062fd43e5e043d9a85562796e959c9f346c74aeb74",["eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"]]
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "2.4.0"
+        "2.5.0"
      values.operatorFeeConstant:
+        0
      values.operatorFeeScalar:
+        0
      implementationNames.eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc:
-        "SystemConfig"
      implementationNames.eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647:
+        "SystemConfig"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xfaa50769db48b1d2c04c06a8a0a4771b87b3c0ff20a508115bfdb2b576fdb454"
+        "0x03bcdc719cb7bd0a1377c01bb50b30a6122b308f673b7d7b15a3bb8628e6bd8c"
      values.$implementation:
-        "eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"
+        "eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"
      values.$pastUpgrades.2:
+        ["2026-03-30T17:48:35.000Z","0x5fdafef75018bf815bd1af062fd43e5e043d9a85562796e959c9f346c74aeb74",["eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "2.5.0"
+        "2.6.0"
      values.ENCODING_OVERHEAD:
+        260
      values.FLOOR_CALLDATA_OVERHEAD:
+        40
      values.TX_BASE_GAS:
+        21000
      implementationNames.eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B:
+        "L1CrossDomainMessenger"
    }
```

```diff
-   Status: DELETED
    contract MIPS (eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract L1ERC721Bridge (eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x9de28f19e0d1200bf0afda5ab90c9d2dffa44a775e71cfe9232ee1808338996c"
+        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
      values.$implementation:
-        "eth:0x276d3730f219f7ec22274f7263180b8452B46d47"
+        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
      values.$pastUpgrades.2:
+        ["2026-03-30T17:48:35.000Z","0x5fdafef75018bf815bd1af062fd43e5e043d9a85562796e959c9f346c74aeb74",["eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "2.3.1"
+        "2.4.0"
      implementationNames.eth:0x276d3730f219f7ec22274f7263180b8452B46d47:
-        "L1ERC721Bridge"
      implementationNames.eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
+        "L1ERC721Bridge"
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0xE80D2f0D8b994fE2CFD01B4e03f118Dc4F99ca8a"
+        "eth:0xfA071DAC93879c0f86a3C4F63c63Da0cE299f558"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0xE80D2f0D8b994fE2CFD01B4e03f118Dc4F99ca8a)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x67ee16b5b6c32cdcc862bea390e45017908e6945cfaa01d3ef75dc9de7c9d946"
+        "0xc483ef9e0a5ec2a0450732e743b3784de0cd3876b8fadfce14c0805a0846d26b"
      values.$implementation:
-        "eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"
+        "eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
      values.$pastUpgrades.2:
+        ["2026-03-30T17:48:35.000Z","0x5fdafef75018bf815bd1af062fd43e5e043d9a85562796e959c9f346c74aeb74",["eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "3.13.0"
+        "3.14.0"
      implementationNames.eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd:
-        "OptimismPortal2"
      implementationNames.eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4:
+        "OptimismPortal2"
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x4a2d83507f25be218f504b76815e4494138af88734cc54d34666c631aea88af5"
+        "0x4e15d99844dc5a4304c2396a66c95ec41218ea311c8e524b118fad7beed0bb53"
      values.$implementation:
-        "eth:0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6"
+        "eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A"
      values.version:
-        "2.2.2"
+        "2.3.0"
      implementationNames.eth:0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6:
-        "L1StandardBridge"
      implementationNames.eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A:
+        "L1StandardBridge"
    }
```

```diff
+   Status: CREATED
    contract MIPS (eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xfA071DAC93879c0f86a3C4F63c63Da0cE299f558)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

## Source code changes

```diff
.../L1CrossDomainMessenger.sol                     |  350 +++-
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |   21 +-
 .../L1StandardBridge/L1StandardBridge.sol          |   21 +-
 .../settlus/{.flat@1774433040 => .flat}/MIPS.sol   | 1869 ++++++++++++++------
 .../OptimismPortal2/OptimismPortal2.sol            |   83 +-
 .../SystemConfig/SystemConfig.sol                  |   29 +-
 6 files changed, 1793 insertions(+), 580 deletions(-)
```

Generated with discovered.json: 0x8e0cbedaba24cacaa0c7de1c655da87b2231c636

# Diff at Wed, 25 Mar 2026 10:05:17 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5f335de80b3c24849b3bcc1271bae84dc6e931f7 block: 1772654768
- current timestamp: 1774433040

## Description

Upgrade 13: OPCM and Incident Response Improvements. https://gov.optimism.io/t/upgrade-proposal-13-opcm-and-incident-response-improvements/9739

Also includes the shared OpFoundation signer rotation (3 signers rotated on OpFoundationUpgradeSafe).

## Watched changes

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xf2ca03f1fb80fdb3c1281ea41b46245c8e6811a03a9ad7129f60cfedaac0e231"
+        "0x6e293d82eb36a83fb5d8b06268cd4fbf46027b87eea77fcc68f78e4b010a3774"
      values.$implementation:
-        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc"
      values.$pastUpgrades.2:
+        ["2026-03-24T08:47:11.000Z","0x6fb404d33b12fb43ec63c0d91120b39a3dbebaa9835ae14477aee3f3a38bb9fc",["eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc"]]
      values.$upgradeCount:
-        2
+        3
      values.gasPayingToken:
-        {"addr_":"eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","decimals_":18}
      values.gasPayingTokenName:
-        "Ether"
      values.gasPayingTokenSymbol:
-        "ETH"
      values.isCustomGasToken:
-        false
      values.version:
-        "2.3.0"
+        "2.4.0"
      values.getAddresses:
+        {"l1CrossDomainMessenger":"eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb","l1ERC721Bridge":"eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82","l1StandardBridge":"eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0","disputeGameFactory":"eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76","optimismPortal":"eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e","optimismMintableERC20Factory":"eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"}
      implementationNames.eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
-        "SystemConfig"
      implementationNames.eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc:
+        "SystemConfig"
    }
```

```diff
    EOA  (eth:0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"propose","from":"eth:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294","role":".proposer"}]
    }
```

```diff
-   Status: DELETED
    contract GnosisSafe (eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
    contract OptimismMintableERC20Factory (eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
      values.$implementation:
-        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
+        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
      values.$pastUpgrades.1:
+        ["2026-03-24T08:47:11.000Z","0x6fb404d33b12fb43ec63c0d91120b39a3dbebaa9835ae14477aee3f3a38bb9fc",["eth:0x5493f4677A186f64805fe7317D6993ba4863988F"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "1.9.0"
+        "1.10.1"
      implementationNames.eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x5493f4677A186f64805fe7317D6993ba4863988F:
+        "OptimismMintableERC20Factory"
    }
```

```diff
-   Status: DELETED
    contract MIPS (eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      values.$members.0:
-        "eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
+        "eth:0x6419F81580343DF023E68715C6e269aFb00a2cc7"
      values.$members.2:
-        "eth:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "eth:0xC2Db495f5a1F91172A361AAFA6FdE47c41de6dF5"
      values.$members.6:
-        "eth:0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
+        "eth:0xc222ab08333109243B1f4E2a80e3D0A190714AB5"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
+        "0xfaa50769db48b1d2c04c06a8a0a4771b87b3c0ff20a508115bfdb2b576fdb454"
      values.$implementation:
-        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"
      values.$pastUpgrades.1:
+        ["2026-03-24T08:47:11.000Z","0x6fb404d33b12fb43ec63c0d91120b39a3dbebaa9835ae14477aee3f3a38bb9fc",["eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "2.3.0"
+        "2.5.0"
      implementationNames.eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231:
+        "L1CrossDomainMessenger"
    }
```

```diff
-   Status: DELETED
    contract PreimageOracle (eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294","role":".challenger"}
      receivedPermissions.6:
-        {"permission":"upgrade","from":"eth:0xb5150595F1E2240b76F414dc96509f5125ba5DD0","role":"admin","via":[{"address":"eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","from":"eth:0xF75ed0F9cddec16608960f4a0127Cf35be9aCc7d","role":"admin","via":[{"address":"eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}
    }
```

```diff
-   Status: DELETED
    contract AnchorStateRegistry (eth:0xb5150595F1E2240b76F414dc96509f5125ba5DD0)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
    contract DelayedWETH (eth:0xC206D300b07cB905Cb1831d8a9172d4c66394638) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0xfff6f4cca21febd4323222e2ca87ec8b78edfdeeca942468fbf331e537815484"
+        "0x1c7d0fda5ed6d8fc7f5b5f7df5e307f0fcfd173fa5833ea9fce8875d5d44d86a"
      values.$implementation:
-        "eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
+        "eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e"
      values.$pastUpgrades.1:
+        ["2026-03-24T08:47:11.000Z","0x6fb404d33b12fb43ec63c0d91120b39a3dbebaa9835ae14477aee3f3a38bb9fc",["eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e"]]
      values.$upgradeCount:
-        1
+        2
      values.delay:
-        604800
+        302400
      values.version:
-        "1.1.0"
+        "1.3.0"
      implementationNames.eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087:
-        "DelayedWETH"
      implementationNames.eth:0x5e40B9231B86984b5150507046e354dbFbeD3d9e:
+        "DelayedWETH"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
+        "0x9de28f19e0d1200bf0afda5ab90c9d2dffa44a775e71cfe9232ee1808338996c"
      values.$implementation:
-        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
+        "eth:0x276d3730f219f7ec22274f7263180b8452B46d47"
      values.$pastUpgrades.1:
+        ["2026-03-24T08:47:11.000Z","0x6fb404d33b12fb43ec63c0d91120b39a3dbebaa9835ae14477aee3f3a38bb9fc",["eth:0x276d3730f219f7ec22274f7263180b8452B46d47"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "2.1.0"
+        "2.3.1"
      implementationNames.eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d:
-        "L1ERC721Bridge"
      implementationNames.eth:0x276d3730f219f7ec22274f7263180b8452B46d47:
+        "L1ERC721Bridge"
    }
```

```diff
    contract ProxyAdmin (eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) {
    +++ description: None
      directlyReceivedPermissions.4:
-        {"permission":"upgrade","from":"eth:0xb5150595F1E2240b76F414dc96509f5125ba5DD0","role":"admin"}
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0xF75ed0F9cddec16608960f4a0127Cf35be9aCc7d","role":"admin"}
    }
```

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x7f307d6191215a72b6c24c01b3c2fc87c84f7fb346790132e58736caa2d1dd14"
+        "0x85ca17941ef36ac6b28a4f8f89803d0d41ef419c47586dcd3acdb47ee9617285"
      values.$implementation:
-        "eth:0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
+        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
      values.$pastUpgrades.1:
+        ["2026-03-24T08:47:11.000Z","0x6fb404d33b12fb43ec63c0d91120b39a3dbebaa9835ae14477aee3f3a38bb9fc",["eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"]]
      values.$upgradeCount:
-        1
+        2
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
+        "eth:0xE80D2f0D8b994fE2CFD01B4e03f118Dc4F99ca8a"
      values.version:
-        "1.0.0"
+        "1.0.1"
      implementationNames.eth:0xc641A33cab81C559F2bd4b21EA34C290E2440C2B:
-        "DisputeGameFactory"
      implementationNames.eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
+        "DisputeGameFactory"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract OptimismPortal2 (eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x41be46bdb67af1b7af90e1bd70a1fcd31a3352282beb83b846a5189675c37ac1"
+        "0x67ee16b5b6c32cdcc862bea390e45017908e6945cfaa01d3ef75dc9de7c9d946"
      values.$implementation:
-        "eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"
+        "eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"
      values.$pastUpgrades.1:
+        ["2026-03-24T08:47:11.000Z","0x6fb404d33b12fb43ec63c0d91120b39a3dbebaa9835ae14477aee3f3a38bb9fc",["eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "3.10.0"
+        "3.13.0"
      implementationNames.eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B:
-        "OptimismPortal2"
      implementationNames.eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd:
+        "OptimismPortal2"
    }
```

```diff
    contract L1StandardBridge (eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
+        "0x4a2d83507f25be218f504b76815e4494138af88734cc54d34666c631aea88af5"
      values.$implementation:
-        "eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
+        "eth:0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6"
      values.version:
-        "2.1.0"
+        "2.2.2"
      implementationNames.eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF:
-        "L1StandardBridge"
      implementationNames.eth:0x78972E88Ab8BBB517a36cAea23b931BAB58AD3c6:
+        "L1StandardBridge"
    }
```

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0xaA59A0777648BC75cd10364083e878c1cCd6112a)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xE80D2f0D8b994fE2CFD01B4e03f118Dc4F99ca8a)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0xF75ed0F9cddec16608960f4a0127Cf35be9aCc7d)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  270 +++-
 .../DelayedWETH/DelayedWETH.sol                    |  231 ++--
 .../DisputeGameFactory/DisputeGameFactory.sol      |  240 ++--
 .../GnosisSafe/GnosisSafe.sol => /dev/null         |  953 -------------
 .../GnosisSafe/GnosisSafeProxy.p.sol => /dev/null  |   35 -
 .../L1CrossDomainMessenger.sol                     |  400 ++++--
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  413 +++---
 .../L1StandardBridge/L1StandardBridge.sol          |  503 ++++---
 .../settlus/{.flat@1772654768 => .flat}/MIPS.sol   |   75 +-
 .../OptimismMintableERC20Factory.sol               |   30 +-
 .../OptimismPortal2/OptimismPortal2.sol            |  439 ++++--
 .../PermissionedDisputeGame.sol                    |  267 ++--
 .../{.flat@1772654768 => .flat}/PreimageOracle.sol |  216 ++-
 .../SystemConfig/SystemConfig.sol                  | 1414 +-------------------
 14 files changed, 1895 insertions(+), 3591 deletions(-)
```

Generated with discovered.json: 0x05871edf88f3a318dbbc065e47daed1734bf4de3

# Diff at Wed, 04 Mar 2026 20:07:26 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1f42a041d14cb36a5f8712dbec0c3046cea37573 block: 1772198390
- current timestamp: 1772654768

## Description

One member of the Alchemy Multisig 1 (5/8 threshold) was rotated: 0xA351...700a replaced by 0x04a2...7Bd.

## Watched changes

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      values.$members.4:
-        "eth:0xA351A874b48dCEdf1883dD4F4049bE3d9923700a"
+        "eth:0x04a25F65200E56EAd142652b7E5eF372E169F2Bd"
    }
```

Generated with discovered.json: 0x837770b6147aa5d15445ad5397d6db3ce12d7fa2

# Diff at Fri, 27 Feb 2026 13:25:53 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@17ff9ba367ef55b34e16f082bde7902f4760911e block: 1770993147
- current timestamp: 1772198390

## Description

Optimism Security Council: 2 members replaced.

## Watched changes

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      values.$members.0:
-        "eth:0x07dC0893cAfbF810e3E72505041f2865726Fd073"
+        "eth:0xE61F12136bA47De67D15a1D59fE2f383ec5176aE"
      values.$members.2:
-        "eth:0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
+        "eth:0x5c1f9E9384Ca9fE0499277F6a015a2ac0A317a81"
    }
```

Generated with discovered.json: 0x32689309aa202f04886883f0edc9077d29d6b2b8

# Diff at Fri, 13 Feb 2026 14:33:33 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@e1a04313e06de62db68bde894bcda2e7a6630a45 block: 1769272378
- current timestamp: 1770993147

## Description

Settlus switched DA from Ethereum blobs to Celestia. The sequencer is no longer sending blob transactions.

## Watched changes

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSequencerSendingBlobTx:
-        true
+        false
      values.opStackDA.isUsingCelestia:
-        false
+        true
    }
```

Generated with discovered.json: 0x7f21537e0f38ad017234549f2f2ea58434b8c8d2

# Diff at Fri, 13 Feb 2026 11:33:20 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@55ab80636f1e0c000e757a7a146f11035a19e9c0 block: 1769272378
- current timestamp: 1769272378

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769272378 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.challengerFromDGF:
+        "UNRESOLVED"
      values.permissionedGameArgs:
+        "EXPECT_REVERT"
      values.proposerFromDGF:
+        "UNRESOLVED"
      values.wethFromDGF:
+        "UNRESOLVED"
      usedTypes:
+        [{"typeCaster":"SliceAddress","arg":{"offset":124}},{"typeCaster":"SliceAddress","arg":{"offset":144}},{"typeCaster":"SliceAddress","arg":{"offset":72}}]
    }
```

Generated with discovered.json: 0x679ecb7f6ed507e3c438ac9bb555e625f8401fc8

# Diff at Mon, 26 Jan 2026 09:08:12 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@ac37c78dd7a10d019f852f76f0bb7435768a0edc block: 1766048283
- current timestamp: 1769272378

## Description

SaferSafes module (LivenessModule + TimelockGuard) added to OpFoundationUpgradeSafe. Timelock delays currently 0.

## Watched changes

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      values.GnosisSafe_modules.0:
+        "eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a"
    }
```

```diff
+   Status: CREATED
    contract SaferSafes (eth:0xA8447329e52F64AED2bFc9E7a2506F7D369f483a)
    +++ description: A Gnosis Safe module combining LivenessModule and TimelockGuard. Provides liveness checks where a fallback owner can challenge and take over if Safe owners are unresponsive, plus optional timelock delays for transaction scheduling.
```

## Source code changes

```diff
.../src/projects/settlus/.flat/SaferSafes.sol      | 3535 ++++++++++++++++++++
 1 file changed, 3535 insertions(+)
```

Generated with discovered.json: 0x156257507a839b1a6d71a28fb68544cb8723e686

# Diff at Thu, 18 Dec 2025 08:59:29 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6cd29a835d734750c830e20a8c0a6b2f1cef086b block: 1765551022
- current timestamp: 1766048283

## Description

upgrade to safe 1.4.1

## Watched changes

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
      values.$implementation:
-        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.VERSION:
-        "1.3.0"
+        "1.4.1"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

## Source code changes

```diff
.../OpFoundationUpgradeSafe/Safe.sol}              | 685 ++++++++++++---------
 1 file changed, 410 insertions(+), 275 deletions(-)
```

Generated with discovered.json: 0x3d189f2b0ce66dc644535b19d850b01d9ce7469d

# Diff at Fri, 12 Dec 2025 16:20:04 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d2235ef7f5c90cb4a3a617fea7d52a655dc22fa1 block: 1764324033
- current timestamp: 1765551022

## Description

Added game 42 to template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1764324033 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game2000:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game42:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initBondGame42:
+        0
      fieldMeta.game2000:
+        {"severity":"HIGH"}
      fieldMeta.game42:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xcd0763c2b36d38c2df467214deddb258d6bd0885

# Diff at Fri, 28 Nov 2025 10:01:51 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@10f814ec1e4e08d34183a00c458ece2b8605dede block: 1761223075
- current timestamp: 1764324033

## Description

Jovian SuperchainConfig upgrade.

## Watched changes

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      sourceHashes.1:
-        "0x5a0e73c7d129cc83e1c387b55df0141890c02d2cb4111b8a1b6376d737d88f6b"
+        "0x53a6b3db7f270298025bbfef7f6c77b420a9808341212fa9cf54a5e157a18567"
      values.$implementation:
-        "eth:0xCe28685EB204186b557133766eCA00334EB441E4"
+        "eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"
      values.$pastUpgrades.5:
+        ["2025-11-25T17:46:35.000Z","0xf556934cb4de1ab40a4cfba17856cd601cbc8b875b96a9ccd8ee32bcd363abf5",["eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"]]
      values.$upgradeCount:
-        5
+        6
      values.version:
-        "2.3.0"
+        "2.4.0"
      implementationNames.eth:0xCe28685EB204186b557133766eCA00334EB441E4:
-        "SuperchainConfig"
      implementationNames.eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957:
+        "SuperchainConfig"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol          | 26 ++--------------------
 1 file changed, 2 insertions(+), 24 deletions(-)
```

Generated with discovered.json: 0xca4e4e42f3947b1589b948375f9af46d72fe345c

# Diff at Tue, 04 Nov 2025 11:34:06 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1761223075
- current timestamp: 1761223075

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1761223075 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
+        "0xf2ca03f1fb80fdb3c1281ea41b46245c8e6811a03a9ad7129f60cfedaac0e231"
    }
```

```diff
    contract MIPS (eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0xa2e4c062c9c44866846c9caf76340a103baaf77ec936f0e8fd29e5de6bdeb779"
+        "0xbb3cae27c16856a4265d2e2e2614765c1254c07cf3bb84574cd46e033524f1c8"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x36b6d01ce1c06ddc49ae1e3fcb2954cf2bfba1c55fd1174fce55ebd20e3dbe13"
+        "0x8738d176c361d44d45a0045debf90812ce2af53a3ca1a6483afd9d85d5f95883"
    }
```

Generated with discovered.json: 0x43b4f5750815a4176069483c6846b101ae15d13d

# Diff at Thu, 23 Oct 2025 12:39:51 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@57d3f180a9197fcc582bfc2d2856eea99da824cc block: 1759389559
- current timestamp: 1761223075

## Description

msig change.

## Watched changes

```diff
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      values.$members.5:
-        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x69acfE2096Dfb8d5A041eF37693553c48d9BFd02"
    }
```

Generated with discovered.json: 0xf19721cb662eadad3195972b90fe7be85c7dff4d

# Diff at Thu, 02 Oct 2025 07:20:27 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@b1cfb9bd1821e27488215e4364f565cfd7d54c2e block: 1758286666
- current timestamp: 1759389559

## Description

Period format change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758286666 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      description:
-        "used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"
+        "used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"
      values.livenessInterval:
-        "98d"
+        "3mo 8d"
    }
```

```diff
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      receivedPermissions.0.description:
-        "can remove members of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d."
+        "can remove members of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 3mo 8d."
    }
```

```diff
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      values.pauseExpiryFmt:
-        "91d 6h"
+        "3mo 1d"
    }
```

Generated with discovered.json: 0x86dfb4df731f28f59c29a279b7810053110d3d5e

# Diff at Fri, 19 Sep 2025 12:58:50 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@a930e518d214c15603feeda62e2a483dbd2454e0 block: 1755507657
- current timestamp: 1758286666

## Description

Multisig key rotation.

## Watched changes

```diff
    contract Alchemy Multisig 1 (eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      values.$members.0:
-        "eth:0xCA730AFfb87935E70E5889418C731eb196237476"
+        "eth:0xa3353Ae4458F663f1F888705b044269bd30cd110"
    }
```

Generated with discovered.json: 0x4f6a0dabc0739db9b017b4fd58216c8d93667c67

# Diff at Mon, 15 Sep 2025 09:50:32 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@37882e40cb6029f3a2ae2bb177048e3e846b833d block: 1755507657
- current timestamp: 1755507657

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755507657 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.2:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.gameImpls.3:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x8f5f83ace6cdce5c0b072edbf00a45a17a98532b

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x1c56986c1fcec7712b19ec27e2b5a771d3544258

# Diff at Mon, 18 Aug 2025 09:03:13 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@0dd593b7eab607ddac1ba1df05212f23f79157e3 block: 1753682231
- current timestamp: 1755507657

## Description

Security council members rotation.

## Watched changes

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      values.$members.4:
-        "eth:0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
+        "eth:0x3A53B4B081Eb7Cb00C46497b16Ea22e65E4Faa94"
      values.$members.10:
-        "eth:0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
+        "eth:0x0a8742365a7EB0A3698293ac54357B5Ac04cefE6"
    }
```

Generated with discovered.json: 0x9cbf07cdc9045418a5125aadc74d4bf8b52892db

# Diff at Mon, 28 Jul 2025 05:57:28 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e540d8d4e2ea097e63a067c52194d1bf06f9b4a block: 22988756
- current block number: 23015701

## Description

Op stack gov upgrade: SuperchainConfig with pause expiry and DeputyPausModule. See optimism diffHistory for details.

## Watched changes

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      values.GnosisSafe_modules.0:
-        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754"
    }
```

```diff
-   Status: DELETED
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C)
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.via.3.address:
-        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754"
      receivedPermissions.0.via.2:
-        {"address":"eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"}
      receivedPermissions.0.via.1:
-        {"address":"eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","condition":"if not revoked by the Security Council"}
      directlyReceivedPermissions.0.from:
-        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754"
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
      template:
-        "opstack/SuperchainConfig"
+        "opstack/SuperchainConfig_expiry"
      sourceHashes.1:
-        "0x03dba37173051b02bc81487e181c791bcf1aef664c249e5d035f11f488bdd686"
+        "0x5a0e73c7d129cc83e1c387b55df0141890c02d2cb4111b8a1b6376d737d88f6b"
      description:
-        "Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched."
      values.$implementation:
-        "eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
+        "eth:0xCe28685EB204186b557133766eCA00334EB441E4"
      values.$pastUpgrades.4:
+        ["2025-07-24T17:47:23.000Z","0x46acdce174c8d83ebe2f208d8c76c867e75617483d64c3e407f69ae2f9868716",["eth:0xCe28685EB204186b557133766eCA00334EB441E4"]]
      values.$upgradeCount:
-        4
+        5
      values.GUARDIAN_SLOT:
-        "0xd30e835d3f35624761057ff5b27d558f97bd5be034621e62240e5c0b784abe68"
      values.PAUSED_SLOT:
-        "0x54176ff9944c4784e5857ec4e5ef560a462c483bf534eda43f91bb01a470b1b6"
      values.version:
-        "1.2.0"
+        "2.3.0"
      values.initVersion:
+        2
      values.pauseExpiry:
+        7884000
      values.pauseExpiryFmt:
+        "91d 6h"
      values.proxyAdmin:
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      values.proxyAdminOwner:
+        "eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      implementationNames.eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7:
-        "SuperchainConfig"
      implementationNames.eth:0xCe28685EB204186b557133766eCA00334EB441E4:
+        "SuperchainConfig"
      fieldMeta:
+        {"paused":{"severity":"HIGH"}}
    }
```

```diff
-   Status: DELETED
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A)
    +++ description: None
```

```diff
-   Status: DELETED
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B)
    +++ description: allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract DeputyPauseModule (0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754)
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
```

## Source code changes

```diff
.../DeputyGuardianModule.sol => /dev/null          | 156 ----
 .../DeputyPauseModule.sol                          |  87 +-
 .../GnosisSafe.sol => /dev/null                    | 959 ---------------------
 .../Proxy.p.sol => /dev/null                       |  39 -
 .../SuperchainConfig/SuperchainConfig.sol          | 487 ++++++++---
 5 files changed, 395 insertions(+), 1333 deletions(-)
```

Generated with discovered.json: 0x9e1126fb119400fe79dd584343ddbfe618beca15

# Diff at Fri, 25 Jul 2025 13:52:40 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@85b717d6efe0c0a7691beb49532a0ce49bb7634a block: 22988756
- current block number: 22988756

## Description

templatize op upgrade 16 contracts

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22988756 (main branch discovery), not current.

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      template:
+        "gnosisSafeModules/LivenessGuard"
      description:
+        "Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners."
    }
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.via.3.condition:
-        "though restricted to the global pause function"
+        "though restricted to the SuperchainConfig's `pause()` function"
      directlyReceivedPermissions.0.condition:
-        "though restricted to the global pause function"
+        "though restricted to the SuperchainConfig's `pause()` function"
    }
```

Generated with discovered.json: 0xfb6baaba1411148f5137de58ec0833ac4ed61bb3

# Diff at Thu, 24 Jul 2025 16:48:27 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a3f740c0fd51a5745c45d8f349ab01f4f33f7770 block: 22988756
- current block number: 22988756

## Description

set dispute game impl changes to high severity.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22988756 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta:
+        {"gameImpls":{"severity":"HIGH"},"game1337":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal2 (0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.respectedGameType:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xbecc6c38891abb3f0f32814371f6ba8de8ec235d

# Diff at Thu, 24 Jul 2025 11:36:53 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@daf9b4c0c3e0cc879ae7e4d12a2a3cc6a78da2a5 block: 22731117
- current block number: 22988756

## Description

1559 gas config added.

## Watched changes

```diff
    contract SystemConfig (0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
-        0
+        250
      values.eip1559Elasticity:
-        0
+        2
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22731117 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.game1337:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OptimismPortal2 (0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.1337:
+        "KailuaGame"
    }
```

Generated with discovered.json: 0x0ff5fd2e9177ddcad4af8d4a46117ab9dc99d315

# Diff at Mon, 14 Jul 2025 12:46:06 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22731117
- current block number: 22731117

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22731117 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    EOA  (0x001271c57AeC639952B5201D052767c316755512) {
    +++ description: None
      address:
-        "0x001271c57AeC639952B5201D052767c316755512"
+        "eth:0x001271c57AeC639952B5201D052767c316755512"
    }
```

```diff
    EOA  (0x003E40D3125591bD722aB1bB880c78e4D74d0977) {
    +++ description: None
      address:
-        "0x003E40D3125591bD722aB1bB880c78e4D74d0977"
+        "eth:0x003E40D3125591bD722aB1bB880c78e4D74d0977"
    }
```

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      address:
-        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      description:
-        "used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"
+        "used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"
      values.fallbackOwner:
-        "0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
+        "eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
      values.livenessGuard:
-        "0x24424336F04440b1c28685a38303aC33C9D14a25"
+        "eth:0x24424336F04440b1c28685a38303aC33C9D14a25"
      values.safe:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      implementationNames.0x0454092516c9A4d636d3CAfA1e82161376C8a748:
-        "LivenessModule"
      implementationNames.eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748:
+        "LivenessModule"
    }
```

```diff
    EOA  (0x07dC0893cAfbF810e3E72505041f2865726Fd073) {
    +++ description: None
      address:
-        "0x07dC0893cAfbF810e3E72505041f2865726Fd073"
+        "eth:0x07dC0893cAfbF810e3E72505041f2865726Fd073"
    }
```

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      address:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      values.GnosisSafe_modules.0:
-        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      implementationNames.0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x0aA384EB2fedD2741277A0f72909A0d7275575D7) {
    +++ description: None
      address:
-        "0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
+        "eth:0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
    }
```

```diff
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C) {
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
      address:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      description:
-        "Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module."
+        "Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module."
      values.deputy:
-        "0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
+        "eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
      values.deputyGuardianModule:
-        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      values.eip712Domain.verifyingContract:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      values.foundationSafe:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0x126a736B18E0a64fBA19D421647A530E327E112C:
-        "DeputyPauseModule"
      implementationNames.eth:0x126a736B18E0a64fBA19D421647A530E327E112C:
+        "DeputyPauseModule"
    }
```

```diff
    contract SystemConfig (0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
+        "eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
      values.$admin:
-        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.$implementation:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.$pastUpgrades.0.2.0:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.$pastUpgrades.1.2.0:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.batcherHash:
-        "0xD0b4c3aC8A50B6F1B3949ADaf55Cc9805620EB57"
+        "eth:0xD0b4c3aC8A50B6F1B3949ADaf55Cc9805620EB57"
      values.batchInbox:
-        "0x003E40D3125591bD722aB1bB880c78e4D74d0977"
+        "eth:0x003E40D3125591bD722aB1bB880c78e4D74d0977"
      values.disputeGameFactory:
-        "0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
+        "eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
      values.gasPayingToken.addr_:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.l1CrossDomainMessenger:
-        "0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
+        "eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
      values.l1ERC721Bridge:
-        "0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
+        "eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
      values.l1StandardBridge:
-        "0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
+        "eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
      values.optimismMintableERC20Factory:
-        "0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
+        "eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
      values.optimismPortal:
-        "0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
+        "eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
      values.owner:
-        "0x57669299e2a7D5BE46Ba817d8039C1350af830e8"
+        "eth:0x57669299e2a7D5BE46Ba817d8039C1350af830e8"
      values.sequencerInbox:
-        "0x003E40D3125591bD722aB1bB880c78e4D74d0977"
+        "eth:0x003E40D3125591bD722aB1bB880c78e4D74d0977"
      values.unsafeBlockSigner:
-        "0xE7c264af5bdF997A78105A6e0FF32C126Eda66D9"
+        "eth:0xE7c264af5bdF997A78105A6e0FF32C126Eda66D9"
      implementationNames.0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E:
-        "Proxy"
      implementationNames.0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
-        "SystemConfig"
      implementationNames.eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E:
+        "Proxy"
      implementationNames.eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
+        "SystemConfig"
    }
```

```diff
    EOA  (0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e) {
    +++ description: None
      address:
-        "0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
+        "eth:0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
    }
```

```diff
    EOA  (0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310) {
    +++ description: None
      address:
-        "0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310"
+        "eth:0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310"
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      address:
-        "0x24424336F04440b1c28685a38303aC33C9D14a25"
+        "eth:0x24424336F04440b1c28685a38303aC33C9D14a25"
      receivedPermissions.0.description:
-        "can remove members of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d."
+        "can remove members of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d."
      values.safe:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      implementationNames.0x24424336F04440b1c28685a38303aC33C9D14a25:
-        "LivenessGuard"
      implementationNames.eth:0x24424336F04440b1c28685a38303aC33C9D14a25:
+        "LivenessGuard"
    }
```

```diff
    EOA  (0x3041BA32f451F5850c147805F5521AC206421623) {
    +++ description: None
      address:
-        "0x3041BA32f451F5850c147805F5521AC206421623"
+        "eth:0x3041BA32f451F5850c147805F5521AC206421623"
    }
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      address:
-        "0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
+        "eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
    }
```

```diff
    EOA  (0x35A2079110aa30d1De381cf75aCd1836b6dEE1d7) {
    +++ description: None
      address:
-        "0x35A2079110aa30d1De381cf75aCd1836b6dEE1d7"
+        "eth:0x35A2079110aa30d1De381cf75aCd1836b6dEE1d7"
    }
```

```diff
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64) {
    +++ description: None
      address:
-        "0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
+        "eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
+        "eth:0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
      values.$members.1:
-        "0x4665374939642965EfD8357D4568D2A77f677429"
+        "eth:0x4665374939642965EfD8357D4568D2A77f677429"
      implementationNames.0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x44e9388e88Bb8edE446d62590d8A4C6d34813e98) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
+        "eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
      values.$admin:
-        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.$implementation:
-        "0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
+        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
      values.$pastUpgrades.0.2.0:
-        "0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
+        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
      values.bridge:
-        "0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
+        "eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
      values.BRIDGE:
-        "0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
+        "eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
      implementationNames.0x44e9388e88Bb8edE446d62590d8A4C6d34813e98:
-        "Proxy"
      implementationNames.0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98:
+        "Proxy"
      implementationNames.eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    EOA  (0x4665374939642965EfD8357D4568D2A77f677429) {
    +++ description: None
      address:
-        "0x4665374939642965EfD8357D4568D2A77f677429"
+        "eth:0x4665374939642965EfD8357D4568D2A77f677429"
    }
```

```diff
    EOA  (0x4A7322258c9E690e4CB8Cea6e5251443E956e61E) {
    +++ description: None
      address:
-        "0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
+        "eth:0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
    }
```

```diff
    EOA  (0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15) {
    +++ description: None
      address:
-        "0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
+        "eth:0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
    }
```

```diff
    EOA  (0x51aCb8e1205De850D1b512584FeE9C29C3813dDa) {
    +++ description: None
      address:
-        "0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
+        "eth:0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      address:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      values.addressManager:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      values.owner:
-        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
+        "eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      implementationNames.0x543bA4AADBAb8f9025686Bd03993043599c6fB04:
-        "ProxyAdmin"
      implementationNames.eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x57669299e2a7D5BE46Ba817d8039C1350af830e8) {
    +++ description: None
      address:
-        "0x57669299e2a7D5BE46Ba817d8039C1350af830e8"
+        "eth:0x57669299e2a7D5BE46Ba817d8039C1350af830e8"
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      address:
-        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
+        "eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
+        "eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
      values.$members.1:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      implementationNames.0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract MIPS (0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      address:
-        "0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C"
+        "eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C"
      values.oracle:
-        "0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277"
+        "eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277"
      implementationNames.0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C:
-        "MIPS"
      implementationNames.eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C:
+        "MIPS"
    }
```

```diff
    EOA  (0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865) {
    +++ description: None
      address:
-        "0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
+        "eth:0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
    }
```

```diff
    EOA  (0x652BC529E171847E2fFddCeA13567643C84ccB5f) {
    +++ description: None
      address:
-        "0x652BC529E171847E2fFddCeA13567643C84ccB5f"
+        "eth:0x652BC529E171847E2fFddCeA13567643C84ccB5f"
    }
```

```diff
    EOA  (0x7cB07FE039a92B3D784f284D919503A381BEC54f) {
    +++ description: None
      address:
-        "0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
    }
```

```diff
    EOA  (0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39) {
    +++ description: None
      address:
-        "0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
+        "eth:0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      address:
-        "0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
+        "eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
      receivedPermissions.0.via.2.condition:
-        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
      directlyReceivedPermissions.0.condition:
-        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
      directlyReceivedPermissions.0.description:
-        "takes ownership of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "takes ownership of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
+        "eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
      values.$members.1:
-        "0x3041BA32f451F5850c147805F5521AC206421623"
+        "eth:0x3041BA32f451F5850c147805F5521AC206421623"
      values.$members.2:
-        "0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "eth:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
      values.$members.3:
-        "0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
+        "eth:0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
      values.$members.4:
-        "0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
+        "eth:0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
      values.$members.5:
-        "0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
      values.$members.6:
-        "0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
+        "eth:0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
      implementationNames.0x847B5c174615B1B7fDF770882256e2D3E95b9D92:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x92827223f6b397CE9F208eE352bacA710765cACb) {
    +++ description: None
      address:
-        "0x92827223f6b397CE9F208eE352bacA710765cACb"
+        "eth:0x92827223f6b397CE9F208eE352bacA710765cACb"
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.$admin:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      values.$implementation:
-        "0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
+        "eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
      values.$pastUpgrades.0.2.0:
-        "0x53c165169401764778F780a69701385eb0FF19B7"
+        "eth:0x53c165169401764778F780a69701385eb0FF19B7"
      values.$pastUpgrades.1.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.2.2.0:
-        "0x53c165169401764778F780a69701385eb0FF19B7"
+        "eth:0x53c165169401764778F780a69701385eb0FF19B7"
      values.$pastUpgrades.3.2.0:
-        "0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
+        "eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
      values.guardian:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      implementationNames.0x95703e0982140D16f8ebA6d158FccEde42f04a4C:
-        "Proxy"
      implementationNames.0x4da82a327773965b8d4D85Fa3dB8249b387458E7:
-        "SuperchainConfig"
      implementationNames.eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C:
+        "Proxy"
      implementationNames.eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7:
+        "SuperchainConfig"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      address:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      values.$implementation:
-        "0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F"
+        "eth:0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F"
      values.$members.0:
-        "0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
+        "eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
      values.$members.1:
-        "0x3041BA32f451F5850c147805F5521AC206421623"
+        "eth:0x3041BA32f451F5850c147805F5521AC206421623"
      values.$members.2:
-        "0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "eth:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
      values.$members.3:
-        "0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
+        "eth:0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
      values.$members.4:
-        "0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
+        "eth:0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
      values.$members.5:
-        "0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
      values.$members.6:
-        "0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
+        "eth:0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
      values.getModules.0:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      values.GnosisSafe_modules.0:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      implementationNames.0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A:
-        "Proxy"
      implementationNames.0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F:
-        "GnosisSafe"
      implementationNames.eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A:
+        "Proxy"
      implementationNames.eth:0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa) {
    +++ description: None
      address:
-        "0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
+        "eth:0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
    }
```

```diff
    contract L1CrossDomainMessenger (0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
+        "eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
      values.$admin:
-        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.$implementation:
-        "0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
      values.$pastUpgrades.0.2.0:
-        "0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
+        "eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
      values.PORTAL:
-        "0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
+        "eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
      values.ResolvedDelegateProxy_addressManager:
-        "0xC24C700BC65a3b15De13e489e155c81F621B1856"
+        "eth:0xC24C700BC65a3b15De13e489e155c81F621B1856"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb:
-        "ResolvedDelegateProxy"
      implementationNames.0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract PreimageOracle (0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      address:
-        "0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277"
+        "eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277"
      implementationNames.0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277:
-        "PreimageOracle"
      implementationNames.eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277:
+        "PreimageOracle"
    }
```

```diff
    EOA  (0x9Eb11A55132c851b9991F148b3Af791ca498fD7A) {
    +++ description: None
      address:
-        "0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
+        "eth:0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
    }
```

```diff
    EOA  (0xA351A874b48dCEdf1883dD4F4049bE3d9923700a) {
    +++ description: None
      address:
-        "0xA351A874b48dCEdf1883dD4F4049bE3d9923700a"
+        "eth:0xA351A874b48dCEdf1883dD4F4049bE3d9923700a"
    }
```

```diff
    contract Alchemy Multisig 1 (0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      address:
-        "0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xCA730AFfb87935E70E5889418C731eb196237476"
+        "eth:0xCA730AFfb87935E70E5889418C731eb196237476"
      values.$members.1:
-        "0xFB00073F931A817b244bF211aA2E5DCBfff8B1ca"
+        "eth:0xFB00073F931A817b244bF211aA2E5DCBfff8B1ca"
      values.$members.2:
-        "0x35A2079110aa30d1De381cf75aCd1836b6dEE1d7"
+        "eth:0x35A2079110aa30d1De381cf75aCd1836b6dEE1d7"
      values.$members.3:
-        "0x001271c57AeC639952B5201D052767c316755512"
+        "eth:0x001271c57AeC639952B5201D052767c316755512"
      values.$members.4:
-        "0xA351A874b48dCEdf1883dD4F4049bE3d9923700a"
+        "eth:0xA351A874b48dCEdf1883dD4F4049bE3d9923700a"
      values.$members.5:
-        "0xd1447Dd15D9e24ddFF99f0fE3C88Bf64d23D1670"
+        "eth:0xd1447Dd15D9e24ddFF99f0fE3C88Bf64d23D1670"
      values.$members.6:
-        "0xeD9919D57162D518014C391a687AA8fb9DB55654"
+        "eth:0xeD9919D57162D518014C391a687AA8fb9DB55654"
      values.$members.7:
-        "0xB2aa0C2C4fD6BFCBF699d4c787CD6Cc0dC461a9d"
+        "eth:0xB2aa0C2C4fD6BFCBF699d4c787CD6Cc0dC461a9d"
      implementationNames.0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5) {
    +++ description: None
      address:
-        "0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
+        "eth:0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
    }
```

```diff
    EOA  (0xB2aa0C2C4fD6BFCBF699d4c787CD6Cc0dC461a9d) {
    +++ description: None
      address:
-        "0xB2aa0C2C4fD6BFCBF699d4c787CD6Cc0dC461a9d"
+        "eth:0xB2aa0C2C4fD6BFCBF699d4c787CD6Cc0dC461a9d"
    }
```

```diff
    contract AnchorStateRegistry (0xb5150595F1E2240b76F414dc96509f5125ba5DD0) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      address:
-        "0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
+        "eth:0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
      values.$admin:
-        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.$implementation:
-        "0x6779A8a56a817dF8718015C1898eADe453a76495"
+        "eth:0x6779A8a56a817dF8718015C1898eADe453a76495"
      values.$pastUpgrades.0.2.0:
-        "0x6779A8a56a817dF8718015C1898eADe453a76495"
+        "eth:0x6779A8a56a817dF8718015C1898eADe453a76495"
      values.disputeGameFactory:
-        "0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
+        "eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0xb5150595F1E2240b76F414dc96509f5125ba5DD0:
-        "Proxy"
      implementationNames.0x6779A8a56a817dF8718015C1898eADe453a76495:
-        "AnchorStateRegistry"
      implementationNames.eth:0xb5150595F1E2240b76F414dc96509f5125ba5DD0:
+        "Proxy"
      implementationNames.eth:0x6779A8a56a817dF8718015C1898eADe453a76495:
+        "AnchorStateRegistry"
    }
```

```diff
    EOA  (0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8) {
    +++ description: None
      address:
-        "0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
+        "eth:0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
    }
```

```diff
    EOA  (0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9) {
    +++ description: None
      address:
-        "0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
+        "eth:0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
    }
```

```diff
    contract DelayedWETH (0xC206D300b07cB905Cb1831d8a9172d4c66394638) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      address:
-        "0xC206D300b07cB905Cb1831d8a9172d4c66394638"
+        "eth:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
      values.$admin:
-        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.$implementation:
-        "0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
+        "eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
      values.$pastUpgrades.0.2.0:
-        "0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
+        "eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087"
      values.config:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.owner:
-        "0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      implementationNames.0xC206D300b07cB905Cb1831d8a9172d4c66394638:
-        "Proxy"
      implementationNames.0x71e966Ae981d1ce531a7b6d23DC0f27B38409087:
-        "DelayedWETH"
      implementationNames.eth:0xC206D300b07cB905Cb1831d8a9172d4c66394638:
+        "Proxy"
      implementationNames.eth:0x71e966Ae981d1ce531a7b6d23DC0f27B38409087:
+        "DelayedWETH"
    }
```

```diff
    contract AddressManager (0xC24C700BC65a3b15De13e489e155c81F621B1856) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0xC24C700BC65a3b15De13e489e155c81F621B1856"
+        "eth:0xC24C700BC65a3b15De13e489e155c81F621B1856"
      values.owner:
-        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      implementationNames.0xC24C700BC65a3b15De13e489e155c81F621B1856:
-        "AddressManager"
      implementationNames.eth:0xC24C700BC65a3b15De13e489e155c81F621B1856:
+        "AddressManager"
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      address:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x07dC0893cAfbF810e3E72505041f2865726Fd073"
+        "eth:0x07dC0893cAfbF810e3E72505041f2865726Fd073"
      values.$members.1:
-        "0x652BC529E171847E2fFddCeA13567643C84ccB5f"
+        "eth:0x652BC529E171847E2fFddCeA13567643C84ccB5f"
      values.$members.2:
-        "0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
+        "eth:0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
      values.$members.3:
-        "0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
+        "eth:0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
      values.$members.4:
-        "0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
+        "eth:0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
      values.$members.5:
-        "0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
+        "eth:0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
      values.$members.6:
-        "0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
+        "eth:0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
      values.$members.7:
-        "0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
+        "eth:0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
      values.$members.8:
-        "0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
+        "eth:0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
      values.$members.9:
-        "0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
+        "eth:0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
      values.$members.10:
-        "0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
+        "eth:0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
      values.$members.11:
-        "0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
+        "eth:0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
      values.$members.12:
-        "0x92827223f6b397CE9F208eE352bacA710765cACb"
+        "eth:0x92827223f6b397CE9F208eE352bacA710765cACb"
      values.GnosisSafe_modules.0:
-        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      implementationNames.0xc2819DC788505Aac350142A7A707BF9D03E3Bd03:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      address:
-        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      description:
-        "allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe."
+        "allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe."
      values.deputyGuardian:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      values.safe:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B:
-        "DeputyGuardianModule"
      implementationNames.eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B:
+        "DeputyGuardianModule"
    }
```

```diff
    EOA  (0xCA730AFfb87935E70E5889418C731eb196237476) {
    +++ description: None
      address:
-        "0xCA730AFfb87935E70E5889418C731eb196237476"
+        "eth:0xCA730AFfb87935E70E5889418C731eb196237476"
    }
```

```diff
    contract L1ERC721Bridge (0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
+        "eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
      values.$admin:
-        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.$implementation:
-        "0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
+        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      values.$pastUpgrades.0.2.0:
-        "0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
+        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      values.messenger:
-        "0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
+        "eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
      values.MESSENGER:
-        "0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
+        "eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82:
-        "Proxy"
      implementationNames.0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d:
-        "L1ERC721Bridge"
      implementationNames.eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82:
+        "Proxy"
      implementationNames.eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0xD0b4c3aC8A50B6F1B3949ADaf55Cc9805620EB57) {
    +++ description: None
      address:
-        "0xD0b4c3aC8A50B6F1B3949ADaf55Cc9805620EB57"
+        "eth:0xD0b4c3aC8A50B6F1B3949ADaf55Cc9805620EB57"
    }
```

```diff
    EOA  (0xd1447Dd15D9e24ddFF99f0fE3C88Bf64d23D1670) {
    +++ description: None
      address:
-        "0xd1447Dd15D9e24ddFF99f0fE3C88Bf64d23D1670"
+        "eth:0xd1447Dd15D9e24ddFF99f0fE3C88Bf64d23D1670"
    }
```

```diff
    contract ProxyAdmin (0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) {
    +++ description: None
      address:
-        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.addressManager:
-        "0xC24C700BC65a3b15De13e489e155c81F621B1856"
+        "eth:0xC24C700BC65a3b15De13e489e155c81F621B1856"
      values.owner:
-        "0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      implementationNames.0xd35FeF329Bb6569baa373BDa702F3dfF59D57321:
-        "ProxyAdmin"
      implementationNames.eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90) {
    +++ description: None
      address:
-        "0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
+        "eth:0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
    }
```

```diff
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      values.owner:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      implementationNames.0xdE1FCfB0851916CA5101820A69b13a4E276bd81F:
-        "Lib_AddressManager"
      implementationNames.eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F:
+        "Lib_AddressManager"
    }
```

```diff
    contract DisputeGameFactory (0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      address:
-        "0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
+        "eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
      values.$admin:
-        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.$implementation:
-        "0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
+        "eth:0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
      values.$pastUpgrades.0.2.0:
-        "0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
+        "eth:0xc641A33cab81C559F2bd4b21EA34C290E2440C2B"
      values.gameImpls.0:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.1:
-        "0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
+        "eth:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
      values.gameImpls.2:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.3:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.4:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.owner:
-        "0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      implementationNames.0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76:
-        "Proxy"
      implementationNames.0xc641A33cab81C559F2bd4b21EA34C290E2440C2B:
-        "DisputeGameFactory"
      implementationNames.eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76:
+        "Proxy"
      implementationNames.eth:0xc641A33cab81C559F2bd4b21EA34C290E2440C2B:
+        "DisputeGameFactory"
    }
```

```diff
    EOA  (0xE7c264af5bdF997A78105A6e0FF32C126Eda66D9) {
    +++ description: None
      address:
-        "0xE7c264af5bdF997A78105A6e0FF32C126Eda66D9"
+        "eth:0xE7c264af5bdF997A78105A6e0FF32C126Eda66D9"
    }
```

```diff
    EOA  (0xE7dEA1306D9F829bA469d1904c50903b46ebd02e) {
    +++ description: None
      address:
-        "0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "eth:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
    }
```

```diff
    EOA  (0xeD9919D57162D518014C391a687AA8fb9DB55654) {
    +++ description: None
      address:
-        "0xeD9919D57162D518014C391a687AA8fb9DB55654"
+        "eth:0xeD9919D57162D518014C391a687AA8fb9DB55654"
    }
```

```diff
    EOA  (0xEF9A98511939eEe6Ec69af62082E3F2ff606877c) {
    +++ description: None
      address:
-        "0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
+        "eth:0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
    }
```

```diff
    contract PermissionedDisputeGame (0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      address:
-        "0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
+        "eth:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
      values.anchorStateRegistry:
-        "0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
+        "eth:0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
      values.challenger:
-        "0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
+        "eth:0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d"
      values.gameCreator:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.l2BlockNumberChallenger:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.proposer:
-        "0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310"
+        "eth:0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310"
      values.vm:
-        "0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C"
+        "eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C"
      values.weth:
-        "0xC206D300b07cB905Cb1831d8a9172d4c66394638"
+        "eth:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
      implementationNames.0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294:
-        "PermissionedDisputeGame"
      implementationNames.eth:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294:
+        "PermissionedDisputeGame"
    }
```

```diff
    EOA  (0xFB00073F931A817b244bF211aA2E5DCBfff8B1ca) {
    +++ description: None
      address:
-        "0xFB00073F931A817b244bF211aA2E5DCBfff8B1ca"
+        "eth:0xFB00073F931A817b244bF211aA2E5DCBfff8B1ca"
    }
```

```diff
    contract OptimismPortal2 (0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      address:
-        "0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
+        "eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
      values.$admin:
-        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.$implementation:
-        "0xe2F826324b2faf99E513D16D266c3F80aE87832B"
+        "eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"
      values.$pastUpgrades.0.2.0:
-        "0xe2F826324b2faf99E513D16D266c3F80aE87832B"
+        "eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"
      values.disputeGameFactory:
-        "0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
+        "eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
      values.guardian:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.systemConfig:
-        "0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
+        "eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
      implementationNames.0xFc1D560eB01443e31B0EB56620703E80e42A7E4e:
-        "Proxy"
      implementationNames.0xe2F826324b2faf99E513D16D266c3F80aE87832B:
-        "OptimismPortal2"
      implementationNames.eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e:
+        "Proxy"
      implementationNames.eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B:
+        "OptimismPortal2"
    }
```

```diff
    contract L1StandardBridge (0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
+        "eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
      values.$admin:
-        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      values.$implementation:
-        "0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
+        "eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
+        "eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
      values.MESSENGER:
-        "0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
+        "eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0:
-        "L1ChugSplashProxy"
      implementationNames.0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF:
-        "L1StandardBridge"
      implementationNames.eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF:
+        "L1StandardBridge"
    }
```

```diff
+   Status: CREATED
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748)
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
```

```diff
+   Status: CREATED
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C)
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x44e9388e88Bb8edE446d62590d8A4C6d34813e98)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MIPS (0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract Alchemy Multisig 1 (0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0xb5150595F1E2240b76F414dc96509f5125ba5DD0)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract DelayedWETH (0xC206D300b07cB905Cb1831d8a9172d4c66394638)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract AddressManager (0xC24C700BC65a3b15De13e489e155c81F621B1856)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B)
    +++ description: allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xd35FeF329Bb6569baa373BDa702F3dfF59D57321)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract OptimismPortal2 (0xFc1D560eB01443e31B0EB56620703E80e42A7E4e)
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

Generated with discovered.json: 0x0f24f49d295e806c0248792d27c3451e6ce5e026

# Diff at Mon, 14 Jul 2025 08:02:46 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22731117
- current block number: 22731117

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22731117 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x44e9388e88Bb8edE446d62590d8A4C6d34813e98) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x3e18c56f6058c29014196b9578bf293d82c06007

# Diff at Fri, 04 Jul 2025 12:19:19 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22731117
- current block number: 22731117

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22731117 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      directlyReceivedPermissions.0.from:
-        "ethereum:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
    }
```

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C) {
    +++ description: Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
      directlyReceivedPermissions.0.from:
-        "ethereum:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
    }
```

```diff
    EOA  (0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
+        "eth:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
    }
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.via.3.address:
-        "ethereum:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      receivedPermissions.0.via.2.address:
-        "ethereum:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      receivedPermissions.0.via.1.address:
-        "ethereum:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      receivedPermissions.0.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    EOA  (0x57669299e2a7D5BE46Ba817d8039C1350af830e8) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
+        "eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      receivedPermissions.0.from:
-        "ethereum:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      receivedPermissions.1.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions.0.via.2.address:
-        "ethereum:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      receivedPermissions.0.via.1.address:
-        "ethereum:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      receivedPermissions.0.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.0.via.1.address:
-        "ethereum:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      receivedPermissions.0.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
    }
```

```diff
    contract Alchemy Multisig 1 (0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
+        "eth:0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
      receivedPermissions.1.from:
-        "ethereum:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
+        "eth:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
      receivedPermissions.2.via.0.address:
-        "ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      receivedPermissions.2.from:
-        "ethereum:0xC24C700BC65a3b15De13e489e155c81F621B1856"
+        "eth:0xC24C700BC65a3b15De13e489e155c81F621B1856"
      receivedPermissions.3.via.0.address:
-        "ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      receivedPermissions.3.from:
-        "ethereum:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
+        "eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
      receivedPermissions.4.via.0.address:
-        "ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      receivedPermissions.4.from:
-        "ethereum:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
+        "eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
      receivedPermissions.5.via.0.address:
-        "ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      receivedPermissions.5.from:
-        "ethereum:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
+        "eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
      receivedPermissions.6.via.0.address:
-        "ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      receivedPermissions.6.from:
-        "ethereum:0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
+        "eth:0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
      receivedPermissions.7.via.0.address:
-        "ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      receivedPermissions.7.from:
-        "ethereum:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
+        "eth:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
      receivedPermissions.8.via.0.address:
-        "ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      receivedPermissions.8.from:
-        "ethereum:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
+        "eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
      receivedPermissions.9.via.0.address:
-        "ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      receivedPermissions.9.from:
-        "ethereum:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
+        "eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
      receivedPermissions.10.via.0.address:
-        "ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      receivedPermissions.10.from:
-        "ethereum:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
+        "eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
      receivedPermissions.11.via.0.address:
-        "ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
      receivedPermissions.11.from:
-        "ethereum:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
+        "eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
+        "eth:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      directlyReceivedPermissions.0.from:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
    }
```

```diff
    EOA  (0xD0b4c3aC8A50B6F1B3949ADaf55Cc9805620EB57) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
+        "eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
    }
```

```diff
    contract ProxyAdmin (0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0xC24C700BC65a3b15De13e489e155c81F621B1856"
+        "eth:0xC24C700BC65a3b15De13e489e155c81F621B1856"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
+        "eth:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
+        "eth:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
+        "eth:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
      directlyReceivedPermissions.4.from:
-        "ethereum:0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
+        "eth:0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
+        "eth:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
+        "eth:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
+        "eth:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
+        "eth:0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
      directlyReceivedPermissions.9.from:
-        "ethereum:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
+        "eth:0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
    }
```

Generated with discovered.json: 0x8c1bd55153dfb7a54d0756d5bccf40e7094a367a

# Diff at Wed, 18 Jun 2025 11:38:10 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 22437744
- current block number: 22731117

## Description

MS signer changed.

## Watched changes

```diff
    contract Alchemy Multisig 1 (0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      values.$members.4:
-        "0x0a214444613E3970049BD74a8d72d5bF9EF0094c"
+        "0xCA730AFfb87935E70E5889418C731eb196237476"
    }
```

Generated with discovered.json: 0x88c0076f327f4b2f781d6546901ee757f8e5ff62

# Diff at Mon, 16 Jun 2025 10:14:38 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22437744
- current block number: 22437744

## Description

Config: add permissioned opfp role tags.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437744 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"
    }
```

```diff
    contract Alchemy Multisig 1 (0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","from":"ethereum:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82","role":"admin","via":[{"address":"ethereum:0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}
      receivedPermissions.10.from:
-        "ethereum:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
+        "ethereum:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
      receivedPermissions.9.from:
-        "ethereum:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
+        "ethereum:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
      receivedPermissions.8.from:
-        "ethereum:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
+        "ethereum:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
      receivedPermissions.7.from:
-        "ethereum:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
+        "ethereum:0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
      receivedPermissions.6.from:
-        "ethereum:0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
+        "ethereum:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
      receivedPermissions.5.from:
-        "ethereum:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
+        "ethereum:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
    }
```

```diff
    contract ProxyAdmin (0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) {
    +++ description: None
      directlyReceivedPermissions.9:
+        {"permission":"upgrade","from":"ethereum:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82","role":"admin"}
      directlyReceivedPermissions.8.from:
-        "ethereum:0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
+        "ethereum:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
+        "ethereum:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
+        "ethereum:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xC206D300b07cB905Cb1831d8a9172d4c66394638"
+        "ethereum:0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
      directlyReceivedPermissions.4.from:
-        "ethereum:0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
+        "ethereum:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
+        "ethereum:0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb"
    }
```

Generated with discovered.json: 0x41da0f1f01c1ca971192f3e3e719b71bf69ef2ac

# Diff at Fri, 30 May 2025 07:14:59 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22437744
- current block number: 22437744

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437744 (main branch discovery), not current.

```diff
    contract SystemConfig (0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xedd40a46f25cd9a467310e014fef522c1117a8ee

# Diff at Fri, 23 May 2025 09:41:03 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22437744
- current block number: 22437744

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437744 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C) {
    +++ description: Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

```diff
    EOA  (0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310) {
    +++ description: None
      receivedPermissions.0.role:
+        ".proposer"
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      receivedPermissions.0.role:
+        ".livenessGuard"
    }
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
      directlyReceivedPermissions.0.role:
+        ".deputy"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      directlyReceivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.1.from:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.1.description:
-        "set and change address mappings."
      directlyReceivedPermissions.1.role:
+        "admin"
      directlyReceivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.0.from:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x57669299e2a7D5BE46Ba817d8039C1350af830e8) {
    +++ description: None
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      receivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.1.from:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      receivedPermissions.1.description:
-        "set and change address mappings."
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      receivedPermissions.0.description:
+        "set and change address mappings."
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
      directlyReceivedPermissions.0.role:
+        ".fallbackOwner"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
      directlyReceivedPermissions.0.role:
+        ".deputyGuardian"
    }
```

```diff
    contract Alchemy Multisig 1 (0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.8.from:
-        "0xC206D300b07cB905Cb1831d8a9172d4c66394638"
+        "0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
      receivedPermissions.8.description:
-        "can pull funds from the contract in case of emergency."
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.8.via:
+        [{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]
      receivedPermissions.7.permission:
-        "challenge"
+        "upgrade"
      receivedPermissions.7.from:
-        "0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
+        "0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.7.via:
+        [{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]
      receivedPermissions.6.from:
-        "0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
+        "0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
      receivedPermissions.6.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.from:
-        "0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
+        "0xC206D300b07cB905Cb1831d8a9172d4c66394638"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.from:
-        "0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
+        "0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.3.from:
-        "0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
+        "0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
      receivedPermissions.3.via:
-        [{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]
      receivedPermissions.3.role:
+        ".challenger"
      receivedPermissions.2.from:
-        "0xC206D300b07cB905Cb1831d8a9172d4c66394638"
+        "0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
      receivedPermissions.2.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.2.role:
+        ".$admin"
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.1.from:
-        "0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
+        "0xC206D300b07cB905Cb1831d8a9172d4c66394638"
      receivedPermissions.1.via:
-        [{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]
      receivedPermissions.1.description:
+        "can pull funds from the contract in case of emergency."
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

```diff
    EOA  (0xD0b4c3aC8A50B6F1B3949ADaf55Cc9805620EB57) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract ProxyAdmin (0xd35FeF329Bb6569baa373BDa702F3dfF59D57321) {
    +++ description: None
      directlyReceivedPermissions.8.role:
+        "admin"
      directlyReceivedPermissions.7.role:
+        "admin"
      directlyReceivedPermissions.6.from:
-        "0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
+        "0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
      directlyReceivedPermissions.6.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.6.role:
+        "admin"
      directlyReceivedPermissions.5.from:
-        "0xFc1D560eB01443e31B0EB56620703E80e42A7E4e"
+        "0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
      directlyReceivedPermissions.5.role:
+        "admin"
      directlyReceivedPermissions.4.from:
-        "0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76"
+        "0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.from:
-        "0xb5150595F1E2240b76F414dc96509f5125ba5DD0"
+        "0xC206D300b07cB905Cb1831d8a9172d4c66394638"
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.from:
-        "0xC206D300b07cB905Cb1831d8a9172d4c66394638"
+        "0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.from:
-        "0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82"
+        "0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0"
      directlyReceivedPermissions.1.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0x3d8a2fa622047003658561b9b797a57dbac1c621

# Diff at Fri, 09 May 2025 10:09:11 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c3a1d49c07f4092914d62c65181e5fec18a88318 block: 22437744
- current block number: 22437744

## Description

Config related: Move IFs to the editable string for condition configs (yeet IFs from the automatic resolver).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437744 (main branch discovery), not current.

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.via.3.condition:
-        "not revoked by the Security Council"
+        "if not revoked by the Security Council"
      receivedPermissions.0.via.1.address:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.via.1.condition:
-        "restricted to the global pause function"
      receivedPermissions.0.via.0.address:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "0x126a736B18E0a64fBA19D421647A530E327E112C"
      receivedPermissions.0.via.0.condition:
+        "though restricted to the global pause function"
      directlyReceivedPermissions.0.condition:
-        "restricted to the global pause function"
+        "though restricted to the global pause function"
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions.0.via.0.condition:
-        "the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
      directlyReceivedPermissions.0.condition:
-        "the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.0.via.1.condition:
-        "not revoked by the Security Council"
+        "if not revoked by the Security Council"
      directlyReceivedPermissions.0.condition:
-        "not revoked by the Security Council"
+        "if not revoked by the Security Council"
    }
```

Generated with discovered.json: 0x0dec4aa61d65e2ab15401f129e1cf45c4af7efbc

# Diff at Thu, 08 May 2025 08:50:26 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e1926142ab0c57cc131de4d8da307e13d9af54d block: 22244007
- current block number: 22437744

## Description

OP stack DeputyPauser upgrade (see op mainnet for more info).

## Watched changes

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      values.getModules.0:
+        "0x126a736B18E0a64fBA19D421647A530E327E112C"
      values.GnosisSafe_modules.0:
+        "0x126a736B18E0a64fBA19D421647A530E327E112C"
    }
```

```diff
+   Status: CREATED
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C)
    +++ description: Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
```

## Source code changes

```diff
.../settlus/ethereum/.flat/DeputyPauseModule.sol   | 1338 ++++++++++++++++++++
 1 file changed, 1338 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22244007 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      usedTypes.0.arg.0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6:
+        "v1.6.0 (cannon64)"
    }
```

Generated with discovered.json: 0x753e6b21c9a2e1adc98dadcd97ca4d50aa704d9f

# Diff at Tue, 29 Apr 2025 08:19:11 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22244007
- current block number: 22244007

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22244007 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      issuedPermissions:
-        [{"permission":"interact","to":"0x24424336F04440b1c28685a38303aC33C9D14a25","description":"can remove members of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d.","via":[]}]
    }
```

```diff
    contract SystemConfig (0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x57669299e2a7D5BE46Ba817d8039C1350af830e8","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0xD0b4c3aC8A50B6F1B3949ADaf55Cc9805620EB57","via":[]},{"permission":"upgrade","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","via":[{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x44e9388e88Bb8edE446d62590d8A4C6d34813e98) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","via":[{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}]
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x847B5c174615B1B7fDF770882256e2D3E95b9D92","via":[{"address":"0x0454092516c9A4d636d3CAfA1e82161376C8a748","condition":"the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."},{"address":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"},{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]},{"permission":"guard","to":"0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A","via":[{"address":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","condition":"not revoked by the Security Council"},{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]},{"permission":"guard","to":"0xc2819DC788505Aac350142A7A707BF9D03E3Bd03","via":[{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"}]},{"permission":"upgrade","to":"0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]}]
    }
```

```diff
    contract AnchorStateRegistry (0xb5150595F1E2240b76F414dc96509f5125ba5DD0) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","via":[{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}]
    }
```

```diff
    contract DelayedWETH (0xC206D300b07cB905Cb1831d8a9172d4c66394638) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions:
-        [{"permission":"interact","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","description":"can pull funds from the contract in case of emergency.","via":[]},{"permission":"upgrade","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","via":[{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}]
    }
```

```diff
    contract AddressManager (0xC24C700BC65a3b15De13e489e155c81F621B1856) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","description":"set and change address mappings.","via":[{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","via":[{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}]
    }
```

```diff
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A","description":"set and change address mappings.","via":[{"address":"0x543bA4AADBAb8f9025686Bd03993043599c6fB04"}]}]
    }
```

```diff
    contract DisputeGameFactory (0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","via":[{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}]
    }
```

```diff
    contract PermissionedDisputeGame (0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      issuedPermissions:
-        [{"permission":"challenge","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","via":[]},{"permission":"propose","to":"0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310","via":[]}]
    }
```

```diff
    contract OptimismPortal2 (0xFc1D560eB01443e31B0EB56620703E80e42A7E4e) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","via":[{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}]
    }
```

```diff
    contract L1StandardBridge (0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}]
    }
```

Generated with discovered.json: 0x151d144c18e05969a21fd67947e6ffd76e72857c

# Diff at Fri, 11 Apr 2025 13:16:18 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b607477490db79d49274f7585039ac7263456118 block: 22244007
- current block number: 22244007

## Description

Config: global mapping updated for op stack prestates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22244007 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      usedTypes.0.arg.0x03ee2917da962ec266b091f4b62121dc9682bb0db534633707325339f99ee405:
+        "v1.5.1-rc.1 (cannon64)"
      usedTypes.0.arg.0x0354eee87a1775d96afee8977ef6d5d6bd3612b256170952a01bf1051610ee01:
+        "v1.5.1-rc.1"
      usedTypes.0.arg.0x039970872142f48b189d18dcbc03a3737338d098b0101713dc2d6710f9deb5ef:
+        "v1.5.0 (cannon64)"
      usedTypes.0.arg.0x039facea52b20c605c05efb0a33560a92de7074218998f75bcdf61e8989cb5d9:
+        "v1.5.0"
      usedTypes.0.arg.0x0336751a224445089ba5456c8028376a0faf2bafa81d35f43fab8730258cdf37:
+        "v1.4.0-unichain"
    }
```

Generated with discovered.json: 0x8f258791e26a28a4fbcd34ad54d47a61bb860ccb

# Diff at Thu, 10 Apr 2025 14:43:04 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 22208464
- current block number: 22208464

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208464 (main branch discovery), not current.

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x5e344c5a32a7e413fc28a6e647c1c291d26a8d64

# Diff at Sun, 06 Apr 2025 07:50:31 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@02dea11f7707601873600e275c4e2b7792c1a190 block: 22195794
- current block number: 22208464

## Description

add proposer, challenger permission.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22195794 (main branch discovery), not current.

```diff
    contract undefined (0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"propose","from":"0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"}]
    }
```

```diff
    contract Alchemy Multisig 1 (0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d) {
    +++ description: None
      receivedPermissions.10:
+        {"permission":"upgrade","from":"0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E","via":[{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]}
      receivedPermissions.9.from:
-        "0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E"
+        "0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
      receivedPermissions.8.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.8.from:
-        "0x44e9388e88Bb8edE446d62590d8A4C6d34813e98"
+        "0xC206D300b07cB905Cb1831d8a9172d4c66394638"
      receivedPermissions.8.via:
-        [{"address":"0xd35FeF329Bb6569baa373BDa702F3dfF59D57321"}]
      receivedPermissions.8.description:
+        "can pull funds from the contract in case of emergency."
      receivedPermissions.7.permission:
-        "interact"
+        "challenge"
      receivedPermissions.7.from:
-        "0xC206D300b07cB905Cb1831d8a9172d4c66394638"
+        "0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294"
      receivedPermissions.7.description:
-        "can pull funds from the contract in case of emergency."
    }
```

```diff
    contract PermissionedDisputeGame (0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      issuedPermissions:
+        [{"permission":"challenge","to":"0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d","via":[]},{"permission":"propose","to":"0x1bC6Df949b8eDC8EE61adB99d578A7a6E6Ff7310","via":[]}]
    }
```

Generated with discovered.json: 0x33ebf6e1d182b7763fb455e9a19dea092ab18dd9

# Diff at Fri, 04 Apr 2025 13:17:10 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 22195794

## Description

Standard OP chain.

## Initial discovery

```diff
+   Status: CREATED
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748)
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
```

```diff
+   Status: CREATED
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x15C1dAED5443A77b4DcF6FE35cAFcCEBb0c6da0E)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x44e9388e88Bb8edE446d62590d8A4C6d34813e98)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MIPS (0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x9BdA922e6f1bD53c24F9bCFb88B9638199A82CEb)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract Alchemy Multisig 1 (0xA4fB12D15Eb85dc9284a7df0AdBC8B696EdbbF1d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0xb5150595F1E2240b76F414dc96509f5125ba5DD0)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract DelayedWETH (0xC206D300b07cB905Cb1831d8a9172d4c66394638)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract AddressManager (0xC24C700BC65a3b15De13e489e155c81F621B1856)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B)
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xCcfa1f8A93640488E3E1AE90A0edAf44680E9f82)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xd35FeF329Bb6569baa373BDa702F3dfF59D57321)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0xde9FDA9C499bA1C0168AC083acF5BEc5cC67fA76)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0xf9534EBc84082dF9d35Fb1Ed8786bF8cE8a90294)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract OptimismPortal2 (0xFc1D560eB01443e31B0EB56620703E80e42A7E4e)
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xFD4918e51d1e5aa2195C42654CF769b152C9d9C0)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

