Generated with discovered.json: 0xb8b3d49234730abbcdcf9c84c02982e941953f8e

# Diff at Wed, 16 Dec 2026 11:50:00 GMT:

- id: b6a23c25
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7152a933df17180783d6b6b2d4fbb3f2596c9870 block: 1794568266
- current timestamp: 1797419775

## Description

AztecTokenPositionRegistry_ProtocolTreasury: registered staker implementation version 1, ATPWithdrawableStakerV2, which lets ATP positions stake through the new StakingRegistry of delegation providers. The revoker of ATP positions changed to another contract.

## Watched changes

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry] {
    +++ description: AZTEC token-position Registry referenced by the ProtocolTreasury for its activation cutoff and by other ecosystem vesting contracts.
      values.getNextStakerVersion:
-        1
+        2
+++ description: Address used by ATP positions as the revocation authority.
      values.getRevoker:
-        "eth:0x30F17c3360Dc00B9315b0E8e1253Bc408644a725"
+        "eth:0x5137203b4877fd86be2881086A6185F15C30cAE9"
+++ description: Registered upgradeable staker implementations by version. Implementations only need to expose the required UUPS compatibility identifier.
      values.getStakerImplementation.1:
+        "eth:0x5eC36539f4BAdDeCEB6F5fB33504C4AE525a451E"
    }
```

```diff
+   Status: CREATED
    contract StakingRegistry (eth:0x042dF8f42790d6943F41C25C2132400fd727f452) [aztecnetwork/StakingRegistry]
    +++ description: Manages staking providers for delegation.
```

```diff
+   Status: CREATED
    contract ATPWithdrawableStakerV2 (eth:0x5eC36539f4BAdDeCEB6F5fB33504C4AE525a451E) [aztecnetwork/ATPWithdrawableAndClaimableStaker]
    +++ description: Standard escrow implementation used to simplify and manage staking with locked AZTEC tokens.
```

## Source code changes

```diff
.../shared-aztec/.flat/ATPWithdrawableStakerV2.sol | 7202 ++++++++++++++++++++
 .../shared-aztec/.flat/StakingRegistry.sol         | 5597 +++++++++++++++
 2 files changed, 12799 insertions(+)
```

Generated with discovered.json: 0x5d1c9172f1fceebb33f8b6f547874e90b1effd5b

# Diff at Mon, 14 Dec 2026 17:53:16 GMT:

- id: fdd8ade8
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1794568266
- current timestamp: 1794568266

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794568266 (main branch discovery), not current.

```diff
    contract CoinIssuer (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6) [aztecnetwork/CoinIssuer] {
    +++ description: Manages the inflation and minting schedule of the Aztec token. It enforces an annual percentage cap and mints new tokens for the budget.
      values.$bytecodeAddresses:
+        ["eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2"]
    }
```

```diff
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) [aztecnetwork/GovernanceProposer] {
    +++ description: Intermediary contract through which the designated proposer for each L2 slot can signal support for an L1 payload. A signalling round comprises 1000 slots. A payload that receives at least 600 signals can be submitted to the L1 Governance contract within the configured lifetime.
      values.$bytecodeAddresses:
+        ["eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef","eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f"]
    }
```

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      values.$bytecodeAddresses:
+        ["eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2"]
    }
```

```diff
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) [aztecnetwork/Registry] {
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RewardDistributor (eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3) [aztecnetwork/RewardDistributor] {
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract, as defined by the Registry, can draw from the implicit reward pool while any address can claim only funds explicitly earmarked to it.
      values.$bytecodeAddresses:
+        ["eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2"]
    }
```

```diff
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) [aztecnetwork/ProtocolTreasury] {
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
      values.$bytecodeAddresses:
+        ["eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e","eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80"]
    }
```

```diff
    contract BaseStaker (eth:0x79075C8E314Ab4A84d54F90b1c7032Dc5469082d) [aztecnetwork/BaseStaker] {
    +++ description: Implementation registered by the ATP Registry for upgradeable staker proxies that manage locked AZTEC positions.
      values.$bytecodeAddresses:
+        ["eth:0x79075C8E314Ab4A84d54F90b1c7032Dc5469082d"]
    }
```

