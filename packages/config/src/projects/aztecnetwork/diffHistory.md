Generated with discovered.json: 0xd8682074af3565e566fbdf8ce543c418645e7cfe

# Diff at Thu, 03 Dec 2026 13:04:34 GMT:

- id: 20cecddc
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@4c3c48fc5436e7a5f4cd55c28d37825518a5f00a block: 1794568254
- current timestamp: 1794568254

## Description

Remodel permissions with fail-closed Clingo rules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794568254 (main branch discovery), not current.

```diff
    external contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6","description":"mint new AZTEC within the annual cap, accept ownership of the AZTEC token when pending, and transfer or renounce CoinIssuer ownership.","role":".owner","via":[{"address":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","condition":"GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block."}]},{"permission":"interact","from":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","description":"register a new canonical rollup version, update the Registry-selected reward distributor pointer, and transfer or renounce Registry ownership. Updating the pointer does not change a distributor fixed in an already deployed Rollup.","role":".owner"},{"permission":"interact","from":"eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3","description":"recover AZTEC from any implicit or earmarked accounting bucket and recover any non-AZTEC token held by the distributor.","role":".registryOwner"},{"permission":"interact","from":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","description":"relay arbitrary calls and ETH from the ProtocolTreasury.","role":".GOVERNANCE","condition":"GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block."},{"permission":"interact","from":"eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34","description":"change the sequencer reward share and checkpoint reward, only increase the mana target, update proving cost within its step and cooldown bounds, update validator entry-queue limits subject to nonzero normal-phase limits and bounded bootstrap settings, queue or cancel a Slasher replacement subject to the replacement delay, set the EscapeHatch once if still unset, and transfer or renounce ownership.","role":".owner"},{"permission":"interact","from":"eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34","description":"slash and eject validators while this contract is configured as the active Slasher.","role":".getSlasher","condition":"the active Slasher authorizes the call under its own execution rules.","via":[{"address":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","condition":"slashing is enabled and the payload has not been vetoed."}]},{"permission":"interact","from":"eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f","description":"set Governance once if still unset, change the proof-of-possession gas limit (including to a value that prevents new deposits), add a new latest rollup that controls bonus-instance validators, and transfer or renounce ownership.","role":".owner"},{"permission":"interact","from":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","description":"execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime.","role":".GOVERNANCE","condition":"slashing is enabled and the payload has not been vetoed."}]
      directlyReceivedPermissions.2:
+        {"permission":"interact","from":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","description":"register a new canonical rollup version, update the Registry-selected reward distributor pointer, and transfer or renounce Registry ownership. Updating the pointer does not change a distributor fixed in an already deployed Rollup.","role":".owner"}
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3","description":"recover AZTEC from any implicit or earmarked accounting bucket and recover any non-AZTEC token held by the distributor.","role":".registryOwner"}
      directlyReceivedPermissions.4:
+        {"permission":"interact","from":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","description":"relay arbitrary calls and ETH from the ProtocolTreasury.","role":".GOVERNANCE","condition":"GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block."}
      directlyReceivedPermissions.5:
+        {"permission":"interact","from":"eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34","description":"change the sequencer reward share and checkpoint reward, only increase the mana target, update proving cost within its step and cooldown bounds, update validator entry-queue limits subject to nonzero normal-phase limits and bounded bootstrap settings, queue or cancel a Slasher replacement subject to the replacement delay, set the EscapeHatch once if still unset, and transfer or renounce ownership.","role":".owner"}
      directlyReceivedPermissions.6:
+        {"permission":"interact","from":"eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f","description":"set Governance once if still unset, change the proof-of-possession gas limit (including to a value that prevents new deposits), add a new latest rollup that controls bonus-instance validators, and transfer or renounce ownership.","role":".owner"}
      directlyReceivedPermissions.7:
+        {"permission":"interact","from":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","description":"execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime.","role":".GOVERNANCE","condition":"slashing is enabled and the payload has not been vetoed."}
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["ASSET"],"receivedPermissions":[{"permission":"interact","from":"eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6","description":"mint new AZTEC within the annual cap, accept ownership of the AZTEC token when pending, and transfer or renounce CoinIssuer ownership.","role":".owner","via":[{"address":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","condition":"GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block."},{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","description":"register a new canonical rollup version, update the Registry-selected reward distributor pointer, and transfer or renounce Registry ownership. Updating the pointer does not change a distributor fixed in an already deployed Rollup.","role":".owner","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3","description":"recover AZTEC from any implicit or earmarked accounting bucket and recover any non-AZTEC token held by the distributor.","role":".registryOwner","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","description":"relay arbitrary calls and ETH from the ProtocolTreasury.","role":".GOVERNANCE","condition":"GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block.","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34","description":"change the sequencer reward share and checkpoint reward, only increase the mana target, update proving cost within its step and cooldown bounds, update validator entry-queue limits subject to nonzero normal-phase limits and bounded bootstrap settings, queue or cancel a Slasher replacement subject to the replacement delay, set the EscapeHatch once if still unset, and transfer or renounce ownership.","role":".owner","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34","description":"slash and eject validators while this contract is configured as the active Slasher.","role":".getSlasher","condition":"the active Slasher authorizes the call under its own execution rules.","via":[{"address":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","condition":"slashing is enabled and the payload has not been vetoed."},{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f","description":"set Governance once if still unset, change the proof-of-possession gas limit (including to a value that prevents new deposits), add a new latest rollup that controls bonus-instance validators, and transfer or renounce ownership.","role":".owner","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]},{"permission":"interact","from":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","description":"execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime.","role":".GOVERNANCE","condition":"slashing is enabled and the payload has not been vetoed.","via":[{"address":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"}]}]}
    }
```

```diff
    contract SlashingProposer (eth:0x8A36b8F2Ca71D8d8Bd98e03Ebf8B4D0939Daf0bA) [aztecnetwork/SlashingProposer] {
    +++ description: Collects one signed slashing ballot from the designated proposer in each slot. After the execution delay, anyone can tally the ballots per validator and penalty level, deploy the resulting payload, and ask the Slasher to execute it before the round expires.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34","description":"slash and eject validators while this contract is configured as the active Slasher.","role":".getSlasher","condition":"the active Slasher authorizes the call under its own execution rules.","via":[{"address":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","condition":"matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed."}]},{"permission":"interact","from":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","description":"execute payload actions accepted by its validator-ballot tally after the proposer-enforced delay.","role":".PROPOSER","condition":"matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed."}]
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","description":"execute payload actions accepted by its validator-ballot tally after the proposer-enforced delay.","role":".PROPOSER","condition":"matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed."}
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["INSTANCE","SLASHER","SLASH_PAYLOAD_IMPLEMENTATION"],"receivedPermissions":[{"permission":"interact","from":"eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34","description":"slash and eject validators while this contract is configured as the active Slasher.","role":".getSlasher","condition":"the active Slasher authorizes the call under its own execution rules.","via":[{"address":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","condition":"matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed."},{"address":"eth:0x8A36b8F2Ca71D8d8Bd98e03Ebf8B4D0939Daf0bA"}]},{"permission":"interact","from":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","description":"execute payload actions accepted by its validator-ballot tally after the proposer-enforced delay.","role":".PROPOSER","condition":"matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed.","via":[{"address":"eth:0x8A36b8F2Ca71D8d8Bd98e03Ebf8B4D0939Daf0bA"}]}]}
    }
```

```diff
    contract Rollup (eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34) [aztecnetwork/Rollup] {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      unknownControl:
+        {"unaccountedFields":["constructorArgs","getBurnAddress","getEpochProofVerifier","getEscapeHatch","getFeeAsset","getFeeAssetPortal","getGSE","getInbox","getOutbox","getRewardBooster","getRewardConfig","getRewardDistributor","getStakingAsset","linkedLibraries"]}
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

```diff
    external contract (eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3","description":"claim protocol reward funds and direct them to sequencers and provers.","role":".canonicalRollup"},{"permission":"interact","from":"eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f","description":"deposit and withdraw validator stake for its own GSE instance and, while it is the latest Rollup, for the bonus instance; cast all available own-instance and applicable bonus-instance power as yea on qualifying sequencer-signalled proposals.","role":".getLatestRollup"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

Generated with discovered.json: 0xb85a646bb7f87670f19b5e906d1393a484d356e9

# Diff at Thu, 03 Dec 2026 12:03:35 GMT:

- id: a2fa7006
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2e23e0d06cc2f6fb5ec0a5960885d37bd3fb88b8
- current timestamp: 1796299414

## Description

Start monitoring published audit reports

## Offchain changes

```diff
    audits {
+     AztecProtocol/audit-reports:Barretenberg/stdlib_primitives/Bigfield/Test Bigfield Audit/Cantina Audit Report - Barretenberg Bigfield.pdf: {"sha":"619f432a50a019e6850e549aa114cdbff76478b5","size":599803}
+     AztecProtocol/audit-reports:Barretenberg/stdlib_primitives/Bigfield/Test Bigfield Audit/Issue Comparison.md: {"sha":"4376755076e4f1d8014c79e222ba0bbb7604dc0f","size":5616}
+     AztecProtocol/audit-reports:Barretenberg/stdlib_primitives/Bigfield/Test Bigfield Audit/ZKSecurity Audit Report - Barretenberg Bigfield.pdf: {"sha":"a1e0d9aee2ced94d0b7fa6d79b80fa70b9e42a63","size":1001849}
+     AztecProtocol/audit-reports:Barretenberg/stdlib_primitives/Bigfield/Test Bigfield Audit/Zellic Audit Report - Barretenberg Bigfield.pdf: {"sha":"853d30d5078cd3ff080405438258531498cae2d5","size":1129148}
+     AztecProtocol/audit-reports:Barretenberg/stdlib_primitives/Bigfield/Veridise_Bigfield_Final_Report.pdf: {"sha":"709d27e72e818b4ac26065992ff47e73d571af15","size":628540}
+     AztecProtocol/audit-reports:Barretenberg/stdlib_primitives/Bool and Bytearray/Cantina-Bool-Bytearray-Audit.pdf: {"sha":"91b34a27ef66c54cc6f51c39882a91a1a0c0a3f7","size":563384}
+     AztecProtocol/audit-reports:Barretenberg/stdlib_primitives/Field/Cantina-Field-Audit.pdf: {"sha":"2527224106756bcf0609c65a3911dbbc375a5f6b","size":511906}
+     AztecProtocol/audit-reports:Barretenberg/stdlib_primitives/Logic/cyfrin-stdlib-logic.pdf: {"sha":"0055f3edc7ddf27863383418a499e14939398f91","size":278758}
+     AztecProtocol/audit-reports:Barretenberg/stdlib_primitives/RAM ROM/Sherlock_CycleGroup_RAMROM_Final_Report.pdf: {"sha":"e547dbb2f822dc64d93260d8c6ebedebdb5f58d2","size":927961}
+     AztecProtocol/audit-reports:TGE/Spearbit - TGE.pdf: {"sha":"2728e0162833ff912a13e093d8faedebc2fcc78b","size":181955}
+     AztecProtocol/audit-reports:TGE/ZKSecurity-aztec-tge-audit.pdf: {"sha":"9af329b8f70a3fcb53ee2d5cd9a57905457e7721","size":1830960}
+     AztecProtocol/audit-reports:l1-contracts/Cantina - Coinissuer.pdf: {"sha":"2d513ee97a8f83f3663dad447302475bd7eed07d","size":81579}
+     AztecProtocol/audit-reports:l1-contracts/Cantina - Escape Hatch.pdf: {"sha":"92176e9ef759c90a78ec53608a9e9a5055a179f6","size":550902}
+     AztecProtocol/audit-reports:l1-contracts/Cantina - Governance.pdf: {"sha":"647769c96cf3dea4826b4cd52a9889a572760a28","size":535626}
+     AztecProtocol/audit-reports:l1-contracts/Cantina - Payload 2025.03.05.pdf: {"sha":"1afcf392fe142c05ffad05be706240165c527ac6","size":114656}
+     AztecProtocol/audit-reports:l1-contracts/Cantina - Protocol Treasury.pdf: {"sha":"4358bc11d5652718a8174f72a841f0a92a6c8d13","size":90373}
+     AztecProtocol/audit-reports:l1-contracts/Cantina - Rollup Contracts.pdf: {"sha":"5b206571b56bb87825f82dc9ca19dbd6906a1bdd","size":558564}
+     AztecProtocol/audit-reports:l1-contracts/Cantina - Soulbound.pdf: {"sha":"a038b2b90c00ab2543b3811a3e1c7eaaf4e21e27","size":522011}
+     AztecProtocol/audit-reports:l1-contracts/Cantina - Staking Registry.pdf: {"sha":"d3e50f04150e3f45a6ac03a1170c5aaeb2043798","size":466813}
+     AztecProtocol/audit-reports:l1-contracts/Cantina - Uniswap TWAP.pdf: {"sha":"6e155fdb9435754e25a9809fc1c5e07622ddccc8","size":523180}
+     AztecProtocol/audit-reports:l1-contracts/Igor Konnov, Thomas Pani - Governance Formal Verification.pdf: {"sha":"a163d30d522c9e9a43a6ddfa2444ca75571dab35","size":257014}
+     AztecProtocol/audit-reports:l1-contracts/Veridise - Governance.pdf: {"sha":"5e888090f73b98f048fe8036cb141556e155d338","size":568387}
    }
```

# Diff at Mon, 16 Nov 2026 10:54:52 GMT:

- id: 29a4f826
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@470153e37b9b4db6f9c1f929151e642b8c8f0012 block: 1794568254
- current timestamp: 1794568254

## Description

Config: the governance, staking and token contracts that all Aztec rollup versions share moved to shared-aztec. The project now starts at its Rollup and references them.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794568254 (main branch discovery), not current.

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

Generated with discovered.json: 0xbf5954d41be655c569ca04a5e454869815bf804f

# Diff at Fri, 13 Nov 2026 13:03:54 GMT:

- id: 7609e811
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ced572b97485e6dc1fc02f958ee2a731593430e block: 1794319775
- current timestamp: 1794568254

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

Generated with discovered.json: 0xf34803478d22042f65439c6c02fbced3ac5381d4

# Diff at Tue, 10 Nov 2026 14:26:40 GMT:

- id: 040e6135
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@28ea16426fac1900c2fffd1cec3ecc6b84981c76 block: 1793006682
- current timestamp: 1794319775

## Description

New governance proposal 6 (payload `ZeroRegistryRewardsPayload` eth:0x8e1ae43beC950Ea0E02F2Ed43101797c5A8dbfCD), in voting. It only targets the v6 Rollup (see aztecnetworkv6): a reward calculator that pays no sequencer reward to stakers of two token position registries. If the vote passes, it is executable from 2026-11-18.

## Watched changes

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      values.proposalCount:
-        6
+        7
    }
```

Generated with discovered.json: 0x936ba82e222c5ee6edc95b621fa421a92142f0fa

# Diff at Thu, 05 Nov 2026 08:58:36 GMT:

- id: 78b485f2
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@92a563dab6932b2cedd6791c3571d1d33fc43c20 block: 1793006682
- current timestamp: 1793006682

## Description

`getSlasher` is HIGH, `getPendingSlasher` and `latestStakingQueueConfigUpdate` MEDIUM: a slasher swap counts when it takes effect, and the entry queue is a rate limit.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793006682 (main branch discovery), not current.

```diff
    contract Rollup (eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34) [aztecnetwork/Rollup] {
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

Generated with discovered.json: 0x805b100ad39c721abd5684be8e467b879b8b8c7d

# Diff at Tue, 03 Nov 2026 11:25:00 GMT:

- id: 273a2dc6
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@fc159c853c5f8d531c99eea56f0d0e8595b6625f block: 1793006682
- current timestamp: 1793006682

## Description

Flattener now keeps file-level using-for directives whose target type is defined in another file. Only source hashes and flat files change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793006682 (main branch discovery), not current.

```diff
    contract ZkMoneyPortal_sUSDS (eth:0xD7Ae00b91ba0B8e0240B22Cd75fE447d177C260f) [zkmoney/ZkMoneyPortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint.
      sourceHashes.0:
-        "0x7020e3729f66f6c8ddada17eeb82b33ae8b7f623c0ffb3bb6c921bf966a7f6a8"
+        "0xd99b45ced6473f41ba909b533b1096d83b7d9633cee20987ca077ce8eb389be6"
    }
```

```diff
    contract ZkMoneyPortal (eth:0xdf410ad448A0f7165181FBdB32f8896f4a0d9449) [zkmoney/ZkMoneyPortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint.
      sourceHashes.0:
-        "0x4abb439f2218670904cdae29f2663f412a1ca4d63284a05120c764dc8eed141e"
+        "0x4d89fd312c737814de5e81632ef9671e232ec8faa7bbbfbba98e7c9c2787b25b"
    }
```

Generated with discovered.json: 0xae53b505b049b6d4a68d34331c7975f406638de9

# Diff at Mon, 26 Oct 2026 13:58:20 GMT:

- id: e84ec614
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7fa771f06caf2420dbd86a8327f3cb3348fb05f0 block: 1792144307
- current timestamp: 1793006682

## Description

v6 upgrade! v5 keeps running as a non-canonical rollup with 50 team-run validators.
- v5 lost access to the implicit reward pool. Its checkpoint reward drops 500 -> 50 AZTEC, paid from a 1.8M AZTEC earmark in the RewardDistributor. Once that is spent, v5 sequencers and provers earn only fees.
- Both zk.money portals froze at v5 checkpoint 118925: no deposits, refunds and withdrawals within the frozen bounds only.
- GSE proof-of-possession gas limit 250k -> 300k.
- The ATP Registry revoker moved from an EOA to a one-time RevocationPayload, which revoked 2 milestone token positions.
- v6 code changes are summarized in the aztecnetworkv6 diffHistory: https://disco.l2beat.com/diff/eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34/eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f

## Watched changes

```diff
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) [aztecnetwork/GovernanceProposer] {
    +++ description: Intermediary contract through which the designated proposer for each L2 slot can signal support for an L1 payload. A signalling round comprises 1000 slots. A payload that receives at least 600 signals can be submitted to the L1 Governance contract within the configured lifetime.
+++ description: Rollup instance whose checkpoint proposers can signal proposals.
      values.getInstance:
-        "eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34"
+        "eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f"
    }
```

```diff
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) [aztecnetwork/Registry] {
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
+++ description: The latest registered rollup instance, treated as canonical by the Aztec contracts.
      values.getCanonicalRollup:
-        "eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34"
+        "eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f"
+++ description: Registered rollup version identifiers in insertion order.
      values.getVersion.3:
+        2070860440
+++ description: Number of rollup versions registered in the registry.
      values.numberOfVersions:
-        3
+        4
    }
```

```diff
    contract RewardDistributor (eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3) [aztecnetwork/RewardDistributor] {
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract, as defined by the Registry, can draw from the implicit reward pool while any address can claim only funds explicitly earmarked to it.
+++ description: Current canonical rollup, which can claim from both the implicit reward pool and funds earmarked to it.
      values.canonicalRollup:
-        "eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34"
+        "eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f"
    }
```

```diff
    contract Rollup (eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34) [aztecnetwork/Rollup] {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
+++ description: The amount of reward tokens distributed per proven checkpoint.
      values.getCheckpointReward:
-        "500000000000000000000"
+        "50000000000000000000"
      values.getRewardConfig.checkpointReward:
-        "500000000000000000000"
+        "50000000000000000000"
      directlyReceivedPermissions.1:
-        {"permission":"interact","from":"eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3","description":"claim protocol reward funds and direct them to sequencers and provers.","role":".canonicalRollup"}
      directlyReceivedPermissions.4:
-        {"permission":"interact","from":"eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f","description":"deposit and withdraw validator stake for its own GSE instance and, while it is the latest Rollup, for the bonus instance; cast all available own-instance and applicable bonus-instance power as yea on qualifying sequencer-signalled proposals.","role":".getLatestRollup"}
    }
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) [aztecnetwork/GSE] {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transferred to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
+++ description: Latest rollup registered in the GSE. Validators assigned to the bonus instance follow this address.
      values.getLatestRollup:
-        "eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34"
+        "eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f"
+++ description: Gas cap for verifying a new validator's BLS proof of possession. The owner can set it too low for valid keys, which blocks new validator deposits.
+++ severity: MEDIUM
      values.proofOfPossessionGasLimit:
-        250000
+        300000
    }
```

```diff
    contract ZkMoneyPortal_sUSDS (eth:0xD7Ae00b91ba0B8e0240B22Cd75fE447d177C260f) [zkmoney/ZkMoneyPortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint.
      values._$freezeArchive:
-        "0x0000000000000000000000000000000000000000000000000000000000000000"
+        "0x103a50a830507b89a1c34cafa4060a839d437f85df3c63e0e8e6b3f832c545d7"
      values._$freezeCheckpointNumber:
-        0
+        118925
      values._$freezeEpochNumber:
-        0
+        4426
+++ description: Whether the portal is permanently frozen. A frozen portal accepts no deposits. Withdrawals within the frozen checkpoint and epoch bounds remain available alongside refunds against the frozen state. L2 transfers are not disabled but do not change refundable ownership.
+++ severity: MEDIUM
      values._$frozen:
-        false
+        true
    }
```

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry] {
    +++ description: AZTEC token-position Registry referenced by the ProtocolTreasury for its activation cutoff and by other ecosystem vesting contracts.
+++ description: Address used by ATP positions as the revocation authority.
      values.getRevoker:
-        "eth:0x92Ba0FD39658105FaC4dF2B9BADE998B5816b350"
+        "eth:0x30F17c3360Dc00B9315b0E8e1253Bc408644a725"
    }
