Generated with discovered.json: 0x2d08085a2d96662f233b8846a63733e669fabe72

# Diff at Thu, 03 Dec 2026 13:04:27 GMT:

- id: 27f4df8a
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@4c3c48fc5436e7a5f4cd55c28d37825518a5f00a block: 1796160599
- current timestamp: 1796160599

## Description

Remodel permissions with fail-closed Clingo rules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796160599 (main branch discovery), not current.

```diff
    contract ExitPenalties (eth:0x004aFb7DAA7dEA20EbAaB75c9F4892C879FaCCe0) [lido/ExitPenalties] {
    +++ description: Records delayed-exit, triggerable-withdrawal, and poor-performance penalties for a permissionless staking module.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","PARAMETERS_REGISTRY"]}
    }
```

```diff
    contract ExitPenalties (eth:0x06cd61045f958A209a0f8D746e103eCc625f4193) [lido/ExitPenalties] {
    +++ description: Records delayed-exit, triggerable-withdrawal, and poor-performance penalties for a permissionless staking module.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","PARAMETERS_REGISTRY"]}
    }
```

```diff
    contract ValidatorsExitBusOracle (eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e) [lido/ValidatorsExitBusOracle] {
    +++ description: Receives committee-consensus lists of validators that staking modules must exit and emits the exit requests. SRv3 accounts for the validators' effective-balance weights and key indices when applying per-report and replenishing exit limits.
      unknownControl:
+        {"unaccountedFields":["accessControl","getConsensusContract"]}
    }
```

```diff
    contract FeeOracle (eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311) [lido/FeeOracle] {
    +++ description: Receives committee-consensus reports containing a staking module's reward-distribution Merkle root and forwards them to FeeDistributor and ValidatorStrikes.
      unknownControl:
+        {"unaccountedFields":["FEE_DISTRIBUTOR","STRIKES","accessControl","getConsensusContract"]}
    }
```

```diff
    contract FeeDistributor (eth:0x122CdeDD0da630B555050976052C262EA25f8335) [lido/FeeDistributor] {
    +++ description: Receives a staking module's stETH fee shares and distributes them to node operators according to a Merkle tree submitted by its FeeOracle. Claims are accounted in stETH shares.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","ORACLE","STETH"]}
    }
```

```diff
    contract ConsolidationGateway (eth:0x17be979344f2c2cC806229a532D92f8742C10462) [lido/ConsolidationGateway] {
    +++ description: Validates validator ownership proofs and submits EIP-7251 consolidation requests through the protocol consolidation-request predeploy. It rate-limits the amount consolidated and preserves its ETH balance across requests.
      unknownControl:
+        {"unaccountedFields":["BEACON_ROOTS","accessControl"]}
    }
```

```diff
    contract VaultHub (eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709) [lido/VaultHub] {
    +++ description: The central registry and lifecycle manager for stVaults connected to Lido. It enforces collateral and risk parameters, tracks vault reports and liabilities, mints and burns stETH shares, settles fees, rebalances unhealthy vaults, and manages bad debt.
      unknownControl:
+        {"unaccountedFields":["CONSENSUS_CONTRACT","LIDO","LIDO_LOCATOR","accessControl","vaultByIndex"]}
    }
```

```diff
    contract CuratedGate (eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","META_REGISTRY","MODULE","accessControl"]}
    }
```

```diff
    contract Core Accounting (eth:0x23ED611be0e1a820978875C0122F92260804cdDf) [lido/CoreAccounting] {
    +++ description: Calculates and applies a complete Lido oracle report: it reconciles validator balances, smooths the rebase, collects vault balances, finalizes withdrawals, burns shares, distributes module rewards, and updates stETH accounting.
      unknownControl:
+        {"unaccountedFields":["LIDO","LIDO_LOCATOR"]}
    }
```

```diff
    contract VaultsAdapter (eth:0x28F9Ac198C4E0FA6A9Ad2c2f97CB38F1A3120f27) [lido/VaultsAdapter] {
    +++ description: EasyTrack adapter for stVault administration. The EVMScriptExecutor may change vault fees and jail status, liability targets, socialize bad debt, and force validator exits; a separate trusted caller controls the maximum exit fee and ETH recovery.
      unknownControl:
+        {"unaccountedFields":["WITHDRAWAL_REQUEST_PREDEPLOY_ADDRESS","lidoLocator"]}
    }
```

```diff
    contract Voting (eth:0x2e59A20f205bB85a89C53f1936454680651E618e) [lido/Voting] {
    +++ description: Lido DAO's Aragon token voting application. LDO holders vote on executable DAO scripts, with configurable support, quorum, vote duration, and an objection phase.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"grant or revoke every ValidatorsExitBusOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"pause validator-exit report processing for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"resume validator-exit report processing.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"resume fee report submission.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x122CdeDD0da630B555050976052C262EA25f8335","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x147f8d3cf3004FAf9Bf94E88B54b6C06De507be9","description":"grant or revoke OracleReportSanityChecker roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x165813A31446a98c84E20Dda8C101BB3C8228e1c","description":"change the minimum asset-lock duration and convert this signalling escrow into a Rage Quit escrow.","role":".DUAL_GOVERNANCE","via":[{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"grant or revoke ConsolidationGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"pause validator consolidation requests for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"resume validator consolidation requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"grant or revoke every VaultHub role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"pause VaultHub operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"resume VaultHub operations.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021","description":"make arbitrary calls through this executor and transfer its ownership.","role":".owner","via":[{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"change the minimum quorum required for a vote to pass.","role":".quorumManagers"},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"change the minimum support required for a vote to pass.","role":".supportManagers"},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the quorum-setting permission.","role":".quorumPermissionManagers"},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the support-setting permission.","role":".supportPermissionManagers"},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the unsafe vote-time permission.","role":".unsafeVoteTimePermissionManagers"},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the vote-creation permission.","role":".voteCreatorPermissionManagers"},{"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"resume validator ejection requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"resume bond deposits and reward claims.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"resume bond deposits and reward claims.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0","description":"transfer ownership, configure guardians, quorum and pause parameters, and unpause staking-module deposits.","role":".getOwner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x3D3ba54D54bbFF40F2Dfa2A8e27bD4dE3dab2951","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent asset-transfer permission.","role":".transferPermissionManagers"},{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent execution permission.","role":".executePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent script-runner permission.","role":".scriptPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"grant or revoke TopUpGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"pause validator top-ups for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"resume validator top-ups.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"resume fee report submission.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"resume bond deposits and reward claims.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"add, activate, deactivate, rename, and change reward addresses of node operators, update penalty settings, and manage signing keys.","role":".nodeOperatorManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the node-operator management permission.","role":".nodeOperatorPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the operator-limit permission.","role":".nodeOperatorLimitPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the signing-key permission.","role":".signingKeyPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the staking-router permission.","role":".stakingRouterPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x553337946F2FAb8911774b20025fa776B76a7CcE","description":"submit emergency-governance proposals and cancel all pending proposals.","role":".GOVERNANCE"},{"permission":"interact","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","description":"grant or revoke LazyOracle roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x5FbE8cEf9CCc56ad245736D3C5bAf82ad54Ca789","description":"change the beacon implementation.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7","description":"change pause and heartbeat durations and assign, replace, or remove pausers for supported protocol contracts.","role":".ADMIN","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"resume validator ejection requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"resume processing of validator proofs.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x78e36353FE904c3685585D9F3204D4aAcb3Ad506","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24","description":"reseal an already paused contract indefinitely or resume a paused contract through this adapter.","role":".governance","via":[{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"resume the Community Staking Module.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x79ef3a538200Fe4981D67E7e886bfb36D4Cb5a31","description":"appoint the manager and emergency operator of the OracleRouter and configure all token price feed routes, staleness limits and activation flags.","role":".ADMIN"},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","description":"grant or revoke every AccountingOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x853cc0D5917f49B57B8e9F89e491F5E18919093A","description":"grant, revoke, parameterize, or transfer management of the executor-adder permission.","role":".executorAdderPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x853cc0D5917f49B57B8e9F89e491F5E18919093A","description":"grant, revoke, parameterize, or transfer management of the registry-manager permission.","role":".registryManagerPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"grant or revoke every WithdrawalQueue role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"pause new withdrawal requests for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"resume new withdrawal requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"resume processing of validator proofs.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"resume fee report submission.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb","description":"create new Aragon app permissions and assign their initial grantee and manager.","role":".permissionCreators","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb","description":"grant, revoke, parameterize, or transfer management of the permission-creator permission.","role":".permissionCreatorManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"pause onboarding and curve claims through this gate.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"resume onboarding and curve claims through this gate.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"grant or revoke MetaRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"change the ETH deposit-reserve target retained in the stETH buffer.","role":".bufferReserveManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the buffer-reserve permission.","role":".bufferReservePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the staking-control permission.","role":".stakingControlPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the staking-pause permission.","role":".stakingPausePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the stETH pause permission.","role":".pausePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the stETH resume permission.","role":".resumePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the node-operator management permission.","role":".nodeOperatorPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the operator-limit permission.","role":".nodeOperatorLimitPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the staking-router permission.","role":".stakingRouterPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"pause onboarding and curve claims through this gate.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"resume onboarding and curve claims through this gate.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xb8FFC3Cd6e7Cf5a098A1c92F48009765B24088Dc","description":"grant, revoke, parameterize, or transfer management of the Aragon application-manager permission.","role":".appManagerPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"change Finance budgets for tracked assets.","role":".budgetManagers"},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"change or disable existing DAO payments.","role":".paymentManagers"},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"change the Finance accounting-period duration.","role":".periodManagers"},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"create one-time or recurring DAO payments out of the Agent's assets, within the limits set on the role's ACL parameters.","role":".paymentCreators"},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"execute due DAO payments.","role":".paymentExecutors"},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the accounting-period permission.","role":".periodPermissionManagers"},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the budget-change permission.","role":".budgetPermissionManagers"},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the payment-creation permission.","role":".createPaymentPermissionManagers"},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the payment-execution permission.","role":".executePaymentPermissionManagers"},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the payment-management permission.","role":".managePaymentPermissionManagers"},{"permission":"interact","from":"eth:0xbe05d12Fd10919F1881125006523452F6aFF791b","description":"add or remove token-rate observers and transfer or renounce ownership.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xBF048f2111497B6Df5E062811f5fC422804D4baE","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xbf05A929c3D7885a6aeAd833a992dA6E5ac23b09","description":"grant or revoke OracleDaemonConfig roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"cancel all pending governance proposals while the Dual Governance state permits cancellation.","role":".getProposalsCanceller"},{"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"change Dual Governance configuration, proposer executors, tiebreaker and reseal settings.","role":".adminExecutor","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"submit proposals to the Dual Governance timelock.","role":".proposers"},{"permission":"interact","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","description":"grant or revoke OperatorGrid roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","description":"change timelock delays and governance, transfer executor ownership, configure emergency protection, or deactivate emergency mode before its timeout.","role":".getAdminExecutor","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","description":"submit, schedule, and cancel timelocked proposals. Execution additionally waits 86400 after scheduling.","role":".getGovernance","via":[{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","description":"grant or revoke ConsolidationBus roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"grant or revoke Curated Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"resume the Curated Staking Module.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"resume the Community Staking Module.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xDBfa0B8A15a503f25224fcA5F84a3853230A715C","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"change the maximum, replenishment rate, and frame duration of the triggerable-withdrawal limit.","role":".exitLimitManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"grant or revoke every TriggerableWithdrawalsGateway role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"pause triggerable withdrawals for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"resume triggerable withdrawals.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"resume validator ejection requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"grant or revoke Burner roles and enable migration of excess stETH.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"cancel individual, multiple, or all pending EasyTrack motions.","role":".motionCancellers"},{"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"grant or revoke EasyTrack roles, change motion settings and executor, and add or remove allowed script factories.","role":".defaultAdmins"},{"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"pause creation and enactment of EasyTrack motions.","role":".pausers"},{"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"unpause EasyTrack motion processing.","role":".unpausers"},{"permission":"interact","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"grant or revoke PredepositGuarantee roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"pause predeposit proving and validator-deposit operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"resume predeposit proving and validator-deposit operations.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"add or remove committee members, change quorum and voting timelock, or transfer committee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"assign LDO with an optional revocable vesting schedule.","role":".assigners"},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO assignment permission.","role":".assignPermissionManagers"},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO burn permission.","role":".burnPermissionManagers"},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO issuance permission.","role":".issuePermissionManagers"},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO mint permission.","role":".mintPermissionManagers"},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the vesting-revocation permission.","role":".revokeVestingPermissionManagers"},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"mint LDO up to the issued supply.","role":".minters"},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"revoke revocable LDO vesting grants.","role":".vestingRevokers"},{"permission":"interact","from":"eth:0xF95f069F9AD107938F6ba802a3da87892298610E","description":"appoint or dismiss the relay-list manager, transfer ownership, and recover ERC-20 tokens.","role":".get_owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"resume processing of validator proofs.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"add staking modules, change their fees and status, set deposit and top-up limits, and configure router-wide module parameters.","role":".stakingModuleManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"grant or revoke StakingRouter roles and administer the router's privileged operations.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"interact","from":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977","description":"replace the EasyTrack contract authorized to use this executor.","role":".owner"},{"permission":"interact","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x004aFb7DAA7dEA20EbAaB75c9F4892C879FaCCe0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x06cd61045f958A209a0f8D746e103eCc625f4193","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x122CdeDD0da630B555050976052C262EA25f8335","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x23ED611be0e1a820978875C0122F92260804cdDf","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xa96021Eff64E8FE927424C77902c56C4F17d10A5","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xC1d0b3DE6792Bf6b4b37EccdcC24e45978Cfd2Eb","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]},{"permission":"upgrade","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}]
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"change the minimum quorum required for a vote to pass.","role":".quorumManagers"}
      directlyReceivedPermissions.2:
+        {"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"change the minimum support required for a vote to pass.","role":".supportManagers"}
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the quorum-setting permission.","role":".quorumPermissionManagers"}
      directlyReceivedPermissions.4:
+        {"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the support-setting permission.","role":".supportPermissionManagers"}
      directlyReceivedPermissions.5:
+        {"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the unsafe vote-time permission.","role":".unsafeVoteTimePermissionManagers"}
      directlyReceivedPermissions.6:
+        {"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the vote-creation permission.","role":".voteCreatorPermissionManagers"}
      directlyReceivedPermissions.7:
+        {"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent asset-transfer permission.","role":".transferPermissionManagers"}
      directlyReceivedPermissions.8:
+        {"permission":"interact","from":"eth:0x553337946F2FAb8911774b20025fa776B76a7CcE","description":"submit emergency-governance proposals and cancel all pending proposals.","role":".GOVERNANCE"}
      directlyReceivedPermissions.9:
+        {"permission":"interact","from":"eth:0x79ef3a538200Fe4981D67E7e886bfb36D4Cb5a31","description":"appoint the manager and emergency operator of the OracleRouter and configure all token price feed routes, staleness limits and activation flags.","role":".ADMIN"}
      directlyReceivedPermissions.10:
+        {"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"change Finance budgets for tracked assets.","role":".budgetManagers"}
      directlyReceivedPermissions.11:
+        {"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"change or disable existing DAO payments.","role":".paymentManagers"}
      directlyReceivedPermissions.12:
+        {"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"change the Finance accounting-period duration.","role":".periodManagers"}
      directlyReceivedPermissions.13:
+        {"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"create one-time or recurring DAO payments out of the Agent's assets, within the limits set on the role's ACL parameters.","role":".paymentCreators"}
      directlyReceivedPermissions.14:
+        {"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"execute due DAO payments.","role":".paymentExecutors"}
      directlyReceivedPermissions.15:
+        {"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the accounting-period permission.","role":".periodPermissionManagers"}
      directlyReceivedPermissions.16:
+        {"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the budget-change permission.","role":".budgetPermissionManagers"}
      directlyReceivedPermissions.17:
+        {"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the payment-creation permission.","role":".createPaymentPermissionManagers"}
      directlyReceivedPermissions.18:
+        {"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the payment-execution permission.","role":".executePaymentPermissionManagers"}
      directlyReceivedPermissions.19:
+        {"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the payment-management permission.","role":".managePaymentPermissionManagers"}
      directlyReceivedPermissions.20:
+        {"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"cancel all pending governance proposals while the Dual Governance state permits cancellation.","role":".getProposalsCanceller"}
      directlyReceivedPermissions.21:
+        {"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"submit proposals to the Dual Governance timelock.","role":".proposers"}
      directlyReceivedPermissions.22:
+        {"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"cancel individual, multiple, or all pending EasyTrack motions.","role":".motionCancellers"}
      directlyReceivedPermissions.23:
+        {"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"grant or revoke EasyTrack roles, change motion settings and executor, and add or remove allowed script factories.","role":".defaultAdmins"}
      directlyReceivedPermissions.24:
+        {"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"pause creation and enactment of EasyTrack motions.","role":".pausers"}
      directlyReceivedPermissions.25:
+        {"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"unpause EasyTrack motion processing.","role":".unpausers"}
      directlyReceivedPermissions.26:
+        {"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"assign LDO with an optional revocable vesting schedule.","role":".assigners"}
      directlyReceivedPermissions.27:
+        {"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO assignment permission.","role":".assignPermissionManagers"}
      directlyReceivedPermissions.28:
+        {"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO burn permission.","role":".burnPermissionManagers"}
      directlyReceivedPermissions.29:
+        {"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO issuance permission.","role":".issuePermissionManagers"}
      directlyReceivedPermissions.30:
+        {"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO mint permission.","role":".mintPermissionManagers"}
      directlyReceivedPermissions.31:
+        {"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the vesting-revocation permission.","role":".revokeVestingPermissionManagers"}
      directlyReceivedPermissions.32:
+        {"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"mint LDO up to the issued supply.","role":".minters"}
      directlyReceivedPermissions.33:
+        {"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"revoke revocable LDO vesting grants.","role":".vestingRevokers"}
      directlyReceivedPermissions.34:
+        {"permission":"interact","from":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977","description":"replace the EasyTrack contract authorized to use this executor.","role":".owner"}
      unknownControl:
+        {"reasons":["no_upgrade_permission","unmodelled"],"unaccountedFields":["aragonPermissions","getEVMScriptRegistry","kernel","token"],"receivedPermissions":[{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"grant or revoke every ValidatorsExitBusOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"pause validator-exit report processing for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"resume validator-exit report processing.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"resume fee report submission.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x122CdeDD0da630B555050976052C262EA25f8335","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x147f8d3cf3004FAf9Bf94E88B54b6C06De507be9","description":"grant or revoke OracleReportSanityChecker roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x165813A31446a98c84E20Dda8C101BB3C8228e1c","description":"change the minimum asset-lock duration and convert this signalling escrow into a Rage Quit escrow.","role":".DUAL_GOVERNANCE","via":[{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"grant or revoke ConsolidationGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"pause validator consolidation requests for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"resume validator consolidation requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"grant or revoke every VaultHub role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"pause VaultHub operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"resume VaultHub operations.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021","description":"make arbitrary calls through this executor and transfer its ownership.","role":".owner","via":[{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"change the minimum quorum required for a vote to pass.","role":".quorumManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"change the minimum support required for a vote to pass.","role":".supportManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the quorum-setting permission.","role":".quorumPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the support-setting permission.","role":".supportPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the unsafe vote-time permission.","role":".unsafeVoteTimePermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"grant, revoke, parameterize, or transfer management of the vote-creation permission.","role":".voteCreatorPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"resume validator ejection requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"resume bond deposits and reward claims.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"resume bond deposits and reward claims.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0","description":"transfer ownership, configure guardians, quorum and pause parameters, and unpause staking-module deposits.","role":".getOwner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x3D3ba54D54bbFF40F2Dfa2A8e27bD4dE3dab2951","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent asset-transfer permission.","role":".transferPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent execution permission.","role":".executePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent script-runner permission.","role":".scriptPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"grant or revoke TopUpGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"pause validator top-ups for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"resume validator top-ups.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"resume fee report submission.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"resume bond deposits and reward claims.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"add, activate, deactivate, rename, and change reward addresses of node operators, update penalty settings, and manage signing keys.","role":".nodeOperatorManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the node-operator management permission.","role":".nodeOperatorPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the operator-limit permission.","role":".nodeOperatorLimitPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the signing-key permission.","role":".signingKeyPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the staking-router permission.","role":".stakingRouterPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x553337946F2FAb8911774b20025fa776B76a7CcE","description":"submit emergency-governance proposals and cancel all pending proposals.","role":".GOVERNANCE","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","description":"grant or revoke LazyOracle roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x5FbE8cEf9CCc56ad245736D3C5bAf82ad54Ca789","description":"change the beacon implementation.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7","description":"change pause and heartbeat durations and assign, replace, or remove pausers for supported protocol contracts.","role":".ADMIN","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"resume validator ejection requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"resume processing of validator proofs.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x78e36353FE904c3685585D9F3204D4aAcb3Ad506","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24","description":"reseal an already paused contract indefinitely or resume a paused contract through this adapter.","role":".governance","via":[{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"resume the Community Staking Module.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x79ef3a538200Fe4981D67E7e886bfb36D4Cb5a31","description":"appoint the manager and emergency operator of the OracleRouter and configure all token price feed routes, staleness limits and activation flags.","role":".ADMIN","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","description":"grant or revoke every AccountingOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x853cc0D5917f49B57B8e9F89e491F5E18919093A","description":"grant, revoke, parameterize, or transfer management of the executor-adder permission.","role":".executorAdderPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x853cc0D5917f49B57B8e9F89e491F5E18919093A","description":"grant, revoke, parameterize, or transfer management of the registry-manager permission.","role":".registryManagerPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"grant or revoke every WithdrawalQueue role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"pause new withdrawal requests for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"resume new withdrawal requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"resume processing of validator proofs.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"resume fee report submission.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb","description":"create new Aragon app permissions and assign their initial grantee and manager.","role":".permissionCreators","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb","description":"grant, revoke, parameterize, or transfer management of the permission-creator permission.","role":".permissionCreatorManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"pause onboarding and curve claims through this gate.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"resume onboarding and curve claims through this gate.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"grant or revoke MetaRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"change the ETH deposit-reserve target retained in the stETH buffer.","role":".bufferReserveManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the buffer-reserve permission.","role":".bufferReservePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the staking-control permission.","role":".stakingControlPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the staking-pause permission.","role":".stakingPausePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the stETH pause permission.","role":".pausePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the stETH resume permission.","role":".resumePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the node-operator management permission.","role":".nodeOperatorPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the operator-limit permission.","role":".nodeOperatorLimitPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the staking-router permission.","role":".stakingRouterPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"pause onboarding and curve claims through this gate.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"resume onboarding and curve claims through this gate.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xb8FFC3Cd6e7Cf5a098A1c92F48009765B24088Dc","description":"grant, revoke, parameterize, or transfer management of the Aragon application-manager permission.","role":".appManagerPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"change Finance budgets for tracked assets.","role":".budgetManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"change or disable existing DAO payments.","role":".paymentManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"change the Finance accounting-period duration.","role":".periodManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"create one-time or recurring DAO payments out of the Agent's assets, within the limits set on the role's ACL parameters.","role":".paymentCreators","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"execute due DAO payments.","role":".paymentExecutors","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the accounting-period permission.","role":".periodPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the budget-change permission.","role":".budgetPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the payment-creation permission.","role":".createPaymentPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the payment-execution permission.","role":".executePaymentPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"grant, revoke, parameterize, or transfer management of the payment-management permission.","role":".managePaymentPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xbe05d12Fd10919F1881125006523452F6aFF791b","description":"add or remove token-rate observers and transfer or renounce ownership.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xBF048f2111497B6Df5E062811f5fC422804D4baE","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xbf05A929c3D7885a6aeAd833a992dA6E5ac23b09","description":"grant or revoke OracleDaemonConfig roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"cancel all pending governance proposals while the Dual Governance state permits cancellation.","role":".getProposalsCanceller","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"change Dual Governance configuration, proposer executors, tiebreaker and reseal settings.","role":".adminExecutor","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"submit proposals to the Dual Governance timelock.","role":".proposers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","description":"grant or revoke OperatorGrid roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","description":"change timelock delays and governance, transfer executor ownership, configure emergency protection, or deactivate emergency mode before its timeout.","role":".getAdminExecutor","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","description":"submit, schedule, and cancel timelocked proposals. Execution additionally waits 86400 after scheduling.","role":".getGovernance","via":[{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","description":"grant or revoke ConsolidationBus roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"grant or revoke Curated Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"resume the Curated Staking Module.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"resume the Community Staking Module.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xDBfa0B8A15a503f25224fcA5F84a3853230A715C","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"change the maximum, replenishment rate, and frame duration of the triggerable-withdrawal limit.","role":".exitLimitManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"grant or revoke every TriggerableWithdrawalsGateway role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"pause triggerable withdrawals for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"resume triggerable withdrawals.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"resume validator ejection requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"grant or revoke Burner roles and enable migration of excess stETH.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"cancel individual, multiple, or all pending EasyTrack motions.","role":".motionCancellers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"grant or revoke EasyTrack roles, change motion settings and executor, and add or remove allowed script factories.","role":".defaultAdmins","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"pause creation and enactment of EasyTrack motions.","role":".pausers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"unpause EasyTrack motion processing.","role":".unpausers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"grant or revoke PredepositGuarantee roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"pause predeposit proving and validator-deposit operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"resume predeposit proving and validator-deposit operations.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"add or remove committee members, change quorum and voting timelock, or transfer committee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"assign LDO with an optional revocable vesting schedule.","role":".assigners","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO assignment permission.","role":".assignPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO burn permission.","role":".burnPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO issuance permission.","role":".issuePermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the LDO mint permission.","role":".mintPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"grant, revoke, parameterize, or transfer management of the vesting-revocation permission.","role":".revokeVestingPermissionManagers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"mint LDO up to the issued supply.","role":".minters","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","description":"revoke revocable LDO vesting grants.","role":".vestingRevokers","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xF95f069F9AD107938F6ba802a3da87892298610E","description":"appoint or dismiss the relay-list manager, transfer ownership, and recover ERC-20 tokens.","role":".get_owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"resume processing of validator proofs.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"add staking modules, change their fees and status, set deposit and top-up limits, and configure router-wide module parameters.","role":".stakingModuleManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"grant or revoke StakingRouter roles and administer the router's privileged operations.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977","description":"replace the EasyTrack contract authorized to use this executor.","role":".owner","via":[{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"interact","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x004aFb7DAA7dEA20EbAaB75c9F4892C879FaCCe0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x06cd61045f958A209a0f8D746e103eCc625f4193","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x122CdeDD0da630B555050976052C262EA25f8335","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x23ED611be0e1a820978875C0122F92260804cdDf","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","role":"unknown"},{"permission":"upgrade","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xa96021Eff64E8FE927424C77902c56C4F17d10A5","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xC1d0b3DE6792Bf6b4b37EccdcC24e45978Cfd2Eb","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]},{"permission":"upgrade","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"},{"address":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e"}]}],"canUpgrade":true}
    }
```

```diff
    contract Ejector (eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E) [lido/Ejector] {
    +++ description: Submits triggerable full-withdrawal requests for validators. Node operators may voluntarily eject their own validators, while ValidatorStrikes can eject validators for poor performance.
      unknownControl:
+        {"unaccountedFields":["MODULE","accessControl","triggerableWithdrawalsGateway"]}
    }
```

```diff
    contract Accounting (eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6) [lido/Accounting] {
    +++ description: Manages node-operator bonds for a permissionless staking module. It accepts ETH, stETH and wstETH bonds, applies bond curves, locks or penalizes bond, and lets eligible node-operator addresses claim rewards after the module's fee distribution.
      unknownControl:
+        {"unaccountedFields":["BURNER","FEE_DISTRIBUTOR","LIDO","LIDO_LOCATOR","MODULE","WITHDRAWAL_QUEUE","WSTETH","accessControl"]}
    }
```

```diff
    contract FeeDistributor (eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7) [lido/FeeDistributor] {
    +++ description: Receives a staking module's stETH fee shares and distributes them to node operators according to a Merkle tree submitted by its FeeOracle. Claims are accounted in stETH shares.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","ORACLE","STETH"]}
    }
```

```diff
    contract Accounting (eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900) [lido/Accounting] {
    +++ description: Manages node-operator bonds for a permissionless staking module. It accepts ETH, stETH and wstETH bonds, applies bond curves, locks or penalizes bond, and lets eligible node-operator addresses claim rewards after the module's fee distribution.
      unknownControl:
+        {"unaccountedFields":["BURNER","FEE_DISTRIBUTOR","LIDO","LIDO_LOCATOR","MODULE","WITHDRAWAL_QUEUE","WSTETH","accessControl"]}
    }
```

```diff
    contract DepositSecurityModule (eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0) [lido/DepositSecurityModule] {
    +++ description: Guardian-based circuit breaker for staking-module deposits. Buffered ETH can only be deposited into a module with attestations of the current deposit root and module nonce from a quorum of guardians, while any single guardian can pause all deposits or unvet node-operator signing keys. The owner configures guardians, quorum and pause parameters and resumes deposits. Version 5 only accepts ERC-1271 guardian contracts and binds every signed message to the signing guardian.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"decrease the vetted-signing-key limit of a node operator.","role":".stakingModuleUnvetters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"decrease the vetted-signing-key limit of a node operator.","role":".stakingModuleUnvetters"}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["DEPOSIT_CONTRACT","STAKING_ROUTER"],"receivedPermissions":[{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"decrease the vetted-signing-key limit of a node operator.","role":".stakingModuleUnvetters","via":[{"address":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0"}]}]}
    }
```

```diff
    contract CuratedGate (eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","META_REGISTRY","MODULE","accessControl"]}
    }
```

```diff
    contract TiebreakerBuildersSubcommittee (eth:0x3D3ba54D54bbFF40F2Dfa2A8e27bD4dE3dab2951) [lido/TiebreakerSubCommittee] {
    +++ description: A tiebreaker subcommittee whose members reach quorum on a proposal before forwarding it to the top-level tiebreaker committee.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"vote to schedule a governance proposal or resume a sealable contract through the Dual Governance tiebreaker.","role":".getMembers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"vote to schedule a governance proposal or resume a sealable contract through the Dual Governance tiebreaker.","role":".getMembers"}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["TIEBREAKER_CORE_COMMITTEE"],"receivedPermissions":[{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"vote to schedule a governance proposal or resume a sealable contract through the Dual Governance tiebreaker.","role":".getMembers","via":[{"address":"eth:0x3D3ba54D54bbFF40F2Dfa2A8e27bD4dE3dab2951"}]}]}
    }
```

```diff
    contract Lido Dao Agent (eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c) [lido/LidoDaoAgent] {
    +++ description: The Lido DAO's Aragon execution and treasury agent. It can transfer assets, execute arbitrary calls or scripts, and validate signatures according to granular ACL permissions.
      unknownControl:
+        {"reasons":["no_upgrade_permission"],"unaccountedFields":["aragonPermissions","getEVMScriptRegistry","kernel"],"receivedPermissions":[{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"grant or revoke every ValidatorsExitBusOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x122CdeDD0da630B555050976052C262EA25f8335","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x147f8d3cf3004FAf9Bf94E88B54b6C06De507be9","description":"grant or revoke OracleReportSanityChecker roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"grant or revoke ConsolidationGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"grant or revoke every VaultHub role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0","description":"transfer ownership, configure guardians, quorum and pause parameters, and unpause staking-module deposits.","role":".getOwner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent execution permission.","role":".executePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent script-runner permission.","role":".scriptPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"grant or revoke TopUpGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"add, activate, deactivate, rename, and change reward addresses of node operators, update penalty settings, and manage signing keys.","role":".nodeOperatorManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the node-operator management permission.","role":".nodeOperatorPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the operator-limit permission.","role":".nodeOperatorLimitPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the signing-key permission.","role":".signingKeyPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the staking-router permission.","role":".stakingRouterPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","description":"grant or revoke LazyOracle roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x5FbE8cEf9CCc56ad245736D3C5bAf82ad54Ca789","description":"change the beacon implementation.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7","description":"change pause and heartbeat durations and assign, replace, or remove pausers for supported protocol contracts.","role":".ADMIN","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x78e36353FE904c3685585D9F3204D4aAcb3Ad506","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","description":"grant or revoke every AccountingOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x853cc0D5917f49B57B8e9F89e491F5E18919093A","description":"grant, revoke, parameterize, or transfer management of the executor-adder permission.","role":".executorAdderPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x853cc0D5917f49B57B8e9F89e491F5E18919093A","description":"grant, revoke, parameterize, or transfer management of the registry-manager permission.","role":".registryManagerPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"grant or revoke every WithdrawalQueue role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb","description":"create new Aragon app permissions and assign their initial grantee and manager.","role":".permissionCreators","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb","description":"grant, revoke, parameterize, or transfer management of the permission-creator permission.","role":".permissionCreatorManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"grant or revoke MetaRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"change the ETH deposit-reserve target retained in the stETH buffer.","role":".bufferReserveManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the buffer-reserve permission.","role":".bufferReservePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the staking-control permission.","role":".stakingControlPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the staking-pause permission.","role":".stakingPausePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the stETH pause permission.","role":".pausePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the stETH resume permission.","role":".resumePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the node-operator management permission.","role":".nodeOperatorPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the operator-limit permission.","role":".nodeOperatorLimitPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the staking-router permission.","role":".stakingRouterPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xb8FFC3Cd6e7Cf5a098A1c92F48009765B24088Dc","description":"grant, revoke, parameterize, or transfer management of the Aragon application-manager permission.","role":".appManagerPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xbe05d12Fd10919F1881125006523452F6aFF791b","description":"add or remove token-rate observers and transfer or renounce ownership.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xbf05A929c3D7885a6aeAd833a992dA6E5ac23b09","description":"grant or revoke OracleDaemonConfig roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","description":"grant or revoke OperatorGrid roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","description":"grant or revoke ConsolidationBus roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"grant or revoke Curated Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"change the maximum, replenishment rate, and frame duration of the triggerable-withdrawal limit.","role":".exitLimitManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"grant or revoke every TriggerableWithdrawalsGateway role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"grant or revoke Burner roles and enable migration of excess stETH.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"grant or revoke PredepositGuarantee roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xF95f069F9AD107938F6ba802a3da87892298610E","description":"appoint or dismiss the relay-list manager, transfer ownership, and recover ERC-20 tokens.","role":".get_owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"add staking modules, change their fees and status, set deposit and top-up limits, and configure router-wide module parameters.","role":".stakingModuleManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"grant or revoke StakingRouter roles and administer the router's privileged operations.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"interact","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x004aFb7DAA7dEA20EbAaB75c9F4892C879FaCCe0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x06cd61045f958A209a0f8D746e103eCc625f4193","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x122CdeDD0da630B555050976052C262EA25f8335","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x23ED611be0e1a820978875C0122F92260804cdDf","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","role":"unknown"},{"permission":"upgrade","from":"eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xa96021Eff64E8FE927424C77902c56C4F17d10A5","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xC1d0b3DE6792Bf6b4b37EccdcC24e45978Cfd2Eb","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]},{"permission":"upgrade","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"}]}],"canUpgrade":true}
    }
```

