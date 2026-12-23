Generated with discovered.json: 0x5d2bdcf21c06b9c4aca1f8e72cfd2f830fa2c558

# Diff at Thu, 17 Dec 2026 09:54:27 GMT:

- id: dd1ee3c5
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@3b8d25022de66cba8b5d575cd61f34f130fbc4f0 block: 1797289000
- current timestamp: 1797289000

## Description

Update stale PermissionedDisputeGame override address to the active contract so proposer and challenger permissions apply.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1797289000 (main branch discovery), not current.

```diff
    EOA (eth:0x75A1A0516210b0334978015aED65828F9FC9EBB5) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x63A70Bb5e1C613B5D2fCA1dac70C1408A271C0bE","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challenger"}]
    }
```

```diff
    EOA (eth:0xC7D3aa57b99D244F13ba49bdA70c519Df56F0496) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x63A70Bb5e1C613B5D2fCA1dac70C1408A271C0bE","description":"Allowed to post new state roots of the current layer to the host chain.","role":".proposer"}]
    }
```

Generated with discovered.json: 0xaa97690a847ae001eeaf3d9de7cb4207ecf0e509

# Diff at Tue, 15 Dec 2026 00:25:57 GMT:

- id: bbf4ff88
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@0ae9ff3075f104990f0a909efecf3b411863d765 block: 1794994625
- current timestamp: 1797289000

## Description

SuperchainConfig was re-initialized in Upgrade 22 (op-contracts/v10.0.0). Its implementation and guardian are unchanged.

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

Generated with discovered.json: 0xd293d3d4caa6eb58a8255cd1512bde707bd8f062

# Diff at Mon, 14 Dec 2026 17:52:54 GMT:

- id: 14f9fd13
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
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) [gnosisSafeModules/LivenessGuard] {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      values.$bytecodeAddresses:
+        ["eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"]
    }
