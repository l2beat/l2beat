Generated with discovered.json: 0xeee06536c586f2abdce66ce16bf56e0af860c403

# Diff at Sun, 20 Dec 2026 09:39:30 GMT:

- id: b7d4aaa7
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@5898246caa8a70a5bff619959941d15a0ca33de7 block: 1796304235
- current timestamp: 1796304235

## Description

TimelockController modelling now credits a party with the timelock's permissions only when it can both propose and execute, or holds the admin role as a multisig or EOA. Morph Multisig 1 only executes, but it holds the admin role and can grant itself the proposer role, so its permissions are unchanged (now attributed to its admin role). Morph Multisig 2 proposes but cannot execute alone.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796304235 (main branch discovery), not current.

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) [GnosisSafe] {
    +++ description: None
      directlyReceivedPermissions.0.role:
-        ".Executor"
+        ".defaultAdminAC"
    }
```

Generated with discovered.json: 0x493dd49f57cc13af59414b26f9ce632159cce07e

# Diff at Mon, 14 Dec 2026 17:53:06 GMT:

- id: b13dce15
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796304235
- current timestamp: 1796304235

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796304235 (main branch discovery), not current.

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) [morph/L1Staking] {
    +++ description: Staking registry of the L2 sequencer set. It relays staker additions and removals to the L2 Staking contract through the messenger, which determines the L2 block-producing sequencer set. The Rollup does not reference it: L1 batch submission and slashing are authorized through the Submitter contract, so the stake, challenge-deposit and reward parameters here are not enforced by the Rollup.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x5300000000000000000000000000000000000015","eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"]
    }
```

```diff
    contract L1ETHGateway (eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) [morph/L1ETHGateway] {
    +++ description: Contract used to bridge ETH from L1 to L2.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x6f297C61B5C92eF107fFD30CD56AFFE5A273e841"]
    }
```

```diff
    contract L1USDCGateway (eth:0x2C8314f5AADa5D7a9D32eeFebFc43aCCAbe1b289) [morph/L1USDCGateway] {
    +++ description: Contract used to bridge USDC tokens from L1 to L2.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x6f297C61B5C92eF107fFD30CD56AFFE5A273e841","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xe34c91815d7fc18A9e2148bcD4241d0a5848b693"]
    }
```

```diff
    contract ProxyAdmin (eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) [morph/L1MessageQueueWithGasPriceOracle] {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60","eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304","eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"]
    }
```

```diff
    contract L1StandardERC20Gateway (eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) [morph/L1StandardERC20Gateway] {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x3D602d80600A3D3981F3363d3d373d3D3D363d73","eth:0x6f297C61B5C92eF107fFD30CD56AFFE5A273e841"]
    }
```