```diff
    contract StakingVault (eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4) [lido/StakingVault] {
    +++ description: An isolated staking position that holds ETH for validators with 0x02 withdrawal credentials. The owner controls funds and validator operations, the depositor performs Beacon Chain deposits, and the node operator can force validator exits. Vaults normally use a beacon implementation but can irreversibly pin their current implementation.
      unknownControl:
+        {"unaccountedFields":["DEPOSIT_CONTRACT"]}
    }
```

```diff
    contract TopUpGateway (eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374) [lido/TopUpGateway] {
    +++ description: Validates consensus-layer proofs and submits EIP-7251 validator top-ups for staking modules. It limits top-up batch size, proof age, and call frequency.
      unknownControl:
+        {"unaccountedFields":["BEACON_ROOTS","accessControl"]}
    }
```

```diff
    contract FeeOracle (eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB) [lido/FeeOracle] {
    +++ description: Receives committee-consensus reports containing a staking module's reward-distribution Merkle root and forwards them to FeeDistributor and ValidatorStrikes.
      unknownControl:
+        {"unaccountedFields":["FEE_DISTRIBUTOR","STRIKES","accessControl","getConsensusContract"]}
    }
```

```diff
    contract Accounting (eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da) [lido/Accounting] {
    +++ description: Manages node-operator bonds for a permissionless staking module. It accepts ETH, stETH and wstETH bonds, applies bond curves, locks or penalizes bond, and lets eligible node-operator addresses claim rewards after the module's fee distribution.
      unknownControl:
+        {"unaccountedFields":["BURNER","FEE_DISTRIBUTOR","LIDO","LIDO_LOCATOR","MODULE","WITHDRAWAL_QUEUE","WSTETH","accessControl"]}
    }
```

```diff
    contract ParametersRegistry (eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7) [lido/ParametersRegistry] {
    +++ description: Stores configurable Community Staking Module parameters, including bond curves, operator rewards, penalties, key limits, queue policy, performance thresholds, and validator-exit rules.
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    contract NodeOperatorsRegistry (eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5) [lido/NodeOperatorsRegistry] {
    +++ description: Legacy permissioned staking module for curated node operators. It stores validator keys, receives deposits from the StakingRouter, tracks exited and stuck validators, and distributes module rewards.
      unknownControl:
+        {"reasons":["no_upgrade_permission"],"unaccountedFields":["aragonPermissions","getEVMScriptRegistry","getLocator","kernel"],"receivedPermissions":[{"permission":"upgrade","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","role":"unknown"}],"canUpgrade":true}
    }
```

```diff
    contract LazyOracle (eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c) [lido/LazyOracle] {
    +++ description: Verifies cryptographic oracle reports for individual stVaults and forwards accepted total-value, fee, and liability updates to VaultHub. Reports outside configured rate, reward, or quarantine bounds are rejected or quarantined.
      unknownControl:
+        {"unaccountedFields":["LIDO_LOCATOR"]}
    }
```

```diff
    contract CircuitBreaker (eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7) [lido/CircuitBreaker] {
    +++ description: Emergency pause coordinator. The admin assigns one heartbeat-gated pauser to each registered protocol contract; a live pauser can trigger one time-bounded pause before its assignment is consumed.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"pause validator-exit report processing for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"pause fee report submission for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"pause validator consolidation requests for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"pause VaultHub operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"pause validator ejection requests.","role":".pausers"},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"pause validator top-ups for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"pause fee report submission for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"pause validator ejection requests.","role":".pausers"},{"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"pause processing of validator proofs.","role":".pausers"},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"pause new withdrawal requests for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"pause processing of validator proofs.","role":".pausers"},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"pause fee report submission for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"pause onboarding and curve claims through this gate.","role":".pausers"},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"pause onboarding and curve claims through this gate.","role":".pausers"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"pause triggerable withdrawals for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"pause validator ejection requests.","role":".pausers"},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"pause predeposit proving and validator-deposit operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"pause processing of validator proofs.","role":".pausers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"pause validator-exit report processing for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"pause fee report submission for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"pause validator consolidation requests for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"pause VaultHub operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"pause validator ejection requests.","role":".pausers"},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"pause validator top-ups for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"pause fee report submission for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"pause validator ejection requests.","role":".pausers"},{"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"pause processing of validator proofs.","role":".pausers"},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"pause new withdrawal requests for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"pause processing of validator proofs.","role":".pausers"},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"pause fee report submission for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"pause onboarding and curve claims through this gate.","role":".pausers"},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"pause onboarding and curve claims through this gate.","role":".pausers"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"pause triggerable withdrawals for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"pause validator ejection requests.","role":".pausers"},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"pause predeposit proving and validator-deposit operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"pause processing of validator proofs.","role":".pausers"}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["$pausersByPausable","getPausables"],"receivedPermissions":[{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"pause validator-exit report processing for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"pause validator consolidation requests for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"pause VaultHub operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"pause validator top-ups for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"pause new withdrawal requests for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"pause onboarding and curve claims through this gate.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"pause onboarding and curve claims through this gate.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"pause triggerable withdrawals for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"pause predeposit proving and validator-deposit operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7"}]}]}
    }
```

```diff
    contract CuratedGate (eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","META_REGISTRY","MODULE","accessControl"]}
    }
```

```diff
    contract Ejector (eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5) [lido/Ejector] {
    +++ description: Submits triggerable full-withdrawal requests for validators. Node operators may voluntarily eject their own validators, while ValidatorStrikes can eject validators for poor performance.
      unknownControl:
+        {"unaccountedFields":["MODULE","accessControl","triggerableWithdrawalsGateway"]}
    }
```

```diff
    contract StakingVault (eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428) [lido/StakingVault] {
    +++ description: An isolated staking position that holds ETH for validators with 0x02 withdrawal credentials. The owner controls funds and validator operations, the depositor performs Beacon Chain deposits, and the node operator can force validator exits. Vaults normally use a beacon implementation but can irreversibly pin their current implementation.
      unknownControl:
+        {"unaccountedFields":["DEPOSIT_CONTRACT"]}
    }
```

```diff
    contract Community Staking Module Verifier (eth:0x69b4C32a43565e768794D41b4A265F86dE61b861) [lido/CSVerifier] {
    +++ description: Permissionless beacon-state proof verifier for a Community Staking Module. Valid proofs report validator balances, withdrawals and slashing to the connected module.
      unknownControl:
+        {"unaccountedFields":["BEACON_ROOTS","MODULE","WITHDRAWAL_ADDRESS","accessControl"]}
    }
```

```diff
    contract CuratedGate (eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","META_REGISTRY","MODULE","accessControl"]}
    }
```

```diff
    contract PermissionlessGate (eth:0x78e36353FE904c3685585D9F3204D4aAcb3Ad506) [lido/PermissionlessGate] {
    +++ description: Permissionless Community Staking Module onboarding contract. Any address can create a node operator using its fixed bond curve by depositing ETH, stETH or wstETH.
      unknownControl:
+        {"unaccountedFields":["MODULE","accessControl"]}
    }
```

```diff
    contract ResealManager (eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24) [lido/ResealManager] {
    +++ description: Adapter that lets the governance configured in the EmergencyProtectedTimelock indefinitely extend an existing pause or resume a supported sealable contract.
      unknownControl:
+        {"unaccountedFields":["EMERGENCY_PROTECTED_TIMELOCK"]}
    }
```

```diff
    contract CSModule (eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B) [lido/CSModule] {
    +++ description: Lido's permissionless Community Staking Module. It manages node operators and validator keys, accepts router deposits and top-ups, processes validator exits, and applies bond-backed penalties.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","EXIT_PENALTIES","FEE_DISTRIBUTOR","LIDO_LOCATOR","PARAMETERS_REGISTRY","STETH","accessControl"]}
    }
```

```diff
    contract AccountingOracle (eth:0x852deD011285fe67063a08005c71a85690503Cee) [lido/AccountingOracle] {
    +++ description: Receives committee-consensus reports of Lido's Beacon Chain balances, validator state, withdrawals, and staking-module accounting data, then drives the stETH accounting rebase and related protocol updates.
      unknownControl:
+        {"unaccountedFields":["LOCATOR","getConsensusContract"]}
    }
```

```diff
    contract CuratedGate (eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","META_REGISTRY","MODULE","accessControl"]}
    }
```

```diff
    contract WithdrawalQueueERC721 (eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1) [lido/WithdrawalQueueERC721] {
    +++ description: Queues stETH and wstETH withdrawal requests as transferable NFTs. Oracle reports can enter bunker mode and finalize batches by supplying ETH and a maximum share rate, after which NFT owners claim ETH.
      unknownControl:
+        {"unaccountedFields":["STETH","WSTETH","accessControl"]}
    }
```

```diff
    contract ValidatorStrikes (eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65) [lido/ValidatorStrikes] {
    +++ description: Stores the oracle-provided Merkle root of validator performance strikes. Proven strike data can cause a poor-performing validator to be ejected and penalized.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","EXIT_PENALTIES","MODULE","PARAMETERS_REGISTRY","ejector"]}
    }
```

```diff
    contract CuratedGate (eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","META_REGISTRY","MODULE","accessControl"]}
    }
```

```diff
    contract CuratedVerifier (eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033) [N/A] {
    +++ description: Permissionless beacon-state proof verifier for the Curated Staking Module. A valid proof that a non-slashed validator reached its withdrawable epoch reports it as withdrawn with its confirmed balance, without a withdrawal proof. It also reports validator balances and slashing.
      unknownControl:
+        {"unaccountedFields":["BEACON_ROOTS","MODULE","WITHDRAWAL_ADDRESS","accessControl"]}
    }
```

```diff
    contract FeeOracle (eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5) [lido/FeeOracle] {
    +++ description: Receives committee-consensus reports containing a staking module's reward-distribution Merkle root and forwards them to FeeDistributor and ValidatorStrikes.
      unknownControl:
+        {"unaccountedFields":["FEE_DISTRIBUTOR","STRIKES","accessControl","getConsensusContract"]}
    }
```

```diff
    contract Lido DAO ACL (eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb) [lido/ACL] {
    +++ description: The shared Aragon ACL that stores Lido DAO permission grants, optional permission parameters, and the manager allowed to grant or revoke each app role.
      unknownControl:
+        {"reasons":["no_upgrade_permission"],"unaccountedFields":["ANY_ENTITY","BURN_ENTITY","aragonPermissions","getEVMScriptRegistry","kernel"],"receivedPermissions":[{"permission":"upgrade","from":"eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb","role":"unknown"}],"canUpgrade":true}
    }
```

```diff
    contract ParametersRegistry (eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428) [lido/ParametersRegistry] {
    +++ description: Stores configurable Community Staking Module parameters, including bond curves, operator rewards, penalties, key limits, queue policy, performance thresholds, and validator-exit rules.
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    contract ConsolidationMigrator (eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7) [lido/ConsolidationMigrator] {
    +++ description: Coordinates the one-time migration of eligible Curated Module v1 validators into Curated Module v2 through the delayed ConsolidationBus pipeline.
      unknownControl:
+        {"reasons":["undiscovered"],"unaccountedFields":["accessControl","getConsolidationBus","getStakingRouter"],"receivedPermissions":[{"permission":"interact","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","description":"submit validator consolidations for the specifically allowed source and target operator pair.","role":".allowedPairs"}]}
    }
```

```diff
    contract VettedGate (eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8) [lido/VettedGate] {
    +++ description: Merkle-gated node-operator onboarding contract. Eligible addresses can create an operator using the configured bond curve, or an existing operator owner can consume a proof to claim that curve.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","MODULE","accessControl"]}
    }
```

```diff
    contract MetaRegistry (eth:0xA64b339eebD3dC3De848298B6a140955932901d8) [lido/MetaRegistry] {
    +++ description: Stores metadata that groups permissionless staking-module node operators, describes their operators, and assigns bond-curve weights.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","MODULE","STAKING_ROUTER","accessControl"]}
    }
```

```diff
    contract ExitPenalties (eth:0xa96021Eff64E8FE927424C77902c56C4F17d10A5) [lido/ExitPenalties] {
    +++ description: Records delayed-exit, triggerable-withdrawal, and poor-performance penalties for a permissionless staking module.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","PARAMETERS_REGISTRY"]}
    }
```

```diff
    contract ValidatorStrikes (eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f) [lido/ValidatorStrikes] {
    +++ description: Stores the oracle-provided Merkle root of validator performance strikes. Proven strike data can cause a poor-performing validator to be ejected and penalized.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","EXIT_PENALTIES","MODULE","PARAMETERS_REGISTRY","ejector"]}
    }
```

```diff
    contract Liquid staked Ether 2.0 Token (eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84) [lido/stETH] {
    +++ description: The rebasing stETH token and Lido protocol accounting entrypoint. It accepts stake, accounts for consensus- and execution-layer balances, mints and burns shares, and applies oracle reports. Version 3 adds external stake-backed shares and balance-based validator accounting.
      unknownControl:
+        {"reasons":["no_upgrade_permission"],"unaccountedFields":["aragonPermissions","getEIP712StETH","getEVMScriptRegistry","getLidoLocator","getTreasury","kernel"],"receivedPermissions":[{"permission":"interact","from":"eth:0x388C818CA8B9251b393131C08a736A67ccB19297","description":"withdraw accumulated ETH rewards into the stETH accounting buffer.","role":".LIDO","via":[{"address":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84"}]},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"finalize queued withdrawal requests using supplied ETH and a chosen maximum stETH share rate.","role":".finalizers","via":[{"address":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84"}]},{"permission":"interact","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","description":"withdraw accumulated consensus-layer withdrawals into the stETH accounting buffer.","role":".LIDO","via":[{"address":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84"}]},{"permission":"upgrade","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","role":"unknown"}],"canUpgrade":true}
    }
```

```diff
    contract NodeOperatorsRegistry (eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433) [lido/NodeOperatorsRegistry] {
    +++ description: Legacy permissioned staking module for curated node operators. It stores validator keys, receives deposits from the StakingRouter, tracks exited and stuck validators, and distributes module rewards.
      unknownControl:
+        {"reasons":["no_upgrade_permission","undiscovered"],"unaccountedFields":["aragonPermissions","getEVMScriptRegistry","getLocator","kernel"],"receivedPermissions":[{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"add or remove signing keys for node operators within the permission's parameter constraints.","role":".signingKeyManagers"},{"permission":"upgrade","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","role":"unknown"}],"canUpgrade":true}
    }
```

```diff
    contract VettedGate (eth:0xB314D4A76C457c93150d308787939063F4Cc67E0) [lido/VettedGate] {
    +++ description: Merkle-gated node-operator onboarding contract. Eligible addresses can create an operator using the configured bond curve, or an existing operator owner can consume a proof to claim that curve.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","MODULE","accessControl"]}
    }
```

```diff
    contract PermissionlessGate (eth:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8) [lido/PermissionlessGate] {
    +++ description: Permissionless Community Staking Module onboarding contract. Any address can create a node operator using its fixed bond curve by depositing ETH, stETH or wstETH.
      unknownControl:
+        {"unaccountedFields":["MODULE","accessControl"]}
    }
```

```diff
    contract Lido DAO Kernel (eth:0xb8FFC3Cd6e7Cf5a098A1c92F48009765B24088Dc) [lido/Kernel] {
    +++ description: The Lido DAO's Aragon Kernel. It registers DAO applications and their implementation bases and points them to the shared ACL.
      unknownControl:
+        {"reasons":["no_upgrade_permission"],"unaccountedFields":["acl","aragonPermissions"],"receivedPermissions":[{"permission":"upgrade","from":"eth:0xb8FFC3Cd6e7Cf5a098A1c92F48009765B24088Dc","role":"unknown"}],"canUpgrade":true}
    }
```

```diff
    contract WithdrawalVault (eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f) [lido/WithdrawalVault] {
    +++ description: Holds consensus-layer withdrawals and pays protocol predeploy fees. It lets stETH collect withdrawn ETH and lets the designated gateways submit EIP-7002 withdrawal and EIP-7251 consolidation requests.
      unknownControl:
+        {"unaccountedFields":["CONSOLIDATION_REQUEST","WITHDRAWAL_REQUEST"]}
    }
```

```diff
    contract Finance (eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86) [lido/Finance] {
    +++ description: Lido DAO's Aragon Finance application. ACL roles create and execute one-time or recurring treasury payments and change their budgets, recipients, amounts and accounting period.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"transfer ETH and ERC-20 tokens held by the Agent.","role":".assetTransferers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"transfer ETH and ERC-20 tokens held by the Agent.","role":".assetTransferers"}]
      unknownControl:
+        {"reasons":["no_upgrade_permission","unmodelled"],"unaccountedFields":["aragonPermissions","getEVMScriptRegistry","kernel","vault"],"receivedPermissions":[{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"transfer ETH and ERC-20 tokens held by the Agent.","role":".assetTransferers","via":[{"address":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86"}]},{"permission":"upgrade","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","role":"unknown"}],"canUpgrade":true}
    }
```

```diff
    contract ValidatorExitDelayVerifier (eth:0xbDb567672c867DB533119C2dcD4FB9d8b44EC82f) [lido/ValidatorExitDelayVerifier] {
    +++ description: Permissionless EIP-4788 proof verifier that detects validators which remained active after a ValidatorExitBus exit request and reports their exit delay to the StakingRouter.
      unknownControl:
+        {"unaccountedFields":["BEACON_ROOTS","LOCATOR"]}
    }
```

```diff
    contract TiebreakerEthereumEcosystemSubcommittee (eth:0xBF048f2111497B6Df5E062811f5fC422804D4baE) [lido/TiebreakerSubCommittee] {
    +++ description: A tiebreaker subcommittee whose members reach quorum on a proposal before forwarding it to the top-level tiebreaker committee.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"vote to schedule a governance proposal or resume a sealable contract through the Dual Governance tiebreaker.","role":".getMembers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"vote to schedule a governance proposal or resume a sealable contract through the Dual Governance tiebreaker.","role":".getMembers"}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["TIEBREAKER_CORE_COMMITTEE"],"receivedPermissions":[{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"vote to schedule a governance proposal or resume a sealable contract through the Dual Governance tiebreaker.","role":".getMembers","via":[{"address":"eth:0xBF048f2111497B6Df5E062811f5fC422804D4baE"}]}]}
    }
```

```diff
    contract LidoLocator (eth:0xC1d0b3DE6792Bf6b4b37EccdcC24e45978Cfd2Eb) [lido/LidoLocator] {
    +++ description: Canonical registry of the active Lido core, oracle, staking, withdrawal, top-up, consolidation, and StakingVault subsystem contract addresses.
      unknownControl:
+        {"unaccountedFields":["accounting","accountingOracle","burner","consolidationGateway","coreComponents","depositSecurityModule","elRewardsVault","lazyOracle","lido","operatorGrid","oracleDaemonConfig","oracleReportComponents","oracleReportSanityChecker","postTokenRebaseReceiver","predepositGuarantee","stakingRouter","topUpGateway","triggerableWithdrawalsGateway","validatorExitDelayVerifier","validatorsExitBusOracle","vaultFactory","vaultHub","withdrawalQueue","withdrawalVault","wstETH"]}
    }
```

```diff
    contract DualGovernance (eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E) [lido/DualGovernance] {
    +++ description: Lido Dual Governance state machine. Registered proposers submit calls through an associated executor, while stETH, wstETH and unstETH holders can lock assets in an escrow to delay or stop governance execution and enter Rage Quit.
      unknownControl:
+        {"unaccountedFields":["TIMELOCK","getConfigProvider","getProposers","getResealManager","getTiebreakerDetails","getVetoSignallingEscrow"]}
    }
```

```diff
    contract OperatorGrid (eth:0xC69685E89Cefc327b43B7234AC646451B27c544d) [lido/OperatorGrid] {
    +++ description: Registry of stVault node-operator groups and risk tiers. It defines per-tier share limits, reserve ratios, forced-rebalance thresholds and fees, coordinates two-party tier changes, and can jail vaults.
      unknownControl:
+        {"unaccountedFields":["DEFAULT_TIER_OPERATOR","LIDO_LOCATOR","accessControl"]}
    }
```

```diff
    contract ConsolidationMigrator (eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7) [lido/ConsolidationMigrator] {
    +++ description: Coordinates validator consolidations between node operators inside Curated Module v2 through the delayed ConsolidationBus pipeline.
      unknownControl:
+        {"unaccountedFields":["accessControl","getConsolidationBus","getStakingRouter"]}
    }
```

```diff
    contract EmergencyProtectedTimelock (eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316) [lido/EmergencyProtectedTimelock] {
    +++ description: Timelock used by Dual Governance. Governance submits and schedules batches, anyone may execute a ready batch, and time-bounded emergency committees can activate emergency mode and execute already submitted proposals without the ordinary schedule delay.
      unknownControl:
+        {"unaccountedFields":["getEmergencyGovernance"]}
    }
```

```diff
    contract StakingVault (eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711) [lido/StakingVault] {
    +++ description: An isolated staking position that holds ETH for validators with 0x02 withdrawal credentials. The owner controls funds and validator operations, the depositor performs Beacon Chain deposits, and the node operator can force validator exits. Vaults normally use a beacon implementation but can irreversibly pin their current implementation.
      unknownControl:
+        {"unaccountedFields":["DEPOSIT_CONTRACT"]}
    }
```

```diff
    contract ConsolidationBus (eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8) [lido/ConsolidationBus] {
    +++ description: Queues validator consolidation batches and, after an execution delay, forwards proven EIP-7251 requests to ConsolidationGateway.
      unknownControl:
+        {"unaccountedFields":["accessControl","getConsolidationGateway"]}
    }
```

```diff
    contract FeeDistributor (eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0) [lido/FeeDistributor] {
    +++ description: Receives a staking module's stETH fee shares and distributes them to node operators according to a Merkle tree submitted by its FeeOracle. Claims are accounted in stETH shares.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","ORACLE","STETH"]}
    }
```

```diff
    contract CuratedModule (eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1) [lido/CuratedModule] {
    +++ description: The permissioned Curated Staking Module. It manages approved node operators and validator keys, accepts deposits and top-ups from the StakingRouter, and processes validator lifecycle reports and penalties.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","EXIT_PENALTIES","FEE_DISTRIBUTOR","LIDO_LOCATOR","META_REGISTRY","PARAMETERS_REGISTRY","STETH","accessControl"]}
    }
```

```diff
    contract CSModule (eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F) [lido/CSModule] {
    +++ description: Lido's permissionless Community Staking Module. It manages node operators and validator keys, accepts router deposits and top-ups, processes validator exits, and applies bond-backed penalties.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","EXIT_PENALTIES","FEE_DISTRIBUTOR","LIDO_LOCATOR","PARAMETERS_REGISTRY","STETH","accessControl"]}
    }
```

```diff
    contract TiebreakerNodeOperatorsSubcommittee (eth:0xDBfa0B8A15a503f25224fcA5F84a3853230A715C) [lido/TiebreakerSubCommittee] {
    +++ description: A tiebreaker subcommittee whose members reach quorum on a proposal before forwarding it to the top-level tiebreaker committee.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"vote to schedule a governance proposal or resume a sealable contract through the Dual Governance tiebreaker.","role":".getMembers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"vote to schedule a governance proposal or resume a sealable contract through the Dual Governance tiebreaker.","role":".getMembers"}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["TIEBREAKER_CORE_COMMITTEE"],"receivedPermissions":[{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"vote to schedule a governance proposal or resume a sealable contract through the Dual Governance tiebreaker.","role":".getMembers","via":[{"address":"eth:0xDBfa0B8A15a503f25224fcA5F84a3853230A715C"}]}]}
    }
```

```diff
    contract TriggerableWithdrawalsGateway (eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B) [lido/TriggerableWithdrawalsGateway] {
    +++ description: The permissioned entrypoint for full EIP-7002 validator withdrawals. It charges the current request fee, applies a replenishing global exit limit, forwards requests to WithdrawalVault, and notifies StakingRouter.
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    contract Ejector (eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E) [lido/Ejector] {
    +++ description: Submits triggerable full-withdrawal requests for validators. Node operators may voluntarily eject their own validators, while ValidatorStrikes can eject validators for poor performance.
      unknownControl:
+        {"unaccountedFields":["MODULE","accessControl","triggerableWithdrawalsGateway"]}
    }
```

```diff
    contract StakingVault (eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37) [lido/StakingVault] {
    +++ description: An isolated staking position that holds ETH for validators with 0x02 withdrawal credentials. The owner controls funds and validator operations, the depositor performs Beacon Chain deposits, and the node operator can force validator exits. Vaults normally use a beacon implementation but can irreversibly pin their current implementation.
      unknownControl:
+        {"unaccountedFields":["DEPOSIT_CONTRACT"]}
    }
```

```diff
    contract Burner (eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a) [lido/Burner] {
    +++ description: Escrows stETH shares requested for cover or non-cover burning and burns them during an oracle report. Excess stETH can be recovered into the Lido protocol during migration.
      unknownControl:
+        {"unaccountedFields":["LIDO","LOCATOR","accessControl"]}
    }
```

```diff
    contract CuratedGate (eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","META_REGISTRY","MODULE","accessControl"]}
    }
```

```diff
    contract EasyTrack (eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea) [lido/EasyTrack] {
    +++ description: Optimistic Lido DAO motion system. Approved factories restrict the target and selector of each motion; LDO holders can object, and an unobstructed motion is executed through the EVMScriptExecutor after its delay.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"submit a validator-exit report hash without going through HashConsensus.","role":".reportHashSubmitters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0x28F9Ac198C4E0FA6A9Ad2c2f97CB38F1A3120f27","description":"change stVault fees and jail status, set liability targets, socialize bad debt between connected vaults, and force validator exits of vaults with an obligations shortfall, through this adapter's fixed function surface.","role":".evmScriptExecutor","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"set a node operator's vetted signing-key limit.","role":".nodeOperatorLimitSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"report slashed withdrawn validators for node operators.","role":".slashedWithdrawalReporters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"settle a previously reported general delayed penalty.","role":".delayedPenaltySettlers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","description":"allow a source and target operator pair and select the address allowed to submit its consolidation.","role":".pairAllowers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"replace the Merkle root and content identifier that determine eligibility.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"create, update, and remove node-operator groups.","role":".operatorGroupManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"change the ETH deposit-reserve target retained in the stETH buffer.","role":".bufferReserveManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"add or remove signing keys for node operators within the permission's parameter constraints.","role":".signingKeyManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"add, activate, deactivate, rename, and change reward addresses of node operators, update penalty settings, and manage signing keys.","role":".nodeOperatorManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the signing-key permission.","role":".signingKeyPermissionManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"obtain deposit data, update validator and target limits, report exited validators, and finalize rewards.","role":".stakingRouters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"set a node operator's vetted signing-key limit.","role":".nodeOperatorLimitSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"replace the Merkle root and content identifier that determine eligibility.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"create one-time or recurring DAO payments out of the Agent's assets, within the limits set on the role's ACL parameters.","role":".paymentCreators","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","description":"register node-operator groups, set their aggregate share limits, create or alter vault risk and fee tiers, change confirmation timing, and jail or unjail vaults.","role":".registryManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"report slashed withdrawn validators for node operators.","role":".slashedWithdrawalReporters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"settle a previously reported general delayed penalty.","role":".delayedPenaltySettlers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"report slashed withdrawn validators for node operators.","role":".slashedWithdrawalReporters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"settle a previously reported general delayed penalty.","role":".delayedPenaltySettlers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xF95f069F9AD107938F6ba802a3da87892298610E","description":"add or remove supported MEV-Boost relay endpoints.","role":".get_manager","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"change a staking module's target share and priority-exit share.","role":".stakingModuleShareManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]},{"permission":"interact","from":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977","description":"execute an approved EasyTrack script through this adapter.","role":".easyTrack"}]
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977","description":"execute an approved EasyTrack script through this adapter.","role":".easyTrack"}
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["accessControl","evmScriptExecutor","getEVMScriptFactories","governanceToken"],"receivedPermissions":[{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"submit a validator-exit report hash without going through HashConsensus.","role":".reportHashSubmitters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0x28F9Ac198C4E0FA6A9Ad2c2f97CB38F1A3120f27","description":"change stVault fees and jail status, set liability targets, socialize bad debt between connected vaults, and force validator exits of vaults with an obligations shortfall, through this adapter's fixed function surface.","role":".evmScriptExecutor","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"set a node operator's vetted signing-key limit.","role":".nodeOperatorLimitSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"report slashed withdrawn validators for node operators.","role":".slashedWithdrawalReporters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"settle a previously reported general delayed penalty.","role":".delayedPenaltySettlers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","description":"allow a source and target operator pair and select the address allowed to submit its consolidation.","role":".pairAllowers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"replace the Merkle root and content identifier that determine eligibility.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"create, update, and remove node-operator groups.","role":".operatorGroupManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"change the ETH deposit-reserve target retained in the stETH buffer.","role":".bufferReserveManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"add or remove signing keys for node operators within the permission's parameter constraints.","role":".signingKeyManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"add, activate, deactivate, rename, and change reward addresses of node operators, update penalty settings, and manage signing keys.","role":".nodeOperatorManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the signing-key permission.","role":".signingKeyPermissionManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"obtain deposit data, update validator and target limits, report exited validators, and finalize rewards.","role":".stakingRouters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"set a node operator's vetted signing-key limit.","role":".nodeOperatorLimitSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"replace the Merkle root and content identifier that determine eligibility.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86","description":"create one-time or recurring DAO payments out of the Agent's assets, within the limits set on the role's ACL parameters.","role":".paymentCreators","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","description":"register node-operator groups, set their aggregate share limits, create or alter vault risk and fee tiers, change confirmation timing, and jail or unjail vaults.","role":".registryManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"report slashed withdrawn validators for node operators.","role":".slashedWithdrawalReporters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"settle a previously reported general delayed penalty.","role":".delayedPenaltySettlers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"report slashed withdrawn validators for node operators.","role":".slashedWithdrawalReporters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"settle a previously reported general delayed penalty.","role":".delayedPenaltySettlers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","description":"replace the Merkle root and content identifier that determine eligible node operators.","role":".treeSetters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xF95f069F9AD107938F6ba802a3da87892298610E","description":"add or remove supported MEV-Boost relay endpoints.","role":".get_manager","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"change a staking module's target share and priority-exit share.","role":".stakingModuleShareManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"},{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]},{"permission":"interact","from":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977","description":"execute an approved EasyTrack script through this adapter.","role":".easyTrack","via":[{"address":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea"}]}]}
    }
```

```diff
    contract ValidatorStrikes (eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db) [lido/ValidatorStrikes] {
    +++ description: Stores the oracle-provided Merkle root of validator performance strikes. Proven strike data can cause a poor-performing validator to be ejected and penalized.
      unknownControl:
+        {"unaccountedFields":["ACCOUNTING","EXIT_PENALTIES","MODULE","PARAMETERS_REGISTRY","ejector"]}
    }
```

```diff
    contract PredepositGuarantee (eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3) [lido/PredepositGuarantee] {
    +++ description: Protects StakingVault deposits by proving validator withdrawal credentials and requiring an initial predeposit before the remaining validator deposit is sent.
      unknownControl:
+        {"unaccountedFields":["BEACON_ROOTS","accessControl"]}
    }
```

