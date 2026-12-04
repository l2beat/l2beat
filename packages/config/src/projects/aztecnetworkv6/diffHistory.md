Generated with discovered.json: 0xcd8fb86733c533833de370015f8065ffcb61f357

# Diff at Thu, 03 Dec 2026 13:04:34 GMT:

- id: 9c93c3fd
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@4c3c48fc5436e7a5f4cd55c28d37825518a5f00a block: 1795438939
- current timestamp: 1795438939

## Description

Remodel permissions with fail-closed Clingo rules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795438939 (main branch discovery), not current.

```diff
    external contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6","description":"mint new AZTEC within the annual cap, accept ownership of the AZTEC token when pending, and transfer or renounce CoinIssuer ownership.","role":".owner","via":[{"address":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","condition":"GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block."}]},{"permission":"interact","from":"eth:0x08B364720b6E4C2089FBdD8A6A722F474013a2B7","description":"execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime.","role":".GOVERNANCE","condition":"slashing is enabled and the payload has not been vetoed."},{"permission":"interact","from":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","description":"register a new canonical rollup version, update the Registry-selected reward distributor pointer, and transfer or renounce Registry ownership. Updating the pointer does not change a distributor fixed in an already deployed Rollup.","role":".owner"},{"permission":"interact","from":"eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3","description":"recover AZTEC from any implicit or earmarked accounting bucket and recover any non-AZTEC token held by the distributor.","role":".registryOwner"},{"permission":"interact","from":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","description":"relay arbitrary calls and ETH from the ProtocolTreasury.","role":".GOVERNANCE","condition":"GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block."},{"permission":"interact","from":"eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f","description":"set Governance once if still unset, change the proof-of-possession gas limit (including to a value that prevents new deposits), add a new latest rollup that controls bonus-instance validators, and transfer or renounce ownership.","role":".owner"},{"permission":"interact","from":"eth:0xbfa4597532b2bac2b7429EDe41da29E2fe3Ee43D","description":"set or remove the reduced sequencer reward of validators staked through token positions of a registry.","role":".owner"},{"permission":"interact","from":"eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","description":"change the sequencer reward share and checkpoint reward, set a sequencer reward calculator that splits checkpoint rewards among proposers, only increase the mana target, update proving cost within its step and cooldown bounds, lower the protocol fee margin or raise it within its step and cooldown bounds, set the protocol fee recipient, update validator entry-queue limits subject to nonzero normal-phase limits and bounded bootstrap settings, queue or cancel a Slasher replacement subject to the replacement delay, set the EscapeHatch once if still unset, and transfer or renounce ownership.","role":".owner"},{"permission":"interact","from":"eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","description":"slash and eject validators while this contract is configured as the active Slasher.","role":".getSlasher","condition":"the active Slasher authorizes the call under its own execution rules.","via":[{"address":"eth:0x08B364720b6E4C2089FBdD8A6A722F474013a2B7","condition":"slashing is enabled and the payload has not been vetoed."}]}]
      directlyReceivedPermissions.2:
+        {"permission":"interact","from":"eth:0x08B364720b6E4C2089FBdD8A6A722F474013a2B7","description":"execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime.","role":".GOVERNANCE","condition":"slashing is enabled and the payload has not been vetoed."}
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","description":"register a new canonical rollup version, update the Registry-selected reward distributor pointer, and transfer or renounce Registry ownership. Updating the pointer does not change a distributor fixed in an already deployed Rollup.","role":".owner"}
      directlyReceivedPermissions.4:
+        {"permission":"interact","from":"eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3","description":"recover AZTEC from any implicit or earmarked accounting bucket and recover any non-AZTEC token held by the distributor.","role":".registryOwner"}
      directlyReceivedPermissions.5:
+        {"permission":"interact","from":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","description":"relay arbitrary calls and ETH from the ProtocolTreasury.","role":".GOVERNANCE","condition":"GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block."}
      directlyReceivedPermissions.6:
+        {"permission":"interact","from":"eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f","description":"set Governance once if still unset, change the proof-of-possession gas limit (including to a value that prevents new deposits), add a new latest rollup that controls bonus-instance validators, and transfer or renounce ownership.","role":".owner"}
      directlyReceivedPermissions.7:
+        {"permission":"interact","from":"eth:0xbfa4597532b2bac2b7429EDe41da29E2fe3Ee43D","description":"set or remove the reduced sequencer reward of validators staked through token positions of a registry.","role":".owner"}
      directlyReceivedPermissions.8:
+        {"permission":"interact","from":"eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","description":"change the sequencer reward share and checkpoint reward, set a sequencer reward calculator that splits checkpoint rewards among proposers, only increase the mana target, update proving cost within its step and cooldown bounds, lower the protocol fee margin or raise it within its step and cooldown bounds, set the protocol fee recipient, update validator entry-queue limits subject to nonzero normal-phase limits and bounded bootstrap settings, queue or cancel a Slasher replacement subject to the replacement delay, set the EscapeHatch once if still unset, and transfer or renounce ownership.","role":".owner"}
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["ASSET"],"receivedPermissions":[{"permission":"interact","from":"eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6","description":"mint new AZTEC within the annual cap, accept ownership of the AZTEC token when pending, and transfer or renounce CoinIssuer ownership.","role":".owner","via":[{"address":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","condition":"GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block."},{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0x08B364720b6E4C2089FBdD8A6A722F474013a2B7","description":"execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime.","role":".GOVERNANCE","condition":"slashing is enabled and the payload has not been vetoed.","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","description":"register a new canonical rollup version, update the Registry-selected reward distributor pointer, and transfer or renounce Registry ownership. Updating the pointer does not change a distributor fixed in an already deployed Rollup.","role":".owner","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3","description":"recover AZTEC from any implicit or earmarked accounting bucket and recover any non-AZTEC token held by the distributor.","role":".registryOwner","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","description":"relay arbitrary calls and ETH from the ProtocolTreasury.","role":".GOVERNANCE","condition":"GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block.","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f","description":"set Governance once if still unset, change the proof-of-possession gas limit (including to a value that prevents new deposits), add a new latest rollup that controls bonus-instance validators, and transfer or renounce ownership.","role":".owner","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0xbfa4597532b2bac2b7429EDe41da29E2fe3Ee43D","description":"set or remove the reduced sequencer reward of validators staked through token positions of a registry.","role":".owner","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","description":"change the sequencer reward share and checkpoint reward, set a sequencer reward calculator that splits checkpoint rewards among proposers, only increase the mana target, update proving cost within its step and cooldown bounds, lower the protocol fee margin or raise it within its step and cooldown bounds, set the protocol fee recipient, update validator entry-queue limits subject to nonzero normal-phase limits and bounded bootstrap settings, queue or cancel a Slasher replacement subject to the replacement delay, set the EscapeHatch once if still unset, and transfer or renounce ownership.","role":".owner","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","description":"slash and eject validators while this contract is configured as the active Slasher.","role":".getSlasher","condition":"the active Slasher authorizes the call under its own execution rules.","via":[{"address":"eth:0x08B364720b6E4C2089FBdD8A6A722F474013a2B7","condition":"slashing is enabled and the payload has not been vetoed."},{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]}]}
    }
```