```

```diff
    contract ZkMoneyPortal (eth:0xdf410ad448A0f7165181FBdB32f8896f4a0d9449) [zkmoney/ZkMoneyPortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint.
      values._$freezeArchive:
-        "0x0000000000000000000000000000000000000000000000000000000000000000"
+        "0x103a50a830507b89a1c34cafa4060a839d437f85df3c63e0e8e6b3f832c545d7"
      values._$freezeCheckpointNumber:
-        0
+        118925
      values._$freezeEpochNumber:
-        0
+        4426
+++ description: Whether the portal is permanently frozen. A frozen portal accepts no deposits. Withdrawals within the frozen checkpoint and epoch bounds remain available alongside refunds against the frozen state. L2 transfers are not disabled but do not change refundable ownership.
+++ severity: MEDIUM
      values._$frozen:
-        false
+        true
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792144307 (main branch discovery), not current.

```diff
    contract Outbox (eth:0x5B062aB5fD3A66BC7e73b04CeD38587673b6A2D7) [aztecnetwork/Outbox] {
    +++ description: Facilitates L2 to L1 communication. It stores the roots of L2 to L1 message trees per epoch, which are inserted by the Rollup contract. Users and portals can consume these messages on L1 by providing a Merkle proof against the stored root. A nullifier bitmap prevents double consumption.
      critical:
+        true
    }
```

```diff
    contract SlashingProposer (eth:0x8A36b8F2Ca71D8d8Bd98e03Ebf8B4D0939Daf0bA) [aztecnetwork/SlashingProposer] {
    +++ description: Collects one signed slashing ballot from the designated proposer in each slot. After the execution delay, anyone can tally the ballots per validator and penalty level, deploy the resulting payload, and ask the Slasher to execute it before the round expires.
      critical:
+        true
    }
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) [aztecnetwork/GSE] {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transferred to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
      fieldMeta.proofOfPossessionGasLimit:
+        {"severity":"MEDIUM","description":"Gas cap for verifying a new validator's BLS proof of possession. The owner can set it too low for valid keys, which blocks new validator deposits."}
    }
```

```diff
    contract FeeJuicePortal (eth:0xaf73Dd51D1eb8a079BB097f39c832cDD00ac691c) [aztecnetwork/FeeJuicePortal] {
    +++ description: One-way gas bridge: Escrows the fee asset (AZTEC) used to pay for L2 mana (gas). Users deposit tokens here, which are minted on L2 via the Inbox. The Rollup contract holds exclusive rights to withdraw tokens from this portal to distribute them as rewards to L1 sequencers and provers. Apart from that, this escrow does NOT afford a way to withdraw tokens.
      critical:
+        true
    }
```

```diff
    contract Slasher (eth:0xCD6855470A01aBcd989126A1183Fb50673952548) [aztecnetwork/Slasher] {
    +++ description: Executes payload actions submitted by the authorized slashing proposer or Governance. Execution is blocked while slashing is disabled or when the vetoer has vetoed the payload; voting and execution-delay rules are enforced by the proposer, while Governance can bypass the proposer.
      critical:
+        true
    }
```

```diff
    contract RewardExtLib (eth:0xD6E890c615d6f99681a00771C20ed04516288898) [aztecnetwork/RewardExtLib] {
    +++ description: Library immutably linked into the Rollup for sequencer and prover reward accounting. Its functions operate on the calling Rollup's storage through DELEGATECALL, so direct getter calls on the library are ignored.
      critical:
+        true
    }
```

```diff
    contract ValidatorOperationsExtLib (eth:0xe4F0b9769Ca04a6E3d93b5BA732b5aD80797D411) [aztecnetwork/ValidatorOperationsExtLib] {
    +++ description: Library immutably linked into the Rollup for validator entry, exits, slashing, and Slasher rotation. Its functions operate on the calling Rollup's storage through DELEGATECALL, so direct getter calls on the library are ignored.
      critical:
+        true
    }
```

```diff
    contract EscapeHatch (eth:0xF459348962F5eA3A9A101826B03A2CE1F459E51A) [aztecnetwork/EscapeHatch] {
    +++ description: Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. Candidates post a bond of 332,000,000 AZTEC and enter the candidate set. For each hatch, the contract snapshots the eligible set and uses RANDAO to select one designated proposer; posting a bond does not grant immediate proposal rights. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any eligible bonded candidates.
      fieldMeta.getCandidateCount.severity:
-        "HIGH"
      fieldMeta.getRollupLagInEpochsForRandao:
+        {"description":"The Rollup's RANDAO lag in epochs. The hatch adds it when reading the Rollup's sample seed, so the seed reflects RANDAO at the hatch's seed epoch."}
      critical:
+        true
    }
```

Generated with discovered.json: 0x4ea4897eee41346e3c69a0d5808c05091400fb50

# Diff at Fri, 16 Oct 2026 09:53:08 GMT:

- id: 7b640c9b
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1791877468
- current timestamp: 1792144307

## Description

New governance proposal 5 (payload `V6UpgradePayload` eth:0xE8D663a8B355415f331A54d694F36685346b5433), pending. It adds a new Rollup (eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f) to the Registry and the GSE, which makes it the canonical rollup, and sets an EscapeHatch (eth:0x613ff7d166c834816384feaea2b48568363a4d57) on it. It also changes the reward config of the old rollup and moves reward funds. If the vote passes, it is executable from 2026-10-26.
- new rollup: https://disco.l2beat.com/diff/eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34/eth:0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f

## Watched changes

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      values.proposalCount:
-        5
+        6
    }