```diff
    contract TiebreakerCoreCommittee (eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5) [lido/TiebreakerCoreCommittee] {
    +++ description: Top-level Dual Governance tiebreaker committee. Its members reach quorum to schedule a delayed governance proposal or resume a paused sealable contract when Dual Governance is tied.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"schedule a proposal or resume a sealable contract when Dual Governance is in a tie state.","role":".tiebreakerCommittee"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"schedule a proposal or resume a sealable contract when Dual Governance is in a tie state.","role":".tiebreakerCommittee"}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["DUAL_GOVERNANCE"],"receivedPermissions":[{"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"schedule a proposal or resume a sealable contract when Dual Governance is in a tie state.","role":".tiebreakerCommittee","via":[{"address":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5"}]}]}
    }
```

```diff
    contract TokenManager (eth:0xf73a1260d222f447210581DDf212D915c09a3249) [lido/TokenManager] {
    +++ description: Aragon TokenManager for LDO. Its ACL roles can issue supply, mint or burn LDO, assign vested balances, and revoke vesting.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"create executable Lido DAO votes.","role":".voteCreators"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"create executable Lido DAO votes.","role":".voteCreators"}]
      unknownControl:
+        {"reasons":["no_upgrade_permission","unmodelled"],"unaccountedFields":["aragonPermissions","getEVMScriptRegistry","kernel","token"],"receivedPermissions":[{"permission":"interact","from":"eth:0x2e59A20f205bB85a89C53f1936454680651E618e","description":"create executable Lido DAO votes.","role":".voteCreators","via":[{"address":"eth:0xf73a1260d222f447210581DDf212D915c09a3249"}]},{"permission":"upgrade","from":"eth:0xf73a1260d222f447210581DDf212D915c09a3249","role":"unknown"}],"canUpgrade":true}
    }
```

```diff
    contract Community Staking Module Verifier (eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba) [lido/CSVerifier] {
    +++ description: Permissionless beacon-state proof verifier for a Community Staking Module. Valid proofs report validator balances, withdrawals and slashing to the connected module.
      unknownControl:
+        {"unaccountedFields":["BEACON_ROOTS","MODULE","WITHDRAWAL_ADDRESS","accessControl"]}
    }
```

```diff
    contract StakingRouter (eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999) [lido/StakingRouter] {
    +++ description: Coordinates Lido staking modules, allocates deposits and top-ups, tracks validator balances and exit states, and distributes staking rewards. Version 3 uses validator balances instead of validator counts and supports EIP-7251 compounding validators.
      unknownControl:
+        {"unaccountedFields":["DEPOSIT_CONTRACT","LIDO","LIDO_LOCATOR","accessControl","getAllStakingModuleDigests","getStakingModuleStateConfig","getStakingModules","getStakingRewardsDistribution"]}
    }
```

```diff
    contract EVMScriptExecutor (eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977) [lido/EVMScriptExecutor] {
    +++ description: EasyTrack execution adapter. It executes the Aragon CallsScript produced by an approved EasyTrack motion, making downstream calls from this contract's address.
      unknownControl:
+        {"unaccountedFields":["callsScript"]}
    }
```

```diff
    contract ParametersRegistry (eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C) [lido/ParametersRegistry] {
    +++ description: Stores configurable Community Staking Module parameters, including bond curves, operator rewards, penalties, key limits, queue policy, performance thresholds, and validator-exit rules.
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    external contract (eth:0x035AcCF7E230f32028a1134134A035dda567C86e) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749","delay":172800}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749","delay":172800}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749","delay":172800}]},{"permission":"interact","from":"eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749","delay":172800}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749","delay":172800}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x1E8518cd5835B6775F902e1451a3Dd7b02EB3e8A) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0","description":"attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module.","role":".getGuardians","via":[{"address":"eth:0xe387Ba1d5C9f6306eCe9ac949C7fB6233dD5411E","delay":172800}]},{"permission":"interact","from":"eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"},{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe","delay":172800}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe","delay":172800}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe","delay":172800}]},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe","delay":172800}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe","delay":172800}]},{"permission":"interact","from":"eth:0xe387Ba1d5C9f6306eCe9ac949C7fB6233dD5411E","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe","delay":172800,"role":".owner"},{"permission":"act","from":"eth:0xe387Ba1d5C9f6306eCe9ac949C7fB6233dD5411E","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x2E6e175F57D7a18b3CA5490844034600FC18EF83) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0","description":"attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module.","role":".getGuardians","via":[{"address":"eth:0x915F0Fa50E1af761B113b41c79ab33Bf4734C36E","delay":172800}]},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"submit validator top-ups backed by consensus-layer proofs.","role":".topUpSubmitters","via":[{"address":"eth:0x6Aa249bA53A3abcaC52F91146583B3eE2Ee4C7F5","delay":172800}]},{"permission":"interact","from":"eth:0x6Aa249bA53A3abcaC52F91146583B3eE2Ee4C7F5","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"},{"permission":"interact","from":"eth:0x915F0Fa50E1af761B113b41c79ab33Bf4734C36E","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x6Aa249bA53A3abcaC52F91146583B3eE2Ee4C7F5","delay":172800,"role":".owner"},{"permission":"act","from":"eth:0x915F0Fa50E1af761B113b41c79ab33Bf4734C36E","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x35921FB43cB92F5Bfef7cBA1e97Eb5A21Fc2d353) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428","description":"force full EIP-7002 withdrawals for validators assigned to this vault.","role":".nodeOperator"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x3F7c24Cc2C91E8BEb20498E61b51a696ffb2AbA5) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"},{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f","delay":172800}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f","delay":172800}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f","delay":172800}]},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f","delay":172800}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f","delay":172800}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x3d49967d09637B83E465Cc32b1C5d968e3d34eA8) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x35506190Ca6df385aA6Bc4a970646dd4f49426c1","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"},{"permission":"interact","from":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0","description":"attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module.","role":".getGuardians","via":[{"address":"eth:0x35506190Ca6df385aA6Bc4a970646dd4f49426c1","delay":172800}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x35506190Ca6df385aA6Bc4a970646dd4f49426c1","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x48D10eaec45e330003E62115e56d2A05F29eca70) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb","delay":172800}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb","delay":172800}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb","delay":172800}]},{"permission":"interact","from":"eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb","delay":172800}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb","delay":172800}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x6057526Da2Dc9Bd23a3C6F1b15C74De2D7593378) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"},{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC","delay":172800}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC","delay":172800}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC","delay":172800}]},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC","delay":172800}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC","delay":172800}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x60D78785B763374bd552F5cE270da77781C6066C) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891","delay":172800}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891","delay":172800}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891","delay":172800}]},{"permission":"interact","from":"eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891","delay":172800}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891","delay":172800}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x772E9D0387671Ce641f17FD1fCFB3a9cE8ED05fB) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3","delay":172800}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3","delay":172800}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3","delay":172800}]},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3","delay":172800}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3","delay":172800}]},{"permission":"interact","from":"eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x84225B558e224dc6C38f4eda1d3591fE6b5E34aa) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d","delay":172800}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d","delay":172800}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d","delay":172800}]},{"permission":"interact","from":"eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d","delay":172800}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d","delay":172800}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x9462A9FfF5646d0b6517D8eac49de49277e89dB9) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d","delay":172800}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d","delay":172800}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d","delay":172800}]},{"permission":"interact","from":"eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"},{"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d","delay":172800}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d","delay":172800}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0x9A0ca91b1B8ebA833B963aF568C25f711E40063b) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4","description":"force full EIP-7002 withdrawals for validators assigned to this vault.","role":".nodeOperator"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0xAE6A126cBb5128996433350E40dB62E68B9E58d6) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711","description":"force full EIP-7002 withdrawals for validators assigned to this vault.","role":".nodeOperator"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0xF45C77EadD434612fCD93db978B3E36B0D58eC99) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"add or remove signing keys for node operators within the permission's parameter constraints.","role":".signingKeyManagers"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0xFcBC1BB96b3F521fe7BFD1E2E309eC032F078fDE) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0","description":"attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module.","role":".getGuardians","via":[{"address":"eth:0xDc1579636686C082fc3b00B9EB25259A110D0C44","delay":172800}]},{"permission":"interact","from":"eth:0xDc1579636686C082fc3b00B9EB25259A110D0C44","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xDc1579636686C082fc3b00B9EB25259A110D0C44","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0xaB61339Cb8A5BBED2dEaC4D2c6E71B912919aBdB) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x031E597BcF680f1f2293b119b4b2B14096B15497","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"},{"permission":"interact","from":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0","description":"attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module.","role":".getGuardians","via":[{"address":"eth:0x031E597BcF680f1f2293b119b4b2B14096B15497","delay":172800}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x031E597BcF680f1f2293b119b4b2B14096B15497","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0xbc06976A1A1AAc67b85737eE927f3f693a6224B1) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37","description":"force full EIP-7002 withdrawals for validators assigned to this vault.","role":".nodeOperator"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (eth:0xce0F8F5019856D79840F9463b5D05c44c7d9B791) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0","description":"attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module.","role":".getGuardians","via":[{"address":"eth:0x6A22d74a816662078f2371A7138E7614874cd61d","delay":172800}]},{"permission":"interact","from":"eth:0x6A22d74a816662078f2371A7138E7614874cd61d","description":"revoke the current delegate immediately or permanently terminate this contract.","role":".owner"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x6A22d74a816662078f2371A7138E7614874cd61d","delay":172800,"role":".owner"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

Generated with discovered.json: 0x78e32679f69cfe52788e633fe88453bf5535a99f

# Diff at Tue, 01 Dec 2026 21:51:26 GMT:

- id: 988e8084
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6c708b9586d5375deff170e55b5f84951cadd4d block: 1795716090
- current timestamp: 1796160599

## Description

Dual Governance proposal 16 (submitted by Aragon vote 207, executed 2026-11-27) changed Curated Module v2 (staking module 4, `curated-onchain-v2`):

- CuratedModule upgraded: top-ups now go only to operators with a flag switched on. It was switched on for all operators with active keys. The CuratedModuleCommittee can switch it on through the new `ENABLE_TOP_UP_ALLOCATION_ROLE`; only the operator can switch it off. Diff: https://disco.l2beat.com/diff/eth:0x959fC67FE53c8A6C7a1AEd73430Aa07a36eD9337/eth:0x02bEFd784c6C382a021774472563671Ae23980C0
- Verifier replaced by a new CuratedVerifier. The old one needed a proof of the withdrawal payout, which a consolidated validator never produces. The new one only proves that a non-slashed validator reached its withdrawable epoch, and reports the balance the module already has on record. The exit balance is no longer checked onchain: if a validator left with less, the CuratedModuleCommittee has to report the difference as a penalty. Admin, pausers and resumer are unchanged. Diff: https://disco.l2beat.com/diff/eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3/eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033
- Second ConsolidationMigrator added, for consolidations between operators inside module 4. It can publish to the ConsolidationBus (`PUBLISH_ROLE`). The CuratedModuleCommittee allows and removes operator pairs (`ALLOW_PAIR_ROLE`, `DISALLOW_PAIR_ROLE`).

## Watched changes

```diff
    contract CuratedModuleCommittee (eth:0x2570e0b22AD904501dfB0d49575991ACB801dD91) [GnosisSafe] {
    +++ description: None
      receivedPermissions.9:
+        {"permission":"interact","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","description":"allow a source and target operator pair and select the address allowed to submit its consolidation.","role":".pairAllowers"}
      receivedPermissions.10:
+        {"permission":"interact","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","description":"remove an allowed source and target operator pair.","role":".pairDisallowers"}
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"enable top-up allocation for a node operator. Only the operator itself can disable it.","role":".topUpAllocationEnablers"}
    }