```diff
    contract SlashingProposer (eth:0xa2Ff1BF784D6B1D7Ba1BfD67c3538B85F9f85295) [aztecnetwork/SlashingProposer] {
    +++ description: Collects one signed slashing ballot from the designated proposer in each slot. After the execution delay, anyone can tally the ballots per validator and penalty level, deploy the resulting payload, and ask the Slasher to execute it before the round expires.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x08B364720b6E4C2089FBdD8A6A722F474013a2B7","description":"execute payload actions accepted by its validator-ballot tally after the proposer-enforced delay.","role":".PROPOSER","condition":"matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed."},{"permission":"interact","from":"eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","description":"slash and eject validators while this contract is configured as the active Slasher.","role":".getSlasher","condition":"the active Slasher authorizes the call under its own execution rules.","via":[{"address":"eth:0x08B364720b6E4C2089FBdD8A6A722F474013a2B7","condition":"matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed."}]}]
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x08B364720b6E4C2089FBdD8A6A722F474013a2B7","description":"execute payload actions accepted by its validator-ballot tally after the proposer-enforced delay.","role":".PROPOSER","condition":"matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed."}
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["INSTANCE","SLASHER","SLASH_PAYLOAD_IMPLEMENTATION"],"receivedPermissions":[{"permission":"interact","from":"eth:0x08B364720b6E4C2089FBdD8A6A722F474013a2B7","description":"execute payload actions accepted by its validator-ballot tally after the proposer-enforced delay.","role":".PROPOSER","condition":"matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed.","via":[{"address":"eth:0xa2Ff1BF784D6B1D7Ba1BfD67c3538B85F9f85295"}]},{"permission":"interact","from":"eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","description":"slash and eject validators while this contract is configured as the active Slasher.","role":".getSlasher","condition":"the active Slasher authorizes the call under its own execution rules.","via":[{"address":"eth:0x08B364720b6E4C2089FBdD8A6A722F474013a2B7","condition":"matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed."},{"address":"eth:0xa2Ff1BF784D6B1D7Ba1BfD67c3538B85F9f85295"}]}]}
    }
```