```diff
    contract TimelockController (eth:0x542675E90E269F20ecbb9e0095d4751ac155B530) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 0s.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x6082B6819Cc1D8aA0F3194971a2A116679F7C209"]
    }
```

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) [morph/MultipleVersionRollupVerifier] {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1GatewayRouter (eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) [morph/L1GatewayRouter] {
    +++ description: Main entrypoint for depositing ETH and ERC20 tokens, which are then forwarded to the correct escrow.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) [morph/Rollup] {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the proof system. Sequencing and proposing are permissioned to the active submitters registered and staked in the Submitter contract. If the EnforcedTxGateway is not paused, any submitter must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the submitters are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x0D2Dcc6deE4E4Cac6E840C4C2e8c6D040d0C2e6D","eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0x34b73b30B634B2103732bb903B32b934b334B2b9","eth:0x616c726561647920696e206368616c6c656e6765"]
    }
```

```diff
    contract ProxyAdmin (eth:0x8654061457582c867B77A3a9f4ca714dFc84Ec17) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ZkEvmVerifierV1 (eth:0x9774CE99E8Ab3f13582bC6c2Bd2832e5A25C4624) [morph/ZkEvmVerifierV1] {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CustomERC20Gateway (eth:0xA534BAdd09b4C62B7B1C32C41dF310AA17b52ef1) [morph/L1CustomERC20Gateway] {
    +++ description: Contract used to bridge ERC20 tokens with custom L2 representations from L1 to L2. It allows to change the token mappings.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x6f297C61B5C92eF107fFD30CD56AFFE5A273e841"]
    }
```

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract EnforcedTxGateway (eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) [morph/EnforcedTxGateway] {
    +++ description: Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: false.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1USDCGatewayLegacy (eth:0xc9045350712A1DCC3A74Eca18Bc985424Bbe7535) [morph/L1USDCGateway] {
    +++ description: Contract used to bridge USDC tokens from L1 to L2.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1199E23C0baE9710cCd9F645FA57794e5D469D06","eth:0x6f297C61B5C92eF107fFD30CD56AFFE5A273e841","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"]
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) [morph/L1CrossDomainMessenger] {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender. The ETH released by relayed L2 -> L1 messages passes a token bucket rate limiter.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x5300000000000000000000000000000000000007"]
    }
```

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Submitter (eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6) [morph/Submitter] {
    +++ description: Registry and ETH staking contract for the accounts allowed to commit transaction batches and propose state roots to the Rollup. The owner whitelists submitters, who are active only while registered, not withdrawing and staked at or above the minimum. When a submitter's batch is successfully challenged, the Rollup slashes the submitter's whole stake through this contract: the configured reward share is forwarded to the Rollup for the challenger and the remainder accrues to the owner. Stake withdrawals are claimable only once the batch committed at withdrawal time is finalized.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ZkEvmVerifierV1 (eth:0xFF31F579F723e0493D969B46095FE718ebf4401A) [morph/ZkEvmVerifierV1] {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Whitelist (eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984) [morph/Whitelist] {
    +++ description: Generic whitelist. Currently used to whitelist addresses that can send or relay messages to/from L2 without paying for L2 gas.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x5e274507658d2e4d94ee34648e5e1599fbc24565

# Diff at Mon, 07 Dec 2026 10:11:18 GMT:

- id: e3f2eaa5
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796304235
- current timestamp: 1796304235

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796304235 (main branch discovery), not current.

```diff
    contract ZkEvmVerifierV1 (eth:0x9774CE99E8Ab3f13582bC6c2Bd2832e5A25C4624) [morph/ZkEvmVerifierV1] {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract EnforcedTxGateway (eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) [morph/EnforcedTxGateway] {
    +++ description: Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: false.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract ZkEvmVerifierV1 (eth:0xFF31F579F723e0493D969B46095FE718ebf4401A) [morph/ZkEvmVerifierV1] {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

Generated with discovered.json: 0x10b7caea6ceb4a8387b4d836b35aeaf30911b249

# Diff at Thu, 03 Dec 2026 13:30:19 GMT:

- id: 2b4ba3b1
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@346073d66f04ed36382ddd93b601928808fc14f4 block: 1793703220
- current timestamp: 1796304235

## Description

L1CrossDomainMessenger upgrade ([diff](https://disco.l2beat.com/diff/eth:0x0cC37d5239F9027A1269f53D83c73084D538f3a9/eth:0xEF79553fcB2bCDDD1B16C44cB3EE163d06479F1B)): a token bucket now limits the ETH that `proveAndRelayMessage` releases. It is enabled with a capacity of 200 ETH and a refill of 200 ETH per day, while the messenger holds about 4295 ETH. All ETH withdrawals share the bucket. A relay reverts until the bucket covers it, and a message carrying more than the capacity cannot be relayed. Messages without ETH (ERC-20 withdrawals) are not limited.

New role `rateLimitAdmin`, held by Morph Multisig 2 (3 of 5). It can only tighten the limit, down to zero, which blocks all ETH withdrawals. Only the owner, Morph Multisig 1 (4 of 6), can loosen or disable it.

Config: new template shape, rate limiter fields and the `rateLimitAdmin` permission. Research: exit mechanism and milestone.

## Watched changes

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) [GnosisSafe] {
    +++ description: None
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304","description":"tighten the ETH rate limit: enable it or lower its capacity and refill rate, down to zero, which blocks every L2 -> L1 message that carries ETH.","role":".rateLimitAdmin"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) [morph/L1CrossDomainMessenger] {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender. The ETH released by relayed L2 -> L1 messages passes a token bucket rate limiter.
      sourceHashes.1:
-        "0xa9970d78ff281a8a07d08c5be88cdd0c2ec926c46e6f34509a67a27df762ffdf"
+        "0x71cc358742162069e05184710bc9770b5c466597c285af28d957be8bda2edc60"
      values.$implementation:
-        "eth:0x0cC37d5239F9027A1269f53D83c73084D538f3a9"
+        "eth:0xEF79553fcB2bCDDD1B16C44cB3EE163d06479F1B"
      values.$pastUpgrades.3:
+        ["2026-12-01T03:19:35.000Z","0x59209a0960aebba56f3333e90425151d029433990f6d35ef6fc321bdf661c39a",["eth:0xEF79553fcB2bCDDD1B16C44cB3EE163d06479F1B"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Token bucket limiting the ETH released by relayed L2 -> L1 messages: `capacity` wei at once, refilled at `rate` wei per second. A message carrying more than `capacity` reverts.
+++ severity: MEDIUM
      values.currentETHRateLimiterState:
+        {"isEnabled":true,"capacity":"200000000000000000000","rate":2314814814814814}
+++ severity: MEDIUM
      values.rateLimitAdmin:
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      implementationNames.eth:0x0cC37d5239F9027A1269f53D83c73084D538f3a9:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xEF79553fcB2bCDDD1B16C44cB3EE163d06479F1B:
+        "L1CrossDomainMessenger"
    }
```

## Source code changes

```diff
.../L1CrossDomainMessenger.sol                     | 275 +++++++++++++++++++--
 1 file changed, 258 insertions(+), 17 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793703220 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) [morph/L1CrossDomainMessenger] {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender. The ETH released by relayed L2 -> L1 messages passes a token bucket rate limiter.
      description:
-        "Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender."
+        "Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender. The ETH released by relayed L2 -> L1 messages passes a token bucket rate limiter."
      fieldMeta.rateLimitAdmin:
+        {"severity":"MEDIUM"}
      fieldMeta.currentETHRateLimiterState:
+        {"severity":"MEDIUM","description":"Token bucket limiting the ETH released by relayed L2 -> L1 messages: `capacity` wei at once, refilled at `rate` wei per second. A message carrying more than `capacity` reverts."}
    }
```

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) [GnosisSafe] {
    +++ description: None
      receivedPermissions.6.description:
-        "set critical configs and contract references and pause/unpause."
+        "set critical configs and contract references, pause/unpause, set or disable the ETH rate limit and appoint the rate limit admin."
    }
```

Generated with discovered.json: 0x794989a55c66b35d494062149d27b8c3679e9afa

# Diff at Thu, 05 Nov 2026 08:58:39 GMT:

- id: 6d82e27f
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@92a563dab6932b2cedd6791c3571d1d33fc43c20 block: 1793703220
- current timestamp: 1793703220

## Description

The new SP1 verifier is critical from its registration.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793703220 (main branch discovery), not current.

```diff
    contract ZkEvmVerifierV1 (eth:0xFF31F579F723e0493D969B46095FE718ebf4401A) [morph/ZkEvmVerifierV1] {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      critical:
+        {"sinceTimestamp":1793671775}
    }
```

Generated with discovered.json: 0xa38b7ce54c2704db96d1228658f772af49d24fb0

# Diff at Tue, 03 Nov 2026 15:45:06 GMT:

- id: 2d9dd70d
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@5dabdf7cb402311ede1c313c1891f2094a550030 block: 1790851283
- current timestamp: 1793703220

## Description

A new ZkEvmVerifierV1 (https://etherscan.io/address/0xFF31F579F723e0493D969B46095FE718ebf4401A, deployed 2026-11-02) with the same source as the previous one but a new programVkey (0x0084f08a…2902) was registered in the MultipleVersionRollupVerifier as the latest verifier from batch 64600. The vkey is the Morph guest program v0.6.4 (commit 1cee926534d031fd9f41d6b3cf3edda6da467f57, still SP1 v6.2.0), reproduced and added to programHashes: it upgrades the morph-reth dependencies and schedules the Jade and Celadon hardforks (Celadon on mainnet at 2026-11-04 06:00 UTC).

## Watched changes

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) [morph/MultipleVersionRollupVerifier] {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      values.latestVerifier.1.verifier:
-        "eth:0x651cA600813fC0126225b727EDbA617949b1d1c9"
+        "eth:0xFF31F579F723e0493D969B46095FE718ebf4401A"
      values.latestVerifier.1.startBatchIndex:
-        60478
+        64600
    }
```

```diff
-   Status: DELETED
    contract ZkEvmVerifierV1 (eth:0x651cA600813fC0126225b727EDbA617949b1d1c9) [morph/ZkEvmVerifierV1]
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (eth:0xFF31F579F723e0493D969B46095FE718ebf4401A) [morph/ZkEvmVerifierV1]
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
```

## Source code changes

```diff
.../ZkEvmVerifierV1-eth:0xFF31F579F723e0493D969B46095FE718ebf4401A.sol}   | 0
 1 file changed, 0 insertions(+), 0 deletions(-)
```

Generated with discovered.json: 0x5e8078628d435c8d6294bee62d129b60fd2d612f

# Diff at Sat, 24 Oct 2026 16:41:06 GMT:

- id: a9649894
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@466c0ed155939c67d1118322a0272a7923e178e7 block: 1790851283
- current timestamp: 1790851283

## Description

`tokenMapping`, `rewardPercentage`, `stakingValue` and `minimumStake` are MEDIUM: listings and incentives, not safety rules.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790851283 (main branch discovery), not current.

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) [morph/L1Staking] {
    +++ description: Staking registry of the L2 sequencer set. It relays staker additions and removals to the L2 Staking contract through the messenger, which determines the L2 block-producing sequencer set. The Rollup does not reference it: L1 batch submission and slashing are authorized through the Submitter contract, so the stake, challenge-deposit and reward parameters here are not enforced by the Rollup.
      fieldMeta.rewardPercentage.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.stakingValue.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract L1CustomERC20Gateway (eth:0xA534BAdd09b4C62B7B1C32C41dF310AA17b52ef1) [morph/L1CustomERC20Gateway] {
    +++ description: Contract used to bridge ERC20 tokens with custom L2 representations from L1 to L2. It allows to change the token mappings.
      fieldMeta.tokenMapping.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Submitter (eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6) [morph/Submitter] {
    +++ description: Registry and ETH staking contract for the accounts allowed to commit transaction batches and propose state roots to the Rollup. The owner whitelists submitters, who are active only while registered, not withdrawing and staked at or above the minimum. When a submitter's batch is successfully challenged, the Rollup slashes the submitter's whole stake through this contract: the configured reward share is forwarded to the Rollup for the challenger and the remainder accrues to the owner. Stake withdrawals are claimable only once the batch committed at withdrawal time is finalized.
      fieldMeta.minimumStake.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rewardPercentage.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0xeeab701c6beeddd65f048e415597faefef282343

# Diff at Fri, 16 Oct 2026 09:37:48 GMT:

- id: becbbba7
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1790851283
- current timestamp: 1790851283

## Description

Ossification review: whitelist checker HIGH and Whitelist critical (forced-inclusion path), L1Staking retired, role holders MEDIUM.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790851283 (main branch discovery), not current.

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) [morph/L1Staking] {
    +++ description: Staking registry of the L2 sequencer set. It relays staker additions and removals to the L2 Staking contract through the messenger, which determines the L2 block-producing sequencer set. The Rollup does not reference it: L1 batch submission and slashing are authorized through the Submitter contract, so the stake, challenge-deposit and reward parameters here are not enforced by the Rollup.
      critical:
-        true
+        {"untilTimestamp":1790063675}
      fieldMeta.OTHER_STAKING:
-        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract L1ETHGateway (eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) [morph/L1ETHGateway] {
    +++ description: Contract used to bridge ETH from L1 to L2.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"},"$admin":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1USDCGateway (eth:0x2C8314f5AADa5D7a9D32eeFebFc43aCCAbe1b289) [morph/L1USDCGateway] {
    +++ description: Contract used to bridge USDC tokens from L1 to L2.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) [morph/L1MessageQueueWithGasPriceOracle] {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L1StandardERC20Gateway (eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) [morph/L1StandardERC20Gateway] {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"},"$admin":{"severity":"MEDIUM"}}
    }
```

```diff
    contract TimelockController (eth:0x542675E90E269F20ecbb9e0095d4751ac155B530) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 0s.
      fieldMeta.Executor.severity:
+        "MEDIUM"
      fieldMeta.defaultAdminAC:
+        {"severity":"MEDIUM"}
      fieldMeta.accessControl:
+        {"severity":"MEDIUM"}
      fieldMeta.Proposer:
+        {"severity":"MEDIUM"}
      fieldMeta.Canceller:
+        {"severity":"MEDIUM"}
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) [morph/MultipleVersionRollupVerifier] {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L1GatewayRouter (eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) [morph/L1GatewayRouter] {
    +++ description: Main entrypoint for depositing ETH and ERC20 tokens, which are then forwarded to the correct escrow.
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) [morph/Rollup] {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the proof system. Sequencing and proposing are permissioned to the active submitters registered and staked in the Submitter contract. If the EnforcedTxGateway is not paused, any submitter must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the submitters are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ProxyAdmin (eth:0x8654061457582c867B77A3a9f4ca714dFc84Ec17) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1CustomERC20Gateway (eth:0xA534BAdd09b4C62B7B1C32C41dF310AA17b52ef1) [morph/L1CustomERC20Gateway] {
    +++ description: Contract used to bridge ERC20 tokens with custom L2 representations from L1 to L2. It allows to change the token mappings.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract EnforcedTxGateway (eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) [morph/EnforcedTxGateway] {
    +++ description: Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: false.
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L1USDCGatewayLegacy (eth:0xc9045350712A1DCC3A74Eca18Bc985424Bbe7535) [morph/L1USDCGateway] {
    +++ description: Contract used to bridge USDC tokens from L1 to L2.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) [morph/L1CrossDomainMessenger] {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      fieldMeta.$admin:
+        {"severity":"MEDIUM"}
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract Submitter (eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6) [morph/Submitter] {
    +++ description: Registry and ETH staking contract for the accounts allowed to commit transaction batches and propose state roots to the Rollup. The owner whitelists submitters, who are active only while registered, not withdrawing and staked at or above the minimum. When a submitter's batch is successfully challenged, the Rollup slashes the submitter's whole stake through this contract: the configured reward share is forwarded to the Rollup for the challenger and the remainder accrues to the owner. Stake withdrawals are claimable only once the batch committed at withdrawal time is finalized.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Whitelist (eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984) [morph/Whitelist] {
    +++ description: Generic whitelist. Currently used to whitelist addresses that can send or relay messages to/from L2 without paying for L2 gas.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x089ab5a234f441f3eb740a5aaa2221af7ed08d11

# Diff at Sun, 04 Oct 2026 05:55:34 GMT:

- id: 61ebe464
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1790851283
- current timestamp: 1790851283

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790851283 (main branch discovery), not current.

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) [morph/L1Staking] {
    +++ description: Staking registry of the L2 sequencer set. It relays staker additions and removals to the L2 Staking contract through the messenger, which determines the L2 block-producing sequencer set. The Rollup does not reference it: L1 batch submission and slashing are authorized through the Submitter contract, so the stake, challenge-deposit and reward parameters here are not enforced by the Rollup.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) [morph/L1MessageQueueWithGasPriceOracle] {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      fieldMeta.maxGasLimit.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract L1GatewayRouter (eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) [morph/L1GatewayRouter] {
    +++ description: Main entrypoint for depositing ETH and ERC20 tokens, which are then forwarded to the correct escrow.
      fieldMeta.erc20Gateways.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) [morph/Rollup] {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the proof system. Sequencing and proposing are permissioned to the active submitters registered and staked in the Submitter contract. If the EnforcedTxGateway is not paused, any submitter must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the submitters are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ZkEvmVerifierV1 (eth:0x9774CE99E8Ab3f13582bC6c2Bd2832e5A25C4624) [morph/ZkEvmVerifierV1] {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      critical:
+        {"sinceTimestamp":1779354407}
    }
```

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) [GnosisSafe] {
    +++ description: None
      critical:
-        {"sinceTimestamp":1729764539}
      fieldMeta:
-        {"GnosisSafe_modules":{"severity":"HIGH"},"$threshold":{"severity":"HIGH"}}
    }
```

```diff
    contract EnforcedTxGateway (eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) [morph/EnforcedTxGateway] {
    +++ description: Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: false.
      fieldMeta.feeVault.severity:
-        "HIGH"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) [morph/L1CrossDomainMessenger] {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      fieldMeta.maxReplayTimes:
-        {"severity":"HIGH"}
      fieldMeta.feeVault.severity:
-        "HIGH"
    }
```

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) [GnosisSafe] {
    +++ description: None
      critical:
-        {"sinceTimestamp":1737455087}
      fieldMeta:
-        {"GnosisSafe_modules":{"severity":"HIGH"},"$threshold":{"severity":"HIGH"}}
    }
```

```diff
    contract Submitter (eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6) [morph/Submitter] {
    +++ description: Registry and ETH staking contract for the accounts allowed to commit transaction batches and propose state roots to the Rollup. The owner whitelists submitters, who are active only while registered, not withdrawing and staked at or above the minimum. When a submitter's batch is successfully challenged, the Rollup slashes the submitter's whole stake through this contract: the configured reward share is forwarded to the Rollup for the challenger and the remainder accrues to the owner. Stake withdrawals are claimable only once the batch committed at withdrawal time is finalized.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x78731ad7bc5525b258480e0764c9fde50ecb4852

# Diff at Thu, 01 Oct 2026 11:10:41 GMT:

- id: 3887ddb4
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed7cdd77b1978c118fb9b1f824ae6cb10dfb566e block: 1790080873
- current timestamp: 1790851283

## Description

A Rollup challenger EOA (eth:0xAa54d89A2B420F286Db0C19732D07abe08E6b442) set an EIP-7702 delegation (no previous delegation) to MetaMask's `EIP7702StatelessDeleGator` v1.3.0 (eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B).

## Watched changes

```diff
    EOA (eth:0xAa54d89A2B420F286Db0C19732D07abe08E6b442) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      sourceHashes:
+        ["0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"]
      values:
+        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0xAa54d89A2B420F286Db0C19732D07abe08E6b442","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0x92af0176a7cce342bb4d9b4a5da3322f3bd575abd9be6d24ec51f986b8f734c8","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

Generated with discovered.json: 0x5abeffdd6e87a7301ae01f5d03c6502ad2cfb0cb

# Diff at Wed, 30 Sep 2026 07:45:40 GMT:

- id: 2baa9adc
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1790080873
- current timestamp: 1790080873

## Description

Config: model proposers of open-executor timelocks in the shared TimelockController template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790080873 (main branch discovery), not current.

```diff
    contract TimelockController (eth:0x542675E90E269F20ecbb9e0095d4751ac155B530) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 0s.
      fieldMeta.Executor:
+        {"description":"Executing proposals is only open to all addresses if this resolves to the 0x0 address"}
    }
```

Generated with discovered.json: 0x6408770684e948b9aa3c44876ee01501b42ddc0e

# Diff at Tue, 22 Sep 2026 13:48:16 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1786719775
- current timestamp: 1790080873

## Description

Rollup upgrade https://disco.l2beat.com/diff/eth:0xaC3C379D772f3520B34690d32BA14510ab36C3fB/eth:0x213CE22b487B71Ac68a1B5b12d2b93D1AF30Ea1d: batch commitment, state proposal and slashing are now authorized through a new staked Submitter contract (owned by Morph Multisig) instead of L1Staking. The never-verified BLS signature input was removed.

A new SP1 verifier was registered with a new program vkey (Morph v0.6.3 guest program, reproduced from source).

## Watched changes

```diff
    contract ProxyAdmin (eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6","role":"admin"}
    }
```

```diff
    EOA (eth:0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6","description":"Actors allowed to commit transaction batches and propose and prove state roots while staked at or above the minimum.","role":".submitters"}
    }
```

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) [morph/MultipleVersionRollupVerifier] {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      values.latestVerifier.1.verifier:
-        "eth:0xD9F24400816c4CC1a3cBb9B851C9B0bAB63Ad692"
+        "eth:0x651cA600813fC0126225b727EDbA617949b1d1c9"
      values.latestVerifier.1.startBatchIndex:
-        54332
+        60478
    }
```

```diff
    EOA (eth:0x6aB0E960911b50f6d14f249782ac12EC3E7584A0) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6","description":"Actors allowed to commit transaction batches and propose and prove state roots while staked at or above the minimum.","role":".submitters"}
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) [morph/Rollup] {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the proof system. Sequencing and proposing are permissioned to the active submitters registered and staked in the Submitter contract. If the EnforcedTxGateway is not paused, any submitter must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the submitters are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      sourceHashes.1:
-        "0x9505004977004cf77ebe02c63bae0f3420673028462e69fe68350d91356eb33b"
+        "0xf24c39e5b0d3851769ddbafcad7ce6770f9aac6e89c6b220c902ab07d97ab225"
      values.$implementation:
-        "eth:0xaC3C379D772f3520B34690d32BA14510ab36C3fB"
+        "eth:0x213CE22b487B71Ac68a1B5b12d2b93D1AF30Ea1d"
      values.$pastUpgrades.11:
+        ["2026-09-22T07:54:35.000Z","0xdeb5268cbec1b47c77ad46cb8dd29491833e45ae374d2905f94f4e0499e8110e",["eth:0x213CE22b487B71Ac68a1B5b12d2b93D1AF30Ea1d"]]
      values.$upgradeCount:
-        11
+        12
      values.l1StakingContract:
-        "eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
+++ description: Batch index at which the Rollup switched batch-submission authorization to the Submitter contract; batches above it are attributed to a single submitter account.
      values.legacyCutoverBatchIndex:
+        60477
+++ severity: HIGH
      values.submitterContract:
+        "eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6"
      implementationNames.eth:0xaC3C379D772f3520B34690d32BA14510ab36C3fB:
-        "Rollup"
      implementationNames.eth:0x213CE22b487B71Ac68a1B5b12d2b93D1AF30Ea1d:
+        "Rollup"
    }
```

```diff
    EOA (eth:0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6","description":"Actors allowed to commit transaction batches and propose and prove state roots while staked at or above the minimum.","role":".submitters"}
    }
```

```diff
-   Status: DELETED
    contract ZkEvmVerifierV1 (eth:0xD9F24400816c4CC1a3cBb9B851C9B0bAB63Ad692) [morph/ZkEvmVerifierV1]
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
```

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) [GnosisSafe] {
    +++ description: None
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6","description":"add and remove submitters (batch committers/proposers), set the minimum stake, the challenge deposit and the slashing reward share, and withdraw the non-rewarded remainder of slashed stakes.","role":".owner"}
      receivedPermissions.20:
+        {"permission":"upgrade","from":"eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6","role":"admin","via":[{"address":"eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"},{"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}]}
    }
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (eth:0x651cA600813fC0126225b727EDbA617949b1d1c9) [morph/ZkEvmVerifierV1]
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
```

```diff
+   Status: CREATED
    contract Submitter (eth:0xf2d50000C994565A4742059802fdbb0BEE1CBef6) [morph/Submitter]
    +++ description: Registry and ETH staking contract for the accounts allowed to commit transaction batches and propose state roots to the Rollup. The owner whitelists submitters, who are active only while registered, not withdrawing and staked at or above the minimum. When a submitter's batch is successfully challenged, the Rollup slashes the submitter's whole stake through this contract: the configured reward share is forwarded to the Rollup for the challenger and the remainder accrues to the owner. Stake withdrawals are claimable only once the batch committed at withdrawal time is finalized.
```

## Source code changes

```diff
.../{.flat@1786719775 => .flat}/Rollup/Rollup.sol  | 307 ++------
 .../projects/morph/.flat/Submitter/Submitter.sol   | 802 +++++++++++++++++++
 .../Submitter/TransparentUpgradeableProxy.p.sol    | 864 +++++++++++++++++++++
 ...0x651cA600813fC0126225b727EDbA617949b1d1c9.sol} |   0
 4 files changed, 1747 insertions(+), 226 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786719775 (main branch discovery), not current.

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) [morph/L1Staking] {
    +++ description: Staking registry of the L2 sequencer set. It relays staker additions and removals to the L2 Staking contract through the messenger, which determines the L2 block-producing sequencer set. The Rollup does not reference it: L1 batch submission and slashing are authorized through the Submitter contract, so the stake, challenge-deposit and reward parameters here are not enforced by the Rollup.
      description:
-        "Contract keeping track of stakers which act as sequencers/proposes. It is responsible for staker registration and withdrawals and for verifying BLS signatures of stakers (currently not implemented)."
+        "Staking registry of the L2 sequencer set. It relays staker additions and removals to the L2 Staking contract through the messenger, which determines the L2 block-producing sequencer set. The Rollup does not reference it: L1 batch submission and slashing are authorized through the Submitter contract, so the stake, challenge-deposit and reward parameters here are not enforced by the Rollup."
    }
```

```diff
    EOA (eth:0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796) {
    +++ description: None
      receivedPermissions.0.description:
-        "Actors allowed to commit transaction batches and propose and prove state roots"
+        "Stakers relayed to the L2 Staking contract as the L2 sequencer set. This does not authorize committing batches or proposing state roots on L1, which the Submitter contract controls."
    }
```

```diff
    EOA (eth:0x6aB0E960911b50f6d14f249782ac12EC3E7584A0) {
    +++ description: None
      receivedPermissions.0.description:
-        "Actors allowed to commit transaction batches and propose and prove state roots"
+        "Stakers relayed to the L2 Staking contract as the L2 sequencer set. This does not authorize committing batches or proposing state roots on L1, which the Submitter contract controls."
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) [morph/Rollup] {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the proof system. Sequencing and proposing are permissioned to the active submitters registered and staked in the Submitter contract. If the EnforcedTxGateway is not paused, any submitter must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the submitters are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      description:
-        "The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the Sequencers are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`."
+        "The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the proof system. Sequencing and proposing are permissioned to the active submitters registered and staked in the Submitter contract. If the EnforcedTxGateway is not paused, any submitter must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the submitters are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`."
      fieldMeta.l1StakingContract:
-        {"severity":"HIGH"}
      fieldMeta.submitterContract:
+        {"severity":"HIGH"}
      fieldMeta.legacyCutoverBatchIndex:
+        {"description":"Batch index at which the Rollup switched batch-submission authorization to the Submitter contract; batches above it are attributed to a single submitter account."}
    }
```

```diff
    EOA (eth:0x76F91869161dC4348230D5F60883Dd17462035f4) {
    +++ description: None
      receivedPermissions.0.description:
-        "Actors allowed to commit transaction batches and propose and prove state roots"
+        "Stakers relayed to the L2 Staking contract as the L2 sequencer set. This does not authorize committing batches or proposing state roots on L1, which the Submitter contract controls."
    }
```

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "whitelist stakers (sequencer/proposer), remove stakers, manage staking and slashing amount and reward config."
+        "whitelist and remove stakers (the L2 sequencer set relayed to L2) and manage the staking, slashing and reward config of this contract."
    }
```

```diff
    EOA (eth:0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80) {
    +++ description: None
      receivedPermissions.0.description:
-        "Actors allowed to commit transaction batches and propose and prove state roots"
+        "Stakers relayed to the L2 Staking contract as the L2 sequencer set. This does not authorize committing batches or proposing state roots on L1, which the Submitter contract controls."
    }
```

```diff
    contract ZkEvmVerifierV1 (eth:0xD9F24400816c4CC1a3cBb9B851C9B0bAB63Ad692) [morph/ZkEvmVerifierV1] {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      critical:
-        true
    }
```

```diff
    EOA (eth:0xf0e11a8EA095Cc915f5a7e420928d396ed1Bb7e4) {
    +++ description: None
      receivedPermissions.0.description:
-        "Actors allowed to commit transaction batches and propose and prove state roots"
+        "Stakers relayed to the L2 Staking contract as the L2 sequencer set. This does not authorize committing batches or proposing state roots on L1, which the Submitter contract controls."
    }
```

Generated with discovered.json: 0x40574d6f99e39d627c72219a15aaaa4eaddfc7c0

# Diff at Mon, 21 Sep 2026 11:24:03 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1786719775
- current timestamp: 1786719775

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786719775 (main branch discovery), not current.

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) [morph/L1Staking] {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for staker registration and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      fieldMeta.rewardPercentage:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_STAKING:
+        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1ETHGateway (eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) [morph/L1ETHGateway] {
    +++ description: Contract used to bridge ETH from L1 to L2.
      fieldMeta.router:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.counterpart:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1USDCGateway (eth:0x2C8314f5AADa5D7a9D32eeFebFc43aCCAbe1b289) [morph/L1USDCGateway] {
    +++ description: Contract used to bridge USDC tokens from L1 to L2.
      fieldMeta.withdrawPaused:
+        {"severity":"MEDIUM"}
      fieldMeta.depositPaused:
+        {"severity":"MEDIUM"}
      fieldMeta.circleCaller:
+        {"severity":"HIGH"}
      fieldMeta.l2USDC:
+        {"severity":"HIGH"}
      fieldMeta.router:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.counterpart:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) [morph/L1MessageQueueWithGasPriceOracle] {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      fieldMeta.ENFORCED_TX_GATEWAAY:
+        {"severity":"HIGH"}
      fieldMeta.ROLLUP_CONTRACT:
+        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardERC20Gateway (eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) [morph/L1StandardERC20Gateway] {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      fieldMeta.l2TokenImplementation:
+        {"severity":"HIGH"}
      fieldMeta.l2TokenFactory:
+        {"severity":"HIGH"}
      fieldMeta.router:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.counterpart:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract TimelockController (eth:0x542675E90E269F20ecbb9e0095d4751ac155B530) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 0s.
      fieldMeta.getMinDelay:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.Proposer:
+        {"severity":"HIGH"}
      fieldMeta.Canceller:
+        {"severity":"HIGH"}
      fieldMeta.Executor:
+        {"severity":"HIGH"}
    }
```

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) [morph/MultipleVersionRollupVerifier] {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1GatewayRouter (eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) [morph/L1GatewayRouter] {
    +++ description: Main entrypoint for depositing ETH and ERC20 tokens, which are then forwarded to the correct escrow.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) [morph/Rollup] {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the Sequencers are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      fieldMeta.rollupDelayPeriod:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0x8654061457582c867B77A3a9f4ca714dFc84Ec17) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1CustomERC20Gateway (eth:0xA534BAdd09b4C62B7B1C32C41dF310AA17b52ef1) [morph/L1CustomERC20Gateway] {
    +++ description: Contract used to bridge ERC20 tokens with custom L2 representations from L1 to L2. It allows to change the token mappings.
      fieldMeta.router:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.counterpart:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract EnforcedTxGateway (eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) [morph/EnforcedTxGateway] {
    +++ description: Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: false.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1USDCGatewayLegacy (eth:0xc9045350712A1DCC3A74Eca18Bc985424Bbe7535) [morph/L1USDCGateway] {
    +++ description: Contract used to bridge USDC tokens from L1 to L2.
      fieldMeta.withdrawPaused:
+        {"severity":"MEDIUM"}
      fieldMeta.depositPaused:
+        {"severity":"MEDIUM"}
      fieldMeta.circleCaller:
+        {"severity":"HIGH"}
      fieldMeta.l2USDC:
+        {"severity":"HIGH"}
      fieldMeta.router:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.counterpart:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) [morph/L1CrossDomainMessenger] {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      fieldMeta.maxReplayTimes:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Whitelist (eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984) [morph/Whitelist] {
    +++ description: Generic whitelist. Currently used to whitelist addresses that can send or relay messages to/from L2 without paying for L2 gas.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x2347c5ae1e9f722259b1bf6739834cd4316ee7b3

# Diff at Fri, 18 Sep 2026 10:24:51 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1786719775
- current timestamp: 1786719775

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786719775 (main branch discovery), not current.

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) [morph/L1Staking] {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for staker registration and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      critical:
+        true
      fieldMeta:
+        {"rollupContract":{"severity":"HIGH"},"stakingValue":{"severity":"HIGH"},"challengeDeposit":{"severity":"HIGH"},"withdrawalLockBlocks":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1ETHGateway (eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) [morph/L1ETHGateway] {
    +++ description: Contract used to bridge ETH from L1 to L2.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0x2C8314f5AADa5D7a9D32eeFebFc43aCCAbe1b289","role":"admin"}
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0xA534BAdd09b4C62B7B1C32C41dF310AA17b52ef1","role":"admin"}
      directlyReceivedPermissions.9:
+        {"permission":"upgrade","from":"eth:0xc9045350712A1DCC3A74Eca18Bc985424Bbe7535","role":"admin"}
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) [morph/L1MessageQueueWithGasPriceOracle] {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"},"maxGasLimit":{"severity":"HIGH"},"whitelistChecker":{"severity":"HIGH"},"l2BaseFee":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1StandardERC20Gateway (eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) [morph/L1StandardERC20Gateway] {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract TimelockController (eth:0x542675E90E269F20ecbb9e0095d4751ac155B530) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 0s.
      critical:
+        true
      fieldMeta:
+        {"getMinDelayFormatted":{"severity":"HIGH"},"accessControl":{"severity":"HIGH"}}
    }
```

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) [morph/MultipleVersionRollupVerifier] {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      critical:
+        true
      fieldMeta:
+        {"latestVerifier":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1GatewayRouter (eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) [morph/L1GatewayRouter] {
    +++ description: Main entrypoint for depositing ETH and ERC20 tokens, which are then forwarded to the correct escrow.
+++ severity: HIGH
      values.erc20Gateways:
+        {"eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2":"eth:0x788890Ba6f105ccA373c4ff01055CD34De01877F","eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599":"eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7":"eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8","eth:0xC7c542d4c390ed29e976e5BaDAE27b9FfaC82504":"eth:0xA534BAdd09b4C62B7B1C32C41dF310AA17b52ef1","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F":"eth:0xA534BAdd09b4C62B7B1C32C41dF310AA17b52ef1","eth:0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0":"eth:0xA00Bc264cdA71d4cBFdA64Fed2482A2c99A62575","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48":"eth:0x2C8314f5AADa5D7a9D32eeFebFc43aCCAbe1b289","eth:0x93642584E3df107c545B950fDE39ec87C219bb14":"eth:0x6C5C4e930b7B53F482B2F2ed5f37CF78C15a9388","eth:0x1292c9CD6a0Ec0659FB32c4B537A446f7cEA95cd":"eth:0x5B2FB4559eB2Df181F571B46a7fCED29E904a6cC","eth:0x9776479041b09Fd05a39367489abb43697a6E555":"eth:0x5B2FB4559eB2Df181F571B46a7fCED29E904a6cC","eth:0x54D2252757e1672EEaD234D27B1270728fF90581":"eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8","eth:0x11eeF04c884E24d9B7B4760e7476D06ddF797f36":"eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8","eth:0xE66747a101bFF2dBA3697199DCcE5b743b454759":"eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8","eth:0x61EC85aB89377db65762E234C946b5c25A56E99e":"eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8","eth:0x6f259637dcD74C767781E37Bc6133cd6A68aa161":"eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"}
      critical:
+        true
      fieldMeta:
+        {"gateways":{"severity":"HIGH"},"erc20Gateways":{"severity":"HIGH"},"ethGateway":{"severity":"HIGH"},"defaultERC20Gateway":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) [morph/Rollup] {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the Sequencers are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      fieldMeta.getMinDelayFormatted.severity:
+        "HIGH"
      fieldMeta.verifier:
+        {"severity":"HIGH"}
      fieldMeta.finalizationPeriodSeconds:
+        {"severity":"HIGH"}
      fieldMeta.proofWindow:
+        {"severity":"HIGH"}
      fieldMeta.l1StakingContract:
+        {"severity":"HIGH"}
      fieldMeta.messageQueue:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x8654061457582c867B77A3a9f4ca714dFc84Ec17) [global/ProxyAdmin] {
    +++ description: None
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ZkEvmVerifierV1 (eth:0x9774CE99E8Ab3f13582bC6c2Bd2832e5A25C4624) [morph/ZkEvmVerifierV1] {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      template:
+        "morph/ZkEvmVerifierV1"
      description:
+        "A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs."
      fieldMeta:
+        {"programVkey":{"severity":"HIGH"}}
    }
```

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF","description":"manage L2 base fee, max gas limit and set the whitelist checker contract.","role":".owner"}
    }
```

```diff
    contract EnforcedTxGateway (eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) [morph/EnforcedTxGateway] {
    +++ description: Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: false.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"},"messageQueue":{"severity":"HIGH"},"paused":{"severity":"MEDIUM","description":"Whether forced transactions are paused. Affects the sequencer failure risk."}}
    }
```

```diff
    contract ZkEvmVerifierV1 (eth:0xD9F24400816c4CC1a3cBb9B851C9B0bAB63Ad692) [morph/ZkEvmVerifierV1] {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      template:
+        "morph/ZkEvmVerifierV1"
      description:
+        "A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs."
      critical:
+        true
      fieldMeta:
+        {"programVkey":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) [morph/L1CrossDomainMessenger] {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"},"rollup":{"severity":"HIGH"},"messageQueue":{"severity":"HIGH"},"counterpart":{"severity":"HIGH"},"paused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) [GnosisSafe] {
    +++ description: None
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304","description":"set critical configs and contract references and pause/unpause.","role":".owner"}
      receivedPermissions.9:
+        {"permission":"upgrade","from":"eth:0x2C8314f5AADa5D7a9D32eeFebFc43aCCAbe1b289","role":"admin","via":[{"address":"eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"},{"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}]}
      receivedPermissions.15:
+        {"permission":"upgrade","from":"eth:0xA534BAdd09b4C62B7B1C32C41dF310AA17b52ef1","role":"admin","via":[{"address":"eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"},{"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}]}
      receivedPermissions.17:
+        {"permission":"upgrade","from":"eth:0xc9045350712A1DCC3A74Eca18Bc985424Bbe7535","role":"admin","via":[{"address":"eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"},{"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}]}
    }
```

```diff
    contract Whitelist (eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984) [morph/Whitelist] {
    +++ description: Generic whitelist. Currently used to whitelist addresses that can send or relay messages to/from L2 without paying for L2 gas.
      critical:
+        true
    }
```

```diff
+   Status: CREATED
    contract L1USDCGateway (eth:0x2C8314f5AADa5D7a9D32eeFebFc43aCCAbe1b289) [morph/L1USDCGateway]
    +++ description: Contract used to bridge USDC tokens from L1 to L2.
```

```diff
+   Status: CREATED
    contract L1CustomERC20Gateway (eth:0xA534BAdd09b4C62B7B1C32C41dF310AA17b52ef1) [morph/L1CustomERC20Gateway]
    +++ description: Contract used to bridge ERC20 tokens with custom L2 representations from L1 to L2. It allows to change the token mappings.
```

```diff
+   Status: CREATED
    contract L1USDCGatewayLegacy (eth:0xc9045350712A1DCC3A74Eca18Bc985424Bbe7535) [morph/L1USDCGateway]
    +++ description: Contract used to bridge USDC tokens from L1 to L2.
```

Generated with discovered.json: 0xd20f9d547ab4ac60e9f39b83873b31437d5bee35

# Diff at Fri, 14 Aug 2026 15:04:21 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8be200f5fe2231607b3283aa3e1ba9da3c89bcd5 block: 1786352698
- current timestamp: 1786719775

## Description

Ownership of MultipleVersionRollupVerifier, L1GatewayRouter and Rollup moved from Morph Multisig 2 (3 of 5) to Morph Multisig 1 (4 of 6), taking the verifier-registration, escrow-mapping and pause/revert permissions with it. Morph Multisig 2: member rotated.

## Watched changes

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) [morph/MultipleVersionRollupVerifier] {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      values.owner:
-        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

```diff
    contract L1GatewayRouter (eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) [morph/L1GatewayRouter] {
    +++ description: Main entrypoint for depositing ETH and ERC20 tokens, which are then forwarded to the correct escrow.
      values.owner:
-        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) [morph/Rollup] {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the Sequencers are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      values.owner:
-        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) [GnosisSafe] {
    +++ description: None
      values.$members.4:
-        "eth:0xcE7257224441385345CE6eEdd9D8667AD9Bab9f0"
+        "eth:0xA52Bb0BEBfadEDA9DfFFa3Ba5eBFE86d9f6dB321"
      receivedPermissions.3:
-        {"permission":"interact","from":"eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1","description":"register new verifiers to be used starting from a given L2 batch index.","role":".owner"}
      receivedPermissions.4:
-        {"permission":"interact","from":"eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a","description":"manage token to escrow mapping and (un-)register escrows.","role":".owner"}
      receivedPermissions.6:
-        {"permission":"interact","from":"eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60","description":"can pause and unpause, revert unfinalized batches, update proof window and finalization period, manage challengers, modify the verifier address.","role":".owner"}
    }
```

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) [GnosisSafe] {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1","description":"register new verifiers to be used starting from a given L2 batch index.","role":".owner"}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a","description":"manage token to escrow mapping and (un-)register escrows.","role":".owner"}
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60","description":"can pause and unpause, revert unfinalized batches, update proof window and finalization period, manage challengers, modify the verifier address.","role":".owner"}
    }
```

Generated with discovered.json: 0x0075c98aa0fb54edbdad8ef48191db99285160d2

# Diff at Mon, 10 Aug 2026 09:06:34 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@be83079eed365197a392b6bfd65fa6506007093c block: 1780914460
- current timestamp: 1786352698

## Description

Owner switched to second Morph multisig. L1CDM owner can set rollup reference and change fee / critical configs.

## Watched changes

```diff
    contract L1CrossDomainMessenger (eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) [morph/L1CrossDomainMessenger] {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      values.owner:
-        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

Generated with discovered.json: 0x084c50cdf025857366a0f87dbb96cd09e316f4f1

# Diff at Tue, 09 Jun 2026 12:43:36 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780914460
- current timestamp: 1780914460

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780914460 (main branch discovery), not current.

```diff
    EOA  (eth:0x0092bC49078f130D27e70dBeee441E227280B97D) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x111BC31F5cfE920004FD17449BDb5e476C02AEC5) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x323a78C1c910b282dE98a557d735628A02E00983) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0x3b065B18EdFFC7cf3D751E33d45C1FB4fD78d57b) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x6aB0E960911b50f6d14f249782ac12EC3E7584A0) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x71C10870dC38E54d987C22e96aB32b46cc08564F) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x731a89035F88Bde8fB7357AaAD6620F4716aC1be) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x74204e3801E9394848AbDBAd6f378d0b11e9a091) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x76F91869161dC4348230D5F60883Dd17462035f4) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0x77B29534738E3F0F297d36635d7884965C7c8cE1) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x8b8bc0EB904fDD2862a6433d020F15bBc8a7b13e) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x95417708f67f4a5dF1A447efe40c6C74e38Ab832) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x95C373754C66feF1Eb2dbb6934aF821C551D9738) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xa609285fF6F2a0Dfdeb03cc33d78d8a47A691497) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xAa54d89A2B420F286Db0C19732D07abe08E6b442) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xB2e53dcb84dc869E3bA61911a170B53eE1326184) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xb4A20D473e8C378aE742a8017DD67756a358eAB6) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60","role":".challengers"}
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challengers"}
    }
```

```diff
    EOA  (eth:0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xC412B4e6399F694CfF21D038d225373Fd6596811) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xC4db900F76293042349448D1Ba30F71518325Bb3) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xd11f9c4F5d9b1feC2d14581d3674066442B68772) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xf0e11a8EA095Cc915f5a7e420928d396ed1Bb7e4) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xF2FF0509520fAf35B511074466A509e00d73C307) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

Generated with discovered.json: 0x9dc17af6353235793e8af838442d568ac008e806

# Diff at Mon, 08 Jun 2026 10:47:43 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@986b95b3ae833105f37e6f39ab1fd37448dc183a block: 1779443124
- current timestamp: 1780914460

## Description

Added batch data version 2: https://disco.l2beat.com/diff/eth:0x9e2Fb684935a32CEd121972f23BD0e4634377cA2/eth:0xaC3C379D772f3520B34690d32BA14510ab36C3fB, which handles submitting several blobs.

Also, upgraded the verifier program, which is reproducible from the sources, and completely switched to SP1 Hypercube.

## Watched changes

```diff
-   Status: DELETED
    contract ZkEvmVerifierV1 (eth:0x045d4BC73Bd1918192f34e98532A5272Ef620423) [morph/ZkEvmVerifierV1]
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
```

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) [morph/MultipleVersionRollupVerifier] {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      values.latestVerifier.1.verifier:
-        "eth:0x045d4BC73Bd1918192f34e98532A5272Ef620423"
+        "eth:0xD9F24400816c4CC1a3cBb9B851C9B0bAB63Ad692"
      values.latestVerifier.1.startBatchIndex:
-        45847
+        54332
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) [morph/Rollup] {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the Sequencers are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      sourceHashes.1:
-        "0x744e3febdbddacbc25d9934fa259bfb08b24e38cb1325cdce9e9740b9b6f192b"
+        "0x9505004977004cf77ebe02c63bae0f3420673028462e69fe68350d91356eb33b"
      values.$implementation:
-        "eth:0x9e2Fb684935a32CEd121972f23BD0e4634377cA2"
+        "eth:0xaC3C379D772f3520B34690d32BA14510ab36C3fB"
      values.$pastUpgrades.10:
+        ["2026-06-03T11:26:11.000Z","0xe9128be913e8685a928c8e8468a030a95ad44ef4ad78534c688cd721af496a54",["eth:0xaC3C379D772f3520B34690d32BA14510ab36C3fB"]]
      values.$upgradeCount:
-        10
+        11
      implementationNames.eth:0x9e2Fb684935a32CEd121972f23BD0e4634377cA2:
-        "Rollup"
      implementationNames.eth:0xaC3C379D772f3520B34690d32BA14510ab36C3fB:
+        "Rollup"
    }
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (eth:0xD9F24400816c4CC1a3cBb9B851C9B0bAB63Ad692) [N/A]
    +++ description: None
```

## Source code changes

```diff
.../{.flat@1779443124 => .flat}/Rollup/Rollup.sol  |  71 ++++--
 ...0xD9F24400816c4CC1a3cBb9B851C9B0bAB63Ad692.sol} | 255 ++++++++++++---------
 2 files changed, 204 insertions(+), 122 deletions(-)
```

Generated with discovered.json: 0xb478957a73eebd7463f3c4e2cb2553b22af31066

# Diff at Fri, 22 May 2026 09:46:38 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@b3061d13527867199a7f8470f738f778234b8a4e block: 1775810477
- current timestamp: 1779443124

## Description

Updated morph verifier to use SP1 v6.2.0. New program that is verified.

## Watched changes

```diff
-   Status: DELETED
    contract ZkEvmVerifierV1 (eth:0x059adC0Db833f7cCb12dC41BE0017626337AfA63) [morph/ZkEvmVerifierV1]
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
```

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) [morph/MultipleVersionRollupVerifier] {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      values.latestVerifier.0.verifier:
-        "eth:0x059adC0Db833f7cCb12dC41BE0017626337AfA63"
+        "eth:0x9774CE99E8Ab3f13582bC6c2Bd2832e5A25C4624"
      values.latestVerifier.0.startBatchIndex:
-        51566
+        53283
    }
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (eth:0x9774CE99E8Ab3f13582bC6c2Bd2832e5A25C4624) [N/A]
    +++ description: None
```

## Source code changes

```diff
...0x9774CE99E8Ab3f13582bC6c2Bd2832e5A25C4624.sol} | 85 ++++++++++++++--------
 1 file changed, 55 insertions(+), 30 deletions(-)
```

Generated with discovered.json: 0x622b2d29666e475f0c99f890d167b838ba742e4f

# Diff at Fri, 08 May 2026 07:51:41 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1775810477
- current timestamp: 1775810477

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775810477 (main branch discovery), not current.

```diff
    contract ZkEvmVerifierV1 (eth:0x045d4BC73Bd1918192f34e98532A5272Ef620423) [morph/ZkEvmVerifierV1] {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      sourceHashes.0:
-        "0x3531085f506af5a2423ca2358f5e8e7b16a0f173c3fb648268bc29725123d370"
+        "0x3feac8c491dc7917dcb42f0d997881f23a455a9a1867e01a6952c86179f13192"
    }
```

```diff
    contract ZkEvmVerifierV1 (eth:0x059adC0Db833f7cCb12dC41BE0017626337AfA63) [morph/ZkEvmVerifierV1] {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      sourceHashes.0:
-        "0xe768d966c7b9e6eba422736e59046849ce9b3236ab36b790ec7b87cadfa383b8"
+        "0xf39ce0e3dee7adb6cac97682bd2c0404b9b5ff3404e76be3a52cee40371f8c32"
    }
```

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) [morph/L1Staking] {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for staker registration and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      sourceHashes.1:
-        "0x351d32023ef4c9c047e2ded56496285abbd64e6b818f635853724d6918661122"
+        "0x0e1d68199446451f14f2a7ef0da1b4b74fb6b05a9f004eb41d199417b1985a34"
    }
```

```diff
    contract L1ETHGateway (eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) [morph/L1ETHGateway] {
    +++ description: Contract used to bridge ETH from L1 to L2.
      sourceHashes.1:
-        "0xeaf8251bfabe03ffd453e312b616d019dd7b0fa4a67298ba9756c5c13a5d8b7c"
+        "0xe92fa45dcb3b7f6f6a441a9da9924129cd8184c78382da028ad13d2e098ee90a"
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) [morph/L1MessageQueueWithGasPriceOracle] {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      sourceHashes.1:
-        "0x06be3e07c53c199805b384f80352b668ca35f7bdb1b6d5addc8fcb490ff63eac"
+        "0x50d6f9c37241492993e369b6496118b33438cd7d17915003ca6a471686fa5229"
    }
```

```diff
    contract L1StandardERC20Gateway (eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) [morph/L1StandardERC20Gateway] {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      sourceHashes.1:
-        "0xa93dc4ec78ab93af1f0e80e7f4a46479115b99d7830bcef40bc1546809b58f0c"
+        "0xd9fd1d2027fa84e5c617578022ac0b91eb03a0d519100e7b2a48aaac4ad3194c"
    }
```

```diff
    contract TimelockController (eth:0x542675E90E269F20ecbb9e0095d4751ac155B530) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 0s.
      sourceHashes.0:
-        "0x5553c4f2dc9ebb4f397dabef70540cedb6c655c68ac950596144f4f8c6cbf9e8"
+        "0x3dba0a8d6ee0f10809e376b272f6019a7f88eecc3080236beeb9bd3c61c21bbc"
      sourceHashes.1:
-        "0xd6475b362415a3692a3b5af6ae0a14fcdd0a99ac3a39ffc5523dd78dd2b00713"
+        "0x201f99073fc761fc50bdc6a6f101584c6fe16793fc83bfd0ce67103f30eea656"
    }
```

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) [morph/MultipleVersionRollupVerifier] {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      sourceHashes.0:
-        "0x4e4c7881c42cbc494da4a596174de793455b993cc0a7b28aba75720d85667af7"
+        "0x3ad3420c0deb4101b654b109a060c171a56f87935a0cd82300a897e9e5085764"
    }
```

```diff
    contract L1GatewayRouter (eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) [morph/L1GatewayRouter] {
    +++ description: Main entrypoint for depositing ETH and ERC20 tokens, which are then forwarded to the correct escrow.
      sourceHashes.1:
-        "0xf3090fefca73bff62cc9256f5a3a138a2d248f3067048c920dde508a710a8758"
+        "0xdce116224c949553c8a2b628566e670c07759d121439f2ee728ab3a4cd2eb98f"
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) [morph/Rollup] {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the Sequencers are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      sourceHashes.1:
-        "0x4ae0d375d97899b0fd3cb34e7aa502f2b652e417b27b23df262734b951560256"
+        "0x744e3febdbddacbc25d9934fa259bfb08b24e38cb1325cdce9e9740b9b6f192b"
    }
```

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract EnforcedTxGateway (eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) [morph/EnforcedTxGateway] {
    +++ description: Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: false.
      sourceHashes.1:
-        "0xb52cf98f79a1b9d6847244beac7ecf26b52a6f424a07d5be2fa8b0708c6144d6"
+        "0x294706d7e04e66317dc12b73ccc3cca5f90ce931686626f7694fecdce0d11f0c"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) [morph/L1CrossDomainMessenger] {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      sourceHashes.1:
-        "0xdddbb6a01d10a0241f53955182f6b04e5ee4ec2561e412672adae6aa9177fd49"
+        "0xa9970d78ff281a8a07d08c5be88cdd0c2ec926c46e6f34509a67a27df762ffdf"
    }
```

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract Whitelist (eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984) [morph/Whitelist] {
    +++ description: Generic whitelist. Currently used to whitelist addresses that can send or relay messages to/from L2 without paying for L2 gas.
      sourceHashes.0:
-        "0x6ea636875dfe6299e58d86fdd103fb219f30d1360320b1a068ad33ca3444c8d6"
+        "0x806904d83b6e7278ee4649059b9c635b05161b0c8707ba085718168c3669bd48"
    }
```

Generated with discovered.json: 0x126b345cc35787ad57fbe9de909b6525b1d68e0f

# Diff at Tue, 05 May 2026 10:22:29 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1775810477
- current timestamp: 1775810477

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775810477 (main branch discovery), not current.

```diff
    contract ZkEvmVerifierV1 (eth:0x045d4BC73Bd1918192f34e98532A5272Ef620423) {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      deployerAddress:
+        "eth:0x5add06F01e73b75A4184C8cb74485bB0A897b23E"
    }
```

```diff
    contract ZkEvmVerifierV1 (eth:0x059adC0Db833f7cCb12dC41BE0017626337AfA63) {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      deployerAddress:
+        "eth:0x5add06F01e73b75A4184C8cb74485bB0A897b23E"
    }
```

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for staker registration and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      deployerAddress:
+        "eth:0x2818a3aF785975a32611155A6eE36C21Cec068ca"
    }
```

```diff
    contract L1ETHGateway (eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) {
    +++ description: Contract used to bridge ETH from L1 to L2.
      deployerAddress:
+        "eth:0x2818a3aF785975a32611155A6eE36C21Cec068ca"
    }
```

```diff
    contract ProxyAdmin (eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) {
    +++ description: None
      deployerAddress:
+        "eth:0x2818a3aF785975a32611155A6eE36C21Cec068ca"
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      deployerAddress:
+        "eth:0x2818a3aF785975a32611155A6eE36C21Cec068ca"
    }
```

```diff
    contract L1StandardERC20Gateway (eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      deployerAddress:
+        "eth:0x2818a3aF785975a32611155A6eE36C21Cec068ca"
    }
```

```diff
    contract TimelockController (eth:0x542675E90E269F20ecbb9e0095d4751ac155B530) {
    +++ description: A timelock with access control. The current minimum delay is 0s.
      deployerAddress:
+        "eth:0x5add06F01e73b75A4184C8cb74485bB0A897b23E"
    }
```

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      deployerAddress:
+        "eth:0x2818a3aF785975a32611155A6eE36C21Cec068ca"
    }
```

```diff
    contract L1GatewayRouter (eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) {
    +++ description: Main entrypoint for depositing ETH and ERC20 tokens, which are then forwarded to the correct escrow.
      deployerAddress:
+        "eth:0x2818a3aF785975a32611155A6eE36C21Cec068ca"
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the Sequencers are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      deployerAddress:
+        "eth:0x2818a3aF785975a32611155A6eE36C21Cec068ca"
    }
```

```diff
    contract ProxyAdmin (eth:0x8654061457582c867B77A3a9f4ca714dFc84Ec17) {
    +++ description: None
      deployerAddress:
+        "eth:0x5add06F01e73b75A4184C8cb74485bB0A897b23E"
    }
```

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      deployerAddress:
+        "eth:0x05e1d4694041aF987Af6F8402D902686018E2136"
    }
```

```diff
    contract EnforcedTxGateway (eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) {
    +++ description: Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: false.
      deployerAddress:
+        "eth:0x2818a3aF785975a32611155A6eE36C21Cec068ca"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      deployerAddress:
+        "eth:0x2818a3aF785975a32611155A6eE36C21Cec068ca"
    }
```

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
      deployerAddress:
+        "eth:0x0659dF9D53A987e3aDaa9019407431413A101eF3"
    }
```

```diff
    contract Whitelist (eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984) {
    +++ description: Generic whitelist. Currently used to whitelist addresses that can send or relay messages to/from L2 without paying for L2 gas.
      deployerAddress:
+        "eth:0x2818a3aF785975a32611155A6eE36C21Cec068ca"
    }
```

Generated with discovered.json: 0xd5242dc7d79b6563ea1dd001d25789afa00f530e

# Diff at Fri, 10 Apr 2026 10:18:10 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@cab23b784a70bbaea251f1f4559cea26a4d51f77 block: 1775051589
- current timestamp: 1775810477

## Description

Upgraded one (out of two) SP1 verifiers to a standard SP1 Turbo version.

## Watched changes

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      values.latestVerifier.0.verifier:
-        "eth:0x5ff102a4A4Ce2040288a797CE4CCCa85eE1E2d70"
+        "eth:0x059adC0Db833f7cCb12dC41BE0017626337AfA63"
      values.latestVerifier.0.startBatchIndex:
-        47944
+        51566
    }
```

```diff
-   Status: DELETED
    contract ZkEvmVerifierV1 (eth:0x5ff102a4A4Ce2040288a797CE4CCCa85eE1E2d70)
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (eth:0x059adC0Db833f7cCb12dC41BE0017626337AfA63)
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
```

## Source code changes

```diff
...0x059adC0Db833f7cCb12dC41BE0017626337AfA63.sol} | 210 +++++++++++----------
 1 file changed, 113 insertions(+), 97 deletions(-)
```

Generated with discovered.json: 0xf903b1e901704fc1b25dcb9507716c6ba10b0867

# Diff at Wed, 01 Apr 2026 15:00:34 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3549fc2f02802f920fe5b609f100b19b568ec7dc block: 1774609123
- current timestamp: 1775051589

## Description

New upgrade, introduces mandatory reuse of blob data after reverting a batch.

attack:
1. use commitBatches() with garbage in blob data
2. ...
3. brick (liveness)
- nobody can prove
- nobody can revert the blob part
even ..withProof() reverts because of the existing blob data

## Watched changes

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the Sequencers are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      sourceHashes.1:
-        "0x1d0f1289361a17ee6c79d7879b1c620c7cee6f143ec4d14090b6aeedb6ed730a"
+        "0x4ae0d375d97899b0fd3cb34e7aa502f2b652e417b27b23df262734b951560256"
      values.$implementation:
-        "eth:0xB2F539aede77DF4cD1d427d046bBbBd8dB4cBAAF"
+        "eth:0x9e2Fb684935a32CEd121972f23BD0e4634377cA2"
      values.$pastUpgrades.9:
+        ["2026-03-30T09:36:47.000Z","0xd2892f5b4e5c8fe4bd476e83689b21f4716a38185a3923bd1fcbcf61deefb8f9",["eth:0x9e2Fb684935a32CEd121972f23BD0e4634377cA2"]]
      values.$upgradeCount:
-        9
+        10
      implementationNames.eth:0xB2F539aede77DF4cD1d427d046bBbBd8dB4cBAAF:
-        "Rollup"
      implementationNames.eth:0x9e2Fb684935a32CEd121972f23BD0e4634377cA2:
+        "Rollup"
    }
```

## Source code changes

```diff
.../{.flat@1774609123 => .flat}/Rollup/Rollup.sol  | 68 +++++++++++++++++++---
 1 file changed, 60 insertions(+), 8 deletions(-)
```

Generated with discovered.json: 0x18eed056c4e188a59c335944bfbb1e761b078a4f

# Diff at Fri, 27 Mar 2026 13:19:04 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f7ea9128001c4f5cbcec9e8c1da7ffb72aff3ffe block: 1773666062
- current timestamp: 1774609123

## Description

Rollup upgrade to make commitBatchWithProof() permissionless under any of these conditions:
- The last committed batch has a timestamp that is > 7d ago (rollupDelayPeriod)
- The first message in the forced tx queue is more than 7d old

this moves sequencer failure and proposer failure to green.

for stage 1 at least an SC as upgrader is needed. because of the forced queue and the `rollupDelayPeriod` mechanic, the proof system might already be good for stage 1.

https://disco.l2beat.com/diff/eth:0x1320d6A438d268044c8EEff0eE6B24E5EC9584e3/eth:0xB2F539aede77DF4cD1d427d046bBbBd8dB4cBAAF

## Watched changes

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the Sequencers are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`.
      template:
-        "morph/MorphOldRollup"
+        "morph/Rollup"
      sourceHashes.1:
-        "0x8918639fcac94fac40711260ca7cb4027dbac6a2a48b10cd380818ede6636206"
+        "0x1d0f1289361a17ee6c79d7879b1c620c7cee6f143ec4d14090b6aeedb6ed730a"
      description:
-        "The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. Although the contract exposes the external function commitBatchWithProof(), it currently reverts for non-whitelisted actors."
+        "The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. If the Sequencers are censoring or down for more than 7d, users can permissionlessly propose and prove via `commitBatchWithProof()`."
      values.$implementation:
-        "eth:0x1320d6A438d268044c8EEff0eE6B24E5EC9584e3"
+        "eth:0xB2F539aede77DF4cD1d427d046bBbBd8dB4cBAAF"
      values.$pastUpgrades.8:
+        ["2026-03-27T01:34:11.000Z","0x8eec835066ebedafa6430fc7b0cd1de2b7a46eb09e56519868ca9dbb938f4c8f",["eth:0xB2F539aede77DF4cD1d427d046bBbBd8dB4cBAAF"]]
      values.$upgradeCount:
-        8
+        9
      implementationNames.eth:0x1320d6A438d268044c8EEff0eE6B24E5EC9584e3:
-        "Rollup"
      implementationNames.eth:0xB2F539aede77DF4cD1d427d046bBbBd8dB4cBAAF:
+        "Rollup"
    }
```

## Source code changes

```diff
.../{.flat@1773666062 => .flat}/Rollup/Rollup.sol   | 21 +++++++++++++++++----
 1 file changed, 17 insertions(+), 4 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1773666062 (main branch discovery), not current.

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. Although the contract exposes the external function commitBatchWithProof(), it currently reverts for non-whitelisted actors.
      template:
-        "morph/MorphRollup"
+        "morph/MorphOldRollup"
    }
```

Generated with discovered.json: 0xca99e6f0b6da64033345b6c25166312e537b8896

# Diff at Mon, 16 Mar 2026 13:46:23 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@edb0fff695048631d1d966c5e28186da0c4751ee block: 1772790459
- current timestamp: 1773666062

## Description

enforced tx gateway is unpaused

morph incomplete CR  / self-proposing:
- EnforcedTxGateway works if unpaused and Rollup.rollupDelayPeriod has passed since you queued: it forces any sequencer to execute at least 1 msg (very low) per proposal (FIFO)
- `commitBatchWithProof()` reverts on `getStakerBitmap(_msgSender())`, so no permissionless proposing
- to propose you need the prover source
- successfully challenged batches need to be reverted, which is `onlyOwner()` (liveness fail)
- no forced txes by non-EOAs
- the rollup does `BatchHeaderCodecV0.storeSequencerSetVerifyHash(_batchPtr, keccak256(batchSignatureInput.sequencerSets));` which seems to store some sequencer set hash and feed it into the zk proof via `_publicInputHash`. morph had the famous `return true` BLS verification for their decentralized sequencer set, and this might be a remnant that prevents permissionless proving?

tldr you can force, sequencer cannot skip after 7d, but can stop proposing (liveness fail)

morph has commited to improve this in the next updates, for now i have changed the sequencer risk slice to yellow since enqueuing is possible and changed the technology.forcedTransactions.

## Watched changes

```diff
    contract EnforcedTxGateway (eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) {
    +++ description: Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: false.
      description:
-        "Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: true."
+        "Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: false."
      values.paused:
-        true
+        false
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772790459 (main branch discovery), not current.

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. Although the contract exposes the external function commitBatchWithProof(), it currently reverts for non-whitelisted actors.
      description:
-        "The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist. Although the contract exposes the external function commitBatchWithProof(), it currently reverts for non-whitelisted actors."
+        "The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist. If the EnforcedTxGateway is not paused, any sequencer must include at least one L1 -> L2 message in their proposal if the oldest message is > 7d old. Although the contract exposes the external function commitBatchWithProof(), it currently reverts for non-whitelisted actors."
+++ description: commitBatchWithProof() can be called if any:
1. last committed batch + rollupDelayPeriod < now
2. oldest enqueued msg + rollupDelayPeriod < now
      values.getMinDelayFormatted:
+        "7d"
      fieldMeta.rollupDelayPeriod:
-        {"description":"commitBatchWithProof() can be called if any:\n1. last committed batch + rollupDelayPeriod < now\n2. oldest enqueued msg + rollupDelayPeriod < now"}
      fieldMeta.getMinDelayFormatted:
+        {"description":"commitBatchWithProof() can be called if any:\n1. last committed batch + rollupDelayPeriod < now\n2. oldest enqueued msg + rollupDelayPeriod < now"}
    }
```

Generated with discovered.json: 0xf8e748ef79c3e06354d352b5b8943f4c2722f894

# Diff at Wed, 04 Mar 2026 10:30:35 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2a5ae798224824cb1d7a9042127342a177c86d1a block: 1772462455
- current timestamp: 1772616101

## Description

Upgrade adding external func `commitBatchWithProof()` and rollupDelayPeriod with the apparent intention of permissionless proposing after a delay.

commitBatchWithProof() can be called if any:
1. last committed batch + rollupDelayPeriod < now
2. oldest enqueued msg + rollupDelayPeriod < now

`commitBatchWithProof()` currently reverts for non-whitelisted actors since it calls `getStakerBitmap(_msgSender())`, so in practice we still have whitelisted proposals

diff:
- [Rollup](https://disco.l2beat.com/diff/eth:0xDF0749e688AE74508D84699Ba2405ED610Aaf8c5/eth:0x1320d6A438d268044c8EEff0eE6B24E5EC9584e3)
- [L1MessageQueueWithGasPriceOracle](https://disco.l2beat.com/diff/eth:0xa3b5bFB885FF92EB8445f262c289548e77c3c0aA/eth:0xf3b7724334cb0aDBC49CAC90e166Af99C07Be6aa)

## Watched changes

```diff
    contract L1MessageQueueWithGasPriceOracle (eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      sourceHashes.1:
-        "0x1719cdcf5cd2921747ddc6f0dea1d383d56e48c613a99782597914a32d40e4cd"
+        "0x06be3e07c53c199805b384f80352b668ca35f7bdb1b6d5addc8fcb490ff63eac"
      values.$implementation:
-        "eth:0xa3b5bFB885FF92EB8445f262c289548e77c3c0aA"
+        "eth:0xf3b7724334cb0aDBC49CAC90e166Af99C07Be6aa"
      values.$pastUpgrades.3:
+        ["2026-03-03T06:03:11.000Z","0x29632a0458dbc5cbad5e831228a54c118e8e0746bff06fcf151cad568079a318",["eth:0xf3b7724334cb0aDBC49CAC90e166Af99C07Be6aa"]]
      values.$upgradeCount:
-        3
+        4
      values.getFirstUnfinalizedMessageEnqueueTime:
+        1772616095
      implementationNames.eth:0xa3b5bFB885FF92EB8445f262c289548e77c3c0aA:
-        "L1MessageQueueWithGasPriceOracle"
      implementationNames.eth:0xf3b7724334cb0aDBC49CAC90e166Af99C07Be6aa:
+        "L1MessageQueueWithGasPriceOracle"
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist. Although the contract exposes the external function commitBatchWithProof(), it currently reverts for non-whitelisted actors.
      sourceHashes.1:
-        "0xf8331668c19c4399a7caf054895f9dd43a0593e13f4fdb6b7ac6cc2b130da357"
+        "0x8918639fcac94fac40711260ca7cb4027dbac6a2a48b10cd380818ede6636206"
      values.$implementation:
-        "eth:0xDF0749e688AE74508D84699Ba2405ED610Aaf8c5"
+        "eth:0x1320d6A438d268044c8EEff0eE6B24E5EC9584e3"
      values.$pastUpgrades.7:
+        ["2026-03-03T06:06:11.000Z","0xc86bc6dc60ad304afbc7f423668a272434c17dbf4a0bb27906d74f0940a6eab1",["eth:0x1320d6A438d268044c8EEff0eE6B24E5EC9584e3"]]
      values.$upgradeCount:
-        7
+        8
+++ description: commitBatchWithProof() can be called if any:
1. last committed batch + rollupDelayPeriod < now
2. oldest enqueued msg + rollupDelayPeriod < now
      values.rollupDelayPeriod:
+        604800
      implementationNames.eth:0xDF0749e688AE74508D84699Ba2405ED610Aaf8c5:
-        "Rollup"
      implementationNames.eth:0x1320d6A438d268044c8EEff0eE6B24E5EC9584e3:
+        "Rollup"
    }
```

## Source code changes

```diff
.../L1MessageQueueWithGasPriceOracle.sol           |  27 +++++-
 .../{.flat@1772462455 => .flat}/Rollup/Rollup.sol  | 102 ++++++++++++++++++++-
 2 files changed, 121 insertions(+), 8 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772462455 (main branch discovery), not current.

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist. Although the contract exposes the external function commitBatchWithProof(), it currently reverts for non-whitelisted actors.
      description:
-        "The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist."
+        "The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist. Although the contract exposes the external function commitBatchWithProof(), it currently reverts for non-whitelisted actors."
      fieldMeta:
+        {"rollupDelayPeriod":{"description":"commitBatchWithProof() can be called if any:\n1. last committed batch + rollupDelayPeriod < now\n2. oldest enqueued msg + rollupDelayPeriod < now"}}
    }
```

Generated with discovered.json: 0x777ba1f64491c98c6bc77cb148fbaf7bf26d902a

# Diff at Mon, 02 Mar 2026 14:47:24 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5ab64a0fd4565502c09ba45d0cdeaafd479dc9b8 block: 1768298606
- current timestamp: 1772462455

## Description

Add timelock with 0 minDelay.

## Watched changes

```diff
    contract ProxyAdmin (eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) {
    +++ description: None
      values.owner:
-        "eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
+        "eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"
    }
```

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530","description":"cancel queued transactions.","role":".Canceller"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530","description":"propose transactions.","role":".Proposer"}
    }
```

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530","description":"execute transactions that are ready.","role":".Executor"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}]}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530","description":"manage all access control roles.","role":".defaultAdminAC"}
      receivedPermissions.3:
+        {"permission":"upgrade","from":"eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7","role":"admin","via":[{"address":"eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"},{"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}]}
      receivedPermissions.0.via.1:
+        {"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}
      receivedPermissions.0.from:
-        "eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
+        "eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
      receivedPermissions.1.via.1:
+        {"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}
      receivedPermissions.1.from:
-        "eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
+        "eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
      receivedPermissions.2.via.1:
+        {"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}
      receivedPermissions.2.from:
-        "eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
+        "eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
      receivedPermissions.3.via.0.address:
-        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x8654061457582c867B77A3a9f4ca714dFc84Ec17"
      receivedPermissions.3.from:
-        "eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
+        "eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"
      receivedPermissions.4.via.1:
+        {"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}
      receivedPermissions.5.via.1:
+        {"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}
      receivedPermissions.6.via.1:
+        {"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}
      receivedPermissions.7.via.1:
+        {"address":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530"}
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"eth:0x542675E90E269F20ecbb9e0095d4751ac155B530","role":".Executor"}
      directlyReceivedPermissions.0.from:
-        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x8654061457582c867B77A3a9f4ca714dFc84Ec17"
    }
```

```diff
+   Status: CREATED
    contract TimelockController (eth:0x542675E90E269F20ecbb9e0095d4751ac155B530)
    +++ description: A timelock with access control. The current minimum delay is 0s.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x8654061457582c867B77A3a9f4ca714dFc84Ec17)
    +++ description: None
```

## Source code changes

```diff
...0x31110622D6CA24c9FF307d6ae1715F16E47F16A0.sol} |    0
 ...:0x8654061457582c867B77A3a9f4ca714dFc84Ec17.sol |  132 ++
 .../TimelockControllerUpgradeable.sol              | 1386 ++++++++++++++++++++
 .../TransparentUpgradeableProxy.p.sol              |  735 +++++++++++
 4 files changed, 2253 insertions(+)
```

Generated with discovered.json: 0x452d1b0cd68967ba7aa0ebd572e66d10b2b200ae

# Diff at Tue, 13 Jan 2026 10:04:33 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@a46446671a6651652c41a6bfafe0384889dca127 block: 1767796750
- current timestamp: 1768298606

## Description

Deployed an SP1 verifier with a new guest zk program. The verifier itself is the same. I did not manage to regenerate the program hash.

## Watched changes

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      values.latestVerifier.0.verifier:
-        "eth:0x045d4BC73Bd1918192f34e98532A5272Ef620423"
+        "eth:0x5ff102a4A4Ce2040288a797CE4CCCa85eE1E2d70"
      values.latestVerifier.0.startBatchIndex:
-        45847
+        47944
    }
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (eth:0x5ff102a4A4Ce2040288a797CE4CCCa85eE1E2d70)
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
```

## Source code changes

```diff
...0x045d4BC73Bd1918192f34e98532A5272Ef620423.sol} |    0
 ...:0x5ff102a4A4Ce2040288a797CE4CCCa85eE1E2d70.sol | 1409 ++++++++++++++++++++
 2 files changed, 1409 insertions(+)
```

Generated with discovered.json: 0x741156517f7726a565415c80ec3b2cc0eddb9d8f

# Diff at Wed, 07 Jan 2026 14:40:16 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3e74ab9b13ecd61cbe4ef6104ebbb10b35ae037e block: 1767365287
- current timestamp: 1767796750

## Description

bond reset after previous challenges are resolved.

## Watched changes

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist.
      values.proveRemaining:
-        "2103000000000000000"
+        0
    }
```

Generated with discovered.json: 0x17a963741b7d391b574019955603cf4fe451a4f6

# Diff at Fri, 02 Jan 2026 14:50:36 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@63d6f7b34cc0a3146481ad41c65884bbecb3bc4b block: 1767086336
- current timestamp: 1767365287

## Description

Config: fully templatize morph disco incl. permissions.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767086336 (main branch discovery), not current.

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for staker registration and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      description:
-        "Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented)."
+        "Contract keeping track of stakers which act as sequencers/proposes. It is responsible for staker registration and withdrawals and for verifying BLS signatures of stakers (currently not implemented)."
      template:
+        "morph/L1Staking"
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984","description":"can send gasless transactions to L2 (L2 gas fee waived).","role":".whitelisted"}]
    }
```

```diff
    contract L1ETHGateway (eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) {
    +++ description: Contract used to bridge ETH from L1 to L2.
      template:
+        "morph/L1ETHGateway"
    }
```

```diff
    EOA  (eth:0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796) {
    +++ description: None
      receivedPermissions.0.description:
-        "Actors allowed to commit transaction batches and propose state roots"
+        "Actors allowed to commit transaction batches and propose and prove state roots"
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      template:
+        "morph/L1MessageQueueWithGasPriceOracle"
    }
```

```diff
    contract L1StandardERC20Gateway (eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      template:
+        "morph/L1StandardERC20Gateway"
    }
```

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) {
    +++ description: Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch.
      description:
-        "Used to update the verifier and keep track of current and old versions."
+        "Used to update the verifier and keep track of current and old versions. Routes to a registered verifier by batch index, so that every batch is verified by the latest verifier that is enabled for this batch."
      values.legacyVerifiersLength:
-        [1,1]
      template:
+        "morph/MultipleVersionRollupVerifier"
    }
```

```diff
    EOA  (eth:0x6aB0E960911b50f6d14f249782ac12EC3E7584A0) {
    +++ description: None
      receivedPermissions.0.description:
-        "Actors allowed to commit transaction batches and propose state roots"
+        "Actors allowed to commit transaction batches and propose and prove state roots"
    }
```

```diff
    contract L1GatewayRouter (eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) {
    +++ description: Main entrypoint for depositing ETH and ERC20 tokens, which are then forwarded to the correct escrow.
      description:
-        "Main entry point for depositing ETH and ERC20 tokens, which are then forwarded to the correct gateway."
+        "Main entrypoint for depositing ETH and ERC20 tokens, which are then forwarded to the correct escrow."
      template:
+        "morph/L1GatewayRouter"
    }
```

```diff
    contract Rollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist.
      name:
-        "MorphRollup"
+        "Rollup"
      description:
-        "The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist."
+        "The main contract of the Morph rollup. Allows to post transaction data and state roots and implements the challenge mechanism along with the proof system. Sequencing and proposing are behind a whitelist."
      template:
+        "morph/MorphRollup"
    }
```

```diff
    EOA  (eth:0x76F91869161dC4348230D5F60883Dd17462035f4) {
    +++ description: None
      receivedPermissions.0.description:
-        "Actors allowed to commit transaction batches and propose state roots"
+        "Actors allowed to commit transaction batches and propose and prove state roots"
    }
```

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7","description":"whitelist stakers (sequencer/proposer), remove stakers, manage staking and slashing amount and reward config.","role":".owner"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1","description":"register new verifiers to be used starting from a given L2 batch index.","role":".owner"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a","description":"manage token to escrow mapping and (un-)register escrows.","role":".owner"}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60","description":"can pause and unpause, revert unfinalized batches, update proof window and finalization period, manage challengers, modify the verifier address.","role":".owner"}
      receivedPermissions.1.description:
-        "can pause and unpause, override any batch, revert batch, update proof window, update challengers, modify verifiers"
+        "pause and unpause, update the fee vault."
      receivedPermissions.1.from:
-        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      receivedPermissions.2.description:
-        "can pause and unpause"
+        "manage the whitelist."
      receivedPermissions.2.from:
-        "eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
+        "eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984"
    }
```

```diff
    EOA  (eth:0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80) {
    +++ description: None
      receivedPermissions.0.description:
-        "Actors allowed to commit transaction batches and propose state roots"
+        "Actors allowed to commit transaction batches and propose and prove state roots"
    }
```

```diff
    contract EnforcedTxGateway (eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) {
    +++ description: Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: true.
      description:
-        "Contracts to force L1 -> L2 messages with the proper sender. Currently paused: true."
+        "Contracts to force L1 -> L2 messages with the L1 sender. Currently paused: true."
      template:
+        "morph/EnforcedTxGateway"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      template:
+        "morph/L1CrossDomainMessenger"
    }
```

```diff
    EOA  (eth:0xf0e11a8EA095Cc915f5a7e420928d396ed1Bb7e4) {
    +++ description: None
      receivedPermissions.0.description:
-        "Actors allowed to commit transaction batches and propose state roots"
+        "Actors allowed to commit transaction batches and propose and prove state roots"
    }
```

```diff
    contract Whitelist (eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984) {
    +++ description: Generic whitelist. Currently used to whitelist addresses that can send or relay messages to/from L2 without paying for L2 gas.
      description:
-        "Contract implementing a generic whitelist. Currently used to define the actor that can relay the L2 basefee on L1."
+        "Generic whitelist. Currently used to whitelist addresses that can send or relay messages to/from L2 without paying for L2 gas."
      values.whitelisted:
+        ["eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7"]
      template:
+        "morph/Whitelist"
    }
```

Generated with discovered.json: 0xc8359820c62ccbc6c3b0ab68b9060fc4b0d9ad43

# Diff at Tue, 30 Dec 2025 09:36:54 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2aabbed9e63a26852d81ab1dd3b3ffb7ad2417d9 block: 1766409308
- current timestamp: 1767086336

## Description

add verifier template description.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1766409308 (main branch discovery), not current.

```diff
    contract ZkEvmVerifierV1 (eth:0x045d4BC73Bd1918192f34e98532A5272Ef620423) {
    +++ description: A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs.
      template:
+        "morph/ZkEvmVerifierV1"
      description:
+        "A snark verifier based on SP1 by Succinct. It verifies RISC-V execution in a PLONK proof. Used to verify the validity of L2 state transitions for single round fraud proofs."
    }
```

Generated with discovered.json: 0x289be4763ca53294dcd911ca30afab503ce4a62e

# Diff at Mon, 22 Dec 2025 13:16:12 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec298bd11932360ded4da7b1d8484fb988e7cc02 block: 1765784209
- current timestamp: 1766409308

## Description

challengers added and challenge resolved.

## Watched changes

```diff
    contract MorphRollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      values.challengers.36:
+        "eth:0x8b8bc0EB904fDD2862a6433d020F15bBc8a7b13e"
      values.challengers.37:
+        "eth:0xAa54d89A2B420F286Db0C19732D07abe08E6b442"
      values.proveRemaining:
-        "1503000000000000000"
+        "2103000000000000000"
    }
```

Generated with discovered.json: 0xeaa84ac11a5bb336786b858b3efc28acc55c464d

# Diff at Mon, 15 Dec 2025 07:37:53 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@01bd5cf49d2c730434200bf3da519a23d7ab0c66 block: 1764602402
- current timestamp: 1765784209

## Description

challenger added + challenge made and resolved.

## Watched changes

```diff
    contract MorphRollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      values.challengers.35:
+        "eth:0xa609285fF6F2a0Dfdeb03cc33d78d8a47A691497"
      values.proveRemaining:
-        "903000000000000000"
+        "1503000000000000000"
    }
```

Generated with discovered.json: 0xf261729c11c937790cd954fb18a5bd2f8c76ae40

# Diff at Mon, 01 Dec 2025 15:21:11 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9d76c328276d849f78accd8054caeafb4f665931 block: 1764165395
- current timestamp: 1764602402

## Description

New challengers. Another challenge resolved via proof.

## Watched changes

```diff
    contract MorphRollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      values.challengers.33:
+        "eth:0x111BC31F5cfE920004FD17449BDb5e476C02AEC5"
      values.challengers.34:
+        "eth:0x3b065B18EdFFC7cf3D751E33d45C1FB4fD78d57b"
      values.proveRemaining:
-        "603000000000000000"
+        "903000000000000000"
    }
```

Generated with discovered.json: 0x3afa0be38061f510658bed40ee890176062fc0ad

# Diff at Wed, 26 Nov 2025 13:57:45 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@dd7c1c00cfe8eb7b4034082d8812fb8962098918 block: 1763984401
- current timestamp: 1764165395

## Description

upgrade to same code to fix LAYER_2_CHAIN_ID (constructor)

a second batch is proven, resolving a challenge: https://etherscan.io/tx/0x1cb36b309f949ec6379d0bab0bc992f4d603737d310245af292f28c5bb968f2b

## Watched changes

```diff
    contract MorphRollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      values.$implementation:
-        "eth:0x9C79e8F5d0fE910d84a6a0d4A03E8136d036eBec"
+        "eth:0xDF0749e688AE74508D84699Ba2405ED610Aaf8c5"
      values.$pastUpgrades.6:
+        ["2025-11-25T08:51:35.000Z","0x27b0e1b46f9878a502c68e414bc6fea028c3a551760e5687c56bdd4eda4f31c9",["eth:0xDF0749e688AE74508D84699Ba2405ED610Aaf8c5"]]
      values.$upgradeCount:
-        6
+        7
      values.challengers.32:
+        "eth:0x731a89035F88Bde8fB7357AaAD6620F4716aC1be"
      values.LAYER_2_CHAIN_ID:
-        1
+        2818
      values.proveRemaining:
-        "303000000000000000"
+        "603000000000000000"
      implementationNames.eth:0x9C79e8F5d0fE910d84a6a0d4A03E8136d036eBec:
-        "Rollup"
      implementationNames.eth:0xDF0749e688AE74508D84699Ba2405ED610Aaf8c5:
+        "Rollup"
    }
```

Generated with discovered.json: 0xc6d638e9e703b8d995da1acebd6b0dd88c966e1d

# Diff at Mon, 24 Nov 2025 11:41:10 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a7f22580fca8d48e9cc5f7f28da38d6b8725e891 block: 1763649405
- current timestamp: 1763984401

## Description

verifier change (programhash, no code changes):

previous programHashes, removed:
- 0x001bdbe2a0f4839f3e7ca3b42ab1ca9d012e23249d17564c953d3557aede919c
- 0x006c835a4c049b699a3675fefa51b182c7efe404a656151c0410245966724bc3

new programhash, added:
- 0x0059b74a8fd03c44462de3916b45ebeedb9f1158e3037e8c40b8941cbe438d7e

proveRemaining changed. this var is the accumulated ETH balance retained by the protocol from failed challenges.
- challenge: https://etherscan.io/tx/0xe92cd2101b2322721bf4601ffa60c03e0e79d27b26c7ccbb8ccabc11737b2266
- resolve/prove: https://etherscan.io/tx/0x3b6e8a3ba6b62ddb7972ee2f1c80037635c7425378a1b981823ee6f8bb9086ea

## Watched changes

```diff
-   Status: DELETED
    contract ZkEvmVerifierV1 (eth:0x4006FDA79493FEE14dA42BfA34575aAA79bcf953)
    +++ description: Current SP1 verifier using Blobs for DA.
```

```diff
    contract MultipleVersionRollupVerifier (eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) {
    +++ description: Used to update the verifier and keep track of current and old versions.
      values.latestVerifier.0.verifier:
-        "eth:0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154"
+        "eth:0x045d4BC73Bd1918192f34e98532A5272Ef620423"
      values.latestVerifier.0.startBatchIndex:
-        0
+        45847
      values.latestVerifier.1.verifier:
-        "eth:0x4006FDA79493FEE14dA42BfA34575aAA79bcf953"
+        "eth:0x045d4BC73Bd1918192f34e98532A5272Ef620423"
      values.latestVerifier.1.startBatchIndex:
-        20230
+        45847
      values.legacyVerifiersLength.0:
-        0
+        1
      values.legacyVerifiersLength.1:
-        0
+        1
    }
```

```diff
    contract MorphRollup (eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      values.challengers.31:
+        "eth:0xB2e53dcb84dc869E3bA61911a170B53eE1326184"
      values.proveRemaining:
-        3000000000000000
+        "303000000000000000"
    }
```

```diff
-   Status: DELETED
    contract ZkEvmVerifierV1 (eth:0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154)
    +++ description: SP1 verifier using Blobs for DA (being deprecated).
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (eth:0x045d4BC73Bd1918192f34e98532A5272Ef620423)
    +++ description: None
```

## Source code changes

```diff
.../dev/null                                       | 1409 --------------------
 .../ZkEvmVerifierV1.sol}                           |    8 +-
 2 files changed, 4 insertions(+), 1413 deletions(-)
```

Generated with discovered.json: 0xe7385c8babbd596bf15629ed62eda93b617a03e6

# Diff at Thu, 20 Nov 2025 14:37:55 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4b9fb6935244c163272f55e2acbd987c21dfd4d2 block: 1763563909
- current timestamp: 1763649405

## Description

add staker.

## Watched changes

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      values.getActiveStakers.3:
+        "eth:0xf0e11a8EA095Cc915f5a7e420928d396ed1Bb7e4"
    }
```

Generated with discovered.json: 0xca5580805eeb3eab63c083b3804769c66b1c4819

# Diff at Wed, 19 Nov 2025 14:53:11 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c2740481ca5c9bb2be3283052c4a68b2d735c71b block: 1760973938
- current timestamp: 1763563909

## Description

stakers removed.

## Watched changes

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      values.deleteList.0:
-        "eth:0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65"
      values.deleteList.1:
-        "eth:0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23"
      values.deleteList.2:
-        "eth:0x61F2945d4bc9E40B66a6376d1094a50438f613e2"
      values.deleteList.3:
-        "eth:0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7"
    }
```

Generated with discovered.json: 0xe8a0de42ecea568478643af5de21834d1b89290c

# Diff at Mon, 20 Oct 2025 15:26:52 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@bfe80e92f67656ee716f7ab40cc8f3f9e92dc7d6 block: 1758795850
- current timestamp: 1760973938

## Description

New staker.

## Watched changes

```diff
    contract L1Staking (eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      values.getActiveStakers.3:
+        "eth:0x76F91869161dC4348230D5F60883Dd17462035f4"
    }
```

Generated with discovered.json: 0xd9fb1807158ea919c9a3fa8989e2cdcc89960134

# Diff at Thu, 25 Sep 2025 10:25:13 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@08eb3e2b6dafb4d1e7d4a8e779cd4e303c71568e block: 1758621561
- current timestamp: 1758795850

## Description

Removed 5 members of multisig, added 2 new members that were a part of another multisig.

## Watched changes

```diff
    contract Morph Multisig 2 (eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      values.$members.0:
-        "eth:0x19C0CebaEC6EDb61c00178Cf8c6112BAD5Ef68E6"
      values.$members.1:
-        "eth:0xa79fEE4418338B59B8C6c93b87777A89F57c0Fd3"
      values.$members.2:
-        "eth:0x429087D7cb89cD816b80804bCE9c7b1A1FFE229F"
+        "eth:0xC7F81B58ec3937D11Bf4BA74C04FF69e944423F2"
      values.$members.3:
-        "eth:0x0659dF9D53A987e3aDaa9019407431413A101eF3"
+        "eth:0xbA430e784fe11ADbc20fa1a99193eeD87ACD68C7"
      values.$members.6:
-        "eth:0xAD249861A911717fE74FA329fEC3c619f55DfFDf"
      values.$threshold:
-        5
+        3
      values.multisigThreshold:
-        "5 of 8 (63%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0xed34c197a104a6366dbeac0f6ff4d78762a6f299

# Diff at Tue, 23 Sep 2025 10:00:23 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@b6e19f60c69fa605df017b3852b7ffb8d92b60cf block: 1758269993
- current timestamp: 1758621561

## Description

Multisig update, new signer was already a member of Multisig 2.

## Watched changes

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
      values.$members.0:
+        "eth:0x05e1d4694041aF987Af6F8402D902686018E2136"
      values.$threshold:
-        3
+        4
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "4 of 6 (67%)"
    }
```

Generated with discovered.json: 0xdf7f5d9659cc3b737f86d2e4c41221b19ffdc9ec

# Diff at Fri, 19 Sep 2025 08:20:56 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@db1760252dd9dd68603e4c71d0f4e284d5d0d15f block: 1758186428
- current timestamp: 1758269993

## Description

Removed a member of morph multisig 1, this address stays a member of morph multisig 2.

## Watched changes

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
      values.$members.5:
-        "eth:0x0659dF9D53A987e3aDaa9019407431413A101eF3"
      values.multisigThreshold:
-        "3 of 6 (50%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0x8bde2188efe9de48fa02c980bb73248170245dab

# Diff at Thu, 18 Sep 2025 09:08:11 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@36e98eaeb23cc6fe43ec50708b5af9a452891d86 block: 1756804333
- current timestamp: 1758186428

## Description

Added a new member to Morph multisig 1, this address already was a member of morph multisig 2.

## Watched changes

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
      values.$members.0:
+        "eth:0x59C09F33d7D901b8B57644D68a45b123e9Bbd0E5"
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "3 of 6 (50%)"
    }
```

Generated with discovered.json: 0xd34b8bb01741e2082b5bdc67c278560374a65e5e

# Diff at Tue, 02 Sep 2025 09:13:34 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@1144aeaf984988c003c97be3791eeda76896f8ca block: 1756453192
- current timestamp: 1756804333

## Description

Multisig update.

## Watched changes

```diff
    contract Morph Multisig 1 (eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
      values.$members.5:
-        "eth:0x59C09F33d7D901b8B57644D68a45b123e9Bbd0E5"
      values.multisigThreshold:
-        "3 of 6 (50%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0x1b48ab3f55afb4ebed8bad76602b3303275dd5d7

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x4bac8d4356bcbe6489966d2a7f6fa5c27828501a

# Diff at Fri, 29 Aug 2025 07:41:15 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@e68cba094085f7ab7e642304a942701f260f19fb block: 1750690607
- current timestamp: 1756453192

## Description

Msig changes.

## Watched changes

```diff
    contract Morph Multisig 1 (0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
      values.$members.0:
+        "eth:0xe72BB9d10f6eA936D7D4507d298ab867128aF54C"
      values.$members.1:
+        "eth:0x27f05308F4b80242d3Dca1D5e9c3aE976098E9C8"
      values.$members.2:
+        "eth:0xC7F81B58ec3937D11Bf4BA74C04FF69e944423F2"
      values.$members.3:
+        "eth:0xbA430e784fe11ADbc20fa1a99193eeD87ACD68C7"
      values.$members.2:
-        "eth:0x19C0CebaEC6EDb61c00178Cf8c6112BAD5Ef68E6"
      values.$members.3:
-        "eth:0xcE7257224441385345CE6eEdd9D8667AD9Bab9f0"
      values.$members.4:
-        "eth:0x35B98995048b320f2DaFFAD5BaD5884F16e488A9"
      values.$members.5:
-        "eth:0x1DeBbDae435295eC72b904Cc8B476BA81a63BAdb"
      values.$members.6:
-        "eth:0x0B3d220254e407a780EA7498d51b6d4fef807Bd0"
      values.$members.7:
-        "eth:0xf39D8310a7DFEc320bD17bddE32A53d47e340B2e"
      values.$threshold:
-        5
+        3
      values.multisigThreshold:
-        "5 of 8 (63%)"
+        "3 of 6 (50%)"
    }
```

Generated with discovered.json: 0xbd44bc6448127fe87a43b1595f24fcc496f6d704

# Diff at Mon, 14 Jul 2025 12:45:26 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22767866
- current block number: 22767866

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22767866 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    EOA  (0x0092bC49078f130D27e70dBeee441E227280B97D) {
    +++ description: None
      address:
-        "0x0092bC49078f130D27e70dBeee441E227280B97D"
+        "eth:0x0092bC49078f130D27e70dBeee441E227280B97D"
    }
```

```diff
    EOA  (0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA) {
    +++ description: None
      address:
-        "0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA"
+        "eth:0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA"
    }
```

```diff
    EOA  (0x05e1d4694041aF987Af6F8402D902686018E2136) {
    +++ description: None
      address:
-        "0x05e1d4694041aF987Af6F8402D902686018E2136"
+        "eth:0x05e1d4694041aF987Af6F8402D902686018E2136"
    }
```

```diff
    EOA  (0x0659dF9D53A987e3aDaa9019407431413A101eF3) {
    +++ description: None
      address:
-        "0x0659dF9D53A987e3aDaa9019407431413A101eF3"
+        "eth:0x0659dF9D53A987e3aDaa9019407431413A101eF3"
    }
```

```diff
    EOA  (0x0B3d220254e407a780EA7498d51b6d4fef807Bd0) {
    +++ description: None
      address:
-        "0x0B3d220254e407a780EA7498d51b6d4fef807Bd0"
+        "eth:0x0B3d220254e407a780EA7498d51b6d4fef807Bd0"
    }
```

```diff
    contract L1Staking (0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      address:
-        "0x0Dc417F8AF88388737c5053FF73f345f080543F7"
+        "eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
      values.$admin:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      values.$implementation:
-        "0xDb0734109051DaAB5c32E45e9a5ad0548B2df714"
+        "eth:0xDb0734109051DaAB5c32E45e9a5ad0548B2df714"
      values.$pastUpgrades.0.2.0:
-        "0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
+        "eth:0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
      values.$pastUpgrades.1.2.0:
-        "0xDb0734109051DaAB5c32E45e9a5ad0548B2df714"
+        "eth:0xDb0734109051DaAB5c32E45e9a5ad0548B2df714"
      values.deleteList.0:
-        "0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65"
+        "eth:0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65"
      values.deleteList.1:
-        "0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23"
+        "eth:0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23"
      values.deleteList.2:
-        "0x61F2945d4bc9E40B66a6376d1094a50438f613e2"
+        "eth:0x61F2945d4bc9E40B66a6376d1094a50438f613e2"
      values.deleteList.3:
-        "0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7"
+        "eth:0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7"
      values.getActiveStakers.0:
-        "0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
+        "eth:0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
      values.getActiveStakers.1:
-        "0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80"
+        "eth:0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80"
      values.getActiveStakers.2:
-        "0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796"
+        "eth:0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796"
      values.getStakersFromBitmap.0.0:
-        "0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
+        "eth:0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
      values.getStakersFromBitmap.1.0:
-        "0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
+        "eth:0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
      values.getStakersFromBitmap.2.0:
-        "0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80"
+        "eth:0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80"
      values.messenger:
-        "0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
+        "eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
      values.MESSENGER:
-        "0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
+        "eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
      values.OTHER_STAKING:
-        "0x5300000000000000000000000000000000000015"
+        "eth:0x5300000000000000000000000000000000000015"
      values.owner:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      values.rollupContract:
-        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      implementationNames.0x0Dc417F8AF88388737c5053FF73f345f080543F7:
-        "TransparentUpgradeableProxy"
      implementationNames.0xDb0734109051DaAB5c32E45e9a5ad0548B2df714:
-        "L1Staking"
      implementationNames.eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xDb0734109051DaAB5c32E45e9a5ad0548B2df714:
+        "L1Staking"
    }
```

```diff
    EOA  (0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6) {
    +++ description: None
      address:
-        "0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6"
+        "eth:0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6"
    }
```

```diff
    EOA  (0x19C0CebaEC6EDb61c00178Cf8c6112BAD5Ef68E6) {
    +++ description: None
      address:
-        "0x19C0CebaEC6EDb61c00178Cf8c6112BAD5Ef68E6"
+        "eth:0x19C0CebaEC6EDb61c00178Cf8c6112BAD5Ef68E6"
    }
```

```diff
    contract L1ETHGateway (0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) {
    +++ description: Contract used to bridge ETH from L1 to L2.
      address:
-        "0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
+        "eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
      values.$admin:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      values.$implementation:
-        "0x63eeCb6bE6087B094c2CBAA34f2902593eAE979c"
+        "eth:0x63eeCb6bE6087B094c2CBAA34f2902593eAE979c"
      values.$pastUpgrades.0.2.0:
-        "0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
+        "eth:0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
      values.$pastUpgrades.1.2.0:
-        "0x63eeCb6bE6087B094c2CBAA34f2902593eAE979c"
+        "eth:0x63eeCb6bE6087B094c2CBAA34f2902593eAE979c"
      values.counterpart:
-        "0x5300000000000000000000000000000000000006"
+        "eth:0x5300000000000000000000000000000000000006"
      values.messenger:
-        "0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
+        "eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
      values.owner:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      values.router:
-        "0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
+        "eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
      implementationNames.0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68:
-        "TransparentUpgradeableProxy"
      implementationNames.0x63eeCb6bE6087B094c2CBAA34f2902593eAE979c:
-        "L1ETHGateway"
      implementationNames.eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x63eeCb6bE6087B094c2CBAA34f2902593eAE979c:
+        "L1ETHGateway"
    }
```

```diff
    EOA  (0x1DeBbDae435295eC72b904Cc8B476BA81a63BAdb) {
    +++ description: None
      address:
-        "0x1DeBbDae435295eC72b904Cc8B476BA81a63BAdb"
+        "eth:0x1DeBbDae435295eC72b904Cc8B476BA81a63BAdb"
    }
```

```diff
    EOA  (0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0) {
    +++ description: None
      address:
-        "0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0"
+        "eth:0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0"
    }
```

```diff
    contract ProxyAdmin (0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) {
    +++ description: None
      address:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      values.owner:
-        "0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
+        "eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
      implementationNames.0x31110622D6CA24c9FF307d6ae1715F16E47F16A0:
-        "ProxyAdmin"
      implementationNames.eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x323a78C1c910b282dE98a557d735628A02E00983) {
    +++ description: None
      address:
-        "0x323a78C1c910b282dE98a557d735628A02E00983"
+        "eth:0x323a78C1c910b282dE98a557d735628A02E00983"
    }
```

```diff
    EOA  (0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796) {
    +++ description: None
      address:
-        "0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796"
+        "eth:0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796"
    }
```

```diff
    EOA  (0x35B98995048b320f2DaFFAD5BaD5884F16e488A9) {
    +++ description: None
      address:
-        "0x35B98995048b320f2DaFFAD5BaD5884F16e488A9"
+        "eth:0x35B98995048b320f2DaFFAD5BaD5884F16e488A9"
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      address:
-        "0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
+        "eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
      values.$admin:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      values.$implementation:
-        "0xa3b5bFB885FF92EB8445f262c289548e77c3c0aA"
+        "eth:0xa3b5bFB885FF92EB8445f262c289548e77c3c0aA"
      values.$pastUpgrades.0.2.0:
-        "0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
+        "eth:0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
      values.$pastUpgrades.1.2.0:
-        "0x828F68e2E05a34fA836416F124350E25021876ac"
+        "eth:0x828F68e2E05a34fA836416F124350E25021876ac"
      values.$pastUpgrades.2.2.0:
-        "0xa3b5bFB885FF92EB8445f262c289548e77c3c0aA"
+        "eth:0xa3b5bFB885FF92EB8445f262c289548e77c3c0aA"
      values.ENFORCED_TX_GATEWAAY:
-        "0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
+        "eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      values.MESSENGER:
-        "0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
+        "eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
      values.owner:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      values.ROLLUP_CONTRACT:
-        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      values.whitelistChecker:
-        "0xFFafDd9167777C0e5421e0B6789D6d7A5E386984"
+        "eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984"
      implementationNames.0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF:
-        "TransparentUpgradeableProxy"
      implementationNames.0xa3b5bFB885FF92EB8445f262c289548e77c3c0aA:
-        "L1MessageQueueWithGasPriceOracle"
      implementationNames.eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xa3b5bFB885FF92EB8445f262c289548e77c3c0aA:
+        "L1MessageQueueWithGasPriceOracle"
    }
```

```diff
    contract ZkEvmVerifierV1 (0x4006FDA79493FEE14dA42BfA34575aAA79bcf953) {
    +++ description: Current SP1 verifier using Blobs for DA.
      address:
-        "0x4006FDA79493FEE14dA42BfA34575aAA79bcf953"
+        "eth:0x4006FDA79493FEE14dA42BfA34575aAA79bcf953"
      implementationNames.0x4006FDA79493FEE14dA42BfA34575aAA79bcf953:
-        "ZkEvmVerifierV1"
      implementationNames.eth:0x4006FDA79493FEE14dA42BfA34575aAA79bcf953:
+        "ZkEvmVerifierV1"
    }
```

```diff
    EOA  (0x429087D7cb89cD816b80804bCE9c7b1A1FFE229F) {
    +++ description: None
      address:
-        "0x429087D7cb89cD816b80804bCE9c7b1A1FFE229F"
+        "eth:0x429087D7cb89cD816b80804bCE9c7b1A1FFE229F"
    }
```

```diff
    contract L1StandardERC20Gateway (0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      address:
-        "0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
+        "eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
      values.$admin:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      values.$implementation:
-        "0x75BC012fA81DF052baFc4EF9255Af29B6C4e5301"
+        "eth:0x75BC012fA81DF052baFc4EF9255Af29B6C4e5301"
      values.$pastUpgrades.0.2.0:
-        "0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
+        "eth:0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
      values.$pastUpgrades.1.2.0:
-        "0x75BC012fA81DF052baFc4EF9255Af29B6C4e5301"
+        "eth:0x75BC012fA81DF052baFc4EF9255Af29B6C4e5301"
      values.counterpart:
-        "0x5300000000000000000000000000000000000008"
+        "eth:0x5300000000000000000000000000000000000008"
      values.l2TokenFactory:
-        "0x530000000000000000000000000000000000000e"
+        "eth:0x530000000000000000000000000000000000000e"
      values.l2TokenImplementation:
-        "0x530000000000000000000000000000000000000D"
+        "eth:0x530000000000000000000000000000000000000D"
      values.messenger:
-        "0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
+        "eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
      values.owner:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      values.router:
-        "0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
+        "eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
      implementationNames.0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8:
-        "TransparentUpgradeableProxy"
      implementationNames.0x75BC012fA81DF052baFc4EF9255Af29B6C4e5301:
-        "L1StandardERC20Gateway"
      implementationNames.eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x75BC012fA81DF052baFc4EF9255Af29B6C4e5301:
+        "L1StandardERC20Gateway"
    }
```

```diff
    EOA  (0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C) {
    +++ description: None
      address:
-        "0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C"
+        "eth:0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C"
    }
```

```diff
    EOA  (0x5300000000000000000000000000000000000006) {
    +++ description: None
      address:
-        "0x5300000000000000000000000000000000000006"
+        "eth:0x5300000000000000000000000000000000000006"
    }
```

```diff
    EOA  (0x5300000000000000000000000000000000000007) {
    +++ description: None
      address:
-        "0x5300000000000000000000000000000000000007"
+        "eth:0x5300000000000000000000000000000000000007"
    }
```

```diff
    EOA  (0x5300000000000000000000000000000000000008) {
    +++ description: None
      address:
-        "0x5300000000000000000000000000000000000008"
+        "eth:0x5300000000000000000000000000000000000008"
    }
```

```diff
    EOA  (0x530000000000000000000000000000000000000D) {
    +++ description: None
      address:
-        "0x530000000000000000000000000000000000000D"
+        "eth:0x530000000000000000000000000000000000000D"
    }
```

```diff
    EOA  (0x530000000000000000000000000000000000000e) {
    +++ description: None
      address:
-        "0x530000000000000000000000000000000000000e"
+        "eth:0x530000000000000000000000000000000000000e"
    }
```

```diff
    EOA  (0x5300000000000000000000000000000000000015) {
    +++ description: None
      address:
-        "0x5300000000000000000000000000000000000015"
+        "eth:0x5300000000000000000000000000000000000015"
    }
```

```diff
    EOA  (0x59C09F33d7D901b8B57644D68a45b123e9Bbd0E5) {
    +++ description: None
      address:
-        "0x59C09F33d7D901b8B57644D68a45b123e9Bbd0E5"
+        "eth:0x59C09F33d7D901b8B57644D68a45b123e9Bbd0E5"
    }
```

```diff
    EOA  (0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e) {
    +++ description: None
      address:
-        "0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e"
+        "eth:0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e"
    }
```

```diff
    contract MultipleVersionRollupVerifier (0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) {
    +++ description: Used to update the verifier and keep track of current and old versions.
      address:
-        "0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1"
+        "eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1"
      values.latestVerifier.0.verifier:
-        "0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154"
+        "eth:0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154"
      values.latestVerifier.1.verifier:
-        "0x4006FDA79493FEE14dA42BfA34575aAA79bcf953"
+        "eth:0x4006FDA79493FEE14dA42BfA34575aAA79bcf953"
      values.owner:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      values.rollup:
-        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      implementationNames.0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1:
-        "MultipleVersionRollupVerifier"
      implementationNames.eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1:
+        "MultipleVersionRollupVerifier"
    }
```

```diff
    EOA  (0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db) {
    +++ description: None
      address:
-        "0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db"
+        "eth:0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db"
    }
```

```diff
    EOA  (0x61F2945d4bc9E40B66a6376d1094a50438f613e2) {
    +++ description: None
      address:
-        "0x61F2945d4bc9E40B66a6376d1094a50438f613e2"
+        "eth:0x61F2945d4bc9E40B66a6376d1094a50438f613e2"
    }
```

```diff
    EOA  (0x6aB0E960911b50f6d14f249782ac12EC3E7584A0) {
    +++ description: None
      address:
-        "0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
+        "eth:0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
    }
```

```diff
    EOA  (0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854) {
    +++ description: None
      address:
-        "0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854"
+        "eth:0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854"
    }
```

```diff
    EOA  (0x71C10870dC38E54d987C22e96aB32b46cc08564F) {
    +++ description: None
      address:
-        "0x71C10870dC38E54d987C22e96aB32b46cc08564F"
+        "eth:0x71C10870dC38E54d987C22e96aB32b46cc08564F"
    }
```

```diff
    EOA  (0x74204e3801E9394848AbDBAd6f378d0b11e9a091) {
    +++ description: None
      address:
-        "0x74204e3801E9394848AbDBAd6f378d0b11e9a091"
+        "eth:0x74204e3801E9394848AbDBAd6f378d0b11e9a091"
    }
```

```diff
    contract L1GatewayRouter (0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) {
    +++ description: Main entry point for depositing ETH and ERC20 tokens, which are then forwarded to the correct gateway.
      address:
-        "0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
+        "eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
      values.$admin:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      values.$implementation:
-        "0x6D9623d44C4A1629815D9d6236FF25C4f82Cc819"
+        "eth:0x6D9623d44C4A1629815D9d6236FF25C4f82Cc819"
      values.$pastUpgrades.0.2.0:
-        "0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
+        "eth:0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
      values.$pastUpgrades.1.2.0:
-        "0x6D9623d44C4A1629815D9d6236FF25C4f82Cc819"
+        "eth:0x6D9623d44C4A1629815D9d6236FF25C4f82Cc819"
      values.defaultERC20Gateway:
-        "0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
+        "eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
      values.ethGateway:
-        "0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
+        "eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
      values.gatewayInContext:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gateways.0:
-        "0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
+        "eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
      values.owner:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      implementationNames.0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a:
-        "TransparentUpgradeableProxy"
      implementationNames.0x6D9623d44C4A1629815D9d6236FF25C4f82Cc819:
-        "L1GatewayRouter"
      implementationNames.eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x6D9623d44C4A1629815D9d6236FF25C4f82Cc819:
+        "L1GatewayRouter"
    }
```

```diff
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      address:
-        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      values.$admin:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      values.$implementation:
-        "0x9C79e8F5d0fE910d84a6a0d4A03E8136d036eBec"
+        "eth:0x9C79e8F5d0fE910d84a6a0d4A03E8136d036eBec"
      values.$pastUpgrades.0.2.0:
-        "0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
+        "eth:0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
      values.$pastUpgrades.1.2.0:
-        "0xcffdDbcb5B9EA2ee45ABA121e0849ADc87c38326"
+        "eth:0xcffdDbcb5B9EA2ee45ABA121e0849ADc87c38326"
      values.$pastUpgrades.2.2.0:
-        "0x073403E147a8e607b80985fe458c0B527287278F"
+        "eth:0x073403E147a8e607b80985fe458c0B527287278F"
      values.$pastUpgrades.3.2.0:
-        "0xaD900dB30Bcdf84c38Df0067eA327bbEccCF071A"
+        "eth:0xaD900dB30Bcdf84c38Df0067eA327bbEccCF071A"
      values.$pastUpgrades.4.2.0:
-        "0x43190DfD1F572Cb56B1942B44482d1774151D77A"
+        "eth:0x43190DfD1F572Cb56B1942B44482d1774151D77A"
      values.$pastUpgrades.5.2.0:
-        "0x9C79e8F5d0fE910d84a6a0d4A03E8136d036eBec"
+        "eth:0x9C79e8F5d0fE910d84a6a0d4A03E8136d036eBec"
      values.challengers.0:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      values.challengers.1:
-        "0x77B29534738E3F0F297d36635d7884965C7c8cE1"
+        "eth:0x77B29534738E3F0F297d36635d7884965C7c8cE1"
      values.challengers.2:
-        "0x95417708f67f4a5dF1A447efe40c6C74e38Ab832"
+        "eth:0x95417708f67f4a5dF1A447efe40c6C74e38Ab832"
      values.challengers.3:
-        "0xd11f9c4F5d9b1feC2d14581d3674066442B68772"
+        "eth:0xd11f9c4F5d9b1feC2d14581d3674066442B68772"
      values.challengers.4:
-        "0x323a78C1c910b282dE98a557d735628A02E00983"
+        "eth:0x323a78C1c910b282dE98a557d735628A02E00983"
      values.challengers.5:
-        "0x74204e3801E9394848AbDBAd6f378d0b11e9a091"
+        "eth:0x74204e3801E9394848AbDBAd6f378d0b11e9a091"
      values.challengers.6:
-        "0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab"
+        "eth:0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab"
      values.challengers.7:
-        "0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b"
+        "eth:0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b"
      values.challengers.8:
-        "0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C"
+        "eth:0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C"
      values.challengers.9:
-        "0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0"
+        "eth:0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0"
      values.challengers.10:
-        "0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854"
+        "eth:0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854"
      values.challengers.11:
-        "0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd"
+        "eth:0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd"
      values.challengers.12:
-        "0xC4db900F76293042349448D1Ba30F71518325Bb3"
+        "eth:0xC4db900F76293042349448D1Ba30F71518325Bb3"
      values.challengers.13:
-        "0xF2FF0509520fAf35B511074466A509e00d73C307"
+        "eth:0xF2FF0509520fAf35B511074466A509e00d73C307"
      values.challengers.14:
-        "0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd"
+        "eth:0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd"
      values.challengers.15:
-        "0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9"
+        "eth:0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9"
      values.challengers.16:
-        "0x71C10870dC38E54d987C22e96aB32b46cc08564F"
+        "eth:0x71C10870dC38E54d987C22e96aB32b46cc08564F"
      values.challengers.17:
-        "0xb4A20D473e8C378aE742a8017DD67756a358eAB6"
+        "eth:0xb4A20D473e8C378aE742a8017DD67756a358eAB6"
      values.challengers.18:
-        "0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe"
+        "eth:0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe"
      values.challengers.19:
-        "0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA"
+        "eth:0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA"
      values.challengers.20:
-        "0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C"
+        "eth:0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C"
      values.challengers.21:
-        "0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8"
+        "eth:0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8"
      values.challengers.22:
-        "0x0092bC49078f130D27e70dBeee441E227280B97D"
+        "eth:0x0092bC49078f130D27e70dBeee441E227280B97D"
      values.challengers.23:
-        "0xC412B4e6399F694CfF21D038d225373Fd6596811"
+        "eth:0xC412B4e6399F694CfF21D038d225373Fd6596811"
      values.challengers.24:
-        "0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6"
+        "eth:0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6"
      values.challengers.25:
-        "0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272"
+        "eth:0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272"
      values.challengers.26:
-        "0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db"
+        "eth:0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db"
      values.challengers.27:
-        "0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb"
+        "eth:0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb"
      values.challengers.28:
-        "0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0"
+        "eth:0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0"
      values.challengers.29:
-        "0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e"
+        "eth:0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e"
      values.challengers.30:
-        "0x95C373754C66feF1Eb2dbb6934aF821C551D9738"
+        "eth:0x95C373754C66feF1Eb2dbb6934aF821C551D9738"
      values.l1StakingContract:
-        "0x0Dc417F8AF88388737c5053FF73f345f080543F7"
+        "eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
      values.messageQueue:
-        "0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
+        "eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
      values.owner:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      values.verifier:
-        "0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1"
+        "eth:0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1"
      implementationNames.0x759894Ced0e6af42c26668076Ffa84d02E3CeF60:
-        "TransparentUpgradeableProxy"
      implementationNames.0x9C79e8F5d0fE910d84a6a0d4A03E8136d036eBec:
-        "Rollup"
      implementationNames.eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x9C79e8F5d0fE910d84a6a0d4A03E8136d036eBec:
+        "Rollup"
    }
```

```diff
    EOA  (0x77B29534738E3F0F297d36635d7884965C7c8cE1) {
    +++ description: None
      address:
-        "0x77B29534738E3F0F297d36635d7884965C7c8cE1"
+        "eth:0x77B29534738E3F0F297d36635d7884965C7c8cE1"
    }
```

```diff
    EOA  (0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd) {
    +++ description: None
      address:
-        "0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd"
+        "eth:0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd"
    }
```

```diff
    EOA  (0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb) {
    +++ description: None
      address:
-        "0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb"
+        "eth:0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb"
    }
```

```diff
    EOA  (0x95417708f67f4a5dF1A447efe40c6C74e38Ab832) {
    +++ description: None
      address:
-        "0x95417708f67f4a5dF1A447efe40c6C74e38Ab832"
+        "eth:0x95417708f67f4a5dF1A447efe40c6C74e38Ab832"
    }
```

```diff
    EOA  (0x95C373754C66feF1Eb2dbb6934aF821C551D9738) {
    +++ description: None
      address:
-        "0x95C373754C66feF1Eb2dbb6934aF821C551D9738"
+        "eth:0x95C373754C66feF1Eb2dbb6934aF821C551D9738"
    }
```

```diff
    EOA  (0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b) {
    +++ description: None
      address:
-        "0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b"
+        "eth:0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b"
    }
```

```diff
    EOA  (0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65) {
    +++ description: None
      address:
-        "0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65"
+        "eth:0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65"
    }
```

```diff
    EOA  (0xa79fEE4418338B59B8C6c93b87777A89F57c0Fd3) {
    +++ description: None
      address:
-        "0xa79fEE4418338B59B8C6c93b87777A89F57c0Fd3"
+        "eth:0xa79fEE4418338B59B8C6c93b87777A89F57c0Fd3"
    }
```

```diff
    EOA  (0xAD249861A911717fE74FA329fEC3c619f55DfFDf) {
    +++ description: None
      address:
-        "0xAD249861A911717fE74FA329fEC3c619f55DfFDf"
+        "eth:0xAD249861A911717fE74FA329fEC3c619f55DfFDf"
    }
```

```diff
    EOA  (0xb4A20D473e8C378aE742a8017DD67756a358eAB6) {
    +++ description: None
      address:
-        "0xb4A20D473e8C378aE742a8017DD67756a358eAB6"
+        "eth:0xb4A20D473e8C378aE742a8017DD67756a358eAB6"
    }
```

```diff
    EOA  (0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7) {
    +++ description: None
      address:
-        "0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7"
+        "eth:0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7"
    }
```

```diff
    contract Morph Multisig 2 (0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      address:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0x19C0CebaEC6EDb61c00178Cf8c6112BAD5Ef68E6"
+        "eth:0x19C0CebaEC6EDb61c00178Cf8c6112BAD5Ef68E6"
      values.$members.1:
-        "0xa79fEE4418338B59B8C6c93b87777A89F57c0Fd3"
+        "eth:0xa79fEE4418338B59B8C6c93b87777A89F57c0Fd3"
      values.$members.2:
-        "0x429087D7cb89cD816b80804bCE9c7b1A1FFE229F"
+        "eth:0x429087D7cb89cD816b80804bCE9c7b1A1FFE229F"
      values.$members.3:
-        "0x0659dF9D53A987e3aDaa9019407431413A101eF3"
+        "eth:0x0659dF9D53A987e3aDaa9019407431413A101eF3"
      values.$members.4:
-        "0x59C09F33d7D901b8B57644D68a45b123e9Bbd0E5"
+        "eth:0x59C09F33d7D901b8B57644D68a45b123e9Bbd0E5"
      values.$members.5:
-        "0x05e1d4694041aF987Af6F8402D902686018E2136"
+        "eth:0x05e1d4694041aF987Af6F8402D902686018E2136"
      values.$members.6:
-        "0xAD249861A911717fE74FA329fEC3c619f55DfFDf"
+        "eth:0xAD249861A911717fE74FA329fEC3c619f55DfFDf"
      values.$members.7:
-        "0xcE7257224441385345CE6eEdd9D8667AD9Bab9f0"
+        "eth:0xcE7257224441385345CE6eEdd9D8667AD9Bab9f0"
      implementationNames.0xB822319ab7848b7cC4537c8409e50f85BFb04377:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    EOA  (0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80) {
    +++ description: None
      address:
-        "0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80"
+        "eth:0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80"
    }
```

```diff
    EOA  (0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab) {
    +++ description: None
      address:
-        "0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab"
+        "eth:0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab"
    }
```

```diff
    EOA  (0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C) {
    +++ description: None
      address:
-        "0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C"
+        "eth:0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C"
    }
```

```diff
    EOA  (0xC412B4e6399F694CfF21D038d225373Fd6596811) {
    +++ description: None
      address:
-        "0xC412B4e6399F694CfF21D038d225373Fd6596811"
+        "eth:0xC412B4e6399F694CfF21D038d225373Fd6596811"
    }
```

```diff
    EOA  (0xC4db900F76293042349448D1Ba30F71518325Bb3) {
    +++ description: None
      address:
-        "0xC4db900F76293042349448D1Ba30F71518325Bb3"
+        "eth:0xC4db900F76293042349448D1Ba30F71518325Bb3"
    }
```

```diff
    contract EnforcedTxGateway (0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) {
    +++ description: Contracts to force L1 -> L2 messages with the proper sender. Currently paused: true.
      address:
-        "0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
+        "eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      values.$admin:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      values.$implementation:
-        "0xCb13746Fc891fC2e7D824870D00a26F43fE6123e"
+        "eth:0xCb13746Fc891fC2e7D824870D00a26F43fE6123e"
      values.$pastUpgrades.0.2.0:
-        "0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
+        "eth:0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
      values.$pastUpgrades.1.2.0:
-        "0xCb13746Fc891fC2e7D824870D00a26F43fE6123e"
+        "eth:0xCb13746Fc891fC2e7D824870D00a26F43fE6123e"
      values.eip712Domain.verifyingContract:
-        "0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
+        "eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      values.feeVault:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      values.messageQueue:
-        "0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
+        "eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
      values.owner:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      implementationNames.0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7:
-        "TransparentUpgradeableProxy"
      implementationNames.0xCb13746Fc891fC2e7D824870D00a26F43fE6123e:
-        "EnforcedTxGateway"
      implementationNames.eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xCb13746Fc891fC2e7D824870D00a26F43fE6123e:
+        "EnforcedTxGateway"
    }
```

```diff
    EOA  (0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8) {
    +++ description: None
      address:
-        "0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8"
+        "eth:0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8"
    }
```

```diff
    EOA  (0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0) {
    +++ description: None
      address:
-        "0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0"
+        "eth:0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0"
    }
```

```diff
    EOA  (0xcE7257224441385345CE6eEdd9D8667AD9Bab9f0) {
    +++ description: None
      address:
-        "0xcE7257224441385345CE6eEdd9D8667AD9Bab9f0"
+        "eth:0xcE7257224441385345CE6eEdd9D8667AD9Bab9f0"
    }
```

```diff
    EOA  (0xd11f9c4F5d9b1feC2d14581d3674066442B68772) {
    +++ description: None
      address:
-        "0xd11f9c4F5d9b1feC2d14581d3674066442B68772"
+        "eth:0xd11f9c4F5d9b1feC2d14581d3674066442B68772"
    }
```

```diff
    contract L1CrossDomainMessenger (0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      address:
-        "0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
+        "eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
      values.$admin:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      values.$implementation:
-        "0x0cC37d5239F9027A1269f53D83c73084D538f3a9"
+        "eth:0x0cC37d5239F9027A1269f53D83c73084D538f3a9"
      values.$pastUpgrades.0.2.0:
-        "0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
+        "eth:0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
      values.$pastUpgrades.1.2.0:
-        "0xB8F0871bc0832cb756f07fFC4bDdC8b6bf8577b5"
+        "eth:0xB8F0871bc0832cb756f07fFC4bDdC8b6bf8577b5"
      values.$pastUpgrades.2.2.0:
-        "0x0cC37d5239F9027A1269f53D83c73084D538f3a9"
+        "eth:0x0cC37d5239F9027A1269f53D83c73084D538f3a9"
      values.counterpart:
-        "0x5300000000000000000000000000000000000007"
+        "eth:0x5300000000000000000000000000000000000007"
      values.feeVault:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      values.messageQueue:
-        "0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
+        "eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
      values.owner:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      values.rollup:
-        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      values.xDomainMessageSender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      implementationNames.0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304:
-        "TransparentUpgradeableProxy"
      implementationNames.0x0cC37d5239F9027A1269f53D83c73084D538f3a9:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x0cC37d5239F9027A1269f53D83c73084D538f3a9:
+        "L1CrossDomainMessenger"
    }
```

```diff
    EOA  (0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272) {
    +++ description: None
      address:
-        "0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272"
+        "eth:0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272"
    }
```

```diff
    EOA  (0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe) {
    +++ description: None
      address:
-        "0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe"
+        "eth:0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe"
    }
```

```diff
    contract ZkEvmVerifierV1 (0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154) {
    +++ description: SP1 verifier using Blobs for DA (being deprecated).
      address:
-        "0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154"
+        "eth:0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154"
      implementationNames.0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154:
-        "ZkEvmVerifierV1"
      implementationNames.eth:0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154:
+        "ZkEvmVerifierV1"
    }
```

```diff
    contract Morph Multisig 1 (0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
      address:
-        "0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
+        "eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0x0659dF9D53A987e3aDaa9019407431413A101eF3"
+        "eth:0x0659dF9D53A987e3aDaa9019407431413A101eF3"
      values.$members.1:
-        "0x59C09F33d7D901b8B57644D68a45b123e9Bbd0E5"
+        "eth:0x59C09F33d7D901b8B57644D68a45b123e9Bbd0E5"
      values.$members.2:
-        "0x19C0CebaEC6EDb61c00178Cf8c6112BAD5Ef68E6"
+        "eth:0x19C0CebaEC6EDb61c00178Cf8c6112BAD5Ef68E6"
      values.$members.3:
-        "0xcE7257224441385345CE6eEdd9D8667AD9Bab9f0"
+        "eth:0xcE7257224441385345CE6eEdd9D8667AD9Bab9f0"
      values.$members.4:
-        "0x35B98995048b320f2DaFFAD5BaD5884F16e488A9"
+        "eth:0x35B98995048b320f2DaFFAD5BaD5884F16e488A9"
      values.$members.5:
-        "0x1DeBbDae435295eC72b904Cc8B476BA81a63BAdb"
+        "eth:0x1DeBbDae435295eC72b904Cc8B476BA81a63BAdb"
      values.$members.6:
-        "0x0B3d220254e407a780EA7498d51b6d4fef807Bd0"
+        "eth:0x0B3d220254e407a780EA7498d51b6d4fef807Bd0"
      values.$members.7:
-        "0xf39D8310a7DFEc320bD17bddE32A53d47e340B2e"
+        "eth:0xf39D8310a7DFEc320bD17bddE32A53d47e340B2e"
      implementationNames.0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    EOA  (0xF2FF0509520fAf35B511074466A509e00d73C307) {
    +++ description: None
      address:
-        "0xF2FF0509520fAf35B511074466A509e00d73C307"
+        "eth:0xF2FF0509520fAf35B511074466A509e00d73C307"
    }
```

```diff
    EOA  (0xf39D8310a7DFEc320bD17bddE32A53d47e340B2e) {
    +++ description: None
      address:
-        "0xf39D8310a7DFEc320bD17bddE32A53d47e340B2e"
+        "eth:0xf39D8310a7DFEc320bD17bddE32A53d47e340B2e"
    }
```

```diff
    EOA  (0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9) {
    +++ description: None
      address:
-        "0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9"
+        "eth:0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9"
    }
```

```diff
    EOA  (0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd) {
    +++ description: None
      address:
-        "0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd"
+        "eth:0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd"
    }
```

```diff
    EOA  (0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23) {
    +++ description: None
      address:
-        "0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23"
+        "eth:0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23"
    }
```

```diff
    contract Whitelist (0xFFafDd9167777C0e5421e0B6789D6d7A5E386984) {
    +++ description: Contract implementing a generic whitelist. Currently used to define the actor that can relay the L2 basefee on L1.
      address:
-        "0xFFafDd9167777C0e5421e0B6789D6d7A5E386984"
+        "eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984"
      values.owner:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "eth:0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      implementationNames.0xFFafDd9167777C0e5421e0B6789D6d7A5E386984:
-        "Whitelist"
      implementationNames.eth:0xFFafDd9167777C0e5421e0B6789D6d7A5E386984:
+        "Whitelist"
    }
```

```diff
+   Status: CREATED
    contract L1Staking (0x0Dc417F8AF88388737c5053FF73f345f080543F7)
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
```

```diff
+   Status: CREATED
    contract L1ETHGateway (0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68)
    +++ description: Contract used to bridge ETH from L1 to L2.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x31110622D6CA24c9FF307d6ae1715F16E47F16A0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1MessageQueueWithGasPriceOracle (0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF)
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (0x4006FDA79493FEE14dA42BfA34575aAA79bcf953)
    +++ description: Current SP1 verifier using Blobs for DA.
```

```diff
+   Status: CREATED
    contract L1StandardERC20Gateway (0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8)
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
```

```diff
+   Status: CREATED
    contract MultipleVersionRollupVerifier (0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1)
    +++ description: Used to update the verifier and keep track of current and old versions.
```

```diff
+   Status: CREATED
    contract L1GatewayRouter (0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a)
    +++ description: Main entry point for depositing ETH and ERC20 tokens, which are then forwarded to the correct gateway.
```

```diff
+   Status: CREATED
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60)
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
```

```diff
+   Status: CREATED
    contract Morph Multisig 2 (0xB822319ab7848b7cC4537c8409e50f85BFb04377)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EnforcedTxGateway (0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7)
    +++ description: Contracts to force L1 -> L2 messages with the proper sender. Currently paused: true.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304)
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154)
    +++ description: SP1 verifier using Blobs for DA (being deprecated).
```

```diff
+   Status: CREATED
    contract Morph Multisig 1 (0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Whitelist (0xFFafDd9167777C0e5421e0B6789D6d7A5E386984)
    +++ description: Contract implementing a generic whitelist. Currently used to define the actor that can relay the L2 basefee on L1.
```

Generated with discovered.json: 0xdb055c6620f5aa76a0adf5f978482e5c7fc81b4d

# Diff at Fri, 04 Jul 2025 12:19:10 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22767866
- current block number: 22767866

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22767866 (main branch discovery), not current.

```diff
    EOA  (0x0092bC49078f130D27e70dBeee441E227280B97D) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    contract ProxyAdmin (0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
+        "eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
+        "eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
+        "eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
+        "eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
+        "eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
+        "eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
+        "eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
    }
```

```diff
    EOA  (0x323a78C1c910b282dE98a557d735628A02E00983) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
+        "eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
    }
```

```diff
    EOA  (0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x6aB0E960911b50f6d14f249782ac12EC3E7584A0) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
+        "eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
    }
```

```diff
    EOA  (0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x71C10870dC38E54d987C22e96aB32b46cc08564F) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x74204e3801E9394848AbDBAd6f378d0b11e9a091) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x77B29534738E3F0F297d36635d7884965C7c8cE1) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x95417708f67f4a5dF1A447efe40c6C74e38Ab832) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x95C373754C66feF1Eb2dbb6934aF821C551D9738) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0xb4A20D473e8C378aE742a8017DD67756a358eAB6) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    contract Morph Multisig 2 (0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      receivedPermissions.1.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      receivedPermissions.2.from:
-        "ethereum:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
+        "eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
    }
```

```diff
    EOA  (0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
+        "eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
    }
```

```diff
    EOA  (0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0xC412B4e6399F694CfF21D038d225373Fd6596811) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0xC4db900F76293042349448D1Ba30F71518325Bb3) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0xd11f9c4F5d9b1feC2d14581d3674066442B68772) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    contract Morph Multisig 1 (0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      receivedPermissions.0.from:
-        "ethereum:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
+        "eth:0x0Dc417F8AF88388737c5053FF73f345f080543F7"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      receivedPermissions.1.from:
-        "ethereum:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
+        "eth:0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      receivedPermissions.2.from:
-        "ethereum:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
+        "eth:0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      receivedPermissions.3.from:
-        "ethereum:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
+        "eth:0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      receivedPermissions.4.from:
-        "ethereum:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
+        "eth:0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      receivedPermissions.5.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      receivedPermissions.6.from:
-        "ethereum:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
+        "eth:0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      receivedPermissions.7.from:
-        "ethereum:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
+        "eth:0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "eth:0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
    }