```

Generated with discovered.json: 0xb290b82ff4a9adf3b12fa7ff0d06b2c7dbaae909

# Diff at Wed, 14 Oct 2026 08:25:21 GMT:

- id: f06a5080
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@02aa817a9a0b68ecae973986967fe6fdd1d56d56 block: 1790759557
- current timestamp: 1791877468

## Description

Track the Aztec v5 verification key hash and add sUSDS escrow (zkmoney).

## Watched changes

```diff
    contract ZkMoneyPortal_sUSDS (eth:0xD7Ae00b91ba0B8e0240B22Cd75fE447d177C260f) [zkmoney/ZkMoneyPortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      template:
+        "zkmoney/ZkMoneyPortal"
      sourceHashes:
+        ["0x7020e3729f66f6c8ddada17eeb82b33ae8b7f623c0ffb3bb6c921bf966a7f6a8"]
      description:
+        "Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint."
      critical:
+        true
      deployerAddress:
+        "eth:0xa3533FD3dAC685D54df722B970772b54128a717C"
      sinceTimestamp:
+        1791316739
      sinceBlock:
+        26135579
      values:
+        {"_$cachedAvailable":"49997504449688617568427","_$freezeArchive":"0x0000000000000000000000000000000000000000000000000000000000000000","_$freezeCheckpointCount":0,"_$freezeCheckpointNumber":0,"_$freezeEpochNumber":0,"_$frozen":false,"_$initialized":true,"_$l2Portal":"0x2bb708cb67bbda3ec2c79b842ef5d3b3d55897663d29cac5b5518c2e9af7171b","_$lastUpdatedTime":1791874367,"$immutable":true,"approvedPcr0Hashes":["0xbfdd552587f517a9f18ef6ed588e3bd57a21ac2070fda39ac4612558df3e72c8"],"FPC_FUNDER":"eth:0x37cD81C39Bf276ea7e1c6a416A254f688c70eAFb","FPC_FUNDING_CUT":0,"FROZEN_DEPOSIT_REFUND_VERIFIER":"eth:0x2E0C30821b9fcCf1CDB47F4e3a3A993593344522","FROZEN_NOTES_REFUND_VERIFIER":"eth:0xd24a49321878AB82E46992ab853A11903882abf2","getCurrentAvailable":"50000000000000000000000","GLOBAL_LIMIT":"50000000000000000000000","INBOX":"eth:0x7d4Ef0676c2032bbCC09227501D34d86641ab8cA","L2_PORTAL":"0x2bb708cb67bbda3ec2c79b842ef5d3b3d55897663d29cac5b5518c2e9af7171b","OUTBOX":"eth:0x5B062aB5fD3A66BC7e73b04CeD38587673b6A2D7","owner":"eth:0x0000000000000000000000000000000000000000","RATE":"578703703703703703","REGISTRY":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","ROLLUP":"eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34","ROLLUP_VERSION":4248422647,"TEE_ATTESTATION_MAX_AGE":3600,"TEE_CERT_MANAGER":"eth:0xdfe52FD98aa0Cc8Ce7778a2b00ac7B7Dc9595875","TEE_NITRO_VALIDATOR":"eth:0x0119bC52a09Ac6e7998378BadC16D0e9A866Be56","teeSigners":["eth:0x367eD02480809f5020234181B61D9069a08974dD","eth:0x5F03984126AdFDb72B2823b553988Ccebe1F781e","eth:0x05406F53174EC1bFE5C94aF253CdD62A4adF2F29"],"UNDERLYING":"eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD","UNPROCESSED_DEPOSIT_REFUND_VERIFIER":"eth:0x8ACcBa3958cEF8E30b255c70A4C16CD2D14fb787"}
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"},"approvedPcr0Hashes":{"severity":"HIGH","description":"Hashes of the AWS Nitro enclave images (PCR0) whose attestations can register TEE signers."},"teeSigners":{"description":"Registered TEE signers. Registrations are permanent."},"_$l2Portal":{"description":"zk.money token contract on Aztec whose L2->L1 messages can release funds."},"_$frozen":{"severity":"MEDIUM","description":"Whether the portal is permanently frozen. A frozen portal accepts no deposits. Withdrawals within the frozen checkpoint and epoch bounds remain available alongside refunds against the frozen state. L2 transfers are not disabled but do not change refundable ownership."},"REGISTRY":{"description":"Aztec Registry. If its canonical rollup is no longer ROLLUP, anyone can freeze this portal."},"FPC_FUNDER":{"description":"Receives FPC_FUNDING_CUT from every deposit and withdrawal to fund Aztec fees for zk.money users."},"GLOBAL_LIMIT":{"description":"Deposit capacity (wei), refilling at RATE per second. Withdrawals are only limited by a hardcoded per-transaction cap.","type":"RISK_PARAMETER"}}
      implementationNames:
+        {"eth:0xD7Ae00b91ba0B8e0240B22Cd75fE447d177C260f":"OxidePortal"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

## Source code changes

```diff
.../aztecnetwork/.flat/ZkMoneyPortal_sUSDS.sol     | 5266 ++++++++++++++++++++
 1 file changed, 5266 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790759557 (main branch discovery), not current.

```diff
    contract HonkVerifier (eth:0x098f47c00F4df22a8030746Eb11378236C24b4bC) [aztecnetwork/HonkVerifier_v5] {
    +++ description: UltraHonk verifier for Aztec v5 epoch proofs with an immutable verification key.
      template:
-        "aztecnetwork/HonkVerifier"
+        "aztecnetwork/HonkVerifier_v5"
      description:
-        "ZK proof verification contract."
+        "UltraHonk verifier for Aztec v5 epoch proofs with an immutable verification key."
+++ description: Root-rollup circuit verification key hash embedded in the verified Solidity source.
+++ severity: HIGH
      values.verificationKeyHash:
+        "0x2f0ca3e610369fc41f7fb8a69995a96428fbf69d7dffd2b576e63ba4d9511ee1"
      fieldMeta:
+        {"verificationKeyHash":{"severity":"HIGH","description":"Root-rollup circuit verification key hash embedded in the verified Solidity source.","type":"CODE_CHANGE"}}
    }
```

```diff
    contract ZkMoneyPortal (eth:0xdf410ad448A0f7165181FBdB32f8896f4a0d9449) [zkmoney/ZkMoneyPortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint.
      description:
-        "Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. Withdrawals within the frozen checkpoint and epoch bounds remain available alongside refunds that need a zk proof and a TEE signature. L2 transfers are not disabled but do not change refundable ownership."
+        "Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint."
    }
```

Generated with discovered.json: 0xec03ab5174612a74b5e36333140d18ddcf2154d8

# Diff at Mon, 05 Oct 2026 09:38:03 GMT:

- id: da551634
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cd994874bd99b18ba1f55be2a7905cd3e3005273 block: 1790759557
- current timestamp: 1790759557

## Description

Ossification review of zk.money: ZkMoneyPortal field severities follow the ossification spec.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790759557 (main branch discovery), not current.

```diff
    contract ZkMoneyPortal (eth:0xdf410ad448A0f7165181FBdB32f8896f4a0d9449) [zkmoney/ZkMoneyPortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. Withdrawals within the frozen checkpoint and epoch bounds remain available alongside refunds that need a zk proof and a TEE signature. L2 transfers are not disabled but do not change refundable ownership.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta._$l2Portal.severity:
-        "HIGH"
      fieldMeta._$frozen.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x431f5551f1bf088434baddca14a45cc03c495777

# Diff at Wed, 30 Sep 2026 09:13:57 GMT:

- id: 32c985ef
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@df7975d6096e92768505eb20f806b1e0c1cad811 block: 1789471807
- current timestamp: 1790759557

## Description

Config: Add the zk.money escrow (ZkMoneyPortal), which uses the Aztec canonical messaging bridge. The full discovery is in the zkmoney config and not shown here for clarity.

## Watched changes

```diff
    contract ZkMoneyPortal (eth:0xdf410ad448A0f7165181FBdB32f8896f4a0d9449) [zkmoney/ZkMoneyPortal] {
    +++ description: Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. Withdrawals within the frozen checkpoint and epoch bounds remain available alongside refunds that need a zk proof and a TEE signature. L2 transfers are not disabled but do not change refundable ownership.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      name:
+        "ZkMoneyPortal"
      template:
+        "zkmoney/ZkMoneyPortal"
      sourceHashes:
+        ["0x4abb439f2218670904cdae29f2663f412a1ca4d63284a05120c764dc8eed141e"]
      description:
+        "Escrow of zk.money on the Aztec Network. A withdrawal needs both a proven Aztec L2->L1 message from the zk.money L2 contract and a signature from a registered TEE signer. Anyone can register a TEE signer with a fresh AWS Nitro attestation of an approved enclave image. Once the Aztec Registry's canonical rollup is no longer ROLLUP, anyone can permanently freeze the portal, stopping deposits and fixing the refund snapshot at the last proven checkpoint. Withdrawals within the frozen checkpoint and epoch bounds remain available alongside refunds that need a zk proof and a TEE signature. L2 transfers are not disabled but do not change refundable ownership."
      critical:
+        true
      deployerAddress:
+        "eth:0x8c5EE3f90cA6D24eD2e2c1817f0caEE89e521601"
      sinceTimestamp:
+        1790298635
      sinceBlock:
+        26051097
      values:
+        {"_$cachedAvailable":"49994487527849187076802","_$freezeArchive":"0x0000000000000000000000000000000000000000000000000000000000000000","_$freezeCheckpointCount":0,"_$freezeCheckpointNumber":0,"_$freezeEpochNumber":0,"_$frozen":false,"_$initialized":true,"_$l2Portal":"0x015ca4a43f83d08a038c36c06ca92527f120dc1f9176ea85d1ea347decaf444d","_$lastUpdatedTime":1790759147,"$immutable":true,"approvedPcr0Hashes":["0x9c846102f8ac909695f7176cec0f60380ac770286bb9eec459d6152f6e676988"],"FPC_FUNDER":"eth:0x37cD81C39Bf276ea7e1c6a416A254f688c70eAFb","FPC_FUNDING_CUT":"100000000000000000","FROZEN_DEPOSIT_REFUND_VERIFIER":"eth:0xa2fd594dCA2d598aF231d615E5D34903154C3cCe","FROZEN_NOTES_REFUND_VERIFIER":"eth:0x0694fF404DDA586C73EfCe21f34fe084541BB877","getCurrentAvailable":"50000000000000000000000","GLOBAL_LIMIT":"50000000000000000000000","INBOX":"eth:0x7d4Ef0676c2032bbCC09227501D34d86641ab8cA","L2_PORTAL":"0x015ca4a43f83d08a038c36c06ca92527f120dc1f9176ea85d1ea347decaf444d","OUTBOX":"eth:0x5B062aB5fD3A66BC7e73b04CeD38587673b6A2D7","owner":"eth:0x0000000000000000000000000000000000000000","RATE":"578703703703703703","REGISTRY":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","ROLLUP":"eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34","ROLLUP_VERSION":4248422647,"TEE_ATTESTATION_MAX_AGE":3600,"TEE_CERT_MANAGER":"eth:0xdfe52FD98aa0Cc8Ce7778a2b00ac7B7Dc9595875","TEE_NITRO_VALIDATOR":"eth:0x0119bC52a09Ac6e7998378BadC16D0e9A866Be56","teeSigners":["eth:0xdFd008642F54aCD44A2a03438A86A25f55c4D3Bc","eth:0xefc45B71e9432a6149a7d52f11a125A19E3A11DC"],"UNDERLYING":"eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","UNPROCESSED_DEPOSIT_REFUND_VERIFIER":"eth:0x5C487AEb500BD0fE65fe52Be7e55a150c3220FA5"}
      fieldMeta:
+        {"owner":{"severity":"HIGH"},"approvedPcr0Hashes":{"severity":"HIGH","description":"Hashes of the AWS Nitro enclave images (PCR0) whose attestations can register TEE signers."},"teeSigners":{"description":"Registered TEE signers. Registrations are permanent."},"_$l2Portal":{"severity":"HIGH","description":"zk.money token contract on Aztec whose L2->L1 messages can release funds."},"_$frozen":{"severity":"HIGH","description":"Whether the portal is permanently frozen. A frozen portal accepts no deposits. Withdrawals within the frozen checkpoint and epoch bounds remain available alongside refunds against the frozen state. L2 transfers are not disabled but do not change refundable ownership."},"REGISTRY":{"description":"Aztec Registry. If its canonical rollup is no longer ROLLUP, anyone can freeze this portal."},"FPC_FUNDER":{"description":"Receives FPC_FUNDING_CUT from every deposit and withdrawal to fund Aztec fees for zk.money users."},"GLOBAL_LIMIT":{"description":"Deposit capacity (wei), refilling at RATE per second. Withdrawals are only limited by a hardcoded per-transaction cap.","type":"RISK_PARAMETER"}}
      implementationNames:
+        {"eth:0xdf410ad448A0f7165181FBdB32f8896f4a0d9449":"OxidePortal"}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

## Source code changes

```diff
.../projects/aztecnetwork/.flat/ZkMoneyPortal.sol  | 5265 ++++++++++++++++++++
 1 file changed, 5265 insertions(+)
```

Generated with discovered.json: 0xd2ed949956844550ab8ff6111a3371117b0817e3

# Diff at Tue, 15 Sep 2026 11:31:40 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a35dcf63dd3a2006e7759c0ac66a3c7d5e615ed9 block: 1787151120
- current timestamp: 1789471807

## Description

Revoker changed: This is used to revoke vesting token positions.

## Watched changes

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry] {
    +++ description: AZTEC token-position Registry referenced by the ProtocolTreasury for its activation cutoff and by other ecosystem vesting contracts.
+++ description: Address used by ATP positions as the revocation authority.
      values.getRevoker:
-        "eth:0xA70D1A21b251eE5F15C4aD77179114d70917F0Bf"
+        "eth:0x92Ba0FD39658105FaC4dF2B9BADE998B5816b350"
    }
```

Generated with discovered.json: 0x58d6fa812da486580c22090cddc233c63f35ac83

# Diff at Wed, 19 Aug 2026 14:30:13 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d2e2bc06ec20855418beac0870bda56fe35159a1 block: 1785325171
- current timestamp: 1787149104

## Description

The Registry owner (EOA) appointed a one-shot revocation payload, which then marked 29 milestone ATPs with a total allocation of 35,579,336 AZTEC as revoked. The ATPs are token vaults that vest over time to a given beneficiary address. This is Aztec Labs internal accounting, not DAO related.

## Watched changes

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry] {
    +++ description: AZTEC token-position Registry referenced by the ProtocolTreasury for its activation cutoff and by other ecosystem vesting contracts.
+++ description: Address used by ATP positions as the revocation authority.
      values.getRevoker:
-        "eth:0x92Ba0FD39658105FaC4dF2B9BADE998B5816b350"
+        "eth:0xA70D1A21b251eE5F15C4aD77179114d70917F0Bf"
    }
```

Generated with discovered.json: 0xeb6a6b3452a25ce402ae0eeea93afe8b6384558c

# Diff at Wed, 29 Jul 2026 11:40:44 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8fc71653df107a65d06ec19257b0c3f4f6ed070d block: 1784814808
- current timestamp: 1785325171

## Description

The existing three-day slashing pause expired (the `slashingDisabledUntil` value did not change), so slash payload execution is enabled again.

## Watched changes

```diff
    contract Slasher (eth:0xCD6855470A01aBcd989126A1183Fb50673952548) [aztecnetwork/Slasher] {
    +++ description: Executes payload actions submitted by the authorized slashing proposer or Governance. Execution is blocked while slashing is disabled or when the vetoer has vetoed the payload; voting and execution-delay rules are enforced by the proposer, while Governance can bypass the proposer.
+++ description: Whether slash payload execution is currently enabled.
      values.isSlashingEnabled:
-        false
+        true
    }
```

Generated with discovered.json: 0x351255fab4b01b1fd251a72432169fa64318b666

# Diff at Thu, 23 Jul 2026 13:54:50 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@efd03446560a8d585747f124c71622cbfa33fca4 block: 1784623722
- current timestamp: 1784814808

## Description

Slashing was disabled for ~ three more days, until July 26.

## Watched changes

```diff
    contract Slasher (eth:0xCD6855470A01aBcd989126A1183Fb50673952548) [aztecnetwork/Slasher] {
    +++ description: Executes payload actions submitted by the authorized slashing proposer or Governance. Execution is blocked while slashing is disabled or when the vetoer has vetoed the payload; voting and execution-delay rules are enforced by the proposer, while Governance can bypass the proposer.
+++ description: Timestamp until which slash payload execution is disabled.
      values.slashingDisabledUntil:
-        1784800907
+        1785056291
    }
```

Generated with discovered.json: 0x0346938a2615d99eda2e2a0258121efa05014fd2

# Diff at Tue, 21 Jul 2026 08:50:05 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f20722ea086c21a6e3dedded355fc3e24528daf0 block: 1784111155
- current timestamp: 1784623722

## Description

Slashing vetoed for 3d (will be extended to cover payloads targeting epochs until incl. july 21 10pm).

Reason: The grace period after the v5 upgrade was miscommunicated to be 1 week while it was actually 1 day only.

## Watched changes

```diff
    contract Slasher (eth:0xCD6855470A01aBcd989126A1183Fb50673952548) [aztecnetwork/Slasher] {
    +++ description: Executes payload actions submitted by the authorized slashing proposer or Governance. Execution is blocked while slashing is disabled or when the vetoer has vetoed the payload; voting and execution-delay rules are enforced by the proposer, while Governance can bypass the proposer.
+++ description: Whether slash payload execution is currently enabled.
      values.isSlashingEnabled:
-        true
+        false
+++ description: Timestamp until which slash payload execution is disabled.
      values.slashingDisabledUntil:
-        0
+        1784800907
    }
```

Generated with discovered.json: 0x467ebd7439da328770b5b8a8eb9a5e19dfbedfde

# Diff at Wed, 15 Jul 2026 14:36:45 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f7af7acf78353eb0f2e778e3bdc15c8a9812fea6 block: 1783513321
- current timestamp: 1784111155

## Description

Aztec v5 is canonical with its current verifier, messaging, reward, and slashing stack; The immutable escape patch via Escape Hatch remains and the Rollup config is hardened against malicious governance.

## Watched changes

```diff
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) [aztecnetwork/GovernanceProposer] {
    +++ description: Intermediary contract through which the designated proposer for each L2 slot can signal support for an L1 payload. A signalling round comprises 1000 slots. A payload that receives at least 600 signals can be submitted to the L1 Governance contract within the configured lifetime.
+++ description: Rollup instance whose checkpoint proposers can signal proposals.
      values.getInstance:
-        "eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962"
+        "eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34"
    }
```

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0","description":"recover AZTEC from any implicit or earmarked accounting bucket and recover any non-AZTEC token held by the distributor.","role":".registryOwner"}
      receivedPermissions.3.condition:
-        "slashing is enabled and the payload has not been vetoed."
      receivedPermissions.3.role:
-        ".GOVERNANCE"
+        ".registryOwner"
      receivedPermissions.3.description:
-        "execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime."
+        "recover AZTEC from any implicit or earmarked accounting bucket and recover any non-AZTEC token held by the distributor."
      receivedPermissions.3.from:
-        "eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb"
+        "eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3"
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34","description":"change the sequencer reward share and checkpoint reward, only increase the mana target, update proving cost within its step and cooldown bounds, update validator entry-queue limits subject to nonzero normal-phase limits and bounded bootstrap settings, queue or cancel a Slasher replacement subject to the replacement delay, set the EscapeHatch once if still unset, and transfer or renounce ownership.","role":".owner"}
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34","description":"slash and eject validators while this contract is configured as the active Slasher.","role":".getSlasher","condition":"the active Slasher authorizes the call under its own execution rules.","via":[{"address":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","condition":"slashing is enabled and the payload has not been vetoed."}]}
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","description":"execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime.","role":".GOVERNANCE","condition":"slashing is enabled and the payload has not been vetoed."}
      directlyReceivedPermissions.0:
-        {"permission":"act","from":"eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb","description":"execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime.","role":".GOVERNANCE","condition":"slashing is enabled and the payload has not been vetoed."}
      directlyReceivedPermissions.1:
+        {"permission":"act","from":"eth:0xCD6855470A01aBcd989126A1183Fb50673952548","description":"execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime.","role":".GOVERNANCE","condition":"slashing is enabled and the payload has not been vetoed."}
    }
```

```diff
-   Status: DELETED
    contract RewardBooster (eth:0x1CbB707Bd7b4Fd2BcED6D96d84372fb428e93D80) [aztecnetwork/RewardBooster]
    +++ description: Calculates boosted reward shares for active provers based on a configured curve, incentivizing consistent participation.
```

```diff
-   Status: DELETED
    contract FeeJuicePortal (eth:0x2891F8b941067F8B5a3F34545A30Cf71E3E23617) [aztecnetwork/FeeJuicePortal]
    +++ description: One-way gas bridge: Escrows the fee asset (AZTEC) used to pay for L2 mana (gas). Users deposit tokens here, which are minted on L2 via the Inbox. The Rollup contract holds exclusive rights to withdraw tokens from this portal to distribute them as rewards to L1 sequencers and provers. Apart from that, this escrow does NOT afford a way to withdraw tokens.
```

```diff
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) [aztecnetwork/Registry] {
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
+++ description: The latest registered rollup instance, treated as canonical by the Aztec contracts.
      values.getCanonicalRollup:
-        "eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962"
+        "eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34"
+++ description: The Registry-selected reward distributor. An existing Rollup keeps the distributor fixed at its deployment and is not retargeted when this pointer changes.
      values.getRewardDistributor:
-        "eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0"
+        "eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3"
+++ description: Registered rollup version identifiers in insertion order.
      values.getVersion.2:
+        4248422647
+++ description: Number of rollup versions registered in the registry.
      values.numberOfVersions:
-        2
+        3
    }
```

```diff
-   Status: DELETED
    contract RewardDistributor (eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0) [aztecnetwork/RewardDistributor]
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract, as defined by the Registry, can draw from the implicit reward pool while any address can claim only funds explicitly earmarked to it.
```

```diff
-   Status: DELETED
    contract Slasher (eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb) [aztecnetwork/Slasher]
    +++ description: Executes payload actions submitted by the authorized slashing proposer or Governance. Execution is blocked while slashing is disabled or when the vetoer has vetoed the payload; voting and execution-delay rules are enforced by the proposer, while Governance can bypass the proposer.
```

```diff
-   Status: DELETED
    contract EscapeHatch (eth:0x8c189ead28D5987A48e522162f9225124D50AD1B) [aztecnetwork/EscapeHatch]
    +++ description: Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. Candidates post a bond of 332,000,000 AZTEC and enter the candidate set. For each hatch, the contract snapshots the eligible set and uses RANDAO to select one designated proposer; posting a bond does not grant immediate proposal rights. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any eligible bonded candidates.
```

```diff
-   Status: DELETED
    contract Inbox (eth:0x8Dbf0b6ed495baAb6062f5D5365aF3C1B2ed4578) [aztecnetwork/Inbox]
    +++ description: Facilitates canonical L1 to L2 communication. It accepts messages (including fee asset deposits) from L1, accumulates them in an append-only frontier tree per checkpoint, and forces the Sequencers and the Rollup contract to sequentially consume the roots of these message trees, ensuring message inclusion.
```

```diff
-   Status: DELETED
    contract TallySlashingProposer (eth:0xa4a38fD0108C00983E75616b638Ff3321FD26958) [N/A]
    +++ description: None
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) [aztecnetwork/GSE] {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transferred to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
+++ description: Latest rollup registered in the GSE. Validators assigned to the bonus instance follow this address.
      values.getLatestRollup:
-        "eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962"
+        "eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34"
    }
```

```diff
-   Status: DELETED
    contract SlashPayloadCloneable (eth:0xAA43220b7eb7c8Ffe75bc9C483f3C07b0a55B445) [aztecnetwork/SlashPayloadCloneable]
    +++ description: A template for specific slashing payload contracts deployed deterministically to encode one or more slashing actions (validators and amounts) that the Slasher executes.
```

```diff
-   Status: DELETED
    contract Rollup (eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962) [N/A]
    +++ description: None
```

```diff
    contract SlashVeto Council (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb"
+        "eth:0xCD6855470A01aBcd989126A1183Fb50673952548"
    }
```

```diff
-   Status: DELETED
    contract Outbox (eth:0xc9698B7AdEf9ee63F3Bf5cFF38086e4E836579f0) [aztecnetwork/Outbox]
    +++ description: Facilitates L2 to L1 communication. It stores the roots of L2 to L1 message trees per epoch, which are inserted by the Rollup contract. Users and portals can consume these messages on L1 by providing a Merkle proof against the stored root. A nullifier bitmap prevents double consumption.
```

```diff
+   Status: CREATED
    contract HonkVerifier (eth:0x098f47c00F4df22a8030746Eb11378236C24b4bC) [aztecnetwork/HonkVerifier]
    +++ description: ZK proof verification contract.
```

```diff
+   Status: CREATED
    contract RewardBooster (eth:0x4490cAb7Ce3499353E1b0090b9e530c1AD03B551) [aztecnetwork/RewardBooster]
    +++ description: Calculates boosted reward shares for active provers based on a configured curve, incentivizing consistent participation.
```

```diff
+   Status: CREATED
    contract RollupOperationsExtLib (eth:0x516f010C9AB452d70E0c6f78b9E698249a66d2AC) [aztecnetwork/RollupOperationsExtLib]
    +++ description: Library immutably linked into the Rollup for checkpoint proposal, proof verification, pruning, and chain-tip operations. Its functions operate on the calling Rollup's storage through DELEGATECALL, so direct getter calls on the library are ignored.
```

```diff
+   Status: CREATED
    contract RewardDistributor (eth:0x555bAAc4757A89f1CE0c84fA35afE9dD7aa8E1d3) [aztecnetwork/RewardDistributor]
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract, as defined by the Registry, can draw from the implicit reward pool while any address can claim only funds explicitly earmarked to it.
```

```diff
+   Status: CREATED
    contract SlashPayloadCloneable (eth:0x57576AbA1932df7Cc30F971ACC9d4Fc6E86B6e87) [aztecnetwork/SlashPayloadCloneable]
    +++ description: A template for specific slashing payload contracts deployed deterministically to encode one or more slashing actions (validators and amounts) that the Slasher executes.
```

```diff
+   Status: CREATED
    contract Outbox (eth:0x5B062aB5fD3A66BC7e73b04CeD38587673b6A2D7) [aztecnetwork/Outbox]
    +++ description: Facilitates L2 to L1 communication. It stores the roots of L2 to L1 message trees per epoch, which are inserted by the Rollup contract. Users and portals can consume these messages on L1 by providing a Merkle proof against the stored root. A nullifier bitmap prevents double consumption.
```

```diff
+   Status: CREATED
    contract Inbox (eth:0x7d4Ef0676c2032bbCC09227501D34d86641ab8cA) [aztecnetwork/Inbox]
    +++ description: Facilitates canonical L1 to L2 communication. It accepts messages (including fee asset deposits) from L1, accumulates them in an append-only frontier tree per checkpoint, and forces the Sequencers and the Rollup contract to sequentially consume the roots of these message trees, ensuring message inclusion.
```

```diff
+   Status: CREATED
    contract SlashingProposer (eth:0x8A36b8F2Ca71D8d8Bd98e03Ebf8B4D0939Daf0bA) [aztecnetwork/SlashingProposer]
    +++ description: Collects one signed slashing ballot from the designated proposer in each slot. After the execution delay, anyone can tally the ballots per validator and penalty level, deploy the resulting payload, and ask the Slasher to execute it before the round expires.
```

```diff
+   Status: CREATED
    contract Rollup (eth:0x91fF8bbD8Ebb07893010D50A48A1609e5EBd8E34) [aztecnetwork/Rollup]
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
```

```diff
+   Status: CREATED
    contract FeeJuicePortal (eth:0xaf73Dd51D1eb8a079BB097f39c832cDD00ac691c) [aztecnetwork/FeeJuicePortal]
    +++ description: One-way gas bridge: Escrows the fee asset (AZTEC) used to pay for L2 mana (gas). Users deposit tokens here, which are minted on L2 via the Inbox. The Rollup contract holds exclusive rights to withdraw tokens from this portal to distribute them as rewards to L1 sequencers and provers. Apart from that, this escrow does NOT afford a way to withdraw tokens.
```

```diff
+   Status: CREATED
    contract Slasher (eth:0xCD6855470A01aBcd989126A1183Fb50673952548) [aztecnetwork/Slasher]
    +++ description: Executes payload actions submitted by the authorized slashing proposer or Governance. Execution is blocked while slashing is disabled or when the vetoer has vetoed the payload; voting and execution-delay rules are enforced by the proposer, while Governance can bypass the proposer.
```

```diff
+   Status: CREATED
    contract RewardExtLib (eth:0xD6E890c615d6f99681a00771C20ed04516288898) [aztecnetwork/RewardExtLib]
    +++ description: Library immutably linked into the Rollup for sequencer and prover reward accounting. Its functions operate on the calling Rollup's storage through DELEGATECALL, so direct getter calls on the library are ignored.
```

```diff
+   Status: CREATED
    contract ValidatorOperationsExtLib (eth:0xe4F0b9769Ca04a6E3d93b5BA732b5aD80797D411) [aztecnetwork/ValidatorOperationsExtLib]
    +++ description: Library immutably linked into the Rollup for validator entry, exits, slashing, and Slasher rotation. Its functions operate on the calling Rollup's storage through DELEGATECALL, so direct getter calls on the library are ignored.
```

```diff
+   Status: CREATED
    contract EscapeHatch (eth:0xF459348962F5eA3A9A101826B03A2CE1F459E51A) [aztecnetwork/EscapeHatch]
    +++ description: Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. Candidates post a bond of 332,000,000 AZTEC and enter the candidate set. For each hatch, the contract snapshots the eligible set and uses RANDAO to select one designated proposer; posting a bond does not grant immediate proposal rights. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any eligible bonded candidates.
```

## Source code changes

```diff
.../{.flat@1783513321 => .flat}/EscapeHatch.sol    |   222 +-
 .../{.flat@1783513321 => .flat}/FeeJuicePortal.sol |   204 +-
 .../projects/aztecnetwork/.flat/HonkVerifier.sol   |  5666 +++++++
 .../{.flat@1783513321 => .flat}/Inbox.sol          |   223 +-
 .../{.flat@1783513321 => .flat}/Outbox.sol         |   343 +-
 .../{.flat@1783513321 => .flat}/RewardBooster.sol  |    93 +-
 .../RewardDistributor.sol                          |   173 +-
 .../projects/aztecnetwork/.flat/RewardExtLib.sol   | 13721 +++++++++++++++++
 .../{.flat@1783513321 => .flat}/Rollup.sol         | 14592 ++++++++++---------
 .../aztecnetwork/.flat/RollupOperationsExtLib.sol  | 13987 ++++++++++++++++++
 .../SlashPayloadCloneable.sol                      |    11 +-
 .../SlashingProposer.sol}                          |   211 +-
 .../.flat/ValidatorOperationsExtLib.sol            | 12215 ++++++++++++++++
 13 files changed, 54034 insertions(+), 7627 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1783513321 (main branch discovery), not current.

```diff
    contract CoinIssuer (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6) [aztecnetwork/CoinIssuer] {
    +++ description: Manages the inflation and minting schedule of the Aztec token. It enforces an annual percentage cap and mints new tokens for the budget.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","description":"mint unlimited amounts of the AZTEC token and transfer the ownership of the contract.","role":".owner"}]
      fieldMeta.owner:
+        {"description":"Owner of the CoinIssuer."}
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","description":"mint AZTEC only through the CoinIssuer's capped issuance function. The CoinIssuer exposes no path to transfer or renounce ownership of the AZTEC token.","role":".owner"}]
    }
```

```diff
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) [aztecnetwork/GovernanceProposer] {
    +++ description: Intermediary contract through which the designated proposer for each L2 slot can signal support for an L1 payload. A signalling round comprises 1000 slots. A payload that receives at least 600 signals can be submitted to the L1 Governance contract within the configured lifetime.
      description:
-        "Intermediary contract that allows the L2 Sequencers operating the canonical rollup (as defined by the Registry) to submit formal proposals to the L1 Governance contract by signalling their support of any smart contract payload on L1 with each checkpoint proposal. A signalling round comprises 1000 checkpoints. 600 signals or more during one round allow submitting the payload as a governance proposal."
+        "Intermediary contract through which the designated proposer for each L2 slot can signal support for an L1 payload. A signalling round comprises 1000 slots. A payload that receives at least 600 signals can be submitted to the L1 Governance contract within the configured lifetime."
      fieldMeta.getGovernance.description:
-        "Governance contract to which successful signalling rounds are submitted."
+        "Current Registry owner to which successful signalling rounds are submitted."
      fieldMeta.ROUND_SIZE:
+        {"description":"Number of slots in one sequencer signalling round."}
      fieldMeta.QUORUM_SIZE:
+        {"description":"Number of signals a payload needs to win a signalling round."}
      fieldMeta.EXECUTION_DELAY_IN_ROUNDS:
+        {"description":"Number of complete rounds after signalling before the winning payload can be submitted to Governance."}
      fieldMeta.LIFETIME_IN_ROUNDS:
+        {"description":"Maximum age of a winning signalling round that can still be submitted to Governance."}
    }
```

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6","description":"mint new AZTEC within the annual cap, accept ownership of the AZTEC token when pending, and transfer or renounce CoinIssuer ownership.","role":".owner","via":[{"address":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","condition":"GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block."}]}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","description":"register a new canonical rollup version, update the Registry-selected reward distributor pointer, and transfer or renounce Registry ownership. Updating the pointer does not change a distributor fixed in an already deployed Rollup.","role":".owner"}
      receivedPermissions.0.via:
-        [{"address":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","condition":"the GATED_UNTIL timestamp has passed."}]
      receivedPermissions.0.role:
-        ".owner"
+        ".registryOwner"
      receivedPermissions.0.description:
-        "mint new AZTEC in the bounds of the minting caps"
+        "recover AZTEC from any implicit or earmarked accounting bucket and recover any non-AZTEC token held by the distributor."
      receivedPermissions.0.from:
-        "eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6"
+        "eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0"
      receivedPermissions.1.condition:
+        "slashing is enabled and the payload has not been vetoed."
      receivedPermissions.1.role:
-        ".owner"
+        ".GOVERNANCE"
      receivedPermissions.1.description:
-        "register a new canonical rollup version and replace the reward distributor used by the network."
+        "execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime."
      receivedPermissions.1.from:
-        "eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298"
+        "eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb"
      receivedPermissions.2.condition:
+        "GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block."
      receivedPermissions.2.description:
-        "execute slashing payloads directly, bypassing the proposer address but still subject to vetoes and temporary slashing disablement."
+        "relay arbitrary calls and ETH from the ProtocolTreasury."
      receivedPermissions.2.from:
-        "eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb"
+        "eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a"
      receivedPermissions.3.description:
-        "set governance once, change the proof-of-possession gas limit, and add new rollup addresses that make bonus-instance validators effective on the latest rollup."
+        "set Governance once if still unset, change the proof-of-possession gas limit (including to a value that prevents new deposits), add a new latest rollup that controls bonus-instance validators, and transfer or renounce ownership."
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb","description":"execute arbitrary payload actions through the Slasher, bypassing all proposer validation including ballots, quorum, target construction, delay, and lifetime.","role":".GOVERNANCE","condition":"slashing is enabled and the payload has not been vetoed."}
      directlyReceivedPermissions.0.condition:
-        "the GATED_UNTIL timestamp has passed."
+        "GATED_UNTIL has passed, the oldest unmarked Governance proposal was created after the ATP-derived activation timestamp, and markNext was not called in the same block."
    }
```

```diff
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) [aztecnetwork/Registry] {
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
      fieldMeta.owner.description:
-        "The governance owner of the registry."
+        "Owner of the Registry."
      fieldMeta.getGovernance.description:
-        "The governance contract controlling the registry."
+        "The current Registry owner, which controls registration and the Registry-selected reward distributor."
      fieldMeta.getRewardDistributor.description:
-        "The reward distributor currently used by the canonical rollup."
+        "The Registry-selected reward distributor. An existing Rollup keeps the distributor fixed at its deployment and is not retargeted when this pointer changes."
    }
```

```diff
    contract RewardDistributor (eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0) [aztecnetwork/RewardDistributor] {
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract, as defined by the Registry, can draw from the implicit reward pool while any address can claim only funds explicitly earmarked to it.
+++ description: Current owner of the linked Registry, resolved by the RewardDistributor at call time.
      values.registryOwner:
+        "eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"
      fieldMeta.registryOwner:
+        {"description":"Current owner of the linked Registry, resolved by the RewardDistributor at call time."}
    }
```

```diff
    contract Slasher (eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb) [aztecnetwork/Slasher] {
    +++ description: Executes payload actions submitted by the authorized slashing proposer or Governance. Execution is blocked while slashing is disabled or when the vetoer has vetoed the payload; voting and execution-delay rules are enforced by the proposer, while Governance can bypass the proposer.
      description:
-        "The executor contract for penalties. It receives authorization to slash validator stakes, subject to an execution delay and a vetoer."
+        "Executes payload actions submitted by the authorized slashing proposer or Governance. Execution is blocked while slashing is disabled or when the vetoer has vetoed the payload; voting and execution-delay rules are enforced by the proposer, while Governance can bypass the proposer."
      fieldMeta.GOVERNANCE.description:
-        "Governance address with emergency authority to execute slash payloads directly."
+        "Governance address allowed to execute slash payloads directly."
    }
```

```diff
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) [aztecnetwork/ProtocolTreasury] {
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
      directlyReceivedPermissions.0.description:
-        "mint new AZTEC in the bounds of the minting caps"
+        "mint new AZTEC within the annual cap, accept ownership of the AZTEC token when pending, and transfer or renounce CoinIssuer ownership."
      fieldMeta.GATED_UNTIL:
+        {"description":"Earliest timestamp at which the treasury relay gate can open. The additional ATP and proposal-ordering conditions still apply."}
      fieldMeta.getActivationTimestamp:
+        {"description":"ATP-derived cutoff timestamp. A Governance proposal relaying through the treasury must have been created after this cutoff."}
    }
```

```diff
-   Status: DELETED
    contract HonkVerifier (eth:0x70aEDda427f26480D240bc0f4308ceDec8d31348) [aztecnetwork/HonkVerifier]
    +++ description: ZK proof verification contract.
```

```diff
    contract EscapeHatch (eth:0x8c189ead28D5987A48e522162f9225124D50AD1B) [aztecnetwork/EscapeHatch] {
    +++ description: Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. Candidates post a bond of 332,000,000 AZTEC and enter the candidate set. For each hatch, the contract snapshots the eligible set and uses RANDAO to select one designated proposer; posting a bond does not grant immediate proposal rights. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any eligible bonded candidates.
      description:
-        "Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. The committee is circumvented by allowing proposals by anyone who is able to post a large bond of 332,000,000 AZTEC. It maintains a set of bonded candidates and deterministically selects a designated proposer for a given 'hatch' period using RANDAO. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any bonded candidates."
+        "Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. Candidates post a bond of 332,000,000 AZTEC and enter the candidate set. For each hatch, the contract snapshots the eligible set and uses RANDAO to select one designated proposer; posting a bond does not grant immediate proposal rights. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any eligible bonded candidates."
    }
```

```diff
    EOA  (eth:0x92Ba0FD39658105FaC4dF2B9BADE998B5816b350) {
    +++ description: None
      receivedPermissions.0.description:
-        "set the time at which the ProtocolTreasury funds can be transfered and manage staker implementations referenced by this contract."
+        "add and resolve milestones, register staker implementations, set revoker roles, only decrease the execution and token unlock timestamps, and transfer or renounce ownership."
    }
```

```diff
    contract AZTEC Token (eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2) [aztecnetwork/Aztec] {
    +++ description: AZTEC token contract
      fieldMeta:
+        {"owner":{"description":"Owner of the AZTEC token."},"pendingOwner":{"description":"Address nominated to become the AZTEC token owner."}}
    }
```

```diff
    contract TallySlashingProposer (eth:0xa4a38fD0108C00983E75616b638Ff3321FD26958) [N/A] {
    +++ description: None
      template:
-        "aztecnetwork/TallySlashingProposer"
      description:
-        "Aggregates validator committee votes for slashing. Once a round reaches quorum and the execution delay has passed, it builds a slash payload and asks the Slasher to execute it."
      receivedPermissions.0.condition:
+        "matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed."
      receivedPermissions.0.description:
-        "execute slashing payloads that slash validators, unless slashing is currently disabled or the payload has been vetoed."
+        "execute payload actions accepted by its validator-ballot tally after the proposer-enforced delay."
      values.getRound:
+        []
      fieldMeta:
-        {"INSTANCE":{"description":"Rollup instance whose validator committees vote through this proposer."},"SLASHER":{"description":"Slasher that executes accepted payloads from this proposer."},"SLASH_PAYLOAD_IMPLEMENTATION":{"description":"Cloneable payload implementation used to deploy concrete slashing payloads."},"COMMITTEE_SIZE":{"description":"Number of validators expected in each committee."},"QUORUM":{"description":"Minimum number of validator votes needed to accept a slashing round."},"ROUND_SIZE":{"description":"Number of slots in a slashing voting round."},"ROUND_SIZE_IN_EPOCHS":{"description":"Number of epochs covered by a slashing voting round."},"EXECUTION_DELAY_IN_ROUNDS":{"description":"Number of rounds that must pass before an accepted slashing round can be executed."},"LIFETIME_IN_ROUNDS":{"description":"Number of rounds for which a slashing round remains executable."},"SLASH_AMOUNT_SMALL":{"description":"Small slash amount applied per voted slash unit."},"SLASH_AMOUNT_MEDIUM":{"description":"Medium slash amount applied per voted slash unit."},"SLASH_AMOUNT_LARGE":{"description":"Large slash amount applied per voted slash unit."}}
      category:
-        {"name":"Local Infrastructure","priority":5}
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb","description":"execute payload actions produced from validator ballots, including validator slashes.","role":".PROPOSER","condition":"matching ballots meet the proposer quorum, the execution delay has elapsed, the voting round is still within its lifetime, slashing is enabled, and the payload has not been vetoed."}]
    }
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) [aztecnetwork/GSE] {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transferred to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
      description:
-        "Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transfered to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version."
+        "Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transferred to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version."
      fieldMeta.getGovernance.description:
-        "Governance contract receiving voting power from staked validators."
+        "One-time configured contract receiving voting power from staked validators."
      fieldMeta.getLatestRollup.description:
-        "Latest rollup registered in the GSE."
+        "Latest rollup registered in the GSE. Validators assigned to the bonus instance follow this address."
      fieldMeta.owner.description:
-        "Governance owner of the GSE."
+        "Owner of the GSE."
    }
```

```diff
    contract SlashPayloadCloneable (eth:0xAA43220b7eb7c8Ffe75bc9C483f3C07b0a55B445) [aztecnetwork/SlashPayloadCloneable] {
    +++ description: A template for specific slashing payload contracts deployed deterministically to encode one or more slashing actions (validators and amounts) that the Slasher executes.
      description:
-        "A template for specific slashing payload contracts deployed deterministically to encode a slashing action (who to slash and how much) that the Slasher executes."
+        "A template for specific slashing payload contracts deployed deterministically to encode one or more slashing actions (validators and amounts) that the Slasher executes."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Rollup (eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962) [N/A] {
    +++ description: None
      template:
-        "aztecnetwork/Rollup"
      description:
-        "Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates."
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f","description":"deposit and withdraw validator stake for its own GSE instance and, while it is the latest Rollup, for the bonus instance; cast all available own-instance and applicable bonus-instance power as yea on qualifying sequencer-signalled proposals.","role":".getLatestRollup"}
      values.constructorArgs:
-        {"_feeAsset":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","_stakingAsset":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","_gse":"eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f","_epochProofVerifier":"eth:0x70aEDda427f26480D240bc0f4308ceDec8d31348","_governance":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e","_genesisState":{"vkTreeRoot":"0x1dd2644a17d1ddd8831287a78c5a1033b7ae35cdf2a3db833608856c062fc2ba","protocolContractsHash":"0x2672340d9a0107a7b81e6d10d25b854debe613f3272e8738e8df0ca2ff297141","genesisArchiveRoot":"0x15684c8c3d2106918d3860f777e50555b7166adff47df13cc652e2e5a50bf5c7"},"_config":{"aztecSlotDuration":"72","aztecEpochDuration":"32","targetCommitteeSize":"48","lagInEpochsForValidatorSet":"2","lagInEpochsForRandao":"1","aztecProofSubmissionEpochs":"1","slashingQuorum":"65","slashingRoundSize":"128","slashingLifetimeInRounds":"34","slashingExecutionDelayInRounds":"28","slashAmounts":["2000000000000000000000","2000000000000000000000","2000000000000000000000"],"slashingOffsetInRounds":"2","slasherFlavor":1,"slashingVetoer":"eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480","slashingDisableDuration":"259200","manaTarget":"75000000","exitDelaySeconds":"345600","version":2934756905,"provingCostPerMana":"25000000","initialEthPerFeeAsset":"11729988","rewardConfig":{"rewardDistributor":"eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0","sequencerBps":7000,"booster":"eth:0x0000000000000000000000000000000000000000","checkpointReward":"500000000000000000000"},"rewardBoostConfig":{"increment":125000,"maxScore":15000000,"a":1000,"minimum":100000,"k":1000000},"stakingQueueConfig":{"bootstrapValidatorSetSize":"500","bootstrapFlushSize":"500","normalFlushSizeMin":"1","normalFlushSizeQuotient":"400","maxQueueFlushSize":"4"},"localEjectionThreshold":"190000000000000000000000","earliestRewardsClaimableTimestamp":"0","inboxLag":"1"}}
      values.getRewardBooster:
-        "eth:0x1CbB707Bd7b4Fd2BcED6D96d84372fb428e93D80"
      values.archiveAt:
+        ["0x15684c8c3d2106918d3860f777e50555b7166adff47df13cc652e2e5a50bf5c7","0x186df71975b45dd5c55bb59c673983dd1752b7354b4f49245a2984837cb5b4e7","0x2aaaca8fd170045542925c8c2ef5ab07bf743e1f5553340fc58d8dfbc2941efb","0x0a8cc59a25001f8636e97415fae37570655dd2d776922ada81b797f97400c5cf","0x17ef0aca54af5309b09a7887a2b3ca70481053e81e62a3e048e539f6bd9584f6"]
      values.canPruneAtTime:
+        []
      values.getAttesterAtIndex:
+        ["eth:0xBc60E9D035A59ADEeA8D1Fb0d6D7e33A780B9379","eth:0xD5044140487ED979bFd71d7E4bE60038B108CbD3","eth:0x6f894AD845b90Cb744c49fB6C13995931A0f4cAe","eth:0xa81f84Df4657A7d9554FD5101f5110d3954F8e30","eth:0xA6e0472A2A5E12f33482229EFAd79d80573b1508"]
      values.getBlobCommitmentsHash:
+        []
      values.getCheckpoint:
+        []
      values.getCollectiveProverRewardsForEpoch:
+        [0,0,0,0,0]
      values.getEntryQueueAt:
+        [["eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000",[0,0],[0,0,0,0],[0,0],false],["eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000",[0,0],[0,0,0,0],[0,0],false],["eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000",[0,0],[0,0,0,0],[0,0],false],["eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000",[0,0],[0,0,0,0],[0,0],false],["eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000",[0,0],[0,0,0,0],[0,0],false]]
      values.getEpochAt:
+        []
      values.getEpochAtSlot:
+        [0,0,0,0,0]
      values.getEpochForCheckpoint:
+        []
      values.getEscapeHatchForEpoch:
+        ["eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000"]
      values.getFeeHeader:
+        []
      values.getL1FeesAt:
+        []
      values.getSampleSeedAt:
+        []
      values.getSamplingSizeAt:
+        []
      values.getSlotAt:
+        []
      values.getTimestampForEpoch:
+        [1772654159,1772656463,1772658767,1772661071,1772663375]
      values.getTimestampForSlot:
+        [1772654159,1772654231,1772654303,1772654375,1772654447]
      values.status:
+        [[109323,"0x2f4229b3afbaf6cdcd553932b0dbf77a9db92ecd64c27f6df355734ca60d1e5a",109329,"0x2b53dbc329caac3a905a0c4617568596b135c4410d2ba3ff5261f35d5e1b556e","0x15684c8c3d2106918d3860f777e50555b7166adff47df13cc652e2e5a50bf5c7",4712],[109323,"0x2f4229b3afbaf6cdcd553932b0dbf77a9db92ecd64c27f6df355734ca60d1e5a",109329,"0x2b53dbc329caac3a905a0c4617568596b135c4410d2ba3ff5261f35d5e1b556e","0x186df71975b45dd5c55bb59c673983dd1752b7354b4f49245a2984837cb5b4e7",4712],[109323,"0x2f4229b3afbaf6cdcd553932b0dbf77a9db92ecd64c27f6df355734ca60d1e5a",109329,"0x2b53dbc329caac3a905a0c4617568596b135c4410d2ba3ff5261f35d5e1b556e","0x2aaaca8fd170045542925c8c2ef5ab07bf743e1f5553340fc58d8dfbc2941efb",4712],[109323,"0x2f4229b3afbaf6cdcd553932b0dbf77a9db92ecd64c27f6df355734ca60d1e5a",109329,"0x2b53dbc329caac3a905a0c4617568596b135c4410d2ba3ff5261f35d5e1b556e","0x0a8cc59a25001f8636e97415fae37570655dd2d776922ada81b797f97400c5cf",4712],[109323,"0x2f4229b3afbaf6cdcd553932b0dbf77a9db92ecd64c27f6df355734ca60d1e5a",109329,"0x2b53dbc329caac3a905a0c4617568596b135c4410d2ba3ff5261f35d5e1b556e","0x17ef0aca54af5309b09a7887a2b3ca70481053e81e62a3e048e539f6bd9584f6",4712]]
      fieldMeta:
-        {"owner":{"description":"Governance owner of the rollup instance."},"getManaLimit":{"description":"gas limit"},"getEntryQueueFlushSize":{"description":"number of sequencers flushable per epoch: will move from the entry queue to the active validator set if flushed"},"getEscapeHatch":{"description":"Address of the EscapeHatch contract used as a fallback for trustless proposal generation if the committee stalls."},"getEpochProofVerifier":{"description":"The verifier contract used for epoch proof verification."},"getFeeAsset":{"description":"The ERC20 token used to pay L2 fees."},"getFeeAssetPortal":{"description":"The L1 portal escrowing the fee asset for deposits and fee payouts."},"getGSE":{"description":"The global staking escrow used by this rollup."},"getInbox":{"description":"The canonical L1 to L2 message inbox for this rollup version."},"getOutbox":{"description":"The canonical L2 to L1 message outbox for this rollup version."},"getRewardBooster":{"description":"The reward booster used to calculate prover reward shares."},"getRewardConfig":{"description":"Reward distribution parameters: distributor, sequencer share, prover booster and checkpoint reward."},"getRewardDistributor":{"description":"Reward distributor used by this rollup."},"getSlasher":{"description":"Slasher contract authorized by this rollup."},"getStakingAsset":{"description":"The ERC20 token staked by validators."},"getCheckpointReward":{"description":"The amount of reward tokens distributed per proven checkpoint."},"getLagInEpochsForValidatorSet":{"description":"The delay in epochs for the validator set selection to become active, preventing rapid targeted restructuring."},"getLagInEpochsForRandao":{"description":"The delay in epochs for the RANDAO seed to be applied to validator selection to prevent manipulation."},"constructorArgs":{"description":"Full deployment configuration including slashing, fee, reward, and staking queue parameters."},"getManaTarget":{"description":"The `updateManaTarget` function can only increase the target, not decrease it."},"getLocalEjectionThreshold":{"description":"Minimum stake before ejection. If slashed below this threshold, the validator is fully ejected. The value can be modified by governance with no bounds."},"getActivationThreshold":{"description":"Stake needed to join as a sequencer."}}
      category:
-        {"name":"Local Infrastructure","priority":5}
      errors:
+        {"archiveAt":"Processing error occurred.","getAttesterAtIndex":"Processing error occurred.","getCollectiveProverRewardsForEpoch":"Processing error occurred.","getEntryQueueAt":"Processing error occurred.","getEpochAtSlot":"Processing error occurred.","getEscapeHatchForEpoch":"Processing error occurred.","getTimestampForEpoch":"Processing error occurred.","getTimestampForSlot":"Processing error occurred.","status":"Processing error occurred."}
    }
```

```diff
    contract SlashVeto Council (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "veto specific slashing payloads and/or disable all slashing for 3d at a time."
+        "veto specific payloads, repeatedly disable all slashing for 3d at a time, or re-enable slashing before a pause expires."
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry] {
    +++ description: AZTEC token-position Registry referenced by the ProtocolTreasury for its activation cutoff and by other ecosystem vesting contracts.
      description:
-        "Used to set the time at which AZTEC tokens owned by the ProtocolTreasury are unlocked. Is also used as source of truth for other vesting contracts in the Aztec ecosystem."
+        "AZTEC token-position Registry referenced by the ProtocolTreasury for its activation cutoff and by other ecosystem vesting contracts."
      fieldMeta.getUnlockStartTime.description:
+        "Start of the global AZTEC unlock schedule. The owner can only move it earlier."
      fieldMeta.owner:
+        {"description":"Owner of the ATP Registry."}
      fieldMeta.pendingOwner:
+        {"description":"Address nominated to become the ATP Registry owner."}
      fieldMeta.getExecuteAllowedAt:
+        {"severity":"HIGH","description":"Base execution-eligibility timestamp used by contracts that reference this Registry. The owner can only move it earlier."}
      fieldMeta.getStakerImplementation:
+        {"description":"Registered upgradeable staker implementations by version. Implementations only need to expose the required UUPS compatibility identifier."}
      fieldMeta.getRevoker:
+        {"description":"Address used by ATP positions as the revocation authority."}
      fieldMeta.getRevokerOperator:
+        {"description":"Optional operator allowed to perform revocation-related actions on behalf of the revoker."}
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
+   Status: CREATED
    contract BaseStaker (eth:0x79075C8E314Ab4A84d54F90b1c7032Dc5469082d) [aztecnetwork/BaseStaker]
    +++ description: Implementation registered by the ATP Registry for upgradeable staker proxies that manage locked AZTEC positions.
```

Generated with discovered.json: 0x346f106961fa5a75d97d9802453c245fea9c566f

# Diff at Wed, 08 Jul 2026 12:23:27 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b07b540456fadbe70953a62e508fc92311c971c6 block: 1782824030
- current timestamp: 1783513321

## Description

[v5 upgrade payload](https://aztecgov.nethermind.io/4) passes signaling and is proposed to the Governance contract.

## Watched changes

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      values.proposalCount:
-        4
+        5
    }
```

Generated with discovered.json: 0x38927102fd474a5cbf38590c58507a407c429a61

# Diff at Tue, 30 Jun 2026 12:55:01 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@778851047b0739b1e264c41db016cba7b7575eff block: 1782131482
- current timestamp: 1782824030

## Description

Config: Add new aztec shapes and update descriptions/permissions.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782131482 (main branch discovery), not current.

```diff
    contract CoinIssuer (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6) [aztecnetwork/CoinIssuer] {
    +++ description: Manages the inflation and minting schedule of the Aztec token. It enforces an annual percentage cap and mints new tokens for the budget.
      fieldMeta:
+        {"ASSET":{"description":"AZTEC token minted by this issuer."}}
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) [aztecnetwork/GovernanceProposer] {
    +++ description: Intermediary contract that allows the L2 Sequencers operating the canonical rollup (as defined by the Registry) to submit formal proposals to the L1 Governance contract by signalling their support of any smart contract payload on L1 with each checkpoint proposal. A signalling round comprises 1000 checkpoints. 600 signals or more during one round allow submitting the payload as a governance proposal.
      fieldMeta:
+        {"getGovernance":{"description":"Governance contract to which successful signalling rounds are submitted."},"getInstance":{"description":"Rollup instance whose checkpoint proposers can signal proposals."},"GSE":{"description":"Global staking escrow used to validate sequencer voting power."},"REGISTRY":{"description":"Registry used to resolve the canonical rollup instance."}}
    }
```

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","description":"register a new canonical rollup version and replace the reward distributor used by the network.","role":".owner"}
      receivedPermissions.1.description:
-        "slash sequencers from the active set."
+        "execute slashing payloads directly, bypassing the proposer address but still subject to vetoes and temporary slashing disablement."
      receivedPermissions.2.description:
-        "add a new rollup address, which automatically triggers all sequencers staked in the bonus address to be migrated to the new rollup; change the staking configuration so that no new Sequencers can joing the queue."
+        "set governance once, change the proof-of-possession gas limit, and add new rollup addresses that make bonus-instance validators effective on the latest rollup."
      fieldMeta:
+        {"ASSET":{"description":"AZTEC token used for governance deposits and voting power."},"governanceProposer":{"description":"Address allowed to create proposals after sequencer signalling succeeds."}}
    }
```

```diff
    contract RewardBooster (eth:0x1CbB707Bd7b4Fd2BcED6D96d84372fb428e93D80) [aztecnetwork/RewardBooster] {
    +++ description: Calculates boosted reward shares for active provers based on a configured curve, incentivizing consistent participation.
      description:
-        "Calculates 'boosted' reward shares for active provers based on a configured curve, incentivizing consistent participation."
+        "Calculates boosted reward shares for active provers based on a configured curve, incentivizing consistent participation."
      fieldMeta:
+        {"ROLLUP":{"description":"Rollup allowed to update prover activity scores and query boosted shares during reward accounting."},"getConfig":{"description":"Reward boost curve parameters used to convert prover activity into reward shares."}}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) [aztecnetwork/Registry] {
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
      fieldMeta:
+        {"owner":{"description":"The governance owner of the registry."},"getCanonicalRollup":{"description":"The latest registered rollup instance, treated as canonical by the Aztec contracts."},"getGovernance":{"description":"The governance contract controlling the registry."},"getRewardDistributor":{"description":"The reward distributor currently used by the canonical rollup."},"numberOfVersions":{"description":"Number of rollup versions registered in the registry."},"getVersion":{"description":"Registered rollup version identifiers in insertion order."}}
    }
```

```diff
    contract RewardDistributor (eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0) [aztecnetwork/RewardDistributor] {
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract, as defined by the Registry, can draw from the implicit reward pool while any address can claim only funds explicitly earmarked to it.
      description:
-        "Holds tokens allocated for protocol rewards. The canonical Rollup contract (as defined by the Registry) calls this to distribute payments to sequencers and provers."
+        "Holds tokens allocated for protocol rewards. The canonical Rollup contract, as defined by the Registry, can draw from the implicit reward pool while any address can claim only funds explicitly earmarked to it."
      fieldMeta:
+        {"ASSET":{"description":"ERC20 token distributed as protocol rewards."},"REGISTRY":{"description":"Registry used to resolve the canonical rollup and governance owner."},"canonicalRollup":{"description":"Current canonical rollup, which can claim from both the implicit reward pool and funds earmarked to it."},"totalEarmarkedBalance":{"description":"Total reward balance reserved for specific recipients rather than the canonical rollup's implicit pool."}}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Slasher (eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb) [aztecnetwork/Slasher] {
    +++ description: The executor contract for penalties. It receives authorization to slash validator stakes, subject to an execution delay and a vetoer.
      fieldMeta:
+        {"PROPOSER":{"description":"The slashing proposer allowed to execute accepted slash payloads."},"VETOER":{"description":"Address that can veto slash payloads or temporarily disable slashing."},"GOVERNANCE":{"description":"Governance address with emergency authority to execute slash payloads directly."},"isSlashingEnabled":{"description":"Whether slash payload execution is currently enabled."},"slashingDisabledUntil":{"description":"Timestamp until which slash payload execution is disabled."}}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) [aztecnetwork/ProtocolTreasury] {
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
      fieldMeta:
+        {"GOVERNANCE":{"description":"Governance contract allowed to act through the treasury once the gate has opened."},"ATP_REGISTRY":{"description":"Registry controlling token unlocks for treasury-held AZTEC positions."}}
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract EscapeHatch (eth:0x8c189ead28D5987A48e522162f9225124D50AD1B) [aztecnetwork/EscapeHatch] {
    +++ description: Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. The committee is circumvented by allowing proposals by anyone who is able to post a large bond of 332,000,000 AZTEC. It maintains a set of bonded candidates and deterministically selects a designated proposer for a given 'hatch' period using RANDAO. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any bonded candidates.
      fieldMeta.getRollup.description:
-        "The address of the core Rollup contract."
+        "The rollup contract that this escape hatch can fallback-propose for."
    }
```

```diff
    contract Inbox (eth:0x8Dbf0b6ed495baAb6062f5D5365aF3C1B2ed4578) [aztecnetwork/Inbox] {
    +++ description: Facilitates canonical L1 to L2 communication. It accepts messages (including fee asset deposits) from L1, accumulates them in an append-only frontier tree per checkpoint, and forces the Sequencers and the Rollup contract to sequentially consume the roots of these message trees, ensuring message inclusion.
      fieldMeta.FEE_ASSET_PORTAL.description:
-        "The address of the FeeJuicePortal contract used for bridging fee assets to the L2."
+        "The FeeJuicePortal contract used for bridging fee assets to the L2. Messages from this portal are inserted with the canonical fee-asset L2 sender."
      fieldMeta.VERSION:
+        {"description":"The identifier of the Aztec instance/version to prevent cross-instance message replay."}
    }
```

```diff
    contract AZTEC Token (eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2) [aztecnetwork/Aztec] {
    +++ description: AZTEC token contract
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract TallySlashingProposer (eth:0xa4a38fD0108C00983E75616b638Ff3321FD26958) [aztecnetwork/TallySlashingProposer] {
    +++ description: Aggregates validator committee votes for slashing. Once a round reaches quorum and the execution delay has passed, it builds a slash payload and asks the Slasher to execute it.
      description:
-        "Allows the validator committee to vote on slashing a specific peer. Once a quorum is reached, it proposes a slash action to the Slasher."
+        "Aggregates validator committee votes for slashing. Once a round reaches quorum and the execution delay has passed, it builds a slash payload and asks the Slasher to execute it."
      fieldMeta:
+        {"INSTANCE":{"description":"Rollup instance whose validator committees vote through this proposer."},"SLASHER":{"description":"Slasher that executes accepted payloads from this proposer."},"SLASH_PAYLOAD_IMPLEMENTATION":{"description":"Cloneable payload implementation used to deploy concrete slashing payloads."},"COMMITTEE_SIZE":{"description":"Number of validators expected in each committee."},"QUORUM":{"description":"Minimum number of validator votes needed to accept a slashing round."},"ROUND_SIZE":{"description":"Number of slots in a slashing voting round."},"ROUND_SIZE_IN_EPOCHS":{"description":"Number of epochs covered by a slashing voting round."},"EXECUTION_DELAY_IN_ROUNDS":{"description":"Number of rounds that must pass before an accepted slashing round can be executed."},"LIFETIME_IN_ROUNDS":{"description":"Number of rounds for which a slashing round remains executable."},"SLASH_AMOUNT_SMALL":{"description":"Small slash amount applied per voted slash unit."},"SLASH_AMOUNT_MEDIUM":{"description":"Medium slash amount applied per voted slash unit."},"SLASH_AMOUNT_LARGE":{"description":"Large slash amount applied per voted slash unit."}}
      category:
+        {"name":"Local Infrastructure","priority":5}
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb","description":"execute slashing payloads that slash validators, unless slashing is currently disabled or the payload has been vetoed.","role":".PROPOSER"}]
    }
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) [aztecnetwork/GSE] {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transfered to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
      fieldMeta:
+        {"ASSET":{"description":"ERC20 token staked by validators and used for governance voting power."},"getGovernance":{"description":"Governance contract receiving voting power from staked validators."},"getLatestRollup":{"description":"Latest rollup registered in the GSE."},"owner":{"description":"Governance owner of the GSE."}}
    }
```

```diff
    contract Rollup (eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962) [aztecnetwork/Rollup] {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      values._epochProofVerifier:
-        "eth:0x70aEDda427f26480D240bc0f4308ceDec8d31348"
+++ description: The reward booster used to calculate prover reward shares.
      values.getRewardBooster:
+        "eth:0x1CbB707Bd7b4Fd2BcED6D96d84372fb428e93D80"
      fieldMeta._epochProofVerifier:
-        {"description":"immutable, defined in constructor"}
      fieldMeta.owner:
+        {"description":"Governance owner of the rollup instance."}
      fieldMeta.getEpochProofVerifier:
+        {"description":"The verifier contract used for epoch proof verification."}
      fieldMeta.getFeeAsset:
+        {"description":"The ERC20 token used to pay L2 fees."}
      fieldMeta.getFeeAssetPortal:
+        {"description":"The L1 portal escrowing the fee asset for deposits and fee payouts."}
      fieldMeta.getGSE:
+        {"description":"The global staking escrow used by this rollup."}
      fieldMeta.getInbox:
+        {"description":"The canonical L1 to L2 message inbox for this rollup version."}
      fieldMeta.getOutbox:
+        {"description":"The canonical L2 to L1 message outbox for this rollup version."}
      fieldMeta.getRewardBooster:
+        {"description":"The reward booster used to calculate prover reward shares."}
      fieldMeta.getRewardConfig:
+        {"description":"Reward distribution parameters: distributor, sequencer share, prover booster and checkpoint reward."}
      fieldMeta.getRewardDistributor:
+        {"description":"Reward distributor used by this rollup."}
      fieldMeta.getSlasher:
+        {"description":"Slasher contract authorized by this rollup."}
      fieldMeta.getStakingAsset:
+        {"description":"The ERC20 token staked by validators."}
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x1CbB707Bd7b4Fd2BcED6D96d84372fb428e93D80","description":"update prover activity scores used to calculate boosted prover reward shares.","role":".ROLLUP"},{"permission":"interact","from":"eth:0x2891F8b941067F8B5a3F34545A30Cf71E3E23617","description":"distribute fee-asset funds escrowed in the portal to sequencers and provers.","role":".ROLLUP"},{"permission":"interact","from":"eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0","description":"claim protocol reward funds and direct them to sequencers and provers.","role":".canonicalRollup"},{"permission":"interact","from":"eth:0x8c189ead28D5987A48e522162f9225124D50AD1B","description":"record submitted archives for designated escape-hatch proposers, which are later used to validate or slash them.","role":".getRollup"},{"permission":"interact","from":"eth:0x8Dbf0b6ed495baAb6062f5D5365aF3C1B2ed4578","description":"consume L1 to L2 message tree roots for checkpoint processing.","role":".ROLLUP"},{"permission":"interact","from":"eth:0xc9698B7AdEf9ee63F3Bf5cFF38086e4E836579f0","description":"insert L2 to L1 message roots that recipients later prove against to consume withdrawals or messages.","role":".ROLLUP"}]
    }
```

Generated with discovered.json: 0xa9350ad2e49842d87ba0be3aa01546e51488e5da

# Diff at Mon, 22 Jun 2026 13:58:36 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@30c3b0611ac82b18f6581a04bed5c63089dcd0a8 block: 1781603826
- current timestamp: 1782131482

## Description

Execute 'cut the leash' upgrade. This revokes ownership of the current rollup contract. Gov execution delay is reduced to 2d (from 30d). Since gov cannot change the escape hatch or critical configs on the current rollup, Aztec Network is now Stage 2. At the same time, there are known vulnerabilities, which places all escrowed funds at risk.

## Watched changes

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      values.getConfiguration.executionDelay:
-        2592000
+        172800
      receivedPermissions.3:
-        {"permission":"interact","from":"eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962","description":"change the escape hatch address and disable the escape hatch, change the slasher address which can slash arbitrary sequencers, change the sequencer queue config and disallow new sequencers joining, set the ejection threshold that exits sequencers from the active set, change various critical fee and reward configurations.","role":".owner"}
    }