```

```diff
    contract Voting (eth:0x2e59A20f205bB85a89C53f1936454680651E618e) [lido/Voting] {
    +++ description: Lido DAO's Aragon token voting application. LDO holders vote on executable DAO scripts, with configurable support, quorum, vote duration, and an objection phase.
      receivedPermissions.85:
+        {"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.86:
+        {"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.87:
+        {"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"resume processing of validator proofs.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.129:
-        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.130:
-        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.131:
-        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"resume processing of validator proofs.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.133:
+        {"permission":"interact","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.221:
+        {"permission":"upgrade","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
    }
```

```diff
    contract Lido Dao Agent (eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c) [lido/LidoDaoAgent] {
    +++ description: The Lido DAO's Aragon execution and treasury agent. It can transfer assets, execute arbitrary calls or scripts, and validate signatures according to granular ACL permissions.
      directlyReceivedPermissions.44:
+        {"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.68:
-        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.70:
+        {"permission":"interact","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.129:
+        {"permission":"upgrade","from":"eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7","role":"admin"}
    }
```

```diff
    contract CircuitBreaker (eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7) [lido/CircuitBreaker] {
    +++ description: Emergency pause coordinator. The admin assigns one heartbeat-gated pauser to each registered protocol contract; a live pauser can trigger one time-bounded pause before its assignment is consumed.
      values.$pausersByPausable.eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3:
-        "eth:0x2570e0b22AD904501dfB0d49575991ACB801dD91"
+        "eth:0x0000000000000000000000000000000000000000"
      values.$pausersByPausable.eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033:
+        "eth:0x2570e0b22AD904501dfB0d49575991ACB801dD91"
      values.activePausers.14:
-        "eth:0x2570e0b22AD904501dfB0d49575991ACB801dD91"
      values.activePausers.23:
+        "eth:0x2570e0b22AD904501dfB0d49575991ACB801dD91"
      values.getPausables.17:
-        "eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3"
+        "eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E"
      values.getPausables.23:
-        "eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E"
+        "eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033"
      receivedPermissions.14:
+        {"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"pause processing of validator proofs.","role":".pausers"}
      receivedPermissions.17:
-        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"pause processing of validator proofs.","role":".pausers"}
    }
```

```diff
    contract ResealManager (eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24) [lido/ResealManager] {
    +++ description: Adapter that lets the governance configured in the EmergencyProtectedTimelock indefinitely extend an existing pause or resume a supported sealable contract.
      directlyReceivedPermissions.28:
+        {"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"pause processing of validator proofs.","role":".pausers"}
      directlyReceivedPermissions.29:
+        {"permission":"interact","from":"eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033","description":"resume processing of validator proofs.","role":".resumers"}
      directlyReceivedPermissions.34:
-        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"pause processing of validator proofs.","role":".pausers"}
      directlyReceivedPermissions.35:
-        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"resume processing of validator proofs.","role":".resumers"}
    }
```

```diff
-   Status: DELETED
    contract Community Staking Module Verifier (eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3) [lido/CSVerifier]
    +++ description: Permissionless beacon-state proof verifier for a Community Staking Module. Valid proofs report validator balances, withdrawals and slashing to the connected module.
```

```diff
    contract ConsolidationBus (eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8) [lido/ConsolidationBus] {
    +++ description: Queues validator consolidation batches and, after an execution delay, forwards proven EIP-7251 requests to ConsolidationGateway.
      values.accessControl.PUBLISH_ROLE.members.1:
+        "eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7"
      values.publishers.1:
+        "eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7"
    }
```

```diff
    contract CuratedModule (eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1) [lido/CuratedModule] {
    +++ description: The permissioned Curated Staking Module. It manages approved node operators and validator keys, accepts deposits and top-ups from the StakingRouter, and processes validator lifecycle reports and penalties.
      sourceHashes.1:
-        "0x0ceb6b13fce2d21622791203fc60e34a4b7c935d47af0d436c7dc2b3134302e6"
+        "0x4dffa05ad66e23be075fbaa989c7dfdd5008f5a99a6dc466246bf0bc76649fe9"
      values.$implementation:
-        "eth:0x959fC67FE53c8A6C7a1AEd73430Aa07a36eD9337"
+        "eth:0x02bEFd784c6C382a021774472563671Ae23980C0"
      values.$pastUpgrades.2:
+        ["2026-11-27T13:49:23.000Z","0x7dc0be52b99a08b164af88e01dba740f79114ee29fc6c04ea5f03a11b17ff261",["eth:0x02bEFd784c6C382a021774472563671Ae23980C0"]]
      values.$upgradeCount:
-        2
+        3
      values.accessControl.VERIFIER_ROLE.members.0:
-        "eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3"
+        "eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033"
      values.accessControl.REPORT_REGULAR_WITHDRAWN_VALIDATORS_ROLE.members.0:
-        "eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3"
+        "eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033"
      values.accessControl.ENABLE_TOP_UP_ALLOCATION_ROLE:
+        {"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x2570e0b22AD904501dfB0d49575991ACB801dD91"]}
      values.getInitializedVersion:
-        1
+        2
      values.proxy__getImplementation:
-        "eth:0x959fC67FE53c8A6C7a1AEd73430Aa07a36eD9337"
+        "eth:0x02bEFd784c6C382a021774472563671Ae23980C0"
      values.regularWithdrawalReporters.0:
-        "eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3"
+        "eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033"
      values.topUpAllocationEnablers.0:
+        "eth:0x2570e0b22AD904501dfB0d49575991ACB801dD91"
      values.verifiers.0:
-        "eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3"
+        "eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033"
      values.ENABLE_TOP_UP_ALLOCATION_ROLE:
+        "0xf541c17eb0542b50d1f6df03622f7d9ab80d01dffb50bbd033a4dd4c57f09889"
      implementationNames.eth:0x959fC67FE53c8A6C7a1AEd73430Aa07a36eD9337:
-        "CuratedModule"
      implementationNames.eth:0x02bEFd784c6C382a021774472563671Ae23980C0:
+        "CuratedModule"
    }
```

```diff
+   Status: CREATED
    contract CuratedVerifier (eth:0x8c9C8c8C91D6de09D256264B33E7C54794feb033) [N/A]
    +++ description: Permissionless beacon-state proof verifier for the Curated Staking Module. A valid proof that a non-slashed validator reached its withdrawable epoch reports it as withdrawn with its confirmed balance, without a withdrawal proof. It also reports validator balances and slashing.
```

```diff
+   Status: CREATED
    contract ConsolidationMigrator (eth:0xc8a7F4917cA03FDCD24a5E11A48Ab448318976e7) [lido/ConsolidationMigrator]
    +++ description: Coordinates validator consolidations between node operators inside Curated Module v2 through the delayed ConsolidationBus pipeline.
```

## Source code changes

```diff
.../ConsolidationMigrator.sol                      |    0
 .../OssifiableProxy.p.sol                          |    0
 .../ConsolidationMigrator.sol                      | 1545 ++++++++++++++++++++
 .../OssifiableProxy.p.sol                          |  686 +++++++++
 .../CuratedModule/CuratedModule.sol                |  117 +-
 .../CuratedVerifier.sol}                           |  248 +---
 6 files changed, 2395 insertions(+), 201 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795716090 (main branch discovery), not current.

```diff
    contract CuratedModule (eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1) [lido/CuratedModule] {
    +++ description: The permissioned Curated Staking Module. It manages approved node operators and validator keys, accepts deposits and top-ups from the StakingRouter, and processes validator lifecycle reports and penalties.
      values.topUpAllocationEnablers:
+        []
    }
```

Generated with discovered.json: 0x3f67ab9a2f30e60316d89722070e2998b553eeb0

# Diff at Thu, 26 Nov 2026 18:15:04 GMT:

- id: e1e4d842
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@19a3e421c28364d0b3fbae939e5b34aa5bea4896 block: 1795457619
- current timestamp: 1795716090

## Description

DelegationContract: an oracle committee seat changed delegate, effective after the 2-day cooldown.

## Watched changes

```diff
    contract DelegationContract (eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      values.getDelegate:
-        "eth:0x82A821E8a2585D1AC8f346BE7Da6995490d21Ca6"
+        "eth:0x2d79aBE30287636408dD14B2a3175D37FA4cC9FE"
    }
```

Generated with discovered.json: 0xf53d2a771b573ebf8eded2e316f40724e1e31aa5

# Diff at Mon, 23 Nov 2026 18:15:01 GMT:

- id: cfb0957d
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@61d019c4faea98684600f451671e92cf57c548a9 block: 1794868354
- current timestamp: 1795457619

## Description

StakingRouter: `stakeShareLimit` of module 5 (Community Staking 0x02) raised from 1 to 50 basis points (0.01% → 0.5%) by an Easy Track motion of the CommunityStakingModuleCommittee.

## Watched changes

```diff
    contract StakingRouter (eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999) [lido/StakingRouter] {
    +++ description: Coordinates Lido staking modules, allocates deposits and top-ups, tracks validator balances and exit states, and distributes staking rewards. Version 3 uses validator balances instead of validator counts and supports EIP-7251 compounding validators.
      values.getStakingModuleStateConfig.4.stakeShareLimit:
-        1
+        50
    }
```

Generated with discovered.json: 0x14b0aa8c3ba75910bdced9926cb04bbc8768ef71

# Diff at Mon, 16 Nov 2026 22:34:01 GMT:

- id: a1c44618
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@33953ebfd29755f915c8500adce5cced0fbc9449 block: 1793982907
- current timestamp: 1794868354

## Description

- EmergencyBrakesEthereum: member rotated.
- CircuitBreakerCommittee: member rotated.
- DualGovernanceEmergencyActivationCommittee: member rotated.
- DualGovernanceEmergencyExecutionCommittee: member rotated (the same swap as the activation committee).

## Watched changes

```diff
    contract EmergencyBrakesEthereum (eth:0x73b047fe6337183A454c5217241D780a932777bD) [GnosisSafe] {
    +++ description: None
      values.$members.1:
-        "eth:0xdd19274b614b5ecAcf493Bc43C380ef6B8dfB56c"
+        "eth:0xcfc7834eb929e7E621F0Ba71d421A27Eddf6DDA1"
    }
```

```diff
    contract CircuitBreakerCommittee (eth:0x8772E3a2D86B9347A2688f9bc1808A6d8917760C) [GnosisSafe] {
    +++ description: None
      values.$members.5:
-        "eth:0xA4cddAB88F16eA33dA1b0851ee2Beb6d2f5C91e4"
+        "eth:0x2FDE5A00c293102Bb4d0C95744f8fA956f418ac3"
    }
```

```diff
    contract DualGovernanceEmergencyActivationCommittee (eth:0x8B7854488Fde088d686Ea672B6ba1A5242515f45) [GnosisSafe] {
    +++ description: None
      values.$members.3:
-        "eth:0x237Cddf3aA765260cf6b60E064065Da7c3Aa1559"
+        "eth:0x3554630ec64e7756007dF4137abf7c5881C533D0"
    }
```

```diff
    contract DualGovernanceEmergencyExecutionCommittee (eth:0xC7792b3F2B399bB0EdF53fECDceCeB97FBEB18AF) [GnosisSafe] {
    +++ description: None
      values.$members.3:
-        "eth:0x237Cddf3aA765260cf6b60E064065Da7c3Aa1559"
+        "eth:0x3554630ec64e7756007dF4137abf7c5881C533D0"
    }
```

Generated with discovered.json: 0x254b185d8a50c2d0c4f98028cb717f29571a1121

# Diff at Fri, 06 Nov 2026 16:36:36 GMT:

- id: ea1313ed
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@42d599abc7be8cc38122c72abc4da1c1dda6fbeb block: 1793357595
- current timestamp: 1793982907

## Description

EmergencyBrakesEthereum: 2 members rotated. ResealCommittee: Member rotated. Three DelegationContracts changed delegate: two oracle committee seats and one Deposit Security Module guardian seat, each effective after the 2-day cooldown.

## Watched changes

```diff
    contract DelegationContract (eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      values.getDelegate:
-        "eth:0x565F04cB319EC2295E1fcbBbe5F708687FFcCE75"
+        "eth:0x3f0dAF0066533bE244dBeF17fDD21fb1F24F41e0"
    }
```

```diff
    contract EmergencyBrakesEthereum (eth:0x73b047fe6337183A454c5217241D780a932777bD) [GnosisSafe] {
    +++ description: None
      values.$members.3:
-        "eth:0x6f5c9B92DC47C89155930E708fBc305b55A5519A"
+        "eth:0x989514afbf073ab4759e920729d93D1e4306d923"
      values.$members.4:
-        "eth:0x2a61d3ba5030Ef471C74f612962c7367ECa3a62d"
+        "eth:0xeF83852FaBd22bda23857abF171e05Bae9463F95"
    }
```

```diff
    contract DelegationContract (eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      values.getDelegate:
-        "eth:0xC10258969442c7957351A0ddc8194D2685B2a2c2"
+        "eth:0x0194Ab59A22b6787ef7529954142B269824551d2"
    }
```

```diff
    contract DelegationContract (eth:0xe387Ba1d5C9f6306eCe9ac949C7fB6233dD5411E) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      values.getDelegate:
-        "eth:0xAEbd3E0c29111C02166FB2d560f7158a6ccE6841"
+        "eth:0x20aB528Ba6c3323B5a54f0f146f9873aea7f0e96"
    }
```

```diff
    contract ResealCommittee (eth:0xFFe21561251c49AdccFad065C94Fb4931dF49081) [GnosisSafe] {
    +++ description: None
      values.$members.5:
-        "eth:0x9A3f38AF97b791C85c043D46a64f56f87E0283D4"
+        "eth:0xC80C089d5151A7456aaeb116174CB5A8EcC94fF9"
    }
```

Generated with discovered.json: 0x7433580700750e7e4ee7313f657633cb3aab2365

# Diff at Fri, 30 Oct 2026 10:53:31 GMT:

- id: 8f82b3ea
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fe75fdc71f490da1fbfc7f6f5a24026eeec12086 block: 1792491537
- current timestamp: 1793357595

## Description

Dual Governance proposal 15 (executed 2026-10-23) added staking module 5, "Community Staking 0x02": a second CSModule for 0x02 (compounding) validators with its own Accounting, FeeOracle, FeeDistributor, HashConsensus (same oracle committee), ParametersRegistry, Verifier, Ejector, ExitPenalties, ValidatorStrikes and PermissionlessGate, stake share limit 0.01%, priority exit threshold 2.4%, module fee 2%, treasury fee 8%.
StakingRouter: the curated Node Operators Registry (module 1) stake share limit and priority exit threshold 100% → 0.
CircuitBreaker: CommunityStakingModuleCommittee registered as pauser of five of the new contracts (CSModule, Accounting, FeeOracle, Verifier, Ejector).
TriggerableWithdrawalsGateway and Burner: new Ejector and Accounting granted their roles.

## Watched changes

```diff
    EOA (eth:0x2aE828F10DfeE5b4c42f6E61D3d30033D4520753) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f"}]}
    }
```

```diff
    contract Voting (eth:0x2e59A20f205bB85a89C53f1936454680651E618e) [lido/Voting] {
    +++ description: Lido DAO's Aragon token voting application. LDO holders vote on executable DAO scripts, with configurable support, quorum, vote duration, and an objection phase.
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"resume fee report submission.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0x122CdeDD0da630B555050976052C262EA25f8335","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.23:
+        {"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.24:
+        {"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.25:
+        {"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"resume validator ejection requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.30:
+        {"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.31:
+        {"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.32:
+        {"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"resume bond deposits and reward claims.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.48:
+        {"permission":"interact","from":"eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.62:
+        {"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.63:
+        {"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.64:
+        {"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"resume processing of validator proofs.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.68:
+        {"permission":"interact","from":"eth:0x78e36353FE904c3685585D9F3204D4aAcb3Ad506","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.70:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.71:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.72:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"resume the Community Staking Module.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.83:
+        {"permission":"interact","from":"eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.135:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.136:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.185:
+        {"permission":"upgrade","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.186:
+        {"permission":"upgrade","from":"eth:0x122CdeDD0da630B555050976052C262EA25f8335","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.192:
+        {"permission":"upgrade","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.198:
+        {"permission":"upgrade","from":"eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.203:
+        {"permission":"upgrade","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.207:
+        {"permission":"upgrade","from":"eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.214:
+        {"permission":"upgrade","from":"eth:0xa96021Eff64E8FE927424C77902c56C4F17d10A5","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
    }
```

```diff
    EOA (eth:0x375ABa35EA2011Af97b51bd395494C827d1C39BD) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d"}]}
    }
```

```diff
    contract Lido Dao Agent (eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c) [lido/LidoDaoAgent] {
    +++ description: The Lido DAO's Aragon execution and treasury agent. It can transfer assets, execute arbitrary calls or scripts, and validate signatures according to granular ACL permissions.
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins"}
      directlyReceivedPermissions.2:
+        {"permission":"interact","from":"eth:0x122CdeDD0da630B555050976052C262EA25f8335","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins"}
      directlyReceivedPermissions.7:
+        {"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"grant or revoke Ejector roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.10:
+        {"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins"}
      directlyReceivedPermissions.18:
+        {"permission":"interact","from":"eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.29:
+        {"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.33:
+        {"permission":"interact","from":"eth:0x78e36353FE904c3685585D9F3204D4aAcb3Ad506","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.34:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.42:
+        {"permission":"interact","from":"eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins"}
      directlyReceivedPermissions.70:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers"}
      directlyReceivedPermissions.71:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins"}
      directlyReceivedPermissions.93:
+        {"permission":"upgrade","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","role":"admin"}
      directlyReceivedPermissions.94:
+        {"permission":"upgrade","from":"eth:0x122CdeDD0da630B555050976052C262EA25f8335","role":"admin"}
      directlyReceivedPermissions.100:
+        {"permission":"upgrade","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","role":"admin"}
      directlyReceivedPermissions.106:
+        {"permission":"upgrade","from":"eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7","role":"admin"}
      directlyReceivedPermissions.111:
+        {"permission":"upgrade","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","role":"admin"}
      directlyReceivedPermissions.115:
+        {"permission":"upgrade","from":"eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65","role":"admin"}
      directlyReceivedPermissions.122:
+        {"permission":"upgrade","from":"eth:0xa96021Eff64E8FE927424C77902c56C4F17d10A5","role":"admin"}
    }
```

```diff
    EOA (eth:0x4D3aD7E8e591d389B612Fc063f53837E284d3F86) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb"}]}
    }
```

```diff
    contract DelegationContract (eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members"}
    }
```

```diff
    EOA (eth:0x5416CAAb6f37BF81cb2dc7ce0a363AfB9DD92d57) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC"}]}
    }
```

```diff
    EOA (eth:0x5595033F304217aFDB8ffB35E42C22B72184730b) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3"}]}
    }
```

```diff
    EOA (eth:0x565F04cB319EC2295E1fcbBbe5F708687FFcCE75) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe"}]}
    }
```

```diff
    contract DelegationContract (eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members"}
    }
```

```diff
    contract DelegationContract (eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members"}
    }
```

```diff
    contract CircuitBreaker (eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7) [lido/CircuitBreaker] {
    +++ description: Emergency pause coordinator. The admin assigns one heartbeat-gated pauser to each registered protocol contract; a live pauser can trigger one time-bounded pause before its assignment is consumed.
      values.$pausersByPausable.eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B:
+        "eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f"
      values.$pausersByPausable.eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900:
+        "eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f"
      values.$pausersByPausable.eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311:
+        "eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f"
      values.$pausersByPausable.eth:0x69b4C32a43565e768794D41b4A265F86dE61b861:
+        "eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f"
      values.$pausersByPausable.eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E:
+        "eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f"
      values.activePausers.19:
+        "eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f"
      values.activePausers.20:
+        "eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f"
      values.activePausers.21:
+        "eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f"
      values.activePausers.22:
+        "eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f"
      values.activePausers.23:
+        "eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f"
      values.getPausables.19:
+        "eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B"
      values.getPausables.20:
+        "eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900"
      values.getPausables.21:
+        "eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311"
      values.getPausables.22:
+        "eth:0x69b4C32a43565e768794D41b4A265F86dE61b861"
      values.getPausables.23:
+        "eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E"
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"pause fee report submission for a chosen duration.","role":".pausers"}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"pause validator ejection requests.","role":".pausers"}
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"}
      receivedPermissions.11:
+        {"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"pause processing of validator proofs.","role":".pausers"}
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"}
    }
```

```diff
    contract ResealManager (eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24) [lido/ResealManager] {
    +++ description: Adapter that lets the governance configured in the EmergencyProtectedTimelock indefinitely extend an existing pause or resume a supported sealable contract.
      directlyReceivedPermissions.2:
+        {"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"pause fee report submission for a chosen duration.","role":".pausers"}
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311","description":"resume fee report submission.","role":".resumers"}
      directlyReceivedPermissions.8:
+        {"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"pause validator ejection requests.","role":".pausers"}
      directlyReceivedPermissions.9:
+        {"permission":"interact","from":"eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E","description":"resume validator ejection requests.","role":".resumers"}
      directlyReceivedPermissions.12:
+        {"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"}
      directlyReceivedPermissions.13:
+        {"permission":"interact","from":"eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900","description":"resume bond deposits and reward claims.","role":".resumers"}
      directlyReceivedPermissions.22:
+        {"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"pause processing of validator proofs.","role":".pausers"}
      directlyReceivedPermissions.23:
+        {"permission":"interact","from":"eth:0x69b4C32a43565e768794D41b4A265F86dE61b861","description":"resume processing of validator proofs.","role":".resumers"}
      directlyReceivedPermissions.24:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"}
      directlyReceivedPermissions.25:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"resume the Community Staking Module.","role":".resumers"}
    }
```

```diff
    EOA (eth:0x7abC999C7E1f22a7E12b2A1024bC17676FE18b4b) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749"}]}
    }
```

```diff
    EOA (eth:0x82A821E8a2585D1AC8f346BE7Da6995490d21Ca6) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d"}]}
    }
```

```diff
    contract DelegationContract (eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members"}
    }
```

```diff
    EOA (eth:0xC10258969442c7957351A0ddc8194D2685B2a2c2) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members","via":[{"address":"eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891"}]}
    }
```

```diff
    contract DelegationContract (eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members"}
    }
```

```diff
    contract CommunityStakingModuleCommittee (eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7","description":"change general delayed-penalty, penalty-rebate, key-removal and other charge parameters.","role":".penaltyAndChargeManagers"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"report a general delayed penalty against a node operator.","role":".delayedPenaltyReporters"}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"rewind the validator top-up queue to an earlier item.","role":".topUpQueueRewinders"}
    }
```

```diff
    contract DelegationContract (eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members"}
    }
```

```diff
    contract DelegationContract (eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members"}
    }
```

```diff
    contract DelegationContract (eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members"}
    }
```

```diff
    contract TriggerableWithdrawalsGateway (eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B) [lido/TriggerableWithdrawalsGateway] {
    +++ description: The permissioned entrypoint for full EIP-7002 validator withdrawals. It charges the current request fee, applies a replenishing global exit limit, forwards requests to WithdrawalVault, and notifies StakingRouter.
      values.accessControl.ADD_FULL_WITHDRAWAL_REQUEST_ROLE.members.3:
+        "eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E"
      values.withdrawalRequesters.3:
+        "eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E"
    }
```

```diff
    contract DelegationContract (eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3) [lido/DelegationContract] {
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210","description":"submit report hashes and participate in reaching oracle consensus.","role":".members"}
    }
```

```diff
    contract Burner (eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a) [lido/Burner] {
    +++ description: Escrows stETH shares requested for cover or non-cover burning and burns them during an oracle report. Excess stETH can be recovered into the Lido protocol during migration.
      values.accessControl.REQUEST_BURN_MY_STETH_ROLE.members.2:
+        "eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900"
      values.selfBurnRequesters.2:
+        "eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900"
    }
```

```diff
    contract EasyTrack (eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea) [lido/EasyTrack] {
    +++ description: Optimistic Lido DAO motion system. Approved factories restrict the target and selector of each motion; LDO holders can object, and an unobstructed motion is executed through the EVMScriptExecutor after its delay.
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"report slashed withdrawn validators for node operators.","role":".slashedWithdrawalReporters","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]}
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"settle a previously reported general delayed penalty.","role":".delayedPenaltySettlers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]}
    }
```

```diff
    contract StakingRouter (eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999) [lido/StakingRouter] {
    +++ description: Coordinates Lido staking modules, allocates deposits and top-ups, tracks validator balances and exit states, and distributes staking rewards. Version 3 uses validator balances instead of validator counts and supports EIP-7251 compounding validators.
      values.getStakingModuleIds.4:
+        5
      values.getStakingModuleIsActive.0:
+        true
      values.getStakingModuleIsDepositsPaused.0:
+        false
      values.getStakingModuleIsStopped.0:
+        false
      values.getStakingModuleMaxDepositsPerBlock.4:
+        30
      values.getStakingModuleMinDepositBlockDistance.4:
+        25
      values.getStakingModuleStateConfig.0.priorityExitShareThreshold:
-        10000
+        0
      values.getStakingModuleStateConfig.0.stakeShareLimit:
-        10000
+        0
      values.getStakingModuleStateConfig.4:
+        {"moduleAddress":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","moduleFee":200,"treasuryFee":800,"stakeShareLimit":1,"priorityExitShareThreshold":240,"status":0,"withdrawalCredentialsType":2}
      values.getStakingModuleStatus.0:
+        0
      values.getStakingModuleWithdrawalCredentials.3:
+        "0x020000000000000000000000b9d7934878b5fb9610b3fe8a5e441e8fad7e293f"
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"submit validator deposits and top-ups, update validator and target limits, and finalize reward accounting.","role":".stakingRouters"}
    }
```

```diff
    contract EVMScriptExecutor (eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977) [lido/EVMScriptExecutor] {
    +++ description: EasyTrack execution adapter. It executes the Aragon CallsScript produced by an approved EasyTrack motion, making downstream calls from this contract's address.
      directlyReceivedPermissions.7:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"report slashed withdrawn validators for node operators.","role":".slashedWithdrawalReporters"}
      directlyReceivedPermissions.8:
+        {"permission":"interact","from":"eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B","description":"settle a previously reported general delayed penalty.","role":".delayedPenaltySettlers"}
    }
```

```diff
+   Status: CREATED
    contract FeeOracle (eth:0x0fB5EC09Cc975d8E1aF43063e51882798814f311) [lido/FeeOracle]
    +++ description: Receives committee-consensus reports containing a staking module's reward-distribution Merkle root and forwards them to FeeDistributor and ValidatorStrikes.
```

```diff
+   Status: CREATED
    contract FeeDistributor (eth:0x122CdeDD0da630B555050976052C262EA25f8335) [lido/FeeDistributor]
    +++ description: Receives a staking module's stETH fee shares and distributes them to node operators according to a Merkle tree submitted by its FeeOracle. Claims are accounted in stETH shares.
```

```diff
+   Status: CREATED
    contract Ejector (eth:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E) [lido/Ejector]
    +++ description: Submits triggerable full-withdrawal requests for validators. Node operators may voluntarily eject their own validators, while ValidatorStrikes can eject validators for poor performance.
```

```diff
+   Status: CREATED
    contract Accounting (eth:0x3696dDd942A9e156F5D4728505D1b9a32dCef900) [lido/Accounting]
    +++ description: Manages node-operator bonds for a permissionless staking module. It accepts ETH, stETH and wstETH bonds, applies bond curves, locks or penalizes bond, and lets eligible node-operator addresses claim rewards after the module's fee distribution.
```

```diff
+   Status: CREATED
    contract ParametersRegistry (eth:0x5352b3d8274933c72dC774DccCD12B7301EdBfD7) [lido/ParametersRegistry]
    +++ description: Stores configurable Community Staking Module parameters, including bond curves, operator rewards, penalties, key limits, queue policy, performance thresholds, and validator-exit rules.
```

```diff
+   Status: CREATED
    contract Community Staking Module Verifier (eth:0x69b4C32a43565e768794D41b4A265F86dE61b861) [lido/CSVerifier]
    +++ description: Permissionless beacon-state proof verifier for a Community Staking Module. Valid proofs report validator balances, withdrawals and slashing to the connected module.
```

```diff
+   Status: CREATED
    contract PermissionlessGate (eth:0x78e36353FE904c3685585D9F3204D4aAcb3Ad506) [lido/PermissionlessGate]
    +++ description: Permissionless Community Staking Module onboarding contract. Any address can create a node operator using its fixed bond curve by depositing ETH, stETH or wstETH.
```

```diff
+   Status: CREATED
    contract CSModule (eth:0x792Cd25e4aE3578375031FB55e048E163A804F7B) [lido/CSModule]
    +++ description: Lido's permissionless Community Staking Module. It manages node operators and validator keys, accepts router deposits and top-ups, processes validator exits, and applies bond-backed penalties.
```

```diff
+   Status: CREATED
    contract ValidatorStrikes (eth:0x89bd84481F7679732EADDF7d99d02ABD8309df65) [lido/ValidatorStrikes]
    +++ description: Stores the oracle-provided Merkle root of validator performance strikes. Proven strike data can cause a poor-performing validator to be ejected and penalized.
```

```diff
+   Status: CREATED
    contract ExitPenalties (eth:0xa96021Eff64E8FE927424C77902c56C4F17d10A5) [lido/ExitPenalties]
    +++ description: Records delayed-exit, triggerable-withdrawal, and poor-performance penalties for a permissionless staking module.
```

```diff
+   Status: CREATED
    contract HashConsensus (eth:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210) [lido/HashConsensus]
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
```

## Source code changes

```diff
.../Accounting.sol                                 |  8778 +++++++++++++++
 .../OssifiableProxy.p.sol                          |   702 ++
 .../CSModule.sol                                   |     0
 .../OssifiableProxy.p.sol                          |   702 ++
 .../CSModule.sol                                   | 10807 +++++++++++++++++++
 .../OssifiableProxy.p.sol                          |     0
 ...:0x69b4C32a43565e768794D41b4A265F86dE61b861.sol |  7328 +++++++++++++
 ...:0x2EE500885870b020e84E86a09A5d26D1EEec3E5E.sol |  7945 ++++++++++++++
 .../ExitPenalties.sol                              |  4388 ++++++++
 .../OssifiableProxy.p.sol                          |   702 ++
 .../FeeDistributor.sol                             |  6607 ++++++++++++
 .../OssifiableProxy.p.sol                          |   702 ++
 .../FeeOracle.sol                                  |  8187 ++++++++++++++
 .../OssifiableProxy.p.sol                          |   702 ++
 ...:0xd5a965FAab2d02D3cC2286A9da42d09F0F2aE210.sol |  5396 +++++++++
 .../OssifiableProxy.p.sol                          |   702 ++
 .../ParametersRegistry.sol                         |  5525 ++++++++++
 ...0x78e36353FE904c3685585D9F3204D4aAcb3Ad506.sol} |     0
 ...:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8.sol |  7113 ++++++++++++
 .../OssifiableProxy.p.sol                          |   702 ++
 .../ValidatorStrikes.sol                           |  7930 ++++++++++++++
 21 files changed, 84918 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792491537 (main branch discovery), not current.

```diff
    contract CSModule (eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F) [lido/CSModule] {
    +++ description: Lido's permissionless Community Staking Module. It manages node operators and validator keys, accepts router deposits and top-ups, processes validator exits, and applies bond-backed penalties.
      values.getKeysForTopUp:
-        []
    }
```

```diff
    contract StakingRouter (eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999) [lido/StakingRouter] {
    +++ description: Coordinates Lido staking modules, allocates deposits and top-ups, tracks validator balances and exit states, and distributes staking rewards. Version 3 uses validator balances instead of validator counts and supports EIP-7251 compounding validators.
      values.getStakingModuleStateConfig.0.withdrawalCredentialsType:
+        1
      values.getStakingModuleStateConfig.0.status:
+        0
      values.getStakingModuleStateConfig.0.priorityExitShareThreshold:
+        10000
      values.getStakingModuleStateConfig.0.stakeShareLimit:
+        10000
      values.getStakingModuleStateConfig.0.treasuryFee:
+        650
      values.getStakingModuleStateConfig.0.moduleFee:
+        350
      values.getStakingModuleStateConfig.0.moduleAddress:
+        "eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5"
      values.getStakingModuleStateConfig.0.6:
-        1
      values.getStakingModuleStateConfig.0.5:
-        0
      values.getStakingModuleStateConfig.0.4:
-        10000
      values.getStakingModuleStateConfig.0.3:
-        10000
      values.getStakingModuleStateConfig.0.2:
-        650
      values.getStakingModuleStateConfig.0.1:
-        350
      values.getStakingModuleStateConfig.0.0:
-        "eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5"
      values.getStakingModuleStateConfig.1.withdrawalCredentialsType:
+        1
      values.getStakingModuleStateConfig.1.status:
+        0
      values.getStakingModuleStateConfig.1.priorityExitShareThreshold:
+        478
      values.getStakingModuleStateConfig.1.stakeShareLimit:
+        430
      values.getStakingModuleStateConfig.1.treasuryFee:
+        200
      values.getStakingModuleStateConfig.1.moduleFee:
+        800
      values.getStakingModuleStateConfig.1.moduleAddress:
+        "eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433"
      values.getStakingModuleStateConfig.1.6:
-        1
      values.getStakingModuleStateConfig.1.5:
-        0
      values.getStakingModuleStateConfig.1.4:
-        478
      values.getStakingModuleStateConfig.1.3:
-        430
      values.getStakingModuleStateConfig.1.2:
-        200
      values.getStakingModuleStateConfig.1.1:
-        800
      values.getStakingModuleStateConfig.1.0:
-        "eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433"
      values.getStakingModuleStateConfig.2.withdrawalCredentialsType:
+        1
      values.getStakingModuleStateConfig.2.status:
+        0
      values.getStakingModuleStateConfig.2.priorityExitShareThreshold:
+        1080
      values.getStakingModuleStateConfig.2.stakeShareLimit:
+        900
      values.getStakingModuleStateConfig.2.treasuryFee:
+        400
      values.getStakingModuleStateConfig.2.moduleFee:
+        600
      values.getStakingModuleStateConfig.2.moduleAddress:
+        "eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F"
      values.getStakingModuleStateConfig.2.6:
-        1
      values.getStakingModuleStateConfig.2.5:
-        0
      values.getStakingModuleStateConfig.2.4:
-        1080
      values.getStakingModuleStateConfig.2.3:
-        900
      values.getStakingModuleStateConfig.2.2:
-        400
      values.getStakingModuleStateConfig.2.1:
-        600
      values.getStakingModuleStateConfig.2.0:
-        "eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F"
      values.getStakingModuleStateConfig.3.withdrawalCredentialsType:
+        2
      values.getStakingModuleStateConfig.3.status:
+        0
      values.getStakingModuleStateConfig.3.priorityExitShareThreshold:
+        10000
      values.getStakingModuleStateConfig.3.stakeShareLimit:
+        10000
      values.getStakingModuleStateConfig.3.treasuryFee:
+        600
      values.getStakingModuleStateConfig.3.moduleFee:
+        400
      values.getStakingModuleStateConfig.3.moduleAddress:
+        "eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1"
      values.getStakingModuleStateConfig.3.6:
-        2
      values.getStakingModuleStateConfig.3.5:
-        0
      values.getStakingModuleStateConfig.3.4:
-        10000
      values.getStakingModuleStateConfig.3.3:
-        10000
      values.getStakingModuleStateConfig.3.2:
-        600
      values.getStakingModuleStateConfig.3.1:
-        400
      values.getStakingModuleStateConfig.3.0:
-        "eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1"
    }
```

```diff
    contract CuratedModule (eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1) [lido/CuratedModule] {
    +++ description: The permissioned Curated Staking Module. It manages approved node operators and validator keys, accepts deposits and top-ups from the StakingRouter, and processes validator lifecycle reports and penalties.
      sourceHashes.1:
-        "0x11df3957a67843e530316489a83ca4adda4d9953f0e25c17d0ea7f24edd89c20"
+        "0x0ceb6b13fce2d21622791203fc60e34a4b7c935d47af0d436c7dc2b3134302e6"
    }
```

```diff
    contract CSModule (eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F) [lido/CSModule] {
    +++ description: Lido's permissionless Community Staking Module. It manages node operators and validator keys, accepts router deposits and top-ups, processes validator exits, and applies bond-backed penalties.
      sourceHashes.1:
-        "0x19666aa54a37d52558d2c5a2354e67ce7f975afd7cfa437feb6ef96489092bb8"
+        "0xe09d0ff1c11c177fb63cc357b2eefdd574d723b9be22f0a7502b947d08f9aee3"
    }
```

Generated with discovered.json: 0x1a35f8b31c31bd1d307ccd1a14a945d87b7510a7

# Diff at Tue, 20 Oct 2026 10:19:11 GMT:

- id: 061d9b11
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1ba3576884d933c7211cbdf7f349e25838d56bb7 block: 1791380927
- current timestamp: 1792491537

## Description

StakingVault (VaultHub index 3): Beacon Chain deposits auto-paused by the VaultHub on 2026-10-17 after an oracle report raised unsettled Lido fees to `1.0325 ETH` (threshold `1 ETH`).

## Watched changes

```diff
    contract StakingVault (eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711) [lido/StakingVault] {
    +++ description: An isolated staking position that holds ETH for validators with 0x02 withdrawal credentials. The owner controls funds and validator operations, the depositor performs Beacon Chain deposits, and the node operator can force validator exits. Vaults normally use a beacon implementation but can irreversibly pin their current implementation.
      values.beaconChainDepositsPaused:
-        false
+        true
    }
```

Generated with discovered.json: 0x786a4aa2b68f41cae56af073d3257f2eefe2aaf1

# Diff at Fri, 16 Oct 2026 05:36:50 GMT:

- id: bbce6733
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1791380927
- current timestamp: 1791380927

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791380927 (main branch discovery), not current.

```diff
    contract UpgradeableBeacon (eth:0x5FbE8cEf9CCc56ad245736D3C5bAf82ad54Ca789) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x06A56487494aa080deC7Bf69128EdA9225784553. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0x95da12fd6cb9beac7fa6366a0d2ed1ccd6a92ece

# Diff at Wed, 07 Oct 2026 13:53:19 GMT:

- id: e7ac748c
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5edde6f8ac69ac3c111b5c401ecf044f7c546310 block: 1790851094
- current timestamp: 1791380927

## Description

StVaultsCommittee: member rotated.

VettedGate: tree root updated via Easy Track.

## Watched changes

```diff
    contract StVaultsCommittee (eth:0x18A1065c81b0Cc356F1b1C843ddd5E14e4AefffF) [GnosisSafe] {
    +++ description: None
      values.$members.1:
-        "eth:0x4D55af0756B43Ee0C1052e585a185A47771b022e"
+        "eth:0x2d55aD2742d98961D0c6E68C6372a19614357708"
    }
```

```diff
    contract VettedGate (eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8) [lido/VettedGate] {
    +++ description: Merkle-gated node-operator onboarding contract. Eligible addresses can create an operator using the configured bond curve, or an existing operator owner can consume a proof to claim that curve.
      values.treeCid:
-        "bafkreiakdug6tbysfvwm5hoizdvmex4wxh3kfkjq6pfxxjp5cv4mrokdiq"
+        "bafkreidkgkmkpnnobwka66vaoyfovywzx7r7mnctmithx4jwbuz3fsqvs4"
      values.treeRoot:
-        "0xb61a11aaa84f3956f54784f7e8548ff165cab8a4866f3950ea7edbc9cd19464e"
+        "0x7c6873dce3c3fcdfc559326d5494d601c4f3a63119890642b4e04ca5a8caf384"
    }
```

Generated with discovered.json: 0x56160c326fe673bf98b2a55da427abcfdc301948

# Diff at Thu, 01 Oct 2026 12:52:03 GMT:

- id: 14e50736
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed7cdd77b1978c118fb9b1f824ae6cb10dfb566e block: 1789656139
- current timestamp: 1790851094

## Description

Aragon vote 205 / Dual Governance proposal 14 (LIP-37 Execution Delegation Framework), executed 2026-09-25:
- All four HashConsensus committees and the DSM guardian set now consist of per-entity DelegationContracts: a hot-key delegate acts through the contract, its owner Safe can revoke it instantly or install a new one after a 2-day cooldown.
- New DepositSecurityModule v5 that only accepts ERC-1271 guardians and binds signatures to the guardian. It replaces the old DSM as StakingRouter unvetter. LidoLocator impl redeployed only to point to it: https://disco.l2beat.com/diff/eth:0xF573E9E3de1f86B085417ab294f56E7920B4e9Be/eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0, https://disco.l2beat.com/diff/eth:0xF2Ffb952e129a63F0614Ff87126E1d4a494A2313/eth:0x60E09F1791F1168d0450E4F100616B4a3F95119C
- TopUpGateway TOP_UP_ROLE moved to a DelegationContract (depositor bot). EasyTrack EVMScriptExecutor gets stETH BUFFER_RESERVE_MANAGER_ROLE.

Other: P2P Safe signer rotated, VettedGate tree updated, 15 ConsolidationMigrator pairs added, MEV relay list v26 drops bloXroute Max-Profit, stETH fee split shifts with stake migrating from Curated Module v1 to v2 (module fees unchanged).

## Watched changes

```diff
    contract Voting (eth:0x2e59A20f205bB85a89C53f1936454680651E618e) [lido/Voting] {
    +++ description: Lido DAO's Aragon token voting application. LDO holders vote on executable DAO scripts, with configurable support, quorum, vote duration, and an objection phase.
      receivedPermissions.23:
+        {"permission":"interact","from":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0","description":"transfer ownership, configure guardians, quorum and pause parameters, and unpause staking-module deposits.","role":".getOwner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.143:
-        {"permission":"interact","from":"eth:0xF573E9E3de1f86B085417ab294f56E7920B4e9Be","description":"transfer ownership, configure guardians, quorum and pause parameters, and unpause staking-module deposits.","role":".getOwner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
    }
```

```diff
    contract Lido Dao Agent (eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c) [lido/LidoDaoAgent] {
    +++ description: The Lido DAO's Aragon execution and treasury agent. It can transfer assets, execute arbitrary calls or scripts, and validate signatures according to granular ACL permissions.
      directlyReceivedPermissions.7:
+        {"permission":"interact","from":"eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0","description":"transfer ownership, configure guardians, quorum and pause parameters, and unpause staking-module deposits.","role":".getOwner"}
      directlyReceivedPermissions.73:
-        {"permission":"interact","from":"eth:0xF573E9E3de1f86B085417ab294f56E7920B4e9Be","description":"transfer ownership, configure guardians, quorum and pause parameters, and unpause staking-module deposits.","role":".getOwner"}
    }
```

```diff
    contract TopUpGateway (eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374) [lido/TopUpGateway] {
    +++ description: Validates consensus-layer proofs and submits EIP-7251 validator top-ups for staking modules. It limits top-up batch size, proof age, and call frequency.
      values.accessControl.TOP_UP_ROLE.members.0:
-        "eth:0xF82aC5937A20dC862F9bc0668779031E06000f17"
+        "eth:0x6Aa249bA53A3abcaC52F91146583B3eE2Ee4C7F5"
      values.topUpSubmitters.0:
-        "eth:0xF82aC5937A20dC862F9bc0668779031E06000f17"
+        "eth:0x6Aa249bA53A3abcaC52F91146583B3eE2Ee4C7F5"
    }
```

```diff
    contract HashConsensus (eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4) [lido/HashConsensus] {
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.0:
-        "eth:0x73181107c8D9ED4ce0bbeF7A0b4ccf3320C41d12"
+        "eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.1:
-        "eth:0x4118DAD7f348A4063bD15786c299De2f3B1333F3"
+        "eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.2:
-        "eth:0x404335BcE530400a5814375E7Ec1FB55fAff3eA2"
+        "eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.3:
-        "eth:0x8dB977C13CAA938BC58464bFD622DF0570564b78"
+        "eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.4:
-        "eth:0x007DE4a5F7bc37E2F26c0cb2E8A95006EE9B89b5"
+        "eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.5:
-        "eth:0xc79F702202E3A6B0B6310B537E786B9ACAA19BAf"
+        "eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.6:
-        "eth:0x61c91ECd902EB56e314bB2D5c5C07785444Ea1c8"
+        "eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.7:
-        "eth:0xe57B3792aDCc5da47EF4fF588883F0ee0c9835C9"
+        "eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.8:
-        "eth:0x042a9e5acCfa17e28300F1b5967f20891E973922"
+        "eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f"
    }
```

```diff
    contract HashConsensus (eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a) [lido/HashConsensus] {
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.0:
-        "eth:0x73181107c8D9ED4ce0bbeF7A0b4ccf3320C41d12"
+        "eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.1:
-        "eth:0x4118DAD7f348A4063bD15786c299De2f3B1333F3"
+        "eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.2:
-        "eth:0x404335BcE530400a5814375E7Ec1FB55fAff3eA2"
+        "eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.3:
-        "eth:0x8dB977C13CAA938BC58464bFD622DF0570564b78"
+        "eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.4:
-        "eth:0x007DE4a5F7bc37E2F26c0cb2E8A95006EE9B89b5"
+        "eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.5:
-        "eth:0xc79F702202E3A6B0B6310B537E786B9ACAA19BAf"
+        "eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.6:
-        "eth:0x61c91ECd902EB56e314bB2D5c5C07785444Ea1c8"
+        "eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.7:
-        "eth:0xe57B3792aDCc5da47EF4fF588883F0ee0c9835C9"
+        "eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.8:
-        "eth:0x042a9e5acCfa17e28300F1b5967f20891E973922"
+        "eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f"
    }
```

```diff
    contract P2P (eth:0x8ed4dfd3A610CCF1FB45e797bf5D8e0f93084F22) [GnosisSafe] {
    +++ description: None
      values.$members.1:
-        "eth:0xE21a08C60b065cE42FD5b0BD99a98A0FAe6ddA23"
+        "eth:0x8a955ed24FcB3cF71d8A5BC828B7DcFdB2C17101"
    }
```

```diff
    contract HashConsensus (eth:0x902D64c93F6595339aA46105627a085591051aFb) [lido/HashConsensus] {
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.0:
-        "eth:0x73181107c8D9ED4ce0bbeF7A0b4ccf3320C41d12"
+        "eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.1:
-        "eth:0x4118DAD7f348A4063bD15786c299De2f3B1333F3"
+        "eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.2:
-        "eth:0x404335BcE530400a5814375E7Ec1FB55fAff3eA2"
+        "eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.3:
-        "eth:0x8dB977C13CAA938BC58464bFD622DF0570564b78"
+        "eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.4:
-        "eth:0x007DE4a5F7bc37E2F26c0cb2E8A95006EE9B89b5"
+        "eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.5:
-        "eth:0xc79F702202E3A6B0B6310B537E786B9ACAA19BAf"
+        "eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.6:
-        "eth:0x61c91ECd902EB56e314bB2D5c5C07785444Ea1c8"
+        "eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.7:
-        "eth:0xe57B3792aDCc5da47EF4fF588883F0ee0c9835C9"
+        "eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.8:
-        "eth:0x042a9e5acCfa17e28300F1b5967f20891E973922"
+        "eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f"
    }
```

```diff
    contract ConsolidationMigrator (eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7) [lido/ConsolidationMigrator] {
    +++ description: Coordinates the one-time migration of eligible Curated Module v1 validators into Curated Module v2 through the delayed ConsolidationBus pipeline.
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.24:
+        {"sourceOperatorId":37,"targetOperatorId":25,"submitter":"eth:0xF5Cba67d34c18bD77Ecd705341bD1b00d8A6bDB9"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.25:
+        {"sourceOperatorId":19,"targetOperatorId":40,"submitter":"eth:0x60bC65e1ccA448F98578F8d9f9AB64c3BA70a4c3"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.26:
+        {"sourceOperatorId":19,"targetOperatorId":41,"submitter":"eth:0x60bC65e1ccA448F98578F8d9f9AB64c3BA70a4c3"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.27:
+        {"sourceOperatorId":31,"targetOperatorId":14,"submitter":"eth:0xE556Da28015c04F35A52B3111B9F4120E908056e"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.28:
+        {"sourceOperatorId":17,"targetOperatorId":35,"submitter":"eth:0xb79C6146b0165eB25Fa33A796FB3bF3916254c67"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.29:
+        {"sourceOperatorId":28,"targetOperatorId":24,"submitter":"eth:0x209a649DAF35f390285c28F8FE3907804535C247"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.30:
+        {"sourceOperatorId":36,"targetOperatorId":26,"submitter":"eth:0x35921FB43cB92F5Bfef7cBA1e97Eb5A21Fc2d353"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.31:
+        {"sourceOperatorId":0,"targetOperatorId":38,"submitter":"eth:0x6fA0f36A24Cdb9cE4aeCc74DC86084c0c5dad8c6"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.32:
+        {"sourceOperatorId":5,"targetOperatorId":5,"submitter":"eth:0x3831dc257b7b0b507c8aEBfBf94B8E82E5092311"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.33:
+        {"sourceOperatorId":5,"targetOperatorId":7,"submitter":"eth:0x3831dc257b7b0b507c8aEBfBf94B8E82E5092311"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.34:
+        {"sourceOperatorId":2,"targetOperatorId":23,"submitter":"eth:0x1126EBBDd9f2A9B3a1F1D48A74cDF4e67B80C262"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.35:
+        {"sourceOperatorId":35,"targetOperatorId":13,"submitter":"eth:0x78CEE97C23560279909c0215e084dB293F036774"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.36:
+        {"sourceOperatorId":27,"targetOperatorId":45,"submitter":"eth:0x58b620C74fB5D370e960C81B9f319653f6176945"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.37:
+        {"sourceOperatorId":33,"targetOperatorId":4,"submitter":"eth:0x208e16012C0D774703cAA93f00F59A2d4a31689a"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.38:
+        {"sourceOperatorId":11,"targetOperatorId":39,"submitter":"eth:0xd8d93E91EA5F24D0E2a328BC242055D40f00bE1A"}
    }
```

```diff
    contract Liquid staked Ether 2.0 Token (eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84) [lido/stETH] {
    +++ description: The rebasing stETH token and Lido protocol accounting entrypoint. It accepts stake, accounts for consensus- and execution-layer balances, mints and burns shares, and applies oracle reports. Version 3 adds external stake-backed shares and balance-based validator accounting.
      values.aragonPermissions.BUFFER_RESERVE_MANAGER_ROLE.members.1:
+        "eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"
      values.bufferReserveManagers.1:
+        "eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"
    }
```

```diff
    contract VettedGate (eth:0xB314D4A76C457c93150d308787939063F4Cc67E0) [lido/VettedGate] {
    +++ description: Merkle-gated node-operator onboarding contract. Eligible addresses can create an operator using the configured bond curve, or an existing operator owner can consume a proof to claim that curve.
      values.treeCid:
-        "bafkreihg2mqulwsmhiho6bcd4mf4ao2kigzaq3uh5dlna34cjiyllawvja"
+        "bafkreibtrmelqmb22jhbc5bnexwmfuoz3sgntv7b5ip5bvsbmftt4jevru"
      values.treeRoot:
-        "0x8c92643a5320749acb56f82705e45e3cd680e1760c172e28a4945118f3769b69"
+        "0x233e33a3d3a195e614c5dc13886e1804cd9c0b88dac909fb67e0badef44a8f38"
    }
```

```diff
    contract LidoLocator (eth:0xC1d0b3DE6792Bf6b4b37EccdcC24e45978Cfd2Eb) [lido/LidoLocator] {
    +++ description: Canonical registry of the active Lido core, oracle, staking, withdrawal, top-up, consolidation, and StakingVault subsystem contract addresses.
      values.$implementation:
-        "eth:0xF2Ffb952e129a63F0614Ff87126E1d4a494A2313"
+        "eth:0x60E09F1791F1168d0450E4F100616B4a3F95119C"
      values.$pastUpgrades.12:
+        ["2026-09-25T12:27:47.000Z","0x2aac8dd013e5284a39a08c3ca463862aa22b06b3c1253390a4fc806d0bca6a9e",["eth:0x60E09F1791F1168d0450E4F100616B4a3F95119C"]]
      values.$upgradeCount:
-        12
+        13
      values.depositSecurityModule:
-        "eth:0xF573E9E3de1f86B085417ab294f56E7920B4e9Be"
+        "eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0"
      values.proxy__getImplementation:
-        "eth:0xF2Ffb952e129a63F0614Ff87126E1d4a494A2313"
+        "eth:0x60E09F1791F1168d0450E4F100616B4a3F95119C"
      implementationNames.eth:0xF2Ffb952e129a63F0614Ff87126E1d4a494A2313:
-        "LidoLocator"
      implementationNames.eth:0x60E09F1791F1168d0450E4F100616B4a3F95119C:
+        "LidoLocator"
    }
```

```diff
    contract HashConsensus (eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288) [lido/HashConsensus] {
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.0:
-        "eth:0x73181107c8D9ED4ce0bbeF7A0b4ccf3320C41d12"
+        "eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.1:
-        "eth:0x4118DAD7f348A4063bD15786c299De2f3B1333F3"
+        "eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.2:
-        "eth:0x404335BcE530400a5814375E7Ec1FB55fAff3eA2"
+        "eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.3:
-        "eth:0x8dB977C13CAA938BC58464bFD622DF0570564b78"
+        "eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.4:
-        "eth:0x007DE4a5F7bc37E2F26c0cb2E8A95006EE9B89b5"
+        "eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.5:
-        "eth:0xc79F702202E3A6B0B6310B537E786B9ACAA19BAf"
+        "eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.6:
-        "eth:0x61c91ECd902EB56e314bB2D5c5C07785444Ea1c8"
+        "eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.7:
-        "eth:0xe57B3792aDCc5da47EF4fF588883F0ee0c9835C9"
+        "eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d"
+++ description: Oracle committee members, excluding their changing last-reported reference slots.
      values.members.8:
-        "eth:0x042a9e5acCfa17e28300F1b5967f20891E973922"
+        "eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f"
    }
```

```diff
    contract EasyTrack (eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea) [lido/EasyTrack] {
    +++ description: Optimistic Lido DAO motion system. Approved factories restrict the target and selector of each motion; LDO holders can object, and an unobstructed motion is executed through the EVMScriptExecutor after its delay.
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"change the ETH deposit-reserve target retained in the stETH buffer.","role":".bufferReserveManagers","via":[{"address":"eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977"}]}
    }
```

```diff
-   Status: DELETED
    contract DepositSecurityModule (eth:0xF573E9E3de1f86B085417ab294f56E7920B4e9Be) [lido/DepositSecurityModule]
    +++ description: Guardian-based circuit breaker for staking-module deposits. Buffered ETH can only be deposited into a module with attestations of the current deposit root and module nonce from a quorum of guardians, while any single guardian can pause all deposits or unvet node-operator signing keys. The owner configures guardians, quorum and pause parameters and resumes deposits. Version 5 only accepts ERC-1271 guardian contracts and binds every signed message to the signing guardian.
```

```diff
    contract MEV Boost Relay Allowed List (eth:0xF95f069F9AD107938F6ba802a3da87892298610E) [lido/MEVBoostRelayAllowedList] {
    +++ description: Registry of MEV-Boost relay endpoints supported by Lido node operators. The list distinguishes mandatory relays from optional relays and is consumed offchain.
      values.get_allowed_list_version:
-        25
+        26
      values.get_relays.3.description:
-        "bloXroute Max-Profit Relay"
+        "Ultra Sound Relay - filtering"
      values.get_relays.3.operator:
-        "bloXroute"
+        "Ultra Sound"
      values.get_relays.3.uri:
-        "https://0x8b5d2e73e2a3a55c6c87b8b6eb92e0149a125c852751db1422fa951e42a09b82c142c3ea98d0d9930b056a3bc9896b8f@bloxroute.max-profit.blxrbdn.com"
+        "https://0xa1559ace749633b997cb3fdacffb890aeebdb0f5a3b6aaa7eeeaf1a38af0a8fe88b9e4b1f61f236d2e64d95733327a62@relay-filtered.ultrasound.money"
      values.get_relays.8:
-        {"uri":"https://0xa1559ace749633b997cb3fdacffb890aeebdb0f5a3b6aaa7eeeaf1a38af0a8fe88b9e4b1f61f236d2e64d95733327a62@relay-filtered.ultrasound.money","operator":"Ultra Sound","is_mandatory":true,"description":"Ultra Sound Relay - filtering"}
      values.get_relays_amount:
-        9
+        8
    }
```

```diff
    contract StakingRouter (eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999) [lido/StakingRouter] {
    +++ description: Coordinates Lido staking modules, allocates deposits and top-ups, tracks validator balances and exit states, and distributes staking rewards. Version 3 uses validator balances instead of validator counts and supports EIP-7251 compounding validators.
      values.accessControl.STAKING_MODULE_UNVETTING_ROLE.members.0:
-        "eth:0xF573E9E3de1f86B085417ab294f56E7920B4e9Be"
+        "eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0"
      values.stakingModuleUnvetters.0:
-        "eth:0xF573E9E3de1f86B085417ab294f56E7920B4e9Be"
+        "eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0"
    }
```

```diff
    contract EVMScriptExecutor (eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977) [lido/EVMScriptExecutor] {
    +++ description: EasyTrack execution adapter. It executes the Aragon CallsScript produced by an approved EasyTrack motion, making downstream calls from this contract's address.
      directlyReceivedPermissions.12:
+        {"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"change the ETH deposit-reserve target retained in the stETH buffer.","role":".bufferReserveManagers"}
    }
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0x031E597BcF680f1f2293b119b4b2B14096B15497) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0x35506190Ca6df385aA6Bc4a970646dd4f49426c1) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DepositSecurityModule (eth:0x39BB5d491e98A44D1bfe8047A737a81E296a63E0) [lido/DepositSecurityModule]
    +++ description: Guardian-based circuit breaker for staking-module deposits. Buffered ETH can only be deposited into a module with attestations of the current deposit root and module nonce from a quorum of guardians, while any single guardian can pause all deposits or unvet node-operator signing keys. The owner configures guardians, quorum and pause parameters and resumes deposits. Version 5 only accepts ERC-1271 guardian contracts and binds every signed message to the signing guardian.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0x6A22d74a816662078f2371A7138E7614874cd61d) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0x6Aa249bA53A3abcaC52F91146583B3eE2Ee4C7F5) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0x915F0Fa50E1af761B113b41c79ab33Bf4734C36E) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0xC4f2704273598d51A0ec76A31C12553ec8f5A891) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0xd524101C3c40f71Fce7B9312D299603880a06Bdb) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0xDc1579636686C082fc3b00B9EB25259A110D0C44) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0xe387Ba1d5C9f6306eCe9ac949C7fB6233dD5411E) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

```diff
+   Status: CREATED
    contract DelegationContract (eth:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3) [lido/DelegationContract]
    +++ description: Execution Delegation Framework contract that holds a Lido protocol role, such as an oracle committee seat or a Deposit Security Module guardian seat, on behalf of one entity. Its current delegate can make arbitrary calls from this contract and produce ERC-1271 signatures for it. The immutable owner can nominate a new delegate, which becomes effective only after the immutable cooldown, revoke the delegate immediately, or irreversibly terminate the contract.
```

## Source code changes

```diff
...:0x031E597BcF680f1f2293b119b4b2B14096B15497.sol | 2750 ++++++++++++++++++++
 ...:0x35506190Ca6df385aA6Bc4a970646dd4f49426c1.sol | 2750 ++++++++++++++++++++
 ...:0x4E3F2DEeb59eB9a205D82D17647b3e56422e0FEe.sol | 2750 ++++++++++++++++++++
 ...:0x56B3eA8016Da18C6E8CD8135492d242F0dE0DBBC.sol | 2750 ++++++++++++++++++++
 ...:0x5e8Ed9f10307eD6FA793A347e4D0f407D00B9C6f.sol | 2750 ++++++++++++++++++++
 ...:0x6A22d74a816662078f2371A7138E7614874cd61d.sol | 2750 ++++++++++++++++++++
 ...:0x6Aa249bA53A3abcaC52F91146583B3eE2Ee4C7F5.sol | 2750 ++++++++++++++++++++
 ...:0x915F0Fa50E1af761B113b41c79ab33Bf4734C36E.sol | 2750 ++++++++++++++++++++
 ...:0x99Cd2EF33040879D40BBC77Df81863D97f13C64d.sol | 2750 ++++++++++++++++++++
 ...:0xC4f2704273598d51A0ec76A31C12553ec8f5A891.sol | 2750 ++++++++++++++++++++
 ...:0xDc1579636686C082fc3b00B9EB25259A110D0C44.sol | 2750 ++++++++++++++++++++
 ...:0xE75A431A98487DC69A14Bdd13d858E3238e9C1b3.sol | 2750 ++++++++++++++++++++
 ...:0xc7442d4d8F3FfEa0fA4a18Ad3062c8137cE21749.sol | 2750 ++++++++++++++++++++
 ...:0xc77d0Bf3AA4778E36a89CDC8bbc9c34d8060637d.sol | 2750 ++++++++++++++++++++
 ...:0xd524101C3c40f71Fce7B9312D299603880a06Bdb.sol | 2750 ++++++++++++++++++++
 ...:0xe387Ba1d5C9f6306eCe9ac949C7fB6233dD5411E.sol | 2750 ++++++++++++++++++++
 .../DepositSecurityModule.sol                      |  546 +++-
 17 files changed, 44482 insertions(+), 64 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789656139 (main branch discovery), not current.

```diff
    EOA (eth:0x4B87F16B8d32cb5a859a4C48a88edB5adBe3498E) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign deposit-pause intents which can pause staking-module deposits once the configured quorum is met."
+        "attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module."
    }
```

```diff
    EOA (eth:0x5fd0dDbC3351d009eb3f88DE7Cd081a614C519F1) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign deposit-pause intents which can pause staking-module deposits once the configured quorum is met."
+        "attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module."
    }
```

```diff
    EOA (eth:0x6d22aE126eB2c37F67a1391B37FF4f2863e61389) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign deposit-pause intents which can pause staking-module deposits once the configured quorum is met."
+        "attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module."
    }
```

```diff
    EOA (eth:0x7912Fa976BcDe9c2cf728e213e892AD7588E6AaF) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign deposit-pause intents which can pause staking-module deposits once the configured quorum is met."
+        "attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module."
    }
```

```diff
    EOA (eth:0xa56b128Ea2Ea237052b0fA2a96a387C0E43157d8) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign deposit-pause intents which can pause staking-module deposits once the configured quorum is met."
+        "attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module."
    }
```

```diff
    contract Liquid staked Ether 2.0 Token (eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84) [lido/stETH] {
    +++ description: The rebasing stETH token and Lido protocol accounting entrypoint. It accepts stake, accounts for consensus- and execution-layer balances, mints and burns shares, and applies oracle reports. Version 3 adds external stake-backed shares and balance-based validator accounting.
      fieldMeta.getFeeDistribution:
+        {"description":"Deprecated split of getFee, derived from current staking-module stake weights. Its output labels are swapped relative to StakingRouter.getStakingFeeAggregateDistribution: treasuryFeeBasisPoints holds the staking modules' share and operatorsFeeBasisPoints the treasury's share."}
    }
```

```diff
    contract DepositSecurityModule (eth:0xF573E9E3de1f86B085417ab294f56E7920B4e9Be) [lido/DepositSecurityModule] {
    +++ description: Guardian-based circuit breaker for staking-module deposits. Buffered ETH can only be deposited into a module with attestations of the current deposit root and module nonce from a quorum of guardians, while any single guardian can pause all deposits or unvet node-operator signing keys. The owner configures guardians, quorum and pause parameters and resumes deposits. Version 5 only accepts ERC-1271 guardian contracts and binds every signed message to the signing guardian.
      description:
-        "Guardian-based circuit breaker for legacy staking-module deposits. Guardians can collectively pause deposits if a malicious or stale deposit is observed, while the owner configures guardians and resumes deposits."
+        "Guardian-based circuit breaker for staking-module deposits. Buffered ETH can only be deposited into a module with attestations of the current deposit root and module nonce from a quorum of guardians, while any single guardian can pause all deposits or unvet node-operator signing keys. The owner configures guardians, quorum and pause parameters and resumes deposits. Version 5 only accepts ERC-1271 guardian contracts and binds every signed message to the signing guardian."
    }
```

```diff
    EOA (eth:0xf82D88217C249297C6037BA77CE34b3d8a90ab43) {
    +++ description: None
      receivedPermissions.0.description:
-        "sign deposit-pause intents which can pause staking-module deposits once the configured quorum is met."
+        "attest staking-module deposits (deposits need 4 guardian attestations), and individually pause all deposits or unvet node-operator signing keys in a staking module."
    }
```

Generated with discovered.json: 0x56727b6c8a6b47a049c7289647f244b679289ac8

# Diff at Fri, 25 Sep 2026 12:12:34 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c54798b83fbfc4919dbd395e330e0bc4be5f7f26 block: 1789656139
- current timestamp: 1789656139

## Description

Replace naive config merge with explicit assignment

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789656139 (main branch discovery), not current.

```diff
    contract UpgradeableBeacon (eth:0x5FbE8cEf9CCc56ad245736D3C5bAf82ad54Ca789) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x06A56487494aa080deC7Bf69128EdA9225784553. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x9015f2176294d8a6943fb2e459ac3067d6265a35

# Diff at Mon, 21 Sep 2026 11:24:02 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1789656139
- current timestamp: 1789656139

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789656139 (main branch discovery), not current.

```diff
    contract UpgradeableBeacon (eth:0x5FbE8cEf9CCc56ad245736D3C5bAf82ad54Ca789) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x06A56487494aa080deC7Bf69128EdA9225784553. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xbcbbaa063d78936d5c2187f89f89f86214d35142

# Diff at Thu, 17 Sep 2026 14:45:27 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@15431f7683a0de5d516e42fa21c223b42652e15d block: 1789473742
- current timestamp: 1789656139

## Description

ConsolidationMigrator: 2 more source/target operator pairs allowed through EasyTrack (24 total).

## Watched changes

```diff
    contract ConsolidationMigrator (eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7) [lido/ConsolidationMigrator] {
    +++ description: Coordinates the one-time migration of eligible Curated Module v1 validators into Curated Module v2 through the delayed ConsolidationBus pipeline.
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.22:
+        {"sourceOperatorId":9,"targetOperatorId":3,"submitter":"eth:0x62EFDC587691319357D0518be026f940E4e2843a"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.23:
+        {"sourceOperatorId":7,"targetOperatorId":33,"submitter":"eth:0xa434489C243cb5e38Ca69809a0992B70a8930Bb6"}
    }
```

Generated with discovered.json: 0xefc38e89d331b128b3b43a669c189000a021c2c4

# Diff at Tue, 15 Sep 2026 12:10:43 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a35dcf63dd3a2006e7759c0ac66a3c7d5e615ed9 block: 1788534406
- current timestamp: 1789473742

## Description

The Curated Module v1 -> v2 validator consolidation started: 22 source/target operator pairs were allowed through EasyTrack, each naming the node operator address permitted to submit that pair's consolidation batches to the ConsolidationBus. Config change: submitters are no longer followed into discovery.

## Watched changes

```diff
    contract ConsolidationMigrator (eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7) [lido/ConsolidationMigrator] {
    +++ description: Coordinates the one-time migration of eligible Curated Module v1 validators into Curated Module v2 through the delayed ConsolidationBus pipeline.
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.0:
+        {"sourceOperatorId":4,"targetOperatorId":19,"submitter":"eth:0x987Cc5111389a1f58BC7f678C95f485631205Ec3"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.1:
+        {"sourceOperatorId":29,"targetOperatorId":0,"submitter":"eth:0xcd51df5142156BD92E7A9494Dd2b9362f5078D64"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.2:
+        {"sourceOperatorId":20,"targetOperatorId":29,"submitter":"eth:0xEd95f777FDF439f2bea0B26ed4e37b95a851d131"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.3:
+        {"sourceOperatorId":18,"targetOperatorId":12,"submitter":"eth:0x6d1d325bE40726Ef8c88F009b62d2135d9b38b11"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.4:
+        {"sourceOperatorId":22,"targetOperatorId":22,"submitter":"eth:0x765c6a8f20c842E8C826B0D9425015784F982aFc"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.5:
+        {"sourceOperatorId":14,"targetOperatorId":18,"submitter":"eth:0xd9faE181C6BD5b4CD361b0F08926226a3af274Db"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.6:
+        {"sourceOperatorId":38,"targetOperatorId":34,"submitter":"eth:0xcA6817DAb36850D58375A10c78703CE49d41D25a"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.7:
+        {"sourceOperatorId":24,"targetOperatorId":9,"submitter":"eth:0x8845D7F2Bbfe82249c3B95e378A6eD039Dd953F5"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.8:
+        {"sourceOperatorId":16,"targetOperatorId":2,"submitter":"eth:0x1EC3Cbe8fb1D8019092500CcA2111C158a35bC82"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.9:
+        {"sourceOperatorId":34,"targetOperatorId":10,"submitter":"eth:0x944849824A88ffeA23eF7e53b8A6793D88CE7581"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.10:
+        {"sourceOperatorId":34,"targetOperatorId":11,"submitter":"eth:0x944849824A88ffeA23eF7e53b8A6793D88CE7581"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.11:
+        {"sourceOperatorId":13,"targetOperatorId":16,"submitter":"eth:0xa9995734C3e182aC5FfeFC2a399fb92F971BB1A6"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.12:
+        {"sourceOperatorId":25,"targetOperatorId":8,"submitter":"eth:0xC6AACba3a2dF56169aaA93c2947BF7Cea346fDA5"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.13:
+        {"sourceOperatorId":6,"targetOperatorId":31,"submitter":"eth:0x904A289145b1FE0B672682db895bAde2EB186126"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.14:
+        {"sourceOperatorId":6,"targetOperatorId":32,"submitter":"eth:0x904A289145b1FE0B672682db895bAde2EB186126"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.15:
+        {"sourceOperatorId":23,"targetOperatorId":42,"submitter":"eth:0x98B2D0988c4f69303be834C9d0b5DdacD8257880"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.16:
+        {"sourceOperatorId":26,"targetOperatorId":36,"submitter":"eth:0x29d5a9917A82Dbb77e3362128C425d3a63eE8E6F"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.17:
+        {"sourceOperatorId":15,"targetOperatorId":17,"submitter":"eth:0x5A934D6822a372CFe221C8D2bB02B6DfCd683578"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.18:
+        {"sourceOperatorId":21,"targetOperatorId":6,"submitter":"eth:0xF45C77EadD434612fCD93db978B3E36B0D58eC99"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.19:
+        {"sourceOperatorId":30,"targetOperatorId":27,"submitter":"eth:0x5a8B929EDBf3CE44526465DD2087EC7EFB59A561"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.20:
+        {"sourceOperatorId":30,"targetOperatorId":28,"submitter":"eth:0x5a8B929EDBf3CE44526465DD2087EC7EFB59A561"}
+++ description: Currently allowed source and target operator pairs and their dynamically assigned consolidation submitters.
      values.allowedPairs.21:
+        {"sourceOperatorId":10,"targetOperatorId":44,"submitter":"eth:0x1d8A932E727331a5e4EAB41b565aFDA9A100476B"}
    }
```

Generated with discovered.json: 0x0b810eadde077ea2392ddb811ab0f00804d87238

# Diff at Fri, 04 Sep 2026 15:07:58 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@28702f068bf7b25ad61fbb2f841b9fb3792b78cc block: 1787647851
- current timestamp: 1788534406

## Description

Name Lido committee multisigs and the tiebreaker subcommittees after the Lido multisig registry; show the CircuitBreaker, Finance, DepositSecurityModule and TokenManager permission aggregators as actors in their own right; scope the Agent TRANSFER_ROLE description to ETH and ERC-20

## Watched changes

```diff
    contract Liquid staked Ether 2.0 Token (eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84) [lido/stETH] {
    +++ description: The rebasing stETH token and Lido protocol accounting entrypoint. It accepts stake, accounts for consensus- and execution-layer balances, mints and burns shares, and applies oracle reports. Version 3 adds external stake-backed shares and balance-based validator accounting.
      values.getFeeDistribution.treasuryFeeBasisPoints:
-        3793
+        3783
      values.getFeeDistribution.operatorsFeeBasisPoints:
-        6206
+        6216
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787647851 (main branch discovery), not current.

```diff
    contract ValidatorsExitBusOracle (eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e) [lido/ValidatorsExitBusOracle] {
    +++ description: Receives committee-consensus lists of validators that staking modules must exit and emits the exit requests. SRv3 accounts for the validators' effective-balance weights and key indices when applying per-report and replenishing exit limits.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"trigger full EIP-7002 withdrawals for validator public keys, subject to fees and the global request limit.","role":".withdrawalRequesters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"trigger full EIP-7002 withdrawals for validator public keys, subject to fees and the global request limit.","role":".withdrawalRequesters"}]
    }
```

```diff
    contract ConsolidationGateway (eth:0x17be979344f2c2cC806229a532D92f8742C10462) [lido/ConsolidationGateway] {
    +++ description: Validates validator ownership proofs and submits EIP-7251 consolidation requests through the protocol consolidation-request predeploy. It rate-limits the amount consolidated and preserves its ETH balance across requests.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","description":"spend vault ETH on EIP-7251 validator consolidation requests.","role":".CONSOLIDATION_GATEWAY"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","description":"spend vault ETH on EIP-7251 validator consolidation requests.","role":".CONSOLIDATION_GATEWAY"}]
    }
```

```diff
    contract StVaultsCommittee (eth:0x18A1065c81b0Cc356F1b1C843ddd5E14e4AefffF) [GnosisSafe] {
    +++ description: None
      name:
-        "Safe"
+        "StVaultsCommittee"
    }
```

```diff
    contract VaultHub (eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709) [lido/VaultHub] {
    +++ description: The central registry and lifecycle manager for stVaults connected to Lido. It enforces collateral and risk parameters, tracks vault reports and liabilities, mints and burns stETH shares, settles fees, rebalances unhealthy vaults, and manages bad debt.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4","description":"withdraw ETH and ERC-20 tokens, pause or resume Beacon Chain deposits, request or trigger validator withdrawals, choose the depositor, transfer vault ownership, and irreversibly pin the vault implementation.","role":".owner"},{"permission":"interact","from":"eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428","description":"withdraw ETH and ERC-20 tokens, pause or resume Beacon Chain deposits, request or trigger validator withdrawals, choose the depositor, transfer vault ownership, and irreversibly pin the vault implementation.","role":".owner"},{"permission":"interact","from":"eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711","description":"withdraw ETH and ERC-20 tokens, pause or resume Beacon Chain deposits, request or trigger validator withdrawals, choose the depositor, transfer vault ownership, and irreversibly pin the vault implementation.","role":".owner"},{"permission":"interact","from":"eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37","description":"withdraw ETH and ERC-20 tokens, pause or resume Beacon Chain deposits, request or trigger validator withdrawals, choose the depositor, transfer vault ownership, and irreversibly pin the vault implementation.","role":".owner"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4","description":"withdraw ETH and ERC-20 tokens, pause or resume Beacon Chain deposits, request or trigger validator withdrawals, choose the depositor, transfer vault ownership, and irreversibly pin the vault implementation.","role":".owner"},{"permission":"interact","from":"eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428","description":"withdraw ETH and ERC-20 tokens, pause or resume Beacon Chain deposits, request or trigger validator withdrawals, choose the depositor, transfer vault ownership, and irreversibly pin the vault implementation.","role":".owner"},{"permission":"interact","from":"eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711","description":"withdraw ETH and ERC-20 tokens, pause or resume Beacon Chain deposits, request or trigger validator withdrawals, choose the depositor, transfer vault ownership, and irreversibly pin the vault implementation.","role":".owner"},{"permission":"interact","from":"eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37","description":"withdraw ETH and ERC-20 tokens, pause or resume Beacon Chain deposits, request or trigger validator withdrawals, choose the depositor, transfer vault ownership, and irreversibly pin the vault implementation.","role":".owner"}]
    }