```

```diff
    EOA  (0xF2FF0509520fAf35B511074466A509e00d73C307) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

```diff
    EOA  (0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
+        "eth:0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
    }
```

Generated with discovered.json: 0xdafe3716c4bee3850c6b77f63c5983e29f8df503

# Diff at Mon, 23 Jun 2025 14:57:23 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@399f5abaefa11c25467c604969aa558f53a49aa0 block: 22466462
- current block number: 22767866

## Description

Some stakers (sequencer/proposer) removed (3 left).

## Watched changes

```diff
    contract L1Staking (0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      values.deleteList.3:
+        "0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65"
      values.deleteList.2:
+        "0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23"
      values.deleteList.1:
+        "0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7"
      values.deleteList.0:
+        "0x61F2945d4bc9E40B66a6376d1094a50438f613e2"
      values.getActiveStakers.6:
-        "0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796"
      values.getActiveStakers.5:
-        "0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
      values.getActiveStakers.4:
-        "0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65"
      values.getActiveStakers.3:
-        "0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80"
      values.getActiveStakers.2:
-        "0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23"
+        "0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796"
      values.getActiveStakers.1:
-        "0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7"
+        "0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
      values.getActiveStakers.0:
-        "0x61F2945d4bc9E40B66a6376d1094a50438f613e2"
+        "0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80"
    }
```