```

```diff
    contract Rollup (eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962) [aztecnetwork/Rollup] {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      values.owner:
-        "eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e"
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1781603826 (main branch discovery), not current.

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      receivedPermissions.0.description:
-        "mint new AZTEC in the bounds of the minting caps and forward the acceptOwnership() call to the eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2"
+        "mint new AZTEC in the bounds of the minting caps"
      receivedPermissions.2.description:
-        "add a new rollup address, which automatically triggers all sequencers staked in the bonus address to be migrated to the new rollup."
+        "add a new rollup address, which automatically triggers all sequencers staked in the bonus address to be migrated to the new rollup; change the staking configuration so that no new Sequencers can joing the queue."
    }
```

```diff
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) [aztecnetwork/ProtocolTreasury] {
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
      directlyReceivedPermissions.0.description:
-        "mint new AZTEC in the bounds of the minting caps and forward the acceptOwnership() call to the eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2"
+        "mint new AZTEC in the bounds of the minting caps"
    }
```

Generated with discovered.json: 0x5e549954d76027e6c1f354d135d818ab971a7112

# Diff at Tue, 16 Jun 2026 09:58:16 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b8fe7ad12211d67626f7d23839b5be1f7ba15bb5 block: 1780405492
- current timestamp: 1781603826

## Description

Revoker switched back to EOA (see below).

## Watched changes

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry] {
    +++ description: Used to set the time at which AZTEC tokens owned by the ProtocolTreasury are unlocked. Is also used as source of truth for other vesting contracts in the Aztec ecosystem.
      values.getRevoker:
-        "eth:0x79E5BD3BD5cfc52C718Fe0f83fEaab31691683cA"
+        "eth:0x92Ba0FD39658105FaC4dF2B9BADE998B5816b350"
    }
```