```diff
    contract AZTEC Token (eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2) [aztecnetwork/Aztec] {
    +++ description: AZTEC token contract
      values.$bytecodeAddresses:
+        ["eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2"]
    }
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) [aztecnetwork/GSE] {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transferred to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
      values.$bytecodeAddresses:
+        ["eth:0x656F9140B9e2d3769D47b575512d46039dCab4D3","eth:0x9064Fb41156D300196d5Eb95E0B3c1f08eBc39a8","eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2"]
    }
```

```diff
    contract SlashVeto Council (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry] {
    +++ description: AZTEC token-position Registry referenced by the ProtocolTreasury for its activation cutoff and by other ecosystem vesting contracts.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x25dc1a998da40481b5b08eb65774427516bdf7a4

# Diff at Mon, 07 Dec 2026 10:11:39 GMT:

- id: 10d64c0d
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1794568266
- current timestamp: 1794568266

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794568266 (main branch discovery), not current.

```diff
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) [aztecnetwork/GovernanceProposer] {
    +++ description: Intermediary contract through which the designated proposer for each L2 slot can signal support for an L1 payload. A signalling round comprises 1000 slots. A payload that receives at least 600 signals can be submitted to the L1 Governance contract within the configured lifetime.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract BaseStaker (eth:0x79075C8E314Ab4A84d54F90b1c7032Dc5469082d) [aztecnetwork/BaseStaker] {
    +++ description: Implementation registered by the ATP Registry for upgradeable staker proxies that manage locked AZTEC positions.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract AZTEC Token (eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2) [aztecnetwork/Aztec] {
    +++ description: AZTEC token contract
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SlashVeto Council (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0xc925cc895047a84bc551f5b30fcf1a66753befcc

# Diff at Mon, 16 Nov 2026 10:54:13 GMT:

- id: 42671e03
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1794568266

## Description

Initial discovery of the governance, staking and token contracts that all Aztec rollup versions share. They moved here from aztecnetwork and aztecnetworkv6.

## Initial discovery

```diff
+   Status: CREATED
    contract CoinIssuer (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6) [aztecnetwork/CoinIssuer]
    +++ description: Manages the inflation and minting schedule of the Aztec token. It enforces an annual percentage cap and mints new tokens for the budget.
```

```diff
+   Status: CREATED
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) [aztecnetwork/GovernanceProposer]
    +++ description: Intermediary contract through which the designated proposer for each L2 slot can signal support for an L1 payload. A signalling round comprises 1000 slots. A payload that receives at least 600 signals can be submitted to the L1 Governance contract within the configured lifetime.
```

```diff
+   Status: CREATED
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance]
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
```

```diff
+   Status: CREATED
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) [aztecnetwork/Registry]
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
```

```diff
+   Status: CREATED
    contract RewardDistributor (eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3) [aztecnetwork/RewardDistributor]
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract, as defined by the Registry, can draw from the implicit reward pool while any address can claim only funds explicitly earmarked to it.
```

```diff
+   Status: CREATED
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) [aztecnetwork/ProtocolTreasury]
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
```

```diff
+   Status: CREATED
    contract BaseStaker (eth:0x79075C8E314Ab4A84d54F90b1c7032Dc5469082d) [aztecnetwork/BaseStaker]
    +++ description: Implementation registered by the ATP Registry for upgradeable staker proxies that manage locked AZTEC positions.
```

```diff
+   Status: CREATED
    contract AZTEC Token (eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2) [aztecnetwork/Aztec]
    +++ description: AZTEC token contract
```

```diff
+   Status: CREATED
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) [aztecnetwork/GSE]
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transferred to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
```

```diff
+   Status: CREATED
    contract SlashVeto Council (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry]
    +++ description: AZTEC token-position Registry referenced by the ProtocolTreasury for its activation cutoff and by other ecosystem vesting contracts.
```