```diff
    EOA  (0x61F2945d4bc9E40B66a6376d1094a50438f613e2) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"sequence","from":"ethereum:0x0Dc417F8AF88388737c5053FF73f345f080543F7","description":"Actors allowed to commit transaction batches and propose state roots","role":".getActiveStakers"}]
    }
```

```diff
    EOA  (0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"sequence","from":"ethereum:0x0Dc417F8AF88388737c5053FF73f345f080543F7","description":"Actors allowed to commit transaction batches and propose state roots","role":".getActiveStakers"}]
    }
```

```diff
    EOA  (0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"sequence","from":"ethereum:0x0Dc417F8AF88388737c5053FF73f345f080543F7","description":"Actors allowed to commit transaction batches and propose state roots","role":".getActiveStakers"}]
    }
```

```diff
    EOA  (0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"sequence","from":"ethereum:0x0Dc417F8AF88388737c5053FF73f345f080543F7","description":"Actors allowed to commit transaction batches and propose state roots","role":".getActiveStakers"}]
    }
```

Generated with discovered.json: 0xa30282117b815def1e861e3be5408ec2a9bd833d

# Diff at Fri, 23 May 2025 09:41:00 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22466462
- current block number: 22466462

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22466462 (main branch discovery), not current.

```diff
    EOA  (0x0092bC49078f130D27e70dBeee441E227280B97D) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    contract ProxyAdmin (0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) {
    +++ description: None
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
+        "admin"
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    EOA  (0x323a78C1c910b282dE98a557d735628A02E00983) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796) {
    +++ description: None
      receivedPermissions.0.role:
+        ".getActiveStakers"
    }
```