Generated with discovered.json: 0xbff27ec5f49a74e29c33a58cd16868206b55a6fb

# Diff at Tue, 02 Jun 2026 13:18:04 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@63ce779d811ac540efbb445178f952fd5f075eb6 block: 1778677605
- current timestamp: 1780405492

## Description

Revoker of the vesting contracts registry switched from EOA to a revocation payload. This does not affect the ProtocolTreasury but rather the external vesting contracts, which are not in disco.

## Watched changes

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry] {
    +++ description: Used to set the time at which AZTEC tokens owned by the ProtocolTreasury are unlocked. Is also used as source of truth for other vesting contracts in the Aztec ecosystem.
      values.getRevoker:
-        "eth:0x92Ba0FD39658105FaC4dF2B9BADE998B5816b350"
+        "eth:0x79E5BD3BD5cfc52C718Fe0f83fEaab31691683cA"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778677605 (main branch discovery), not current.

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry] {
    +++ description: Used to set the time at which AZTEC tokens owned by the ProtocolTreasury are unlocked. Is also used as source of truth for other vesting contracts in the Aztec ecosystem.
      description:
-        "Used to set the time at which AZTEC tokens owned by the ProtocolTreasury are unlocked."
+        "Used to set the time at which AZTEC tokens owned by the ProtocolTreasury are unlocked. Is also used as source of truth for other vesting contracts in the Aztec ecosystem."
    }
```

Generated with discovered.json: 0x8d78d8a857ffa3d722259c1c029db1f0aa1eef21

# Diff at Fri, 15 May 2026 12:35:42 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1778677605
- current timestamp: 1778677605

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778677605 (main branch discovery), not current.

```diff
    contract CoinIssuer (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6) [aztecnetwork/CoinIssuer] {
    +++ description: Manages the inflation and minting schedule of the Aztec token. It enforces an annual percentage cap and mints new tokens for the budget.
      sourceHashes.0:
-        "0x1d15ddcef143af4f3d374008011da56260376d0e551fb224430d1fc6cceba8bb"
+        "0x86f1b9c3f3e7c46b2cf8763469012b305eb713ae13dfda1dbafa3bb694a2d415"
    }
```

```diff
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) [aztecnetwork/GovernanceProposer] {
    +++ description: Intermediary contract that allows the L2 Sequencers operating the canonical rollup (as defined by the Registry) to submit formal proposals to the L1 Governance contract by signalling their support of any smart contract payload on L1 with each checkpoint proposal. A signalling round comprises 1000 checkpoints. 600 signals or more during one round allow submitting the payload as a governance proposal.
      sourceHashes.0:
-        "0x822a0467a3c36f3ad5006f5b0a0921686eff01e6adf5204dcc5f235263dadfc3"
+        "0x71cf96d5e84750d1559a917cdd144ff72a02d1545e89ffffa0e3eaadce53b381"
    }
```

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      sourceHashes.0:
-        "0x4818e078ed920ba17929b5ff19b2390b5af9aea3bcfd7cc47274d4c7afedc718"
+        "0x0ce6e4dfb9032a183db9db78aed6db53131df8c04b34950cff771cf97ee52e70"
    }
```

```diff
    contract RewardBooster (eth:0x1CbB707Bd7b4Fd2BcED6D96d84372fb428e93D80) [aztecnetwork/RewardBooster] {
    +++ description: Calculates 'boosted' reward shares for active provers based on a configured curve, incentivizing consistent participation.
      sourceHashes.0:
-        "0xd88e52f8a67390118e6ca6308dcaa66116e76b793e891200be19354d545d0562"
+        "0xa55a151792fd54a06d45a214430777fdcc77649e3e3366b05a30ed49607b1d6e"
    }
```

```diff
    contract FeeJuicePortal (eth:0x2891F8b941067F8B5a3F34545A30Cf71E3E23617) [aztecnetwork/FeeJuicePortal] {
    +++ description: One-way gas bridge: Escrows the fee asset (AZTEC) used to pay for L2 mana (gas). Users deposit tokens here, which are minted on L2 via the Inbox. The Rollup contract holds exclusive rights to withdraw tokens from this portal to distribute them as rewards to L1 sequencers and provers. Apart from that, this escrow does NOT afford a way to withdraw tokens.
      sourceHashes.0:
-        "0xefcc58eb6e18ab3015db23e7b5ca1f48f5332955771faa13269730f8f16b5a21"
+        "0xc7593f2bfd237067a4f9c2e0235082023defc4aec53c7f075d4c0e0d30c12557"
    }
```

```diff
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) [aztecnetwork/Registry] {
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
      sourceHashes.0:
-        "0xd4419feb9d3fbefcecfeb3fb93d1f7963d68289fd55800ee46df9ea1cec59a9f"
+        "0x14fcd61358d6410f1ead6e0e5c6d72d0492755aaff76b5460c5886e8a128f3dc"
    }
```

```diff
    contract RewardDistributor (eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0) [aztecnetwork/RewardDistributor] {
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract (as defined by the Registry) calls this to distribute payments to sequencers and provers.
      sourceHashes.0:
-        "0x6070cf13583054dcdcdff5ca9834c0822f5b19bbc4cc3dcbbed27f849c768cff"
+        "0xdc25555be83a4afb19d53051d224785fb0fb7eeab2471ece49c3f4b103239cb9"
    }
```

```diff
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) [aztecnetwork/ProtocolTreasury] {
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
      sourceHashes.0:
-        "0x47a6b396b5e4531818f04a9d4657c9e92c2bc02e75647fe06a0221dd4dc5bfd8"
+        "0xf4048df5d13c662b8981abcf7c9411fc2cbfa6692dab1a7d601f76942cea85d0"
    }
```