```diff
    contract Rollup (eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f) [aztecnetwork/Rollup_v6] {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      unknownControl:
+        {"unaccountedFields":["constructorArgs","getEpochProofVerifier","getEscapeHatch","getFeeAsset","getFeeAssetPortal","getGSE","getInbox","getOutbox","getProtocolFeeRecipient","getRewardBooster","getRewardConfig","getRewardDistributor","getSequencerRewardCalculator","getStakingAsset"]}
    }
```

```diff
    external contract (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["ASSET"]}
    }
```

```diff
    external contract (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e","description":"create proposals.","role":".governanceProposer","condition":"the proposal payload passed the sequencer signalling round."}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e","description":"create proposals.","role":".governanceProposer","condition":"the proposal payload passed the sequencer signalling round."}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["GSE","REGISTRY","getGovernance","getInstance"],"receivedPermissions":[{"permission":"interact","from":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e","description":"create proposals.","role":".governanceProposer","condition":"the proposal payload passed the sequencer signalling round.","via":[{"address":"eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef"}]}]}
    }
```

```diff
    external contract (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["ATP_REGISTRY","owner"]}
    }
```

Generated with discovered.json: 0x5b87b7fc65a474c3ddf018f7bcd7aca830482513

# Diff at Mon, 23 Nov 2026 13:15:02 GMT:

- id: 69c68e0c
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cbbd6f48aaf404a6ee31dd19d75c5784adc4ae84 block: 1794568266
- current timestamp: 1795438939

## Description

Governance set the Rollup's sequencer reward calculator to the new immutable RegistryReductionCalculator. It pays no sequencer reward for checkpoints proposed by validators staked through token positions (ATPs) of two registries: eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80, used by the ProtocolTreasury and ecosystem vesting contracts, and eth:0x667d2641cb96734f386adA6A9afCF07B1815fB8b. Everyone else gets the default reward.

The calculator never pays more than the default, and the unpaid part stays in the RewardDistributor. The Rollup falls back to the default split when the call fails or returns malformed data, so the calculator cannot block proofs. Governance owns it and can add or remove registries. State validation and user funds are unaffected.

## Watched changes

```diff
    external contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) {
    +++ description: None
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0xbfa4597532b2bac2b7429EDe41da29E2fe3Ee43D","description":"set or remove the reduced sequencer reward of validators staked through token positions of a registry.","role":".owner"}
    }
```

```diff
    contract Rollup (eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f) [aztecnetwork/Rollup_v6] {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
+++ description: Owner-set contract that returns the sequencer reward of each proven checkpoint. Zero means the default split. A failing or malformed response falls back to the default split and cannot block a proof.
+++ severity: MEDIUM
      values.getSequencerRewardCalculator:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0xbfa4597532b2bac2b7429EDe41da29E2fe3Ee43D"
    }
```

```diff
+   Status: CREATED
    contract RegistryReductionCalculator (eth:0xbfa4597532b2bac2b7429EDe41da29E2fe3Ee43D) [aztecnetwork/RegistryReductionCalculator]
    +++ description: Sequencer reward calculator for the Rollup. It pays a reduced reward per proven checkpoint to validators staked through token positions (ATPs) of owner-listed registries, and the default reward to everyone else. It never pays more than the default.
```

## Source code changes

```diff
.../.flat/RegistryReductionCalculator.sol          | 2639 ++++++++++++++++++++
 1 file changed, 2639 insertions(+)
```

Generated with discovered.json: 0x5c962d562dd2c78157f8648b553b874ab0a0491b

# Diff at Mon, 16 Nov 2026 10:54:47 GMT:

- id: bc980a4c
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@470153e37b9b4db6f9c1f929151e642b8c8f0012 block: 1794568266
- current timestamp: 1794568266

## Description

Config: the governance, staking and token contracts that all Aztec rollup versions share moved to shared-aztec. The project now starts at its Rollup and references them.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794568266 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract CoinIssuer (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6) [aztecnetwork/CoinIssuer]
    +++ description: Manages the inflation and minting schedule of the Aztec token. It enforces an annual percentage cap and mints new tokens for the budget.
```

```diff
-   Status: DELETED
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) [aztecnetwork/GovernanceProposer]
    +++ description: Intermediary contract through which the designated proposer for each L2 slot can signal support for an L1 payload. A signalling round comprises 1000 slots. A payload that receives at least 600 signals can be submitted to the L1 Governance contract within the configured lifetime.