```diff
    EOA  (0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x61F2945d4bc9E40B66a6376d1094a50438f613e2) {
    +++ description: None
      receivedPermissions.0.role:
+        ".getActiveStakers"
    }
```

```diff
    EOA  (0x6aB0E960911b50f6d14f249782ac12EC3E7584A0) {
    +++ description: None
      receivedPermissions.0.role:
+        ".getActiveStakers"
    }
```

```diff
    EOA  (0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x71C10870dC38E54d987C22e96aB32b46cc08564F) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x74204e3801E9394848AbDBAd6f378d0b11e9a091) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x77B29534738E3F0F297d36635d7884965C7c8cE1) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x95417708f67f4a5dF1A447efe40c6C74e38Ab832) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x95C373754C66feF1Eb2dbb6934aF821C551D9738) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65) {
    +++ description: None
      receivedPermissions.0.role:
+        ".getActiveStakers"
    }
```

```diff
    EOA  (0xb4A20D473e8C378aE742a8017DD67756a358eAB6) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7) {
    +++ description: None
      receivedPermissions.0.role:
+        ".getActiveStakers"
    }
```

```diff
    contract Morph Multisig 2 (0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      receivedPermissions.2.role:
+        ".challengers"
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80) {
    +++ description: None
      receivedPermissions.0.role:
+        ".getActiveStakers"
    }
```