```diff
    contract HonkVerifier (eth:0x70aEDda427f26480D240bc0f4308ceDec8d31348) [aztecnetwork/HonkVerifier] {
    +++ description: ZK proof verification contract.
      sourceHashes.0:
-        "0xbb00c1d733934fe4f475e43a86fa9af450fba4c9a5d956e53c2a9540cc0802b5"
+        "0x51de74b0f3bb93a136ac42d9ce84ea1064de040df73d36111378ddc0c1fb9508"
    }
```

```diff
    contract EscapeHatch (eth:0x8c189ead28D5987A48e522162f9225124D50AD1B) [aztecnetwork/EscapeHatch] {
    +++ description: Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. The committee is circumvented by allowing proposals by anyone who is able to post a large bond of 332,000,000 AZTEC. It maintains a set of bonded candidates and deterministically selects a designated proposer for a given 'hatch' period using RANDAO. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any bonded candidates.
      sourceHashes.0:
-        "0xaf030f696223208ac572e052a593e9c1e8b5c533c49e60529c37b01a1466f564"
+        "0x8be1af559fa2783895bf1e8e6bbd342a1a2647155053612e621b15ddcc65e015"
    }
```

```diff
    contract Inbox (eth:0x8Dbf0b6ed495baAb6062f5D5365aF3C1B2ed4578) [aztecnetwork/Inbox] {
    +++ description: Facilitates canonical L1 to L2 communication. It accepts messages (including fee asset deposits) from L1, accumulates them in an append-only frontier tree per checkpoint, and forces the Sequencers and the Rollup contract to sequentially consume the roots of these message trees, ensuring message inclusion.
      sourceHashes.0:
-        "0xbb549e7279a308b9cc7d57b1b4496cd0ee0fffc107deea34dce5514db6b376c9"
+        "0x2d3743808043a53dd1ba2ed90d831a27cf0086c271251cf36846a6584bf91257"
    }
```

```diff
    contract TallySlashingProposer (eth:0xa4a38fD0108C00983E75616b638Ff3321FD26958) [aztecnetwork/TallySlashingProposer] {
    +++ description: Allows the validator committee to vote on slashing a specific peer. Once a quorum is reached, it proposes a slash action to the Slasher.
      sourceHashes.0:
-        "0x36a4a21da5b9c1b8650619998b8c14d14dd3ae6198357d2c1de03db66141ff39"
+        "0x3400d2f1f605f55a5f01114dcb37590633d756230f7829fa3949433b038befa2"
    }
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) [aztecnetwork/GSE] {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transfered to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
      sourceHashes.0:
-        "0x86c38f8c5576e356aa3f79d2f0e0d9cfd2d02cc4d36583627fea6d16cbc3adb2"
+        "0x25ba11bed3e4573e049efd5cea98a8d47ccd23a404f2777f5cd2c6d101b1eb4f"
    }
```

```diff
    contract Rollup (eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962) [aztecnetwork/Rollup] {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      sourceHashes.0:
-        "0x2d136d48b42c226a0e64b451623ffc9b66f62ad5f2f628f73ee276005826c283"
+        "0xa60bb5f8f4c3654fa6cc8d33bfde2b72af58a55740d815a0c52832dca5ec3a57"
    }
```

```diff
    contract Outbox (eth:0xc9698B7AdEf9ee63F3Bf5cFF38086e4E836579f0) [aztecnetwork/Outbox] {
    +++ description: Facilitates L2 to L1 communication. It stores the roots of L2 to L1 message trees per epoch, which are inserted by the Rollup contract. Users and portals can consume these messages on L1 by providing a Merkle proof against the stored root. A nullifier bitmap prevents double consumption.
      sourceHashes.0:
-        "0xd49b9c80dbe4876e76020713ee3920aad9a1b60c16428b900cd104e3190cfac4"
+        "0x5d430a5b1a91a9f29eeed4c85c3345203f05756ebe1a5bcbb57eb0af57924d6f"
    }
```

Generated with discovered.json: 0x1c1a3e2a2ba4409ce855715c755bd366ceb63c35

# Diff at Wed, 13 May 2026 13:08:09 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@997302eeeb5feeafaefdf45fdcde9800fc0de1ba block: 1776865911
- current timestamp: 1778677605

## Description

AZUP-1: Cut the Leash is queued after a successful sequencer signaling round. The proposal aims to make the escape hatch of the current rollup immutable and get it to Stage 2. Details here: https://aztecgov.nethermind.io/3. The executable payload address is https://etherscan.io/address/0xa156E3a14f45099ecdF9C6A393a118809C5d06e6#code and is simple:
- revoke ownership of the rollup
- gov execution delay 30d -> 2d

## Watched changes

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      values.proposalCount:
-        3
+        4
    }
```

Generated with discovered.json: 0x037947290dce4fd67d2e27b45452f68da58fc4d7

# Diff at Fri, 08 May 2026 07:51:07 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1776865911
- current timestamp: 1776865911

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1776865911 (main branch discovery), not current.

```diff
    contract CoinIssuer (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6) [aztecnetwork/CoinIssuer] {
    +++ description: Manages the inflation and minting schedule of the Aztec token. It enforces an annual percentage cap and mints new tokens for the budget.
      sourceHashes.0:
-        "0xa4f3bbaa9fb563fd7e37fc9a04d3c9f85603ad6dc3c53ee6e21fc0b91583cf51"
+        "0x1d15ddcef143af4f3d374008011da56260376d0e551fb224430d1fc6cceba8bb"
    }
```

```diff
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) [aztecnetwork/GovernanceProposer] {
    +++ description: Intermediary contract that allows the L2 Sequencers operating the canonical rollup (as defined by the Registry) to submit formal proposals to the L1 Governance contract by signalling their support of any smart contract payload on L1 with each checkpoint proposal. A signalling round comprises 1000 checkpoints. 600 signals or more during one round allow submitting the payload as a governance proposal.
      sourceHashes.0:
-        "0xf5d24826d1f40e6e4796bdde6cee8f8b3fa9bc6f2a859fdb79c591cd8c6bbfb6"
+        "0x822a0467a3c36f3ad5006f5b0a0921686eff01e6adf5204dcc5f235263dadfc3"
    }
```

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) [aztecnetwork/Governance] {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      sourceHashes.0:
-        "0x108c41fbc4c83c17c0f1cade9547878fd22dbf5b378a3da7815cf2eacf863b0e"
+        "0x4818e078ed920ba17929b5ff19b2390b5af9aea3bcfd7cc47274d4c7afedc718"
    }
```

```diff
    contract RewardBooster (eth:0x1CbB707Bd7b4Fd2BcED6D96d84372fb428e93D80) [aztecnetwork/RewardBooster] {
    +++ description: Calculates 'boosted' reward shares for active provers based on a configured curve, incentivizing consistent participation.
      sourceHashes.0:
-        "0x7e3d88822760fe6d4eef2faf9c6e14ae481b4ce38a65abe838a87511e128b9f0"
+        "0xd88e52f8a67390118e6ca6308dcaa66116e76b793e891200be19354d545d0562"
    }
```

```diff
    contract FeeJuicePortal (eth:0x2891F8b941067F8B5a3F34545A30Cf71E3E23617) [aztecnetwork/FeeJuicePortal] {
    +++ description: One-way gas bridge: Escrows the fee asset (AZTEC) used to pay for L2 mana (gas). Users deposit tokens here, which are minted on L2 via the Inbox. The Rollup contract holds exclusive rights to withdraw tokens from this portal to distribute them as rewards to L1 sequencers and provers. Apart from that, this escrow does NOT afford a way to withdraw tokens.
      sourceHashes.0:
-        "0xffe7fdf0f7de8b1be186c7c37b6553238928c1f70255d06d9c8abf22082ec4b0"
+        "0xefcc58eb6e18ab3015db23e7b5ca1f48f5332955771faa13269730f8f16b5a21"
    }
```

```diff
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) [aztecnetwork/Registry] {
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
      sourceHashes.0:
-        "0x2668189921df08d463ad0d3e7381bb520057ff2a687d45bed1ec160de02a6c87"
+        "0xd4419feb9d3fbefcecfeb3fb93d1f7963d68289fd55800ee46df9ea1cec59a9f"
    }
```

```diff
    contract RewardDistributor (eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0) [aztecnetwork/RewardDistributor] {
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract (as defined by the Registry) calls this to distribute payments to sequencers and provers.
      sourceHashes.0:
-        "0x2f431ac339a6130443de9108067868e7bdd0c6f33644cb46128b9fb1c4c39fcc"
+        "0x6070cf13583054dcdcdff5ca9834c0822f5b19bbc4cc3dcbbed27f849c768cff"
    }
```

```diff
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) [aztecnetwork/ProtocolTreasury] {
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
      sourceHashes.0:
-        "0x7b8550d2aa8397c59330dca1f180e102e8bbbab775c39cbcd9c48d35358530db"
+        "0x47a6b396b5e4531818f04a9d4657c9e92c2bc02e75647fe06a0221dd4dc5bfd8"
    }
```

```diff
    contract HonkVerifier (eth:0x70aEDda427f26480D240bc0f4308ceDec8d31348) [aztecnetwork/HonkVerifier] {
    +++ description: ZK proof verification contract.
      sourceHashes.0:
-        "0x8ccbd9969496e6e190b97c2988df87d248cdf18d3173a7f4bf1184de23202e78"
+        "0xbb00c1d733934fe4f475e43a86fa9af450fba4c9a5d956e53c2a9540cc0802b5"
    }
```

```diff
    contract EscapeHatch (eth:0x8c189ead28D5987A48e522162f9225124D50AD1B) [aztecnetwork/EscapeHatch] {
    +++ description: Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. The committee is circumvented by allowing proposals by anyone who is able to post a large bond of 332,000,000 AZTEC. It maintains a set of bonded candidates and deterministically selects a designated proposer for a given 'hatch' period using RANDAO. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any bonded candidates.
      sourceHashes.0:
-        "0x075ee4b441a07410b5aa3c5fc868789251bc02707bc5ba28a174648dafad785d"
+        "0xaf030f696223208ac572e052a593e9c1e8b5c533c49e60529c37b01a1466f564"
    }
```

```diff
    contract Inbox (eth:0x8Dbf0b6ed495baAb6062f5D5365aF3C1B2ed4578) [aztecnetwork/Inbox] {
    +++ description: Facilitates canonical L1 to L2 communication. It accepts messages (including fee asset deposits) from L1, accumulates them in an append-only frontier tree per checkpoint, and forces the Sequencers and the Rollup contract to sequentially consume the roots of these message trees, ensuring message inclusion.
      sourceHashes.0:
-        "0x77499f55b21f6d83387db70ed134f13e8b7b19d731a747016064f81465e2aac5"
+        "0xbb549e7279a308b9cc7d57b1b4496cd0ee0fffc107deea34dce5514db6b376c9"
    }
```

```diff
    contract AZTEC Token (eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2) [aztecnetwork/Aztec] {
    +++ description: AZTEC token contract
      sourceHashes.0:
-        "0xd5b487c2f69097daa1e35d596189814c087e6c52d35f2808b8c2f542821105b5"
+        "0x6018c4d73b9151449ab94fa44cb69a1f9d6eaa71dbf36cbf9f262a54b77e20da"
    }
```

```diff
    contract TallySlashingProposer (eth:0xa4a38fD0108C00983E75616b638Ff3321FD26958) [aztecnetwork/TallySlashingProposer] {
    +++ description: Allows the validator committee to vote on slashing a specific peer. Once a quorum is reached, it proposes a slash action to the Slasher.
      sourceHashes.0:
-        "0x0b4f1c707812b207e031a78710120f6962597aca1d9bfa47b0aa4c940fadbbdb"
+        "0x36a4a21da5b9c1b8650619998b8c14d14dd3ae6198357d2c1de03db66141ff39"
    }
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) [aztecnetwork/GSE] {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transfered to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
      sourceHashes.0:
-        "0x547457f5ff4ac8ea3f42813204d953274a213c147ab1709fdcfd4973a9e98c37"
+        "0x86c38f8c5576e356aa3f79d2f0e0d9cfd2d02cc4d36583627fea6d16cbc3adb2"
    }
```

```diff
    contract SlashPayloadCloneable (eth:0xAA43220b7eb7c8Ffe75bc9C483f3C07b0a55B445) [aztecnetwork/SlashPayloadCloneable] {
    +++ description: A template for specific slashing payload contracts deployed deterministically to encode a slashing action (who to slash and how much) that the Slasher executes.
      sourceHashes.0:
-        "0xfbadea8713d96309e9bd97fddd93c7a26deaa423e3bc6380fea3583b1479c3ef"
+        "0x675553ce11773dc33f90165a629cf5899125e69c4272a3cf7b62b1cdcc0bc67b"
    }
```

```diff
    contract Rollup (eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962) [aztecnetwork/Rollup] {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      sourceHashes.0:
-        "0x21cee9d37dad194e69c515e0f50b13b0dcc334145b92dc9e962db46eb134cac3"
+        "0x2d136d48b42c226a0e64b451623ffc9b66f62ad5f2f628f73ee276005826c283"
    }
```

```diff
    contract SlashVeto Council (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract Outbox (eth:0xc9698B7AdEf9ee63F3Bf5cFF38086e4E836579f0) [aztecnetwork/Outbox] {
    +++ description: Facilitates L2 to L1 communication. It stores the roots of L2 to L1 message trees per epoch, which are inserted by the Rollup contract. Users and portals can consume these messages on L1 by providing a Merkle proof against the stored root. A nullifier bitmap prevents double consumption.
      sourceHashes.0:
-        "0x268c3927e6d7e9e7e84f7cb8d1557c6a593638888c766837b2aac1a0e4c3e64c"
+        "0xd49b9c80dbe4876e76020713ee3920aad9a1b60c16428b900cd104e3190cfac4"
    }
```

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) [aztecnetwork/AztecTokenPositionRegistry] {
    +++ description: Used to set the time at which AZTEC tokens owned by the ProtocolTreasury are unlocked.
      sourceHashes.0:
-        "0x5bec86caaab8c1c4f3acc5289ed1e63204996e1060b8cc0b3659805297f969f5"
+        "0x6b4881b4d3b0b5aaa49b8a1e3784bd49053169584e8b661678a44b65a5b15db1"
    }
```

Generated with discovered.json: 0x3951fcc1c3887ff312b94eae3ab02b78c3a3816e

# Diff at Tue, 05 May 2026 10:21:58 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1776865911
- current timestamp: 1776865911

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1776865911 (main branch discovery), not current.

```diff
    contract CoinIssuer (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6) {
    +++ description: Manages the inflation and minting schedule of the Aztec token. It enforces an annual percentage cap and mints new tokens for the budget.
      deployerAddress:
+        "eth:0x85e51a78FE8FE21d881894206A9adbf54e3Df8c3"
    }
```

```diff
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) {
    +++ description: Intermediary contract that allows the L2 Sequencers operating the canonical rollup (as defined by the Registry) to submit formal proposals to the L1 Governance contract by signalling their support of any smart contract payload on L1 with each checkpoint proposal. A signalling round comprises 1000 checkpoints. 600 signals or more during one round allow submitting the payload as a governance proposal.
      deployerAddress:
+        "eth:0x85e51a78FE8FE21d881894206A9adbf54e3Df8c3"
    }
```

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      deployerAddress:
+        "eth:0x85e51a78FE8FE21d881894206A9adbf54e3Df8c3"
    }
```

```diff
    contract RewardBooster (eth:0x1CbB707Bd7b4Fd2BcED6D96d84372fb428e93D80) {
    +++ description: Calculates 'boosted' reward shares for active provers based on a configured curve, incentivizing consistent participation.
      deployerAddress:
+        "eth:0xA8aA9eb611709454601425CEc7B8C9B142781560"
    }
```

```diff
    contract FeeJuicePortal (eth:0x2891F8b941067F8B5a3F34545A30Cf71E3E23617) {
    +++ description: One-way gas bridge: Escrows the fee asset (AZTEC) used to pay for L2 mana (gas). Users deposit tokens here, which are minted on L2 via the Inbox. The Rollup contract holds exclusive rights to withdraw tokens from this portal to distribute them as rewards to L1 sequencers and provers. Apart from that, this escrow does NOT afford a way to withdraw tokens.
      deployerAddress:
+        "eth:0xA8aA9eb611709454601425CEc7B8C9B142781560"
    }
```

```diff
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) {
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
      deployerAddress:
+        "eth:0x85e51a78FE8FE21d881894206A9adbf54e3Df8c3"
    }
```

```diff
    contract RewardDistributor (eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0) {
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract (as defined by the Registry) calls this to distribute payments to sequencers and provers.
      deployerAddress:
+        "eth:0x85e51a78FE8FE21d881894206A9adbf54e3Df8c3"
    }
```

```diff
    contract Slasher (eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb) {
    +++ description: The executor contract for penalties. It receives authorization to slash validator stakes, subject to an execution delay and a vetoer.
      deployerAddress:
+        "eth:0xA8aA9eb611709454601425CEc7B8C9B142781560"
    }
```

```diff
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) {
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
      deployerAddress:
+        "eth:0x85e51a78FE8FE21d881894206A9adbf54e3Df8c3"
    }
```

```diff
    contract HonkVerifier (eth:0x70aEDda427f26480D240bc0f4308ceDec8d31348) {
    +++ description: ZK proof verification contract.
      deployerAddress:
+        "eth:0xA8aA9eb611709454601425CEc7B8C9B142781560"
    }
```

```diff
    contract EscapeHatch (eth:0x8c189ead28D5987A48e522162f9225124D50AD1B) {
    +++ description: Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. The committee is circumvented by allowing proposals by anyone who is able to post a large bond of 332,000,000 AZTEC. It maintains a set of bonded candidates and deterministically selects a designated proposer for a given 'hatch' period using RANDAO. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any bonded candidates.
      deployerAddress:
+        "eth:0xA8aA9eb611709454601425CEc7B8C9B142781560"
    }
```

```diff
    contract Inbox (eth:0x8Dbf0b6ed495baAb6062f5D5365aF3C1B2ed4578) {
    +++ description: Facilitates canonical L1 to L2 communication. It accepts messages (including fee asset deposits) from L1, accumulates them in an append-only frontier tree per checkpoint, and forces the Sequencers and the Rollup contract to sequentially consume the roots of these message trees, ensuring message inclusion.
      deployerAddress:
+        "eth:0xA8aA9eb611709454601425CEc7B8C9B142781560"
    }
```

```diff
    contract AZTEC Token (eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2) {
    +++ description: AZTEC token contract
      deployerAddress:
+        "eth:0xCbE23F4EBd9150e3A9d3A80442d145FAD624751d"
    }
```

```diff
    contract TallySlashingProposer (eth:0xa4a38fD0108C00983E75616b638Ff3321FD26958) {
    +++ description: Allows the validator committee to vote on slashing a specific peer. Once a quorum is reached, it proposes a slash action to the Slasher.
      deployerAddress:
+        "eth:0xA8aA9eb611709454601425CEc7B8C9B142781560"
    }
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transfered to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
      deployerAddress:
+        "eth:0x85e51a78FE8FE21d881894206A9adbf54e3Df8c3"
    }
```

```diff
    contract SlashPayloadCloneable (eth:0xAA43220b7eb7c8Ffe75bc9C483f3C07b0a55B445) {
    +++ description: A template for specific slashing payload contracts deployed deterministically to encode a slashing action (who to slash and how much) that the Slasher executes.
      deployerAddress:
+        "eth:0xA8aA9eb611709454601425CEc7B8C9B142781560"
    }
```

```diff
    contract Rollup (eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962) {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      deployerAddress:
+        "eth:0xA8aA9eb611709454601425CEc7B8C9B142781560"
    }
```

```diff
    contract SlashVeto Council (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480) {
    +++ description: None
      deployerAddress:
+        "eth:0x7EAbE4F636B937628A7Fe503bD7F06772C047FEe"
    }
```

```diff
    contract Outbox (eth:0xc9698B7AdEf9ee63F3Bf5cFF38086e4E836579f0) {
    +++ description: Facilitates L2 to L1 communication. It stores the roots of L2 to L1 message trees per epoch, which are inserted by the Rollup contract. Users and portals can consume these messages on L1 by providing a Merkle proof against the stored root. A nullifier bitmap prevents double consumption.
      deployerAddress:
+        "eth:0xA8aA9eb611709454601425CEc7B8C9B142781560"
    }
```

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) {
    +++ description: Used to set the time at which AZTEC tokens owned by the ProtocolTreasury are unlocked.
      deployerAddress:
+        "eth:0xA8085a1e881c7c0F32ea69cf41A3C21b67ed5f1D"
    }