```

```diff
    contract CuratedGate (eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
    }
```

```diff
    contract Core Accounting (eth:0x23ED611be0e1a820978875C0122F92260804cdDf) [lido/CoreAccounting] {
    +++ description: Calculates and applies a complete Lido oracle report: it reconciles validator balances, smooths the rebase, collects vault balances, finalizes withdrawals, burns shares, distributes module rewards, and updates stETH accounting.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"queue stETH shares already held by Burner for cover or non-cover burning.","role":".shareBurnRequesters"},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"notify modules about newly minted staking rewards and advance their reward accounting.","role":".rewardsMintReporters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"queue stETH shares already held by Burner for cover or non-cover burning.","role":".shareBurnRequesters"},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"notify modules about newly minted staking rewards and advance their reward accounting.","role":".rewardsMintReporters"}]
    }
```

```diff
    contract CuratedModuleCommittee (eth:0x2570e0b22AD904501dfB0d49575991ACB801dD91) [GnosisSafe] {
    +++ description: None
      name:
-        "Safe"
+        "CuratedModuleCommittee"
      receivedPermissions.2.description:
-        "maintain a live heartbeat and trigger the assigned protocol contract's one-time emergency pause."
+        "maintain a live heartbeat and trigger a one-time emergency pause of the specific protocol contract assigned to it in the pauser map."
    }
```

```diff
    contract VaultsAdapter (eth:0x28F9Ac198C4E0FA6A9Ad2c2f97CB38F1A3120f27) [lido/VaultsAdapter] {
    +++ description: EasyTrack adapter for stVault administration. The EVMScriptExecutor may change vault fees and jail status, liability targets, socialize bad debt, and force validator exits; a separate trusted caller controls the maximum exit fee and ETH recovery.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"disconnect an unhealthy vault and either socialize its bad debt across other vaults or queue it for internalization as a Lido protocol loss.","role":".badDebtMasters"},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"trigger EIP-7002 withdrawals for validators of connected vaults.","role":".validatorExiters"},{"permission":"interact","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","description":"register node-operator groups, set their aggregate share limits, create or alter vault risk and fee tiers, change confirmation timing, and jail or unjail vaults.","role":".registryManagers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"disconnect an unhealthy vault and either socialize its bad debt across other vaults or queue it for internalization as a Lido protocol loss.","role":".badDebtMasters"},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"trigger EIP-7002 withdrawals for validators of connected vaults.","role":".validatorExiters"},{"permission":"interact","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","description":"register node-operator groups, set their aggregate share limits, create or alter vault risk and fee tiers, change confirmation timing, and jail or unjail vaults.","role":".registryManagers"}]
    }