```

```diff
    contract Funki Multisig 2 (eth:0x3D389212A78FD7D4600C9483470e59630C293416) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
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
    contract AddressManager (eth:0x5a4ebF927338EA6af377caEee99C85088908f57D) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract MIPS (eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      values.$bytecodeAddresses:
+        ["eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277"]
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x63A70Bb5e1C613B5D2fCA1dac70C1408A271C0bE) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      values.$bytecodeAddresses:
+        ["eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C","eth:0x75A1A0516210b0334978015aED65828F9FC9EBB5","eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530","eth:0xC7D3aa57b99D244F13ba49bdA70c519Df56F0496","eth:0xd8BF71F492B9dBE2B97EB05098288e98bd41D3a3"]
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
    contract OptimismMintableERC20Factory (eth:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Funki Multisig 1 (eth:0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x8F56a665c376A08b604DD32ee6E88667A6093172) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract L1ERC721Bridge (eth:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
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
    contract DelayedWETH (eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PreimageOracle (eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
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
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x24424336F04440b1c28685a38303aC33C9D14a25"
    }
```

```diff
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract AnchorStateRegistry (eth:0xd8BF71F492B9dBE2B97EB05098288e98bd41D3a3) [opstack/AnchorStateRegistry] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98"]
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
    contract DataAvailabilityChallenge (eth:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD) [opstack/DataAvailabilityChallenge] {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x4f05eff6bba808d3e44570734eeca7cc3f2c5bbe

# Diff at Mon, 07 Dec 2026 10:10:48 GMT:

- id: f9fc32d1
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
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) [gnosisSafeModules/LivenessGuard] {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Funki Multisig 2 (eth:0x3D389212A78FD7D4600C9483470e59630C293416) [GnosisSafe] {
    +++ description: None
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
    contract MIPS (eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      values.$precompilesIncomplete:
+        true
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
    contract Funki Multisig 1 (eth:0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract PreimageOracle (eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$precompiles:
+        ["kzgPointEvaluation"]
    }
```

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0xce2f2c125a0b7cf31862991b168f51f7bfdc6e71

# Diff at Wed, 18 Nov 2026 12:36:38 GMT:

- id: 771ff6a9
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d27497be57c78a6ca90ab49e0af81d405b939e7c block: 1792587967
- current timestamp: 1794994625

## Description

Upgrade 21 (op-contracts/v9.0.0) upgraded the shared SuperchainConfig. The new version only adds a view that tells whether the global or a chain-specific pause is active. Pauses still expire after 3 months.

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

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol             | 19 ++++++++++++++-----
 1 file changed, 14 insertions(+), 5 deletions(-)
```

Generated with discovered.json: 0x0041443d94a2bbefbdde01e35f3cd214c1512ac5

# Diff at Wed, 21 Oct 2026 13:06:13 GMT:

- id: c73cbbdf
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@39da84c441e4ad2ce4105a231c0bc2276f1ddd51 block: 1790808269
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

Generated with discovered.json: 0xc446e0cfeaf05fbd3a7d56b8dedfd2dbd4ea4e1e

# Diff at Fri, 16 Oct 2026 09:37:46 GMT:

- id: 69c3d891
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1790808269
- current timestamp: 1790808269

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790808269 (main branch discovery), not current.

```diff
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AddressManager (eth:0x5a4ebF927338EA6af377caEee99C85088908f57D) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ProxyAdmin (eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) [opstack/SystemConfig] {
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
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x8c4e2f1ef55fb630de9643a6eaecdf190290a51a

# Diff at Wed, 30 Sep 2026 22:47:32 GMT:

- id: 5e1c26a8
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@65e15aefbf807aa6fcdc89f1109068adc7f4c0e7 block: 1789044471
- current timestamp: 1790808269

## Description

OP Contracts Upgrade 20 (op-contracts/v8.0.0-rc.3): the shared SuperchainConfig implementation was upgraded v2.4.2 → v2.4.3 on 2026-09-24. Version bump only; no chain-specific contract changed. ([diff](https://disco.l2beat.com/diff/eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550/eth:0x5570b1f2b97B1E35b5C6f9Ee76f6cf02c9917504))

## Watched changes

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

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol                         | 8 +++++---
 1 file changed, 5 insertions(+), 3 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044471 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

Generated with discovered.json: 0xc8fb39b49759d4c1b655a74a76f84272ae085eda

# Diff at Tue, 29 Sep 2026 17:46:54 GMT:

- id: 5b6a3ae5
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1789044471
- current timestamp: 1789044471

## Description

Config: add the DisputeGameFactory owner permission to the shared templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044471 (main branch discovery), not current.

```diff
    contract Funki Multisig 1 (eth:0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
    }
```

Generated with discovered.json: 0x0c170b88c32e92346cf87acf6dbb11699866aae3

# Diff at Wed, 23 Sep 2026 05:46:30 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1789044471
- current timestamp: 1789044471

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044471 (main branch discovery), not current.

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
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0x5a4ebF927338EA6af377caEee99C85088908f57D) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) [opstack/OptimismPortal2] {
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
    contract Funki Multisig 1 (eth:0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) [GnosisSafe] {
    +++ description: None
      receivedPermissions.7.role:
-        ".$admin"
+        "admin"
      receivedPermissions.7.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x8F56a665c376A08b604DD32ee6E88667A6093172) [opstack/L1CrossDomainMessenger] {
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
    contract DelayedWETH (eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1StandardBridge (eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC) [opstack/L1StandardBridge] {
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

```diff
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.permissionedGameArgs:
-        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
      directlyReceivedPermissions.6.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.6.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) [opstack/SystemConfig] {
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
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xb89293f8cba68a8e7ce3324363cb9ca0d15f0e4b

# Diff at Mon, 21 Sep 2026 11:24:00 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1789044471
- current timestamp: 1789044471

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044471 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) [gnosisSafeModules/LivenessModule] {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      fieldMeta:
+        {"minOwners":{"severity":"HIGH"},"thresholdPercentage":{"severity":"HIGH"},"ownershipTransferredToFallback":{"severity":"HIGH"},"livenessInterval":{"severity":"HIGH"},"fallbackOwner":{"severity":"HIGH"},"livenessGuard":{"severity":"HIGH"}}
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
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) [opstack/OptimismPortal2] {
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
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754) [opstack/DeputyPauseModule] {
    +++ description: Allows eth:0x2fA150379bF32b6d79Eeb4ff9bD280E76049a87c, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
      fieldMeta:
+        {"superchainConfig":{"severity":"HIGH"},"foundationSafe":{"severity":"MEDIUM"},"guardianSafe":{"severity":"MEDIUM"},"deputy":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x8F56a665c376A08b604DD32ee6E88667A6093172) [opstack/L1CrossDomainMessenger] {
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
    contract DelayedWETH (eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530) [opstack/DelayedWETH] {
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
    contract L1StandardBridge (eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC) [opstack/L1StandardBridge] {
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

```diff
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) [opstack/SystemConfig] {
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

Generated with discovered.json: 0xe7ec4a385ddb437673a5067415a92adab222e34c

# Diff at Fri, 18 Sep 2026 10:24:49 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1789044471
- current timestamp: 1789044471

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789044471 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) [gnosisSafeModules/LivenessModule] {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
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
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0x5a4ebF927338EA6af377caEee99C85088908f57D) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) [opstack/OptimismPortal2] {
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
    contract MIPS (eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      critical:
+        true
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x63A70Bb5e1C613B5D2fCA1dac70C1408A271C0bE) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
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
    contract L1CrossDomainMessenger (eth:0x8F56a665c376A08b604DD32ee6E88667A6093172) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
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
    contract DelayedWETH (eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract PreimageOracle (eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      critical:
+        true
    }
```

```diff
    contract L1StandardBridge (eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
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
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) [opstack/DisputeGameFactory] {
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
    contract ProxyAdmin (eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) [opstack/SystemConfig] {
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
    contract AnchorStateRegistry (eth:0xd8BF71F492B9dBE2B97EB05098288e98bd41D3a3) [opstack/AnchorStateRegistry] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      critical:
+        true
    }
```

```diff
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xc059cae75680a6c09d7e69c533dc35054d37e584

# Diff at Thu, 10 Sep 2026 12:49:13 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@35c16d59b7fb15cd8141bb98bfd0e5a0b6c74620 block: 1785878806
- current timestamp: 1789044471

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

Generated with discovered.json: 0xde948a99ebf3046f45e386ddf7b1a91c86046602

# Diff at Tue, 04 Aug 2026 21:28:10 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@44e2212a46e585fd2ddb21d6755695cf74e1f876 block: 1784282928
- current timestamp: 1785878806

## Description

Guardian intervention by the operator: a resolved PermissionedDisputeGame proposal (`0x586a…77ef`) was blacklisted on the OptimismPortal2 and the AnchorStateRegistry anchor was reset from a separate, valid game. Since the guardian role is derived from the Superchain-wide SuperchainConfig, both contracts were temporarily upgraded to `SuperchainConfigSetter` implementations pointing `superchainConfig` at an operator-controlled deployment; minutes later the pointer and original implementations were restored.

## Watched changes

```diff
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$pastUpgrades.3:
+        ["2026-08-04T16:03:59.000Z","0x8ae9c575a81b99b976cceca3ea4e08fdf2232457ebc85647258a002bd7077ef2",["eth:0xa702D767ef8a7ba06eD0d605Fe584e2C42eeED44"]]
      values.$pastUpgrades.4:
+        ["2026-08-04T16:10:23.000Z","0x528836e8c2f19b30fdecacb75a0bcf31e85f9b6dd7363a0b73f47daa42484d9c",["eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"]]
      values.$upgradeCount:
-        3
+        5
    }
```

```diff
    contract AnchorStateRegistry (eth:0xd8BF71F492B9dBE2B97EB05098288e98bd41D3a3) [opstack/AnchorStateRegistry] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      values.$pastUpgrades.1:
+        ["2026-08-04T15:46:11.000Z","0x33432ac905eeae713da21603bc69ede8dfadcf94fcdd49f234e77d7550bc9d53",["eth:0x46D4f9b61cEC319902b007F4253d376ecA73875F"]]
      values.$pastUpgrades.2:
+        ["2026-08-04T16:04:59.000Z","0x30d1456049b58e81d1504f46ef56bd93c735e26e4d5ad8c0b34fde1563f87506",["eth:0xf6746e055414a3FcA38F0e8e9dD3926A9A518719"]]
      values.$upgradeCount:
-        1
+        3
    }
```

Generated with discovered.json: 0x3a1c2a7c434d030736a068200373754f32f6716b

# Diff at Fri, 17 Jul 2026 10:10:08 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5a5b552776f13efe49c744667945e52e0a8f9718 block: 1783324534
- current timestamp: 1784282928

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

Generated with discovered.json: 0xa18acf412d46d24f71d4f6108c0c9b1e4442909a

# Diff at Mon, 06 Jul 2026 07:56:55 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@4572e5b954c85d78517dc66fc4a82b8ddc679e2a block: 1780925476
- current timestamp: 1783324534

## Description

Shared SuperchainConfig upgraded 2.4.0 → 2.4.2 ([diff](https://disco.l2beat.com/diff/eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957/eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550)). No behavioral change — `ProxyAdminOwnedBase` import moved, misleading pause-state warning removed, and 5 new unused constants added to the shared `Constants` library (forward-plumbing for OPCM tooling). Batcher rotated (`0xE33D…D7d2` → `0xE840…1208`). PermissionedDisputeGame redeployed to rotate proposer (`0x30B6…2AC8` → `0xC7D3…0496`); other params unchanged ([diff](https://disco.l2beat.com/diff/eth:0xB4dAc1E9586f440430bc4F5d2ac4Ed2e51c24117/eth:0x63A70Bb5e1C613B5D2fCA1dac70C1408A271C0bE)).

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

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0xB4dAc1E9586f440430bc4F5d2ac4Ed2e51c24117) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0xB4dAc1E9586f440430bc4F5d2ac4Ed2e51c24117"
+        "eth:0x63A70Bb5e1C613B5D2fCA1dac70C1408A271C0bE"
    }
```

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.batcherHash:
-        "eth:0xE33DbfDd77D969c3c55fE420E8AF4dCCac4Dd7d2"
+        "eth:0xE840FF9BCC3de1097a8BF51bDD60b996dA971208"
    }
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x63A70Bb5e1C613B5D2fCA1dac70C1408A271C0bE) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol          | 34 ++++++++++++++++++----
 1 file changed, 28 insertions(+), 6 deletions(-)
```

Generated with discovered.json: 0xbebbbc5fff17b9efe609c8d8bf239a6e738c33cb

# Diff at Tue, 30 Jun 2026 12:25:31 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6a4cf0104ece715f88d9597c7e158a2841e88fd block: 1780925476
- current timestamp: 1780925476

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780925476 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

Generated with discovered.json: 0xa5dbc10b009d8b3906c85a3635af57f714971e10

# Diff at Tue, 09 Jun 2026 12:43:34 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780925476
- current timestamp: 1780925476

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780925476 (main branch discovery), not current.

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
    EOA  (eth:0xE33DbfDd77D969c3c55fE420E8AF4dCCac4Dd7d2) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0x9f88ce46e67376d7211769376793b614ad53f2cb

# Diff at Mon, 08 Jun 2026 13:32:21 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@7b249a098f7367cb0ead3d881bbc57b408521134 block: 1778850530
- current timestamp: 1780925476

## Description

PermissionedDisputeGame clone redeployed with new proposer + challenger immutable args ([diff](https://disco.l2beat.com/diff/eth:0x695F652b03470F396789cF007278F922e1726B94/eth:0xB4dAc1E9586f440430bc4F5d2ac4Ed2e51c24117)). SystemConfig `batcherHash` + `unsafeBlockSigner` rotated.

## Watched changes

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x695F652b03470F396789cF007278F922e1726B94) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x695F652b03470F396789cF007278F922e1726B94"
+        "eth:0xB4dAc1E9586f440430bc4F5d2ac4Ed2e51c24117"
    }
```

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.batcherHash:
-        "eth:0x4712454AddDbAbACaAb84916546899CA9690A6fF"
+        "eth:0xE33DbfDd77D969c3c55fE420E8AF4dCCac4Dd7d2"
      values.unsafeBlockSigner:
-        "eth:0xa54e493641d097d164A6a2D8F9895303344d88A9"
+        "eth:0x039d75D5DA1834d291E911Fe58599d077184D01a"
    }
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xB4dAc1E9586f440430bc4F5d2ac4Ed2e51c24117) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

Generated with discovered.json: 0x5cb229211922f2dc12c7503641d96eb8b3721bc3

# Diff at Thu, 04 Jun 2026 17:40:02 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1778850530
- current timestamp: 1778850530

## Description

New game name (aggregateVerifier) added to portal.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778850530 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.621:
+        "AggregateVerifier"
    }
```

Generated with discovered.json: 0x75f485d885bf4e2f57aa9d1c87aca42f60c1a2b3

# Diff at Fri, 15 May 2026 13:11:07 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@da451cba8e944a28754be7e17bcb7555d857f312 block: 1777994313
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
discovery. Values are for block 1777994313 (main branch discovery), not current.

```diff
    EOA  (eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      name:
-        "Optimism EOA 1"
    }
```

Generated with discovered.json: 0xe961e0a28ede19df1f8e12a243f8d457746b5c2b

# Diff at Fri, 08 May 2026 07:51:21 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777994313
- current timestamp: 1777994313

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777994313 (main branch discovery), not current.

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
    contract Funki Multisig 2 (eth:0x3D389212A78FD7D4600C9483470e59630C293416) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
      deployerAddress:
+        "eth:0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B"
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
    contract AddressManager (eth:0x5a4ebF927338EA6af377caEee99C85088908f57D) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x41be46bdb67af1b7af90e1bd70a1fcd31a3352282beb83b846a5189675c37ac1"
+        "0xeafb912ba28609198255f0335398d89f9ff5bb95bec67ff117b3377877726354"
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract MIPS (eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0xbb3cae27c16856a4265d2e2e2614765c1254c07cf3bb84574cd46e033524f1c8"
+        "0x7ed569ac087d83acb50009499189d1ec35f1b361bc50694fb6043339d03502c1"
      deployerAddress:
+        "eth:0x4cDdf5108EE9392743b45307757a807D397c1EfF"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x695F652b03470F396789cF007278F922e1726B94) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x8738d176c361d44d45a0045debf90812ce2af53a3ca1a6483afd9d85d5f95883"
+        "0x59ad00796f0f818a432b06bcb56ca6c521f992940613af1ad937036e74c210ed"
      deployerAddress:
+        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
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
    contract OptimismMintableERC20Factory (eth:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x2d6eed673d2bab5d76faa0267fc22e2e2bc709d60036b7a47290ed08a484a8d8"
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract Funki Multisig 1 (eth:0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x8F56a665c376A08b604DD32ee6E88667A6093172) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
+        "0xb5cdeba050b0d5fed747efec2a9d555a5ed7bb2ec4261d47d68083a1bbe20e11"
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
+        "0xe038348a5096e5fabd6264cc71bf88fecdd70c4a0e6c891d657ad0ce2e952342"
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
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
    contract DelayedWETH (eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0xfff6f4cca21febd4323222e2ca87ec8b78edfdeeca942468fbf331e537815484"
+        "0x0ff57b11f921eb29db4d3b273ab033070ae9174080c23113e8c195fe4c1e3414"
      deployerAddress:
+        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
    }
```

```diff
    contract PreimageOracle (eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      sourceHashes.0:
-        "0xda65cfcdd58c88318ad76812d92be7f0d10716f389549846646b82ceecf47b2b"
+        "0xe733f5a1f3831fa47d6ab551d4b193ebceb5755015ee83bc0ab0de7d9ff2f3be"
      deployerAddress:
+        "eth:0x6f19ac9A502263D0e6b3f8B5d5C328d4FE4e35c6"
    }
```

```diff
    contract L1StandardBridge (eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
+        "0xb10826d619883150b87a259a32e62c5e0b477760d05f8bb62024341d936d808f"
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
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
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x7f307d6191215a72b6c24c01b3c2fc87c84f7fb346790132e58736caa2d1dd14"
+        "0x1980306d226136cbad2449a2c202c25d6c85457e35b935b96acd59ad61c467ce"
      deployerAddress:
+        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
    }
```

```diff
    contract ProxyAdmin (eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xf2ca03f1fb80fdb3c1281ea41b46245c8e6811a03a9ad7129f60cfedaac0e231"
+        "0x3feba5261e7726ef0e8bc64a2e9327ac4ac41c7afe345a88a73dd97449d6aaf0"
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract AnchorStateRegistry (eth:0xd8BF71F492B9dBE2B97EB05098288e98bd41D3a3) [opstack/AnchorStateRegistry] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      sourceHashes.1:
-        "0x6ceb1548721dae770e84e1c1059e5415381a07285cd687fdb032aa2d320e1f20"
+        "0xf7ae1985b2a40f10b5be04fbc92266dbdb96eb67b632f0d85280d1c122f74c02"
      deployerAddress:
+        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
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
    contract DataAvailabilityChallenge (eth:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD) [opstack/DataAvailabilityChallenge] {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      sourceHashes.1:
-        "0x61fee1dc963816dc535a7c3634947d11e5adf660665a8996c384ba8d74c0aab2"
+        "0x792536105c65a74aae9d01d4b764d7213c3394dccdc68e3a63a4597af1653a69"
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

Generated with discovered.json: 0x93e36fc90accd13c281770a51549441d163ba9a4

# Diff at Tue, 05 May 2026 15:19:39 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c30884758a8f4ef4178d2eb572fb25911670bcff block: 1774433174
- current timestamp: 1777994313

## Description

Optimism Security Council (`eth:0xc2819DC7...`) — member 12 swap: `0x92827223` → `0xcbC7dCeb`. Shared multisig (referenced by multiple Superchain projects).

## Watched changes

```diff
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      values.$members.12:
-        "eth:0x92827223f6b397CE9F208eE352bacA710765cACb"
+        "eth:0xcbC7dCeb857F0b25523618cCa0A03c419a6d7eA6"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1774433174 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      deployerAddress:
-        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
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
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      deployerAddress:
-        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract Funki Multisig 2 (eth:0x3D389212A78FD7D4600C9483470e59630C293416) {
    +++ description: None
      deployerAddress:
-        "eth:0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B"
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
    contract AddressManager (eth:0x5a4ebF927338EA6af377caEee99C85088908f57D) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
-        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
-        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract MIPS (eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      deployerAddress:
-        "eth:0x4cDdf5108EE9392743b45307757a807D397c1EfF"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x695F652b03470F396789cF007278F922e1726B94) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
-        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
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
    contract OptimismMintableERC20Factory (eth:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
-        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract Funki Multisig 1 (eth:0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) {
    +++ description: None
      deployerAddress:
-        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x8F56a665c376A08b604DD32ee6E88667A6093172) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
-        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
-        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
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
    contract DelayedWETH (eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
-        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
    }
```

```diff
    contract PreimageOracle (eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      deployerAddress:
-        "eth:0x6f19ac9A502263D0e6b3f8B5d5C328d4FE4e35c6"
    }
```

```diff
    contract L1StandardBridge (eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
-        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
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
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      deployerAddress:
-        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
-        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
    }
```

```diff
    contract ProxyAdmin (eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957) {
    +++ description: None
      deployerAddress:
-        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
-        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract AnchorStateRegistry (eth:0xd8BF71F492B9dBE2B97EB05098288e98bd41D3a3) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      deployerAddress:
-        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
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
    contract DataAvailabilityChallenge (eth:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      deployerAddress:
-        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

Generated with discovered.json: 0xcf0e93d08cf4956aab2650ffe1328cb4f12a2669

# Diff at Tue, 05 May 2026 10:22:12 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1774433174
- current timestamp: 1774433174

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1774433174 (main branch discovery), not current.

```diff
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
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
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
      deployerAddress:
+        "eth:0x25BdF215CA623A02622843abE38363FfdB3E79A9"
    }
```

```diff
    contract Funki Multisig 2 (eth:0x3D389212A78FD7D4600C9483470e59630C293416) {
    +++ description: None
      deployerAddress:
+        "eth:0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B"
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
    contract AddressManager (eth:0x5a4ebF927338EA6af377caEee99C85088908f57D) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract MIPS (eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      deployerAddress:
+        "eth:0x4cDdf5108EE9392743b45307757a807D397c1EfF"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x695F652b03470F396789cF007278F922e1726B94) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
+        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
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
    contract OptimismMintableERC20Factory (eth:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract Funki Multisig 1 (eth:0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) {
    +++ description: None
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x8F56a665c376A08b604DD32ee6E88667A6093172) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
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
    contract DelayedWETH (eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
+        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
    }
```

```diff
    contract PreimageOracle (eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      deployerAddress:
+        "eth:0x6f19ac9A502263D0e6b3f8B5d5C328d4FE4e35c6"
    }
```

```diff
    contract L1StandardBridge (eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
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
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      deployerAddress:
+        "eth:0xad70Ad7Ac30Cee75EB9638D377EACD8DfDfE0C3c"
    }
```

```diff
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
+        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
    }
```

```diff
    contract ProxyAdmin (eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957) {
    +++ description: None
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract AnchorStateRegistry (eth:0xd8BF71F492B9dBE2B97EB05098288e98bd41D3a3) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      deployerAddress:
+        "eth:0x6508361F2e815432FAEE7931F2423c6A224f066c"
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
    contract DataAvailabilityChallenge (eth:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      deployerAddress:
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

Generated with discovered.json: 0x30d5e8784b693fc5e59f0b34459526cf409d2ef5

# Diff at Wed, 25 Mar 2026 10:07:18 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5f335de80b3c24849b3bcc1271bae84dc6e931f7 block: 1772198384
- current timestamp: 1774433174

## Description

Three signers of the shared OpFoundation multisigs (OpFoundationUpgradeSafe) were rotated. The old signer at position 0 was a GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64) which was replaced by a new EOA.

## Watched changes

```diff
-   Status: DELETED
    contract GnosisSafe (eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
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

## Source code changes

```diff
.../GnosisSafe/GnosisSafe.sol => /dev/null         | 953 ---------------------
 .../GnosisSafe/GnosisSafeProxy.p.sol => /dev/null  |  35 -
 2 files changed, 988 deletions(-)
```

Generated with discovered.json: 0x46fc1ea60f75b3db928cb0862327db030c6f60ec

# Diff at Fri, 27 Feb 2026 13:21:04 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@17ff9ba367ef55b34e16f082bde7902f4760911e block: 1769272331
- current timestamp: 1772198384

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

Generated with discovered.json: 0x15b4a0fb7634f2925855a504b79f1815f00268da

# Diff at Fri, 13 Feb 2026 11:33:10 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@55ab80636f1e0c000e757a7a146f11035a19e9c0 block: 1769272331
- current timestamp: 1769272331

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769272331 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) {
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

Generated with discovered.json: 0xfd528cff3390de9f2ad4cd4a1b2bc4c801f0b7b9

# Diff at Mon, 26 Jan 2026 09:08:12 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@ac37c78dd7a10d019f852f76f0bb7435768a0edc block: 1766048122
- current timestamp: 1769272331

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
.../src/projects/funki/.flat/SaferSafes.sol        | 3535 ++++++++++++++++++++
 1 file changed, 3535 insertions(+)
```

Generated with discovered.json: 0x8f3341ae4db8590797c57ea45d86d251a4181505

# Diff at Thu, 18 Dec 2025 08:56:48 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6cd29a835d734750c830e20a8c0a6b2f1cef086b block: 1765550486
- current timestamp: 1766048122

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

Generated with discovered.json: 0x87c9fa81b1cc214d5d800aab5f3be82f93cfc135

# Diff at Fri, 12 Dec 2025 16:19:53 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d2235ef7f5c90cb4a3a617fea7d52a655dc22fa1 block: 1764757484
- current timestamp: 1765550486

## Description

Added game 42 to template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1764757484 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98) {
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

Generated with discovered.json: 0x9a5bc2b226354df1d6265cbee47d8c8c14c6e805

# Diff at Fri, 28 Nov 2025 09:53:23 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@10f814ec1e4e08d34183a00c458ece2b8605dede block: 1743924503
- current timestamp: 1764323514

## Description

Jovian upgrade.

## Watched changes

```diff
    EOA  (eth:0x0B3476949e1C82160575295f58720E16EeD2BF7b) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb","role":".challenger"}
      receivedPermissions.1.role:
-        ".CHALLENGER"
+        ".challenger"
      receivedPermissions.1.from:
-        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "eth:0x695F652b03470F396789cF007278F922e1726B94"
    }
```

```diff
-   Status: DELETED
    contract L2OutputOracle (eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
    contract OptimismPortal2 (eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      name:
-        "OptimismPortal"
+        "OptimismPortal2"
      template:
-        "opstack/OptimismPortal"
+        "opstack/OptimismPortal2"
      sourceHashes.1:
-        "0x025eaa1cbd7fa48ee7b33fc45374ef90b0676ec3a15bd7224a4cb394cc343b7d"
+        "0x41be46bdb67af1b7af90e1bd70a1fcd31a3352282beb83b846a5189675c37ac1"
      description:
-        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
+        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame."
      values.$implementation:
-        "eth:0x90b82d6EFBA56Dcc0f1B55B8d50952c2eB9640e0"
+        "eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"
      values.$pastUpgrades.1:
+        ["2025-11-26T02:51:59.000Z","0xb5d4847ed89e5395e3b7cf0cca775ccbe084de9d7cf2b9d2901f8c318fde5bfd",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.2:
+        ["2025-11-26T02:51:59.000Z","0xb5d4847ed89e5395e3b7cf0cca775ccbe084de9d7cf2b9d2901f8c318fde5bfd",["eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"]]
      values.$upgradeCount:
-        1
+        3
      values.guardian:
-        "eth:0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.l2Oracle:
-        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
      values.superchainConfig:
-        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.version:
-        "2.8.1-beta.1"
+        "3.10.0"
      values.disputeGameFactory:
+        "eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98"
      values.disputeGameFinalityDelaySeconds:
+        302400
      values.proofMaturityDelaySeconds:
+        604800
      values.RespectedGameString:
+        "PermissionedDisputeGame"
+++ severity: HIGH
      values.respectedGameType:
+        1
      values.respectedGameTypeUpdatedAt:
+        1764125519
      implementationNames.eth:0x90b82d6EFBA56Dcc0f1B55B8d50952c2eB9640e0:
-        "OptimismPortal"
      implementationNames.eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B:
+        "OptimismPortal2"
      fieldMeta:
+        {"respectedGameType":{"severity":"HIGH"},"paused":{"severity":"HIGH","description":"Whether the contract is paused or not. Determined by the SuperchainConfig contract PAUSED_SLOT. Here it pauses withdrawals. If this is paused, also the L1CrossDomainMessenger and ERC-20, ERC-721 deposits are paused."}}
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"0":"FaultDisputeGame","1":"PermissionedDisputeGame","1337":"KailuaGame"}}]
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$implementation:
-        "eth:0x459FdC15D88f9bD6AD7B547ef7F4542330a0BBce"
+        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
      values.$pastUpgrades.1:
+        ["2025-11-26T02:51:59.000Z","0xb5d4847ed89e5395e3b7cf0cca775ccbe084de9d7cf2b9d2901f8c318fde5bfd",["eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.eth:0x459FdC15D88f9bD6AD7B547ef7F4542330a0BBce:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract Funki Multisig 1 (eth:0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) {
    +++ description: None
      receivedPermissions.1.description:
+        "can pull funds from the contract in case of emergency."
      receivedPermissions.1.via:
-        [{"address":"eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]
      receivedPermissions.1.role:
-        "admin"
+        ".owner"
      receivedPermissions.1.from:
-        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530"
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.6:
+        {"permission":"upgrade","from":"eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530","role":"admin","via":[{"address":"eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","from":"eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98","role":"admin","via":[{"address":"eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}
      receivedPermissions.8.from:
-        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0xd8BF71F492B9dBE2B97EB05098288e98bd41D3a3"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x8F56a665c376A08b604DD32ee6E88667A6093172) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x4d4c8988a076d9b4f8e7056a3223ce908cacc5888a54ae3940f1c8d7b7aae742"
+        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
      values.$implementation:
-        "eth:0x96f41d8f175F7907Afa78C565f564C9114C9Bd20"
+        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
      values.$pastUpgrades.1:
+        ["2025-11-26T02:51:59.000Z","0xb5d4847ed89e5395e3b7cf0cca775ccbe084de9d7cf2b9d2901f8c318fde5bfd",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.2:
+        ["2025-11-26T02:51:59.000Z","0xb5d4847ed89e5395e3b7cf0cca775ccbe084de9d7cf2b9d2901f8c318fde5bfd",["eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]]
      values.$upgradeCount:
-        1
+        3
      values.superchainConfig:
-        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.systemConfig:
-        "eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
      values.version:
-        "2.4.0"
+        "2.3.0"
      implementationNames.eth:0x96f41d8f175F7907Afa78C565f564C9114C9Bd20:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x56b8df1d0d704ad119f31879a8c1446528dbdc9130c3442ae76a2991ca1df17a"
+        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
      values.$implementation:
-        "eth:0x5E739e53106a0d1516196aa9E8EE402CaCC7B768"
+        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      values.$pastUpgrades.1:
+        ["2025-11-26T02:51:59.000Z","0xb5d4847ed89e5395e3b7cf0cca775ccbe084de9d7cf2b9d2901f8c318fde5bfd",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.2:
+        ["2025-11-26T02:51:59.000Z","0xb5d4847ed89e5395e3b7cf0cca775ccbe084de9d7cf2b9d2901f8c318fde5bfd",["eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"]]
      values.$upgradeCount:
-        1
+        3
      values.superchainConfig:
-        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.version:
-        "2.1.1+beta.1"
+        "2.1.0"
      implementationNames.eth:0x5E739e53106a0d1516196aa9E8EE402CaCC7B768:
-        "L1ERC721Bridge"
      implementationNames.eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (eth:0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"propose","from":"eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb","role":".proposer"}
      receivedPermissions.1.role:
-        ".PROPOSER"
+        ".proposer"
      receivedPermissions.1.from:
-        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "eth:0x695F652b03470F396789cF007278F922e1726B94"
    }
```

```diff
    contract L1StandardBridge (eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xe3ebd11527e7e2cc700c4894d46405fa80fdd55e1f6074a122818a25141db5f2"
+        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
      values.$implementation:
-        "eth:0x64F1e21412f61e9Ceda3b65FcFC5A4739c7eBBeE"
+        "eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
      values.superchainConfig:
-        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.systemConfig:
-        "eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
      values.version:
-        "2.2.0"
+        "2.1.0"
      implementationNames.eth:0x64F1e21412f61e9Ceda3b65FcFC5A4739c7eBBeE:
-        "L1StandardBridge"
      implementationNames.eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF:
+        "L1StandardBridge"
    }
```

```diff
    contract ProxyAdmin (eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957) {
    +++ description: None
      directlyReceivedPermissions.1:
-        {"permission":"upgrade","from":"eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb","role":"admin"}
      directlyReceivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530","role":"admin"}
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98","role":"admin"}
      directlyReceivedPermissions.8.from:
-        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0xd8BF71F492B9dBE2B97EB05098288e98bd41D3a3"
    }
```

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x37e4bc420a724954556b571c6d8bc8c72d7c7f2b6c48465c65d895e51d5bbc10"
+        "0xf2ca03f1fb80fdb3c1281ea41b46245c8e6811a03a9ad7129f60cfedaac0e231"
      values.$implementation:
-        "eth:0xaE0CdC4960335A99D833d0c7Ae99b3ae0fa3c20C"
+        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.$pastUpgrades.1:
+        ["2025-11-26T02:51:59.000Z","0xb5d4847ed89e5395e3b7cf0cca775ccbe084de9d7cf2b9d2901f8c318fde5bfd",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.2:
+        ["2025-11-26T02:51:59.000Z","0xb5d4847ed89e5395e3b7cf0cca775ccbe084de9d7cf2b9d2901f8c318fde5bfd",["eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]]
      values.$upgradeCount:
-        1
+        3
      values.basefeeScalar:
-        2269
+        1
      values.blobbasefeeScalar:
-        0
+        1
      values.disputeGameFactory:
-        "eth:0x2Dc9d2Cb1Ba0b8A46AE252ab4FBE1ad5C5c3B795"
+        "eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98"
      values.version:
-        "2.3.0-beta.2"
+        "2.3.0"
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
+        0
      values.eip1559Elasticity:
+        0
      implementationNames.eth:0xaE0CdC4960335A99D833d0c7Ae99b3ae0fa3c20C:
-        "SystemConfig"
      implementationNames.eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
+        "SystemConfig"
    }
```

```diff
-   Status: DELETED
    contract SuperchainConfig (eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract LivenessModule (eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748)
    +++ description: used to remove members inactive for 3mo 8d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
```

```diff
+   Status: CREATED
    contract Optimism Guardian Multisig (eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LivenessGuard (eth:0x24424336F04440b1c28685a38303aC33C9D14a25)
    +++ description: Modular contract to be used together with the LivenessModule. Tracks liveness / activity of Safe owners.
```

```diff
+   Status: CREATED
    contract GnosisSafe (eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdmin (eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdminOwner (eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x5fE03a12C1236F9C22Cb6479778DDAa4bce6299C)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x695F652b03470F396789cF007278F922e1726B94)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract DeputyPauseModule (eth:0x76fC2F971FB355D0453cF9F64d3F9E4f640E1754)
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 if set as its Safe module.
```

```diff
+   Status: CREATED
    contract OpFoundationUpgradeSafe (eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages individual pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3 months if left untouched.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x97E417DC6f93adBe742733095C16FFE91B9d7530)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x9c065e11870B891D214Bc2Da7EF1f9DDFA1BE277)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract Optimism Security Council (eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (eth:0xc371fD8C4AB7F585BDCA7aA19c2A680a70920c98)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0xd8BF71F492B9dBE2B97EB05098288e98bd41D3a3)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract AddressManager (eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

## Source code changes

```diff
...0x5a4ebF927338EA6af377caEee99C85088908f57D.sol} |    0
 ...:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F.sol |  152 +
 .../AnchorStateRegistry/AnchorStateRegistry.sol    |  448 +++
 .../AnchorStateRegistry}/Proxy.p.sol               |    0
 .../funki/.flat/DelayedWETH/DelayedWETH.sol        |  651 ++++
 .../DelayedWETH}/Proxy.p.sol                       |    0
 .../src/projects/funki/.flat/DeputyPauseModule.sol | 1305 +++++++
 .../DisputeGameFactory/DisputeGameFactory.sol      | 1550 ++++++++
 .../funki/.flat/DisputeGameFactory/Proxy.p.sol     |  200 +
 .../projects/funki/.flat/GnosisSafe/GnosisSafe.sol |  953 +++++
 .../funki/.flat/GnosisSafe/GnosisSafeProxy.p.sol   |   35 +
 .../L1CrossDomainMessenger.sol                     |  296 +-
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  185 +-
 .../L1StandardBridge/L1StandardBridge.sol          |  303 +-
 .../L2OutputOracle/L2OutputOracle.sol => /dev/null |  679 ----
 .../src/projects/funki/.flat/LivenessGuard.sol     |  582 +++
 .../src/projects/funki/.flat/LivenessModule.sol    |  258 ++
 /dev/null => ./src/projects/funki/.flat/MIPS.sol   | 1717 +++++++++
 .../.flat/OpFoundationUpgradeSafe/GnosisSafe.sol   |  953 +++++
 .../OpFoundationUpgradeSafe/GnosisSafeProxy.p.sol  |   35 +
 .../Optimism Guardian Multisig/GnosisSafe.sol      |  953 +++++
 .../GnosisSafeProxy.p.sol                          |   35 +
 .../.flat/Optimism Security Council/GnosisSafe.sol |  953 +++++
 .../GnosisSafeProxy.p.sol                          |   35 +
 .../OptimismPortal2/OptimismPortal2.sol}           |  832 ++--
 .../funki/.flat/OptimismPortal2/Proxy.p.sol        |  200 +
 .../funki/.flat/PermissionedDisputeGame.sol        | 4036 ++++++++++++++++++++
 .../src/projects/funki/.flat/PreimageOracle.sol    | 1353 +++++++
 .../SuperchainConfig/SuperchainConfig.sol          |  467 ++-
 .../projects/funki/.flat/SuperchainProxyAdmin.sol  |  298 ++
 .../.flat/SuperchainProxyAdminOwner/GnosisSafe.sol |  953 +++++
 .../GnosisSafeProxy.p.sol                          |   35 +
 .../SystemConfig/SystemConfig.sol                  |   56 +-
 33 files changed, 18579 insertions(+), 1929 deletions(-)
```

Generated with discovered.json: 0x13ef917e29ed8b19aac2acb0d06f335803139b09

# Diff at Tue, 04 Nov 2025 11:32:44 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1743924503
- current timestamp: 1743924503

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1743924503 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x8594410431f0c8cc86d641b9954c3ad91e81fecc79f25ec8d62b294c44201533"
+        "0x37e4bc420a724954556b571c6d8bc8c72d7c7f2b6c48465c65d895e51d5bbc10"
    }
```

Generated with discovered.json: 0x6dd41b207b3f5c265a9c7bcb10ae84f84291aee1

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x254b9dc04dc23f7fc9d05114653b46d789a8e105

# Diff at Mon, 14 Jul 2025 12:45:07 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22208380
- current block number: 22208380

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208380 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    EOA  (0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077) {
    +++ description: None
      address:
-        "0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077"
+        "eth:0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077"
    }
```

```diff
    EOA  (0x0B3476949e1C82160575295f58720E16EeD2BF7b) {
    +++ description: None
      address:
-        "0x0B3476949e1C82160575295f58720E16EeD2BF7b"
+        "eth:0x0B3476949e1C82160575295f58720E16EeD2BF7b"
    }
```

```diff
    contract L2OutputOracle (0x1A9aE6486caEc0504657351ac473B3dF8A1367cb) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
      values.$admin:
-        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      values.$implementation:
-        "0xA3facd35d9a0BD9Df1603E00F10D7b0f9Ee5f587"
+        "eth:0xA3facd35d9a0BD9Df1603E00F10D7b0f9Ee5f587"
      values.$pastUpgrades.0.2.0:
-        "0xA3facd35d9a0BD9Df1603E00F10D7b0f9Ee5f587"
+        "eth:0xA3facd35d9a0BD9Df1603E00F10D7b0f9Ee5f587"
      values.$pastUpgrades.1.2.0:
-        "0xA9D78F579f1B30194F3c2Ca1987A9B91A33BDF08"
+        "eth:0xA9D78F579f1B30194F3c2Ca1987A9B91A33BDF08"
      values.$pastUpgrades.2.2.0:
-        "0xA3facd35d9a0BD9Df1603E00F10D7b0f9Ee5f587"
+        "eth:0xA3facd35d9a0BD9Df1603E00F10D7b0f9Ee5f587"
+++ severity: HIGH
      values.challenger:
-        "0x0B3476949e1C82160575295f58720E16EeD2BF7b"
+        "eth:0x0B3476949e1C82160575295f58720E16EeD2BF7b"
      values.CHALLENGER:
-        "0x0B3476949e1C82160575295f58720E16EeD2BF7b"
+        "eth:0x0B3476949e1C82160575295f58720E16EeD2BF7b"
+++ severity: HIGH
      values.proposer:
-        "0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E"
+        "eth:0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E"
      values.PROPOSER:
-        "0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E"
+        "eth:0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E"
      implementationNames.0x1A9aE6486caEc0504657351ac473B3dF8A1367cb:
-        "Proxy"
      implementationNames.0xA3facd35d9a0BD9Df1603E00F10D7b0f9Ee5f587:
-        "L2OutputOracle"
      implementationNames.eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb:
+        "Proxy"
      implementationNames.eth:0xA3facd35d9a0BD9Df1603E00F10D7b0f9Ee5f587:
+        "L2OutputOracle"
    }
```

```diff
    contract Funki Multisig 2 (0x3D389212A78FD7D4600C9483470e59630C293416) {
    +++ description: None
      address:
-        "0x3D389212A78FD7D4600C9483470e59630C293416"
+        "eth:0x3D389212A78FD7D4600C9483470e59630C293416"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
+        "eth:0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
      values.$members.1:
-        "0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
+        "eth:0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
      values.$members.2:
-        "0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
+        "eth:0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
      values.$members.3:
-        "0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B"
+        "eth:0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B"
      implementationNames.0x3D389212A78FD7D4600C9483470e59630C293416:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0x3D389212A78FD7D4600C9483470e59630C293416:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    EOA  (0x4712454AddDbAbACaAb84916546899CA9690A6fF) {
    +++ description: None
      address:
-        "0x4712454AddDbAbACaAb84916546899CA9690A6fF"
+        "eth:0x4712454AddDbAbACaAb84916546899CA9690A6fF"
    }
```

```diff
    contract AddressManager (0x5a4ebF927338EA6af377caEee99C85088908f57D) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x5a4ebF927338EA6af377caEee99C85088908f57D"
+        "eth:0x5a4ebF927338EA6af377caEee99C85088908f57D"
      values.owner:
-        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      implementationNames.0x5a4ebF927338EA6af377caEee99C85088908f57D:
-        "AddressManager"
      implementationNames.eth:0x5a4ebF927338EA6af377caEee99C85088908f57D:
+        "AddressManager"
    }
```

```diff
    contract OptimismPortal (0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
+        "eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
      values.$admin:
-        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      values.$implementation:
-        "0x90b82d6EFBA56Dcc0f1B55B8d50952c2eB9640e0"
+        "eth:0x90b82d6EFBA56Dcc0f1B55B8d50952c2eB9640e0"
      values.$pastUpgrades.0.2.0:
-        "0x90b82d6EFBA56Dcc0f1B55B8d50952c2eB9640e0"
+        "eth:0x90b82d6EFBA56Dcc0f1B55B8d50952c2eB9640e0"
      values.guardian:
-        "0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077"
+        "eth:0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077"
      values.l2Oracle:
-        "0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
      values.systemConfig:
-        "0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
+        "eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
      implementationNames.0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22:
-        "Proxy"
      implementationNames.0x90b82d6EFBA56Dcc0f1B55B8d50952c2eB9640e0:
-        "OptimismPortal"
      implementationNames.eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22:
+        "Proxy"
      implementationNames.eth:0x90b82d6EFBA56Dcc0f1B55B8d50952c2eB9640e0:
+        "OptimismPortal"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
+        "eth:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
      values.$admin:
-        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      values.$implementation:
-        "0x459FdC15D88f9bD6AD7B547ef7F4542330a0BBce"
+        "eth:0x459FdC15D88f9bD6AD7B547ef7F4542330a0BBce"
      values.$pastUpgrades.0.2.0:
-        "0x459FdC15D88f9bD6AD7B547ef7F4542330a0BBce"
+        "eth:0x459FdC15D88f9bD6AD7B547ef7F4542330a0BBce"
      values.bridge:
-        "0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
+        "eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
      values.BRIDGE:
-        "0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
+        "eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
      implementationNames.0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4:
-        "Proxy"
      implementationNames.0x459FdC15D88f9bD6AD7B547ef7F4542330a0BBce:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4:
+        "Proxy"
      implementationNames.eth:0x459FdC15D88f9bD6AD7B547ef7F4542330a0BBce:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract Funki Multisig 1 (0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) {
    +++ description: None
      address:
-        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
+        "eth:0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
+        "eth:0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
      values.$members.1:
-        "0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
+        "eth:0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
      values.$members.2:
-        "0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
+        "eth:0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
      values.$members.3:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
      implementationNames.0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract L1CrossDomainMessenger (0x8F56a665c376A08b604DD32ee6E88667A6093172) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x8F56a665c376A08b604DD32ee6E88667A6093172"
+        "eth:0x8F56a665c376A08b604DD32ee6E88667A6093172"
      values.$admin:
-        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      values.$implementation:
-        "0x96f41d8f175F7907Afa78C565f564C9114C9Bd20"
+        "eth:0x96f41d8f175F7907Afa78C565f564C9114C9Bd20"
      values.$pastUpgrades.0.2.0:
-        "0x96f41d8f175F7907Afa78C565f564C9114C9Bd20"
+        "eth:0x96f41d8f175F7907Afa78C565f564C9114C9Bd20"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
+        "eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
      values.PORTAL:
-        "0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
+        "eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
      values.ResolvedDelegateProxy_addressManager:
-        "0x5a4ebF927338EA6af377caEee99C85088908f57D"
+        "eth:0x5a4ebF927338EA6af377caEee99C85088908f57D"
      values.superchainConfig:
-        "0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
      values.systemConfig:
-        "0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
+        "eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
      implementationNames.0x8F56a665c376A08b604DD32ee6E88667A6093172:
-        "ResolvedDelegateProxy"
      implementationNames.0x96f41d8f175F7907Afa78C565f564C9114C9Bd20:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x8F56a665c376A08b604DD32ee6E88667A6093172:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x96f41d8f175F7907Afa78C565f564C9114C9Bd20:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract L1ERC721Bridge (0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
+        "eth:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
      values.$admin:
-        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      values.$implementation:
-        "0x5E739e53106a0d1516196aa9E8EE402CaCC7B768"
+        "eth:0x5E739e53106a0d1516196aa9E8EE402CaCC7B768"
      values.$pastUpgrades.0.2.0:
-        "0x5E739e53106a0d1516196aa9E8EE402CaCC7B768"
+        "eth:0x5E739e53106a0d1516196aa9E8EE402CaCC7B768"
      values.messenger:
-        "0x8F56a665c376A08b604DD32ee6E88667A6093172"
+        "eth:0x8F56a665c376A08b604DD32ee6E88667A6093172"
      values.MESSENGER:
-        "0x8F56a665c376A08b604DD32ee6E88667A6093172"
+        "eth:0x8F56a665c376A08b604DD32ee6E88667A6093172"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
      implementationNames.0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9:
-        "Proxy"
      implementationNames.0x5E739e53106a0d1516196aa9E8EE402CaCC7B768:
-        "L1ERC721Bridge"
      implementationNames.eth:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9:
+        "Proxy"
      implementationNames.eth:0x5E739e53106a0d1516196aa9E8EE402CaCC7B768:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E) {
    +++ description: None
      address:
-        "0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E"
+        "eth:0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E"
    }
```

```diff
    contract L1StandardBridge (0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
+        "eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
      values.$admin:
-        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      values.$implementation:
-        "0x64F1e21412f61e9Ceda3b65FcFC5A4739c7eBBeE"
+        "eth:0x64F1e21412f61e9Ceda3b65FcFC5A4739c7eBBeE"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x8F56a665c376A08b604DD32ee6E88667A6093172"
+        "eth:0x8F56a665c376A08b604DD32ee6E88667A6093172"
      values.MESSENGER:
-        "0x8F56a665c376A08b604DD32ee6E88667A6093172"
+        "eth:0x8F56a665c376A08b604DD32ee6E88667A6093172"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
      values.systemConfig:
-        "0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
+        "eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
      implementationNames.0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC:
-        "L1ChugSplashProxy"
      implementationNames.0x64F1e21412f61e9Ceda3b65FcFC5A4739c7eBBeE:
-        "L1StandardBridge"
      implementationNames.eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x64F1e21412f61e9Ceda3b65FcFC5A4739c7eBBeE:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0xa54e493641d097d164A6a2D8F9895303344d88A9) {
    +++ description: None
      address:
-        "0xa54e493641d097d164A6a2D8F9895303344d88A9"
+        "eth:0xa54e493641d097d164A6a2D8F9895303344d88A9"
    }
```

```diff
    EOA AltLayer 3 (0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7) {
    +++ description: None
      address:
-        "0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
+        "eth:0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
    }
```

```diff
    EOA AltLayer 1 (0xaC79765A73eB9dcBd3c427181E6819902AE25b48) {
    +++ description: None
      address:
-        "0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
+        "eth:0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
    }
```

```diff
    EOA AltLayer 2 (0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2) {
    +++ description: None
      address:
-        "0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
+        "eth:0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
    }
```

```diff
    EOA  (0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B) {
    +++ description: None
      address:
-        "0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B"
+        "eth:0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B"
    }
```

```diff
    contract ProxyAdmin (0xD069C4724f9bC15FA53b3b2516594512AEf8c957) {
    +++ description: None
      address:
-        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      values.addressManager:
-        "0x5a4ebF927338EA6af377caEee99C85088908f57D"
+        "eth:0x5a4ebF927338EA6af377caEee99C85088908f57D"
      values.owner:
-        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
+        "eth:0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
      implementationNames.0xD069C4724f9bC15FA53b3b2516594512AEf8c957:
-        "ProxyAdmin"
      implementationNames.eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957:
+        "ProxyAdmin"
    }
```

```diff
    contract SystemConfig (0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
+        "eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
      values.$admin:
-        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      values.$implementation:
-        "0xaE0CdC4960335A99D833d0c7Ae99b3ae0fa3c20C"
+        "eth:0xaE0CdC4960335A99D833d0c7Ae99b3ae0fa3c20C"
      values.$pastUpgrades.0.2.0:
-        "0xaE0CdC4960335A99D833d0c7Ae99b3ae0fa3c20C"
+        "eth:0xaE0CdC4960335A99D833d0c7Ae99b3ae0fa3c20C"
      values.batcherHash:
-        "0x4712454AddDbAbACaAb84916546899CA9690A6fF"
+        "eth:0x4712454AddDbAbACaAb84916546899CA9690A6fF"
      values.batchInbox:
-        "0xfF00000000000000000000000000000084BB84Bb"
+        "eth:0xfF00000000000000000000000000000084BB84Bb"
      values.disputeGameFactory:
-        "0x2Dc9d2Cb1Ba0b8A46AE252ab4FBE1ad5C5c3B795"
+        "eth:0x2Dc9d2Cb1Ba0b8A46AE252ab4FBE1ad5C5c3B795"
      values.gasPayingToken.addr_:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.l1CrossDomainMessenger:
-        "0x8F56a665c376A08b604DD32ee6E88667A6093172"
+        "eth:0x8F56a665c376A08b604DD32ee6E88667A6093172"
      values.l1ERC721Bridge:
-        "0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
+        "eth:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
      values.l1StandardBridge:
-        "0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
+        "eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
      values.optimismMintableERC20Factory:
-        "0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
+        "eth:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
      values.optimismPortal:
-        "0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
+        "eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
      values.owner:
-        "0x3D389212A78FD7D4600C9483470e59630C293416"
+        "eth:0x3D389212A78FD7D4600C9483470e59630C293416"
      values.sequencerInbox:
-        "0xfF00000000000000000000000000000084BB84Bb"
+        "eth:0xfF00000000000000000000000000000084BB84Bb"
      values.unsafeBlockSigner:
-        "0xa54e493641d097d164A6a2D8F9895303344d88A9"
+        "eth:0xa54e493641d097d164A6a2D8F9895303344d88A9"
      implementationNames.0xD39a6CcCFa23cb741bB530497e42EC337f1215a8:
-        "Proxy"
      implementationNames.0xaE0CdC4960335A99D833d0c7Ae99b3ae0fa3c20C:
-        "SystemConfig"
      implementationNames.eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8:
+        "Proxy"
      implementationNames.eth:0xaE0CdC4960335A99D833d0c7Ae99b3ae0fa3c20C:
+        "SystemConfig"
    }
```

```diff
    contract SuperchainConfig (0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
      values.$admin:
-        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      values.$implementation:
-        "0xeC74948302962a0AD10219768d1226019c58CA3C"
+        "eth:0xeC74948302962a0AD10219768d1226019c58CA3C"
      values.$pastUpgrades.0.2.0:
-        "0xeC74948302962a0AD10219768d1226019c58CA3C"
+        "eth:0xeC74948302962a0AD10219768d1226019c58CA3C"
      values.guardian:
-        "0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077"
+        "eth:0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077"
      implementationNames.0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2:
-        "Proxy"
      implementationNames.0xeC74948302962a0AD10219768d1226019c58CA3C:
-        "SuperchainConfig"
      implementationNames.eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2:
+        "Proxy"
      implementationNames.eth:0xeC74948302962a0AD10219768d1226019c58CA3C:
+        "SuperchainConfig"
    }
```

```diff
    EOA Funki (0xf0AE006C6f810831DA1d2A061288575fB5082144) {
    +++ description: None
      address:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "eth:0xf0AE006C6f810831DA1d2A061288575fB5082144"
    }
```

```diff
    contract DataAvailabilityChallenge (0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      address:
-        "0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
+        "eth:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
      values.$admin:
-        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      values.$implementation:
-        "0x951d813B1C700964a725C87F77c53aa696847F59"
+        "eth:0x951d813B1C700964a725C87F77c53aa696847F59"
      values.$pastUpgrades.0.2.0:
-        "0x951d813B1C700964a725C87F77c53aa696847F59"
+        "eth:0x951d813B1C700964a725C87F77c53aa696847F59"
      values.owner:
-        "0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B"
+        "eth:0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B"
      implementationNames.0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD:
-        "Proxy"
      implementationNames.0x951d813B1C700964a725C87F77c53aa696847F59:
-        "DataAvailabilityChallenge"
      implementationNames.eth:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD:
+        "Proxy"
      implementationNames.eth:0x951d813B1C700964a725C87F77c53aa696847F59:
+        "DataAvailabilityChallenge"
    }
```

```diff
    EOA  (0xfF00000000000000000000000000000084BB84Bb) {
    +++ description: None
      address:
-        "0xfF00000000000000000000000000000084BB84Bb"
+        "eth:0xfF00000000000000000000000000000084BB84Bb"
    }
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x1A9aE6486caEc0504657351ac473B3dF8A1367cb)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract Funki Multisig 2 (0x3D389212A78FD7D4600C9483470e59630C293416)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0x5a4ebF927338EA6af377caEee99C85088908f57D)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract Funki Multisig 1 (0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x8F56a665c376A08b604DD32ee6E88667A6093172)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xD069C4724f9bC15FA53b3b2516594512AEf8c957)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0xD39a6CcCFa23cb741bB530497e42EC337f1215a8)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract DataAvailabilityChallenge (0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD)
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
```

Generated with discovered.json: 0xf5c1fa2c5db4b25755fad8d0df0c45eaeaae0da8

# Diff at Mon, 14 Jul 2025 08:02:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22208380
- current block number: 22208380

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208380 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x1502892c5e09f3f3dc98c477efc60d48e5299ec5

# Diff at Fri, 04 Jul 2025 12:19:01 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22208380
- current block number: 22208380

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208380 (main branch discovery), not current.

```diff
    EOA  (0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
+        "eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
      receivedPermissions.1.from:
-        "ethereum:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
    }
```

```diff
    EOA  (0x0B3476949e1C82160575295f58720E16EeD2BF7b) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
      receivedPermissions.1.from:
-        "ethereum:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
    }
```

```diff
    contract Funki Multisig 2 (0x3D389212A78FD7D4600C9483470e59630C293416) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
+        "eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
    }
```

```diff
    EOA  (0x4712454AddDbAbACaAb84916546899CA9690A6fF) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
+        "eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
    }
```

```diff
    contract Funki Multisig 1 (0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      receivedPermissions.0.from:
-        "ethereum:0x5a4ebF927338EA6af377caEee99C85088908f57D"
+        "eth:0x5a4ebF927338EA6af377caEee99C85088908f57D"
      receivedPermissions.1.via.0.address:
-        "ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      receivedPermissions.1.from:
-        "ethereum:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
      receivedPermissions.2.via.0.address:
-        "ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      receivedPermissions.2.from:
-        "ethereum:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
+        "eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
      receivedPermissions.3.via.0.address:
-        "ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      receivedPermissions.3.from:
-        "ethereum:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
+        "eth:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
      receivedPermissions.4.via.0.address:
-        "ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      receivedPermissions.4.from:
-        "ethereum:0x8F56a665c376A08b604DD32ee6E88667A6093172"
+        "eth:0x8F56a665c376A08b604DD32ee6E88667A6093172"
      receivedPermissions.5.via.0.address:
-        "ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      receivedPermissions.5.from:
-        "ethereum:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
+        "eth:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
      receivedPermissions.6.via.0.address:
-        "ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      receivedPermissions.6.from:
-        "ethereum:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
+        "eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
      receivedPermissions.7.via.0.address:
-        "ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      receivedPermissions.7.from:
-        "ethereum:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
+        "eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
      receivedPermissions.8.via.0.address:
-        "ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      receivedPermissions.8.from:
-        "ethereum:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
      receivedPermissions.9.via.0.address:
-        "ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
      receivedPermissions.9.from:
-        "ethereum:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
+        "eth:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
+        "eth:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
    }
```

```diff
    EOA  (0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
      receivedPermissions.1.from:
-        "ethereum:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
    }
```

```diff
    EOA  (0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
+        "eth:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
    }
```

```diff
    contract ProxyAdmin (0xD069C4724f9bC15FA53b3b2516594512AEf8c957) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x5a4ebF927338EA6af377caEee99C85088908f57D"
+        "eth:0x5a4ebF927338EA6af377caEee99C85088908f57D"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "eth:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
+        "eth:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
+        "eth:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x8F56a665c376A08b604DD32ee6E88667A6093172"
+        "eth:0x8F56a665c376A08b604DD32ee6E88667A6093172"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
+        "eth:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
+        "eth:0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
+        "eth:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "eth:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
      directlyReceivedPermissions.9.from:
-        "ethereum:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
+        "eth:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
    }
```

Generated with discovered.json: 0xc9d4877353a8e7d0f37e0e643f0d7600d91a66d8

# Diff at Mon, 16 Jun 2025 08:42:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22208380
- current block number: 22208380

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208380 (main branch discovery), not current.

```diff
    contract Funki Multisig 1 (0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) {
    +++ description: None
      receivedPermissions.9:
+        {"permission":"upgrade","from":"ethereum:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8","role":"admin","via":[{"address":"ethereum:0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}
      receivedPermissions.8.from:
-        "ethereum:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
+        "ethereum:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
      receivedPermissions.7.from:
-        "ethereum:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "ethereum:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
      receivedPermissions.6.from:
-        "ethereum:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
+        "ethereum:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
      receivedPermissions.5.from:
-        "ethereum:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
+        "ethereum:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
      receivedPermissions.4.from:
-        "ethereum:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
+        "ethereum:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
      receivedPermissions.3.from:
-        "ethereum:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "ethereum:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
      receivedPermissions.2.from:
-        "ethereum:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
+        "ethereum:0x8F56a665c376A08b604DD32ee6E88667A6093172"
    }
```

```diff
    contract L1CrossDomainMessenger (0x8F56a665c376A08b604DD32ee6E88667A6093172) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
    }
```

```diff
    contract ProxyAdmin (0xD069C4724f9bC15FA53b3b2516594512AEf8c957) {
    +++ description: None
      directlyReceivedPermissions.9:
+        {"permission":"upgrade","from":"ethereum:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8","role":"admin"}
      directlyReceivedPermissions.8.from:
-        "ethereum:0xD39a6CcCFa23cb741bB530497e42EC337f1215a8"
+        "ethereum:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2"
+        "ethereum:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4"
+        "ethereum:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD"
+        "ethereum:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22"
+        "ethereum:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x1A9aE6486caEc0504657351ac473B3dF8A1367cb"
+        "ethereum:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9"
+        "ethereum:0x8F56a665c376A08b604DD32ee6E88667A6093172"
    }
```

Generated with discovered.json: 0x0d8285302c38faa614b30312287b3472698dfe58

# Diff at Fri, 30 May 2025 06:58:50 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22208380
- current block number: 22208380

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208380 (main branch discovery), not current.

```diff
    contract SystemConfig (0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0x49417c1f4e32fcf61d9943485970e9b969cb08aa

# Diff at Fri, 23 May 2025 09:40:56 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22208380
- current block number: 22208380

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208380 (main branch discovery), not current.

```diff
    EOA  (0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077) {
    +++ description: None
      receivedPermissions.1.role:
+        ".guardian"
      receivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    EOA  (0x0B3476949e1C82160575295f58720E16EeD2BF7b) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"challenge","from":"0x1A9aE6486caEc0504657351ac473B3dF8A1367cb","role":".CHALLENGER"}
      receivedPermissions.0.role:
+        ".challenger"
    }
```

```diff
    contract Funki Multisig 2 (0x3D389212A78FD7D4600C9483470e59630C293416) {
    +++ description: None
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x4712454AddDbAbACaAb84916546899CA9690A6fF) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract Funki Multisig 1 (0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) {
    +++ description: None
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.role:
+        ".$admin"
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0x1A9aE6486caEc0504657351ac473B3dF8A1367cb","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    EOA  (0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B) {
    +++ description: None
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract ProxyAdmin (0xD069C4724f9bC15FA53b3b2516594512AEf8c957) {
    +++ description: None
      directlyReceivedPermissions.8.role:
+        "admin"
      directlyReceivedPermissions.7.role:
+        "admin"
      directlyReceivedPermissions.6.role:
+        "admin"
      directlyReceivedPermissions.5.role:
+        "admin"
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0xd529ad03cd26e11a684896ba9f915ebe4f0ce3ac

# Diff at Tue, 29 Apr 2025 08:19:03 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22208380
- current block number: 22208380

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208380 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x1A9aE6486caEc0504657351ac473B3dF8A1367cb) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x0B3476949e1C82160575295f58720E16EeD2BF7b","via":[]},{"permission":"propose","to":"0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E","via":[]},{"permission":"upgrade","to":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}]
    }
```

```diff
    contract AddressManager (0x5a4ebF927338EA6af377caEee99C85088908f57D) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD","description":"set and change address mappings.","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}]
    }
```

```diff
    contract OptimismPortal (0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077","via":[]},{"permission":"upgrade","to":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}]
    }
```

```diff
    contract L1StandardBridge (0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}]
    }
```

```diff
    contract SystemConfig (0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x3D389212A78FD7D4600C9483470e59630C293416","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x4712454AddDbAbACaAb84916546899CA9690A6fF","via":[]},{"permission":"upgrade","to":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}]
    }
```

```diff
    contract SuperchainConfig (0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077","via":[]},{"permission":"upgrade","to":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}]
    }
```

```diff
    contract DataAvailabilityChallenge (0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      issuedPermissions:
-        [{"permission":"interact","to":"0xc0CE2761d5cC92d25dB6ccD95e4b9483eD22D11B","description":"can upgrade the parameters of DA challenges like the bond size or refund percentages, potentially making challenges infeasable or insecure.","via":[]},{"permission":"upgrade","to":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}]
    }
```

Generated with discovered.json: 0xcc8389bac96d0ee1c7c30328a9616e3690c2b8b4

# Diff at Sun, 06 Apr 2025 08:20:46 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@02dea11f7707601873600e275c4e2b7792c1a190 block: 22194762
- current block number: 22208380

## Description

Operators change, no change to implementations.

## Watched changes

```diff
    contract L2OutputOracle (0x1A9aE6486caEc0504657351ac473B3dF8A1367cb) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.permission:
-        "propose"
+        "upgrade"
      issuedPermissions.2.to:
-        "0x7a7690bBAb496537Ac59B45B4c59d789233BcA16"
+        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
      issuedPermissions.2.via.0:
+        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.1.to:
-        "0x9f8b2470ffECbca2FFda20B9e10f6a12F33BC2Ce"
+        "0x0B3476949e1C82160575295f58720E16EeD2BF7b"
      issuedPermissions.0.permission:
-        "upgrade"
+        "propose"
      issuedPermissions.0.to:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E"
      issuedPermissions.0.via.1:
-        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.0.via.0:
-        {"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}
      values.$pastUpgrades.2:
+        ["2025-04-05T13:02:59.000Z","0x36b019357e2b55f4676855c5ae23f1e9d02c42fd9e01bbe2873f51be02ec3b8f",["0xA3facd35d9a0BD9Df1603E00F10D7b0f9Ee5f587"]]
      values.$pastUpgrades.1:
+        ["2024-07-17T10:46:23.000Z","0x3dc0389b8d624e6c853fcbcba1321b88a48cefdcf2000af75c986263414c312d",["0xA3facd35d9a0BD9Df1603E00F10D7b0f9Ee5f587"]]
      values.$pastUpgrades.0.2:
-        "2024-07-17T10:46:23.000Z"
+        ["0xA9D78F579f1B30194F3c2Ca1987A9B91A33BDF08"]
      values.$pastUpgrades.0.1:
-        "0x3dc0389b8d624e6c853fcbcba1321b88a48cefdcf2000af75c986263414c312d"
+        "0xe6eedfdce548f3eaa2abd10d1d2195d00cc231b28017490753ea5739bc26bdca"
      values.$pastUpgrades.0.0:
-        ["0xA3facd35d9a0BD9Df1603E00F10D7b0f9Ee5f587"]
+        "2025-04-05T12:57:35.000Z"
      values.$upgradeCount:
-        1
+        3
+++ severity: HIGH
      values.challenger:
-        "0x9f8b2470ffECbca2FFda20B9e10f6a12F33BC2Ce"
+        "0x0B3476949e1C82160575295f58720E16EeD2BF7b"
      values.CHALLENGER:
-        "0x9f8b2470ffECbca2FFda20B9e10f6a12F33BC2Ce"
+        "0x0B3476949e1C82160575295f58720E16EeD2BF7b"
+++ severity: HIGH
      values.proposer:
-        "0x7a7690bBAb496537Ac59B45B4c59d789233BcA16"
+        "0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E"
      values.PROPOSER:
-        "0x7a7690bBAb496537Ac59B45B4c59d789233BcA16"
+        "0xA1ddae0829c3bD4096c34aEC58b2BC21e3a6d10E"
    }
```

```diff
    contract AddressManager (0x5a4ebF927338EA6af377caEee99C85088908f57D) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.to:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
      issuedPermissions.0.via.1:
-        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.0.via.0.address:
-        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
+        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
    }
```

```diff
    contract OptimismPortal (0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.permission:
-        "guard"
+        "upgrade"
      issuedPermissions.1.to:
-        "0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077"
+        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
      issuedPermissions.1.via.0:
+        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.to:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077"
      issuedPermissions.0.via.1:
-        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.0.via.0:
-        {"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}
    }
```

```diff
    contract OptimismMintableERC20Factory (0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.to:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
      issuedPermissions.0.via.1:
-        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.0.via.0.address:
-        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
+        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
    }
```

```diff
    contract Funki Multisig 1 (0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD) {
    +++ description: None
      values.$members.3:
+        "0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
      values.$members.2:
+        "0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
      values.$members.1:
+        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
      values.$members.0:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
      values.$threshold:
-        1
+        3
      values.multisigThreshold:
-        "1 of 1 (100%)"
+        "3 of 4 (75%)"
      receivedPermissions:
+        [{"permission":"interact","from":"0x5a4ebF927338EA6af377caEee99C85088908f57D","description":"set and change address mappings.","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]},{"permission":"upgrade","from":"0x1A9aE6486caEc0504657351ac473B3dF8A1367cb","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]},{"permission":"upgrade","from":"0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]},{"permission":"upgrade","from":"0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]},{"permission":"upgrade","from":"0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]},{"permission":"upgrade","from":"0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]},{"permission":"upgrade","from":"0xD39a6CcCFa23cb741bB530497e42EC337f1215a8","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]},{"permission":"upgrade","from":"0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]},{"permission":"upgrade","from":"0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.to:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
      issuedPermissions.0.via.1:
-        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.0.via.0.address:
-        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
+        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
    }
```

```diff
    contract L1StandardBridge (0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.to:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
      issuedPermissions.0.via.1:
-        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.0.via.0.address:
-        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
+        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
    }
```

```diff
    contract SystemConfig (0xD39a6CcCFa23cb741bB530497e42EC337f1215a8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.permission:
-        "interact"
+        "upgrade"
      issuedPermissions.2.to:
-        "0x3D389212A78FD7D4600C9483470e59630C293416"
+        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
      issuedPermissions.2.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      issuedPermissions.2.via.0:
+        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.1.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.1.to:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "0x3D389212A78FD7D4600C9483470e59630C293416"
      issuedPermissions.1.via.1:
-        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.1.via.0:
-        {"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}
      issuedPermissions.1.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      issuedPermissions.0.to:
-        "0x73c98Cf34AF1f7D798e8e6f34b16037530Bffc41"
+        "0x4712454AddDbAbACaAb84916546899CA9690A6fF"
      values.batcherHash:
-        "0x73c98Cf34AF1f7D798e8e6f34b16037530Bffc41"
+        "0x4712454AddDbAbACaAb84916546899CA9690A6fF"
      values.unsafeBlockSigner:
-        "0x843458b6De651E02dFD5bFFea0e9cfb3eca293EF"
+        "0xa54e493641d097d164A6a2D8F9895303344d88A9"
    }
```

```diff
    contract SuperchainConfig (0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1.permission:
-        "guard"
+        "upgrade"
      issuedPermissions.1.to:
-        "0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077"
+        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
      issuedPermissions.1.via.0:
+        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.to:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "0x052a8cd5967bc3Bdb5660c989a3A68bCA683A077"
      issuedPermissions.0.via.1:
-        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.0.via.0:
-        {"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}
    }
```

```diff
    contract Funki (0xf0AE006C6f810831DA1d2A061288575fB5082144) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"0x5a4ebF927338EA6af377caEee99C85088908f57D","description":"set and change address mappings.","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"},{"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}]},{"permission":"upgrade","from":"0x1A9aE6486caEc0504657351ac473B3dF8A1367cb","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"},{"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}]},{"permission":"upgrade","from":"0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"},{"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}]},{"permission":"upgrade","from":"0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"},{"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}]},{"permission":"upgrade","from":"0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"},{"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}]},{"permission":"upgrade","from":"0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"},{"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}]},{"permission":"upgrade","from":"0xD39a6CcCFa23cb741bB530497e42EC337f1215a8","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"},{"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}]},{"permission":"upgrade","from":"0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"},{"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}]},{"permission":"upgrade","from":"0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD","via":[{"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"},{"address":"0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"}]}]
    }
```

```diff
    contract DataAvailabilityChallenge (0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      issuedPermissions.1.to:
-        "0xf0AE006C6f810831DA1d2A061288575fB5082144"
+        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
      issuedPermissions.1.via.1:
-        {"address":"0xD069C4724f9bC15FA53b3b2516594512AEf8c957"}
      issuedPermissions.1.via.0.address:
-        "0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD"
+        "0xD069C4724f9bC15FA53b3b2516594512AEf8c957"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22194762 (main branch discovery), not current.

```diff
    contract AltLayer 3 (0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7) {
    +++ description: None
      name:
+        "AltLayer 3"
    }
```

```diff
    contract AltLayer 1 (0xaC79765A73eB9dcBd3c427181E6819902AE25b48) {
    +++ description: None
      name:
+        "AltLayer 1"
    }
```

```diff
    contract AltLayer 2 (0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2) {
    +++ description: None
      name:
+        "AltLayer 2"
    }
```

```diff
    contract Funki (0xf0AE006C6f810831DA1d2A061288575fB5082144) {
    +++ description: None
      name:
+        "Funki"
    }
```

Generated with discovered.json: 0x605763006a0f1065b16ec3e6bbbf961f5c924bba

# Diff at Fri, 04 Apr 2025 10:09:01 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 22194762

## Description

Standard Orbit chain.

## Initial discovery

```diff
+   Status: CREATED
    contract L2OutputOracle (0x1A9aE6486caEc0504657351ac473B3dF8A1367cb)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract Funki Multisig 2 (0x3D389212A78FD7D4600C9483470e59630C293416)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0x5a4ebF927338EA6af377caEee99C85088908f57D)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x5C9C7f98eD153a2deAA981eB5C97B31744AccF22)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x87e75DcC1BB4e5B42cB5c52eB5832d6eCC3bFeF4)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract Funki Multisig 1 (0x89CB6669f87c165E7128F4a57476EE4Daa7ffbCD)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x8F56a665c376A08b604DD32ee6E88667A6093172)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x94519dD4BA8ba20Aaad14f7C6cD00fa1bB0192E9)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xA2C1C1A473250094a6244F2bcf6Cb51F670Ad3aC)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xD069C4724f9bC15FA53b3b2516594512AEf8c957)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0xD39a6CcCFa23cb741bB530497e42EC337f1215a8)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xD3B2Ee457Cf8F05f00c17BFe509b43BA04c9e5a2)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract DataAvailabilityChallenge (0xF40b807c2407e1d7dabb85f3ceefd5EACc7bF3CD)
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
```