```

Generated with discovered.json: 0x4f701faaf630d166ba07c681058fb6a8db703e6f

# Diff at Wed, 22 Apr 2026 13:53:02 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b0c9883f4f9da8504a0490bf6e80c8c08daa0cb0 block: 1776071799
- current timestamp: 1776865911

## Description

slashing is back after a slashveto council pause.

## Watched changes

```diff
    contract Slasher (eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb) {
    +++ description: The executor contract for penalties. It receives authorization to slash validator stakes, subject to an execution delay and a vetoer.
      values.isSlashingEnabled:
-        false
+        true
    }
```

Generated with discovered.json: 0xf1cc5eb6e31d7af45d5272b52e5ca985fcf89551

# Diff at Mon, 13 Apr 2026 09:17:59 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c3a2f0d255f241d65a403d105d2fa770f7305170 block: 1775561692
- current timestamp: 1776071799

## Description

the slashVeto council vetoes slashing for 3d because of [this request](https://github.com/aztec-slash-veto/council/issues/7). Affected payloads can be seen on https://slashveto.me. The argument is that v4.1.3 was a bugfix release on a friday and the wave of slashing can be attributed to people not having updated in time.

one slashVeto council member is replaced (https://forum.aztec.network/t/join-the-slashveto-council/8521).

## Watched changes

```diff
    contract Slasher (eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb) {
    +++ description: The executor contract for penalties. It receives authorization to slash validator stakes, subject to an execution delay and a vetoer.
      values.isSlashingEnabled:
-        true
+        false
      values.slashingDisabledUntil:
-        0
+        1776137255
    }
```

```diff
    contract SlashVeto Council (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480) {
    +++ description: None
      values.$members.6:
-        "eth:0xb31e6d9661720A93d54AF7D1815d9bb399280629"
+        "eth:0x8138c46A572D989E54837d5e5dEB506889edFb5D"
    }
```

Generated with discovered.json: 0x36253eb4bd41b547d115e00ec21edefefdba852e

# Diff at Tue, 07 Apr 2026 11:42:01 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@6939c1061ac26e2572f4c6c6aafc9329a8ef2113 block: 1774847186
- current timestamp: 1775561692

## Description

Rollup contract has reached enough validators, so isBootstrapped is set to true.
Now the rate of adding new validators is limited by the `getEntryQueueFlushSize` function (max 0.25% of the validator set growth per epoch, at least 1, at most 4).

## Watched changes

```diff
    contract Rollup (eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962) {
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      values.getIsBootstrapped:
-        false
+        true
    }
```

Generated with discovered.json: 0xcc5c74614ececfc88f9b206262b6dc2365290fbf

# Diff at Tue, 31 Mar 2026 10:55:10 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@ce5575dd68185a9de68c046c28335bccb254fcff block: 1771254730
- current timestamp: 1774847186

## Description

config: forcibly register post-alpha contracts. remove from config.jsonc as soon as the payload is executed.

## Watched changes

```diff
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) {
    +++ description: Intermediary contract that allows the L2 Sequencers operating the canonical rollup (as defined by the Registry) to submit formal proposals to the L1 Governance contract by signalling their support of any smart contract payload on L1 with each checkpoint proposal. A signalling round comprises 1000 checkpoints. 600 signals or more during one round allow submitting the payload as a governance proposal.
      values.getInstance:
-        "eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12"
+        "eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962"
    }
```

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      values.getConfiguration.executionDelay:
-        604800
+        2592000
      values.proposalCount:
-        2
+        3
      receivedPermissions.1.from:
-        "eth:0x91A3745c685c220595B997E53311EbF660144889"
+        "eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb"
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962","description":"change the escape hatch address and disable the escape hatch, change the slasher address which can slash arbitrary sequencers, change the sequencer queue config and disallow new sequencers joining, set the ejection threshold that exits sequencers from the active set, change various critical fee and reward configurations.","role":".owner"}
    }
```

```diff
-   Status: DELETED
    contract Inbox (eth:0x15c718C05B8c0dbec4D648b6711d6Ce8793969Ee)
    +++ description: Handles L1-to-L2 messaging. Users deposit funds or send messages here, which are organized into a Merkle tree for the sequencer to include in an L2 block.
```

```diff
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) {
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
      values.getCanonicalRollup:
-        "eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12"
+        "eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962"
      values.getVersion.1:
+        2934756905
      values.numberOfVersions:
-        1
+        2
    }
```

```diff
    contract RewardDistributor (eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0) {
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract (as defined by the Registry) calls this to distribute payments to sequencers and provers.
      values.canonicalRollup:
-        "eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12"
+        "eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962"
    }
```

```diff
-   Status: DELETED
    contract Rollup (eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12)
    +++ description: Core rollup logic contract. It processes block proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
```

```diff
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) {
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
      values.getActivationTimestamp:
-        1799366400
+        1795150800
    }
```

```diff
-   Status: DELETED
    contract RewardBooster (eth:0x7101a6703491A4D808aeAbE9F62bC1Dc6a20bdf4)
    +++ description: Calculates 'boosted' reward shares for active provers based on a configured curve, incentivizing consistent participation.
```

```diff
-   Status: DELETED
    contract HonkVerifier (eth:0x77e3bA096355510e0E9f60D292010B42d662d2B5)
    +++ description: ZK proof verification contract.
```

```diff
-   Status: DELETED
    contract TallySlashingProposer (eth:0x7a318c3DaA9f21f8fc8238c65755eB0394Fbf189)
    +++ description: Allows the validator committee to vote on slashing a specific peer. Once a quorum is reached, it proposes a slash action to the Slasher.
```

```diff
-   Status: DELETED
    contract SlashPayloadCloneable (eth:0x82c592b4Bb7E1f50f68E75d86743c3330beAaba4)
    +++ description: A template for specific slashing payload contracts deployed deterministically to encode a slashing action (who to slash and how much) that the Slasher executes.
```

```diff
    contract EscapeHatch (eth:0x8c189ead28D5987A48e522162f9225124D50AD1B) {
    +++ description: Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. The committee is circumvented by allowing proposals by anyone who is able to post a large bond of 332,000,000 AZTEC. It maintains a set of bonded candidates and deterministically selects a designated proposer for a given 'hatch' period using RANDAO. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any bonded candidates.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      name:
+        "EscapeHatch"
      template:
+        "aztecnetwork/EscapeHatch"
      sourceHashes:
+        ["0x075ee4b441a07410b5aa3c5fc868789251bc02707bc5ba28a174648dafad785d"]
      description:
+        "Provides a fallback mechanism for block production if the primary sequencer committee fails or censors. The committee is circumvented by allowing proposals by anyone who is able to post a large bond of 332,000,000 AZTEC. It maintains a set of bonded candidates and deterministically selects a designated proposer for a given 'hatch' period using RANDAO. If the designated proposer fails to propose and prove, their bond is slashed by 9,600,000 AZTEC. The minimum tax deducted from their bond is 1,660,000 AZTEC, even if the proposal is successful. The escape hatch regularly opens every 112 epochs, given there are any bonded candidates."
      sinceTimestamp:
+        1772654171
      sinceBlock:
+        24586323
      values:
+        {"$immutable":true,"getActiveDuration":2,"getBondSize":"332000000000000000000000000","getBondSizeFmt":"332,000,000","getBondToken":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","getCandidateCount":0,"getCurrentHatch":8,"getFailedHatchPunishment":"9600000000000000000000000","getFailedHatchPunishmentFmt":"9,600,000","getFrequency":112,"getLagInHatches":1,"getProposingExitDelay":2592000,"getRollup":"eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962","getWithdrawalTax":"1660000000000000000000000","getWithdrawalTaxFmt":"1,660,000","LAG_IN_EPOCHS_FOR_RANDAO":1,"LAG_IN_EPOCHS_FOR_SET_SIZE":2}
      fieldMeta:
+        {"getBondSizeFmt":{"description":"The amount of tokens required to join the candidate set."},"getWithdrawalTaxFmt":{"description":"The amount deducted from the bond when a candidate exits the candidate set. This is the minimum that a candidate loses of their bond by becoming a candidate and cannot be circumvented."},"getCandidateCount":{"severity":"HIGH","description":"Hatch proposer candidates who posted the bond."},"getBondToken":{"description":"The ERC20 token used for candidate bonds."},"getFailedHatchPunishmentFmt":{"description":"The amount deducted from the bond if the designated proposer fails to fulfill their duties."},"getFrequency":{"description":"The number of epochs between escape hatch windows."},"getActiveDuration":{"description":"The number of epochs an escape hatch remains open."},"getLagInHatches":{"description":"The number of hatches ahead for which candidates are deterministically selected."},"getProposingExitDelay":{"description":"The additional time (in seconds) a proposer must wait after their hatch ends before they can exit."},"LAG_IN_EPOCHS_FOR_RANDAO":{"description":"The number of epochs to look back from the start of the hatch for a stable RANDAO seed."},"LAG_IN_EPOCHS_FOR_SET_SIZE":{"description":"The number of epochs to look back from the start of the hatch to snapshot the stable candidate set."},"getRollup":{"description":"The address of the core Rollup contract."}}
      implementationNames:
+        {"eth:0x8c189ead28D5987A48e522162f9225124D50AD1B":"EscapeHatch"}
      usedTypes:
+        [{"typeCaster":"Undecimal","arg":{"decimals":18}}]
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
-   Status: DELETED
    contract Slasher (eth:0x91A3745c685c220595B997E53311EbF660144889)
    +++ description: The executor contract for penalties. It receives authorization to slash validator stakes, subject to an execution delay and a vetoer.
```

```diff
    contract TallySlashingProposer (eth:0xa4a38fD0108C00983E75616b638Ff3321FD26958) {
    +++ description: Allows the validator committee to vote on slashing a specific peer. Once a quorum is reached, it proposes a slash action to the Slasher.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      name:
+        "TallySlashingProposer"
      template:
+        "aztecnetwork/TallySlashingProposer"
      sourceHashes:
+        ["0x0b4f1c707812b207e031a78710120f6962597aca1d9bfa47b0aa4c940fadbbdb"]
      description:
+        "Allows the validator committee to vote on slashing a specific peer. Once a quorum is reached, it proposes a slash action to the Slasher."
      sinceTimestamp:
+        1772654159
      sinceBlock:
+        24586322
      values:
+        {"$immutable":true,"COMMITTEE_SIZE":48,"eip712Domain":{"fields":"0x0f","name":"TallySlashingProposer","version":"1","chainId":1,"verifyingContract":"eth:0xa4a38fD0108C00983E75616b638Ff3321FD26958","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"EXECUTION_DELAY_IN_ROUNDS":28,"getCurrentRound":237,"INSTANCE":"eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962","LIFETIME_IN_ROUNDS":34,"MAX_ROUND_SIZE":1024,"QUORUM":65,"ROUND_SIZE":128,"ROUND_SIZE_IN_EPOCHS":4,"ROUNDABOUT_SIZE":128,"SLASH_AMOUNT_LARGE":"2000000000000000000000","SLASH_AMOUNT_MEDIUM":"2000000000000000000000","SLASH_AMOUNT_SMALL":"2000000000000000000000","SLASH_OFFSET_IN_ROUNDS":2,"SLASH_PAYLOAD_IMPLEMENTATION":"eth:0xAA43220b7eb7c8Ffe75bc9C483f3C07b0a55B445","SLASHER":"eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb","SLASHING_PROPOSER_TYPE":1,"VOTE_TYPEHASH":"0x18b6b90f234e6d028d4c9800043cedef34624eedddd14e60eba01934728014fe"}
      implementationNames:
+        {"eth:0xa4a38fD0108C00983E75616b638Ff3321FD26958":"TallySlashingProposer"}
    }
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transfered to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
      values.getLatestRollup:
-        "eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12"
+        "eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962"
    }
```

```diff
    contract SlashVeto Council (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0x91A3745c685c220595B997E53311EbF660144889"
+        "eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb"
    }
```

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) {
    +++ description: Used to set the time at which AZTEC tokens owned by the ProtocolTreasury are unlocked.
      values.getExecuteAllowedAt:
-        1798761600
+        1794546000
      values.getGlobalLockParams.startTime:
-        1798761600
+        1794546000
      values.getRevoker:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x92Ba0FD39658105FaC4dF2B9BADE998B5816b350"
+++ severity: HIGH
      values.getUnlockStartTime:
-        1798761600
+        1794546000
    }
```

```diff
-   Status: DELETED
    contract FeeJuicePortal (eth:0xe05dc9D5969272831757181fFf1532B066254bf1)
    +++ description: A one-way public bridge to deposit AZTEC tokens to the Rollup.
```

```diff
-   Status: DELETED
    contract Outbox (eth:0xf006c41097861AFeb18b05e586B921c081411Ee9)
    +++ description: Handles L2-to-L1 messaging. It stores Merkle roots of messages exiting the rollup, allowing users to prove inclusion and finalize withdrawals or actions on L1.
```

```diff
+   Status: CREATED
    contract RewardBooster (eth:0x1CbB707Bd7b4Fd2BcED6D96d84372fb428e93D80)
    +++ description: Calculates 'boosted' reward shares for active provers based on a configured curve, incentivizing consistent participation.
```

```diff
+   Status: CREATED
    contract FeeJuicePortal (eth:0x2891F8b941067F8B5a3F34545A30Cf71E3E23617)
    +++ description: One-way gas bridge: Escrows the fee asset (AZTEC) used to pay for L2 mana (gas). Users deposit tokens here, which are minted on L2 via the Inbox. The Rollup contract holds exclusive rights to withdraw tokens from this portal to distribute them as rewards to L1 sequencers and provers. Apart from that, this escrow does NOT afford a way to withdraw tokens.
```

```diff
+   Status: CREATED
    contract Slasher (eth:0x64E6e9Bb9f1E33D319578B9f8a9C719Ca6D46eBb)
    +++ description: The executor contract for penalties. It receives authorization to slash validator stakes, subject to an execution delay and a vetoer.
```

```diff
+   Status: CREATED
    contract HonkVerifier (eth:0x70aEDda427f26480D240bc0f4308ceDec8d31348)
    +++ description: ZK proof verification contract.
```

```diff
+   Status: CREATED
    contract Inbox (eth:0x8Dbf0b6ed495baAb6062f5D5365aF3C1B2ed4578)
    +++ description: Facilitates canonical L1 to L2 communication. It accepts messages (including fee asset deposits) from L1, accumulates them in an append-only frontier tree per checkpoint, and forces the Sequencers and the Rollup contract to sequentially consume the roots of these message trees, ensuring message inclusion.
```

```diff
+   Status: CREATED
    contract SlashPayloadCloneable (eth:0xAA43220b7eb7c8Ffe75bc9C483f3C07b0a55B445)
    +++ description: A template for specific slashing payload contracts deployed deterministically to encode a slashing action (who to slash and how much) that the Slasher executes.
```

```diff
+   Status: CREATED
    contract Rollup (eth:0xAe2001f7e21d5EcABf6234E9FDd1E76F50F74962)
    +++ description: Core rollup logic contract. It processes checkpoint proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
```

```diff
+   Status: CREATED
    contract Outbox (eth:0xc9698B7AdEf9ee63F3Bf5cFF38086e4E836579f0)
    +++ description: Facilitates L2 to L1 communication. It stores the roots of L2 to L1 message trees per epoch, which are inserted by the Rollup contract. Users and portals can consume these messages on L1 by providing a Merkle proof against the stored root. A nullifier bitmap prevents double consumption.
```

## Source code changes

```diff
.../projects/aztecnetwork/.flat/EscapeHatch.sol    | 3918 +++++++++
 .../{.flat@1771254730 => .flat}/FeeJuicePortal.sol |   91 +-
 .../{.flat@1771254730 => .flat}/HonkVerifier.sol   | 3866 ++++-----
 .../{.flat@1771254730 => .flat}/Inbox.sol          |  605 +-
 .../{.flat@1771254730 => .flat}/Outbox.sol         |  173 +-
 .../{.flat@1771254730 => .flat}/RewardBooster.sol  |  242 +-
 .../{.flat@1771254730 => .flat}/Rollup.sol         | 9087 ++++++++++----------
 .../SlashPayloadCloneable.sol                      |   23 +-
 .../TallySlashingProposer.sol                      |  515 +-
 9 files changed, 11157 insertions(+), 7363 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771254730 (main branch discovery), not current.

```diff
    contract CoinIssuer (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6) {
    +++ description: Manages the inflation and minting schedule of the Aztec token. It enforces an annual percentage cap and mints new tokens for the budget.
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","description":"mint unlimited amounts of the AZTEC token and transfer the ownership of the contract.","role":".owner"}]
    }
```

```diff
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef) {
    +++ description: Intermediary contract that allows the L2 Sequencers operating the canonical rollup (as defined by the Registry) to submit formal proposals to the L1 Governance contract by signalling their support of any smart contract payload on L1 with each checkpoint proposal. A signalling round comprises 1000 checkpoints. 600 signals or more during one round allow submitting the payload as a governance proposal.
      description:
-        "Intermediary contract that allows the L2 system (or specific L2 signals) to submit formal proposals to the L1 Governance contract."
+        "Intermediary contract that allows the L2 Sequencers operating the canonical rollup (as defined by the Registry) to submit formal proposals to the L1 Governance contract by signalling their support of any smart contract payload on L1 with each checkpoint proposal. A signalling round comprises 1000 checkpoints. 600 signals or more during one round allow submitting the payload as a governance proposal."
      category:
+        {"name":"Governance","priority":3}
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e","description":"create proposals.","role":".governanceProposer","condition":"the proposal payload passed the sequencer signalling round."}]
    }
```

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      category:
+        {"name":"Governance","priority":3}
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6","description":"mint new AZTEC in the bounds of the minting caps and forward the acceptOwnership() call to the eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","role":".owner","via":[{"address":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","condition":"the GATED_UNTIL timestamp has passed."}]},{"permission":"interact","from":"eth:0x91A3745c685c220595B997E53311EbF660144889","description":"slash sequencers from the active set.","role":".GOVERNANCE"},{"permission":"interact","from":"eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f","description":"add a new rollup address, which automatically triggers all sequencers staked in the bonus address to be migrated to the new rollup.","role":".owner"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a","role":".GOVERNANCE","condition":"the GATED_UNTIL timestamp has passed."}]
    }
```

```diff
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298) {
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
      values.getRollup:
-        ["eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12"]
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract RewardDistributor (eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0) {
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract (as defined by the Registry) calls this to distribute payments to sequencers and provers.
      description:
-        "Holds tokens allocated for protocol rewards. The canonical Rollup contract calls this to distribute payments to sequencers and provers."
+        "Holds tokens allocated for protocol rewards. The canonical Rollup contract (as defined by the Registry) calls this to distribute payments to sequencers and provers."
    }
```

```diff
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a) {
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6","description":"mint new AZTEC in the bounds of the minting caps and forward the acceptOwnership() call to the eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","role":".owner"}]
    }