```

```diff
    external contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) {
    +++ description: None
      type:
-        "Contract"
+        "Reference"
      template:
-        "aztecnetwork/Governance"
      sourceHashes:
-        ["0x0ce6e4dfb9032a183db9db78aed6db53131df8c04b34950cff771cf97ee52e70"]
      proxyType:
-        "immutable"
      description:
-        "DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots."
      deployerAddress:
-        "eth:0x85e51a78FE8FE21d881894206A9adbf54e3Df8c3"
      sinceTimestamp:
-        1762995071
      sinceBlock:
-        23786829
      values:
-        {"$immutable":true,"ASSET":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","getConfiguration":{"proposeConfig":{"lockDelay":7776000,"lockAmount":"258750000000000000000000000"},"votingDelay":259200,"votingDuration":604800,"executionDelay":172800,"gracePeriod":604800,"quorum":"200000000000000000","requiredYeaMargin":"330000000000000000","minimumVotes":"100000000000000000000000000"},"governanceProposer":"eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef","isAllBeneficiariesAllowed":true,"proposalCount":7,"totalPowerNow":"641644182238093417873412053","withdrawalCount":6676}
      fieldMeta:
-        {"ASSET":{"description":"AZTEC token used for governance deposits and voting power."},"governanceProposer":{"description":"Address allowed to create proposals after sequencer signalling succeeds."}}
      category:
-        {"name":"Governance","priority":3}
      targetType:
+        "Contract"
      targetProject:
+        "shared-aztec"
    }
```

```diff
-   Status: DELETED
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) [aztecnetwork/Registry]
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
```

```diff
    external contract RewardDistributor (eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3) {
    +++ description: None
      type:
-        "Contract"
+        "Reference"
      template:
-        "aztecnetwork/RewardDistributor"
      sourceHashes:
-        ["0x459d15c998a2f749c51abcd10cdcdaa0f4617a23f664ddb2414bfcbb4e960475"]
      proxyType:
-        "immutable"
      description:
-        "Holds tokens allocated for protocol rewards. The canonical Rollup contract, as defined by the Registry, can draw from the implicit reward pool while any address can claim only funds explicitly earmarked to it."
      deployerAddress:
-        "eth:0x47C47232F55CeC65FDfD027ec0799B4B03913444"
      sinceTimestamp:
-        1782803327
      sinceBlock:
-        25428902
      values:
-        {"$immutable":true,"ASSET":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","canonicalRollup":"eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","REGISTRY":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","registryOwner":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e","totalEarmarkedBalance":"794600000000000000000000"}
      fieldMeta:
-        {"ASSET":{"description":"ERC20 token distributed as protocol rewards."},"REGISTRY":{"description":"Registry used to resolve the canonical rollup and governance owner."},"canonicalRollup":{"description":"Current canonical rollup, which can claim from both the implicit reward pool and funds earmarked to it."},"registryOwner":{"description":"Current owner of the linked Registry, resolved by the RewardDistributor at call time."},"totalEarmarkedBalance":{"description":"Total reward balance reserved for specific recipients rather than the canonical rollup's implicit pool."}}
      category:
-        {"name":"Local Infrastructure","priority":5}
      targetType:
+        "Contract"
      targetProject:
+        "shared-aztec"
    }
```

```diff
-   Status: DELETED
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) [aztecnetwork/ProtocolTreasury]
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
```

```diff
-   Status: DELETED
    contract BaseStaker (eth:0x79075C8E314Ab4A84d54F90b1c7032Dc5469082d) [aztecnetwork/BaseStaker]
    +++ description: Implementation registered by the ATP Registry for upgradeable staker proxies that manage locked AZTEC positions.