```diff
    EOA  (0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xC412B4e6399F694CfF21D038d225373Fd6596811) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xC4db900F76293042349448D1Ba30F71518325Bb3) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xd11f9c4F5d9b1feC2d14581d3674066442B68772) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    contract Morph Multisig 1 (0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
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
+        "admin"
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0xF2FF0509520fAf35B511074466A509e00d73C307) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd) {
    +++ description: None
      receivedPermissions.0.role:
+        ".challengers"
    }
```

```diff
    EOA  (0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23) {
    +++ description: None
      receivedPermissions.0.role:
+        ".getActiveStakers"
    }
```

Generated with discovered.json: 0x0491437995384bf231290d5ba70c1831b021126d

# Diff at Mon, 12 May 2025 12:13:27 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@43865580b95b7ff3abb4f43944aed50cc5d69ee3 block: 21716626
- current block number: 22466462

## Description

Minor upgrade to the main MorphRollup contract: formatting changes for batch commits, proveState() is now permissioned (onlyActiveStaker).

New verifier deployed, code-identical to the old one (SP1) but new programVkey.

## Watched changes

```diff
    contract MultipleVersionRollupVerifier (0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) {
    +++ description: Used to update the verifier and keep track of current and old versions.
      values.latestVerifier.1:
+        {"startBatchIndex":0,"verifier":"0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154"}
      values.latestVerifier.0.startBatchIndex:
-        0
+        20230
      values.latestVerifier.0.verifier:
-        "0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154"
+        "0x4006FDA79493FEE14dA42BfA34575aAA79bcf953"
      values.legacyVerifiersLength.1:
+        0
      values.verifierVersions.1:
+        2
    }
```

```diff
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      sourceHashes.1:
-        "0x993403059c5620e6c91110514f9f4a2f2331c55dab587699c67c19edddab92ad"
+        "0xf8331668c19c4399a7caf054895f9dd43a0593e13f4fdb6b7ac6cc2b130da357"
      sourceHashes.0:
-        "0xdbd7245a43b9bfda69e999525405cc2d3a44e2a5d60c8fcbc75bb2d4987837be"
+        "0x993403059c5620e6c91110514f9f4a2f2331c55dab587699c67c19edddab92ad"
      values.$implementation:
-        "0x43190DfD1F572Cb56B1942B44482d1774151D77A"
+        "0x9C79e8F5d0fE910d84a6a0d4A03E8136d036eBec"
      values.$pastUpgrades.5:
+        ["2025-01-13T07:31:59.000Z","0x809b1d9bba9fd8f61c038603ddf7a6f0a079db83a4a6d341cf23d2af5764a9be",["0x43190DfD1F572Cb56B1942B44482d1774151D77A"]]
      values.$pastUpgrades.4.2:
-        ["0x43190DfD1F572Cb56B1942B44482d1774151D77A"]
+        "2024-10-19T09:51:35.000Z"
      values.$pastUpgrades.4.1:
-        "2025-01-13T07:31:59.000Z"
+        ["0xcffdDbcb5B9EA2ee45ABA121e0849ADc87c38326"]
      values.$pastUpgrades.4.0:
-        "0x809b1d9bba9fd8f61c038603ddf7a6f0a079db83a4a6d341cf23d2af5764a9be"
+        "0xeb4cc4248a0b3f459f4d7ab5877114fd4f55fd073c78347df548a9f03013068e"
      values.$pastUpgrades.3.2:
-        "2024-10-19T09:51:35.000Z"
+        "2024-10-19T03:11:47.000Z"
      values.$pastUpgrades.3.1.0:
-        "0xcffdDbcb5B9EA2ee45ABA121e0849ADc87c38326"
+        "0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"
      values.$pastUpgrades.3.0:
-        "0xeb4cc4248a0b3f459f4d7ab5877114fd4f55fd073c78347df548a9f03013068e"
+        "0xfb3bc602abb088d5d94e6869d56417de3c16a3966e5c6abfa4d157dfbcc36cba"
      values.$pastUpgrades.2.2:
-        "2024-10-19T03:11:47.000Z"
+        ["0xaD900dB30Bcdf84c38Df0067eA327bbEccCF071A"]
      values.$pastUpgrades.2.1:
-        ["0x98dF320641C2E65ab4BbeF1e6f6C66D9B50EdE5F"]
+        "2024-11-28T03:51:59.000Z"
      values.$pastUpgrades.2.0:
-        "0xfb3bc602abb088d5d94e6869d56417de3c16a3966e5c6abfa4d157dfbcc36cba"
+        "0xa452e20183f6860f105cb398bccc9d75dd3758444b956061b3031d1f0a33c424"
      values.$pastUpgrades.1.2:
-        ["0xaD900dB30Bcdf84c38Df0067eA327bbEccCF071A"]
+        "2025-05-12T07:11:23.000Z"
      values.$pastUpgrades.1.1:
-        "2024-11-28T03:51:59.000Z"
+        "0x1cd98e49b0d0c30a39c97683c374f5d3541d1ed02b14272a7113709fe01700d7"
      values.$pastUpgrades.1.0:
-        "0xa452e20183f6860f105cb398bccc9d75dd3758444b956061b3031d1f0a33c424"
+        ["0x9C79e8F5d0fE910d84a6a0d4A03E8136d036eBec"]
      values.$upgradeCount:
-        5
+        6
      values.LAYER_2_CHAIN_ID:
-        2818
+        1
      implementationNames.0x43190DfD1F572Cb56B1942B44482d1774151D77A:
-        "Rollup"
      implementationNames.0x9C79e8F5d0fE910d84a6a0d4A03E8136d036eBec:
+        "Rollup"
    }
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (0x4006FDA79493FEE14dA42BfA34575aAA79bcf953)
    +++ description: Current SP1 verifier using Blobs for DA.
```