```

```diff
    contract Voting (eth:0x2e59A20f205bB85a89C53f1936454680651E618e) [lido/Voting] {
    +++ description: Lido DAO's Aragon token voting application. LDO holders vote on executable DAO scripts, with configurable support, quorum, vote duration, and an objection phase.
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"grant or revoke every ValidatorsExitBusOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"pause validator-exit report processing for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"resume validator-exit report processing.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x147f8d3cf3004FAf9Bf94E88B54b6C06De507be9","description":"grant or revoke OracleReportSanityChecker roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x165813A31446a98c84E20Dda8C101BB3C8228e1c","description":"change the minimum asset-lock duration and convert this signalling escrow into a Rage Quit escrow.","role":".DUAL_GOVERNANCE","via":[{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"grant or revoke ConsolidationGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"pause validator consolidation requests for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"resume validator consolidation requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"grant or revoke every VaultHub role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.9:
+        {"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"pause VaultHub operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.10:
+        {"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"resume VaultHub operations.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.11:
+        {"permission":"interact","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021","description":"make arbitrary calls through this executor and transfer its ownership.","role":".owner","via":[{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.19:
+        {"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.20:
+        {"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.21:
+        {"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"resume bond deposits and reward claims.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.22:
+        {"permission":"interact","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.23:
+        {"permission":"interact","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.24:
+        {"permission":"interact","from":"eth:0x3D3ba54D54bbFF40F2Dfa2A8e27bD4dE3dab2951","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.26:
+        {"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent execution permission.","role":".executePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.27:
+        {"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent script-runner permission.","role":".scriptPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.28:
+        {"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"grant or revoke TopUpGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.29:
+        {"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"pause validator top-ups for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.30:
+        {"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"resume validator top-ups.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.31:
+        {"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.32:
+        {"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.33:
+        {"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"resume fee report submission.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.34:
+        {"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.35:
+        {"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.36:
+        {"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"resume bond deposits and reward claims.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.37:
+        {"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"add, activate, deactivate, rename, and change reward addresses of node operators, update penalty settings, and manage signing keys.","role":".nodeOperatorManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.38:
+        {"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the node-operator management permission.","role":".nodeOperatorPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.39:
+        {"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the operator-limit permission.","role":".nodeOperatorLimitPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.40:
+        {"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the signing-key permission.","role":".signingKeyPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.41:
+        {"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the staking-router permission.","role":".stakingRouterPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.43:
+        {"permission":"interact","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","description":"grant or revoke LazyOracle roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.44:
+        {"permission":"interact","from":"eth:0x5FbE8cEf9CCc56ad245736D3C5bAf82ad54Ca789","description":"change the beacon implementation.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.45:
+        {"permission":"interact","from":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7","description":"change pause and heartbeat durations and assign, replace, or remove pausers for supported protocol contracts.","role":".ADMIN","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.46:
+        {"permission":"interact","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.47:
+        {"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.48:
+        {"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.49:
+        {"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"resume validator ejection requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.50:
+        {"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.51:
+        {"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.52:
+        {"permission":"interact","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.53:
+        {"permission":"interact","from":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24","description":"reseal an already paused contract indefinitely or resume a paused contract through this adapter.","role":".governance","via":[{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.55:
+        {"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.56:
+        {"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.57:
+        {"permission":"interact","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","description":"grant or revoke every AccountingOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.58:
+        {"permission":"interact","from":"eth:0x853cc0D5917f49B57B8e9F89e491F5E18919093A","description":"grant, revoke, parameterize, or transfer management of the executor-adder permission.","role":".executorAdderPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.59:
+        {"permission":"interact","from":"eth:0x853cc0D5917f49B57B8e9F89e491F5E18919093A","description":"grant, revoke, parameterize, or transfer management of the registry-manager permission.","role":".registryManagerPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.60:
+        {"permission":"interact","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.61:
+        {"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"grant or revoke every WithdrawalQueue role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.62:
+        {"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"pause new withdrawal requests for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.63:
+        {"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"resume new withdrawal requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.64:
+        {"permission":"interact","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.65:
+        {"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.66:
+        {"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"pause fee report submission for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.67:
+        {"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"resume fee report submission.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.68:
+        {"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.69:
+        {"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.70:
+        {"permission":"interact","from":"eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb","description":"create new Aragon app permissions and assign their initial grantee and manager.","role":".permissionCreators","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.71:
+        {"permission":"interact","from":"eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb","description":"grant, revoke, parameterize, or transfer management of the permission-creator permission.","role":".permissionCreatorManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.72:
+        {"permission":"interact","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.73:
+        {"permission":"interact","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.74:
+        {"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.75:
+        {"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"pause onboarding and curve claims through this gate.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.76:
+        {"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"resume onboarding and curve claims through this gate.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.77:
+        {"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"grant or revoke MetaRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.78:
+        {"permission":"interact","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.79:
+        {"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"change the ETH deposit-reserve target retained in the stETH buffer.","role":".bufferReserveManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.80:
+        {"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the buffer-reserve permission.","role":".bufferReservePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.81:
+        {"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the staking-control permission.","role":".stakingControlPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.82:
+        {"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the staking-pause permission.","role":".stakingPausePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.83:
+        {"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the stETH pause permission.","role":".pausePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.84:
+        {"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the stETH resume permission.","role":".resumePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.85:
+        {"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the node-operator management permission.","role":".nodeOperatorPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.86:
+        {"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the operator-limit permission.","role":".nodeOperatorLimitPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.87:
+        {"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the staking-router permission.","role":".stakingRouterPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.88:
+        {"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.89:
+        {"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"pause onboarding and curve claims through this gate.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.90:
+        {"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"resume onboarding and curve claims through this gate.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.91:
+        {"permission":"interact","from":"eth:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.92:
+        {"permission":"interact","from":"eth:0xb8FFC3Cd6e7Cf5a098A1c92F48009765B24088Dc","description":"grant, revoke, parameterize, or transfer management of the Aragon application-manager permission.","role":".appManagerPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.12.description:
-        "create one-time or recurring DAO payments."
+        "create one-time or recurring DAO payments out of the Agent's assets, within the limits set on the role's ACL parameters."
      receivedPermissions.103:
+        {"permission":"interact","from":"eth:0xbe05d12Fd10919F1881125006523452F6aFF791b","description":"add or remove token-rate observers and transfer or renounce ownership.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.104:
+        {"permission":"interact","from":"eth:0xBF048f2111497B6Df5E062811f5fC422804D4baE","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.105:
+        {"permission":"interact","from":"eth:0xbf05A929c3D7885a6aeAd833a992dA6E5ac23b09","description":"grant or revoke OracleDaemonConfig roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.107:
+        {"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"change Dual Governance configuration, proposer executors, tiebreaker and reseal settings.","role":".adminExecutor","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.109:
+        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.110:
+        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.111:
+        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"resume processing of validator proofs.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.112:
+        {"permission":"interact","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","description":"grant or revoke OperatorGrid roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.113:
+        {"permission":"interact","from":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","description":"change timelock delays and governance, transfer executor ownership, configure emergency protection, or deactivate emergency mode before its timeout.","role":".getAdminExecutor","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.114:
+        {"permission":"interact","from":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","description":"submit, schedule, and cancel timelocked proposals. Execution additionally waits 86400 after scheduling.","role":".getGovernance","via":[{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.115:
+        {"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.116:
+        {"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.117:
+        {"permission":"interact","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","description":"grant or revoke ConsolidationBus roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.118:
+        {"permission":"interact","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.119:
+        {"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"grant or revoke Curated Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.120:
+        {"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.121:
+        {"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"resume the Curated Staking Module.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.122:
+        {"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.123:
+        {"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.124:
+        {"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"resume the Community Staking Module.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.125:
+        {"permission":"interact","from":"eth:0xDBfa0B8A15a503f25224fcA5F84a3853230A715C","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.126:
+        {"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"change the maximum, replenishment rate, and frame duration of the triggerable-withdrawal limit.","role":".exitLimitManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.127:
+        {"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"grant or revoke every TriggerableWithdrawalsGateway role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.128:
+        {"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"pause triggerable withdrawals for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.129:
+        {"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"resume triggerable withdrawals.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.130:
+        {"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.131:
+        {"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"pause validator ejection requests.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.132:
+        {"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"resume validator ejection requests.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.133:
+        {"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"grant or revoke Burner roles and enable migration of excess stETH.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.134:
+        {"permission":"interact","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.139:
+        {"permission":"interact","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.140:
+        {"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"grant or revoke PredepositGuarantee roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.141:
+        {"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"pause predeposit proving and validator-deposit operations for a chosen duration.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.142:
+        {"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"resume predeposit proving and validator-deposit operations.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.143:
+        {"permission":"interact","from":"eth:0xF573E9E3de1f86B085417ab294f56E7920B4e9Be","description":"transfer ownership, configure guardians, quorum and pause parameters, and unpause staking-module deposits.","role":".getOwner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.144:
+        {"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"add or remove committee members, change quorum and voting timelock, or transfer committee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.153:
+        {"permission":"interact","from":"eth:0xF95f069F9AD107938F6ba802a3da87892298610E","description":"appoint or dismiss the relay-list manager, transfer ownership, and recover ERC-20 tokens.","role":".get_owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.154:
+        {"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.155:
+        {"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"pause processing of validator proofs.","role":".pausers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.156:
+        {"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"resume processing of validator proofs.","role":".resumers","via":[{"address":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24"},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.157:
+        {"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"add staking modules, change their fees and status, set deposit and top-up limits, and configure router-wide module parameters.","role":".stakingModuleManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.158:
+        {"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"grant or revoke StakingRouter roles and administer the router's privileged operations.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.160:
+        {"permission":"interact","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.161:
+        {"permission":"upgrade","from":"eth:0x004aFb7DAA7dEA20EbAaB75c9F4892C879FaCCe0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.162:
+        {"permission":"upgrade","from":"eth:0x06cd61045f958A209a0f8D746e103eCc625f4193","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.163:
+        {"permission":"upgrade","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.164:
+        {"permission":"upgrade","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.165:
+        {"permission":"upgrade","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.166:
+        {"permission":"upgrade","from":"eth:0x23ED611be0e1a820978875C0122F92260804cdDf","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.167:
+        {"permission":"upgrade","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.168:
+        {"permission":"upgrade","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.169:
+        {"permission":"upgrade","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.170:
+        {"permission":"upgrade","from":"eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.171:
+        {"permission":"upgrade","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.172:
+        {"permission":"upgrade","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.173:
+        {"permission":"upgrade","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.174:
+        {"permission":"upgrade","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.175:
+        {"permission":"upgrade","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.176:
+        {"permission":"upgrade","from":"eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.177:
+        {"permission":"upgrade","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.178:
+        {"permission":"upgrade","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.179:
+        {"permission":"upgrade","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.180:
+        {"permission":"upgrade","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.181:
+        {"permission":"upgrade","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.182:
+        {"permission":"upgrade","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.183:
+        {"permission":"upgrade","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.184:
+        {"permission":"upgrade","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.185:
+        {"permission":"upgrade","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.186:
+        {"permission":"upgrade","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.187:
+        {"permission":"upgrade","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.188:
+        {"permission":"upgrade","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.189:
+        {"permission":"upgrade","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.190:
+        {"permission":"upgrade","from":"eth:0xC1d0b3DE6792Bf6b4b37EccdcC24e45978Cfd2Eb","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.191:
+        {"permission":"upgrade","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.192:
+        {"permission":"upgrade","from":"eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.193:
+        {"permission":"upgrade","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.194:
+        {"permission":"upgrade","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.195:
+        {"permission":"upgrade","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.196:
+        {"permission":"upgrade","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.197:
+        {"permission":"upgrade","from":"eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.198:
+        {"permission":"upgrade","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.199:
+        {"permission":"upgrade","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.200:
+        {"permission":"upgrade","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.201:
+        {"permission":"upgrade","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.202:
+        {"permission":"upgrade","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      receivedPermissions.203:
+        {"permission":"upgrade","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"},{"address":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200},{"address":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E"}]}
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","role":".proposers"}]
    }
```

```diff
    contract Accounting (eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6) [lido/Accounting] {
    +++ description: Manages node-operator bonds for a permissionless staking module. It accepts ETH, stETH and wstETH bonds, applies bond curves, locks or penalizes bond, and lets eligible node-operator addresses claim rewards after the module's fee distribution.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"transfer their own stETH to Burner and queue its shares for cover or non-cover burning.","role":".selfBurnRequesters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"transfer their own stETH to Burner and queue its shares for cover or non-cover burning.","role":".selfBurnRequesters"}]
    }
```

```diff
    contract CuratedGate (eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
    }
```

```diff
    contract TiebreakerBuildersSubcommittee (eth:0x3D3ba54D54bbFF40F2Dfa2A8e27bD4dE3dab2951) [lido/TiebreakerSubCommittee] {
    +++ description: A tiebreaker subcommittee whose members reach quorum on a proposal before forwarding it to the top-level tiebreaker committee.
      name:
-        "TiebreakerSubCommittee"
+        "TiebreakerBuildersSubcommittee"
    }
```

```diff
-   Status: DELETED
    reference FeedRegistry (eth:0x47Fb2585D2C56Fe188D0E6ec628a38b74fCeeeDf)
    +++ description: None
```

```diff
    contract FeeOracle (eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB) [lido/FeeOracle] {
    +++ description: Receives committee-consensus reports containing a staking module's reward-distribution Merkle root and forwards them to FeeDistributor and ValidatorStrikes.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","description":"replace the validator-strikes Merkle root and its content identifier through an oracle report.","role":".ORACLE"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","description":"replace the validator-strikes Merkle root and its content identifier through an oracle report.","role":".ORACLE"}]
    }
```

```diff
    contract Accounting (eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da) [lido/Accounting] {
    +++ description: Manages node-operator bonds for a permissionless staking module. It accepts ETH, stETH and wstETH bonds, applies bond curves, locks or penalizes bond, and lets eligible node-operator addresses claim rewards after the module's fee distribution.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"transfer their own stETH to Burner and queue its shares for cover or non-cover burning.","role":".selfBurnRequesters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"transfer their own stETH to Burner and queue its shares for cover or non-cover burning.","role":".selfBurnRequesters"}]
    }
```

```diff
    contract CuratedGate (eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
    }
```

```diff
    contract Ejector (eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5) [lido/Ejector] {
    +++ description: Submits triggerable full-withdrawal requests for validators. Node operators may voluntarily eject their own validators, while ValidatorStrikes can eject validators for poor performance.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"trigger full EIP-7002 withdrawals for validator public keys, subject to fees and the global request limit.","role":".withdrawalRequesters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"trigger full EIP-7002 withdrawals for validator public keys, subject to fees and the global request limit.","role":".withdrawalRequesters"}]
    }
```

```diff
    contract EmergencyBrakesEthereum (eth:0x73b047fe6337183A454c5217241D780a932777bD) [GnosisSafe] {
    +++ description: None
      name:
-        "Lido Multisig 1"
+        "EmergencyBrakesEthereum"
    }
```

```diff
    contract CuratedGate (eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
    }
```

```diff
    contract ResealManager (eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24) [lido/ResealManager] {
    +++ description: Adapter that lets the governance configured in the EmergencyProtectedTimelock indefinitely extend an existing pause or resume a supported sealable contract.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"pause validator-exit report processing for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"resume validator-exit report processing.","role":".resumers"},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"pause validator consolidation requests for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"resume validator consolidation requests.","role":".resumers"},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"pause VaultHub operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"resume VaultHub operations.","role":".resumers"},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"resume bond deposits and reward claims.","role":".resumers"},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"pause validator top-ups for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"resume validator top-ups.","role":".resumers"},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"pause fee report submission for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"resume fee report submission.","role":".resumers"},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"resume bond deposits and reward claims.","role":".resumers"},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"pause validator ejection requests.","role":".pausers"},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"resume validator ejection requests.","role":".resumers"},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"pause new withdrawal requests for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"resume new withdrawal requests.","role":".resumers"},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"pause fee report submission for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"resume fee report submission.","role":".resumers"},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"pause onboarding and curve claims through this gate.","role":".pausers"},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"resume onboarding and curve claims through this gate.","role":".resumers"},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"pause onboarding and curve claims through this gate.","role":".pausers"},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"resume onboarding and curve claims through this gate.","role":".resumers"},{"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"pause processing of validator proofs.","role":".pausers"},{"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"resume processing of validator proofs.","role":".resumers"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"resume the Curated Staking Module.","role":".resumers"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"resume the Community Staking Module.","role":".resumers"},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"pause triggerable withdrawals for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"resume triggerable withdrawals.","role":".resumers"},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"pause validator ejection requests.","role":".pausers"},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"resume validator ejection requests.","role":".resumers"},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"pause predeposit proving and validator-deposit operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"resume predeposit proving and validator-deposit operations.","role":".resumers"},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"pause processing of validator proofs.","role":".pausers"},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"resume processing of validator proofs.","role":".resumers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"pause validator-exit report processing for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"resume validator-exit report processing.","role":".resumers"},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"pause validator consolidation requests for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"resume validator consolidation requests.","role":".resumers"},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"pause VaultHub operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"resume VaultHub operations.","role":".resumers"},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"resume bond deposits and reward claims.","role":".resumers"},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"pause validator top-ups for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"resume validator top-ups.","role":".resumers"},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"pause fee report submission for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"resume fee report submission.","role":".resumers"},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"pause bond deposits and reward claims for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"resume bond deposits and reward claims.","role":".resumers"},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"pause validator ejection requests.","role":".pausers"},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"resume validator ejection requests.","role":".resumers"},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"pause new withdrawal requests for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"resume new withdrawal requests.","role":".resumers"},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"pause fee report submission for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"resume fee report submission.","role":".resumers"},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"pause onboarding and curve claims through this gate.","role":".pausers"},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"resume onboarding and curve claims through this gate.","role":".resumers"},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"pause onboarding and curve claims through this gate.","role":".pausers"},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"resume onboarding and curve claims through this gate.","role":".resumers"},{"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"pause processing of validator proofs.","role":".pausers"},{"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"resume processing of validator proofs.","role":".resumers"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"resume the Curated Staking Module.","role":".resumers"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"pause module deposits and operator-management operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"resume the Community Staking Module.","role":".resumers"},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"pause triggerable withdrawals for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"resume triggerable withdrawals.","role":".resumers"},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"pause validator ejection requests.","role":".pausers"},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"resume validator ejection requests.","role":".resumers"},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"pause predeposit proving and validator-deposit operations for a chosen duration.","role":".pausers"},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"resume predeposit proving and validator-deposit operations.","role":".resumers"},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"pause processing of validator proofs.","role":".pausers"},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"resume processing of validator proofs.","role":".resumers"}]
    }
```

```diff
-   Status: DELETED
    reference Chainlink_ETH_USD_Aggregator (eth:0x7d4E742018fb52E48b08BE73d041C18B21de6Fb5)
    +++ description: None
```

```diff
    contract AccountingOracle (eth:0x852deD011285fe67063a08005c71a85690503Cee) [lido/AccountingOracle] {
    +++ description: Receives committee-consensus reports of Lido's Beacon Chain balances, validator state, withdrawals, and staking-module accounting data, then drives the stETH accounting rebase and related protocol updates.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x23ED611be0e1a820978875C0122F92260804cdDf","description":"apply an oracle report and its resulting stETH rebase, withdrawals, burns, fee minting, and staking-module accounting updates.","role":".accountingOracle"},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"update bunker-mode status and the withdrawal queue's latest oracle-report timestamp.","role":".oracleReporters"},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"report exited-validator counts and balances for staking modules and node operators.","role":".exitedValidatorReporters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x23ED611be0e1a820978875C0122F92260804cdDf","description":"apply an oracle report and its resulting stETH rebase, withdrawals, burns, fee minting, and staking-module accounting updates.","role":".accountingOracle"},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"update bunker-mode status and the withdrawal queue's latest oracle-report timestamp.","role":".oracleReporters"},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"report exited-validator counts and balances for staking modules and node operators.","role":".exitedValidatorReporters"}]
    }
```

```diff
    contract CuratedGate (eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
    }
```

```diff
    contract CircuitBreakerCommittee (eth:0x8772E3a2D86B9347A2688f9bc1808A6d8917760C) [GnosisSafe] {
    +++ description: None
      name:
-        "GnosisSafe"
+        "CircuitBreakerCommittee"
      receivedPermissions.0.description:
-        "maintain a live heartbeat and trigger the assigned protocol contract's one-time emergency pause."
+        "maintain a live heartbeat and trigger a one-time emergency pause of the specific protocol contract assigned to it in the pauser map."
    }
```

```diff
    contract DualGovernanceEmergencyActivationCommittee (eth:0x8B7854488Fde088d686Ea672B6ba1A5242515f45) [GnosisSafe] {
    +++ description: None
      name:
-        "Safe"
+        "DualGovernanceEmergencyActivationCommittee"
    }
```

```diff
    contract CuratedGate (eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
    }
```

```diff
    contract P2P (eth:0x8ed4dfd3A610CCF1FB45e797bf5D8e0f93084F22) [GnosisSafe] {
    +++ description: None
      name:
-        "Safe"
+        "P2P"
    }
```

```diff
    contract FeeOracle (eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5) [lido/FeeOracle] {
    +++ description: Receives committee-consensus reports containing a staking module's reward-distribution Merkle root and forwards them to FeeDistributor and ValidatorStrikes.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","description":"replace the validator-strikes Merkle root and its content identifier through an oracle report.","role":".ORACLE"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","description":"replace the validator-strikes Merkle root and its content identifier through an oracle report.","role":".ORACLE"}]
    }
```

```diff
    contract ConsolidationMigrator (eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7) [lido/ConsolidationMigrator] {
    +++ description: Coordinates the one-time migration of eligible Curated Module v1 validators into Curated Module v2 through the delayed ConsolidationBus pipeline.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","description":"publish validator consolidation batches to the delayed queue.","role":".publishers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","description":"publish validator consolidation batches to the delayed queue.","role":".publishers"}]
    }
```

```diff
    contract VettedGate (eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8) [lido/VettedGate] {
    +++ description: Merkle-gated node-operator onboarding contract. Eligible addresses can create an operator using the configured bond curve, or an existing operator owner can consume a proof to claim that curve.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"create node operators on behalf of other addresses.","role":".nodeOperatorCreators"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"create node operators on behalf of other addresses.","role":".nodeOperatorCreators"}]
    }
```

```diff
    contract ValidatorStrikes (eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f) [lido/ValidatorStrikes] {
    +++ description: Stores the oracle-provided Merkle root of validator performance strikes. Proven strike data can cause a poor-performing validator to be ejected and penalized.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x06cd61045f958A209a0f8D746e103eCc625f4193","description":"record the configured poor-performance penalty for a validator.","role":".STRIKES"},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"request the full withdrawal of a validator identified as a poor performer.","role":".STRIKES"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x06cd61045f958A209a0f8D746e103eCc625f4193","description":"record the configured poor-performance penalty for a validator.","role":".STRIKES"},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"request the full withdrawal of a validator identified as a poor performer.","role":".STRIKES"}]
    }
```

```diff
    contract Liquid staked Ether 2.0 Token (eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84) [lido/stETH] {
    +++ description: The rebasing stETH token and Lido protocol accounting entrypoint. It accepts stake, accounts for consensus- and execution-layer balances, mints and burns shares, and applies oracle reports. Version 3 adds external stake-backed shares and balance-based validator accounting.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x388C818CA8B9251b393131C08a736A67ccB19297","description":"withdraw accumulated ETH rewards into the stETH accounting buffer.","role":".LIDO"},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"finalize queued withdrawal requests using supplied ETH and a chosen maximum stETH share rate.","role":".finalizers"},{"permission":"interact","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","description":"withdraw accumulated consensus-layer withdrawals into the stETH accounting buffer.","role":".LIDO"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x388C818CA8B9251b393131C08a736A67ccB19297","description":"withdraw accumulated ETH rewards into the stETH accounting buffer.","role":".LIDO"},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"finalize queued withdrawal requests using supplied ETH and a chosen maximum stETH share rate.","role":".finalizers"},{"permission":"interact","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","description":"withdraw accumulated consensus-layer withdrawals into the stETH accounting buffer.","role":".LIDO"}]
    }
```

```diff
    contract VettedGate (eth:0xB314D4A76C457c93150d308787939063F4Cc67E0) [lido/VettedGate] {
    +++ description: Merkle-gated node-operator onboarding contract. Eligible addresses can create an operator using the configured bond curve, or an existing operator owner can consume a proof to claim that curve.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"create node operators on behalf of other addresses.","role":".nodeOperatorCreators"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"create node operators on behalf of other addresses.","role":".nodeOperatorCreators"}]
    }
```

```diff
    contract PermissionlessGate (eth:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8) [lido/PermissionlessGate] {
    +++ description: Permissionless Community Staking Module onboarding contract. Any address can create a node operator using its fixed bond curve by depositing ETH, stETH or wstETH.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"create node operators on behalf of other addresses.","role":".nodeOperatorCreators"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"create node operators on behalf of other addresses.","role":".nodeOperatorCreators"}]
    }
```

```diff
    contract Finance (eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86) [lido/Finance] {
    +++ description: Lido DAO's Aragon Finance application. ACL roles create and execute one-time or recurring treasury payments and change their budgets, recipients, amounts and accounting period.
      receivedPermissions.0.description:
-        "transfer ETH, ERC-20, ERC-721, ERC-1155 and EtherToken assets held by the Agent."
+        "transfer ETH and ERC-20 tokens held by the Agent."
    }
```

```diff
    contract ValidatorExitDelayVerifier (eth:0xbDb567672c867DB533119C2dcD4FB9d8b44EC82f) [lido/ValidatorExitDelayVerifier] {
    +++ description: Permissionless EIP-4788 proof verifier that detects validators which remained active after a ValidatorExitBus exit request and reports their exit delay to the StakingRouter.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"report that validator exits have been requested and update the module's exit state.","role":".validatorExitingStatusReporters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"report that validator exits have been requested and update the module's exit state.","role":".validatorExitingStatusReporters"}]
    }
```

```diff
    contract TiebreakerEthereumEcosystemSubcommittee (eth:0xBF048f2111497B6Df5E062811f5fC422804D4baE) [lido/TiebreakerSubCommittee] {
    +++ description: A tiebreaker subcommittee whose members reach quorum on a proposal before forwarding it to the top-level tiebreaker committee.
      name:
-        "TiebreakerSubCommittee"
+        "TiebreakerEthereumEcosystemSubcommittee"
    }
```

```diff
    contract DualGovernance (eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E) [lido/DualGovernance] {
    +++ description: Lido Dual Governance state machine. Registered proposers submit calls through an associated executor, while stETH, wstETH and unstETH holders can lock assets in an escrow to delay or stop governance execution and enter Rage Quit.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x165813A31446a98c84E20Dda8C101BB3C8228e1c","description":"change the minimum asset-lock duration and convert this signalling escrow into a Rage Quit escrow.","role":".DUAL_GOVERNANCE"},{"permission":"interact","from":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24","description":"reseal an already paused contract indefinitely or resume a paused contract through this adapter.","role":".governance"},{"permission":"interact","from":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","description":"submit, schedule, and cancel timelocked proposals.","role":".getGovernance"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24","role":".governance"},{"permission":"act","from":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","delay":259200,"role":".getGovernance"},{"permission":"interact","from":"eth:0x165813A31446a98c84E20Dda8C101BB3C8228e1c","description":"change the minimum asset-lock duration and convert this signalling escrow into a Rage Quit escrow.","role":".DUAL_GOVERNANCE"},{"permission":"interact","from":"eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24","description":"reseal an already paused contract indefinitely or resume a paused contract through this adapter.","role":".governance"},{"permission":"interact","from":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","description":"submit, schedule, and cancel timelocked proposals. Execution additionally waits 86400 after scheduling.","role":".getGovernance"}]
    }
```

```diff
    contract Community Staking Module Verifier (eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3) [lido/CSVerifier] {
    +++ description: Permissionless beacon-state proof verifier for a Community Staking Module. Valid proofs report validator balances, withdrawals and slashing to the connected module.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"report normally withdrawn validators for node operators.","role":".regularWithdrawalReporters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"report validator balances, slashing, withdrawal, and exit-delay evidence used for operator accounting and penalties.","role":".verifiers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"report normally withdrawn validators for node operators.","role":".regularWithdrawalReporters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"report validator balances, slashing, withdrawal, and exit-delay evidence used for operator accounting and penalties.","role":".verifiers"}]
    }
```

```diff
    contract CommunityStakingModuleCommittee (eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f) [GnosisSafe] {
    +++ description: None
      name:
-        "GnosisSafe"
+        "CommunityStakingModuleCommittee"
      receivedPermissions.1.description:
-        "maintain a live heartbeat and trigger the assigned protocol contract's one-time emergency pause."
+        "maintain a live heartbeat and trigger a one-time emergency pause of the specific protocol contract assigned to it in the pauser map."
    }
```

```diff
    contract DualGovernanceEmergencyExecutionCommittee (eth:0xC7792b3F2B399bB0EdF53fECDceCeB97FBEB18AF) [GnosisSafe] {
    +++ description: None
      name:
-        "Safe"
+        "DualGovernanceEmergencyExecutionCommittee"
    }
```

```diff
    contract EmergencyProtectedTimelock (eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316) [lido/EmergencyProtectedTimelock] {
    +++ description: Timelock used by Dual Governance. Governance submits and schedules batches, anyone may execute a ready batch, and time-bounded emergency committees can activate emergency mode and execute already submitted proposals without the ordinary schedule delay.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"grant or revoke every ValidatorsExitBusOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x147f8d3cf3004FAf9Bf94E88B54b6C06De507be9","description":"grant or revoke OracleReportSanityChecker roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"grant or revoke ConsolidationGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"grant or revoke every VaultHub role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021","description":"make arbitrary calls through this executor and transfer its ownership.","role":".owner"},{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x3D3ba54D54bbFF40F2Dfa2A8e27bD4dE3dab2951","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent execution permission.","role":".executePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c","description":"grant, revoke, parameterize, or transfer management of the Agent script-runner permission.","role":".scriptPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"grant or revoke TopUpGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"add, activate, deactivate, rename, and change reward addresses of node operators, update penalty settings, and manage signing keys.","role":".nodeOperatorManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the node-operator management permission.","role":".nodeOperatorPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the operator-limit permission.","role":".nodeOperatorLimitPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the signing-key permission.","role":".signingKeyPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"grant, revoke, parameterize, or transfer management of the staking-router permission.","role":".stakingRouterPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","description":"grant or revoke LazyOracle roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x5FbE8cEf9CCc56ad245736D3C5bAf82ad54Ca789","description":"change the beacon implementation.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7","description":"change pause and heartbeat durations and assign, replace, or remove pausers for supported protocol contracts.","role":".ADMIN","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","description":"grant or revoke every AccountingOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x853cc0D5917f49B57B8e9F89e491F5E18919093A","description":"grant, revoke, parameterize, or transfer management of the executor-adder permission.","role":".executorAdderPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x853cc0D5917f49B57B8e9F89e491F5E18919093A","description":"grant, revoke, parameterize, or transfer management of the registry-manager permission.","role":".registryManagerPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"grant or revoke every WithdrawalQueue role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb","description":"create new Aragon app permissions and assign their initial grantee and manager.","role":".permissionCreators","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb","description":"grant, revoke, parameterize, or transfer management of the permission-creator permission.","role":".permissionCreatorManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"grant or revoke MetaRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"change the ETH deposit-reserve target retained in the stETH buffer.","role":".bufferReserveManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the buffer-reserve permission.","role":".bufferReservePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the staking-control permission.","role":".stakingControlPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the staking-pause permission.","role":".stakingPausePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the stETH pause permission.","role":".pausePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","description":"grant, revoke, parameterize, or transfer management of the stETH resume permission.","role":".resumePermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the node-operator management permission.","role":".nodeOperatorPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the operator-limit permission.","role":".nodeOperatorLimitPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"grant, revoke, parameterize, or transfer management of the staking-router permission.","role":".stakingRouterPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xb8FFC3Cd6e7Cf5a098A1c92F48009765B24088Dc","description":"grant, revoke, parameterize, or transfer management of the Aragon application-manager permission.","role":".appManagerPermissionManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xbe05d12Fd10919F1881125006523452F6aFF791b","description":"add or remove token-rate observers and transfer or renounce ownership.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xBF048f2111497B6Df5E062811f5fC422804D4baE","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xbf05A929c3D7885a6aeAd833a992dA6E5ac23b09","description":"grant or revoke OracleDaemonConfig roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E","description":"change Dual Governance configuration, proposer executors, tiebreaker and reseal settings.","role":".adminExecutor","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","description":"grant or revoke OperatorGrid roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316","description":"change timelock delays and governance, transfer executor ownership, configure emergency protection, or deactivate emergency mode before its timeout.","role":".getAdminExecutor","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"add or remove oracle committee members and change the report quorum.","role":".memberAndQuorumManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","description":"grant or revoke ConsolidationBus roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"grant or revoke Curated Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xDBfa0B8A15a503f25224fcA5F84a3853230A715C","description":"add or remove subcommittee members, change quorum and voting timelock, or transfer subcommittee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"change the maximum, replenishment rate, and frame duration of the triggerable-withdrawal limit.","role":".exitLimitManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"grant or revoke every TriggerableWithdrawalsGateway role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"grant or revoke Burner roles and enable migration of excess stETH.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"grant or revoke PredepositGuarantee roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xF573E9E3de1f86B085417ab294f56E7920B4e9Be","description":"transfer ownership, configure guardians, quorum and pause parameters, and unpause staking-module deposits.","role":".getOwner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5","description":"add or remove committee members, change quorum and voting timelock, or transfer committee ownership.","role":".owner","via":[{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xF95f069F9AD107938F6ba802a3da87892298610E","description":"appoint or dismiss the relay-list manager, transfer ownership, and recover ERC-20 tokens.","role":".get_owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"add staking modules, change their fees and status, set deposit and top-up limits, and configure router-wide module parameters.","role":".stakingModuleManagers","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"grant or revoke StakingRouter roles and administer the router's privileged operations.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"interact","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x004aFb7DAA7dEA20EbAaB75c9F4892C879FaCCe0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x06cd61045f958A209a0f8D746e103eCc625f4193","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x23ED611be0e1a820978875C0122F92260804cdDf","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xC1d0b3DE6792Bf6b4b37EccdcC24e45978Cfd2Eb","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]},{"permission":"upgrade","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","role":"admin","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}]
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021","description":"make arbitrary calls through this executor and transfer its ownership.","role":".owner"}
    }
```

```diff
    contract ConsolidationBus (eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8) [lido/ConsolidationBus] {
    +++ description: Queues validator consolidation batches and, after an execution delay, forwards proven EIP-7251 requests to ConsolidationGateway.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"submit consolidation requests after proving control of the source and target validators.","role":".consolidationRequesters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"submit consolidation requests after proving control of the source and target validators.","role":".consolidationRequesters"}]
    }
```

```diff
    contract CuratedModule (eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1) [lido/CuratedModule] {
    +++ description: The permissioned Curated Staking Module. It manages approved node operators and validator keys, accepts deposits and top-ups from the StakingRouter, and processes validator lifecycle reports and penalties.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x004aFb7DAA7dEA20EbAaB75c9F4892C879FaCCe0","description":"record validator exit-delay and triggerable-withdrawal fees and query whether an exit-delay penalty applies.","role":".MODULE"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x004aFb7DAA7dEA20EbAaB75c9F4892C879FaCCe0","description":"record validator exit-delay and triggerable-withdrawal fees and query whether an exit-delay penalty applies.","role":".MODULE"}]
    }
```

```diff
    contract CSModule (eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F) [lido/CSModule] {
    +++ description: Lido's permissionless Community Staking Module. It manages node operators and validator keys, accepts router deposits and top-ups, processes validator exits, and applies bond-backed penalties.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x06cd61045f958A209a0f8D746e103eCc625f4193","description":"record validator exit-delay and triggerable-withdrawal fees and query whether an exit-delay penalty applies.","role":".MODULE"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x06cd61045f958A209a0f8D746e103eCc625f4193","description":"record validator exit-delay and triggerable-withdrawal fees and query whether an exit-delay penalty applies.","role":".MODULE"}]
    }
```

```diff
    contract TiebreakerNodeOperatorsSubcommittee (eth:0xDBfa0B8A15a503f25224fcA5F84a3853230A715C) [lido/TiebreakerSubCommittee] {
    +++ description: A tiebreaker subcommittee whose members reach quorum on a proposal before forwarding it to the top-level tiebreaker committee.
      name:
-        "TiebreakerSubCommittee"
+        "TiebreakerNodeOperatorsSubcommittee"
    }
```

```diff
    contract TriggerableWithdrawalsGateway (eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B) [lido/TriggerableWithdrawalsGateway] {
    +++ description: The permissioned entrypoint for full EIP-7002 validator withdrawals. It charges the current request fee, applies a replenishing global exit limit, forwards requests to WithdrawalVault, and notifies StakingRouter.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","description":"spend vault ETH on EIP-7002 validator withdrawal requests.","role":".TRIGGERABLE_WITHDRAWALS_GATEWAY"},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"report that triggerable validator withdrawals have been submitted.","role":".validatorExitTriggerReporters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f","description":"spend vault ETH on EIP-7002 validator withdrawal requests.","role":".TRIGGERABLE_WITHDRAWALS_GATEWAY"},{"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"report that triggerable validator withdrawals have been submitted.","role":".validatorExitTriggerReporters"}]
    }
```

```diff
    contract Ejector (eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E) [lido/Ejector] {
    +++ description: Submits triggerable full-withdrawal requests for validators. Node operators may voluntarily eject their own validators, while ValidatorStrikes can eject validators for poor performance.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"trigger full EIP-7002 withdrawals for validator public keys, subject to fees and the global request limit.","role":".withdrawalRequesters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"trigger full EIP-7002 withdrawals for validator public keys, subject to fees and the global request limit.","role":".withdrawalRequesters"}]
    }
```

```diff
    contract CuratedGate (eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"assign a bond curve to an individual node operator.","role":".bondCurveSetters"},{"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"set a node operator's metadata and group assignments.","role":".operatorInfoSetters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"create curated node operators.","role":".nodeOperatorCreators"}]
    }
```

```diff
    contract EasyTrack (eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea) [lido/EasyTrack] {
    +++ description: Optimistic Lido DAO motion system. Approved factories restrict the target and selector of each motion; LDO holders can object, and an unobstructed motion is executed through the EVMScriptExecutor after its delay.
      receivedPermissions.2.description:
-        "change stVault fees and jail status, set liability targets, socialize bad debt, and force validator exits through this adapter."
+        "change stVault fees and jail status, set liability targets, socialize bad debt between connected vaults, and force validator exits of vaults with an obligations shortfall, through this adapter's fixed function surface."
      receivedPermissions.18.description:
-        "create one-time or recurring DAO payments."
+        "create one-time or recurring DAO payments out of the Agent's assets, within the limits set on the role's ACL parameters."
    }
```

```diff
    contract ValidatorStrikes (eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db) [lido/ValidatorStrikes] {
    +++ description: Stores the oracle-provided Merkle root of validator performance strikes. Proven strike data can cause a poor-performing validator to be ejected and penalized.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x004aFb7DAA7dEA20EbAaB75c9F4892C879FaCCe0","description":"record the configured poor-performance penalty for a validator.","role":".STRIKES"},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"request the full withdrawal of a validator identified as a poor performer.","role":".STRIKES"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x004aFb7DAA7dEA20EbAaB75c9F4892C879FaCCe0","description":"record the configured poor-performance penalty for a validator.","role":".STRIKES"},{"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"request the full withdrawal of a validator identified as a poor performer.","role":".STRIKES"}]
    }
```

```diff
    contract PredepositGuarantee (eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3) [lido/PredepositGuarantee] {
    +++ description: Protects StakingVault deposits by proving validator withdrawal credentials and requiring an initial predeposit before the remaining validator deposit is sent.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4","description":"stage or unstage vault ETH and deposit it to validator keys on the Beacon Chain.","role":".depositor"},{"permission":"interact","from":"eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428","description":"stage or unstage vault ETH and deposit it to validator keys on the Beacon Chain.","role":".depositor"},{"permission":"interact","from":"eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711","description":"stage or unstage vault ETH and deposit it to validator keys on the Beacon Chain.","role":".depositor"},{"permission":"interact","from":"eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37","description":"stage or unstage vault ETH and deposit it to validator keys on the Beacon Chain.","role":".depositor"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4","description":"stage or unstage vault ETH and deposit it to validator keys on the Beacon Chain.","role":".depositor"},{"permission":"interact","from":"eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428","description":"stage or unstage vault ETH and deposit it to validator keys on the Beacon Chain.","role":".depositor"},{"permission":"interact","from":"eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711","description":"stage or unstage vault ETH and deposit it to validator keys on the Beacon Chain.","role":".depositor"},{"permission":"interact","from":"eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37","description":"stage or unstage vault ETH and deposit it to validator keys on the Beacon Chain.","role":".depositor"}]
    }
```

```diff
    contract GatewayFM (eth:0xf8Bfa395744Cb25fa4368Ffe2344Dc35546092d9) [GnosisSafe] {
    +++ description: None
      name:
-        "Safe"
+        "GatewayFM"
    }
```

```diff
    contract Community Staking Module Verifier (eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba) [lido/CSVerifier] {
    +++ description: Permissionless beacon-state proof verifier for a Community Staking Module. Valid proofs report validator balances, withdrawals and slashing to the connected module.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"report normally withdrawn validators for node operators.","role":".regularWithdrawalReporters"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"report validator balances, slashing, withdrawal, and exit-delay evidence used for operator accounting and penalties.","role":".verifiers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"report normally withdrawn validators for node operators.","role":".regularWithdrawalReporters"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"report validator balances, slashing, withdrawal, and exit-delay evidence used for operator accounting and penalties.","role":".verifiers"}]
    }
```

```diff
    contract StakingRouter (eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999) [lido/StakingRouter] {
    +++ description: Coordinates Lido staking modules, allocates deposits and top-ups, tracks validator balances and exit states, and distributes staking rewards. Version 3 uses validator balances instead of validator counts and supports EIP-7251 compounding validators.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"obtain deposit data, update validator and target limits, report exited validators, and finalize rewards.","role":".stakingRouters"},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"obtain deposit data, update validator and target limits, report exited validators, and finalize rewards.","role":".stakingRouters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"submit validator deposits and top-ups, update validator and target limits, and finalize reward accounting.","role":".stakingRouters"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"submit validator deposits and top-ups, update validator and target limits, and finalize reward accounting.","role":".stakingRouters"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5","description":"obtain deposit data, update validator and target limits, report exited validators, and finalize rewards.","role":".stakingRouters"},{"permission":"interact","from":"eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433","description":"obtain deposit data, update validator and target limits, report exited validators, and finalize rewards.","role":".stakingRouters"},{"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"submit validator deposits and top-ups, update validator and target limits, and finalize reward accounting.","role":".stakingRouters"},{"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"submit validator deposits and top-ups, update validator and target limits, and finalize reward accounting.","role":".stakingRouters"}]
    }
```

```diff
    contract EVMScriptExecutor (eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977) [lido/EVMScriptExecutor] {
    +++ description: EasyTrack execution adapter. It executes the Aragon CallsScript produced by an approved EasyTrack motion, making downstream calls from this contract's address.
      directlyReceivedPermissions.2.description:
-        "change stVault fees and jail status, set liability targets, socialize bad debt, and force validator exits through this adapter."
+        "change stVault fees and jail status, set liability targets, socialize bad debt between connected vaults, and force validator exits of vaults with an obligations shortfall, through this adapter's fixed function surface."
      directlyReceivedPermissions.18.description:
-        "create one-time or recurring DAO payments."
+        "create one-time or recurring DAO payments out of the Agent's assets, within the limits set on the role's ACL parameters."
    }
```

```diff
    contract ResealCommittee (eth:0xFFe21561251c49AdccFad065C94Fb4931dF49081) [GnosisSafe] {
    +++ description: None
      name:
-        "Safe"
+        "ResealCommittee"
    }
```

Generated with discovered.json: 0x9c2092be071b3160b1f9bffb89770161666c87b3

# Diff at Thu, 27 Aug 2026 08:52:49 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fe0597dfc044814c2211715fa77b5f9f3ec22e2a block: 1787647851
- current timestamp: 1787647851

## Description

Add HIGH severity to beacon implementation in global/UpgradeableBeacon template (no value changes).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787647851 (main branch discovery), not current.

```diff
    contract UpgradeableBeacon (eth:0x5FbE8cEf9CCc56ad245736D3C5bAf82ad54Ca789) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x06A56487494aa080deC7Bf69128EdA9225784553. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta:
+        {"implementation":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x3f5b8243564c5c64e9b76cb3606e26ecfcb87233

# Diff at Tue, 25 Aug 2026 08:54:24 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@afee435bc99a79b6a7bbb46fd9865fb0e8b74e89 block: 1787227248
- current timestamp: 1787647851

## Description

Fee adjustment.

## Watched changes

```diff
    contract Liquid staked Ether 2.0 Token (eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84) [lido/stETH] {
    +++ description: The rebasing stETH token and Lido protocol accounting entrypoint. It accepts stake, accounts for consensus- and execution-layer balances, mints and burns shares, and applies oracle reports. Version 3 adds external stake-backed shares and balance-based validator accounting.
      values.getFeeDistribution.treasuryFeeBasisPoints:
-        3783
+        3793
      values.getFeeDistribution.operatorsFeeBasisPoints:
-        6216
+        6206
    }
```

```diff
    EOA  (eth:0xddD80BC94975C10A2f613511F80bd860FcB76818) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      sourceHashes:
+        ["0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"]
      values:
+        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0xddD80BC94975C10A2f613511F80bd860FcB76818","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0xadb55a1ae85f692b559ec1e9eb19d290078ad89f05860ae2056753b396978fa2","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

Generated with discovered.json: 0x79209b4bd7b3d1cb414987d7ff58ee103c750a08

# Diff at Thu, 20 Aug 2026 12:02:26 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@87a85ccf740bd2f0afce19c2723802be5984edc7 block: 1786960746
- current timestamp: 1787227248

## Description

Regenerated after fixing the `accessControl` discovery handler.

## Watched changes

```diff
    contract Liquid staked Ether 2.0 Token (eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84) [lido/stETH] {
    +++ description: The rebasing stETH token and Lido protocol accounting entrypoint. It accepts stake, accounts for consensus- and execution-layer balances, mints and burns shares, and applies oracle reports. Version 3 adds external stake-backed shares and balance-based validator accounting.
      values.getFeeDistribution.treasuryFeeBasisPoints:
-        3793
+        3783
      values.getFeeDistribution.operatorsFeeBasisPoints:
-        6206
+        6216
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786960746 (main branch discovery), not current.

```diff
    contract ValidatorsExitBusOracle (eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e) [lido/ValidatorsExitBusOracle] {
    +++ description: Receives committee-consensus lists of validators that staking modules must exit and emits the exit requests. SRv3 accounts for the validators' effective-balance weights and key indices when applying per-report and replenishing exit limits.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract OracleReportSanityChecker (eth:0x147f8d3cf3004FAf9Bf94E88B54b6C06De507be9) [lido/OracleReportSanityChecker] {
    +++ description: Validates AccountingOracle report values against configurable safety limits. The version 3 checker covers validator balance flows, consolidations, external pending balances, triggerable exits, and EIP-7251 balance weights.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract ConsolidationGateway (eth:0x17be979344f2c2cC806229a532D92f8742C10462) [lido/ConsolidationGateway] {
    +++ description: Validates validator ownership proofs and submits EIP-7251 consolidation requests through the protocol consolidation-request predeploy. It rate-limits the amount consolidated and preserves its ETH balance across requests.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract VaultHub (eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709) [lido/VaultHub] {
    +++ description: The central registry and lifecycle manager for stVaults connected to Lido. It enforces collateral and risk parameters, tracks vault reports and liabilities, mints and burns stETH shares, settles fees, rebalances unhealthy vaults, and manages bad debt.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract CuratedGate (eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract Voting (eth:0x2e59A20f205bB85a89C53f1936454680651E618e) [lido/Voting] {
    +++ description: Lido DAO's Aragon token voting application. LDO holders vote on executable DAO scripts, with configurable support, quorum, vote duration, and an objection phase.
      receivedPermissions.22:
+        {"permission":"interact","from":"eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea","description":"grant or revoke EasyTrack roles, change motion settings and executor, and add or remove allowed script factories.","role":".defaultAdmins"}
    }
```

```diff
    contract Accounting (eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6) [lido/Accounting] {
    +++ description: Manages node-operator bonds for a permissionless staking module. It accepts ETH, stETH and wstETH bonds, applies bond curves, locks or penalizes bond, and lets eligible node-operator addresses claim rewards after the module's fee distribution.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract FeeDistributor (eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7) [lido/FeeDistributor] {
    +++ description: Receives a staking module's stETH fee shares and distributes them to node operators according to a Merkle tree submitted by its FeeOracle. Claims are accounted in stETH shares.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract CuratedGate (eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract Lido Dao Agent (eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c) [lido/LidoDaoAgent] {
    +++ description: The Lido DAO's Aragon execution and treasury agent. It can transfer assets, execute arbitrary calls or scripts, and validate signatures according to granular ACL permissions.
      directlyReceivedPermissions.0:
+        {"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"grant or revoke every ValidatorsExitBusOracle role.","role":".defaultAdmins"}
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x147f8d3cf3004FAf9Bf94E88B54b6C06De507be9","description":"grant or revoke OracleReportSanityChecker roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.2:
+        {"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"grant or revoke ConsolidationGateway roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"grant or revoke every VaultHub role.","role":".defaultAdmins"}
      directlyReceivedPermissions.4:
+        {"permission":"interact","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins"}
      directlyReceivedPermissions.5:
+        {"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins"}
      directlyReceivedPermissions.6:
+        {"permission":"interact","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins"}
      directlyReceivedPermissions.7:
+        {"permission":"interact","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins"}
      directlyReceivedPermissions.10:
+        {"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"grant or revoke TopUpGateway roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.11:
+        {"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins"}
      directlyReceivedPermissions.12:
+        {"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins"}
      directlyReceivedPermissions.18:
+        {"permission":"interact","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","description":"grant or revoke LazyOracle roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.21:
+        {"permission":"interact","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins"}
      directlyReceivedPermissions.22:
+        {"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"grant or revoke Ejector roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.24:
+        {"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins"}
      directlyReceivedPermissions.25:
+        {"permission":"interact","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins"}
      directlyReceivedPermissions.27:
+        {"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins"}
      directlyReceivedPermissions.28:
+        {"permission":"interact","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","description":"grant or revoke every AccountingOracle role.","role":".defaultAdmins"}
      directlyReceivedPermissions.31:
+        {"permission":"interact","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins"}
      directlyReceivedPermissions.32:
+        {"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"grant or revoke every WithdrawalQueue role.","role":".defaultAdmins"}
      directlyReceivedPermissions.33:
+        {"permission":"interact","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins"}
      directlyReceivedPermissions.34:
+        {"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins"}
      directlyReceivedPermissions.36:
+        {"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins"}
      directlyReceivedPermissions.39:
+        {"permission":"interact","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.40:
+        {"permission":"interact","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.41:
+        {"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins"}
      directlyReceivedPermissions.42:
+        {"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"grant or revoke MetaRegistry roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.43:
+        {"permission":"interact","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins"}
      directlyReceivedPermissions.53:
+        {"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins"}
      directlyReceivedPermissions.54:
+        {"permission":"interact","from":"eth:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.57:
+        {"permission":"interact","from":"eth:0xbf05A929c3D7885a6aeAd833a992dA6E5ac23b09","description":"grant or revoke OracleDaemonConfig roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.58:
+        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.59:
+        {"permission":"interact","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","description":"grant or revoke OperatorGrid roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.61:
+        {"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins"}
      directlyReceivedPermissions.62:
+        {"permission":"interact","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","description":"grant or revoke ConsolidationBus roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.63:
+        {"permission":"interact","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins"}
      directlyReceivedPermissions.64:
+        {"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"grant or revoke Curated Staking Module roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.65:
+        {"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.67:
+        {"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"grant or revoke every TriggerableWithdrawalsGateway role.","role":".defaultAdmins"}
      directlyReceivedPermissions.68:
+        {"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"grant or revoke Ejector roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.69:
+        {"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"grant or revoke Burner roles and enable migration of excess stETH.","role":".defaultAdmins"}
      directlyReceivedPermissions.70:
+        {"permission":"interact","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins"}
      directlyReceivedPermissions.71:
+        {"permission":"interact","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins"}
      directlyReceivedPermissions.72:
+        {"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"grant or revoke PredepositGuarantee roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.75:
+        {"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins"}
      directlyReceivedPermissions.77:
+        {"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"grant or revoke StakingRouter roles and administer the router's privileged operations.","role":".defaultAdmins"}
      directlyReceivedPermissions.78:
+        {"permission":"interact","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins"}
    }
```

```diff
    contract TopUpGateway (eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374) [lido/TopUpGateway] {
    +++ description: Validates consensus-layer proofs and submits EIP-7251 validator top-ups for staking modules. It limits top-up batch size, proof age, and call frequency.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract FeeOracle (eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB) [lido/FeeOracle] {
    +++ description: Receives committee-consensus reports containing a staking module's reward-distribution Merkle root and forwards them to FeeDistributor and ValidatorStrikes.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract Accounting (eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da) [lido/Accounting] {
    +++ description: Manages node-operator bonds for a permissionless staking module. It accepts ETH, stETH and wstETH bonds, applies bond curves, locks or penalizes bond, and lets eligible node-operator addresses claim rewards after the module's fee distribution.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract LazyOracle (eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c) [lido/LazyOracle] {
    +++ description: Verifies cryptographic oracle reports for individual stVaults and forwards accepted total-value, fee, and liability updates to VaultHub. Reports outside configured rate, reward, or quarantine bounds are rejected or quarantined.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract CuratedGate (eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract Ejector (eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5) [lido/Ejector] {
    +++ description: Submits triggerable full-withdrawal requests for validators. Node operators may voluntarily eject their own validators, while ValidatorStrikes can eject validators for poor performance.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract HashConsensus (eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4) [lido/HashConsensus] {
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract CuratedGate (eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract HashConsensus (eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a) [lido/HashConsensus] {
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract AccountingOracle (eth:0x852deD011285fe67063a08005c71a85690503Cee) [lido/AccountingOracle] {
    +++ description: Receives committee-consensus reports of Lido's Beacon Chain balances, validator state, withdrawals, and staking-module accounting data, then drives the stETH accounting rebase and related protocol updates.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract CuratedGate (eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract WithdrawalQueueERC721 (eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1) [lido/WithdrawalQueueERC721] {
    +++ description: Queues stETH and wstETH withdrawal requests as transferable NFTs. Oracle reports can enter bunker mode and finalize batches by supplying ETH and a maximum share rate, after which NFT owners claim ETH.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract CuratedGate (eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract FeeOracle (eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5) [lido/FeeOracle] {
    +++ description: Receives committee-consensus reports containing a staking module's reward-distribution Merkle root and forwards them to FeeDistributor and ValidatorStrikes.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract HashConsensus (eth:0x902D64c93F6595339aA46105627a085591051aFb) [lido/HashConsensus] {
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract ParametersRegistry (eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428) [lido/ParametersRegistry] {
    +++ description: Stores configurable Community Staking Module parameters, including bond curves, operator rewards, penalties, key limits, queue policy, performance thresholds, and validator-exit rules.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract ConsolidationMigrator (eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7) [lido/ConsolidationMigrator] {
    +++ description: Coordinates the one-time migration of eligible Curated Module v1 validators into Curated Module v2 through the delayed ConsolidationBus pipeline.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract VettedGate (eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8) [lido/VettedGate] {
    +++ description: Merkle-gated node-operator onboarding contract. Eligible addresses can create an operator using the configured bond curve, or an existing operator owner can consume a proof to claim that curve.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract MetaRegistry (eth:0xA64b339eebD3dC3De848298B6a140955932901d8) [lido/MetaRegistry] {
    +++ description: Stores metadata that groups permissionless staking-module node operators, describes their operators, and assigns bond-curve weights.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract ValidatorStrikes (eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f) [lido/ValidatorStrikes] {
    +++ description: Stores the oracle-provided Merkle root of validator performance strikes. Proven strike data can cause a poor-performing validator to be ejected and penalized.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract VettedGate (eth:0xB314D4A76C457c93150d308787939063F4Cc67E0) [lido/VettedGate] {
    +++ description: Merkle-gated node-operator onboarding contract. Eligible addresses can create an operator using the configured bond curve, or an existing operator owner can consume a proof to claim that curve.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract PermissionlessGate (eth:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8) [lido/PermissionlessGate] {
    +++ description: Permissionless Community Staking Module onboarding contract. Any address can create a node operator using its fixed bond curve by depositing ETH, stETH or wstETH.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract OracleDaemonConfig (eth:0xbf05A929c3D7885a6aeAd833a992dA6E5ac23b09) [lido/OracleDaemonConfig] {
    +++ description: Stores key-value configuration consumed by Lido's off-chain oracle daemon.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract Community Staking Module Verifier (eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3) [lido/CSVerifier] {
    +++ description: Permissionless beacon-state proof verifier for a Community Staking Module. Valid proofs report validator balances, withdrawals and slashing to the connected module.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract OperatorGrid (eth:0xC69685E89Cefc327b43B7234AC646451B27c544d) [lido/OperatorGrid] {
    +++ description: Registry of stVault node-operator groups and risk tiers. It defines per-tier share limits, reserve ratios, forced-rebalance thresholds and fees, coordinates two-party tier changes, and can jail vaults.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract EmergencyProtectedTimelock (eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316) [lido/EmergencyProtectedTimelock] {
    +++ description: Timelock used by Dual Governance. Governance submits and schedules batches, anyone may execute a ready batch, and time-bounded emergency committees can activate emergency mode and execute already submitted proposals without the ordinary schedule delay.
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e","description":"grant or revoke every ValidatorsExitBusOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x147f8d3cf3004FAf9Bf94E88B54b6C06De507be9","description":"grant or revoke OracleReportSanityChecker roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x17be979344f2c2cC806229a532D92f8742C10462","description":"grant or revoke ConsolidationGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709","description":"grant or revoke every VaultHub role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374","description":"grant or revoke TopUpGateway roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.13:
+        {"permission":"interact","from":"eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.14:
+        {"permission":"interact","from":"eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da","description":"grant or revoke Accounting roles, change the bond lock period and penalty recipient, and configure fee splits and custom rewards claimers.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.20:
+        {"permission":"interact","from":"eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c","description":"grant or revoke LazyOracle roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.23:
+        {"permission":"interact","from":"eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.24:
+        {"permission":"interact","from":"eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.26:
+        {"permission":"interact","from":"eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.27:
+        {"permission":"interact","from":"eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.29:
+        {"permission":"interact","from":"eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.30:
+        {"permission":"interact","from":"eth:0x852deD011285fe67063a08005c71a85690503Cee","description":"grant or revoke every AccountingOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.33:
+        {"permission":"interact","from":"eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.34:
+        {"permission":"interact","from":"eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","description":"grant or revoke every WithdrawalQueue role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.35:
+        {"permission":"interact","from":"eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.36:
+        {"permission":"interact","from":"eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5","description":"grant or revoke every FeeOracle role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.38:
+        {"permission":"interact","from":"eth:0x902D64c93F6595339aA46105627a085591051aFb","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.41:
+        {"permission":"interact","from":"eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.42:
+        {"permission":"interact","from":"eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7","description":"grant or revoke ConsolidationMigrator roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.43:
+        {"permission":"interact","from":"eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.44:
+        {"permission":"interact","from":"eth:0xA64b339eebD3dC3De848298B6a140955932901d8","description":"grant or revoke MetaRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.45:
+        {"permission":"interact","from":"eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.55:
+        {"permission":"interact","from":"eth:0xB314D4A76C457c93150d308787939063F4Cc67E0","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.56:
+        {"permission":"interact","from":"eth:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8","description":"grant or revoke asset-recovery and administrative roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.60:
+        {"permission":"interact","from":"eth:0xbf05A929c3D7885a6aeAd833a992dA6E5ac23b09","description":"grant or revoke OracleDaemonConfig roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.62:
+        {"permission":"interact","from":"eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.63:
+        {"permission":"interact","from":"eth:0xC69685E89Cefc327b43B7234AC646451B27c544d","description":"grant or revoke OperatorGrid roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.66:
+        {"permission":"interact","from":"eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288","description":"grant or revoke every HashConsensus role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.67:
+        {"permission":"interact","from":"eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8","description":"grant or revoke ConsolidationBus roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.68:
+        {"permission":"interact","from":"eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0","description":"grant or revoke FeeDistributor roles and change the rebate recipient.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.69:
+        {"permission":"interact","from":"eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1","description":"grant or revoke Curated Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.70:
+        {"permission":"interact","from":"eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F","description":"grant or revoke Community Staking Module roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.73:
+        {"permission":"interact","from":"eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B","description":"grant or revoke every TriggerableWithdrawalsGateway role.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.74:
+        {"permission":"interact","from":"eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E","description":"grant or revoke Ejector roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.75:
+        {"permission":"interact","from":"eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a","description":"grant or revoke Burner roles and enable migration of excess stETH.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.76:
+        {"permission":"interact","from":"eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72","description":"grant or revoke gate roles and change the gate's display name.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.77:
+        {"permission":"interact","from":"eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db","description":"grant or revoke ValidatorStrikes roles and change the Ejector used for poor-performing validators.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.78:
+        {"permission":"interact","from":"eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3","description":"grant or revoke PredepositGuarantee roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.82:
+        {"permission":"interact","from":"eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba","description":"grant or revoke verifier pause and resume roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.84:
+        {"permission":"interact","from":"eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999","description":"grant or revoke StakingRouter roles and administer the router's privileged operations.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
      receivedPermissions.85:
+        {"permission":"interact","from":"eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C","description":"grant or revoke ParametersRegistry roles.","role":".defaultAdmins","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
    }
```

```diff
    contract HashConsensus (eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288) [lido/HashConsensus] {
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract ConsolidationBus (eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8) [lido/ConsolidationBus] {
    +++ description: Queues validator consolidation batches and, after an execution delay, forwards proven EIP-7251 requests to ConsolidationGateway.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract FeeDistributor (eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0) [lido/FeeDistributor] {
    +++ description: Receives a staking module's stETH fee shares and distributes them to node operators according to a Merkle tree submitted by its FeeOracle. Claims are accounted in stETH shares.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract CuratedModule (eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1) [lido/CuratedModule] {
    +++ description: The permissioned Curated Staking Module. It manages approved node operators and validator keys, accepts deposits and top-ups from the StakingRouter, and processes validator lifecycle reports and penalties.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract CSModule (eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F) [lido/CSModule] {
    +++ description: Lido's permissionless Community Staking Module. It manages node operators and validator keys, accepts router deposits and top-ups, processes validator exits, and applies bond-backed penalties.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract TriggerableWithdrawalsGateway (eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B) [lido/TriggerableWithdrawalsGateway] {
    +++ description: The permissioned entrypoint for full EIP-7002 validator withdrawals. It charges the current request fee, applies a replenishing global exit limit, forwards requests to WithdrawalVault, and notifies StakingRouter.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract Ejector (eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E) [lido/Ejector] {
    +++ description: Submits triggerable full-withdrawal requests for validators. Node operators may voluntarily eject their own validators, while ValidatorStrikes can eject validators for poor performance.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract Burner (eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a) [lido/Burner] {
    +++ description: Escrows stETH shares requested for cover or non-cover burning and burns them during an oracle report. Excess stETH can be recovered into the Lido protocol during migration.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract CuratedGate (eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72) [lido/CuratedGate] {
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract EasyTrack (eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea) [lido/EasyTrack] {
    +++ description: Optimistic Lido DAO motion system. Approved factories restrict the target and selector of each motion; LDO holders can object, and an unobstructed motion is executed through the EVMScriptExecutor after its delay.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x2e59A20f205bB85a89C53f1936454680651E618e"
      values.defaultAdmins.0:
+        "eth:0x2e59A20f205bB85a89C53f1936454680651E618e"
    }
```

```diff
    contract ValidatorStrikes (eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db) [lido/ValidatorStrikes] {
    +++ description: Stores the oracle-provided Merkle root of validator performance strikes. Proven strike data can cause a poor-performing validator to be ejected and penalized.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract PredepositGuarantee (eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3) [lido/PredepositGuarantee] {
    +++ description: Protects StakingVault deposits by proving validator withdrawal credentials and requiring an initial predeposit before the remaining validator deposit is sent.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract Community Staking Module Verifier (eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba) [lido/CSVerifier] {
    +++ description: Permissionless beacon-state proof verifier for a Community Staking Module. Valid proofs report validator balances, withdrawals and slashing to the connected module.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract StakingRouter (eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999) [lido/StakingRouter] {
    +++ description: Coordinates Lido staking modules, allocates deposits and top-ups, tracks validator balances and exit states, and distributes staking rewards. Version 3 uses validator balances instead of validator counts and supports EIP-7251 compounding validators.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

```diff
    contract ParametersRegistry (eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C) [lido/ParametersRegistry] {
    +++ description: Stores configurable Community Staking Module parameters, including bond curves, operator rewards, penalties, key limits, queue policy, performance thresholds, and validator-exit rules.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
      values.defaultAdmins.0:
+        "eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"
    }
```

Generated with discovered.json: 0x488e27099773f22e992af12f86cec7a114781c8b

# Diff at Mon, 17 Aug 2026 10:06:36 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9b7337c108d300967ecea6d6606607859d1de669 block: 1786537268
- current timestamp: 1786960746

## Description

Wiring for the Lido DAO buyback program's revenue accounting:

- The `LidoLocator` implementation was upgraded only to swap the immutable `postTokenRebaseReceiver` to a redeployed `TokenRateNotifier`.
- The new `TokenRateNotifier` has two targets: the pre-existing `OpStackTokenRatePusher` and the new `StakingRevenueSource`, which accrues the DAO treasury's fee share of each stETH rebase and converts it into a cumulative USD figure for the buyback program.
- `StakingRevenueSource` values stETH via the new `OracleRouter`, which reads prices from Chainlink's canonical Feed Registry. The router's admin is the Aragon `Voting` app and its manager is the DAO's `TreasuryManagementCommittee` 4/7 multisig; both can configure feed routes, staleness limits, and activation flags.

## Watched changes

```diff
-   Status: DELETED
    contract TokenRateNotifier (eth:0x25e35855783bec3E49355a29e110f02Ed8b05ba9) [N/A]
    +++ description: None
```

```diff
    contract Voting (eth:0x2e59A20f205bB85a89C53f1936454680651E618e) [lido/Voting] {
    +++ description: Lido DAO's Aragon token voting application. LDO holders vote on executable DAO scripts, with configurable support, quorum, vote duration, and an objection phase.
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0x79ef3a538200Fe4981D67E7e886bfb36D4Cb5a31","description":"appoint the manager and emergency operator of the OracleRouter and configure all token price feed routes, staleness limits and activation flags.","role":".ADMIN"}
    }
```

```diff
    contract Lido Dao Agent (eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c) [lido/LidoDaoAgent] {
    +++ description: The Lido DAO's Aragon execution and treasury agent. It can transfer assets, execute arbitrary calls or scripts, and validate signatures according to granular ACL permissions.
      directlyReceivedPermissions.26:
+        {"permission":"interact","from":"eth:0xbe05d12Fd10919F1881125006523452F6aFF791b","description":"add or remove token-rate observers and transfer or renounce ownership.","role":".owner"}
    }
```

```diff
    contract LidoLocator (eth:0xC1d0b3DE6792Bf6b4b37EccdcC24e45978Cfd2Eb) [lido/LidoLocator] {
    +++ description: Canonical registry of the active Lido core, oracle, staking, withdrawal, top-up, consolidation, and StakingVault subsystem contract addresses.
      values.$implementation:
-        "eth:0x0360002bf51DCae1c0267aE0AFDaBacAF7De686b"
+        "eth:0xF2Ffb952e129a63F0614Ff87126E1d4a494A2313"
      values.$pastUpgrades.11:
+        ["2026-08-14T13:06:35.000Z","0x5a7868439de1003dc5f3d7ecf99826410c17883794bcd38ff75dd0e0bcce57c4",["eth:0xF2Ffb952e129a63F0614Ff87126E1d4a494A2313"]]
      values.$upgradeCount:
-        11
+        12
      values.oracleReportComponents.4:
-        "eth:0x25e35855783bec3E49355a29e110f02Ed8b05ba9"
+        "eth:0xbe05d12Fd10919F1881125006523452F6aFF791b"
      values.postTokenRebaseReceiver:
-        "eth:0x25e35855783bec3E49355a29e110f02Ed8b05ba9"
+        "eth:0xbe05d12Fd10919F1881125006523452F6aFF791b"
      values.proxy__getImplementation:
-        "eth:0x0360002bf51DCae1c0267aE0AFDaBacAF7De686b"
+        "eth:0xF2Ffb952e129a63F0614Ff87126E1d4a494A2313"
      implementationNames.eth:0x0360002bf51DCae1c0267aE0AFDaBacAF7De686b:
-        "LidoLocator"
      implementationNames.eth:0xF2Ffb952e129a63F0614Ff87126E1d4a494A2313:
+        "LidoLocator"
    }
```

```diff
    contract EmergencyProtectedTimelock (eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316) [lido/EmergencyProtectedTimelock] {
    +++ description: Timelock used by Dual Governance. Governance submits and schedules batches, anyone may execute a ready batch, and time-bounded emergency committees can activate emergency mode and execute already submitted proposals without the ordinary schedule delay.
      receivedPermissions.28:
+        {"permission":"interact","from":"eth:0xbe05d12Fd10919F1881125006523452F6aFF791b","description":"add or remove token-rate observers and transfer or renounce ownership.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
    }
```

```diff
+   Status: CREATED
    reference FeedRegistry (eth:0x47Fb2585D2C56Fe188D0E6ec628a38b74fCeeeDf)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakingRevenueSource (eth:0x6220212a33a87Ed7Cc386B67eB2c393974F28C38) [lido/StakingRevenueSource]
    +++ description: Tracks Lido DAO staking revenue for the buyback program: as a TokenRateNotifier observer it accrues the treasury fee share of each stETH rebase and converts it into a monotonic cumulative USD figure at the OracleRouter spot price.
```

```diff
+   Status: CREATED
    contract OracleRouter (eth:0x79ef3a538200Fe4981D67E7e886bfb36D4Cb5a31) [lido/OracleRouter]
    +++ description: Price router that reads token prices from the Chainlink Feed Registry, either directly in USD or via an ETH/USD bridge feed for ETH-quoted tokens, and reports them normalized to 18 decimals.
```

```diff
+   Status: CREATED
    reference Chainlink_ETH_USD_Aggregator (eth:0x7d4E742018fb52E48b08BE73d041C18B21de6Fb5)
    +++ description: None
```

```diff
+   Status: CREATED
    contract TreasuryManagementCommittee (eth:0xa02FC823cCE0D016bD7e17ac684c9abAb2d6D647) [GnosisSafe]
    +++ description: Multisig of the Lido DAO Treasury Management Committee.
```

```diff
+   Status: CREATED
    contract TokenRateNotifier (eth:0xbe05d12Fd10919F1881125006523452F6aFF791b) [lido/TokenRateNotifier]
    +++ description: Notifies registered observer contracts after each stETH rebase (oracle report). Observers either just push the current token rate or additionally receive the full rebase report payload.
```

## Source code changes

```diff
.../src/projects/lido/.flat/OracleRouter.sol       | 1314 ++++++++++++++++++++
 .../projects/lido/.flat/StakingRevenueSource.sol   |  516 ++++++++
 .../TokenRateNotifier.sol                          |  191 ++-
 .../TreasuryManagementCommittee/GnosisSafe.sol     | 1026 +++++++++++++++
 .../GnosisSafeProxy.p.sol                          |   38 +
 5 files changed, 3033 insertions(+), 52 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786537268 (main branch discovery), not current.

```diff
    contract TokenRateNotifier (eth:0x25e35855783bec3E49355a29e110f02Ed8b05ba9) [N/A] {
    +++ description: None
      template:
-        "lido/TokenRateNotifier"
      description:
-        "Pushes the current stETH token rate to registered observer contracts after rebases."
      values.observers:
+        ["eth:0xd54c1c6413caac3477AC14b2a80D5398E3c32FfE"]
      category:
-        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Lido Dao Agent (eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c) [lido/LidoDaoAgent] {
    +++ description: The Lido DAO's Aragon execution and treasury agent. It can transfer assets, execute arbitrary calls or scripts, and validate signatures according to granular ACL permissions.
      directlyReceivedPermissions.0:
-        {"permission":"interact","from":"eth:0x25e35855783bec3E49355a29e110f02Ed8b05ba9","description":"add or remove token-rate observers and transfer or renounce ownership.","role":".owner"}
    }
```

```diff
    contract EmergencyProtectedTimelock (eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316) [lido/EmergencyProtectedTimelock] {
    +++ description: Timelock used by Dual Governance. Governance submits and schedules batches, anyone may execute a ready batch, and time-bounded emergency committees can activate emergency mode and execute already submitted proposals without the ordinary schedule delay.
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0x25e35855783bec3E49355a29e110f02Ed8b05ba9","description":"add or remove token-rate observers and transfer or renounce ownership.","role":".owner","via":[{"address":"eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c"},{"address":"eth:0x23E0B465633FF5178808F4A75186E2F2F9537021"}]}
    }
```

```diff
+   Status: CREATED
    contract OpStackTokenRatePusher (eth:0xd54c1c6413caac3477AC14b2a80D5398E3c32FfE) [lido/OpStackTokenRatePusher]
    +++ description: Pushes the current wstETH token rate to the token rate oracle on Optimism via the canonical OP Stack messenger whenever a rebase is reported.
```

Generated with discovered.json: 0xe4b7dd83295286c36a0d2f0c2b2510dc805eccaf

# Diff at Tue, 04 Aug 2026 13:19:22 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@36c0588f2e6fd433fcb60f558353b75cea40247d block: 1785325193
- current timestamp: 1785844346

## Description

Lido created 27 operator groups. These are operational metadata, removed.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785325193 (main branch discovery), not current.

```diff
    contract MetaRegistry (eth:0xA64b339eebD3dC3De848298B6a140955932901d8) [lido/MetaRegistry] {
    +++ description: Stores metadata that groups permissionless staking-module node operators, describes their operators, and assigns bond-curve weights.
      values.getOperatorGroup:
-        [["",[],[]]]
      values.getOperatorGroupsCount:
-        0
    }
```

Generated with discovered.json: 0x46975b380e1b6bc8d8baa4e7dc4d2cfe6a5c6de5

# Diff at Wed, 29 Jul 2026 11:42:27 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8fc71653df107a65d06ec19257b0c3f4f6ed070d block: 1785159796
- current timestamp: 1785325193

## Description

The Community Staking Module's stake share limit increased from 8.5% to 9%, and its priority-exit threshold increased from 10.2% to 10.8%. The module can receive a larger share of Lido stake before reaching its allocation cap, while its exits become prioritized at the higher threshold.

## Watched changes

```diff
    contract StakingRouter (eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999) [lido/StakingRouter] {
    +++ description: Coordinates Lido staking modules, allocates deposits and top-ups, tracks validator balances and exit states, and distributes staking rewards. Version 3 uses validator balances instead of validator counts and supports EIP-7251 compounding validators.
      values.getStakingModuleStateConfig.2.4:
-        1020
+        1080
      values.getStakingModuleStateConfig.2.3:
-        850
+        900
    }
```

Generated with discovered.json: 0x6f003178bbc5691d9a9ff1af8bed00a030bde231

# Diff at Mon, 27 Jul 2026 15:11:46 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1785159796

## Description

Lido v3.0.2 activates Staking Router v3 together with Community Staking
Module v3 and Curated Module v2. The upgrade adds EIP-7251 support for
validator consolidations and balance top-ups, changes protocol accounting and
exit limits to use validator balance weights, and extends oracle sanity checks
for the new balance flows.

The release also deploys the stVault system built around VaultHub,
OperatorGrid, VaultFactory, Dashboard, CoreAccounting, and LazyOracle. It adds
supporting contracts for predeposit proofs, EIP-7002 triggerable withdrawals,
exit penalties, consolidation migration, and the associated governance and
permission wiring.

## Initial discovery

```diff
+   Status: CREATED
    contract DepositContract (eth:0x00000000219ab540356cBB839Cbe05303d7705Fa) [global/DepositContract]
    +++ description: Ethereum Beacon Chain deposit contract.
```

```diff
+   Status: CREATED
    contract ExitPenalties (eth:0x004aFb7DAA7dEA20EbAaB75c9F4892C879FaCCe0) [lido/ExitPenalties]
    +++ description: Records delayed-exit, triggerable-withdrawal, and poor-performance penalties for a permissionless staking module.
```

```diff
+   Status: CREATED
    contract VaultFactory (eth:0x02Ca7772FF14a9F6c1a08aF385aA96bb1b34175A) [lido/VaultFactory]
    +++ description: Permissionless factory for StakingVaults and their Dashboard management contracts. It deploys beacon proxies, initializes their code-defined authorities, and optionally connects the vault to VaultHub.
```

```diff
+   Status: CREATED
    contract StakingVault (eth:0x06A56487494aa080deC7Bf69128EdA9225784553) [lido/StakingVault]
    +++ description: An isolated staking position that holds ETH for validators with 0x02 withdrawal credentials. The owner controls funds and validator operations, the depositor performs Beacon Chain deposits, and the node operator can force validator exits. Vaults normally use a beacon implementation but can irreversibly pin their current implementation.
```

```diff
+   Status: CREATED
    contract ExitPenalties (eth:0x06cd61045f958A209a0f8D746e103eCc625f4193) [lido/ExitPenalties]
    +++ description: Records delayed-exit, triggerable-withdrawal, and poor-performance penalties for a permissionless staking module.
```

```diff
+   Status: CREATED
    contract ValidatorsExitBusOracle (eth:0x0De4Ea0184c2ad0BacA7183356Aea5B8d5Bf5c6e) [lido/ValidatorsExitBusOracle]
    +++ description: Receives committee-consensus lists of validators that staking modules must exit and emits the exit requests. SRv3 accounts for the validators' effective-balance weights and key indices when applying per-report and replenishing exit limits.
```

```diff
+   Status: CREATED
    contract OracleReportSanityChecker (eth:0x147f8d3cf3004FAf9Bf94E88B54b6C06De507be9) [lido/OracleReportSanityChecker]
    +++ description: Validates AccountingOracle report values against configurable safety limits. The version 3 checker covers validator balance flows, consolidations, external pending balances, triggerable exits, and EIP-7251 balance weights.
```

```diff
+   Status: CREATED
    contract Escrow (eth:0x165813A31446a98c84E20Dda8C101BB3C8228e1c) [lido/Escrow]
    +++ description: Dual Governance escrow in which holders lock stETH, wstETH or unstETH to build veto support. It can be irreversibly converted into a Rage Quit escrow that withdraws the locked position as ETH.
```

```diff
+   Status: CREATED
    contract ConsolidationGateway (eth:0x17be979344f2c2cC806229a532D92f8742C10462) [lido/ConsolidationGateway]
    +++ description: Validates validator ownership proofs and submits EIP-7251 consolidation requests through the protocol consolidation-request predeploy. It rate-limits the amount consolidated and preserves its ETH balance across requests.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x18A1065c81b0Cc356F1b1C843ddd5E14e4AefffF) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract VaultHub (eth:0x1d201BE093d847f6446530Efb0E8Fb426d176709) [lido/VaultHub]
    +++ description: The central registry and lifecycle manager for stVaults connected to Lido. It enforces collateral and risk parameters, tracks vault reports and liabilities, mints and burns stETH shares, settles fees, rebalances unhealthy vaults, and manages bad debt.
```

```diff
+   Status: CREATED
    contract CuratedGate (eth:0x207798e6fD1aa7Ee8a63782A64c959cD6727b78C) [lido/CuratedGate]
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
```

```diff
+   Status: CREATED
    contract Executor (eth:0x23E0B465633FF5178808F4A75186E2F2F9537021) [lido/Executor]
    +++ description: External-call executor used by the Dual Governance timelock. Its owner can make it call any target with arbitrary calldata and ETH.
```

```diff
+   Status: CREATED
    contract Core Accounting (eth:0x23ED611be0e1a820978875C0122F92260804cdDf) [lido/CoreAccounting]
    +++ description: Calculates and applies a complete Lido oracle report: it reconciles validator balances, smooths the rebase, collects vault balances, finalizes withdrawals, burns shares, distributes module rewards, and updates stETH accounting.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x2570e0b22AD904501dfB0d49575991ACB801dD91) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract TokenRateNotifier (eth:0x25e35855783bec3E49355a29e110f02Ed8b05ba9) [lido/TokenRateNotifier]
    +++ description: Pushes the current stETH token rate to registered observer contracts after rebases.
```

```diff
+   Status: CREATED
    contract VaultsAdapter (eth:0x28F9Ac198C4E0FA6A9Ad2c2f97CB38F1A3120f27) [lido/VaultsAdapter]
    +++ description: EasyTrack adapter for stVault administration. The EVMScriptExecutor may change vault fees and jail status, liability targets, socialize bad debt, and force validator exits; a separate trusted caller controls the maximum exit fee and ETH recovery.
```

```diff
+   Status: CREATED
    contract Dashboard (eth:0x294825c2764c7D412dc32d87E2242c4f1D989AF3) [lido/Dashboard]
    +++ description: The standard role-based management interface for a StakingVault. It owns the underlying vault, routes funding, withdrawals, stETH minting and burning through VaultHub, controls validator operations, and accounts for the node operator fee.
```

```diff
+   Status: CREATED
    contract Voting (eth:0x2e59A20f205bB85a89C53f1936454680651E618e) [lido/Voting]
    +++ description: Lido DAO's Aragon token voting application. LDO holders vote on executable DAO scripts, with configurable support, quorum, vote duration, and an objection phase.
```

```diff
+   Status: CREATED
    contract Accounting (eth:0x2F91e3A8C5d6593bf4F8403fCfeCcd62dF59f6F6) [lido/Accounting]
    +++ description: Manages node-operator bonds for a permissionless staking module. It accepts ETH, stETH and wstETH bonds, applies bond curves, locks or penalizes bond, and lets eligible node-operator addresses claim rewards after the module's fee distribution.
```

```diff
+   Status: CREATED
    contract FeeDistributor (eth:0x367d23c756599c20DCc8D6943F4976E8F88D60d7) [lido/FeeDistributor]
    +++ description: Receives a staking module's stETH fee shares and distributes them to node operators according to a Merkle tree submitted by its FeeOracle. Claims are accounted in stETH shares.
```

```diff
+   Status: CREATED
    contract Execution Layer Rewards Vault (eth:0x388C818CA8B9251b393131C08a736A67ccB19297) [lido/LidoExecutionLayerRewardsVault]
    +++ description: Holds execution-layer validator rewards until stETH accounting collects them during an oracle report.
```

```diff
+   Status: CREATED
    contract CuratedGate (eth:0x3BbBb175f7F07954DE00052b20E1c5572223F24D) [lido/CuratedGate]
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
```

```diff
+   Status: CREATED
    contract TiebreakerSubCommittee (eth:0x3D3ba54D54bbFF40F2Dfa2A8e27bD4dE3dab2951) [lido/TiebreakerSubCommittee]
    +++ description: A tiebreaker subcommittee whose members reach quorum on a proposal before forwarding it to the top-level tiebreaker committee.
```

```diff
+   Status: CREATED
    contract Lido Dao Agent (eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c) [lido/LidoDaoAgent]
    +++ description: The Lido DAO's Aragon execution and treasury agent. It can transfer assets, execute arbitrary calls or scripts, and validate signatures according to granular ACL permissions.
```

```diff
+   Status: CREATED
    contract StakingVault (eth:0x3eda1e756Ba9aC0217Ac8fc5db4C5E9a8486d9c4) [lido/StakingVault]
    +++ description: An isolated staking position that holds ETH for validators with 0x02 withdrawal credentials. The owner controls funds and validator operations, the depositor performs Beacon Chain deposits, and the node operator can force validator exits. Vaults normally use a beacon implementation but can irreversibly pin their current implementation.
```

```diff
+   Status: CREATED
    contract TopUpGateway (eth:0x3FC2C71579D80790Aaa3fc7Be8B66ac39dC57374) [lido/TopUpGateway]
    +++ description: Validates consensus-layer proofs and submits EIP-7251 validator top-ups for staking modules. It limits top-up batch size, proof age, and call frequency.
```

```diff
+   Status: CREATED
    contract FeeOracle (eth:0x4D4074628678Bd302921c20573EEa1ed38DdF7FB) [lido/FeeOracle]
    +++ description: Receives committee-consensus reports containing a staking module's reward-distribution Merkle root and forwards them to FeeDistributor and ValidatorStrikes.
```

```diff
+   Status: CREATED
    contract Accounting (eth:0x4d72BFF1BeaC69925F8Bd12526a39BAAb069e5Da) [lido/Accounting]
    +++ description: Manages node-operator bonds for a permissionless staking module. It accepts ETH, stETH and wstETH bonds, applies bond curves, locks or penalizes bond, and lets eligible node-operator addresses claim rewards after the module's fee distribution.
```

```diff
+   Status: CREATED
    contract NodeOperatorsRegistry (eth:0x55032650b14df07b85bF18A3a3eC8E0Af2e028d5) [lido/NodeOperatorsRegistry]
    +++ description: Legacy permissioned staking module for curated node operators. It stores validator keys, receives deposits from the StakingRouter, tracks exited and stuck validators, and distributes module rewards.
```

```diff
+   Status: CREATED
    contract TimelockedGovernance (eth:0x553337946F2FAb8911774b20025fa776B76a7CcE) [lido/TimelockedGovernance]
    +++ description: Emergency governance adapter. Its configured governance may submit and cancel proposals in the EmergencyProtectedTimelock; scheduling is permissionless once the submission delay has elapsed.
```

```diff
+   Status: CREATED
    contract Lido DAO Token (eth:0x5A98FcBEA516Cf06857215779Fd812CA3beF1B32) [lido/MiniMeToken]
    +++ description: None
```

```diff
+   Status: CREATED
    contract CallsScript (eth:0x5cEb19e1890f677c3676d5ecDF7c501eBA01A054) [lido/CallsScript]
    +++ description: Petrified Aragon CallsScript executor library used by the Lido DAO and EasyTrack to decode and perform a batch of external calls.
```

```diff
+   Status: CREATED
    contract LazyOracle (eth:0x5DB427080200c235F2Ae8Cd17A7be87921f7AD6c) [lido/LazyOracle]
    +++ description: Verifies cryptographic oracle reports for individual stVaults and forwards accepted total-value, fee, and liability updates to VaultHub. Reports outside configured rate, reward, or quarantine bounds are rejected or quarantined.
```

```diff
+   Status: CREATED
    contract UpgradeableBeacon (eth:0x5FbE8cEf9CCc56ad245736D3C5bAf82ad54Ca789) [global/UpgradeableBeacon]
    +++ description: A beacon with an upgradeable implementation currently set as eth:0x06A56487494aa080deC7Bf69128EdA9225784553. Beacon proxy contracts pointing to this beacon will all use its implementation.
```

```diff
+   Status: CREATED
    contract CircuitBreaker (eth:0x6019CB557978296BA3C08a7B73225C0975DFB2F7) [lido/CircuitBreaker]
    +++ description: Emergency pause coordinator. The admin assigns one heartbeat-gated pauser to each registered protocol contract; a live pauser can trigger one time-bounded pause before its assignment is consumed.
```

```diff
+   Status: CREATED
    contract CuratedGate (eth:0x6093EFA6B5E2FF3be54d1c895c9deA932805c49F) [lido/CuratedGate]
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
```

```diff
+   Status: CREATED
    contract Ejector (eth:0x610B517D380f287c239C93F8eF6FfBd567AA4bA5) [lido/Ejector]
    +++ description: Submits triggerable full-withdrawal requests for validators. Node operators may voluntarily eject their own validators, while ValidatorStrikes can eject validators for poor performance.
```

```diff
+   Status: CREATED
    contract StakingVault (eth:0x62e0D92cf7B8752b5292B9BCbbacE4cFa1633428) [lido/StakingVault]
    +++ description: An isolated staking position that holds ETH for validators with 0x02 withdrawal credentials. The owner controls funds and validator operations, the depositor performs Beacon Chain deposits, and the node operator can force validator exits. Vaults normally use a beacon implementation but can irreversibly pin their current implementation.
```

```diff
+   Status: CREATED
    contract HashConsensus (eth:0x71093efF8D8599b5fA340D665Ad60fA7C80688e4) [lido/HashConsensus]
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
```

```diff
+   Status: CREATED
    contract Lido Multisig 1 (eth:0x73b047fe6337183A454c5217241D780a932777bD) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract CuratedGate (eth:0x773933F9db8964A17d62fb808f2EC7A2de4247CC) [lido/CuratedGate]
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
```

```diff
+   Status: CREATED
    contract ResealManager (eth:0x7914b5a1539b97Bd0bbd155757F25FD79A522d24) [lido/ResealManager]
    +++ description: Adapter that lets the governance configured in the EmergencyProtectedTimelock indefinitely extend an existing pause or resume a supported sealable contract.
```

```diff
+   Status: CREATED
    contract Wrapped liquid staked Ether 2.0 Token (eth:0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0) [lido/wstETH]
    +++ description: None
```

```diff
+   Status: CREATED
    contract HashConsensus (eth:0x7FaDB6358950c5fAA66Cb5EB8eE5147De3df355a) [lido/HashConsensus]
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
```

```diff
+   Status: CREATED
    contract AccountingOracle (eth:0x852deD011285fe67063a08005c71a85690503Cee) [lido/AccountingOracle]
    +++ description: Receives committee-consensus reports of Lido's Beacon Chain balances, validator state, withdrawals, and staking-module accounting data, then drives the stETH accounting rebase and related protocol updates.
```

```diff
+   Status: CREATED
    contract EVMScriptRegistry (eth:0x853cc0D5917f49B57B8e9F89e491F5E18919093A) [lido/EVMScriptRegistry]
    +++ description: Aragon registry of EVM script executors used by Lido DAO applications.
```

```diff
+   Status: CREATED
    contract CuratedGate (eth:0x86A8d4E0db5938D21d98047544668FCCB1A9ADc8) [lido/CuratedGate]
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
```

```diff
+   Status: CREATED
    contract GnosisSafe (eth:0x8772E3a2D86B9347A2688f9bc1808A6d8917760C) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract WithdrawalQueueERC721 (eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1) [lido/WithdrawalQueueERC721]
    +++ description: Queues stETH and wstETH withdrawal requests as transferable NFTs. Oracle reports can enter bunker mode and finalize batches by supplying ETH and a maximum share rate, after which NFT owners claim ETH.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x8B7854488Fde088d686Ea672B6ba1A5242515f45) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract CuratedGate (eth:0x8c002c6eE10cf8adb78D1F9EB2e134FdaF8A7C1a) [lido/CuratedGate]
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x8ed4dfd3A610CCF1FB45e797bf5D8e0f93084F22) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract FeeOracle (eth:0x8EeFCdbD984c30E472BcbF545783D051CB5114e5) [lido/FeeOracle]
    +++ description: Receives committee-consensus reports containing a staking module's reward-distribution Merkle root and forwards them to FeeDistributor and ValidatorStrikes.
```

```diff
+   Status: CREATED
    contract EIP712StETH (eth:0x8F73e4C2A6D852bb4ab2A45E6a9CF5715b3228B7) [lido/EIP712StETH]
    +++ description: Stateless helper that builds the stETH EIP-712 domain separator and typed-data hashes.
```

```diff
+   Status: CREATED
    contract HashConsensus (eth:0x902D64c93F6595339aA46105627a085591051aFb) [lido/HashConsensus]
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
```

```diff
+   Status: CREATED
    contract MiniMeTokenFactory (eth:0x909d05F384D0663eD4BE59863815aB43b4f347Ec) [lido/MiniMeTokenFactory]
    +++ description: Immutable factory used by LDO's MiniMe token implementation to create snapshot-enabled token clones.
```

```diff
+   Status: CREATED
    contract Lido DAO ACL (eth:0x9895F0F17cc1d1891b6f18ee0b483B6f221b37Bb) [lido/ACL]
    +++ description: The shared Aragon ACL that stores Lido DAO permission grants, optional permission parameters, and the manager allowed to grant or revoke each app role.
```

```diff
+   Status: CREATED
    contract ParametersRegistry (eth:0x9D28ad303C90DF524BA960d7a2DAC56DcC31e428) [lido/ParametersRegistry]
    +++ description: Stores configurable Community Staking Module parameters, including bond curves, operator rewards, penalties, key limits, queue policy, performance thresholds, and validator-exit rules.
```

```diff
+   Status: CREATED
    contract ConsolidationMigrator (eth:0x9Dc70b5A4f4F5E4AF9058C983D560564F031f1D7) [lido/ConsolidationMigrator]
    +++ description: Coordinates the one-time migration of eligible Curated Module v1 validators into Curated Module v2 through the delayed ConsolidationBus pipeline.
```

```diff
+   Status: CREATED
    contract VettedGate (eth:0xa12760721A72A7199aB38059DA6690b9Cd4ed7B8) [lido/VettedGate]
    +++ description: Merkle-gated node-operator onboarding contract. Eligible addresses can create an operator using the configured bond curve, or an existing operator owner can consume a proof to claim that curve.
```

```diff
+   Status: CREATED
    contract ImmutableDualGovernanceConfigProvider (eth:0xa1692Af6FDfdD1030E4E9c4Bc429986FA64CB5EF) [lido/ImmutableDualGovernanceConfigProvider]
    +++ description: Immutable Dual Governance timing and veto-threshold configuration. Replacing the provider in DualGovernance is the only way to change these parameters.
```

```diff
+   Status: CREATED
    contract MetaRegistry (eth:0xA64b339eebD3dC3De848298B6a140955932901d8) [lido/MetaRegistry]
    +++ description: Stores metadata that groups permissionless staking-module node operators, describes their operators, and assigns bond-curve weights.
```

```diff
+   Status: CREATED
    contract wstETH Referral Staker (eth:0xa88f0329C2c4ce51ba3fc619BBf44efE7120Dd0d) [lido/WstETHReferralStaker]
    +++ description: Permissionless convenience contract that stakes supplied ETH in Lido with a caller-selected referral, wraps the resulting stETH, and returns wstETH to the caller.
```

```diff
+   Status: CREATED
    contract ValidatorStrikes (eth:0xaa328816027F2D32B9F56d190BC9Fa4A5C07637f) [lido/ValidatorStrikes]
    +++ description: Stores the oracle-provided Merkle root of validator performance strikes. Proven strike data can cause a poor-performing validator to be ejected and penalized.
```

```diff
+   Status: CREATED
    contract ValidatorConsolidationRequests (eth:0xaC4Aae7123248684C405A4b0038C1560EC7fE018) [lido/ValidatorConsolidationRequests]
    +++ description: Read-only stVault helper that validates a Dashboard's ownership of a connected StakingVault and builds the EIP-7251 consolidation-request calldata and fee-exemption call for its source and target validators.
```

```diff
+   Status: CREATED
    contract Liquid staked Ether 2.0 Token (eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84) [lido/stETH]
    +++ description: The rebasing stETH token and Lido protocol accounting entrypoint. It accepts stake, accounts for consensus- and execution-layer balances, mints and burns shares, and applies oracle reports. Version 3 adds external stake-backed shares and balance-based validator accounting.
```

```diff
+   Status: CREATED
    contract NodeOperatorsRegistry (eth:0xaE7B191A31f627b4eB1d4DaC64eaB9976995b433) [lido/NodeOperatorsRegistry]
    +++ description: Legacy permissioned staking module for curated node operators. It stores validator keys, receives deposits from the StakingRouter, tracks exited and stuck validators, and distributes module rewards.
```

```diff
+   Status: CREATED
    contract VettedGate (eth:0xB314D4A76C457c93150d308787939063F4Cc67E0) [lido/VettedGate]
    +++ description: Merkle-gated node-operator onboarding contract. Eligible addresses can create an operator using the configured bond curve, or an existing operator owner can consume a proof to claim that curve.
```

```diff
+   Status: CREATED
    contract PermissionlessGate (eth:0xb8cd8F059Ad7a5dB8CAfDe34aAb007317F7156C8) [lido/PermissionlessGate]
    +++ description: Permissionless Community Staking Module onboarding contract. Any address can create a node operator using its fixed bond curve by depositing ETH, stETH or wstETH.
```

```diff
+   Status: CREATED
    contract Lido DAO Kernel (eth:0xb8FFC3Cd6e7Cf5a098A1c92F48009765B24088Dc) [lido/Kernel]
    +++ description: The Lido DAO's Aragon Kernel. It registers DAO applications and their implementation bases and points them to the shared ACL.
```

```diff
+   Status: CREATED
    contract WithdrawalVault (eth:0xB9D7934878B5FB9610B3fE8A5e441e8fad7E293f) [lido/WithdrawalVault]
    +++ description: Holds consensus-layer withdrawals and pays protocol predeploy fees. It lets stETH collect withdrawn ETH and lets the designated gateways submit EIP-7002 withdrawal and EIP-7251 consolidation requests.
```

```diff
+   Status: CREATED
    contract Finance (eth:0xB9E5CBB9CA5b0d659238807E84D0176930753d86) [lido/Finance]
    +++ description: Lido DAO's Aragon Finance application. ACL roles create and execute one-time or recurring treasury payments and change their budgets, recipients, amounts and accounting period.
```

```diff
+   Status: CREATED
    contract ValidatorExitDelayVerifier (eth:0xbDb567672c867DB533119C2dcD4FB9d8b44EC82f) [lido/ValidatorExitDelayVerifier]
    +++ description: Permissionless EIP-4788 proof verifier that detects validators which remained active after a ValidatorExitBus exit request and reports their exit delay to the StakingRouter.
```

```diff
+   Status: CREATED
    contract TiebreakerSubCommittee (eth:0xBF048f2111497B6Df5E062811f5fC422804D4baE) [lido/TiebreakerSubCommittee]
    +++ description: A tiebreaker subcommittee whose members reach quorum on a proposal before forwarding it to the top-level tiebreaker committee.
```

```diff
+   Status: CREATED
    contract OracleDaemonConfig (eth:0xbf05A929c3D7885a6aeAd833a992dA6E5ac23b09) [lido/OracleDaemonConfig]
    +++ description: Stores key-value configuration consumed by Lido's off-chain oracle daemon.
```

```diff
+   Status: CREATED
    contract LidoLocator (eth:0xC1d0b3DE6792Bf6b4b37EccdcC24e45978Cfd2Eb) [lido/LidoLocator]
    +++ description: Canonical registry of the active Lido core, oracle, staking, withdrawal, top-up, consolidation, and StakingVault subsystem contract addresses.
```

```diff
+   Status: CREATED
    contract DualGovernance (eth:0xC1db28B3301331277e307FDCfF8DE28242A4486E) [lido/DualGovernance]
    +++ description: Lido Dual Governance state machine. Registered proposers submit calls through an associated executor, while stETH, wstETH and unstETH holders can lock assets in an escrow to delay or stop governance execution and enter Rage Quit.
```

```diff
+   Status: CREATED
    contract Community Staking Module Verifier (eth:0xC392F457960f1B13Ebaf1aa6C065479dD507E1E3) [lido/CSVerifier]
    +++ description: Permissionless beacon-state proof verifier for a Community Staking Module. Valid proofs report validator balances, withdrawals and slashing to the connected module.
```

```diff
+   Status: CREATED
    contract GnosisSafe (eth:0xC52fC3081123073078698F1EAc2f1Dc7Bd71880f) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract OperatorGrid (eth:0xC69685E89Cefc327b43B7234AC646451B27c544d) [lido/OperatorGrid]
    +++ description: Registry of stVault node-operator groups and risk tiers. It defines per-tier share limits, reserve ratios, forced-rebalance thresholds and fees, coordinates two-party tier changes, and can jail vaults.
```

```diff
+   Status: CREATED
    contract Safe (eth:0xC7792b3F2B399bB0EdF53fECDceCeB97FBEB18AF) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract EmergencyProtectedTimelock (eth:0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316) [lido/EmergencyProtectedTimelock]
    +++ description: Timelock used by Dual Governance. Governance submits and schedules batches, anyone may execute a ready batch, and time-bounded emergency committees can activate emergency mode and execute already submitted proposals without the ordinary schedule delay.
```

```diff
+   Status: CREATED
    contract StakingVault (eth:0xd402937b3Ff3c187f727C1146a9E846275E9F711) [lido/StakingVault]
    +++ description: An isolated staking position that holds ETH for validators with 0x02 withdrawal credentials. The owner controls funds and validator operations, the depositor performs Beacon Chain deposits, and the node operator can force validator exits. Vaults normally use a beacon implementation but can irreversibly pin their current implementation.
```

```diff
+   Status: CREATED
    contract HashConsensus (eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288) [lido/HashConsensus]
    +++ description: Collects report hashes from an enumerable oracle committee and forwards a report to its processor once quorum agrees. It defines report frames, quorum, fast-lane members, and the report processor.
```

```diff
+   Status: CREATED
    contract ConsolidationBus (eth:0xd907CE33B4Be423823d1CFFe80BD147E8b8554C8) [lido/ConsolidationBus]
    +++ description: Queues validator consolidation batches and, after an execution delay, forwards proven EIP-7251 requests to ConsolidationGateway.
```

```diff
+   Status: CREATED
    contract FeeDistributor (eth:0xD99CC66fEC647E68294C6477B40fC7E0F6F618D0) [lido/FeeDistributor]
    +++ description: Receives a staking module's stETH fee shares and distributes them to node operators according to a Merkle tree submitted by its FeeOracle. Claims are accounted in stETH shares.
```

```diff
+   Status: CREATED
    contract CuratedModule (eth:0xDa5F930cE326EB5205085D66c72A4E79d60cB8C1) [lido/CuratedModule]
    +++ description: The permissioned Curated Staking Module. It manages approved node operators and validator keys, accepts deposits and top-ups from the StakingRouter, and processes validator lifecycle reports and penalties.
```

```diff
+   Status: CREATED
    contract CSModule (eth:0xdA7dE2ECdDfccC6c3AF10108Db212ACBBf9EA83F) [lido/CSModule]
    +++ description: Lido's permissionless Community Staking Module. It manages node operators and validator keys, accepts router deposits and top-ups, processes validator exits, and applies bond-backed penalties.
```

```diff
+   Status: CREATED
    contract TiebreakerSubCommittee (eth:0xDBfa0B8A15a503f25224fcA5F84a3853230A715C) [lido/TiebreakerSubCommittee]
    +++ description: A tiebreaker subcommittee whose members reach quorum on a proposal before forwarding it to the top-level tiebreaker committee.
```

```diff
+   Status: CREATED
    contract TriggerableWithdrawalsGateway (eth:0xDC00116a0D3E064427dA2600449cfD2566B3037B) [lido/TriggerableWithdrawalsGateway]
    +++ description: The permissioned entrypoint for full EIP-7002 validator withdrawals. It charges the current request fee, applies a replenishing global exit limit, forwards requests to WithdrawalVault, and notifies StakingRouter.
```

```diff
+   Status: CREATED
    contract Ejector (eth:0xe181A377A2d2BDE9A83f1474BC3DB7A412de091E) [lido/Ejector]
    +++ description: Submits triggerable full-withdrawal requests for validators. Node operators may voluntarily eject their own validators, while ValidatorStrikes can eject validators for poor performance.
```

```diff
+   Status: CREATED
    contract StakingVault (eth:0xE2cC063DEc5685718Bd57aAC6AEE9941b25b7c37) [lido/StakingVault]
    +++ description: An isolated staking position that holds ETH for validators with 0x02 withdrawal credentials. The owner controls funds and validator operations, the depositor performs Beacon Chain deposits, and the node operator can force validator exits. Vaults normally use a beacon implementation but can irreversibly pin their current implementation.
```

```diff
+   Status: CREATED
    contract Burner (eth:0xE76c52750019b80B43E36DF30bf4060EB73F573a) [lido/Burner]
    +++ description: Escrows stETH shares requested for cover or non-cover burning and burns them during an oracle report. Excess stETH can be recovered into the Lido protocol during migration.
```

```diff
+   Status: CREATED
    contract CuratedGate (eth:0xeF273Ca4A21Ba7B414Ae3C9f9b443038cb133F72) [lido/CuratedGate]
    +++ description: Merkle-gated onboarding contract for a curated Community Staking Module cohort. An eligible address consumes its proof to create a node operator with this gate's configured bond curve and metadata group.
```

```diff
+   Status: CREATED
    contract EasyTrack (eth:0xF0211b7660680B49De1A7E9f25C65660F0a13Fea) [lido/EasyTrack]
    +++ description: Optimistic Lido DAO motion system. Approved factories restrict the target and selector of each motion; LDO holders can object, and an unobstructed motion is executed through the EVMScriptExecutor after its delay.
```

```diff
+   Status: CREATED
    contract ValidatorStrikes (eth:0xf4618370a1fBf46905B16C10817c8CFaD924D6db) [lido/ValidatorStrikes]
    +++ description: Stores the oracle-provided Merkle root of validator performance strikes. Proven strike data can cause a poor-performing validator to be ejected and penalized.
```

```diff
+   Status: CREATED
    contract PredepositGuarantee (eth:0xF4bF42c6D6A0E38825785048124DBAD6c9eaaac3) [lido/PredepositGuarantee]
    +++ description: Protects StakingVault deposits by proving validator withdrawal credentials and requiring an initial predeposit before the remaining validator deposit is sent.
```

```diff
+   Status: CREATED
    contract DepositSecurityModule (eth:0xF573E9E3de1f86B085417ab294f56E7920B4e9Be) [lido/DepositSecurityModule]
    +++ description: Guardian-based circuit breaker for legacy staking-module deposits. Guardians can collectively pause deposits if a malicious or stale deposit is observed, while the owner configures guardians and resumes deposits.
```

```diff
+   Status: CREATED
    contract TiebreakerCoreCommittee (eth:0xf65614d73952Be91ce0aE7Dd9cFf25Ba15bEE2f5) [lido/TiebreakerCoreCommittee]
    +++ description: Top-level Dual Governance tiebreaker committee. Its members reach quorum to schedule a delayed governance proposal or resume a paused sealable contract when Dual Governance is tied.
```

```diff
+   Status: CREATED
    contract TokenManager (eth:0xf73a1260d222f447210581DDf212D915c09a3249) [lido/TokenManager]
    +++ description: Aragon TokenManager for LDO. Its ACL roles can issue supply, mint or burn LDO, assign vested balances, and revoke vesting.
```

```diff
+   Status: CREATED
    contract Safe (eth:0xf8Bfa395744Cb25fa4368Ffe2344Dc35546092d9) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract MEV Boost Relay Allowed List (eth:0xF95f069F9AD107938F6ba802a3da87892298610E) [lido/MEVBoostRelayAllowedList]
    +++ description: Registry of MEV-Boost relay endpoints supported by Lido node operators. The list distinguishes mandatory relays from optional relays and is consumed offchain.
```

```diff
+   Status: CREATED
    contract Community Staking Module Verifier (eth:0xfce7aB839e55de77730716D05b3553e45ab3A5Ba) [lido/CSVerifier]
    +++ description: Permissionless beacon-state proof verifier for a Community Staking Module. Valid proofs report validator balances, withdrawals and slashing to the connected module.
```

```diff
+   Status: CREATED
    contract StakingRouter (eth:0xFdDf38947aFB03C621C71b06C9C70bce73f12999) [lido/StakingRouter]
    +++ description: Coordinates Lido staking modules, allocates deposits and top-ups, tracks validator balances and exit states, and distributes staking rewards. Version 3 uses validator balances instead of validator counts and supports EIP-7251 compounding validators.
```

```diff
+   Status: CREATED
    contract EVMScriptExecutor (eth:0xFE5986E06210aC1eCC1aDCafc0cc7f8D63B3F977) [lido/EVMScriptExecutor]
    +++ description: EasyTrack execution adapter. It executes the Aragon CallsScript produced by an approved EasyTrack motion, making downstream calls from this contract's address.
```

```diff
+   Status: CREATED
    contract ParametersRegistry (eth:0xffC1C5d59CeAC6F6c27E701F04a70cb50474607C) [lido/ParametersRegistry]
    +++ description: Stores configurable Community Staking Module parameters, including bond curves, operator rewards, penalties, key limits, queue policy, performance thresholds, and validator-exit rules.
```

```diff
+   Status: CREATED
    contract Safe (eth:0xFFe21561251c49AdccFad065C94Fb4931dF49081) [GnosisSafe]
    +++ description: None
```