```

```diff
    external contract AZTEC Token (eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2) {
    +++ description: None
      type:
-        "Contract"
+        "Reference"
      template:
-        "aztecnetwork/Aztec"
      sourceHashes:
-        ["0x6018c4d73b9151449ab94fa44cb69a1f9d6eaa71dbf36cbf9f262a54b77e20da"]
      proxyType:
-        "immutable"
      description:
-        "AZTEC token contract"
      deployerAddress:
-        "eth:0xCbE23F4EBd9150e3A9d3A80442d145FAD624751d"
      sinceTimestamp:
-        1751359739
      sinceBlock:
-        22823299
      values:
-        {"$immutable":true,"decimals":18,"DOMAIN_SEPARATOR":"0xa70675fc933c476d0f385b5af801a04433e3d6c4305bc61f5b1e45bc92773525","eip712Domain":{"fields":"0x0f","name":"AZTEC","version":"1","chainId":1,"verifyingContract":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"name":"AZTEC","owner":"eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6","pendingOwner":"eth:0x0000000000000000000000000000000000000000","symbol":"AZTEC","totalSupply":"10350000000000000000000000000"}
      fieldMeta:
-        {"owner":{"description":"Owner of the AZTEC token."},"pendingOwner":{"description":"Address nominated to become the AZTEC token owner."}}
      category:
-        {"name":"Governance","priority":3}
      targetType:
+        "Contract"
      targetProject:
+        "shared-aztec"
    }
```

```diff
    external contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) {
    +++ description: None
      type:
-        "Contract"
+        "Reference"
      template:
-        "aztecnetwork/GSE"
      sourceHashes:
-        ["0x25ba11bed3e4573e049efd5cea98a8d47ccd23a404f2777f5cd2c6d101b1eb4f"]
      proxyType:
-        "immutable"
      description:
-        "Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transferred to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version."
      deployerAddress:
-        "eth:0x85e51a78FE8FE21d881894206A9adbf54e3Df8c3"
      sinceTimestamp:
-        1762995035
      sinceBlock:
-        23786826
      values:
-        {"$immutable":true,"ACTIVATION_THRESHOLD":"200000000000000000000000","ASSET":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","BONUS_INSTANCE_ADDRESS":"eth:0x9064Fb41156D300196d5Eb95E0B3c1f08eBc39a8","EJECTION_THRESHOLD":"100000000000000000000000","getBonusInstanceAddress":"eth:0x9064Fb41156D300196d5Eb95E0B3c1f08eBc39a8","getGovernance":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e","getLatestRollup":"eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f","owner":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e","proofOfPossessionGasLimit":300000,"totalSupply":"640212000000000000000000000"}
      fieldMeta:
-        {"proofOfPossessionGasLimit":{"severity":"MEDIUM","description":"Gas cap for verifying a new validator's BLS proof of possession. The owner can set it too low for valid keys, which blocks new validator deposits."},"ASSET":{"description":"ERC20 token staked by validators and used for governance voting power."},"getGovernance":{"description":"One-time configured contract receiving voting power from staked validators."},"getLatestRollup":{"description":"Latest rollup registered in the GSE. Validators assigned to the bonus instance follow this address."},"owner":{"description":"Owner of the GSE."}}
      category:
-        {"name":"Governance","priority":3}
      targetType:
+        "Contract"
      targetProject:
+        "shared-aztec"
    }
```

```diff
    external contract SlashVeto Council (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480) {
    +++ description: None
      type:
-        "Contract"
+        "Reference"
      template:
-        "GnosisSafe"
      sourceHashes:
-        ["0xfe0725afd3cf2e5fb7627005a6bcf13ef7e35f78034eed2211edbffdb6a9aab5","0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"]
      proxyType:
-        "gnosis safe"
      deployerAddress:
-        "eth:0x7EAbE4F636B937628A7Fe503bD7F06772C047FEe"
      sinceTimestamp:
-        1762176359
      sinceBlock:
-        23719087
      values:
-        {"$immutable":false,"$implementation":"eth:0x41675C099F32341bf84BFc5382aF534df5C7461a","$members":["eth:0xb33a08eF4624eE8F409F749Ee73766E225bEd0F4","eth:0xb6Da7B7a0d8c7349630183f4Bd6F13D4a8AD9216","eth:0xB216FcaF63c6C0f73a557B342e1Da9710C95DA81","eth:0x81062F03742B88923eaB121243B69D0a0092089e","eth:0x32e90E88bb2E6Ee4382e6884cC5c299a6bA27920","eth:0x23d4A9533627eA70915026638ff5989a967Be667","eth:0x8138c46A572D989E54837d5e5dEB506889edFb5D","eth:0x0Fb6215099f48D723CfB89434C2cb887357Bc871","eth:0x7EAbE4F636B937628A7Fe503bD7F06772C047FEe"],"$threshold":5,"domainSeparator":"0x0ac0f33017c635adbf51e5320e2bb322a70446b7bc0ec2080bc5752ae7286b82","getChainId":1,"GnosisSafe_modules":[],"multisigThreshold":"5 of 9 (56%)","nonce":6,"VERSION":"1.4.1"}
      category:
-        {"name":"Governance","priority":3}
      targetType:
+        "Contract"
      targetProject:
+        "shared-aztec"
    }
```

```diff
-   Status: DELETED
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry]
    +++ description: AZTEC token-position Registry referenced by the ProtocolTreasury for its activation cutoff and by other ecosystem vesting contracts.