```

```diff
    contract HonkVerifier (eth:0x77e3bA096355510e0E9f60D292010B42d662d2B5) {
    +++ description: ZK proof verification contract.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Slasher (eth:0x91A3745c685c220595B997E53311EbF660144889) {
    +++ description: The executor contract for penalties. It receives authorization to slash validator stakes, subject to an execution delay and a vetoer.
      values.SLASHING_DISABLE_DURATION_fmt:
+        "3d"
    }
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transfered to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract SlashVeto Council (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480) {
    +++ description: None
      name:
-        "Safe"
+        "SlashVeto Council"
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x91A3745c685c220595B997E53311EbF660144889","description":"veto specific slashing payloads and/or disable all slashing for 3d at a time.","role":".VETOER"}]
    }
```

Generated with discovered.json: 0xf9e8d293d9a2d9527f9fdfb1e50708d8f0ebadd8

# Diff at Thu, 05 Mar 2026 10:33:02 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4100d91208092499341e9181894e315cc8ef1f26 block: 1771254730
- current timestamp: 1771254730

## Description

config: move old ignition templates to make space for alpha.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771254730 (main branch discovery), not current.

```diff
    contract Inbox (eth:0x15c718C05B8c0dbec4D648b6711d6Ce8793969Ee) {
    +++ description: Handles L1-to-L2 messaging. Users deposit funds or send messages here, which are organized into a Merkle tree for the sequencer to include in an L2 block.
      template:
-        "aztecnetwork/Inbox"
+        "aztecnetwork/ignition/Inbox"
    }
```

```diff
    contract Rollup (eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12) {
    +++ description: Core rollup logic contract. It processes block proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      template:
-        "aztecnetwork/Rollup"
+        "aztecnetwork/ignition/Rollup"
    }
```

```diff
    contract FeeJuicePortal (eth:0xe05dc9D5969272831757181fFf1532B066254bf1) {
    +++ description: A one-way public bridge to deposit AZTEC tokens to the Rollup.
      template:
-        "aztecnetwork/FeeJuicePortal"
+        "aztecnetwork/ignition/FeeJuicePortal"
    }
```

```diff
    contract Outbox (eth:0xf006c41097861AFeb18b05e586B921c081411Ee9) {
    +++ description: Handles L2-to-L1 messaging. It stores Merkle roots of messages exiting the rollup, allowing users to prove inclusion and finalize withdrawals or actions on L1.
      template:
-        "aztecnetwork/Outbox"
+        "aztecnetwork/ignition/Outbox"
    }
```

Generated with discovered.json: 0x66b1aa14ba13d1e6d8f56a79f297a6bf0dc329cf

# Diff at Fri, 20 Feb 2026 20:44:29 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@3edf2b3bacf84cf46a7d5d7c744851af89730742 block: 1771254730
- current timestamp: 1771254730

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771254730 (main branch discovery), not current.

```diff
    contract AZTEC Token (eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2) {
    +++ description: AZTEC token contract
      name:
-        "Aztec"
+        "AZTEC Token"
    }
```

Generated with discovered.json: 0xd11bc141182aa6d49b30900edad6f62b44bda83c

# Diff at Mon, 16 Feb 2026 15:13:21 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@bb0201789c97cc74af8432f172609bc8ef3357f0 block: 1769432788
- current timestamp: 1771254730

## Description

TGE happened. Sequencers can claim block production rewards, AZTEC is transferable and tradable on uniswap. Token governance is launched.

## Watched changes

```diff
    contract Rollup (eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12) {
    +++ description: Core rollup logic contract. It processes block proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      values.isRewardsClaimable:
-        false
+        true
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769432788 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract StakingRegistry (eth:0x042dF8f42790d6943F41C25C2132400fd727f452)
    +++ description: Manages staking providers for delegation.
```

```diff
-   Status: DELETED
    contract BaseStaker (eth:0x0Cb8fe28D35fD4763C4f3E3761904bAcF829BbF8)
    +++ description: A template contract used for staker proxies within the StakingRegistry.
```

```diff
-   Status: DELETED
    contract ATPWithdrawableAndClaimableStakerV2 (eth:0x11ED6b4a9D44cf8bC4e1763D08304eF20c998c95)
    +++ description: Standard escrow implementation used to simplify and manage staking with locked AZTEC tokens.
```

```diff
-   Status: DELETED
    contract BaseStaker (eth:0x6131D4900CD8dC328FB3CF6DFFEfbC628F02e7d9)
    +++ description: A template contract used for staker proxies within the StakingRegistry.
```

```diff
-   Status: DELETED
    contract AztecTokenPositionRegistry_Sequencers (eth:0x63841bAD6B35b6419e15cA9bBBbDf446D4dC3dde)
    +++ description: A registry for contracts related to Sequencer staking and token unlock parameters.
```

```diff
-   Status: DELETED
    contract TGEPayload (eth:0x77A5EEF319E23615B848a09Ebd151744547b959C)
    +++ description: None
```

```diff
-   Status: DELETED
    contract ATPWithdrawableAndClaimableStaker (eth:0x7C009AE557234d094D798A03D21E3c1C1CAD3b42)
    +++ description: Standard escrow implementation used to simplify and manage staking with locked AZTEC tokens.
```

```diff
-   Status: DELETED
    contract GovernanceAcceleratedLock (eth:0x7d6DECF157E1329A20c4596eAf78D387E896aa4e)
    +++ description: None
```

```diff
-   Status: DELETED
    contract AztecTokenPositionRegistry_Sequencers (eth:0x8F778768aDed86AB778a47cd81b3b42B4b3F655B)
    +++ description: A registry for contracts related to Sequencer staking and token unlock parameters.
```

Generated with discovered.json: 0x23e18f2b5d441f0d11e389024ea3e9e2f7bc0e9b

# Diff at Mon, 26 Jan 2026 13:07:34 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@daff52088f9d57f8a71e0b6d63dada6f9cf51d36 block: 1769000209
- current timestamp: 1769432788

## Description

TGE proposal active after passing signaling by sequencers. voting will start soon, proposal will become executable on 9.2 and cause TGE on 11.2. as [explained here](https://forum.aztec.network/t/reference-for-triggering-the-aztec-token-generation-event-tge/8366).

## Watched changes

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      values.proposalCount:
-        1
+        2
    }
```

Generated with discovered.json: 0x07fa245479aa701d832a287655c12852208bc187

# Diff at Wed, 21 Jan 2026 12:58:30 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@244fb212545a72797e49afed711b24371c1ca962 block: 1767796183
- current timestamp: 1769000209

## Description

add TGEPayload for verification by governance.

entry queue flush increase payload was executed.

## Watched changes

```diff
    contract Rollup (eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12) {
    +++ description: Core rollup logic contract. It processes block proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
+++ description: number of sequencers flushable per epoch: will move from the entry queue to the active validator set if flushed
      values.getEntryQueueFlushSize:
-        1
+        4
    }
```

```diff
    contract TGEPayload (eth:0x77A5EEF319E23615B848a09Ebd151744547b959C) {
    +++ description: None
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "immutable"
      name:
+        "TGEPayload"
      template:
+        "aztecnetwork/TGEPayload"
      sourceHashes:
+        ["0xc2410dd48add80f68a5d7e354ca701a42d52f1a651c686a180e524179a08ed12"]
      sinceTimestamp:
+        1768592243
      sinceBlock:
+        24249428
      values:
+        {"$immutable":true,"ATP_REGISTRY":"eth:0x63841bAD6B35b6419e15cA9bBBbDf446D4dC3dde","AZTEC_TOKEN":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2","DATE_GATED_RELAYER_SHORT":"eth:0x7d6DECF157E1329A20c4596eAf78D387E896aa4e","END_DAY":3,"END_OF_WORKDAY":54000,"getURI":"https://github.com/AztecProtocol/ignition-contracts/","JAN_1_2026_CET":1767222000,"ROLLUP":"eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12","ROLLUP_REGISTRY":"eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298","STAKER":"eth:0x11ED6b4a9D44cf8bC4e1763D08304eF20c998c95","STAKING_REGISTRY":"eth:0x042dF8f42790d6943F41C25C2132400fd727f452","START_DAY":1,"START_OF_WORKDAY":28800,"VIRTUAL_LBP_STRATEGY":"eth:0xd53006d1e3110fD319a79AEEc4c527a0d265E080"}
      implementationNames:
+        {"eth:0x77A5EEF319E23615B848a09Ebd151744547b959C":"TGEPayload"}
    }
```

```diff
+   Status: CREATED
    contract ATPWithdrawableAndClaimableStakerV2 (eth:0x11ED6b4a9D44cf8bC4e1763D08304eF20c998c95)
    +++ description: Standard escrow implementation used to simplify and manage staking with locked AZTEC tokens.
```

```diff
+   Status: CREATED
    contract BaseStaker (eth:0x6131D4900CD8dC328FB3CF6DFFEfbC628F02e7d9)
    +++ description: A template contract used for staker proxies within the StakingRegistry.
```

```diff
+   Status: CREATED
    contract AztecTokenPositionRegistry_Sequencers (eth:0x63841bAD6B35b6419e15cA9bBBbDf446D4dC3dde)
    +++ description: A registry for contracts related to Sequencer staking and token unlock parameters.
```

```diff
+   Status: CREATED
    contract GovernanceAcceleratedLock (eth:0x7d6DECF157E1329A20c4596eAf78D387E896aa4e)
    +++ description: None
```

## Source code changes

```diff
.../.flat/ATPWithdrawableAndClaimableStakerV2.sol  | 1630 ++++++++++++++++++++
 ...0x63841bAD6B35b6419e15cA9bBBbDf446D4dC3dde.sol} |    0
 ...:0x8F778768aDed86AB778a47cd81b3b42B4b3F655B.sol |  830 ++++++++++
 ...0x0Cb8fe28D35fD4763C4f3E3761904bAcF829BbF8.sol} |    0
 ...:0x6131D4900CD8dC328FB3CF6DFFEfbC628F02e7d9.sol |  635 ++++++++
 .../.flat/GovernanceAcceleratedLock.sol            |  340 ++++
 .../src/projects/aztecnetwork/.flat/TGEPayload.sol |  142 ++
 7 files changed, 3577 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796183 (main branch discovery), not current.

```diff
    contract Rollup (eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12) {
    +++ description: Core rollup logic contract. It processes block proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      fieldMeta.getEntryQueueFlushSize:
+        {"description":"number of sequencers flushable per epoch: will move from the entry queue to the active validator set if flushed"}
    }
```

Generated with discovered.json: 0x81ec4de1642da7c445f9d9fe819d793bdb31b9a7

# Diff at Wed, 07 Jan 2026 14:30:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3e74ab9b13ecd61cbe4ef6104ebbb10b35ae037e block: 1764601178
- current timestamp: 1767796183

## Description

First gov proposal passed signalling phase:

[Increase Ignition Queue Throughput](https://forum.aztec.network/t/increase-ignition-queue-throughput/8211)
- does what it says, goal is to flush the entire queue until TGE and especially before the first upgrade of the rollup contract.

## Watched changes

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      values.proposalCount:
-        0
+        1
    }
```

Generated with discovered.json: 0x59001b0afa38a0be7888f1b42054d97af51a5a39

# Diff at Mon, 01 Dec 2025 15:07:20 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9d76c328276d849f78accd8054caeafb4f665931 block: 1764164738
- current timestamp: 1764601178

## Description

config: add zk verifier from constructor vars.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1764164738 (main branch discovery), not current.

```diff
    contract Rollup (eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12) {
    +++ description: Core rollup logic contract. It processes block proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
+++ description: immutable, defined in constructor
      values._epochProofVerifier:
+        "eth:0x77e3bA096355510e0E9f60D292010B42d662d2B5"
      fieldMeta._epochProofVerifier:
+        {"description":"immutable, defined in constructor"}
    }
```

```diff
+   Status: CREATED
    contract HonkVerifier (eth:0x77e3bA096355510e0E9f60D292010B42d662d2B5)
    +++ description: ZK proof verification contract.
```

Generated with discovered.json: 0xdcaace9732e56a9363f04491fed545ae18b6dffe

# Diff at Wed, 26 Nov 2025 13:46:50 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@dd7c1c00cfe8eb7b4034082d8812fb8962098918 block: 1763978160
- current timestamp: 1764164738

## Description

Config: description finesse.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1763978160 (main branch discovery), not current.

```diff
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e) {
    +++ description: DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots.
      description:
-        "DAO contract used for proposals and token voting"
+        "DAO contract used for proposals and token voting. Heavily interdependent with the GSE for voting power snapshots."
    }
```

```diff
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f) {
    +++ description: Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transfered to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version.
      description:
-        "Central staking hub. Validators (attesters) deposit stake here to register. It manages delegation of voting power and tracks which rollup instance validators are securing."
+        "Central staking manager independent of Rollup implementations. Sequencers deposit stake here through their chosen Rollup contract. Their stake is then transfered to the Governance contract and activated for voting. The GSE tracks which rollup instance validators are securing, and gives them an option to automatically move to the latest Rollup version."
    }
```

```diff
    contract FeeJuicePortal (eth:0xe05dc9D5969272831757181fFf1532B066254bf1) {
    +++ description: A one-way public bridge to deposit AZTEC tokens to the Rollup.
      description:
-        "A specific bridge allowing the Aztec token ('Fee Juice') to be deposited into L2 specifically for paying gas fees. AZTEC tokens accruing in this escrow can only be used as fees for sequencers."
+        "A one-way public bridge to deposit AZTEC tokens to the Rollup."
    }
```

Generated with discovered.json: 0xab43bd863efb9401422ee555d861ee7c61a846ae

# Diff at Mon, 24 Nov 2025 14:16:59 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a7f22580fca8d48e9cc5f7f28da38d6b8725e891 block: 1763649088
- current timestamp: 1763978160

## Description

config: yeeted flushrewarder (not core contract), ignored more noisy vars, cleaned up the disco

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1763649088 (main branch discovery), not current.

```diff
    contract Rollup (eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12) {
    +++ description: Core rollup logic contract. It processes block proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      fieldMeta:
+        {"getManaLimit":{"severity":"HIGH","description":"gas limit, currently 0 to prevent transactions"}}
    }
```

```diff
-   Status: DELETED
    contract BaseStaker (eth:0x79075C8E314Ab4A84d54F90b1c7032Dc5469082d)
    +++ description: An template contract used for staker proxies within the StakingRegistry.
```

```diff
-   Status: DELETED
    contract FlushRewarder (eth:0x7C9a7130379F1B5dd6e7A53AF84fC0fE32267B65)
    +++ description: None
```

```diff
    EOA  (eth:0x92Ba0FD39658105FaC4dF2B9BADE998B5816b350) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80","description":"set the time at which the ProtocolTreasury funds can be transfered and manage staker implementations referenced by this contract.","role":".owner"}]
    }
```

```diff
    contract AztecTokenPositionRegistry_ProtocolTreasury (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80) {
    +++ description: Used to set the time at which AZTEC tokens owned by the ProtocolTreasury are unlocked.
      name:
-        "StakingRegistry"
+        "AztecTokenPositionRegistry_ProtocolTreasury"
      template:
-        "aztecnetwork/StakingRegistry"
+        "aztecnetwork/AztecTokenPositionRegistry"
      description:
+        "Used to set the time at which AZTEC tokens owned by the ProtocolTreasury are unlocked."
      fieldMeta:
+        {"getUnlockStartTime":{"severity":"HIGH"}}
    }
```

```diff
+   Status: CREATED
    contract StakingRegistry (eth:0x042dF8f42790d6943F41C25C2132400fd727f452)
    +++ description: Manages staking providers for delegation.
```

```diff
+   Status: CREATED
    contract BaseStaker (eth:0x0Cb8fe28D35fD4763C4f3E3761904bAcF829BbF8)
    +++ description: A template contract used for staker proxies within the StakingRegistry.
```

```diff
+   Status: CREATED
    contract ATPWithdrawableAndClaimableStaker (eth:0x7C009AE557234d094D798A03D21E3c1C1CAD3b42)
    +++ description: Standard escrow implementation used to simplify and manage staking with locked AZTEC tokens.
```

```diff
+   Status: CREATED
    contract AztecTokenPositionRegistry_Sequencers (eth:0x8F778768aDed86AB778a47cd81b3b42B4b3F655B)
    +++ description: A registry for contracts related to Sequencer staking and token unlock parameters.
```

Generated with discovered.json: 0x33d374ce8a5ffbbbbf65e438918bff1c8cd9b50b

# Diff at Thu, 20 Nov 2025 14:51:30 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4b9fb6935244c163272f55e2acbd987c21dfd4d2 block: 1763566766
- current timestamp: 1763649088

## Description

config: silence disco.

## Watched changes

```diff
    contract FlushRewarder (eth:0x7C9a7130379F1B5dd6e7A53AF84fC0fE32267B65) {
    +++ description: None
      values.rewardsAvailable:
-        "1000000000000000000000000"
+        "998300000000000000000000"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1763566766 (main branch discovery), not current.

```diff
    contract Rollup (eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12) {
    +++ description: Core rollup logic contract. It processes block proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
      values.getBlobCommitmentsHash:
-        []
      values.getBlock:
-        []
    }
```

```diff
+   Status: CREATED
    contract FlushRewarder (eth:0x7C9a7130379F1B5dd6e7A53AF84fC0fE32267B65)
    +++ description: None
```

Generated with discovered.json: 0x7b64fdfa08d102a097f08c9ad6cf17b47f08a101

# Diff at Wed, 19 Nov 2025 16:23:21 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1763566766

## Description

initial disco: aztec is in 'ignition' phase, network will launch with empty blocks for 3 months: https://aztec.network/aztec-roadmap.

## Initial discovery

```diff
+   Status: CREATED
    contract CoinIssuer (eth:0x02FAdF157d551aa6d761b2A2237D03Af68E41CA6)
    +++ description: Manages the inflation and minting schedule of the Aztec token. It enforces an annual percentage cap and mints new tokens for the budget.
```

```diff
+   Status: CREATED
    contract GovernanceProposer (eth:0x06Ef1DcF87E419C48B94a331B252819FADbD63ef)
    +++ description: Intermediary contract that allows the L2 system (or specific L2 signals) to submit formal proposals to the L1 Governance contract.
```

```diff
+   Status: CREATED
    contract Governance (eth:0x1102471Eb3378FEE427121c9EfcEa452E4B6B75e)
    +++ description: DAO contract used for proposals and token voting
```

```diff
+   Status: CREATED
    contract Inbox (eth:0x15c718C05B8c0dbec4D648b6711d6Ce8793969Ee)
    +++ description: Handles L1-to-L2 messaging. Users deposit funds or send messages here, which are organized into a Merkle tree for the sequencer to include in an L2 block.
```

```diff
+   Status: CREATED
    contract Registry (eth:0x35b22e09Ee0390539439E24f06Da43D83f90e298)
    +++ description: Central directory that tracks the current 'canonical' (active) Rollup contract address and key system contracts like the Reward Distributor.
```

```diff
+   Status: CREATED
    contract RewardDistributor (eth:0x3D6A1B00C830C5f278FC5dFb3f6Ff0b74Db6dfe0)
    +++ description: Holds tokens allocated for protocol rewards. The canonical Rollup contract calls this to distribute payments to sequencers and provers.
```

```diff
+   Status: CREATED
    contract Rollup (eth:0x603bb2c05D474794ea97805e8De69bCcFb3bCA12)
    +++ description: Core rollup logic contract. It processes block proposals, verifies ZK proofs for state transitions, manages data availability, and coordinates validator selection and chain tip updates.
```

```diff
+   Status: CREATED
    contract ProtocolTreasury (eth:0x662De311f94bdbB571D95B5909e9cC6A25a6802a)
    +++ description: Holds the protocol's funds controlled by Governance. It acts as a timelocked executor for spending or relaying transactions approved by the DAO.
```

```diff
+   Status: CREATED
    contract RewardBooster (eth:0x7101a6703491A4D808aeAbE9F62bC1Dc6a20bdf4)
    +++ description: Calculates 'boosted' reward shares for active provers based on a configured curve, incentivizing consistent participation.
```

```diff
+   Status: CREATED
    contract BaseStaker (eth:0x79075C8E314Ab4A84d54F90b1c7032Dc5469082d)
    +++ description: An template contract used for staker proxies within the StakingRegistry.
```

```diff
+   Status: CREATED
    contract TallySlashingProposer (eth:0x7a318c3DaA9f21f8fc8238c65755eB0394Fbf189)
    +++ description: Allows the validator committee to vote on slashing a specific peer. Once a quorum is reached, it proposes a slash action to the Slasher.
```

```diff
+   Status: CREATED
    contract SlashPayloadCloneable (eth:0x82c592b4Bb7E1f50f68E75d86743c3330beAaba4)
    +++ description: A template for specific slashing payload contracts deployed deterministically to encode a slashing action (who to slash and how much) that the Slasher executes.
```

```diff
+   Status: CREATED
    contract Slasher (eth:0x91A3745c685c220595B997E53311EbF660144889)
    +++ description: The executor contract for penalties. It receives authorization to slash validator stakes, subject to an execution delay and a vetoer.
```

```diff
+   Status: CREATED
    contract Aztec (eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2)
    +++ description: AZTEC token contract
```

```diff
+   Status: CREATED
    contract GSE (eth:0xa92ecFD0E70c9cd5E5cd76c50Af0F7Da93567a4f)
    +++ description: Central staking hub. Validators (attesters) deposit stake here to register. It manages delegation of voting power and tracks which rollup instance validators are securing.
```

```diff
+   Status: CREATED
    contract Safe (eth:0xBbB4aF368d02827945748b28CD4b2D42e4A37480)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakingRegistry (eth:0xD938bE4A2cB41105Bc2FbE707dca124A2e5d0c80)
    +++ description: None
```

```diff
+   Status: CREATED
    contract FeeJuicePortal (eth:0xe05dc9D5969272831757181fFf1532B066254bf1)
    +++ description: A specific bridge allowing the Aztec token ('Fee Juice') to be deposited into L2 specifically for paying gas fees. AZTEC tokens accruing in this escrow can only be used as fees for sequencers.
```

```diff
+   Status: CREATED
    contract Outbox (eth:0xf006c41097861AFeb18b05e586B921c081411Ee9)
    +++ description: Handles L2-to-L1 messaging. It stores Merkle roots of messages exiting the rollup, allowing users to prove inclusion and finalize withdrawals or actions on L1.
```