## Source code changes

```diff
.../MorphRollup/Rollup.sol                         |  230 ++--
 ...0x4006FDA79493FEE14dA42BfA34575aAA79bcf953.sol} |    0
 ...-0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154.sol | 1409 ++++++++++++++++++++
 3 files changed, 1485 insertions(+), 154 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21716626 (main branch discovery), not current.

```diff
    contract ZkEvmVerifierV1 (0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154) {
    +++ description: SP1 verifier using Blobs for DA (being deprecated).
      description:
-        "Current SP1 verifier using Blobs for DA, used to prepare data for the PlonkVerifierV0."
+        "SP1 verifier using Blobs for DA (being deprecated)."
    }
```

Generated with discovered.json: 0xd0349a38ec68c6ca38ae57dd697707463d641e6e

# Diff at Tue, 29 Apr 2025 08:19:07 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21716626
- current block number: 21716626

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21716626 (main branch discovery), not current.

```diff
    contract L1Staking (0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      issuedPermissions:
-        [{"permission":"sequence","to":"0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796","description":"Actors allowed to commit transaction batches and propose state roots","via":[]},{"permission":"sequence","to":"0x61F2945d4bc9E40B66a6376d1094a50438f613e2","description":"Actors allowed to commit transaction batches and propose state roots","via":[]},{"permission":"sequence","to":"0x6aB0E960911b50f6d14f249782ac12EC3E7584A0","description":"Actors allowed to commit transaction batches and propose state roots","via":[]},{"permission":"sequence","to":"0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65","description":"Actors allowed to commit transaction batches and propose state roots","via":[]},{"permission":"sequence","to":"0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7","description":"Actors allowed to commit transaction batches and propose state roots","via":[]},{"permission":"sequence","to":"0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80","description":"Actors allowed to commit transaction batches and propose state roots","via":[]},{"permission":"sequence","to":"0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23","description":"Actors allowed to commit transaction batches and propose state roots","via":[]},{"permission":"upgrade","to":"0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}]
    }
```

```diff
    contract L1ETHGateway (0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) {
    +++ description: Contract used to bridge ETH from L1 to L2.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}]
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}]
    }
```

```diff
    contract L1StandardERC20Gateway (0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}]
    }
```

```diff
    contract L1GatewayRouter (0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) {
    +++ description: Main entry point for depositing ETH and ERC20 tokens, which are then forwarded to the correct gateway.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}]
    }
```

```diff
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x0092bC49078f130D27e70dBeee441E227280B97D","via":[]},{"permission":"challenge","to":"0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA","via":[]},{"permission":"challenge","to":"0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6","via":[]},{"permission":"challenge","to":"0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0","via":[]},{"permission":"challenge","to":"0x323a78C1c910b282dE98a557d735628A02E00983","via":[]},{"permission":"challenge","to":"0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C","via":[]},{"permission":"challenge","to":"0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e","via":[]},{"permission":"challenge","to":"0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db","via":[]},{"permission":"challenge","to":"0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854","via":[]},{"permission":"challenge","to":"0x71C10870dC38E54d987C22e96aB32b46cc08564F","via":[]},{"permission":"challenge","to":"0x74204e3801E9394848AbDBAd6f378d0b11e9a091","via":[]},{"permission":"challenge","to":"0x77B29534738E3F0F297d36635d7884965C7c8cE1","via":[]},{"permission":"challenge","to":"0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd","via":[]},{"permission":"challenge","to":"0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb","via":[]},{"permission":"challenge","to":"0x95417708f67f4a5dF1A447efe40c6C74e38Ab832","via":[]},{"permission":"challenge","to":"0x95C373754C66feF1Eb2dbb6934aF821C551D9738","via":[]},{"permission":"challenge","to":"0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b","via":[]},{"permission":"challenge","to":"0xb4A20D473e8C378aE742a8017DD67756a358eAB6","via":[]},{"permission":"challenge","to":"0xB822319ab7848b7cC4537c8409e50f85BFb04377","via":[]},{"permission":"challenge","to":"0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab","via":[]},{"permission":"challenge","to":"0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C","via":[]},{"permission":"challenge","to":"0xC412B4e6399F694CfF21D038d225373Fd6596811","via":[]},{"permission":"challenge","to":"0xC4db900F76293042349448D1Ba30F71518325Bb3","via":[]},{"permission":"challenge","to":"0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8","via":[]},{"permission":"challenge","to":"0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0","via":[]},{"permission":"challenge","to":"0xd11f9c4F5d9b1feC2d14581d3674066442B68772","via":[]},{"permission":"challenge","to":"0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272","via":[]},{"permission":"challenge","to":"0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe","via":[]},{"permission":"challenge","to":"0xF2FF0509520fAf35B511074466A509e00d73C307","via":[]},{"permission":"challenge","to":"0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9","via":[]},{"permission":"challenge","to":"0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd","via":[]},{"permission":"interact","to":"0xB822319ab7848b7cC4537c8409e50f85BFb04377","description":"can pause and unpause, override any batch, revert batch, update proof window, update challengers, modify verifiers","via":[]},{"permission":"upgrade","to":"0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}]
    }
```

```diff
    contract EnforcedTxGateway (0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) {
    +++ description: Contracts to force L1 -> L2 messages with the proper sender. Currently paused: true.
      issuedPermissions:
-        [{"permission":"interact","to":"0xB822319ab7848b7cC4537c8409e50f85BFb04377","description":"can pause and unpause","via":[]},{"permission":"upgrade","to":"0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}]
    }
```

```diff
    contract L1CrossDomainMessenger (0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}]
    }
```

Generated with discovered.json: 0x7e6bb9aa37be53467f4995afc7b331e8bc063eed

# Diff at Tue, 18 Mar 2025 08:13:16 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 21716626
- current block number: 21716626

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21716626 (main branch discovery), not current.

```diff
    contract Morph Multisig 2 (0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      name:
-        "MorphOpsMultisig"
+        "Morph Multisig 2"
    }
```

```diff
    contract Morph Multisig 1 (0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
      name:
-        "MorphUpgradeMultisig"
+        "Morph Multisig 1"
    }
```

Generated with discovered.json: 0xee4fe0398b7223b4347af94b4b267fcac13515f0

# Diff at Tue, 04 Mar 2025 10:39:27 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21716626
- current block number: 21716626

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21716626 (main branch discovery), not current.

```diff
    contract L1Staking (0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      sinceBlock:
+        20996843
    }
```

```diff
    contract L1ETHGateway (0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) {
    +++ description: Contract used to bridge ETH from L1 to L2.
      sinceBlock:
+        20996854
    }
```

```diff
    contract ProxyAdmin (0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) {
    +++ description: None
      sinceBlock:
+        20996776
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      sinceBlock:
+        20996821
    }
```

```diff
    contract L1StandardERC20Gateway (0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      sinceBlock:
+        20996858
    }
```

```diff
    contract MultipleVersionRollupVerifier (0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1) {
    +++ description: Used to update the verifier and keep track of current and old versions.
      sinceBlock:
+        21664323
    }
```

```diff
    contract L1GatewayRouter (0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) {
    +++ description: Main entry point for depositing ETH and ERC20 tokens, which are then forwarded to the correct gateway.
      sinceBlock:
+        20996850
    }
```

```diff
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      sinceBlock:
+        20996846
    }
```

```diff
    contract MorphOpsMultisig (0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      sinceBlock:
+        21020988
    }
```

```diff
    contract EnforcedTxGateway (0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) {
    +++ description: Contracts to force L1 -> L2 messages with the proper sender. Currently paused: true.
      sinceBlock:
+        20996899
    }
```

```diff
    contract L1CrossDomainMessenger (0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      sinceBlock:
+        20996813
    }
```

```diff
    contract ZkEvmVerifierV1 (0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154) {
    +++ description: Current SP1 verifier using Blobs for DA, used to prepare data for the PlonkVerifierV0.
      sinceBlock:
+        21614228
    }
```

```diff
    contract MorphUpgradeMultisig (0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887) {
    +++ description: None
      sinceBlock:
+        21135313
    }
```

```diff
    contract Whitelist (0xFFafDd9167777C0e5421e0B6789D6d7A5E386984) {
    +++ description: Contract implementing a generic whitelist. Currently used to define the actor that can relay the L2 basefee on L1.
      sinceBlock:
+        20998580
    }