```

Generated with discovered.json: 0xb11e2572b18c3bb97fa9b8bb7ad3c32149927300

# Diff at Fri, 13 Nov 2026 13:03:56 GMT:

- id: 0800cdc8
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ced572b97485e6dc1fc02f958ee2a731593430e block: 1794319787
- current timestamp: 1794568266

## Description

The CoinIssuer entered its second year. mintAvailable is 20% of the current AZTEC supply of 10.35B, so 2.07B AZTEC. The issuer minted nothing in its first year, whose 2B budget lapsed.

## Watched changes

```diff
    contract CoinIssuer (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6) [aztecnetwork/CoinIssuer] {
    +++ description: Manages the inflation and minting schedule of the Aztec token. It enforces an annual percentage cap and mints new tokens for the budget.
      values.mintAvailable:
-        "2000000000000000000000000000"
+        "2070000000000000000000000000"
    }
```

Generated with discovered.json: 0xfbfc422528f899e13a0d180059a9e57c169103f7

# Diff at Tue, 10 Nov 2026 14:26:44 GMT:

- id: 8b7785e3
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@28ea16426fac1900c2fffd1cec3ecc6b84981c76 block: 1793614673
- current timestamp: 1794319787

## Description

New governance proposal 6 (payload `ZeroRegistryRewardsPayload` eth:0x8e1ae43beC950Ea0E02F2Ed43101797c5A8dbfCD, wrapped in the GSEPayload eth:0x340d8F93C874f59D0e49400cb7a9Aff31eEd5E71), in voting. It sets a RegistryReductionCalculator (eth:0xbfa4597532b2bac2b7429EDe41da29E2fe3Ee43D, owned by the Governance) as `sequencerRewardCalculator` of the v6 Rollup, with a sequencer reward of 0 for two token position registries (eth:0x667d2641cb96734f386adA6A9afCF07B1815fB8b and eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80).

https://forum.aztec.network/t/proposal-zero-sequencer-checkpoint-rewards-for-investor-and-employee-atp-registries/8694

## Watched changes

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      values.proposalCount:
-        6
+        7
    }
```

Generated with discovered.json: 0x1a07f69c460b9a87577bc6137a989eae5740bf1e

# Diff at Thu, 05 Nov 2026 08:58:36 GMT:

- id: 1a83e0d8
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@92a563dab6932b2cedd6791c3571d1d33fc43c20 block: 1793614673
- current timestamp: 1793614673

## Description

`getSlasher` is HIGH, `getPendingSlasher` and `latestStakingQueueConfigUpdate` MEDIUM: a slasher swap counts when it takes effect, and the entry queue is a rate limit.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793614673 (main branch discovery), not current.

```diff
    contract Rollup (eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f) [aztecnetwork/Rollup_v6] {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      fieldMeta.latestStakingQueueConfigUpdate.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.getSlasher.severity:
+        "HIGH"
      fieldMeta.getPendingSlasher.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0xdb083dcb144bb7eab021feeb8e251b3e2c1660de

# Diff at Mon, 02 Nov 2026 10:19:13 GMT:

- id: cd4e1b6a
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2b8b049061be5f8409b34d1e5cecb04776a60491 block: 1793010433
- current timestamp: 1793614673

## Description

On 2026-10-26 a flushEntryQueue call set the bootstrap flag with 3,192 active attesters (tx 0x699959d8a8120b4ce563e621cab47c1dad8a3a6cebeebd27ceb5b78f5ed2b2e9). The flag only sizes entry-queue flushes during bootstrap and never resets. The first epoch proof landed the same day at 10:32 UTC.

## Watched changes

```diff
    contract Rollup (eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f) [aztecnetwork/Rollup_v6] {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      values.getIsBootstrapped:
-        false
+        true
    }