```

Generated with discovered.json: 0x003aaa7a46d1f310931c353ed8f8597f22930574

# Diff at Tue, 04 Feb 2025 12:31:43 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21716626
- current block number: 21716626

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21716626 (main branch discovery), not current.

```diff
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      issuedPermissions.31.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract MorphOpsMultisig (0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      receivedPermissions.2.permission:
-        "configure"
+        "interact"
      receivedPermissions.1.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract EnforcedTxGateway (0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) {
    +++ description: Contracts to force L1 -> L2 messages with the proper sender. Currently paused: true.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x14f7cc719378d2cf73df1be47f04f33e7e46a592

# Diff at Mon, 27 Jan 2025 15:02:32 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3683d6e8b703ed59c2657f83d1b54955644c5977 block: 21678881
- current block number: 21716626

## Description

new templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21678881 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) {
    +++ description: None
      template:
+        "global/ProxyAdmin"
    }
```

Generated with discovered.json: 0x7479eba0469174faed82a2293c6ad1775a6ad1ef

# Diff at Wed, 22 Jan 2025 10:04:06 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae0363af45e5c1f3ac9d68ef4ce62fdaada6de1c block: 21667783
- current block number: 21678881

## Description

New verifier, new Proxyadmin owner MS.

MultipleVersionRollupVerifier (verifier router) has minimal changes.

ZkEvmVerifierV1 (the actual verifier) is code-identical with the previous one.

## Watched changes

```diff
    contract L1Staking (0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      issuedPermissions.7.to:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

```diff
    contract L1ETHGateway (0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) {
    +++ description: Contract used to bridge ETH from L1 to L2.
      issuedPermissions.0.to:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

```diff
    contract ProxyAdmin (0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) {
    +++ description: None
      values.owner:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      issuedPermissions.0.to:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

```diff
    contract L1StandardERC20Gateway (0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      issuedPermissions.0.to:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

```diff
-   Status: DELETED
    contract ZkEvmVerifierV1 (0x6dAece7dFaE212b6A9F55c56FD3cf1462F44069e)
    +++ description: None
```

```diff
    contract L1GatewayRouter (0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) {
    +++ description: Main entry point for depositing ETH and ERC20 tokens, which are then forwarded to the correct gateway.
      issuedPermissions.0.to:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

```diff
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      issuedPermissions.32.to:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
      values.verifier:
-        "0x87C1D0dAb8d96b69CB91f97F4135E3ed5A49DCF6"
+        "0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1"
    }
```

```diff
-   Status: DELETED
    contract MultipleVersionRollupVerifier (0x87C1D0dAb8d96b69CB91f97F4135E3ed5A49DCF6)
    +++ description: None
```

```diff
    contract MorphOpsMultisig (0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      receivedPermissions.10:
-        {"permission":"upgrade","from":"0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}
      receivedPermissions.9:
-        {"permission":"upgrade","from":"0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}
      receivedPermissions.8:
-        {"permission":"upgrade","from":"0x759894Ced0e6af42c26668076Ffa84d02E3CeF60","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}
      receivedPermissions.7:
-        {"permission":"upgrade","from":"0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}
      receivedPermissions.6:
-        {"permission":"upgrade","from":"0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}
      receivedPermissions.5:
-        {"permission":"upgrade","from":"0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}
      receivedPermissions.4:
-        {"permission":"upgrade","from":"0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}
      receivedPermissions.3:
-        {"permission":"upgrade","from":"0x0Dc417F8AF88388737c5053FF73f345f080543F7","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}
      directlyReceivedPermissions:
-        [{"permission":"act","from":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]
    }
```

```diff
    contract EnforcedTxGateway (0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) {
    +++ description: Contracts to force L1 -> L2 messages with the proper sender. Currently paused: true.
      issuedPermissions.1.to:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

```diff
    contract L1CrossDomainMessenger (0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      issuedPermissions.0.to:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887"
    }
```

```diff
+   Status: CREATED
    contract MultipleVersionRollupVerifier (0x5d1584c27b4aD233283c6da1ca1B825d6f220EC1)
    +++ description: Used to update the verifier and keep track of current and old versions.
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (0xeF88951806f69974bD703Cb9E9eFE362EA0Eb154)
    +++ description: Current SP1 verifier using Blobs for DA, used to prepare data for the PlonkVerifierV0.
```

```diff
+   Status: CREATED
    contract MorphUpgradeMultisig (0xF101f7f59A348c1F971A2BC64fdBdA58c7bBD887)
    +++ description: None
```

## Source code changes

```diff
.../ethereum/.flat/MorphUpgradeMultisig/Safe.sol   | 1088 ++++++++++++++++++++
 .../.flat/MorphUpgradeMultisig/SafeProxy.p.sol     |   37 +
 .../MultipleVersionRollupVerifier.sol              |   13 +-
 3 files changed, 1137 insertions(+), 1 deletion(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21667783 (main branch discovery), not current.

```diff
    contract ZkEvmVerifierV1 (0x6dAece7dFaE212b6A9F55c56FD3cf1462F44069e) {
    +++ description: None
      description:
-        "Current SP1 verifier using Blobs for DA, used to prepare data for the PlonkVerifierV0."
    }
```

```diff
    contract MultipleVersionRollupVerifier (0x87C1D0dAb8d96b69CB91f97F4135E3ed5A49DCF6) {
    +++ description: None
      description:
-        "Used to update the verifier and keep track of current and old versions."
      values.latestVerifier.4:
+        [0,"0x0000000000000000000000000000000000000000"]
      values.latestVerifier.3:
+        [0,"0x0000000000000000000000000000000000000000"]
      values.latestVerifier.2:
+        [0,"0x0000000000000000000000000000000000000000"]
      values.latestVerifier.1:
+        [0,"0x0000000000000000000000000000000000000000"]
      values.latestVerifier.0:
-        {"startBatchIndex":0,"verifier":"0x6dAece7dFaE212b6A9F55c56FD3cf1462F44069e"}
+        [0,"0x6dAece7dFaE212b6A9F55c56FD3cf1462F44069e"]
      values.legacyVerifiersLength.4:
+        0
      values.legacyVerifiersLength.3:
+        0
      values.legacyVerifiersLength.2:
+        0
      values.legacyVerifiersLength.1:
+        0
      values.verifierVersions:
-        [0]
      errors:
+        {"latestVerifier":"Processing error occurred.","legacyVerifiersLength":"Processing error occurred."}
    }
```

```diff
    contract MorphOpsMultisig (0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      name:
-        "MorphAdminMSig"
+        "MorphOpsMultisig"
    }
```

Generated with discovered.json: 0x72f1722fef77263dbdc89f0ae4a67e13359d4916

# Diff at Mon, 20 Jan 2025 19:26:41 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3a16743af72fb4c941689b26d336a59661143f06 block: 21465401
- current block number: 21667783

## Description

Upgrades to MorphRollup, L1MessageQueueWithGasPriceOracle, L1CrossDomainMessenger to **deprecate skipping / dropping messages from the queue**.

There is no enforcement of the processing of the queue. 

The EnforcedTxGateway is still paused (It is, apart from the L1CrossDomainMessenger, the only address that can append messages to the L1MessageQueue) and thus queuing transactions is currently not possible.

Some Challengers are apparently run by bitget / bitget wallet.

## Watched changes

```diff
    contract L1MessageQueueWithGasPriceOracle (0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      sourceHashes.1:
-        "0xe43c8aca9b520edaff0a7339959cee77a47b241a07c6d0dd9836e466caf35e72"
+        "0x1719cdcf5cd2921747ddc6f0dea1d383d56e48c613a99782597914a32d40e4cd"
      values.$implementation:
-        "0x828F68e2E05a34fA836416F124350E25021876ac"
+        "0xa3b5bFB885FF92EB8445f262c289548e77c3c0aA"
      values.$pastUpgrades.2:
+        ["2025-01-13T08:11:59.000Z","0x60cc38cb058516da361ecd5f548fc9216fbcda9eb08255b529ebbf78dac44f7b",["0xa3b5bFB885FF92EB8445f262c289548e77c3c0aA"]]
      values.$upgradeCount:
-        2
+        3
    }
```

```diff
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      sourceHashes.1:
-        "0x2b50f40d48451dfa5ae761371d1c0b18c8c827b34d17c401f629bc743888721e"
+        "0xdbd7245a43b9bfda69e999525405cc2d3a44e2a5d60c8fcbc75bb2d4987837be"
      values.$implementation:
-        "0xaD900dB30Bcdf84c38Df0067eA327bbEccCF071A"
+        "0x43190DfD1F572Cb56B1942B44482d1774151D77A"
      values.$pastUpgrades.4:
+        ["2025-01-13T07:31:59.000Z","0x809b1d9bba9fd8f61c038603ddf7a6f0a079db83a4a6d341cf23d2af5764a9be",["0x43190DfD1F572Cb56B1942B44482d1774151D77A"]]
      values.$upgradeCount:
-        4
+        5
    }
```

```diff
    contract L1CrossDomainMessenger (0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      sourceHashes.1:
-        "0x1a0a7d2a0ed1f83c7043abd7a9f1f24c979e7e86e258c7968ed007894fbf2a4a"
+        "0xdddbb6a01d10a0241f53955182f6b04e5ee4ec2561e412672adae6aa9177fd49"
      values.$implementation:
-        "0xB8F0871bc0832cb756f07fFC4bDdC8b6bf8577b5"
+        "0x0cC37d5239F9027A1269f53D83c73084D538f3a9"
      values.$pastUpgrades.2:
+        ["2025-01-13T08:10:23.000Z","0x908d9fce8cd9a787900543daabf45936a8873b543f593030f3edceeca35543f8",["0x0cC37d5239F9027A1269f53D83c73084D538f3a9"]]
      values.$upgradeCount:
-        2
+        3
    }
```

## Source code changes

```diff
.../L1CrossDomainMessenger.sol                     |  71 +-------------
 .../L1MessageQueueWithGasPriceOracle.sol           |  75 ++------------
 .../MorphRollup/Rollup.sol                         | 108 +++------------------
 3 files changed, 23 insertions(+), 231 deletions(-)
```

Generated with discovered.json: 0x4b1155ee8d29fc6ba304940cc3148b73d7aa5d5e

# Diff at Mon, 20 Jan 2025 11:09:46 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21465401
- current block number: 21465401

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465401 (main branch discovery), not current.

```diff
    contract L1Staking (0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      issuedPermissions.7.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.7.via.0.delay:
-        0
      issuedPermissions.7.to:
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.6.target:
-        "0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23"
      issuedPermissions.6.to:
+        "0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23"
      issuedPermissions.6.description:
+        "Actors allowed to commit transaction batches and propose state roots"
      issuedPermissions.5.target:
-        "0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80"
      issuedPermissions.5.to:
+        "0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80"
      issuedPermissions.5.description:
+        "Actors allowed to commit transaction batches and propose state roots"
      issuedPermissions.4.target:
-        "0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7"
      issuedPermissions.4.to:
+        "0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7"
      issuedPermissions.4.description:
+        "Actors allowed to commit transaction batches and propose state roots"
      issuedPermissions.3.target:
-        "0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65"
      issuedPermissions.3.to:
+        "0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65"
      issuedPermissions.3.description:
+        "Actors allowed to commit transaction batches and propose state roots"
      issuedPermissions.2.target:
-        "0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
      issuedPermissions.2.to:
+        "0x6aB0E960911b50f6d14f249782ac12EC3E7584A0"
      issuedPermissions.2.description:
+        "Actors allowed to commit transaction batches and propose state roots"
      issuedPermissions.1.target:
-        "0x61F2945d4bc9E40B66a6376d1094a50438f613e2"
      issuedPermissions.1.to:
+        "0x61F2945d4bc9E40B66a6376d1094a50438f613e2"
      issuedPermissions.1.description:
+        "Actors allowed to commit transaction batches and propose state roots"
      issuedPermissions.0.target:
-        "0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796"
      issuedPermissions.0.to:
+        "0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796"
      issuedPermissions.0.description:
+        "Actors allowed to commit transaction batches and propose state roots"
    }
```

```diff
    contract L1ETHGateway (0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) {
    +++ description: Contract used to bridge ETH from L1 to L2.
      issuedPermissions.0.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
    }
```

```diff
    contract ProxyAdmin (0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) {
    +++ description: None
      directlyReceivedPermissions.7.target:
-        "0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
      directlyReceivedPermissions.7.from:
+        "0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
      directlyReceivedPermissions.6.target:
-        "0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      directlyReceivedPermissions.6.from:
+        "0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      directlyReceivedPermissions.5.target:
-        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      directlyReceivedPermissions.5.from:
+        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      directlyReceivedPermissions.4.target:
-        "0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
      directlyReceivedPermissions.4.from:
+        "0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
      directlyReceivedPermissions.3.target:
-        "0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
      directlyReceivedPermissions.3.from:
+        "0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
      directlyReceivedPermissions.2.target:
-        "0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
      directlyReceivedPermissions.2.from:
+        "0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
      directlyReceivedPermissions.1.target:
-        "0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
      directlyReceivedPermissions.1.from:
+        "0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
      directlyReceivedPermissions.0.target:
-        "0x0Dc417F8AF88388737c5053FF73f345f080543F7"
      directlyReceivedPermissions.0.from:
+        "0x0Dc417F8AF88388737c5053FF73f345f080543F7"
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      issuedPermissions.0.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
    }
```

```diff
    contract L1StandardERC20Gateway (0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      issuedPermissions.0.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
    }
```

```diff
    contract L1GatewayRouter (0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) {
    +++ description: Main entry point for depositing ETH and ERC20 tokens, which are then forwarded to the correct gateway.
      issuedPermissions.0.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
    }
```

```diff
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      issuedPermissions.32.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.32.via.0.delay:
-        0
      issuedPermissions.32.to:
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.31.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.31.to:
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.31.description:
+        "can pause and unpause, override any batch, revert batch, update proof window, update challengers, modify verifiers"
      issuedPermissions.30.target:
-        "0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd"
      issuedPermissions.30.to:
+        "0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd"
      issuedPermissions.29.target:
-        "0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9"
      issuedPermissions.29.to:
+        "0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9"
      issuedPermissions.28.target:
-        "0xF2FF0509520fAf35B511074466A509e00d73C307"
      issuedPermissions.28.to:
+        "0xF2FF0509520fAf35B511074466A509e00d73C307"
      issuedPermissions.27.target:
-        "0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe"
      issuedPermissions.27.to:
+        "0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe"
      issuedPermissions.26.target:
-        "0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272"
      issuedPermissions.26.to:
+        "0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272"
      issuedPermissions.25.target:
-        "0xd11f9c4F5d9b1feC2d14581d3674066442B68772"
      issuedPermissions.25.to:
+        "0xd11f9c4F5d9b1feC2d14581d3674066442B68772"
      issuedPermissions.24.target:
-        "0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0"
      issuedPermissions.24.to:
+        "0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0"
      issuedPermissions.23.target:
-        "0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8"
      issuedPermissions.23.to:
+        "0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8"
      issuedPermissions.22.target:
-        "0xC4db900F76293042349448D1Ba30F71518325Bb3"
      issuedPermissions.22.to:
+        "0xC4db900F76293042349448D1Ba30F71518325Bb3"
      issuedPermissions.21.target:
-        "0xC412B4e6399F694CfF21D038d225373Fd6596811"
      issuedPermissions.21.to:
+        "0xC412B4e6399F694CfF21D038d225373Fd6596811"
      issuedPermissions.20.target:
-        "0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C"
      issuedPermissions.20.to:
+        "0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C"
      issuedPermissions.19.target:
-        "0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab"
      issuedPermissions.19.to:
+        "0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab"
      issuedPermissions.18.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.18.to:
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.17.target:
-        "0xb4A20D473e8C378aE742a8017DD67756a358eAB6"
      issuedPermissions.17.to:
+        "0xb4A20D473e8C378aE742a8017DD67756a358eAB6"
      issuedPermissions.16.target:
-        "0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b"
      issuedPermissions.16.to:
+        "0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b"
      issuedPermissions.15.target:
-        "0x95C373754C66feF1Eb2dbb6934aF821C551D9738"
      issuedPermissions.15.to:
+        "0x95C373754C66feF1Eb2dbb6934aF821C551D9738"
      issuedPermissions.14.target:
-        "0x95417708f67f4a5dF1A447efe40c6C74e38Ab832"
      issuedPermissions.14.to:
+        "0x95417708f67f4a5dF1A447efe40c6C74e38Ab832"
      issuedPermissions.13.target:
-        "0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb"
      issuedPermissions.13.to:
+        "0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb"
      issuedPermissions.12.target:
-        "0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd"
      issuedPermissions.12.to:
+        "0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd"
      issuedPermissions.11.target:
-        "0x77B29534738E3F0F297d36635d7884965C7c8cE1"
      issuedPermissions.11.to:
+        "0x77B29534738E3F0F297d36635d7884965C7c8cE1"
      issuedPermissions.10.target:
-        "0x74204e3801E9394848AbDBAd6f378d0b11e9a091"
      issuedPermissions.10.to:
+        "0x74204e3801E9394848AbDBAd6f378d0b11e9a091"
      issuedPermissions.9.target:
-        "0x71C10870dC38E54d987C22e96aB32b46cc08564F"
      issuedPermissions.9.to:
+        "0x71C10870dC38E54d987C22e96aB32b46cc08564F"
      issuedPermissions.8.target:
-        "0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854"
      issuedPermissions.8.to:
+        "0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854"
      issuedPermissions.7.target:
-        "0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db"
      issuedPermissions.7.to:
+        "0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db"
      issuedPermissions.6.target:
-        "0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e"
      issuedPermissions.6.to:
+        "0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e"
      issuedPermissions.5.target:
-        "0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C"
      issuedPermissions.5.to:
+        "0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C"
      issuedPermissions.4.target:
-        "0x323a78C1c910b282dE98a557d735628A02E00983"
      issuedPermissions.4.to:
+        "0x323a78C1c910b282dE98a557d735628A02E00983"
      issuedPermissions.3.target:
-        "0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0"
      issuedPermissions.3.to:
+        "0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0"
      issuedPermissions.2.target:
-        "0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6"
      issuedPermissions.2.to:
+        "0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6"
      issuedPermissions.1.target:
-        "0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA"
      issuedPermissions.1.to:
+        "0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA"
      issuedPermissions.0.target:
-        "0x0092bC49078f130D27e70dBeee441E227280B97D"
      issuedPermissions.0.to:
+        "0x0092bC49078f130D27e70dBeee441E227280B97D"
    }
```

```diff
    contract MorphAdminMSig (0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      receivedPermissions.10.target:
-        "0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
      receivedPermissions.10.from:
+        "0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"
      receivedPermissions.9.target:
-        "0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      receivedPermissions.9.from:
+        "0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      receivedPermissions.8.target:
-        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      receivedPermissions.8.from:
+        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      receivedPermissions.7.target:
-        "0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
      receivedPermissions.7.from:
+        "0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"
      receivedPermissions.6.target:
-        "0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
      receivedPermissions.6.from:
+        "0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"
      receivedPermissions.5.target:
-        "0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
      receivedPermissions.5.from:
+        "0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"
      receivedPermissions.4.target:
-        "0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
      receivedPermissions.4.from:
+        "0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"
      receivedPermissions.3.target:
-        "0x0Dc417F8AF88388737c5053FF73f345f080543F7"
      receivedPermissions.3.from:
+        "0x0Dc417F8AF88388737c5053FF73f345f080543F7"
      receivedPermissions.2.target:
-        "0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      receivedPermissions.2.from:
+        "0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"
      receivedPermissions.1.target:
-        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      receivedPermissions.1.from:
+        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      receivedPermissions.0.target:
-        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      receivedPermissions.0.from:
+        "0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"
      directlyReceivedPermissions.0.target:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
      directlyReceivedPermissions.0.from:
+        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
    }
```

```diff
    contract EnforcedTxGateway (0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) {
    +++ description: Contracts to force L1 -> L2 messages with the proper sender. Currently paused: true.
      issuedPermissions.1.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.to:
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.description:
+        "can pause and unpause"
    }
```

```diff
    contract L1CrossDomainMessenger (0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      issuedPermissions.0.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
    }
```

Generated with discovered.json: 0x872bba178066c728ee915ae4b9a306c43c356364

# Diff at Mon, 23 Dec 2024 13:12:40 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18325a975c44684702f30ee366361589e4c2ed8c block: 21285500
- current block number: 21465401

## Description

~30 Challengers added.

## Watched changes

```diff
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      issuedPermissions.32:
+        {"permission":"upgrade","target":"0xB822319ab7848b7cC4537c8409e50f85BFb04377","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0","delay":0}]}
      issuedPermissions.31:
+        {"permission":"configure","target":"0xB822319ab7848b7cC4537c8409e50f85BFb04377","via":[]}
      issuedPermissions.30:
+        {"permission":"challenge","target":"0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd","via":[]}
      issuedPermissions.29:
+        {"permission":"challenge","target":"0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9","via":[]}
      issuedPermissions.28:
+        {"permission":"challenge","target":"0xF2FF0509520fAf35B511074466A509e00d73C307","via":[]}
      issuedPermissions.27:
+        {"permission":"challenge","target":"0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe","via":[]}
      issuedPermissions.26:
+        {"permission":"challenge","target":"0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272","via":[]}
      issuedPermissions.25:
+        {"permission":"challenge","target":"0xd11f9c4F5d9b1feC2d14581d3674066442B68772","via":[]}
      issuedPermissions.24:
+        {"permission":"challenge","target":"0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0","via":[]}
      issuedPermissions.23:
+        {"permission":"challenge","target":"0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8","via":[]}
      issuedPermissions.22:
+        {"permission":"challenge","target":"0xC4db900F76293042349448D1Ba30F71518325Bb3","via":[]}
      issuedPermissions.21:
+        {"permission":"challenge","target":"0xC412B4e6399F694CfF21D038d225373Fd6596811","via":[]}
      issuedPermissions.20:
+        {"permission":"challenge","target":"0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C","via":[]}
      issuedPermissions.19:
+        {"permission":"challenge","target":"0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab","via":[]}
      issuedPermissions.18:
+        {"permission":"challenge","target":"0xB822319ab7848b7cC4537c8409e50f85BFb04377","via":[]}
      issuedPermissions.17:
+        {"permission":"challenge","target":"0xb4A20D473e8C378aE742a8017DD67756a358eAB6","via":[]}
      issuedPermissions.16:
+        {"permission":"challenge","target":"0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b","via":[]}
      issuedPermissions.15:
+        {"permission":"challenge","target":"0x95C373754C66feF1Eb2dbb6934aF821C551D9738","via":[]}
      issuedPermissions.14:
+        {"permission":"challenge","target":"0x95417708f67f4a5dF1A447efe40c6C74e38Ab832","via":[]}
      issuedPermissions.13:
+        {"permission":"challenge","target":"0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb","via":[]}
      issuedPermissions.12:
+        {"permission":"challenge","target":"0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd","via":[]}
      issuedPermissions.11:
+        {"permission":"challenge","target":"0x77B29534738E3F0F297d36635d7884965C7c8cE1","via":[]}
      issuedPermissions.10:
+        {"permission":"challenge","target":"0x74204e3801E9394848AbDBAd6f378d0b11e9a091","via":[]}
      issuedPermissions.9:
+        {"permission":"challenge","target":"0x71C10870dC38E54d987C22e96aB32b46cc08564F","via":[]}
      issuedPermissions.8:
+        {"permission":"challenge","target":"0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854","via":[]}
      issuedPermissions.7:
+        {"permission":"challenge","target":"0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db","via":[]}
      issuedPermissions.6:
+        {"permission":"challenge","target":"0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e","via":[]}
      issuedPermissions.5:
+        {"permission":"challenge","target":"0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C","via":[]}
      issuedPermissions.4:
+        {"permission":"challenge","target":"0x323a78C1c910b282dE98a557d735628A02E00983","via":[]}
      issuedPermissions.3:
+        {"permission":"challenge","target":"0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0","via":[]}
      issuedPermissions.2.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.2.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6"
      issuedPermissions.2.via.0:
-        {"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0","delay":0}
      issuedPermissions.1.permission:
-        "configure"
+        "challenge"
      issuedPermissions.1.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA"
      issuedPermissions.0.target:
-        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
+        "0x0092bC49078f130D27e70dBeee441E227280B97D"
      values.challengers.30:
+        "0x95C373754C66feF1Eb2dbb6934aF821C551D9738"
      values.challengers.29:
+        "0x5c6E1011cd3b5d7D2937c098b8F61d6B3d1aee7e"
      values.challengers.28:
+        "0x234aCb24b1DeeA7f6c7530b8c29a6378bA21e1D0"
      values.challengers.27:
+        "0x92C4d5d9CaDD1aF74080DE7aa078434007F710Bb"
      values.challengers.26:
+        "0x611e4B24e89bC524Fc06f73b6FD02bE3Ec73d6Db"
      values.challengers.25:
+        "0xDF063FAEb46de1b4336bC70Da7175f16aB4A7272"
      values.challengers.24:
+        "0x1721D3Ae2d68E3Dd32525400Ed2a29060F1300c6"
      values.challengers.23:
+        "0xC412B4e6399F694CfF21D038d225373Fd6596811"
      values.challengers.22:
+        "0x0092bC49078f130D27e70dBeee441E227280B97D"
      values.challengers.21:
+        "0xc8F7DaeF4b49c1593cC3996aB2afa8B56e00fcF8"
      values.challengers.20:
+        "0x4Ee3690901157bE86A33371bEc1e5021A10Ba47C"
      values.challengers.19:
+        "0x03FD36AEd3b2597aA79bb5f543f3a0eAf9DEB0FA"
      values.challengers.18:
+        "0xE48eA86dCdE15E28624E5De9d6D3738fc52B6bFe"
      values.challengers.17:
+        "0xb4A20D473e8C378aE742a8017DD67756a358eAB6"
      values.challengers.16:
+        "0x71C10870dC38E54d987C22e96aB32b46cc08564F"
      values.challengers.15:
+        "0xf50A81C771AD3237aeA2FD18E4ee8055CC4Cd2B9"
      values.challengers.14:
+        "0xF6Ee30269dB1854987cA6812E1ff66c3A5F660Fd"
      values.challengers.13:
+        "0xF2FF0509520fAf35B511074466A509e00d73C307"
      values.challengers.12:
+        "0xC4db900F76293042349448D1Ba30F71518325Bb3"
      values.challengers.11:
+        "0x8C0cFFcBAb44c7aB6e96EB607c49188dE99a17Cd"
      values.challengers.10:
+        "0x6D7cC6C62CD6CcdaC482E82aA7A3763926e93854"
      values.challengers.9:
+        "0xcA00091a35d0b546A15d000F8bCeDA56255EE4D0"
      values.challengers.8:
+        "0xbfd62b7915da8c19C701FD13237b555Ad38C4b4C"
      values.challengers.7:
+        "0x9Ac29D4f41A139D9b7be32C2906Df9f86FA51b2b"
      values.challengers.6:
+        "0xbD9f4fdC48a9A8c7eA1075CFDf4F3bd365d50Bab"
      values.challengers.5:
+        "0x74204e3801E9394848AbDBAd6f378d0b11e9a091"
      values.challengers.4:
+        "0x323a78C1c910b282dE98a557d735628A02E00983"
      values.challengers.3:
+        "0xd11f9c4F5d9b1feC2d14581d3674066442B68772"
      values.challengers.2:
+        "0x95417708f67f4a5dF1A447efe40c6C74e38Ab832"
      values.challengers.1:
+        "0x77B29534738E3F0F297d36635d7884965C7c8cE1"
    }
```

Generated with discovered.json: 0x251bd3fc5a694cc0afc4aaf27f0eec9430eefb52

# Diff at Thu, 28 Nov 2024 10:07:52 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cba708dac9336030203b425721a33c9db2b14313 block: 21272621
- current block number: 21285500

## Description

Minor upgrade of MorphRollup introducing `committedStateRoots`, a mapping that delivers what it promises. Before there was only a finalizedStateRoots mapping.

This upgrade also adds back the require in `importGenesisBatch()` which prevents calling the function in case the genesis batch is already imported.

## Watched changes

```diff
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      sourceHashes.1:
-        "0xb1afd290858bf0702793a7fd0a214fc9c1c0aa70ff5755193bdd20073e5d0ca1"
+        "0x2b50f40d48451dfa5ae761371d1c0b18c8c827b34d17c401f629bc743888721e"
      values.$implementation:
-        "0x073403E147a8e607b80985fe458c0B527287278F"
+        "0xaD900dB30Bcdf84c38Df0067eA327bbEccCF071A"
      values.$pastUpgrades.3:
+        ["2024-11-28T03:51:59.000Z","0xa452e20183f6860f105cb398bccc9d75dd3758444b956061b3031d1f0a33c424",["0xaD900dB30Bcdf84c38Df0067eA327bbEccCF071A"]]
      values.$upgradeCount:
-        3
+        4
    }
```

## Source code changes

```diff
.../MorphRollup/Rollup.sol                         | 29 +++++++++++++++++-----
 1 file changed, 23 insertions(+), 6 deletions(-)
```

Generated with discovered.json: 0x3040bc3142e7ed49d847e3c57d67f3fa373616d0

# Diff at Tue, 26 Nov 2024 14:48:58 GMT:

- chain: ethereum
- author: Bartek Kiepuszewski (<bkiepuszewski@gmail.com>)
- comparing to: main@870cd1dcc81bc3cf8bef8fe79c76929e42c7c886 block: 21264263
- current block number: 21272621

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21264263 (main branch discovery), not current.

```diff
    contract L1Staking (0x0Dc417F8AF88388737c5053FF73f345f080543F7) {
    +++ description: Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented).
      issuedPermissions.7:
+        {"permission":"upgrade","target":"0xB822319ab7848b7cC4537c8409e50f85BFb04377","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0","delay":0}]}
      issuedPermissions.6:
+        {"permission":"sequence","target":"0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23","via":[]}
      issuedPermissions.5:
+        {"permission":"sequence","target":"0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80","via":[]}
      issuedPermissions.4:
+        {"permission":"sequence","target":"0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7","via":[]}
      issuedPermissions.3:
+        {"permission":"sequence","target":"0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65","via":[]}
      issuedPermissions.2:
+        {"permission":"sequence","target":"0x6aB0E960911b50f6d14f249782ac12EC3E7584A0","via":[]}
      issuedPermissions.1:
+        {"permission":"sequence","target":"0x61F2945d4bc9E40B66a6376d1094a50438f613e2","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.0.target:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796"
      description:
+        "Contract keeping track of stakers which act as sequencers/proposes. It is responsible for stakers registering and withdrawals and for verifying BLS signatures of stakers (currently not implemented)."
    }
```

```diff
    contract L1ETHGateway (0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68) {
    +++ description: Contract used to bridge ETH from L1 to L2.
      issuedPermissions.0.target:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.via.0:
+        {"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0","delay":0}
      description:
+        "Contract used to bridge ETH from L1 to L2."
    }
```

```diff
    contract ProxyAdmin (0x31110622D6CA24c9FF307d6ae1715F16E47F16A0) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x0Dc417F8AF88388737c5053FF73f345f080543F7"},{"permission":"upgrade","target":"0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"},{"permission":"upgrade","target":"0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"},{"permission":"upgrade","target":"0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"},{"permission":"upgrade","target":"0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"},{"permission":"upgrade","target":"0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"},{"permission":"upgrade","target":"0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"},{"permission":"upgrade","target":"0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"}]
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x0Dc417F8AF88388737c5053FF73f345f080543F7"},{"permission":"upgrade","target":"0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68"},{"permission":"upgrade","target":"0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF"},{"permission":"upgrade","target":"0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8"},{"permission":"upgrade","target":"0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a"},{"permission":"upgrade","target":"0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"},{"permission":"upgrade","target":"0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7"},{"permission":"upgrade","target":"0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304"}]
    }
```

```diff
    contract L1MessageQueueWithGasPriceOracle (0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF) {
    +++ description: Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway.
      issuedPermissions.0.target:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.via.0:
+        {"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0","delay":0}
      description:
+        "Contains the array of queued L1 -> L2 messages, either appended using the L1Messenger or the EnforcedTxGateway."
    }
```

```diff
    contract L1StandardERC20Gateway (0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8) {
    +++ description: Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list.
      issuedPermissions.0.target:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.via.0:
+        {"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0","delay":0}
      description:
+        "Contract used to bridge ERC20 tokens from L1 to L2. It uses a fixed token list."
    }
```

```diff
    contract ZkEvmVerifierV1 (0x6dAece7dFaE212b6A9F55c56FD3cf1462F44069e) {
    +++ description: Current SP1 verifier using Blobs for DA, used to prepare data for the PlonkVerifierV0.
      description:
+        "Current SP1 verifier using Blobs for DA, used to prepare data for the PlonkVerifierV0."
    }
```

```diff
    contract L1GatewayRouter (0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a) {
    +++ description: Main entry point for depositing ETH and ERC20 tokens, which are then forwarded to the correct gateway.
      issuedPermissions.0.target:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.via.0:
+        {"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0","delay":0}
      description:
+        "Main entry point for depositing ETH and ERC20 tokens, which are then forwarded to the correct gateway."
    }
```

```diff
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60) {
    +++ description: The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0xB822319ab7848b7cC4537c8409e50f85BFb04377","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0","delay":0}]}
      issuedPermissions.1:
+        {"permission":"configure","target":"0xB822319ab7848b7cC4537c8409e50f85BFb04377","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      description:
+        "The main contract of the Morph chain. Allows to post transaction data and state roots, implements challenge mechanism along with proofs. Sequencing and proposing are behind a whitelist."
    }
```

```diff
    contract MorphAdminMSig (0xB822319ab7848b7cC4537c8409e50f85BFb04377) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"challenge","target":"0x759894Ced0e6af42c26668076Ffa84d02E3CeF60"},{"permission":"configure","target":"0x759894Ced0e6af42c26668076Ffa84d02E3CeF60","description":"can pause and unpause, override any batch, revert batch, update proof window, update challengers, modify verifiers"},{"permission":"configure","target":"0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7","description":"can pause and unpause"},{"permission":"upgrade","target":"0x0Dc417F8AF88388737c5053FF73f345f080543F7","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]},{"permission":"upgrade","target":"0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]},{"permission":"upgrade","target":"0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]},{"permission":"upgrade","target":"0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]},{"permission":"upgrade","target":"0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]},{"permission":"upgrade","target":"0x759894Ced0e6af42c26668076Ffa84d02E3CeF60","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]},{"permission":"upgrade","target":"0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]},{"permission":"upgrade","target":"0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"}]
    }
```

```diff
    contract EnforcedTxGateway (0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) {
    +++ description: Contracts to force L1 -> L2 messages with the proper sender. Currently paused: true.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0xB822319ab7848b7cC4537c8409e50f85BFb04377","via":[{"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.target:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      description:
+        "Contracts to force L1 -> L2 messages with the proper sender. Currently paused: true."
    }
```

```diff
    contract L1CrossDomainMessenger (0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304) {
    +++ description: Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender.
      issuedPermissions.0.target:
-        "0x31110622D6CA24c9FF307d6ae1715F16E47F16A0"
+        "0xB822319ab7848b7cC4537c8409e50f85BFb04377"
      issuedPermissions.0.via.0:
+        {"address":"0x31110622D6CA24c9FF307d6ae1715F16E47F16A0","delay":0}
      description:
+        "Contract used to send L1 -> L2 and relay messages from L2. It allows to replay failed messages and to drop skipped messages. L1 -> L2 messages sent using this contract pay for L2 gas on L1 and will have the aliased address of this contract as the sender."
    }
```

```diff
    contract Whitelist (0xFFafDd9167777C0e5421e0B6789D6d7A5E386984) {
    +++ description: Contract implementing a generic whitelist. Currently used to define the actor that can relay the L2 basefee on L1.
      description:
+        "Contract implementing a generic whitelist. Currently used to define the actor that can relay the L2 basefee on L1."
    }
```

Generated with discovered.json: 0x56f6b20b52991cc5411b3c1be7d76e32754c863d

# Diff at Mon, 25 Nov 2024 10:45:45 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@62a44faa52866a55f9881cb2852ac75b1fcc60b0 block: 21236006
- current block number: 21264263

## Description

EnforcedTxGateway paused after our nudge on twitter.

## Watched changes

```diff
    contract EnforcedTxGateway (0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7) {
    +++ description: None
      values.paused:
-        false
+        true
    }
```

Generated with discovered.json: 0x770c6ce5d96d0b1315ca7492b36eb7b735e8611e

# Diff at Thu, 21 Nov 2024 12:08:57 GMT:

- chain: ethereum
- author: Bartek Kiepuszewski (<bkiepuszewski@gmail.com>)
- current block number: 21236006

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract L1Staking (0x0Dc417F8AF88388737c5053FF73f345f080543F7)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ETHGateway (0x1C1Ffb5828c3A48B54E8910F1c75256a498aDE68)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x31110622D6CA24c9FF307d6ae1715F16E47F16A0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1MessageQueueWithGasPriceOracle (0x3931Ade842F5BB8763164bDd81E5361DcE6cC1EF)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardERC20Gateway (0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ZkEvmVerifierV1 (0x6dAece7dFaE212b6A9F55c56FD3cf1462F44069e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1GatewayRouter (0x7497756ADA7e656aE9f00781aF49Fc0fD08f8A8a)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MorphRollup (0x759894Ced0e6af42c26668076Ffa84d02E3CeF60)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MultipleVersionRollupVerifier (0x87C1D0dAb8d96b69CB91f97F4135E3ed5A49DCF6)
    +++ description: Used to update the verifier and keep track of current and old versions.
```

```diff
+   Status: CREATED
    contract MorphAdminMSig (0xB822319ab7848b7cC4537c8409e50f85BFb04377)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EnforcedTxGateway (0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Whitelist (0xFFafDd9167777C0e5421e0B6789D6d7A5E386984)
    +++ description: None
```