```

Generated with discovered.json: 0x708caf6073ce210d54253f817458cb2b819a4798

# Diff at Mon, 26 Oct 2026 13:58:16 GMT:

- id: 6f5088c9
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1793010433

## Description

Aztec v6, canonical since governance proposal 5. New genesis, no state migration from v5. All contracts are immutable.
- Rollup: new governance setters for a sequencer reward calculator (cannot block proofs), a rate-limited protocol fee margin and the fee recipient. Attester keys can start rate-limited exits. Sequencer share 70% -> 90%. https://disco.l2beat.com/diff/eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34/eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f
- Linked libraries 3 -> 5. https://disco.l2beat.com/diff/eth:0x516f010C9AB452d70E0c6f78b9E698249a66d2AC/eth:0x33AF347ef0C7C94Fe013514b2b6D976Ce11Beb7e https://disco.l2beat.com/diff/eth:0xD6E890c615d6f99681a00771C20ed04516288898/eth:0x6A76197044f6FFcA086523b1A89654E626778bf1 https://disco.l2beat.com/diff/eth:0xe4F0b9769Ca04a6E3d93b5BA732b5aD80797D411/eth:0x89ed816dfa4125Efd40AB978AC986446a4Cd8c69
- Inbox: rolling-hash buckets per L1 block replace per-checkpoint trees, and consumption stays forced. New messages revert once 4096 buckets wait for proving. https://disco.l2beat.com/diff/eth:0x7d4Ef0676c2032bbCC09227501D34d86641ab8cA/eth:0x603B06cEcC1d537Aad83f1d46651e32014c5B6aD
- HonkVerifier: new verification key, reproduced from the v6.0.0 circuits. https://disco.l2beat.com/diff/eth:0x098f47c00F4df22a8030746Eb11378236C24b4bC/eth:0x09ae3B0362bCce6E447ce4130c4963630b5a67db
- EscapeHatch: seed timing fix, same parameters. https://disco.l2beat.com/diff/eth:0xF459348962F5eA3A9A101826B03A2CE1F459E51A/eth:0x613fF7D166C834816384FeaeA2B48568363A4D57
- SlashingProposer, SlashPayloadCloneable: interface changes only. https://disco.l2beat.com/diff/eth:0x8A36b8F2Ca71D8d8Bd98e03Ebf8B4D0939Daf0bA/eth:0xa2Ff1BF784D6B1D7Ba1BfD67c3538B85F9f85295 https://disco.l2beat.com/diff/eth:0x57576AbA1932df7Cc30F971ACC9d4Fc6E86B6e87/eth:0xe27d563BCeEa9b11d759609Cf40E2b4D8001117B
- Outbox, FeeJuicePortal, Slasher, RewardBooster: unchanged code.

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
    contract Slasher (eth:0x08B364720b6E4C2089FBdD8A6A722F474013a2B7) [aztecnetwork/Slasher]
    +++ description: Executes payload actions submitted by the authorized slashing proposer or Governance. Execution is blocked while slashing is disabled or when the vetoer has vetoed the payload; voting and execution-delay rules are enforced by the proposer, while Governance can bypass the proposer.
```

```diff
+   Status: CREATED
    contract HonkVerifier (eth:0x09ae3B0362bCce6E447ce4130c4963630b5a67db) [aztecnetwork/HonkVerifier_v6]
    +++ description: UltraHonk verifier for Aztec v6 epoch proofs with an immutable verification key.
```

```diff
+   Status: CREATED
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance]
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
```

```diff
+   Status: CREATED
    contract RewardBooster (eth:0x1b0bDD2Da1bD5Ea8541631A3F8647d8C178e4BCe) [aztecnetwork/RewardBooster]
    +++ description: Calculates boosted reward shares for active provers based on a configured curve, incentivizing consistent participation.
```

```diff
+   Status: CREATED
    contract AttesterExitExtLib (eth:0x234D45DcA7b39EA927C581B9e7E32c1Ed05B773E) [aztecnetwork/AttesterExitExtLib]
    +++ description: Library immutably linked into the Rollup for validator exits started by the attester key instead of the withdrawer. The stake still goes to the withdrawer. Such exits are limited to about 5% of the validator set per Governance withdrawal delay, and only the canonical Rollup accepts them. Its functions operate on the calling Rollup's storage through DELEGATECALL, so direct getter calls on the library are ignored.
```

```diff
+   Status: CREATED
    contract RollupOperationsExtLib (eth:0x33AF347ef0C7C94Fe013514b2b6D976Ce11Beb7e) [aztecnetwork/RollupOperationsExtLib_v6]
    +++ description: Library immutably linked into the Rollup for checkpoint proposal, header, Inbox and blob validation, and pruning. Its functions operate on the calling Rollup's storage through DELEGATECALL, so direct getter calls on the library are ignored.
```

```diff
+   Status: CREATED
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) [aztecnetwork/Registry]
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
```

```diff
+   Status: CREATED
    contract FeeJuicePortal (eth:0x534361be805CA30Bdb6404eC5E6cDAFFB3E9f3b3) [aztecnetwork/FeeJuicePortal]
    +++ description: One-way gas bridge: Escrows the fee asset (AZTEC) used to pay for L2 mana (gas). Users deposit tokens here, which are minted on L2 via the Inbox. The Rollup contract holds exclusive rights to withdraw tokens from this portal to distribute them as rewards to L1 sequencers and provers. Apart from that, this escrow does NOT afford a way to withdraw tokens.
```

```diff
+   Status: CREATED
    contract RewardDistributor (eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3) [aztecnetwork/RewardDistributor]
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract, as defined by the Registry, can draw from the implicit reward pool while any address can claim only funds explicitly earmarked to it.
```

```diff
+   Status: CREATED
    contract Inbox (eth:0x603B06cEcC1d537Aad83f1d46651e32014c5B6aD) [aztecnetwork/Inbox_v6]
    +++ description: Facilitates canonical L1 to L2 communication. It accepts messages (including fee asset deposits) from L1 and appends them to a rolling hash, snapshotted per L1 block in a fixed ring of buckets. Each checkpoint must consume every message that reached L1 at least one L1 slot before the previous L2 slot started, up to a per-checkpoint cap. This forces message inclusion. New messages revert while every ring bucket holds messages that the proven chain has not consumed.
```

```diff
+   Status: CREATED
    contract EscapeHatch (eth:0x613fF7D166C834816384FeaeA2B48568363A4D57) [aztecnetwork/EscapeHatch]
    +++ description: Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. Candidates post a bond of 332,000,000 AZTEC and enter the candidate set. For each hatch, the contract snapshots the eligible set and uses RANDAO to select one designated proposer; posting a bond does not grant immediate proposal rights. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any eligible bonded candidates.
```

```diff
+   Status: CREATED
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) [aztecnetwork/ProtocolTreasury]
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
```

```diff
+   Status: CREATED
    contract RewardExtLib (eth:0x6A76197044f6FFcA086523b1A89654E626778bf1) [aztecnetwork/RewardExtLib]
    +++ description: Library immutably linked into the Rollup for sequencer and prover reward accounting. Its functions operate on the calling Rollup's storage through DELEGATECALL, so direct getter calls on the library are ignored.
```

```diff
+   Status: CREATED
    contract BaseStaker (eth:0x79075C8E314Ab4A84d54F90b1c7032Dc5469082d) [aztecnetwork/BaseStaker]
    +++ description: Implementation registered by the ATP Registry for upgradeable staker proxies that manage locked AZTEC positions.
```

```diff
+   Status: CREATED
    contract ValidatorOperationsExtLib (eth:0x89ed816dfa4125Efd40AB978AC986446a4Cd8c69) [aztecnetwork/ValidatorOperationsExtLib]
    +++ description: Library immutably linked into the Rollup for validator entry, exits, slashing, and Slasher rotation. Its functions operate on the calling Rollup's storage through DELEGATECALL, so direct getter calls on the library are ignored.
```

```diff
+   Status: CREATED
    contract AZTEC Token (eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2) [aztecnetwork/Aztec]
    +++ description: AZTEC token contract
```

```diff
+   Status: CREATED
    contract SlashingProposer (eth:0xa2Ff1BF784D6B1D7Ba1BfD67c3538B85F9f85295) [aztecnetwork/SlashingProposer]
    +++ description: Collects one signed slashing ballot from the designated proposer in each slot. After the execution delay, anyone can tally the ballots per validator and penalty level, deploy the resulting payload, and ask the Slasher to execute it before the round expires.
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
    contract EpochProofExtLib (eth:0xc9D215533Ab9397950a775f037F70CF56d646c5d) [aztecnetwork/EpochProofExtLib]
    +++ description: Library immutably linked into the Rollup for epoch proof verification, proven chain-tip advancement and Outbox root insertion. Its functions operate on the calling Rollup's storage through DELEGATECALL, so direct getter calls on the library are ignored.
```

```diff
+   Status: CREATED
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry]
    +++ description: AZTEC token-position Registry referenced by the ProtocolTreasury for its activation cutoff and by other ecosystem vesting contracts.
```

```diff
+   Status: CREATED
    contract SlashPayloadCloneable (eth:0xe27d563BCeEa9b11d759609Cf40E2b4D8001117B) [aztecnetwork/SlashPayloadCloneable]
    +++ description: A template for specific slashing payload contracts deployed deterministically to encode one or more slashing actions (validators and amounts) that the Slasher executes.
```

```diff
+   Status: CREATED
    contract Rollup (eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f) [aztecnetwork/Rollup_v6]
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
```

```diff
+   Status: CREATED
    contract Outbox (eth:0xFD2a12658A82d7156DA56c7A8d49A69fC966c8D1) [aztecnetwork/Outbox]
    +++ description: Facilitates L2 to L1 communication. It stores the roots of L2 to L1 message trees per epoch, which are inserted by the Rollup contract. Users and portals can consume these messages on L1 by providing a Merkle proof against the stored root. A nullifier bitmap prevents double consumption.
```
