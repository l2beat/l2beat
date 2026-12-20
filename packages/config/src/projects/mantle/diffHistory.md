Generated with discovered.json: 0x66abd8a0e99d4d7dfe9fdf44a8e2217170e8eb74

# Diff at Sun, 20 Dec 2026 09:39:29 GMT:

- id: 56f295a0
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@5898246caa8a70a5bff619959941d15a0ca33de7 block: 1797339476
- current timestamp: 1797339476

## Description

TimelockController modelling now credits a party with the timelock's permissions only when it can both propose and execute, or holds the admin role as a multisig or EOA. MantleSecurityMultisig holds both roles, so its permissions are unchanged (now attributed to its proposer role).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1797339476 (main branch discovery), not current.

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) [GnosisSafe] {
    +++ description: None
      directlyReceivedPermissions.0.role:
-        ".Executor"
+        ".Proposer"
    }
```

Generated with discovered.json: 0xc3063683611e1d96b397ed90fce343ca0c449a34

# Diff at Wed, 16 Dec 2026 15:27:42 GMT:

- id: f4955bf4
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@1df8d08a9bb92c13e2fde6b77f3e6a3ce40cc883 block: 1794829337
- current timestamp: 1797339476

## Description

Batcher rotated. OP Succinct programs upgraded to [mantle-v1.6.5](https://github.com/mantle-xyz/op-succinct/tree/mantle-v1.6.5); new vkeys are reproduced. A proposer was added and the original one was removed on-chain, so the permission to post state roots moves from `initialProposer` to `additionalProposers`.

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.additionalProposers.0:
+        "eth:0xbc6ff929C644E4293F87df0Da8387670cDDc0834"
+++ description: Verification key of the SP1 aggregation program: defines which validity proofs are accepted to finalize proposed state roots.
+++ severity: HIGH
      values.aggregationVkey:
-        "0x007ed65c7e2e8c98e61b66811a86adc05a182e444cee082fda55242fe9b4a56e"
+        "0x00ad69c41ea30e42363b0b3660ab7193e17d7ecc506a1f633cce64c91bea83d8"
+++ description: Commitment to the verification key of the SP1 range program that proves the block-range state transitions aggregated into a proposal.
+++ severity: HIGH
      values.rangeVkeyCommitment:
-        "0x57b7251f39bcced01bb272042859b1511b1cb42d49ac5ebe45117b32570ad872"
+        "0x070da4015402eaf744e6a7850d00a99c36150b297974545624d78df46bf2c9f0"
    }
```

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) [opstack/SystemConfig_v1_4_0_mantle] {
    +++ description: Contains configuration parameters such as the batch submitter (Sequencer) address, the L2 gas limit, the unsafe block signer address and the Arsia fee/gas mechanics (base/blob scalars, EIP-1559 params, minimum base fee, DA footprint gas scalar and EIP-7706-style operator fee).
+++ severity: LOW
      values.batcherHash:
-        "eth:0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749"
+        "eth:0x9864b02eB83f2618DA01A1c3dAF27e9e7D42CE08"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794829337 (main branch discovery), not current.

```diff
    EOA (eth:0x6667961f5e9C98A76a48767522150889703Ed77D) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","description":"Allowed to post new state roots of the current layer to the host chain.","role":".initialProposer"}]
    }
```

Generated with discovered.json: 0x100d80e55d2b289347f1427132a29a29dd80ad37

# Diff at Mon, 14 Dec 2026 17:53:05 GMT:

- id: cc0bd561
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1794829337
- current timestamp: 1794829337

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794829337 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MantleEngineeringMultisig (eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1MantleToken (eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354) [N/A] {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) [opstack/SystemConfig_v1_4_0_mantle] {
    +++ description: Contains configuration parameters such as the batch submitter (Sequencer) address, the L2 gas limit, the unsafe block signer address and the Arsia fee/gas mechanics (base/blob scalars, EIP-1559 params, minimum base fee, DA footprint gas scalar and EIP-7706-style operator fee).
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract TimelockController (eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x676A795fe6E43C17c668de16730c3F690FEB7120) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354","eth:0x4200000000000000000000000000000000000007","eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"]
    }
```

```diff
    contract AddressManager (eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354","eth:0x4200000000000000000000000000000000000010","eth:0x676A795fe6E43C17c668de16730c3F690FEB7120","eth:0xdEAddEaDdeadDEadDEADDEAddEADDEAddead1111"]
    }
```

```diff
    contract OptimismPortal (eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9","eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354","eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"]
    }
```

```diff
    contract ProxyAdmin (eth:0xca35F8338054739D138884685e08b39EE2217794) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract GnosisSafeL2 (mantle:0x09734bB3980906Bb217305EA6Bd34256feEAB105) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "mantle:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L2CrossDomainMessenger (mantle:0x4200000000000000000000000000000000000007) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L2StandardBridge (mantle:0x4200000000000000000000000000000000000010) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract SequencerFeeVault (mantle:0x4200000000000000000000000000000000000011) [opstack/Layer2/SequencerFeeVault_mantle] {
    +++ description: Collects the sequencer fees, which anyone can withdraw as MNT to the recipient on L1 once the minimum withdrawal amount is reached.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L2ToL1MessagePasser (mantle:0x4200000000000000000000000000000000000016) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L2ProxyAdmin (mantle:0x4200000000000000000000000000000000000018) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract BaseFeeVault (mantle:0x4200000000000000000000000000000000000019) [opstack/Layer2/BaseFeeVault_mantle] {
    +++ description: Collects the EIP-1559 base fees, which anyone can withdraw as MNT to the recipient on L1 once the minimum withdrawal amount is reached.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract L1FeeVault (mantle:0x420000000000000000000000000000000000001A) [opstack/Layer2/BaseFeeVault_mantle] {
    +++ description: Collects the L1 data portion of the L2 transaction fees, which anyone can withdraw as MNT to the recipient on L1 once the minimum withdrawal amount is reached.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract OperatorFeeVault (mantle:0x420000000000000000000000000000000000001b) [opstack/Layer2/BaseFeeVault_mantle] {
    +++ description: Collects the operator fees, which anyone can withdraw as MNT to the recipient on L1 once the minimum withdrawal amount is reached.
      values.$adminProvenance:
+        "slot"
    }
```

Generated with discovered.json: 0xcef4c294645f824204db44d7a34380561cec15b9

# Diff at Mon, 07 Dec 2026 10:11:15 GMT:

- id: 21aed3da
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1794829337
- current timestamp: 1794829337

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794829337 (main branch discovery), not current.

```diff
    contract MantleEngineeringMultisig (eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract L1MantleToken (eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354) [N/A] {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x8e9f915e2c78ee1a69278375cf085dca3e2613a5

# Diff at Thu, 03 Dec 2026 12:03:37 GMT:

- id: f40eaa3c
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2e23e0d06cc2f6fb5ec0a5960885d37bd3fb88b8
- current timestamp: 1796299416

## Description

Start monitoring published audit reports

## Offchain changes

```diff
    audits {
+     mantle-xyz/mantle-v2:docs/security-reviews/README.md: {"sha":"aecff652f180b973f2d63eae4bd1ae8f36978c2b","size":14474}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-arsia/CertiK-REP-Mantle-Network.pdf: {"sha":"3efdab19c12c6a2a7211efafbb1079481af3c93d","size":3696058}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-elysium/blocksec_mantle_mantle_v2_signed_20261026.pdf: {"sha":"d016f49220b01fcc4b411bb5bf0fc387c89f3b92","size":1231860}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-elysium/blocksec_mantle_reth_signed_20261008.pdf: {"sha":"2377cba95c1f5346c5731aa3c4caa70a36d797c4","size":1762456}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-euboea/Mantle - Zenith Audit Report.pdf: {"sha":"e4901121053f16568c8cd3748b911018fb71ff3c","size":2558550}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-euboea/Mantle Network Pre-Confirmation Transactions Audit.pdf: {"sha":"ba77ec40b3120cda028ebb46e253421a85dce775","size":158564}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-everest/Mantle Op-geth & Op-stack v1.1.1 Diff Audit Report (Feb 2025).pdf: {"sha":"80cb805adf5efb2937865c46223bd71dee9cd017","size":200668}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-everest/Sigma_Prime_Mantle_EigenDA_Integration_Security_Assessment_Report.pdf: {"sha":"f81c533e3bbd2a6b8fafe2d963dd1e9063fe750b","size":469010}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-skadi/Sherlock - Mantle Collaborative Audit Report.pdf: {"sha":"26d876b53e16b520e5b3e6c9781c4373fc9a1731","size":1414654}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-tectonic/OpenZeppelin/Mantle Node, Batcher, Proposer, and Tooling Incremental Final Audit Report (March 2024).pdf: {"sha":"6bb3de47da363b77b3426c253b7ce029edb646c8","size":172180}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-tectonic/OpenZeppelin/Mantle Op-Geth Audit Final Report (March 2024).pdf: {"sha":"ff08d87c85e90e82170695d1022cfc6d8ddef39b","size":206470}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-tectonic/OpenZeppelin/Mantle V2 Solidity Contracts Audit Report (March 2024).pdf: {"sha":"8aa5d7b9889ebea74579d3c68dfefcfe192e4496","size":302582}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-tectonic/Secure3/Mantle_V2_ Secure3 Audit Report.pdf: {"sha":"f79882a48ea99252d96c5281d9a0e389d7256053","size":5255725}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-tectonic/Secure3/Mantle_V2_Public_Secure3_Audit_Report.pdf: {"sha":"7de7668461e3c25fdb885b5a8cae367fd4a8717d","size":4355573}
+     mantle-xyz/mantle-v2:docs/security-reviews/mantle-tectonic/SigmaPrime/Sigma_Prime_Mantle_L2_Rollup_V2_Security_Assessment_Report_v2_0.pdf: {"sha":"832da4fbc8a682520fa2d8bb5382908ebb8438ff","size":487134}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2020_10-Rollup-TrailOfBits.pdf: {"sha":"3bca4cfac18374d7e4fd044d7ff8ccbb93dd01f5","size":2218889}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2020_11-Dapphub-ECDSA_Wallet.pdf: {"sha":"4d82bd14753b13f93f98c353234f124e89daac19","size":459698}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2021_03-OVM_and_Rollup-OpenZeppelin.pdf: {"sha":"15990a1724902503349254ba25ba06754e4e20a9","size":696241}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2021_03-SafetyChecker-ConsenSysDiligence.pdf: {"sha":"50aa580f5a57aff692cd8e3873f4c5bf86ba2c6f","size":255493}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2022_05-Bedrock_Contracts-Zeppelin.pdf: {"sha":"1881887462aa99a715d440fe489f4f316b4b2ffb","size":422615}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2022_05-OpNode-TrailOfBits.pdf: {"sha":"ad424d08faf0edbd12a6471551475e6625687059","size":859889}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2022_08-Bedrock_GoLang-SigmaPrime.pdf: {"sha":"2076693d13173cf14c04c2efd7d9dae3d2bf8b0a","size":464946}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2022_09-Bedrock_and_Periphery-Zeppelin.pdf: {"sha":"39425807b32701dc730e441373377a7d4ad076e5","size":467635}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2022_10-Drippie-Spearbit.pdf: {"sha":"e6c3a5c4971b3401ec911f1d1c2661da6e6e5456","size":223757}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2022_11-Invariant_Testing-TrailOfBits.pdf: {"sha":"e99d3d4183b5b0883dfa54955c4e755dd96345d6","size":644901}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2022_12-DepositTransaction-RuntimeVerification.pdf: {"sha":"36d31dfb7f9c556c11c7cf64c53b53bb11a22bc6","size":703817}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2023_01-Bedrock_Updates-TrailOfBits.pdf: {"sha":"7ab5e375541e1a46bd73fda9c54775e1cabe5c01","size":903728}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2023_12_SuperchainConfigUpgrade_Trust.pdf: {"sha":"b03c4491621fe1788c73aafda4285a8600680ccb","size":1470418}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2024_02-MCP_L1-Cantina.pdf: {"sha":"69f4891dd7ffe78c3cf6b9b0cb15b516393527a2","size":533617}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2024_05-FaultProofs-Sherlock.pdf: {"sha":"ba6da27b4b26446123f40e618a0aba5f83cf7446","size":581753}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2024_05_SafeLivenessExtensions-Cantina.pdf: {"sha":"c1135ee4d8916dcf37466a5bc645c1ef013c4b74","size":535630}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2024_08_Fault-Proofs-MIPS_Cantina.pdf: {"sha":"2a60171307eaa1114d8e691b04f1813cf513b82c","size":509261}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2024_08_Fault-Proofs-No-MIPS_Spearbit.pdf: {"sha":"d9adce78d97be327174b21be23d6feb084852070","size":278261}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2024_10-Cannon-FGETFD-3DocSecurity.md: {"sha":"f157356e4905f7a3377deb1731373d3e3d98168d","size":6192}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2024_12-DPM-MiloTruck.pdf: {"sha":"7fc69ceaa43c7d626bee402542fd453041e9bacd","size":75406}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2024_12-DPM-RadiantLabs.pdf: {"sha":"fd222920133949c6996c0559ac9d17fd087c171f","size":258232}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_01-IRI-OffbeatLabs.pdf: {"sha":"e791d4ce84f30f1ab3f8af9311589762f48bcb9f","size":397118}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_01-MT-Cannon-Base.pdf: {"sha":"2c29f2bd8a28dc58e20e19d1dc7f943935de2cd9","size":68894}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_01-MT-Cannon-Spearbit.pdf: {"sha":"5048a3e1f4234a8ad8e30eb2e657c6756644e8ed","size":189715}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_02-Upgrade13-Spearbit.pdf: {"sha":"c838d48a979e4f6fe8ae8d116164108e027b3aa6","size":192762}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_03-Interop-Contracts-Spearbit.pdf: {"sha":"52319a645679f451bc465cfa5eb018e0aef7370c","size":207393}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_03-Interop-Portal-Wonderland.pdf: {"sha":"9525f74d7708b1df78506c6c4b5e91dd1428b65c","size":202917}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_04-Interop-Portal-Cantina.pdf: {"sha":"32d20fb0239c94646179a8313b441d2a4774d0e0","size":741381}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_04-op-program-blob-handling-aleph_v.pdf: {"sha":"710a863d819056d259a695384a9f1c4e0e18f18d","size":43204}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_05-Cannon-Go-Updates-Coinbase.pdf: {"sha":"883aad2bfc4a82979e45503aebf47132f831c0a9","size":43084}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_05-Interop-Portal-Spearbit.pdf: {"sha":"0929634d4f14589ffa5c2091e288923a87bfb148","size":186860}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_05-Upgrade16-Spearbit.pdf: {"sha":"871543a8609353c9d720d43b116a2fa356fad70e","size":187823}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_06-Cannon-3DOC.pdf: {"sha":"7251800fe6110f54e1cc665b40f0bed98da6048b","size":313588}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_06-Spearbit-Cannon-fix-review.pdf: {"sha":"2db9326a84e8ec56bd8fef3220d4783627c8ba7e","size":185786}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_07-VerifyOPCM-Spearbit.pdf: {"sha":"f275fccce9a2c008a598e77669ffb4d103cb203b","size":127500}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_09-U16a-Spearbit.pdf: {"sha":"1952120d83e895621d8c8fea0fa15e839d3e735f","size":180014}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_10-U17-Spearbit.pdf: {"sha":"3418bfe2fa29bf88a3008f3a3289b319b19a467d","size":464069}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_11-Custom-Gas-Token-Spearbit.pdf: {"sha":"75a089e7289ea423ff85bd2ae2bb295db03a1d0e","size":534749}
+     mantle-xyz/mantle-v2:docs/security-reviews/optimism/2025_11-SaferSafes-Spearbit.pdf: {"sha":"6461ee5b80a75879a7e2e1e5820da812e6e148e8","size":163271}
    }
```

# Diff at Mon, 16 Nov 2026 11:43:34 GMT:

- id: 802b7446
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@470153e37b9b4db6f9c1f929151e642b8c8f0012 block: 1792586696
- current timestamp: 1794829337

## Description

OP Succinct programs upgraded to [mantle-v1.6.3](https://github.com/mantle-xyz/op-succinct/releases/tag/mantle-v1.6.3) (SP1 6.4.0 → 6.10.0 and a dependency security sweep). New vkeys are reproduced.

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
+++ description: Verification key of the SP1 aggregation program: defines which validity proofs are accepted to finalize proposed state roots.
+++ severity: HIGH
      values.aggregationVkey:
-        "0x00fa36417110bce994f3054a68baef78ca51dee1a38659c70e108da7eb3d6bbf"
+        "0x007ed65c7e2e8c98e61b66811a86adc05a182e444cee082fda55242fe9b4a56e"
+++ description: Commitment to the verification key of the SP1 range program that proves the block-range state transitions aggregated into a proposal.
+++ severity: HIGH
      values.rangeVkeyCommitment:
-        "0x1e2b863405480e5509bcae955f9e23e1170419ba26af2f271cd0199f1e228fdb"
+        "0x57b7251f39bcced01bb272042859b1511b1cb42d49ac5ebe45117b32570ad872"
    }
```

Generated with discovered.json: 0x3df38be9af5c0c912db99012da1301f50f61e0c2

# Diff at Thu, 05 Nov 2026 07:13:41 GMT:

- id: 21fe5c0b
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@02f1e81176b548fbfa87cd86090398367c11dd2f block: 1792586696
- current timestamp: 1792586696

## Description

Discover the L2 fee vaults (sequencer, base, L1 and operator fees), so upgrades to them show up in diffs.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792586696 (main branch discovery), not current.

```diff
    contract GnosisSafeL2 (mantle:0x09734bB3980906Bb217305EA6Bd34256feEAB105) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"upgrade","from":"mantle:0x4200000000000000000000000000000000000011","role":"admin","via":[{"address":"mantle:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"mantle:0x4200000000000000000000000000000000000019","role":"admin","via":[{"address":"mantle:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","from":"mantle:0x420000000000000000000000000000000000001A","role":"admin","via":[{"address":"mantle:0x4200000000000000000000000000000000000018"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"mantle:0x420000000000000000000000000000000000001b","role":"admin","via":[{"address":"mantle:0x4200000000000000000000000000000000000018"}]}
    }
```

```diff
    contract L2ProxyAdmin (mantle:0x4200000000000000000000000000000000000018) [N/A] {
    +++ description: None
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"mantle:0x4200000000000000000000000000000000000011","role":"admin"}
      directlyReceivedPermissions.5:
+        {"permission":"upgrade","from":"mantle:0x4200000000000000000000000000000000000019","role":"admin"}
      directlyReceivedPermissions.6:
+        {"permission":"upgrade","from":"mantle:0x420000000000000000000000000000000000001A","role":"admin"}
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"mantle:0x420000000000000000000000000000000000001b","role":"admin"}
    }
```

```diff
+   Status: CREATED
    contract SequencerFeeVault (mantle:0x4200000000000000000000000000000000000011) [opstack/Layer2/SequencerFeeVault_mantle]
    +++ description: Collects the sequencer fees, which anyone can withdraw as MNT to the recipient on L1 once the minimum withdrawal amount is reached.
```

```diff
+   Status: CREATED
    contract BaseFeeVault (mantle:0x4200000000000000000000000000000000000019) [opstack/Layer2/BaseFeeVault_mantle]
    +++ description: Collects the EIP-1559 base fees, which anyone can withdraw as MNT to the recipient on L1 once the minimum withdrawal amount is reached.
```

```diff
+   Status: CREATED
    contract L1FeeVault (mantle:0x420000000000000000000000000000000000001A) [opstack/Layer2/BaseFeeVault_mantle]
    +++ description: Collects the L1 data portion of the L2 transaction fees, which anyone can withdraw as MNT to the recipient on L1 once the minimum withdrawal amount is reached.
```

```diff
+   Status: CREATED
    contract OperatorFeeVault (mantle:0x420000000000000000000000000000000000001b) [opstack/Layer2/BaseFeeVault_mantle]
    +++ description: Collects the operator fees, which anyone can withdraw as MNT to the recipient on L1 once the minimum withdrawal amount is reached.
```

Generated with discovered.json: 0xb976585f7f3e2190c736e05b1172702fbf3c77b7

# Diff at Sat, 24 Oct 2026 16:41:06 GMT:

- id: 8aea879b
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@466c0ed155939c67d1118322a0272a7923e178e7 block: 1792586696
- current timestamp: 1792586696

## Description

`mintCapNumerator` is MEDIUM: an issuance rate limit.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792586696 (main branch discovery), not current.

```diff
    contract L1MantleToken (eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354) [N/A] {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      fieldMeta.mintCapNumerator.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x727f247f9acd4bbe7b05d8bc9389caa87c7c0b20

# Diff at Tue, 20 Oct 2026 07:51:35 GMT:

- id: f0655def
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8c721560f0ca14f66f76a097eef3c5dac22be9d6 block: 1789917555
- current timestamp: 1789917555

## Description

Format cross-chain counterpart addresses with the chain they live on

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789917555 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x676A795fe6E43C17c668de16730c3F690FEB7120) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.OTHER_MESSENGER:
-        "eth:0x4200000000000000000000000000000000000007"
+        "mantle:0x4200000000000000000000000000000000000007"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"mantle"}}]
    }
```

```diff
    contract L1StandardBridge (eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.l2TokenBridge:
-        "eth:0x4200000000000000000000000000000000000010"
+        "mantle:0x4200000000000000000000000000000000000010"
      values.OTHER_BRIDGE:
-        "eth:0x4200000000000000000000000000000000000010"
+        "mantle:0x4200000000000000000000000000000000000010"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"mantle"}}]
    }
```

```diff
    contract L2CrossDomainMessenger (mantle:0x4200000000000000000000000000000000000007) [N/A] {
    +++ description: None
      values.l1CrossDomainMessenger:
-        "mantle:0x676A795fe6E43C17c668de16730c3F690FEB7120"
+        "eth:0x676A795fe6E43C17c668de16730c3F690FEB7120"
      values.OTHER_MESSENGER:
-        "mantle:0x676A795fe6E43C17c668de16730c3F690FEB7120"
+        "eth:0x676A795fe6E43C17c668de16730c3F690FEB7120"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract L2StandardBridge (mantle:0x4200000000000000000000000000000000000010) [N/A] {
    +++ description: None
      values.l1TokenBridge:
-        "mantle:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
+        "eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      values.OTHER_BRIDGE:
-        "mantle:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
+        "eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

Generated with discovered.json: 0x948fc0f75a607d08aa74573c2d6d1c9aff4aa177

# Diff at Fri, 16 Oct 2026 09:37:48 GMT:

- id: 2a6a4291
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1789917555
- current timestamp: 1789917555

## Description

Ossification review: perimeter and severity changes in config, template severities (role holders MEDIUM).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789917555 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L1MantleToken (eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354) [N/A] {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) [opstack/SystemConfig_v1_4_0_mantle] {
    +++ description: Contains configuration parameters such as the batch submitter (Sequencer) address, the L2 gas limit, the unsafe block signer address and the Arsia fee/gas mechanics (base/blob scalars, EIP-1559 params, minimum base fee, DA footprint gas scalar and EIP-7706-style operator fee).
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract TimelockController (eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 1d.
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
    }
```

```diff
    contract AddressManager (eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract OptimismPortal (eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0xca35F8338054739D138884685e08b39EE2217794) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager.severity:
-        "HIGH"
      fieldMeta.l1CrossDomainMessengerProxyType.severity:
-        "HIGH"
      fieldMeta.l1CrossDomainMessengerImplementationName.severity:
-        "HIGH"
      fieldMeta.l1StandardBridgeProxyType.severity:
-        "HIGH"
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
+   Status: CREATED
    contract GnosisSafeL2 (mantle:0x09734bB3980906Bb217305EA6Bd34256feEAB105) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2CrossDomainMessenger (mantle:0x4200000000000000000000000000000000000007) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2StandardBridge (mantle:0x4200000000000000000000000000000000000010) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2ToL1MessagePasser (mantle:0x4200000000000000000000000000000000000016) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2ProxyAdmin (mantle:0x4200000000000000000000000000000000000018) [N/A]
    +++ description: None
```

Generated with discovered.json: 0x893fb7ea182b13dfed409f0c0cf6c31fc4a6deeb

# Diff at Sun, 04 Oct 2026 05:55:33 GMT:

- id: 04a6c755
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1789917555
- current timestamp: 1789917555

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789917555 (main branch discovery), not current.

```diff
    contract MantleEngineeringMultisig (eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) [GnosisSafe] {
    +++ description: None
      critical:
-        {"sinceTimestamp":1710490775}
      fieldMeta:
-        {"GnosisSafe_modules":{"severity":"HIGH"},"$threshold":{"severity":"HIGH"}}
    }
```

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      fieldMeta.CHALLENGER.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.submissionInterval.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.SUBMISSION_INTERVAL.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.challenger:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) [GnosisSafe] {
    +++ description: None
      critical:
-        {"sinceTimestamp":1687241795}
      fieldMeta:
-        {"GnosisSafe_modules":{"severity":"HIGH"},"$threshold":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x40fc2ac205c18b3c157f5b9544a639cbabad1e77

# Diff at Wed, 30 Sep 2026 07:45:39 GMT:

- id: 2af279d2
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1789917555
- current timestamp: 1789917555

## Description

Config: model proposers of open-executor timelocks in the shared TimelockController template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789917555 (main branch discovery), not current.

```diff
    contract TimelockController (eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      fieldMeta.Executor:
+        {"description":"Executing proposals is only open to all addresses if this resolves to the 0x0 address"}
    }
```

Generated with discovered.json: 0x520fbc119e4a846d4371c30226ba1d503bdbd0c0

# Diff at Wed, 23 Sep 2026 05:55:56 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1789917555
- current timestamp: 1789917555

## Description

Review ossification configuration at the main-branch discovery block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789917555 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract MantleEngineeringMultisig (eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) [GnosisSafe] {
    +++ description: None
      critical:
+        {"sinceTimestamp":1710490775}
      fieldMeta:
+        {"GnosisSafe_modules":{"severity":"HIGH"},"$threshold":{"severity":"HIGH"}}
    }
```

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.owner:
-        {"severity":"HIGH"}
      fieldMeta.challenger:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L1MantleToken (eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354) [N/A] {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      fieldMeta.MIN_MINT_INTERVAL:
-        {"severity":"HIGH"}
      fieldMeta.MINT_CAP_MAX_NUMERATOR:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) [opstack/SystemConfig_v1_4_0_mantle] {
    +++ description: Contains configuration parameters such as the batch submitter (Sequencer) address, the L2 gas limit, the unsafe block signer address and the Arsia fee/gas mechanics (base/blob scalars, EIP-1559 params, minimum base fee, DA footprint gas scalar and EIP-7706-style operator fee).
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) [GnosisSafe] {
    +++ description: None
      receivedPermissions.13.role:
-        ".$admin"
+        "admin"
      receivedPermissions.13.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      critical:
+        {"sinceTimestamp":1687241795}
      fieldMeta:
+        {"GnosisSafe_modules":{"severity":"HIGH"},"$threshold":{"severity":"HIGH"}}
    }
```

```diff
    contract TimelockController (eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.accessControl:
-        {"severity":"HIGH"}
      fieldMeta.Proposer:
-        {"severity":"HIGH"}
      fieldMeta.Canceller:
-        {"severity":"HIGH"}
      fieldMeta.Executor:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x676A795fe6E43C17c668de16730c3F690FEB7120) [opstack/L1CrossDomainMessenger] {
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
    contract AddressManager (eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1StandardBridge (eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) [opstack/L1StandardBridge] {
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
    contract OptimismPortal (eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.L1_MNT_ADDRESS:
-        {"severity":"HIGH"}
      fieldMeta.SYSTEM_CONFIG:
-        {"severity":"HIGH"}
      fieldMeta.L2_ORACLE:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.guardian:
-        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
-        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0xca35F8338054739D138884685e08b39EE2217794) [global/ProxyAdmin] {
    +++ description: None
+++ description: AddressManager key that ProxyAdmin updates when upgrading L1CrossDomainMessenger.
+++ severity: HIGH
      values.l1CrossDomainMessengerImplementationName:
+        "BVM_L1CrossDomainMessenger"
+++ description: Upgrade mechanism selected by ProxyAdmin for L1CrossDomainMessenger (2 is ResolvedDelegateProxy).
+++ severity: HIGH
      values.l1CrossDomainMessengerProxyType:
+        2
+++ description: Upgrade mechanism selected by ProxyAdmin for L1StandardBridge (1 is L1ChugSplashProxy).
+++ severity: HIGH
      values.l1StandardBridgeProxyType:
+        1
      fieldMeta.addressManager.description:
+        "AddressManager whose mappings this ProxyAdmin can update, including the L1CrossDomainMessenger implementation."
      fieldMeta.owner:
-        {"severity":"HIGH"}
      fieldMeta.l1CrossDomainMessengerProxyType:
+        {"severity":"HIGH","description":"Upgrade mechanism selected by ProxyAdmin for L1CrossDomainMessenger (2 is ResolvedDelegateProxy)."}
      fieldMeta.l1CrossDomainMessengerImplementationName:
+        {"severity":"HIGH","description":"AddressManager key that ProxyAdmin updates when upgrading L1CrossDomainMessenger."}
      fieldMeta.l1StandardBridgeProxyType:
+        {"severity":"HIGH","description":"Upgrade mechanism selected by ProxyAdmin for L1StandardBridge (1 is L1ChugSplashProxy)."}
      directlyReceivedPermissions.4.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.4.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0x207ac916dea18e1a855520e28f8eac160e256c9e

# Diff at Mon, 21 Sep 2026 11:19:30 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1789917555
- current timestamp: 1789917555

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789917555 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      fieldMeta.CHALLENGER:
+        {"severity":"HIGH"}
      fieldMeta.FINALIZATION_PERIOD_SECONDS:
+        {"severity":"HIGH"}
      fieldMeta.submissionInterval:
+        {"severity":"HIGH"}
      fieldMeta.SUBMISSION_INTERVAL:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1MantleToken (eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354) [N/A] {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      fieldMeta.MIN_MINT_INTERVAL:
+        {"severity":"HIGH"}
      fieldMeta.MINT_CAP_MAX_NUMERATOR:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract TimelockController (eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 1d.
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
    contract L1CrossDomainMessenger (eth:0x676A795fe6E43C17c668de16730c3F690FEB7120) [opstack/L1CrossDomainMessenger] {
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
    contract L1StandardBridge (eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) [opstack/L1StandardBridge] {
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
    contract OptimismPortal (eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.L1_MNT_ADDRESS:
+        {"severity":"HIGH"}
      fieldMeta.SYSTEM_CONFIG:
+        {"severity":"HIGH"}
      fieldMeta.L2_ORACLE:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0xca35F8338054739D138884685e08b39EE2217794) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x5461c19b9bc49f04d1ffeea878a035ac7a0ba734

# Diff at Sun, 20 Sep 2026 15:20:37 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ad122e711014afb1a7c2455ebdcb95e39fccaa39 block: 1789656344
- current timestamp: 1789917555

## Description

critical contracts and severities for the ossification perimeter (re-run after merging main)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789656344 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd) [global/ProxyAdmin] {
    +++ description: None
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract MantleEngineeringMultisig (eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","description":"can delete proposed state roots, enable/disable the optimistic (proof-less) mode and change the finalization period.","role":".challenger"}
    }
```

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
+++ severity: MEDIUM
      values.deletedOutputs:
+        []
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"},"challenger":{"severity":"HIGH"},"aggregationVkey":{"severity":"HIGH","description":"Verification key of the SP1 aggregation program: defines which validity proofs are accepted to finalize proposed state roots."},"rangeVkeyCommitment":{"severity":"HIGH","description":"Commitment to the verification key of the SP1 range program that proves the block-range state transitions aggregated into a proposal."},"rollupConfigHash":{"severity":"HIGH","description":"Hash of the rollup configuration that is a public input to every validity proof."},"verifier":{"severity":"HIGH","description":"The SP1 verifier (gateway) contract that validity proofs are routed to."},"optimisticMode":{"severity":"HIGH","description":"If enabled, approved proposers can submit state roots without validity proofs (trusted optimistic fallback); the ZK validity requirement only applies while this is false."},"finalizationPeriodSeconds":{"severity":"HIGH","description":"Delay until a proposed state root can be used to finalize withdrawals."},"deletedOutputs":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1MantleToken (eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354) [N/A] {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"},"mintCapNumerator":{"severity":"HIGH","description":"MNT inflation policy: yearly mint cap as a fraction of total supply (numerator over 10000, hard-capped at 200 = 2%)."}}
    }
```

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) [opstack/SystemConfig_v1_4_0_mantle] {
    +++ description: Contains configuration parameters such as the batch submitter (Sequencer) address, the L2 gas limit, the unsafe block signer address and the Arsia fee/gas mechanics (base/blob scalars, EIP-1559 params, minimum base fee, DA footprint gas scalar and EIP-7706-style operator fee).
      fieldMeta.batcherHash:
+        {"severity":"LOW"}
      fieldMeta.opStackDA:
+        {"severity":"MEDIUM"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","description":"can toggle between the optimistic mode and not optimistic (ZK) mode, update the SP1 verification keys, the verifier address, the rollup config hash, the submission interval and manage the approved proposer set.","role":".owner"}
      receivedPermissions.0.description:
-        "can toggle between the optimistic mode and not optimistic (ZK) mode."
+        "can mint new MNT (up to 2% of supply per year as set by mintCapNumerator) and transfer token ownership."
      receivedPermissions.0.from:
-        "eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
+        "eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
    }
```

```diff
    contract TimelockController (eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      critical:
+        true
      fieldMeta:
+        {"getMinDelayFormatted":{"severity":"HIGH"},"accessControl":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x676A795fe6E43C17c668de16730c3F690FEB7120) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1StandardBridge (eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal (eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xca35F8338054739D138884685e08b39EE2217794) [global/ProxyAdmin] {
    +++ description: None
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xe41c813cce964235b451196a049f24cd5b0e9b61

# Diff at Thu, 17 Sep 2026 14:47:04 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@15431f7683a0de5d516e42fa21c223b42652e15d block: 1789044747
- current timestamp: 1789656344

## Description

OPSuccinctL2OutputOracle: `aggregationVkey` and `rangeVkeyCommitment` updated to the [mantle-v1.6.1](https://github.com/mantle-xyz/op-succinct/releases/tag/mantle-v1.6.1) op-succinct release keys.

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.aggregationVkey:
-        "0x005ec5d81cbc4a9a70334f16cb0078d55ae20da550819bd0dc9c5ed12913b407"
+        "0x00fa36417110bce994f3054a68baef78ca51dee1a38659c70e108da7eb3d6bbf"
      values.rangeVkeyCommitment:
-        "0x2a928ed475bd7d8b7a54fac7666c68eb62d36fa15fafa8006b885b3237a7bd21"
+        "0x1e2b863405480e5509bcae955f9e23e1170419ba26af2f271cd0199f1e228fdb"
    }
```

Generated with discovered.json: 0x4b02df58462b0ceecd334fa1b6ba8f45ab1669fc

# Diff at Thu, 10 Sep 2026 12:53:46 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@35c16d59b7fb15cd8141bb98bfd0e5a0b6c74620 block: 1786359758
- current timestamp: 1789044747

## Description

OPSuccinctL2OutputOracle: `aggregationVkey` and `rangeVkeyCommitment` updated to the [mantle-v1.6.0](https://github.com/mantle-xyz/op-succinct/releases/tag/mantle-v1.6.0) op-succinct release keys.

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.aggregationVkey:
-        "0x0063d017f049d215e2cda7f7826d7c1a8176a678203d6f74a731fc331cc16377"
+        "0x005ec5d81cbc4a9a70334f16cb0078d55ae20da550819bd0dc9c5ed12913b407"
      values.rangeVkeyCommitment:
-        "0x1dc938274cd550224002662e765b50c838b6fcb3234308b847ece2ce0e4a5631"
+        "0x2a928ed475bd7d8b7a54fac7666c68eb62d36fa15fafa8006b885b3237a7bd21"
    }
```

Generated with discovered.json: 0x7a7ec18362dee9633bbf65ab9c1cd03ce0bc39ee

# Diff at Mon, 07 Sep 2026 08:37:52 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@25578f132c6c06c4de07ab98ad602d8239829c04 block: 1786359758
- current timestamp: 1786359758

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786359758 (main branch discovery), not current.

```diff
    external contract (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"},{"permission":"interact","from":"eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"}]
    }
```

Generated with discovered.json: 0x0e2111ba1739b93acf432d4d1314a6540d05875c

# Diff at Mon, 10 Aug 2026 11:03:46 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b69b5b6595d9041cb4e6d7872e95451210cc7bd7 block: 1782298886
- current timestamp: 1786359758

## Description

OPSuccinctL2OutputOracle: `aggregationVkey`, `rangeVkeyCommitment` and `rollupConfigHash` rotated to the OP-Succinct v3.8.1 program versions. Both new verification keys are recorded in `programHashes.ts` as not verified, because reproducing them currently requires a private dependency.

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.aggregationVkey:
-        "0x001db6dc655ffc97e6ec7a2b5c9b1ddf42c2235faa007d8a96d659c68b7c432a"
+        "0x0063d017f049d215e2cda7f7826d7c1a8176a678203d6f74a731fc331cc16377"
      values.rangeVkeyCommitment:
-        "0x6f0230de6e9b59592b3127f55829c9a766d397903df5c57d557c91634a30b32b"
+        "0x1dc938274cd550224002662e765b50c838b6fcb3234308b847ece2ce0e4a5631"
      values.rollupConfigHash:
-        "0x6681c11eccf96068a081bbb888fd64ce72aa83bd1ccda5bbb53b4c43368cf87f"
+        "0x40d5353fb8c9257f03461070a2bfc2b18f2f822b69c64f0c467402c2fc422ecb"
    }
```

Generated with discovered.json: 0x7948c2ae9c92c187701f38b9d510f76663233d93

# Diff at Thu, 30 Jul 2026 11:25:07 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@582e1a34fd1cba95db9957343b373cd84374dd99 block: 1782298886
- current timestamp: 1782298886

## Description

Make shared-sp1 use entrypoints and rediscover

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782298886 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
    reference SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) {
    +++ description: None
      type:
-        "Contract"
+        "Reference"
      template:
-        "succinct/SP1VerifierGateway"
      sourceHashes:
-        ["0xf67f0dc1760fe9589909a16bfef47f76d6dfa71427e034d759a3d8da88a42645"]
      proxyType:
-        "immutable"
      description:
-        "This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract."
      deployerAddress:
-        "eth:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
      sinceTimestamp:
-        1720099223
      sinceBlock:
-        20233410
      values:
-        {"$immutable":true,"activeVerifiers":[{"selector":"0xd4e8ecd2","verifier":"eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"},{"selector":"0xbb1a6f29","verifier":"eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"},{"selector":"0x5a093a2f","verifier":"eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}],"allVerifiers":[{"selector":"0x801c66ac","verifier":"eth:0xfE2bb0Ad7F2c44Bd1289234Af08aD6FDEC0d54a2"},{"selector":"0x8c5bc5e4","verifier":"eth:0x331b350dDA287d0A65ce43103984CD44cb4Da9f0"},{"selector":"0xfedc1fcc","verifier":"eth:0x36B353776AF6EF3A2bD707049e783F52c4209017"},{"selector":"0xc430ff7f","verifier":"eth:0xc350F063C13a3Ca21331610fe159E697a5c9c2FB"},{"selector":"0xc865c1b6","verifier":"eth:0x6B6A7Ded061567d8A56279801DEA5cFB79be5bFc"},{"selector":"0x4aca240a","verifier":"eth:0x1764C29FBd94865198588f10FC75D4f6636d158d"},{"selector":"0x09069090","verifier":"eth:0x6A87EFd4e6B2Db1ed73129A8b9c51aaA583d49e3"},{"selector":"0x54bdcae3","verifier":"eth:0xd2832Cf1fC8bA210FfABF62Db9A8781153131d16"},{"selector":"0x1b34fe11","verifier":"eth:0xE00a3cBFC45241b33c0A44C78e26168CBc55EC63"},{"selector":"0xd4e8ecd2","verifier":"eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"},{"selector":"0xbb1a6f29","verifier":"eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C"},{"selector":"0x5a093a2f","verifier":"eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A"}],"owner":"eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"}
      fieldMeta:
-        {"activeVerifiers":{"description":"Verifiers that are routed to by their selector and not frozen."},"allVerifiers":{"description":"All verifiers that were ever routed to by this gateway."}}
      targetType:
+        "Contract"
      targetProject:
+        "shared-sp1"
    }
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [shared-sp1/SP1Verifier]
    +++ description: None
```

```diff
-   Status: DELETED
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe]
    +++ description: None
```

Generated with discovered.json: 0x0a2cd37661894243afdb6d79238f57e3a0775ccb

# Diff at Wed, 24 Jun 2026 11:02:47 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@de5d8a0f706ed1564e5583609b20d2bf29d3dfd5 block: 1778830889
- current timestamp: 1782298886

## Description

Upgraded op-succinct programs to v2.2.4-mainnet.4. Hashes reproduced.

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.aggregationVkey:
-        "0x0006e0a9f37edc912bb269856518599d61689c78300c23615b2f90868d0181cf"
+        "0x001db6dc655ffc97e6ec7a2b5c9b1ddf42c2235faa007d8a96d659c68b7c432a"
      values.rangeVkeyCommitment:
-        "0x1d1e0ac74bb66ded0388062e779adae47925fd572a49a3424e2684f83d776004"
+        "0x6f0230de6e9b59592b3127f55829c9a766d397903df5c57d557c91634a30b32b"
    }
```

Generated with discovered.json: 0x5a9bf86f2822071d1e97f9133b137c9ade472276

# Diff at Tue, 09 Jun 2026 12:43:36 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1778830889
- current timestamp: 1778830889

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778830889 (main branch discovery), not current.

```diff
    EOA  (eth:0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    contract MantleEngineeringMultisig (eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    EOA  (eth:0x6667961f5e9C98A76a48767522150889703Ed77D) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.0.permission:
-        "propose"
+        "interact"
    }
```

Generated with discovered.json: 0xdb6c0f3a93d4252e1c77dda9eeb9062db0aae162

# Diff at Fri, 15 May 2026 07:43:09 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@da451cba8e944a28754be7e17bcb7555d857f312 block: 1778001356
- current timestamp: 1778830889

## Description

MantleEngineeringMultisig: Two members rotated. No threshold or permission changes.

## Watched changes

```diff
    contract MantleEngineeringMultisig (eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) [GnosisSafe] {
    +++ description: None
      values.$members.3:
-        "eth:0x00da2F87c56C3a19BD863613995705095F55b524"
+        "eth:0xAAc91F5766905cE034FE9f650d067a236E845c45"
      values.$members.4:
-        "eth:0xbE73dea9c8DcDdB6b03F7e5797b85982065fe34e"
+        "eth:0xE8Da2d2381500E863dE1d8396c86C947c8E3Fd3a"
    }
```

Generated with discovered.json: 0x28ce4e04e1243620d098692a5a487ca9ad5c2d29

# Diff at Fri, 08 May 2026 07:51:36 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1778001356
- current timestamp: 1778001356

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778001356 (main branch discovery), not current.

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      sourceHashes.0:
-        "0x3ffef9f4f4cd24743e4612a4c1011ca13c0b983c52bbe8f4a6d40a58e5eeae42"
+        "0x2844ea9f19c8d87b0e033bd0b25983f2503dcc86aceaacbf4785f0f2507f2278"
      deployerAddress:
+        "eth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract MantleTokenProxyAdmin (eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "eth:0xc22De539e70144c8D54E5922bF486DE78900Bb9F"
    }
```

```diff
    contract MantleEngineeringMultisig (eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      deployerAddress:
+        "eth:0x34e17BaAdec22651c5d0080042C216cbebe237bE"
    }
```

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) [succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      sourceHashes.1:
-        "0xdd58c04f5920f546ba5a9bc5b046cdae6bf42acb819e90e2f66e10cc81afbc9f"
+        "0x5ba794a317144f857f090c8090b62eb3c5298c27997195f2c228e69a963185b7"
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e) [succinct/SP1VerifierGateway] {
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
      sourceHashes.0:
-        "0xc651adcd746b8794c5b6c418aeb146f1b13b207cc9d2712ba66a42bd4b29af37"
+        "0xf67f0dc1760fe9589909a16bfef47f76d6dfa71427e034d759a3d8da88a42645"
      deployerAddress:
+        "eth:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
    }
```

```diff
    contract L1MantleToken (eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354) [N/A] {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      sourceHashes.1:
-        "0x13e07c3c64aef03cfd7f5c01b2b1b443fd1dfb19c4128447fe316bb5fcd128cd"
+        "0x146dfe4172ee213a2ecadf64147444034579195d9a7ce8b7bb7876a3c66836a8"
      deployerAddress:
+        "eth:0xc22De539e70144c8D54E5922bF486DE78900Bb9F"
    }
```

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) [opstack/SystemConfig_v1_4_0_mantle] {
    +++ description: Contains configuration parameters such as the batch submitter (Sequencer) address, the L2 gas limit, the unsafe block signer address and the Arsia fee/gas mechanics (base/blob scalars, EIP-1559 params, minimum base fee, DA footprint gas scalar and EIP-7706-style operator fee).
      sourceHashes.1:
-        "0x7ccc5496582a9154f67199e39a3b2e8f330f1acf0fe0b80d8f151067e7e9fa14"
+        "0xf52a1767b39f4e5846bd5513d6364b45eaf56ab811e845034b00a90d48571a3f"
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      deployerAddress:
+        "eth:0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8"
    }
```

```diff
    contract TimelockController (eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      sourceHashes.0:
-        "0xc4d0d6be09d9d589447b5e4983d9fb98fc772a22d463cef44caa7bd943eff26d"
+        "0xf1c1bcdf800cd074b5987af3602d4d084ca9b584b10e61e3b67667182b17eabb"
      deployerAddress:
+        "eth:0x207E804758e28F2b3fD6E4219671B327100b82f8"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x676A795fe6E43C17c668de16730c3F690FEB7120) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x430d270834512dafe98bf268d6912f12a10c5a6287e7463830a22e4616dd63a0"
+        "0x01d69f591187dbe58c84e701387641109e14feaa0c31fe47b08656d62f764402"
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract AddressManager (eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C) [succinct/SP1Verifier] {
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
      sourceHashes.0:
-        "0x8a1f2f8a442ecce12d0692b2117333692fe151bb272cd1e8b2f92ec437bf8d9c"
+        "0xe1cb8acc21214c3652ccc33caf9aca78a1e818c7cba5652c17c9d1a67bce341b"
      deployerAddress:
+        "eth:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
    }
```

```diff
    contract L1StandardBridge (eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1cd5cb2fa146b2a5dfb07279a52cd93855b268115912df60292b18394cc532e8"
+        "0xd4b757d2c4b36e44a92f7755697b6a3742f20a7eda628679a17ee342311dfd84"
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A) [shared-sp1/SP1Verifier] {
    +++ description: None
      sourceHashes.0:
-        "0x68780a934a8768b2f68bc94eca4854522d61b8d14187d1dd49909153c10066c7"
+        "0x841e49c8753878bb522d9e0f0d5276aa39929d0cb7d6bd23ca0d5032537b8536"
      deployerAddress:
+        "eth:0x9193a78157957F3E03beE50A3E6a51F0f1669E23"
    }
```

```diff
    contract OptimismPortal (eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.1:
-        "0x3a064711ad01291b3644b5f657fd8317cd07f19222c9f216e25557d4d69ea295"
+        "0x770c1a8c93e98473de9ed37ba3472410dcf3c535af1df99255ea85436d42783b"
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract ProxyAdmin (eth:0xca35F8338054739D138884685e08b39EE2217794) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      deployerAddress:
+        "eth:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
    }
```

Generated with discovered.json: 0x4154084cb81734e256f304afcf2132990a5de404

# Diff at Tue, 05 May 2026 17:17:19 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@64b89bcc30a16f751bceb5977051cc87d0d45934 block: 1777038258
- current timestamp: 1778001356

## Description

**Mantle SP1 prover upgrade — moved from a single SP1Verifier to a gateway-based verification system.**
- **OPSuccinctL2OutputOracle** vkey rotation: `aggregationVkey 0x002237... → 0x0006e0a9...` and `rangeVkeyCommitment 0x08666b... → 0x1d1e0ac7...`. New entries added to `programHashes.ts` as `notVerified` (sp1hypercube prover system, exact mantle-xyz/op-succinct tag not yet identified).
- New **SP1VerifierGateway** (`0x3B604117...`) replaces the previous direct SP1Verifier reference. The gateway routes proofs to underlying verifier contracts by program identifier.
- New **SP1Verifier (v6.0.0)** at `0x8a0fd5e8...` and a second SP1Verifier at `0xc3c6dDDA...` registered via the gateway.
- New **SP1VerifierGatewayMultisig** (`0xCafEf00d...`) — Gnosis Safe controlling the gateway's verifier route registry.
- `zkCatalogId` flipped from `sp1turbo` to `sp1hypercube` to reflect the new SP1Verifier v6.0.0 routes wired into the gateway. The legacy sp1turbo verifier (`0x0459d576...`, selector `0xd4e8ecd2`) is still registered in the gateway's `activeVerifiers`, so mantle remains listed in `sp1turbo.tvsProjects` (no `untilTimestamp` set).

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.aggregationVkey:
-        "0x0022379400ea3157fae440ae7a8101e8bb01ca58e6a5f132c66751513aa58f08"
+        "0x0006e0a9f37edc912bb269856518599d61689c78300c23615b2f90868d0181cf"
      values.rangeVkeyCommitment:
-        "0x08666bcf03c2240b14b399040abdc4aa2fe934535315fd3c158f010926d1e4a5"
+        "0x1d1e0ac74bb66ded0388062e779adae47925fd572a49a3424e2684f83d776004"
      values.verifier:
-        "eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
+        "eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e"
    }
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C)
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

## Source code changes

```diff
...0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459.sol} |    0
 ...:0x8a0fd5e825D14368d90Fe68F31fceAe3E17AFc5C.sol | 1429 ++++++++++++++++++++
 ...:0xc3c6dDDAc8829b233Dc6536Ec024775a57b0AF2A.sol | 1427 +++++++++++++++++++
 .../projects/mantle/.flat/SP1VerifierGateway.sol   |  271 ++++
 .../SP1VerifierGatewayMultisig/GnosisSafe.sol      | 1026 ++++++++++++++
 .../GnosisSafeProxy.p.sol                          |   38 +
 6 files changed, 4191 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777038258 (main branch discovery), not current.

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
-        "eth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract MantleTokenProxyAdmin (eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      deployerAddress:
-        "eth:0xc22De539e70144c8D54E5922bF486DE78900Bb9F"
    }
```

```diff
    contract MantleEngineeringMultisig (eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      deployerAddress:
-        "eth:0x34e17BaAdec22651c5d0080042C216cbebe237bE"
    }
```

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      deployerAddress:
-        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract L1MantleToken (eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      deployerAddress:
-        "eth:0xc22De539e70144c8D54E5922bF486DE78900Bb9F"
    }
```

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the batch submitter (Sequencer) address, the L2 gas limit, the unsafe block signer address and the Arsia fee/gas mechanics (base/blob scalars, EIP-1559 params, minimum base fee, DA footprint gas scalar and EIP-7706-style operator fee).
      deployerAddress:
-        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      deployerAddress:
-        "eth:0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8"
    }
```

```diff
    contract TimelockController (eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      deployerAddress:
-        "eth:0x207E804758e28F2b3fD6E4219671B327100b82f8"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
-        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract AddressManager (eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
-        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract L1StandardBridge (eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
-        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract OptimismPortal (eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      deployerAddress:
-        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract ProxyAdmin (eth:0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      deployerAddress:
-        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

Generated with discovered.json: 0x2fdaa22b42ce2471cfb1d76eaa9bc0d5bddf837a

# Diff at Tue, 05 May 2026 10:22:25 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777038258
- current timestamp: 1777038258

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777038258 (main branch discovery), not current.

```diff
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459) {
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
      deployerAddress:
+        "eth:0xBaB2c2aF5b91695e65955DA60d63aD1b2aE81126"
    }
```

```diff
    contract MantleTokenProxyAdmin (eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      deployerAddress:
+        "eth:0xc22De539e70144c8D54E5922bF486DE78900Bb9F"
    }
```

```diff
    contract MantleEngineeringMultisig (eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      deployerAddress:
+        "eth:0x34e17BaAdec22651c5d0080042C216cbebe237bE"
    }
```

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract L1MantleToken (eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      deployerAddress:
+        "eth:0xc22De539e70144c8D54E5922bF486DE78900Bb9F"
    }
```

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the batch submitter (Sequencer) address, the L2 gas limit, the unsafe block signer address and the Arsia fee/gas mechanics (base/blob scalars, EIP-1559 params, minimum base fee, DA footprint gas scalar and EIP-7706-style operator fee).
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      deployerAddress:
+        "eth:0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8"
    }
```

```diff
    contract TimelockController (eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      deployerAddress:
+        "eth:0x207E804758e28F2b3fD6E4219671B327100b82f8"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract AddressManager (eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract L1StandardBridge (eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract OptimismPortal (eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

```diff
    contract ProxyAdmin (eth:0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      deployerAddress:
+        "eth:0x2A2954F3989a83Cc43DD58B0f038D5F276f21333"
    }
```

Generated with discovered.json: 0x374ea1a79e3c9d9cce4f42a0e7bc229ecc004105

# Diff at Fri, 24 Apr 2026 13:45:33 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bbeac755425cc0dab000cb7f8f3fa390682be9b7 block: 1776375430
- current timestamp: 1777038258

## Description

Arsia fee mechanics activated: owner populated the Arsia-era SystemConfig fields that had been zero since the v1.4.0 upgrade. `basefeeScalar` set to 169019, `daFootprintGasScalar` to 400, `eip1559Denominator` to 50, `eip1559Elasticity` to 4, `minBaseFee` to 50 gwei, `operatorFeeScalar` to 100000000. `gasLimit` decreased from 200B (a pre-Arsia placeholder above the 500M cap) to a normal 60M.

OPSuccinctL2OutputOracle rotated SP1 verification keys: `aggregationVkey` → `0x0022379400ea3157...`, `rangeVkeyCommitment` → `0x08666bcf03c2240b...`. Program hashes regenerated from [mantle-xyz/op-succinct@v2.2.0-beta.8](https://github.com/mantle-xyz/op-succinct/tree/v2.2.0-beta.8) (commit `8542b244fac50b3db2cb027c6282b9f42fd81af9`) and added to `programHashes.ts` as `successful`.

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.aggregationVkey:
-        "0x00767dc6943b07bd7c57755dad9156b5e89c23d714f8475d5b7a207f74360654"
+        "0x0022379400ea3157fae440ae7a8101e8bb01ca58e6a5f132c66751513aa58f08"
      values.rangeVkeyCommitment:
-        "0x47fd478c5b2111934c7a233c409f16553d0f67d5701e58fa76c77339764bfd7a"
+        "0x08666bcf03c2240b14b399040abdc4aa2fe934535315fd3c158f010926d1e4a5"
    }
```

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the batch submitter (Sequencer) address, the L2 gas limit, the unsafe block signer address and the Arsia fee/gas mechanics (base/blob scalars, EIP-1559 params, minimum base fee, DA footprint gas scalar and EIP-7706-style operator fee).
      values.basefeeScalar:
-        0
+        169019
      values.daFootprintGasScalar:
-        0
+        400
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
-        0
+        50
      values.eip1559Elasticity:
-        0
+        4
+++ description: Gas limit for blocks on L2. Future `setGasLimit` calls are bounded by `maximumGasLimit()` (500,000,000 in this implementation); the currently stored value is a pre-Arsia configuration above that bound and is retained as-is in storage.
+++ severity: LOW
      values.gasLimit:
-        200000000000
+        60000000
      values.minBaseFee:
-        0
+        50000000000
      values.operatorFeeScalar:
-        0
+        100000000
    }
```

Generated with discovered.json: 0x73f9634ad29a5b09ba32aa344b854881e170810c

# Diff at Thu, 16 Apr 2026 21:38:17 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@dbe59fab54b844bd6d80a91ca8129ddbc1292028 block: 1769533383
- current timestamp: 1776375430

## Description

SystemConfig upgraded to v1.4.0 (Arsia upgrade), new implementation at `0x9CA047689261E35c9e507b1BB0B7443C2A436310` ([diff](https://disco.l2beat.com/diff/eth:0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3/eth:0x9CA047689261E35c9e507b1BB0B7443C2A436310)). The owner (MantleSecurityMultisig) keeps `onlyOwner` control but the setter surface changes significantly:

- Removed `setPreconfer`, `setBatchInbox`, and the `preconfer` / `batchInbox` storage fields. The shape is moved to a new dedicated `opstack/SystemConfig_v1_4_0_mantle` template (restricted by `validAddresses` to the Mantle SystemConfig proxy) so the owner-permission description matches the actual v1.4.0 setter surface instead of the shared template's stale "preconfer/batch submitter" wording.
- Added separate base/blob fee scalars via `setGasConfigArsia(basefeeScalar, blobbasefeeScalar)`; the legacy `setGasConfig(overhead, scalar)` is still callable and marked deprecated.
- Added `setEIP1559Params(denominator, elasticity)`, `setMinBaseFee`, `setDAFootprintGasScalar`, `setBaseFee`, and an EIP-7706-style `setOperatorFeeScalars(operatorFeeScalar, operatorFeeConstant)`.
- Added `maximumGasLimit()` pure getter returning `500_000_000`. The currently stored `gasLimit` is `200_000_000_000` — i.e. 400× the new cap — and is retained as-is in storage (the cap is enforced on `initialize` and `setGasLimit`, not on existing storage). As a consequence, any future owner-initiated `setGasLimit` call must reduce the limit to `≤ 500_000_000`; raising it back above that ceiling would require another implementation upgrade. `batcherHash` now returns a raw `bytes32` from the new ABI (the template's view override casts it back to an address).

The new Arsia-era fields (`basefeeScalar`, `blobbasefeeScalar`, `daFootprintGasScalar`, `eip1559Denominator`, `eip1559Elasticity`, `minBaseFee`, `operatorFeeConstant`, `operatorFeeScalar`) all initialize to zero, so the new fee mechanics are not yet activated onchain. The legacy `baseFee`, `overhead`, `scalar`, and `resourceConfig` values remain populated as before. `sequencerInbox` is still derived by the template from `batcherHash` and continues to track the same batch inbox address.

OPSuccinctL2OutputOracle rotated its SP1 verification keys (`aggregationVkey` `0x00767dc6...`, `rangeVkeyCommitment` `0x47fd478c...`) and the `rollupConfigHash`. The Mantle team confirmed the ELFs were produced from [mantle-xyz/op-succinct@v2.2.0-beta.5](https://github.com/mantle-xyz/op-succinct/tree/v2.2.0-beta.5) (commit `c269e9b792d762889f869c4526bba1bfe016036e`), and that the EigenDA code path has been removed entirely in the Arsia build — `programs/range/eigenda/` and the `EIGENDA_RANGE_ELF_EMBEDDED` constant are gone, only `programs/range/ethereum/` remains. The entries in `programHashes.ts` are labeled `OP_SUCCINCT_AGG_BLOBS` / `OP_SUCCINCT_RANGE_BLOBS` with `programUrl` and `verificationSteps` pinned to the `v2.2.0-beta.5` tag.

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.aggregationVkey:
-        "0x006110a295396036ad8df48c333e2b99b11624799138fbc18e10181551e29eb1"
+        "0x00767dc6943b07bd7c57755dad9156b5e89c23d714f8475d5b7a207f74360654"
      values.rangeVkeyCommitment:
-        "0x05044f60230e1ea664a43fa92e27735e3bbc97736c2e7ab961a5115a732a6da5"
+        "0x47fd478c5b2111934c7a233c409f16553d0f67d5701e58fa76c77339764bfd7a"
      values.rollupConfigHash:
-        "0x7e7ac4e2e568c2b6cc18427820fa07f8d1e1bd2c360058db04b1bf4b7e775bcd"
+        "0x6681c11eccf96068a081bbb888fd64ce72aa83bd1ccda5bbb53b4c43368cf87f"
    }
```

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the batch submitter (Sequencer) address, the L2 gas limit, the unsafe block signer address and the Arsia fee/gas mechanics (base/blob scalars, EIP-1559 params, minimum base fee, DA footprint gas scalar and EIP-7706-style operator fee).
      template:
-        "opstack/SystemConfig"
+        "opstack/SystemConfig_v1_4_0_mantle"
      sourceHashes.1:
-        "0xb2a3bda11c08328ecb46ec5789f3264be5d816bc218a5024a4cafd1c59017160"
+        "0x7ccc5496582a9154f67199e39a3b2e8f330f1acf0fe0b80d8f151067e7e9fa14"
      description:
-        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
+        "Contains configuration parameters such as the batch submitter (Sequencer) address, the L2 gas limit, the unsafe block signer address and the Arsia fee/gas mechanics (base/blob scalars, EIP-1559 params, minimum base fee, DA footprint gas scalar and EIP-7706-style operator fee)."
      values.$implementation:
-        "eth:0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3"
+        "eth:0x9CA047689261E35c9e507b1BB0B7443C2A436310"
      values.$pastUpgrades.1:
+        ["2026-04-16T06:58:35.000Z","0xa9f65671c6b80206db6f058626a8702cf9171dc5d5ab7e382bf124d2b0e1e55a",["eth:0x9CA047689261E35c9e507b1BB0B7443C2A436310"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "1.3.0"
+        "1.4.0"
      values.basefeeScalar:
+        0
      values.blobbasefeeScalar:
+        0
      values.daFootprintGasScalar:
+        0
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
+        0
      values.eip1559Elasticity:
+        0
      values.maximumGasLimit:
+        500000000
      values.minBaseFee:
+        0
      values.operatorFeeConstant:
+        0
      values.operatorFeeScalar:
+        0
      fieldMeta.gasLimit.description:
-        "Gas limit for blocks on L2."
+        "Gas limit for blocks on L2. Future `setGasLimit` calls are bounded by `maximumGasLimit()` (500,000,000 in this implementation); the currently stored value is a pre-Arsia configuration above that bound and is retained as-is in storage."
      implementationNames.eth:0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3:
-        "SystemConfig"
      implementationNames.eth:0x9CA047689261E35c9e507b1BB0B7443C2A436310:
+        "SystemConfig"
    }
```

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
+        "it can update the batch submitter (Sequencer) address, the unsafe block signer, the L2 gas limit (bounded by `maximumGasLimit()`), the resource metering config, and all fee/gas parameters: legacy `setGasConfig(overhead, scalar)`, Arsia `setGasConfigArsia(basefeeScalar, blobbasefeeScalar)`, `setBaseFee`, `setEIP1559Params`, `setMinBaseFee`, `setDAFootprintGasScalar` and `setOperatorFeeScalars`."
    }
```

## Source code changes

```diff
.../SystemConfig/SystemConfig.sol                  | 220 +++++++++++++++++----
 1 file changed, 181 insertions(+), 39 deletions(-)
```

Generated with discovered.json: 0x9dc37b6c07b7d4b61f985c2d68acbcc7658cf044

# Diff at Tue, 27 Jan 2026 17:04:07 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@01c924f177b66fde012756076e94adb03520b757 block: 1769003954
- current timestamp: 1769533383

## Description

OPSuccinctL2OutputOracle updated rangeVkeyCommitment verification key (0x5d15e8...→0x05044f...). This is a hotfix addressing an issue where Mantle logic in revm was inconsistent with geth, which prevented the generation of the corresponding ZKP.

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.rangeVkeyCommitment:
-        "0x5d15e85151cc8f4b68d2721f675b0b8665a7a2752fa34ff935d5adbc3c8acab8"
+        "0x05044f60230e1ea664a43fa92e27735e3bbc97736c2e7ab961a5115a732a6da5"
    }
```

Generated with discovered.json: 0xa23e05c2eddefae498d0ca9719e9727aeb8bcc0a

# Diff at Wed, 21 Jan 2026 14:00:22 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@244fb212545a72797e49afed711b24371c1ca962 block: 1767784170
- current timestamp: 1769003954

## Description

Mantle enables Ethereum blobs for data availability alongside EigenDA. The SystemConfig now shows `isUsingEigenDA: false` and `isSequencerSendingBlobTx: true`, but the system can still post to EigenDA offchain via Hydro. Trust assumptions remain unchanged as there is no onchain EigenDA verifier. MantleSecurityMultisig membership updated (added 1 member, threshold now 6 of 14).

## Watched changes

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSequencerSendingBlobTx:
-        false
+        true
      values.opStackDA.isUsingEigenDA:
-        "v1"
+        false
    }
```

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      values.$members.0:
+        "eth:0xc77E153e3c7ab09e9216a21Bd3fa2e1f4C24118D"
      values.$members.1:
-        "eth:0x61Af7a48B0EeA8481E5A055A35f829d0e8505fE3"
+        "eth:0xA081e53597173e4e405Ef907C630585c22ef089b"
      values.$members.7:
-        "eth:0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8"
+        "eth:0xE6a04E34D329f912Aca478Df7FDbe378E30eb0E5"
      values.$members.12:
-        "eth:0x915dc866e2e5E64f912A5ac1D40E3be4597F172a"
+        "eth:0x63a7E8AbD9A3771aF5ac0bfdef04769C2f9e2916"
      values.multisigThreshold:
-        "6 of 13 (46%)"
+        "6 of 14 (43%)"
    }
```

Generated with discovered.json: 0x9f2b13bc8b90e365efde11f69335814506700cfe

# Diff at Wed, 07 Jan 2026 11:10:54 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@98b29f6430b562580d721906ef9f802bee4ea145 block: 1760971761
- current timestamp: 1767784170

## Description

SP1 verifier rotation: the verifier contract changed from the gateway pattern (SP1VerifierGateway routing to SP1Verifier) to a direct SP1Verifier contract. The new verifier has updated verification keys (aggregationVkey, rangeVkeyCommitment, rollupConfigHash). SP1 version remains v5.0.0.

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.aggregationVkey:
-        "0x00bca7947ba758bd6f539f480c6d983cca4bd4387a411a41a71fb953d5df3de7"
+        "0x006110a295396036ad8df48c333e2b99b11624799138fbc18e10181551e29eb1"
      values.rangeVkeyCommitment:
-        "0x2d0dcc4f4a5e59b80239c28a3fb68ab63b8eaf6f132239e95f927da9046f4256"
+        "0x5d15e85151cc8f4b68d2721f675b0b8665a7a2752fa34ff935d5adbc3c8acab8"
      values.rollupConfigHash:
-        "0x46fed49cbaf7272fb44cbd470ac7ee460d5e3b22eed239059bbbf4b356351792"
+        "0x7e7ac4e2e568c2b6cc18427820fa07f8d1e1bd2c360058db04b1bf4b7e775bcd"
      values.verifier:
-        "eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B"
+        "eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459"
    }
```

```diff
-   Status: DELETED
    contract SP1VerifierGateway (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
-   Status: DELETED
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x0459d576A6223fEeA177Fb3DF53C9c77BF84C459)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

## Source code changes

```diff
.../{.flat@1760971761 => .flat}/SP1Verifier.sol    | 1792 ++++++++++++++------
 .../SP1VerifierGateway.sol => /dev/null            |  231 ---
 .../GnosisSafe.sol => /dev/null                    |  953 -----------
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 4 files changed, 1293 insertions(+), 1718 deletions(-)
```

Generated with discovered.json: 0xdd434033774a7264fc3a0bf2d0b0c3deb98dd9cb

# Diff at Thu, 02 Oct 2025 12:00:27 GMT:

- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@2339b21fd06a7b8f8e031bb84af10cd0096cf422 block: 1758705864
- current timestamp: 1758705864

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758705864 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
-        true
+        "v1"
    }
```

Generated with discovered.json: 0x63eb8f47e46ba88d54d2631e302d439837b30088

# Diff at Wed, 24 Sep 2025 09:25:43 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@057753e0fc174dd2853a04bcf79bde0ce8ba0aa3 block: 1758123938
- current timestamp: 1758705864

## Description

Execution delay changed from 7 days to 12 hours. It's the same value for optimistic or non-optimistic mode, so when optimistic mode is enabled this parameter should be updated (e.g., back to 7 days).

## Watched changes

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      values.FINALIZATION_PERIOD_SECONDS:
-        604800
+        43200
      values.finalizationPeriodSeconds:
-        604800
+        43200
    }
```

Generated with discovered.json: 0xd8173f86001f02e42df9db8016876e69033a10a6

# Diff at Wed, 17 Sep 2025 15:47:02 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@7dc97cff69f1ac401ab0db199fdc0a960c0b7fe1 block: 1756300390
- current timestamp: 1758123938

## Description

OPSuccinctL2OutputOracle - completely different contract
(https://disco.l2beat.com/diff/eth:0xD1230865641561653406906Fb08873F011c19080/eth:0x4059509fFb703B048D1e9Ce3118F90E759076f50)
better compared with Phala which is standard OPSuccinct
(https://disco.l2beat.com/diff/eth:0x9d843e5b627759e8aB2Db5B95cCA1e5BB91F1174/eth:0x4059509fFb703B048D1e9Ce3118F90E759076f50)

## Watched changes

```diff
    contract MantleEngineeringMultisig (eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","role":".CHALLENGER"}
    }
```

```diff
    contract OPSuccinctL2OutputOracle (eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function.
      name:
-        "L2OutputOracle"
+        "OPSuccinctL2OutputOracle"
      template:
-        "opstack/L2OutputOracle"
+        "succinct/OPSuccinct/OPSuccinctL2OutputOracle_mantle"
      sourceHashes.1:
-        "0x45368d302fba850124115aa8ee67238f47d47d89c2b1b8c5dfd39818369e6cea"
+        "0xdd58c04f5920f546ba5a9bc5b046cdae6bf42acb819e90e2f66e10cc81afbc9f"
      description:
-        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."
+        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. The SuccinctL2OutputOracle modifies the L2OutputOracle to support whenNotOptimistic mode, in which a validity proof can be passed as input argument to the proposeL2Output function."
      values.$implementation:
-        "eth:0xD1230865641561653406906Fb08873F011c19080"
+        "eth:0x4059509fFb703B048D1e9Ce3118F90E759076f50"
      values.$pastUpgrades.1:
+        ["2025-09-16T06:46:47.000Z","0xf9fc68effd8cbd421d25e87a357757fe6710c6c9c0d9c5270d2af5a37f675259",["eth:0x4059509fFb703B048D1e9Ce3118F90E759076f50"]]
      values.$upgradeCount:
-        1
+        2
      values.deletedOutputs:
-        []
      values.PROPOSER:
-        "eth:0x6667961f5e9C98A76a48767522150889703Ed77D"
+        "eth:0x0000000000000000000000000000000000000000"
      values.version:
-        "1.3.0"
+        "2.0.1"
      values.additionalProposers:
+        []
      values.aggregationVkey:
+        "0x00bca7947ba758bd6f539f480c6d983cca4bd4387a411a41a71fb953d5df3de7"
      values.challenger:
+        "eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
      values.finalizationPeriodSeconds:
+        604800
      values.initializerVersion:
+        3
      values.initialProposer:
+        "eth:0x6667961f5e9c98a76a48767522150889703ed77d"
      values.l2BlockTime:
+        2
      values.optimisticMode:
+        false
      values.owner:
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      values.proposer:
+        "eth:0x0000000000000000000000000000000000000000"
      values.rangeVkeyCommitment:
+        "0x2d0dcc4f4a5e59b80239c28a3fb68ab63b8eaf6f132239e95f927da9046f4256"
      values.rollupConfigHash:
+        "0x46fed49cbaf7272fb44cbd470ac7ee460d5e3b22eed239059bbbf4b356351792"
      values.submissionInterval:
+        1800
      values.verifier:
+        "eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B"
      fieldMeta:
-        {"FINALIZATION_PERIOD_SECONDS":{"description":"Challenge period (Number of seconds until a state root is finalized)."},"proposer":{"severity":"HIGH"},"challenger":{"severity":"HIGH"},"deletedOutputs":{"severity":"HIGH"}}
      implementationNames.eth:0xD1230865641561653406906Fb08873F011c19080:
-        "L2OutputOracle"
      implementationNames.eth:0x4059509fFb703B048D1e9Ce3118F90E759076f50:
+        "OPSuccinctL2OutputOracle"
      category:
-        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract MantleSecurityMultisig (eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","description":"can toggle between the optimistic mode and not optimistic (ZK) mode.","role":".owner"}
    }
```

```diff
    EOA  (eth:0x6667961f5e9C98A76a48767522150889703Ed77D) {
    +++ description: None
      receivedPermissions.0.role:
-        ".PROPOSER"
+        ".initialProposer"
    }
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B)
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5)
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878)
    +++ description: None
```

## Source code changes

```diff
.../L2OutputOracle/L2OutputOracle.sol => /dev/null |  839 ---------------
 .../OPSuccinctL2OutputOracle.sol                   | 1093 ++++++++++++++++++++
 .../OPSuccinctL2OutputOracle}/Proxy.p.sol          |    0
 .../src/projects/mantle/.flat/SP1Verifier.sol      |  602 +++++++++++
 .../projects/mantle/.flat/SP1VerifierGateway.sol   |  231 +++++
 .../SP1VerifierGatewayMultisig/GnosisSafe.sol      |  953 +++++++++++++++++
 .../GnosisSafeProxy.p.sol                          |   35 +
 7 files changed, 2914 insertions(+), 839 deletions(-)
```

Generated with discovered.json: 0x1cb35d4a4ca414aac5c59acf0e3f4527397ab466

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x13dd120b803557112b72a1dc84cabe8d90f2c3c2

# Diff at Mon, 14 Jul 2025 12:45:24 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22273219
- current block number: 22273219

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22273219 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    EOA  (0x00da2F87c56C3a19BD863613995705095F55b524) {
    +++ description: None
      address:
-        "0x00da2F87c56C3a19BD863613995705095F55b524"
+        "eth:0x00da2F87c56C3a19BD863613995705095F55b524"
    }
```

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      address:
-        "0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
+        "eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
      values.owner:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      implementationNames.0x0cac2B1a172ac24012621101634DD5ABD6399ADd:
-        "ProxyAdmin"
      implementationNames.eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x207E804758e28F2b3fD6E4219671B327100b82f8) {
    +++ description: None
      address:
-        "0x207E804758e28F2b3fD6E4219671B327100b82f8"
+        "eth:0x207E804758e28F2b3fD6E4219671B327100b82f8"
    }
```

```diff
    EOA  (0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749) {
    +++ description: None
      address:
-        "0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749"
+        "eth:0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749"
    }
```

```diff
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      address:
-        "0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
+        "eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xC37642355c18ec9c3b3268AAC67e33516aa115eb"
+        "eth:0xC37642355c18ec9c3b3268AAC67e33516aa115eb"
      values.$members.1:
-        "0x207E804758e28F2b3fD6E4219671B327100b82f8"
+        "eth:0x207E804758e28F2b3fD6E4219671B327100b82f8"
      values.$members.2:
-        "0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317"
+        "eth:0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317"
      values.$members.3:
-        "0x00da2F87c56C3a19BD863613995705095F55b524"
+        "eth:0x00da2F87c56C3a19BD863613995705095F55b524"
      values.$members.4:
-        "0xbE73dea9c8DcDdB6b03F7e5797b85982065fe34e"
+        "eth:0xbE73dea9c8DcDdB6b03F7e5797b85982065fe34e"
      values.$members.5:
-        "0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8"
+        "eth:0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8"
      values.$members.6:
-        "0x915dc866e2e5E64f912A5ac1D40E3be4597F172a"
+        "eth:0x915dc866e2e5E64f912A5ac1D40E3be4597F172a"
      implementationNames.0x2F44BD2a54aC3fB20cd7783cF94334069641daC9:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x3000BE80ad204D327990eB403654aCd1Eaa8eCeb) {
    +++ description: None
      address:
-        "0x3000BE80ad204D327990eB403654aCd1Eaa8eCeb"
+        "eth:0x3000BE80ad204D327990eB403654aCd1Eaa8eCeb"
    }
```

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
+        "eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      values.$admin:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      values.$implementation:
-        "0xD1230865641561653406906Fb08873F011c19080"
+        "eth:0xD1230865641561653406906Fb08873F011c19080"
      values.$pastUpgrades.0.2.0:
-        "0xD1230865641561653406906Fb08873F011c19080"
+        "eth:0xD1230865641561653406906Fb08873F011c19080"
      values.CHALLENGER:
-        "0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
+        "eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
      values.PROPOSER:
-        "0x6667961f5e9C98A76a48767522150889703Ed77D"
+        "eth:0x6667961f5e9C98A76a48767522150889703Ed77D"
      implementationNames.0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481:
-        "Proxy"
      implementationNames.0xD1230865641561653406906Fb08873F011c19080:
-        "L2OutputOracle"
      implementationNames.eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481:
+        "Proxy"
      implementationNames.eth:0xD1230865641561653406906Fb08873F011c19080:
+        "L2OutputOracle"
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      address:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
+        "eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      values.$admin:
-        "0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
+        "eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
      values.$implementation:
-        "0xCd368c1d80120b0Dd92447c87eB570154f8e685c"
+        "eth:0xCd368c1d80120b0Dd92447c87eB570154f8e685c"
      values.$pastUpgrades.0.2.0:
-        "0xCd368c1d80120b0Dd92447c87eB570154f8e685c"
+        "eth:0xCd368c1d80120b0Dd92447c87eB570154f8e685c"
      values.owner:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      implementationNames.0x3c3a81e81dc49A522A592e7622A7E711c06bf354:
-        "TransparentUpgradeableProxy"
      implementationNames.0xCd368c1d80120b0Dd92447c87eB570154f8e685c:
-        "L1MantleToken"
      implementationNames.eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xCd368c1d80120b0Dd92447c87eB570154f8e685c:
+        "L1MantleToken"
    }
```

```diff
    EOA  (0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8) {
    +++ description: None
      address:
-        "0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8"
+        "eth:0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8"
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      values.$admin:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      values.$implementation:
-        "0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3"
+        "eth:0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3"
      values.$pastUpgrades.0.2.0:
-        "0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3"
+        "eth:0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3"
      values.batcherHash:
-        "0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749"
+        "eth:0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749"
      values.owner:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      values.sequencerInbox:
-        "0xFFEEDDCcBbAA0000000000000000000000000000"
+        "eth:0xFFEEDDCcBbAA0000000000000000000000000000"
      values.unsafeBlockSigner:
-        "0xAAC979CBeE00C75C35DE9a2635d8B75940F466dc"
+        "eth:0xAAC979CBeE00C75C35DE9a2635d8B75940F466dc"
      implementationNames.0x427Ea0710FA5252057F0D88274f7aeb308386cAf:
-        "Proxy"
      implementationNames.0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3:
-        "SystemConfig"
      implementationNames.eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf:
+        "Proxy"
      implementationNames.eth:0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3:
+        "SystemConfig"
    }
```

```diff
    EOA  (0x4A42577Bf6e51127c490F3639F5c8B90Ec53f5B1) {
    +++ description: None
      address:
-        "0x4A42577Bf6e51127c490F3639F5c8B90Ec53f5B1"
+        "eth:0x4A42577Bf6e51127c490F3639F5c8B90Ec53f5B1"
    }
```

```diff
    EOA  (0x4b6CFecA60f8BDF8AbCEE10f033f17cb2a928498) {
    +++ description: None
      address:
-        "0x4b6CFecA60f8BDF8AbCEE10f033f17cb2a928498"
+        "eth:0x4b6CFecA60f8BDF8AbCEE10f033f17cb2a928498"
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      address:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xf73546Da2F971bD0Ed1b3c5F9C01092180Db5089"
+        "eth:0xf73546Da2F971bD0Ed1b3c5F9C01092180Db5089"
      values.$members.1:
-        "0x61Af7a48B0EeA8481E5A055A35f829d0e8505fE3"
+        "eth:0x61Af7a48B0EeA8481E5A055A35f829d0e8505fE3"
      values.$members.2:
-        "0x50dCf0B40E593301aA75DcB54f36f379607595CE"
+        "eth:0x50dCf0B40E593301aA75DcB54f36f379607595CE"
      values.$members.3:
-        "0xA3C8f55BE8aF7402d5192b343E8BfE4BB9795C2F"
+        "eth:0xA3C8f55BE8aF7402d5192b343E8BfE4BB9795C2F"
      values.$members.4:
-        "0xdC3644e172813ADbF6D130262e2416975Ac48Af3"
+        "eth:0xdC3644e172813ADbF6D130262e2416975Ac48Af3"
      values.$members.5:
-        "0x4A42577Bf6e51127c490F3639F5c8B90Ec53f5B1"
+        "eth:0x4A42577Bf6e51127c490F3639F5c8B90Ec53f5B1"
      values.$members.6:
-        "0x4b6CFecA60f8BDF8AbCEE10f033f17cb2a928498"
+        "eth:0x4b6CFecA60f8BDF8AbCEE10f033f17cb2a928498"
      values.$members.7:
-        "0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8"
+        "eth:0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8"
      values.$members.8:
-        "0xf5b16239f88B54894e03e0293d3d7FDdEb9f9070"
+        "eth:0xf5b16239f88B54894e03e0293d3d7FDdEb9f9070"
      values.$members.9:
-        "0xe75D7324d6BC4E70A200c5E268160332F43b2d2B"
+        "eth:0xe75D7324d6BC4E70A200c5E268160332F43b2d2B"
      values.$members.10:
-        "0x3000BE80ad204D327990eB403654aCd1Eaa8eCeb"
+        "eth:0x3000BE80ad204D327990eB403654aCd1Eaa8eCeb"
      values.$members.11:
-        "0xc4143711aA5bd6d37F1b0A690120AA5859e32A93"
+        "eth:0xc4143711aA5bd6d37F1b0A690120AA5859e32A93"
      values.$members.12:
-        "0x915dc866e2e5E64f912A5ac1D40E3be4597F172a"
+        "eth:0x915dc866e2e5E64f912A5ac1D40E3be4597F172a"
      implementationNames.0x4e59e778a0fb77fBb305637435C62FaeD9aED40f:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x50dCf0B40E593301aA75DcB54f36f379607595CE) {
    +++ description: None
      address:
-        "0x50dCf0B40E593301aA75DcB54f36f379607595CE"
+        "eth:0x50dCf0B40E593301aA75DcB54f36f379607595CE"
    }
```

```diff
    EOA  (0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317) {
    +++ description: None
      address:
-        "0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317"
+        "eth:0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317"
    }
```

```diff
    EOA  (0x61Af7a48B0EeA8481E5A055A35f829d0e8505fE3) {
    +++ description: None
      address:
-        "0x61Af7a48B0EeA8481E5A055A35f829d0e8505fE3"
+        "eth:0x61Af7a48B0EeA8481E5A055A35f829d0e8505fE3"
    }
```

```diff
    contract TimelockController (0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      address:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.1:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      values.accessControl.PROPOSER_ROLE.members.0:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      values.accessControl.CANCELLER_ROLE.members.0:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      values.Canceller.0:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      values.defaultAdminAC.0:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      values.defaultAdminAC.1:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      values.Executor.0:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      values.Proposer.0:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      implementationNames.0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F:
-        "TimelockController"
      implementationNames.eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F:
+        "TimelockController"
    }
```

```diff
    EOA  (0x6667961f5e9C98A76a48767522150889703Ed77D) {
    +++ description: None
      address:
-        "0x6667961f5e9C98A76a48767522150889703Ed77D"
+        "eth:0x6667961f5e9C98A76a48767522150889703Ed77D"
    }
```

```diff
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x676A795fe6E43C17c668de16730c3F690FEB7120"
+        "eth:0x676A795fe6E43C17c668de16730c3F690FEB7120"
      values.$admin:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      values.$implementation:
-        "0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308"
+        "eth:0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308"
      values.$pastUpgrades.0.2.0:
-        "0x4692363048d0F32a2dE7816860D48fff0c61B24B"
+        "eth:0x4692363048d0F32a2dE7816860D48fff0c61B24B"
      values.$pastUpgrades.1.2.0:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.$pastUpgrades.2.2.0:
-        "0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308"
+        "eth:0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308"
      values.L1_MNT_ADDRESS:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
+        "eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.PORTAL:
-        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
+        "eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      values.ResolvedDelegateProxy_addressManager:
-        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
+        "eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      implementationNames.0x676A795fe6E43C17c668de16730c3F690FEB7120:
-        "Lib_ResolvedDelegateProxy"
      implementationNames.0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x676A795fe6E43C17c668de16730c3F690FEB7120:
+        "Lib_ResolvedDelegateProxy"
      implementationNames.eth:0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
+        "eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      values.owner:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      implementationNames.0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42:
-        "Lib_AddressManager"
      implementationNames.eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42:
+        "Lib_AddressManager"
    }
```

```diff
    EOA  (0x915dc866e2e5E64f912A5ac1D40E3be4597F172a) {
    +++ description: None
      address:
-        "0x915dc866e2e5E64f912A5ac1D40E3be4597F172a"
+        "eth:0x915dc866e2e5E64f912A5ac1D40E3be4597F172a"
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
+        "eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      values.$admin:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      values.$implementation:
-        "0xb4133552BA49dFb60DA6eb5cA0102d0f94ce071f"
+        "eth:0xb4133552BA49dFb60DA6eb5cA0102d0f94ce071f"
      values.L1_MNT_ADDRESS:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
+        "eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x676A795fe6E43C17c668de16730c3F690FEB7120"
+        "eth:0x676A795fe6E43C17c668de16730c3F690FEB7120"
      values.MESSENGER:
-        "0x676A795fe6E43C17c668de16730c3F690FEB7120"
+        "eth:0x676A795fe6E43C17c668de16730c3F690FEB7120"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      implementationNames.0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012:
-        "L1ChugSplashProxy"
      implementationNames.0xb4133552BA49dFb60DA6eb5cA0102d0f94ce071f:
-        "L1StandardBridge"
      implementationNames.eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xb4133552BA49dFb60DA6eb5cA0102d0f94ce071f:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0xA3C8f55BE8aF7402d5192b343E8BfE4BB9795C2F) {
    +++ description: None
      address:
-        "0xA3C8f55BE8aF7402d5192b343E8BfE4BB9795C2F"
+        "eth:0xA3C8f55BE8aF7402d5192b343E8BfE4BB9795C2F"
    }
```

```diff
    EOA  (0xAAC979CBeE00C75C35DE9a2635d8B75940F466dc) {
    +++ description: None
      address:
-        "0xAAC979CBeE00C75C35DE9a2635d8B75940F466dc"
+        "eth:0xAAC979CBeE00C75C35DE9a2635d8B75940F466dc"
    }
```

```diff
    EOA  (0xbE73dea9c8DcDdB6b03F7e5797b85982065fe34e) {
    +++ description: None
      address:
-        "0xbE73dea9c8DcDdB6b03F7e5797b85982065fe34e"
+        "eth:0xbE73dea9c8DcDdB6b03F7e5797b85982065fe34e"
    }
```

```diff
    EOA  (0xC37642355c18ec9c3b3268AAC67e33516aa115eb) {
    +++ description: None
      address:
-        "0xC37642355c18ec9c3b3268AAC67e33516aa115eb"
+        "eth:0xC37642355c18ec9c3b3268AAC67e33516aa115eb"
    }
```

```diff
    EOA  (0xc4143711aA5bd6d37F1b0A690120AA5859e32A93) {
    +++ description: None
      address:
-        "0xc4143711aA5bd6d37F1b0A690120AA5859e32A93"
+        "eth:0xc4143711aA5bd6d37F1b0A690120AA5859e32A93"
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
+        "eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      values.$admin:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      values.$implementation:
-        "0xe1399f54ba2597b4EaDA9E3450c34D393fb131A7"
+        "eth:0xe1399f54ba2597b4EaDA9E3450c34D393fb131A7"
      values.$pastUpgrades.0.2.0:
-        "0xe1399f54ba2597b4EaDA9E3450c34D393fb131A7"
+        "eth:0xe1399f54ba2597b4EaDA9E3450c34D393fb131A7"
      values.GUARDIAN:
-        "0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
+        "eth:0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
      values.L1_MNT_ADDRESS:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
+        "eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      values.L2_ORACLE:
-        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
+        "eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.SYSTEM_CONFIG:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      implementationNames.0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb:
-        "Proxy"
      implementationNames.0xe1399f54ba2597b4EaDA9E3450c34D393fb131A7:
-        "OptimismPortal"
      implementationNames.eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb:
+        "Proxy"
      implementationNames.eth:0xe1399f54ba2597b4EaDA9E3450c34D393fb131A7:
+        "OptimismPortal"
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      address:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      values.addressManager:
-        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
+        "eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      values.owner:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "eth:0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      implementationNames.0xca35F8338054739D138884685e08b39EE2217794:
-        "ProxyAdmin"
      implementationNames.eth:0xca35F8338054739D138884685e08b39EE2217794:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0xdC3644e172813ADbF6D130262e2416975Ac48Af3) {
    +++ description: None
      address:
-        "0xdC3644e172813ADbF6D130262e2416975Ac48Af3"
+        "eth:0xdC3644e172813ADbF6D130262e2416975Ac48Af3"
    }
```

```diff
    EOA  (0xe75D7324d6BC4E70A200c5E268160332F43b2d2B) {
    +++ description: None
      address:
-        "0xe75D7324d6BC4E70A200c5E268160332F43b2d2B"
+        "eth:0xe75D7324d6BC4E70A200c5E268160332F43b2d2B"
    }
```

```diff
    EOA  (0xf5b16239f88B54894e03e0293d3d7FDdEb9f9070) {
    +++ description: None
      address:
-        "0xf5b16239f88B54894e03e0293d3d7FDdEb9f9070"
+        "eth:0xf5b16239f88B54894e03e0293d3d7FDdEb9f9070"
    }
```

```diff
    EOA  (0xf73546Da2F971bD0Ed1b3c5F9C01092180Db5089) {
    +++ description: None
      address:
-        "0xf73546Da2F971bD0Ed1b3c5F9C01092180Db5089"
+        "eth:0xf73546Da2F971bD0Ed1b3c5F9C01092180Db5089"
    }
```

```diff
    EOA  (0xFFEEDDCcBbAA0000000000000000000000000000) {
    +++ description: None
      address:
-        "0xFFEEDDCcBbAA0000000000000000000000000000"
+        "eth:0xFFEEDDCcBbAA0000000000000000000000000000"
    }
```

```diff
+   Status: CREATED
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354)
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract TimelockController (0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F)
    +++ description: A timelock with access control. The current minimum delay is 1d.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794)
    +++ description: None
```

Generated with discovered.json: 0x5f8bfcb7543ffa28f12259565d47b15b610d1e79

# Diff at Fri, 04 Jul 2025 12:19:08 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22273219
- current block number: 22273219

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22273219 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
+        "eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
    }
```

```diff
    EOA  (0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
    }
```

```diff
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
+        "eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      receivedPermissions.1.from:
-        "ethereum:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
+        "eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.1.from:
-        "ethereum:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.2.from:
-        "ethereum:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.3.from:
-        "ethereum:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.4.from:
-        "ethereum:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.5.from:
-        "ethereum:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.6.via.0.address:
-        "ethereum:0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.6.from:
-        "ethereum:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
+        "eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      receivedPermissions.7.via.0.address:
-        "ethereum:0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.7.from:
-        "ethereum:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
+        "eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      receivedPermissions.8.via.1.address:
-        "ethereum:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
+        "eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
      receivedPermissions.8.from:
-        "ethereum:0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
+        "eth:0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      receivedPermissions.9.via.0.address:
-        "ethereum:0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.9.from:
-        "ethereum:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.10.via.0.address:
-        "ethereum:0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.10.from:
-        "ethereum:0x676A795fe6E43C17c668de16730c3F690FEB7120"
+        "eth:0x676A795fe6E43C17c668de16730c3F690FEB7120"
      receivedPermissions.11.via.0.address:
-        "ethereum:0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.11.from:
-        "ethereum:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
+        "eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      receivedPermissions.12.via.0.address:
-        "ethereum:0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.12.from:
-        "ethereum:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
+        "eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      directlyReceivedPermissions.1.from:
-        "ethereum:0xca35F8338054739D138884685e08b39EE2217794"
+        "eth:0xca35F8338054739D138884685e08b39EE2217794"
    }
```

```diff
    contract TimelockController (0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      directlyReceivedPermissions.0.from:
-        "ethereum:0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
+        "eth:0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "eth:0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
    }
```

```diff
    EOA  (0x6667961f5e9C98A76a48767522150889703Ed77D) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
+        "eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
+        "eth:0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
+        "eth:0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "eth:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x676A795fe6E43C17c668de16730c3F690FEB7120"
+        "eth:0x676A795fe6E43C17c668de16730c3F690FEB7120"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
+        "eth:0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
+        "eth:0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
    }
```

Generated with discovered.json: 0x82547ad56d8b7b878840e1db8c8650a8d8c4f43c

# Diff at Mon, 16 Jun 2025 08:42:18 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22273219
- current block number: 22273219

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22273219 (main branch discovery), not current.

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.12:
+        {"permission":"upgrade","from":"ethereum:0x427Ea0710FA5252057F0D88274f7aeb308386cAf","role":"admin","via":[{"address":"ethereum:0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.11.from:
-        "ethereum:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "ethereum:0x676A795fe6E43C17c668de16730c3F690FEB7120"
    }
```

```diff
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0xca35F8338054739D138884685e08b39EE2217794"
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      directlyReceivedPermissions.5:
+        {"permission":"upgrade","from":"ethereum:0x427Ea0710FA5252057F0D88274f7aeb308386cAf","role":"admin"}
      directlyReceivedPermissions.4.from:
-        "ethereum:0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "ethereum:0x676A795fe6E43C17c668de16730c3F690FEB7120"
    }
```

Generated with discovered.json: 0x6ae361aaaba69e9c856293bf0c2bd5eff5dc56cc

# Diff at Fri, 30 May 2025 07:09:25 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22273219
- current block number: 22273219

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22273219 (main branch discovery), not current.

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xa2e976e609c63ace6091caac84408393a72c38fa

# Diff at Fri, 23 May 2025 09:40:59 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22273219
- current block number: 22273219

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22273219 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    EOA  (0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      receivedPermissions.1.role:
+        ".GUARDIAN"
      receivedPermissions.0.role:
+        ".CHALLENGER"
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.11.role:
+        "admin"
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.9.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.9.from:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.9.description:
-        "manage all access control roles."
      receivedPermissions.9.via.0.address:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.9.via.0.delay:
-        86400
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.8.from:
-        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
+        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      receivedPermissions.8.description:
-        "set and change address mappings."
      receivedPermissions.8.via.1:
+        {"address":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd"}
      receivedPermissions.8.via.0.address:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.8.via.0.delay:
+        86400
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.7.from:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.7.via:
-        [{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]
      receivedPermissions.7.description:
+        "execute transactions that are ready."
      receivedPermissions.7.role:
+        ".Executor"
      receivedPermissions.6.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.6.from:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.6.via.1:
-        {"address":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd"}
      receivedPermissions.6.description:
+        "manage all access control roles."
      receivedPermissions.6.role:
+        ".defaultAdminAC"
      receivedPermissions.5.from:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      receivedPermissions.5.description:
-        "manage all access control roles."
+        "set and change address mappings."
      receivedPermissions.5.role:
+        ".owner"
      receivedPermissions.5.via:
+        [{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]
      receivedPermissions.4.from:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.4.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
+        "manage all access control roles."
      receivedPermissions.4.role:
+        ".defaultAdminAC"
      receivedPermissions.3.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.3.from:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      receivedPermissions.3.description:
-        "execute transactions that are ready."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.3.role:
+        ".$admin"
      receivedPermissions.3.via:
+        [{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]
      receivedPermissions.2.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.2.from:
-        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.2.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.2.via:
-        [{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]
      receivedPermissions.2.role:
+        ".owner"
      receivedPermissions.1.role:
+        ".Proposer"
      receivedPermissions.0.role:
+        ".Canceller"
      directlyReceivedPermissions.1.from:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      directlyReceivedPermissions.1.delay:
+        86400
      directlyReceivedPermissions.1.role:
+        ".Executor"
      directlyReceivedPermissions.0.from:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      directlyReceivedPermissions.0.delay:
-        86400
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract TimelockController (0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      directlyReceivedPermissions.1.role:
+        ".defaultAdminAC"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x6667961f5e9C98A76a48767522150889703Ed77D) {
    +++ description: None
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.2.from:
-        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      directlyReceivedPermissions.2.description:
-        "set and change address mappings."
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.1.from:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      directlyReceivedPermissions.1.description:
+        "set and change address mappings."
      directlyReceivedPermissions.1.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".$admin"
    }
```

Generated with discovered.json: 0xb19a60dc6d6a2fb930f25b694e4e50bc68cd27fd

# Diff at Tue, 29 Apr 2025 08:19:06 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22273219
- current block number: 22273219

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22273219 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x2F44BD2a54aC3fB20cd7783cF94334069641daC9","via":[]},{"permission":"propose","to":"0x6667961f5e9C98A76a48767522150889703Ed77D","via":[]},{"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}]
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F","delay":86400},{"address":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd"}]}]
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749","via":[]},{"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}]
    }
```

```diff
    contract TimelockController (0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","description":"cancel queued transactions.","via":[]},{"permission":"interact","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","description":"execute transactions that are ready.","via":[]},{"permission":"interact","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","description":"manage all access control roles.","via":[]},{"permission":"interact","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","description":"manage all access control roles.","via":[{"address":"0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F","delay":86400}]},{"permission":"interact","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","description":"propose transactions.","via":[]}]
    }
```

```diff
    contract AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","description":"set and change address mappings.","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}]
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}]
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x2F44BD2a54aC3fB20cd7783cF94334069641daC9","via":[]},{"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}]
    }
```

Generated with discovered.json: 0xcaf87d742fb8a5a68439077b565cd48ebfea18b7

# Diff at Tue, 15 Apr 2025 08:46:02 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@1acb936ffa55ac28c32c3e876a56831df24189ae block: 22081896
- current block number: 22273219

## Description

Provide description of changes. This section will be preserved.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22081896 (main branch discovery), not current.

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
-        false
+        true
    }
```

Generated with discovered.json: 0x055eb21fc805d410a22068c2444f29e657628599

# Diff at Thu, 10 Apr 2025 14:42:44 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 22081896
- current block number: 22081896

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22081896 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0xf7d2fd294e01ccff500764d2a4265dcc11765914

# Diff at Thu, 27 Mar 2025 11:14:39 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 22081896
- current block number: 22081896

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22081896 (main branch discovery), not current.

```diff
    contract AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x3ddd0e0bed34f0684ffffc53c69dfcce6351f402

# Diff at Wed, 19 Mar 2025 15:45:59 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4609d8355d7594946b66bef47876090fce6b0842 block: 21872493
- current block number: 22081896

## Description

SequencerInbox change. The forked EigenDA contracts are not used since this upgrade. Instead assumed DA commitments are posted to the new `0xFFEEDDCcBbAA0000000000000000000000000000` address by the Sequencer.

related to Mantle moving to EigenDA (with Ethereum blob fallback):
- https://blog.openzeppelin.com/mantle-op-geth-op-stack-diff-audit#system-overview
- https://github.com/mantlenetworkio/mantle-v2/releases/tag/v1.1.1

removed the MantleDA related contracts.

## Watched changes

```diff
-   Status: DELETED
    contract PauserRegistry (0x075a48633dc6845f92339741E9c96b88f1b2A86f)
    +++ description: None
```

```diff
-   Status: DELETED
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67)
    +++ description: None
```

```diff
-   Status: DELETED
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd)
    +++ description: None
```

```diff
-   Status: DELETED
    contract ProxyAdmin (0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83)
    +++ description: None
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.sequencerInbox:
-        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
+        "0xFFEEDDCcBbAA0000000000000000000000000000"
    }
```

```diff
-   Status: DELETED
    contract ProxyAdmin (0x47D58744D8515d9aaEAf961bc03625118bd91EBb)
    +++ description: None
```

```diff
-   Status: DELETED
    contract PauserRegistry (0x4ca725D446EcE6e3fFd3E072A6f2A6a16Ca492D0)
    +++ description: None
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.19:
-        {"permission":"upgrade","from":"0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.18:
-        {"permission":"upgrade","from":"0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.17:
-        {"permission":"upgrade","from":"0x1eD35B793d887e028493dAC4a11AA5Feb811dd67","via":[{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]}
      receivedPermissions.16:
-        {"permission":"interact","from":"0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F","description":"manage all access control roles.","via":[{"address":"0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F","delay":86400}]}
      receivedPermissions.15:
-        {"permission":"interact","from":"0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42","description":"set and change address mappings.","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.14:
-        {"permission":"upgrade","from":"0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      receivedPermissions.13:
-        {"permission":"upgrade","from":"0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94","via":[{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]}
      receivedPermissions.12:
-        {"permission":"upgrade","from":"0x427Ea0710FA5252057F0D88274f7aeb308386cAf","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.11.from:
-        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
+        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      receivedPermissions.11.via.0.address:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.10.from:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
+        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      receivedPermissions.10.via.1:
-        {"address":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd"}
      receivedPermissions.10.via.0.address:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.10.via.0.delay:
-        86400
      receivedPermissions.9.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.9.from:
-        "0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.9.via.0.address:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.9.via.0.delay:
+        86400
      receivedPermissions.9.description:
+        "manage all access control roles."
      receivedPermissions.8.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.8.from:
-        "0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"
+        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      receivedPermissions.8.via.0.address:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.8.description:
+        "set and change address mappings."
      receivedPermissions.7.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.7.from:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.7.description:
-        "manage all access control roles."
      receivedPermissions.7.via:
+        [{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]
      receivedPermissions.6.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.6.from:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      receivedPermissions.6.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.6.via:
+        [{"address":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd"},{"address":"0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F","delay":86400}]
      receivedPermissions.5.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.5.from:
-        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.5.via:
-        [{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]
      receivedPermissions.5.description:
+        "manage all access control roles."
      receivedPermissions.4.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.4.from:
-        "0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.4.via:
-        [{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]
      receivedPermissions.4.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      directlyReceivedPermissions.3:
-        {"permission":"act","from":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}
      directlyReceivedPermissions.2:
-        {"permission":"act","from":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}
    }
```

```diff
-   Status: DELETED
    contract DataLayrServiceManager (0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1)
    +++ description: None
```

```diff
-   Status: DELETED
    contract BLSPublicKeyCompendium (0x92986cd63C3409b7dA2882624B6d6E7Cf660707a)
    +++ description: None
```

```diff
-   Status: DELETED
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01)
    +++ description: None
```

```diff
-   Status: DELETED
    contract DataLayrChallenge (0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94)
    +++ description: None
```

```diff
-   Status: DELETED
    contract DataLayrChallengeUtils (0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D)
    +++ description: None
```

```diff
-   Status: DELETED
    contract EigenLayrDelegation (0xeA4F1fE4928f1f83a450899C068bcd455BaF4798)
    +++ description: None
```

## Source code changes

```diff
.../BLSPublicKeyCompendium.sol => /dev/null        |  875 ------
 .../TransparentUpgradeableProxy.p.sol => /dev/null |  653 -----
 .../BLSRegistry/BLSRegistry.sol => /dev/null       | 2505 -----------------
 .../TransparentUpgradeableProxy.p.sol => /dev/null |  653 -----
 .../DataLayrChallenge.sol => /dev/null             | 2179 ---------------
 .../TransparentUpgradeableProxy.p.sol => /dev/null |  653 -----
 .../DataLayrChallengeUtils.sol => /dev/null        | 1365 ---------
 .../TransparentUpgradeableProxy.p.sol => /dev/null |  653 -----
 .../DataLayrServiceManager.sol => /dev/null        | 2919 --------------------
 .../TransparentUpgradeableProxy.p.sol => /dev/null |  653 -----
 .../EigenLayrDelegation.sol => /dev/null           | 1345 ---------
 .../TransparentUpgradeableProxy.p.sol => /dev/null |  653 -----
 .../InvestmentManager.sol => /dev/null             | 1899 -------------
 .../TransparentUpgradeableProxy.p.sol => /dev/null |  653 -----
 .../dev/null                                       |   59 -
 .../dev/null                                       |   59 -
 .../dev/null                                       |  147 -
 .../dev/null                                       |  147 -
 .../ProxyAdmin.sol}                                |    0
 .../RegistryPermission.sol => /dev/null            |  501 ----
 .../TransparentUpgradeableProxy.p.sol => /dev/null |  653 -----
 21 files changed, 19224 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872493 (main branch discovery), not current.

```diff
    contract PauserRegistry (0x075a48633dc6845f92339741E9c96b88f1b2A86f) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"0x23754725a49c0f003C349A6C7869fF8609a7CEfd","description":"defines addresses that can pause or unpause ability to invest into strategies."},{"permission":"interact","from":"0xA937660031787C4408587D2c6A67Ec4B260630F5","description":"defines addresses that can pause or unpause ability to deposit tokens into strategies."},{"permission":"interact","from":"0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1","description":"defines addresses that can pause or unpause ability to deposit tokens into strategies."}]
    }
```

```diff
    contract undefined (0x1888e4aC2Ab37A73B33448B87bABdD1ce1dcBAbe) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"0x1eD35B793d887e028493dAC4a11AA5Feb811dd67","description":"sign data commitments for the DA bridge."}]
    }
```

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: None
      description:
-        "This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum."
      issuedPermissions.10:
-        {"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]}
      issuedPermissions.9:
-        {"permission":"interact","to":"0x6cc5A6F5a9E4757790e4068Aa9757226Cb854B64","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.8:
-        {"permission":"interact","to":"0x8BEF0466b7C2CbFD753eF340e062dF06E93ADA7f","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.7:
-        {"permission":"interact","to":"0xc1dEd495E1dDf089B2b41d6397C0aBa04BDA1A21","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.6:
-        {"permission":"interact","to":"0x0B6F2C77C3740A5e6f88A4eCdd02C10BE8a2e323","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.5:
-        {"permission":"interact","to":"0x1888e4aC2Ab37A73B33448B87bABdD1ce1dcBAbe","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.4:
-        {"permission":"interact","to":"0x550b3CB2D5fB5E4F0A08322CaC7b04291558CDa8","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.3:
-        {"permission":"interact","to":"0xcEb157a9bB9c80a845d5924e8CEAA591Caf705a5","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.2:
-        {"permission":"interact","to":"0x717c3DC6Df69c316d6Ac593077BC84Cc86f214A4","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.1:
-        {"permission":"interact","to":"0x8A3D6c77E5BAcE8cb0822B28E4Fc56FC06fB5645","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.0.permission:
-        "interact"
+        "upgrade"
      issuedPermissions.0.to:
-        "0xB61298691FE0df10634A67dd83b2253E74cbF7fb"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.description:
-        "sign data commitments for the DA bridge."
      issuedPermissions.0.via.0:
+        {"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}
      values.operatorList.9:
-        "0xc1dEd495E1dDf089B2b41d6397C0aBa04BDA1A21"
      values.operatorList.8:
-        "0x8A3D6c77E5BAcE8cb0822B28E4Fc56FC06fB5645"
      values.operatorList.7:
-        "0x6cc5A6F5a9E4757790e4068Aa9757226Cb854B64"
      values.operatorList.6:
-        "0x1888e4aC2Ab37A73B33448B87bABdD1ce1dcBAbe"
      values.operatorList.5:
-        "0x0B6F2C77C3740A5e6f88A4eCdd02C10BE8a2e323"
      values.operatorList.4:
-        "0xcEb157a9bB9c80a845d5924e8CEAA591Caf705a5"
+        "0xc1dEd495E1dDf089B2b41d6397C0aBa04BDA1A21"
      values.operatorList.3:
-        "0x8BEF0466b7C2CbFD753eF340e062dF06E93ADA7f"
+        "0x6cc5A6F5a9E4757790e4068Aa9757226Cb854B64"
      values.operatorList.2:
-        "0x717c3DC6Df69c316d6Ac593077BC84Cc86f214A4"
+        "0x1888e4aC2Ab37A73B33448B87bABdD1ce1dcBAbe"
      values.operatorList.1:
-        "0x550b3CB2D5fB5E4F0A08322CaC7b04291558CDa8"
+        "0x8BEF0466b7C2CbFD753eF340e062dF06E93ADA7f"
      values.operatorList.0:
-        "0xB61298691FE0df10634A67dd83b2253E74cbF7fb"
+        "0x717c3DC6Df69c316d6Ac593077BC84Cc86f214A4"
      values.apk:
+        {"X":"18676987550505747710337722105177128697559616512685298311045833009806113072086","Y":"12045510586426316959993780076194694022140668285036893940125324137013344666567"}
      values.apkHashes:
+        ["0xad3228b676f7d3cd4284a5443f17f1962b36e491b30a40b2405849e597ba5fb5","0x709610a4b746dc511566c07df40e9699f19714deaede40d7b012ba2f37ba7fac","0xf354a727c3d7c8742edbc442494eb304414e6a1f230a423425f90e687a8aa5be","0x57c23c70af6c2b47ca0eaef0aee67d500dae22b0be1ada9dd1dfba6b37de869b","0x1fc937894a325811922307cddad1b1b1a8d73b3d238d36eb0cbe8fb3625f41cb"]
      values.apkUpdateBlockNumbers:
+        [17575923,17611054,17611739,17611741,17611746]
      values.apkUpdates:
+        [["0xad3228b676f7d3cd4284a5443f17f1962b36e491b30a40b2405849e597ba5fb5",17575923],["0x709610a4b746dc511566c07df40e9699f19714deaede40d7b012ba2f37ba7fac",17611054],["0xf354a727c3d7c8742edbc442494eb304414e6a1f230a423425f90e687a8aa5be",17611739],["0x57c23c70af6c2b47ca0eaef0aee67d500dae22b0be1ada9dd1dfba6b37de869b",17611741],["0x1fc937894a325811922307cddad1b1b1a8d73b3d238d36eb0cbe8fb3625f41cb",17611746]]
      values.getLengthOfTotalOperatorsHistory:
+        11
      values.getLengthOfTotalStakeHistory:
+        11
      values.getTotalStakeFromIndex:
+        [[0,17611054,0,0],[17611054,17611739,"100000000000000000000000",0],[17611739,17611741,"200000000000000000000000",0],[17611741,17611746,"300000000000000000000000",0],[17611746,17611746,"400000000000000000000000",0]]
      values.quorumBips:
+        [6000,4000,0,0,0]
      values.totalOperatorsHistory:
+        [[17611054,0],[17611739,1],[17611741,2],[17611746,3],[17611746,4]]
      errors:
+        {"apkHashes":"Processing error occurred.","apkUpdateBlockNumbers":"Processing error occurred.","apkUpdates":"Processing error occurred.","getTotalStakeFromIndex":"Processing error occurred.","operatorList":"Processing error occurred.","quorumBips":"Processing error occurred.","totalOperatorsHistory":"Processing error occurred."}
    }
```

```diff
    contract undefined (0x207E804758e28F2b3fD6E4219671B327100b82f8) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01","description":"can register or change status of DA node operators."}]
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: None
      description:
-        "Contract managing different investment strategies, forked from EigenLayer StrategyManager."
      issuedPermissions.1:
-        {"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      issuedPermissions.0.permission:
-        "interact"
+        "upgrade"
      issuedPermissions.0.to:
-        "0x075a48633dc6845f92339741E9c96b88f1b2A86f"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.description:
-        "defines addresses that can pause or unpause ability to invest into strategies."
      issuedPermissions.0.via.0:
+        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}
    }
```

```diff
    contract ProxyAdmin (0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83) {
    +++ description: None
      directlyReceivedPermissions.4:
-        {"permission":"upgrade","from":"0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1"}
      directlyReceivedPermissions.3:
-        {"permission":"upgrade","from":"0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"}
      directlyReceivedPermissions.2.from:
-        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
+        "0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"
      directlyReceivedPermissions.1.from:
-        "0xA937660031787C4408587D2c6A67Ec4B260630F5"
+        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
    }
```

```diff
    contract PauserRegistry (0x4ca725D446EcE6e3fFd3E072A6f2A6a16Ca492D0) {
    +++ description: None
      name:
-        "PauserRegistry2"
+        "PauserRegistry"
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.22:
-        {"permission":"upgrade","from":"0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.21:
-        {"permission":"upgrade","from":"0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.20:
-        {"permission":"upgrade","from":"0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"}
      receivedPermissions.19.from:
-        "0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"
+        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      receivedPermissions.19.via.0.address:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.18.from:
-        "0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1"
+        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      receivedPermissions.18.via.0.address:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.17.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.17.from:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"
      receivedPermissions.17.description:
-        "manage all access control roles."
      receivedPermissions.17.via.0.address:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
      receivedPermissions.17.via.0.delay:
-        86400
      receivedPermissions.16.from:
-        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.16.description:
-        "set and change address mappings."
+        "manage all access control roles."
      receivedPermissions.16.via.0.address:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.16.via.0.delay:
+        86400
      receivedPermissions.15.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.15.from:
-        "0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"
+        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      receivedPermissions.15.via.0.address:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.15.description:
+        "set and change address mappings."
      receivedPermissions.14.from:
-        "0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"
+        "0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"
      receivedPermissions.14.via.0.address:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
      receivedPermissions.13.from:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"
      receivedPermissions.13.via.0.address:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
      receivedPermissions.12.from:
-        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.12.via.0.address:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.11.from:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
+        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
      receivedPermissions.11.via.1:
-        {"address":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd"}
      receivedPermissions.11.via.0.address:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
      receivedPermissions.11.via.0.delay:
-        86400
      receivedPermissions.10.from:
-        "0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"
+        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      receivedPermissions.10.via.1:
+        {"address":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd"}
      receivedPermissions.10.via.0.address:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.10.via.0.delay:
+        86400
      receivedPermissions.9.from:
-        "0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"
+        "0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"
      receivedPermissions.8.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.8.from:
-        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
+        "0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"
      receivedPermissions.8.description:
-        "manage all access control roles."
      receivedPermissions.8.via:
+        [{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]
      receivedPermissions.7.from:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.7.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
+        "manage all access control roles."
      receivedPermissions.6.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.6.from:
-        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.6.via:
-        [{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]
      receivedPermissions.6.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.5.from:
-        "0xA937660031787C4408587D2c6A67Ec4B260630F5"
+        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
    }
```

```diff
-   Status: DELETED
    contract EigenDataLayerChain (0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A)
    +++ description: None
```

```diff
    contract DataLayrServiceManager (0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1) {
    +++ description: None
      description:
-        "This contract is the main entry point for data availability. It is responsible for storing transaction data headers and confirming the data store by verifying operators signatures."
      values.latestTime:
+        1739875859
      values.taskNumber:
+        52547
      values.zeroPolynomialCommitmentMerkleRoots:
+        ["0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"]
      errors:
+        {"zeroPolynomialCommitmentMerkleRoots":"Processing error occurred."}
    }
```

```diff
    contract undefined (0x6cc5A6F5a9E4757790e4068Aa9757226Cb854B64) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"0x1eD35B793d887e028493dAC4a11AA5Feb811dd67","description":"sign data commitments for the DA bridge."}]
    }
```

```diff
    contract undefined (0x717c3DC6Df69c316d6Ac593077BC84Cc86f214A4) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"0x1eD35B793d887e028493dAC4a11AA5Feb811dd67","description":"sign data commitments for the DA bridge."}]
    }
```

```diff
    contract undefined (0x8BEF0466b7C2CbFD753eF340e062dF06E93ADA7f) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"0x1eD35B793d887e028493dAC4a11AA5Feb811dd67","description":"sign data commitments for the DA bridge."}]
    }
```

```diff
    contract BLSPublicKeyCompendium (0x92986cd63C3409b7dA2882624B6d6E7Cf660707a) {
    +++ description: None
      name:
-        "PubkeyCompendium"
+        "BLSPublicKeyCompendium"
    }
```

```diff
-   Status: DELETED
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5)
    +++ description: Basic do-nothing investment strategy.
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      issuedPermissions.1:
-        {"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      issuedPermissions.0.permission:
-        "interact"
+        "upgrade"
      issuedPermissions.0.to:
-        "0x207E804758e28F2b3fD6E4219671B327100b82f8"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.description:
-        "can register or change status of DA node operators."
      issuedPermissions.0.via.0:
+        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}
      values.dataStorePermission:
-        ["0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749","0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"]
      values.deregisterOperatorPermission:
-        []
      values.registerOperatorPermission:
-        ["0x1888e4aC2Ab37A73B33448B87bABdD1ce1dcBAbe","0x717c3DC6Df69c316d6Ac593077BC84Cc86f214A4","0x8BEF0466b7C2CbFD753eF340e062dF06E93ADA7f","0xc1dEd495E1dDf089B2b41d6397C0aBa04BDA1A21","0x6cc5A6F5a9E4757790e4068Aa9757226Cb854B64","0x550b3CB2D5fB5E4F0A08322CaC7b04291558CDa8","0x8A3D6c77E5BAcE8cb0822B28E4Fc56FC06fB5645","0xB61298691FE0df10634A67dd83b2253E74cbF7fb","0xcEb157a9bB9c80a845d5924e8CEAA591Caf705a5","0x0B6F2C77C3740A5e6f88A4eCdd02C10BE8a2e323"]
    }
```

```diff
    contract undefined (0xc1dEd495E1dDf089B2b41d6397C0aBa04BDA1A21) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"0x1eD35B793d887e028493dAC4a11AA5Feb811dd67","description":"sign data commitments for the DA bridge."}]
    }
```

```diff
-   Status: DELETED
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1)
    +++ description: Basic do-nothing investment strategy.
```

```diff
    contract DataLayrChallengeUtils (0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D) {
    +++ description: None
      values.nextPowerOf2:
+        [2,2,2,4,4]
      errors:
+        {"nextPowerOf2":"Processing error occurred."}
    }
```

```diff
    contract EigenLayrDelegation (0xeA4F1fE4928f1f83a450899C068bcd455BaF4798) {
    +++ description: None
      name:
-        "Delegation"
+        "EigenLayrDelegation"
    }
```

Generated with discovered.json: 0x765ba1baddc5420836b22c99557aea8ca7407f37

# Diff at Tue, 04 Mar 2025 11:25:58 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21872493
- current block number: 21872493

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872493 (main branch discovery), not current.

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0x33174b6f0ddec893f48f3e481d4d25f79497e9df

# Diff at Tue, 04 Mar 2025 10:39:25 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21872493
- current block number: 21872493

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872493 (main branch discovery), not current.

```diff
    contract PauserRegistry (0x075a48633dc6845f92339741E9c96b88f1b2A86f) {
    +++ description: None
      sinceBlock:
+        17575800
    }
```

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      sinceBlock:
+        17519057
    }
```

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum.
      sinceBlock:
+        17575899
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: Contract managing different investment strategies, forked from EigenLayer StrategyManager.
      sinceBlock:
+        17575809
    }
```

```diff
    contract ProxyAdmin (0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83) {
    +++ description: None
      sinceBlock:
+        17575798
    }
```

```diff
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      sinceBlock:
+        17491078
    }
```

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        19434935
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      sinceBlock:
+        17519070
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        19434945
    }
```

```diff
    contract ProxyAdmin (0x47D58744D8515d9aaEAf961bc03625118bd91EBb) {
    +++ description: None
      sinceBlock:
+        17575885
    }
```

```diff
    contract PauserRegistry2 (0x4ca725D446EcE6e3fFd3E072A6f2A6a16Ca492D0) {
    +++ description: None
      sinceBlock:
+        17575887
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      sinceBlock:
+        17212573
    }
```

```diff
    contract EigenDataLayerChain (0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A) {
    +++ description: None
      sinceBlock:
+        17604795
    }
```

```diff
    contract DataLayrServiceManager (0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1) {
    +++ description: This contract is the main entry point for data availability. It is responsible for storing transaction data headers and confirming the data store by verifying operators signatures.
      sinceBlock:
+        17575893
    }
```

```diff
    contract TimelockController (0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F) {
    +++ description: A timelock with access control. The current minimum delay is 1d.
      sinceBlock:
+        21829257
    }
```

```diff
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        17577670
    }
```

```diff
    contract AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        17577535
    }
```

```diff
    contract PubkeyCompendium (0x92986cd63C3409b7dA2882624B6d6E7Cf660707a) {
    +++ description: None
      sinceBlock:
+        17575895
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        17577718
    }
```

```diff
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5) {
    +++ description: Basic do-nothing investment strategy.
      sinceBlock:
+        17575837
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      sinceBlock:
+        17575811
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        19434938
    }
```

```diff
    contract DataLayrChallenge (0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94) {
    +++ description: None
      sinceBlock:
+        17575897
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      sinceBlock:
+        19434932
    }
```

```diff
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1) {
    +++ description: Basic do-nothing investment strategy.
      sinceBlock:
+        17575833
    }
```

```diff
    contract DataLayrChallengeUtils (0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D) {
    +++ description: None
      sinceBlock:
+        17575891
    }
```

```diff
    contract Delegation (0xeA4F1fE4928f1f83a450899C068bcd455BaF4798) {
    +++ description: None
      sinceBlock:
+        17575805
    }
```

Generated with discovered.json: 0xf361f459831961995f6d57fcbe6c3555a80c6d73

# Diff at Thu, 27 Feb 2025 11:45:59 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 21872493
- current block number: 21872493

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872493 (main branch discovery), not current.

```diff
    contract AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      name:
-        "Lib_AddressManager"
+        "AddressManager"
      displayName:
-        "AddressManager"
    }
```

Generated with discovered.json: 0x8c81b0e07bb01de495880b587ead2e84897db936

# Diff at Wed, 26 Feb 2025 10:32:54 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21872493
- current block number: 21872493

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872493 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0xf2663f8aca34c891cb7a85f474daa791a70e713a

# Diff at Fri, 21 Feb 2025 14:08:48 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21872493
- current block number: 21872493

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872493 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x0617a66fc5c7e14b3ad0e8bf54216e6135d80fa2

# Diff at Fri, 21 Feb 2025 08:59:43 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21872493
- current block number: 21872493

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872493 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

Generated with discovered.json: 0x30615bb2b8a42cca9d35c7d162a672d0472a606f

# Diff at Tue, 18 Feb 2025 10:00:52 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@aff7e43e1c06f559de916763e04088cc23b3e08e block: 21844254
- current block number: 21872493

## Description

Token ProxyAdmin owner transferred to a timelock.

## Watched changes

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      values.owner:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      issuedPermissions.0.via.1:
+        {"address":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd"}
      issuedPermissions.0.via.0.address:
-        "0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      issuedPermissions.0.via.0.delay:
+        86400
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.22:
+        {"permission":"upgrade","from":"0xeA4F1fE4928f1f83a450899C068bcd455BaF4798","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      receivedPermissions.21:
+        {"permission":"upgrade","from":"0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D","via":[{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]}
      receivedPermissions.20:
+        {"permission":"upgrade","from":"0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      receivedPermissions.19:
+        {"permission":"upgrade","from":"0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94","via":[{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]}
      receivedPermissions.18:
+        {"permission":"upgrade","from":"0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.17.from:
-        "0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"
+        "0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"
      receivedPermissions.16.from:
-        "0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"
+        "0xA937660031787C4408587D2c6A67Ec4B260630F5"
      receivedPermissions.16.via.0.address:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
      receivedPermissions.15.from:
-        "0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1"
+        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      receivedPermissions.15.via.0.address:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.15.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.14.from:
-        "0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"
+        "0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"
      receivedPermissions.13.from:
-        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
+        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
      receivedPermissions.13.via.0.address:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
      receivedPermissions.12.from:
-        "0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"
+        "0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"
      receivedPermissions.12.via:
-        [{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]
      receivedPermissions.11.from:
-        "0xA937660031787C4408587D2c6A67Ec4B260630F5"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.11.via.0.address:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.10.from:
-        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
+        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      receivedPermissions.10.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.10.via.1:
+        {"address":"0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F","delay":86400}
      receivedPermissions.10.via.0.address:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
      receivedPermissions.9.from:
-        "0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"
+        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      receivedPermissions.9.via.0.address:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      receivedPermissions.8.from:
-        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
+        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
      receivedPermissions.8.via.0.address:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
      receivedPermissions.7.from:
-        "0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"
+        "0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"
      receivedPermissions.7.via:
+        [{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]
      receivedPermissions.6.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.6.from:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      receivedPermissions.6.description:
+        "set and change address mappings."
      receivedPermissions.5.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.5.from:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.5.via:
-        [{"address":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd"}]
      receivedPermissions.5.description:
+        "propose transactions."
      receivedPermissions.4.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.4.from:
-        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.4.via:
-        [{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]
      receivedPermissions.4.description:
+        "manage all access control roles."
      receivedPermissions.3.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.3.from:
-        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.3.via.0.address:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.3.via.0.delay:
+        86400
      receivedPermissions.3.description:
+        "manage all access control roles."
      receivedPermissions.2.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.2.from:
-        "0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.2.via:
-        [{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]
      receivedPermissions.2.description:
+        "execute transactions that are ready."
      receivedPermissions.1.from:
-        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      receivedPermissions.1.description:
-        "set and change address mappings."
+        "cancel queued transactions."
      receivedPermissions.1.via:
-        [{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]
      directlyReceivedPermissions.2.from:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F"
      directlyReceivedPermissions.2.delay:
+        86400
      directlyReceivedPermissions.1.from:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
+        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
      directlyReceivedPermissions.0.from:
-        "0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
+        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
    }
```

```diff
+   Status: CREATED
    contract TimelockController (0x65331ff6F8B0fc2612F2a0deBD9d04Fce60a447F)
    +++ description: A timelock with access control. The current minimum delay is 1d.
```

## Source code changes

```diff
.../mantle/ethereum/.flat/TimelockController.sol   | 1011 ++++++++++++++++++++
 1 file changed, 1011 insertions(+)
```

Generated with discovered.json: 0x40fd0aceb1b11ae0548b3afd418d36b0ee0edb01

# Diff at Fri, 14 Feb 2025 10:58:52 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@166dc249bfa78df836dc8592e4a420bb82432150 block: 21680644
- current block number: 21844254

## Description

MS signer changes.

## Watched changes

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      values.$members.6:
-        "0x7735cDcc85E63A7684C29652DbE8B845e0b4635A"
+        "0x4b6CFecA60f8BDF8AbCEE10f033f17cb2a928498"
      values.$members.4:
-        "0xbE73dea9c8DcDdB6b03F7e5797b85982065fe34e"
+        "0xdC3644e172813ADbF6D130262e2416975Ac48Af3"
      values.$members.3:
-        "0x207E804758e28F2b3fD6E4219671B327100b82f8"
+        "0xA3C8f55BE8aF7402d5192b343E8BfE4BB9795C2F"
      values.$members.2:
-        "0x422f2df38B96395A7E61d4C02aDd4413bb79A9FC"
+        "0x50dCf0B40E593301aA75DcB54f36f379607595CE"
    }
```

```diff
-   Status: DELETED
    contract GnosisSafe (0x7735cDcc85E63A7684C29652DbE8B845e0b4635A)
    +++ description: None
```

## Source code changes

```diff
.../GnosisSafe/GnosisSafe.sol => /dev/null         | 953 ---------------------
 .../GnosisSafe/GnosisSafeProxy.p.sol => /dev/null  |  35 -
 2 files changed, 988 deletions(-)
```

Generated with discovered.json: 0xe4d8cddd84a7321c4a3efc6354505347078a6f1b

# Diff at Mon, 10 Feb 2025 19:04:14 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21680644
- current block number: 21680644

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21680644 (main branch discovery), not current.

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0x79eafeddf5109bc94236e6500db930f6e22cdb22

# Diff at Tue, 04 Feb 2025 12:31:42 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21680644
- current block number: 21680644

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21680644 (main branch discovery), not current.

```diff
    contract PauserRegistry (0x075a48633dc6845f92339741E9c96b88f1b2A86f) {
    +++ description: None
      receivedPermissions.2.permission:
-        "configure"
+        "interact"
      receivedPermissions.1.permission:
-        "configure"
+        "interact"
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum.
      issuedPermissions.9.permission:
-        "configure"
+        "interact"
      issuedPermissions.8.permission:
-        "configure"
+        "interact"
      issuedPermissions.7.permission:
-        "configure"
+        "interact"
      issuedPermissions.6.permission:
-        "configure"
+        "interact"
      issuedPermissions.5.permission:
-        "configure"
+        "interact"
      issuedPermissions.4.permission:
-        "configure"
+        "interact"
      issuedPermissions.3.permission:
-        "configure"
+        "interact"
      issuedPermissions.2.permission:
-        "configure"
+        "interact"
      issuedPermissions.1.permission:
-        "configure"
+        "interact"
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: Contract managing different investment strategies, forked from EigenLayer StrategyManager.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.1.permission:
-        "configure"
+        "interact"
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Lib_AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5) {
    +++ description: Basic do-nothing investment strategy.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1) {
    +++ description: Basic do-nothing investment strategy.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x4a6a913712349bbfa9bb2c223add75788e9f9c6a

# Diff at Mon, 27 Jan 2025 08:44:56 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@19f9c78c593bd40f9a0b28c3dce98eac1bd1d1b8 block: 21680644
- current block number: 21680644

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21680644 (main branch discovery), not current.

```diff
    contract EigenDataLayerChain (0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"configure","from":"0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01","description":"can post data commitments to the DA bridge."}]
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      issuedPermissions.3:
-        {"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      issuedPermissions.2:
-        {"permission":"configure","to":"0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A","description":"can post data commitments to the DA bridge.","via":[]}
      issuedPermissions.1.permission:
-        "configure"
+        "upgrade"
      issuedPermissions.1.to:
-        "0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.1.description:
-        "can post data commitments to the DA bridge."
      issuedPermissions.1.via.0:
+        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}
    }
```

Generated with discovered.json: 0x69900d75b4626ceab1aff3d4b730ef346975432c

# Diff at Wed, 22 Jan 2025 14:31:53 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae0363af45e5c1f3ac9d68ef4ce62fdaada6de1c block: 21628468
- current block number: 21680644

## Description

Refined mantle DA permissions.

MS member change.

## Watched changes

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      values.$members.5:
-        "0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317"
+        "0x4A42577Bf6e51127c490F3639F5c8B90Ec53f5B1"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21628468 (main branch discovery), not current.

```diff
    contract PauserRegistry (0x075a48633dc6845f92339741E9c96b88f1b2A86f) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"configure","from":"0x23754725a49c0f003C349A6C7869fF8609a7CEfd","description":"defines addresses that can pause or unpause ability to invest into strategies."},{"permission":"configure","from":"0xA937660031787C4408587D2c6A67Ec4B260630F5","description":"defines addresses that can pause or unpause ability to deposit tokens into strategies."},{"permission":"configure","from":"0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1","description":"defines addresses that can pause or unpause ability to deposit tokens into strategies."}]
    }
```

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum.
      issuedPermissions.10:
+        {"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]}
      issuedPermissions.9:
+        {"permission":"configure","to":"0xcEb157a9bB9c80a845d5924e8CEAA591Caf705a5","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.8:
+        {"permission":"configure","to":"0xc1dEd495E1dDf089B2b41d6397C0aBa04BDA1A21","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.7:
+        {"permission":"configure","to":"0xB61298691FE0df10634A67dd83b2253E74cbF7fb","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.6:
+        {"permission":"configure","to":"0x8BEF0466b7C2CbFD753eF340e062dF06E93ADA7f","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.5:
+        {"permission":"configure","to":"0x8A3D6c77E5BAcE8cb0822B28E4Fc56FC06fB5645","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.4:
+        {"permission":"configure","to":"0x717c3DC6Df69c316d6Ac593077BC84Cc86f214A4","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.3:
+        {"permission":"configure","to":"0x6cc5A6F5a9E4757790e4068Aa9757226Cb854B64","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.2:
+        {"permission":"configure","to":"0x550b3CB2D5fB5E4F0A08322CaC7b04291558CDa8","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.1:
+        {"permission":"configure","to":"0x1888e4aC2Ab37A73B33448B87bABdD1ce1dcBAbe","description":"sign data commitments for the DA bridge.","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.to:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "0x0B6F2C77C3740A5e6f88A4eCdd02C10BE8a2e323"
      issuedPermissions.0.via.0:
-        {"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}
      issuedPermissions.0.description:
+        "sign data commitments for the DA bridge."
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: Contract managing different investment strategies, forked from EigenLayer StrategyManager.
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.to:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "0x075a48633dc6845f92339741E9c96b88f1b2A86f"
      issuedPermissions.0.via.0:
-        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}
      issuedPermissions.0.description:
+        "defines addresses that can pause or unpause ability to invest into strategies."
    }
```

```diff
    contract EigenDataLayerChain (0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"configure","from":"0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01","description":"can post data commitments to the DA bridge."}]
    }
```

```diff
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5) {
    +++ description: Basic do-nothing investment strategy.
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.to:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "0x075a48633dc6845f92339741E9c96b88f1b2A86f"
      issuedPermissions.0.via.0:
-        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}
      issuedPermissions.0.description:
+        "defines addresses that can pause or unpause ability to deposit tokens into strategies."
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      issuedPermissions.3:
+        {"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      issuedPermissions.2:
+        {"permission":"configure","to":"0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A","description":"can post data commitments to the DA bridge.","via":[]}
      issuedPermissions.1:
+        {"permission":"configure","to":"0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749","description":"can post data commitments to the DA bridge.","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.to:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "0x207E804758e28F2b3fD6E4219671B327100b82f8"
      issuedPermissions.0.via.0:
-        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}
      issuedPermissions.0.description:
+        "can register or change status of DA node operators."
    }
```

```diff
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1) {
    +++ description: Basic do-nothing investment strategy.
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.to:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "0x075a48633dc6845f92339741E9c96b88f1b2A86f"
      issuedPermissions.0.via.0:
-        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}
      issuedPermissions.0.description:
+        "defines addresses that can pause or unpause ability to deposit tokens into strategies."
    }
```

Generated with discovered.json: 0x856e8d101462721c93e61079414df593a1e69ba4

# Diff at Mon, 20 Jan 2025 11:09:44 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21628468
- current block number: 21628468

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21628468 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      directlyReceivedPermissions.0.target:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      directlyReceivedPermissions.0.from:
+        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
    }
```

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum.
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: Contract managing different investment strategies, forked from EigenLayer StrategyManager.
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

```diff
    contract ProxyAdmin (0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83) {
    +++ description: None
      directlyReceivedPermissions.4.target:
-        "0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"
      directlyReceivedPermissions.4.from:
+        "0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"
      directlyReceivedPermissions.3.target:
-        "0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1"
      directlyReceivedPermissions.3.from:
+        "0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1"
      directlyReceivedPermissions.2.target:
-        "0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"
      directlyReceivedPermissions.2.from:
+        "0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"
      directlyReceivedPermissions.1.target:
-        "0xA937660031787C4408587D2c6A67Ec4B260630F5"
      directlyReceivedPermissions.1.from:
+        "0xA937660031787C4408587D2c6A67Ec4B260630F5"
      directlyReceivedPermissions.0.target:
-        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
      directlyReceivedPermissions.0.from:
+        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
    }
```

```diff
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      receivedPermissions.1.target:
-        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      receivedPermissions.1.from:
+        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      receivedPermissions.0.target:
-        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      receivedPermissions.0.from:
+        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
    }
```

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.1.target:
-        "0x6667961f5e9C98A76a48767522150889703Ed77D"
      issuedPermissions.1.to:
+        "0x6667961f5e9C98A76a48767522150889703Ed77D"
      issuedPermissions.0.target:
-        "0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
      issuedPermissions.0.to:
+        "0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.1.target:
-        "0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749"
      issuedPermissions.1.to:
+        "0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749"
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract ProxyAdmin (0x47D58744D8515d9aaEAf961bc03625118bd91EBb) {
    +++ description: None
      directlyReceivedPermissions.4.target:
-        "0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"
      directlyReceivedPermissions.4.from:
+        "0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"
      directlyReceivedPermissions.3.target:
-        "0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"
      directlyReceivedPermissions.3.from:
+        "0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"
      directlyReceivedPermissions.2.target:
-        "0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"
      directlyReceivedPermissions.2.from:
+        "0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"
      directlyReceivedPermissions.1.target:
-        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
      directlyReceivedPermissions.1.from:
+        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
      directlyReceivedPermissions.0.target:
-        "0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"
      directlyReceivedPermissions.0.from:
+        "0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.17.target:
-        "0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"
      receivedPermissions.17.from:
+        "0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"
      receivedPermissions.16.target:
-        "0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"
      receivedPermissions.16.from:
+        "0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"
      receivedPermissions.15.target:
-        "0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1"
      receivedPermissions.15.from:
+        "0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1"
      receivedPermissions.14.target:
-        "0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"
      receivedPermissions.14.from:
+        "0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"
      receivedPermissions.13.target:
-        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      receivedPermissions.13.from:
+        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      receivedPermissions.12.target:
-        "0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"
      receivedPermissions.12.from:
+        "0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"
      receivedPermissions.11.target:
-        "0xA937660031787C4408587D2c6A67Ec4B260630F5"
      receivedPermissions.11.from:
+        "0xA937660031787C4408587D2c6A67Ec4B260630F5"
      receivedPermissions.10.target:
-        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      receivedPermissions.10.from:
+        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      receivedPermissions.9.target:
-        "0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"
      receivedPermissions.9.from:
+        "0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"
      receivedPermissions.8.target:
-        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
      receivedPermissions.8.from:
+        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
      receivedPermissions.7.target:
-        "0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"
      receivedPermissions.7.from:
+        "0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"
      receivedPermissions.6.target:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.6.from:
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.5.target:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      receivedPermissions.5.from:
+        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      receivedPermissions.4.target:
-        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      receivedPermissions.4.from:
+        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      receivedPermissions.3.target:
-        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
      receivedPermissions.3.from:
+        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
      receivedPermissions.2.target:
-        "0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"
      receivedPermissions.2.from:
+        "0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"
      receivedPermissions.1.target:
-        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      receivedPermissions.1.from:
+        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      receivedPermissions.0.target:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.0.from:
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      directlyReceivedPermissions.3.target:
-        "0xca35F8338054739D138884685e08b39EE2217794"
      directlyReceivedPermissions.3.from:
+        "0xca35F8338054739D138884685e08b39EE2217794"
      directlyReceivedPermissions.2.target:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
      directlyReceivedPermissions.2.from:
+        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
      directlyReceivedPermissions.1.target:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
      directlyReceivedPermissions.1.from:
+        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
      directlyReceivedPermissions.0.target:
-        "0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
      directlyReceivedPermissions.0.from:
+        "0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
    }
```

```diff
    contract EigenDataLayerChain (0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

```diff
    contract DataLayrServiceManager (0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1) {
    +++ description: This contract is the main entry point for data availability. It is responsible for storing transaction data headers and confirming the data store by verifying operators signatures.
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

```diff
    contract Lib_AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract PubkeyCompendium (0x92986cd63C3409b7dA2882624B6d6E7Cf660707a) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5) {
    +++ description: Basic do-nothing investment strategy.
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.target:
-        "0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
      issuedPermissions.0.to:
+        "0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
    }
```

```diff
    contract DataLayrChallenge (0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      directlyReceivedPermissions.4.target:
-        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      directlyReceivedPermissions.4.from:
+        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      directlyReceivedPermissions.3.target:
-        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      directlyReceivedPermissions.3.from:
+        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      directlyReceivedPermissions.2.target:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      directlyReceivedPermissions.2.from:
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      directlyReceivedPermissions.1.target:
-        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      directlyReceivedPermissions.1.from:
+        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      directlyReceivedPermissions.0.target:
-        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      directlyReceivedPermissions.0.from:
+        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
    }
```

```diff
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1) {
    +++ description: Basic do-nothing investment strategy.
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

```diff
    contract DataLayrChallengeUtils (0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

```diff
    contract Delegation (0xeA4F1fE4928f1f83a450899C068bcd455BaF4798) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
    }
```

Generated with discovered.json: 0xc255606c537d8bbcfd7ca92f9bdaa71f2e4b5217

# Diff at Wed, 15 Jan 2025 07:44:15 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3ea176aee1470e5ec80e65adfc81a954f84584d8 block: 20928041
- current block number: 21628468

## Description

Config related: displayName.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20928041 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      displayName:
+        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x56a3eef31355d8dbf683b9b688070ace8be3d26e

# Diff at Wed, 08 Jan 2025 09:03:45 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 20928041
- current block number: 20928041

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20928041 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0xe53857c87cf6112b4a07960caadccfe172c5ded2

# Diff at Fri, 01 Nov 2024 12:09:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 20928041
- current block number: 20928041

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20928041 (main branch discovery), not current.

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.10.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      directlyReceivedPermissions.3.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0xbf3b2b0c55f88708809475a0471e27cc05254127

# Diff at Tue, 29 Oct 2024 13:11:50 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 20928041
- current block number: 20928041

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20928041 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta:
+        {"FINALIZATION_PERIOD_SECONDS":{"description":"Challenge period (Number of seconds until a state root is finalized)."}}
    }
```

Generated with discovered.json: 0x9e2908657b6c49ed5d1c53be5fdf4ab31f42c7ee

# Diff at Mon, 21 Oct 2024 12:45:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20928041
- current block number: 20928041

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20928041 (main branch discovery), not current.

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum.
      descriptions:
-        ["This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum."]
      description:
+        "This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum."
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: Contract managing different investment strategies, forked from EigenLayer StrategyManager.
      descriptions:
-        ["Contract managing different investment strategies, forked from EigenLayer StrategyManager."]
      description:
+        "Contract managing different investment strategies, forked from EigenLayer StrategyManager."
    }
```

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      descriptions:
-        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
      description:
+        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      descriptions:
-        ["MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT."]
      description:
+        "MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT."
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      descriptions:
-        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      description:
+        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
    }
```

```diff
    contract DataLayrServiceManager (0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1) {
    +++ description: This contract is the main entry point for data availability. It is responsible for storing transaction data headers and confirming the data store by verifying operators signatures.
      descriptions:
-        ["This contract is the main entry point for data availability. It is responsible for storing transaction data headers and confirming the data store by verifying operators signatures."]
      description:
+        "This contract is the main entry point for data availability. It is responsible for storing transaction data headers and confirming the data store by verifying operators signatures."
    }
```

```diff
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      descriptions:
-        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      description:
+        "Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."
    }
```

```diff
    contract Lib_AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      descriptions:
-        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      description:
+        "Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      descriptions:
-        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
      description:
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
    }
```

```diff
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5) {
    +++ description: Basic do-nothing investment strategy.
      descriptions:
-        ["Basic do-nothing investment strategy."]
      description:
+        "Basic do-nothing investment strategy."
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      descriptions:
-        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
      description:
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
    }
```

```diff
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1) {
    +++ description: Basic do-nothing investment strategy.
      descriptions:
-        ["Basic do-nothing investment strategy."]
      description:
+        "Basic do-nothing investment strategy."
    }
```

Generated with discovered.json: 0x2cf5eca3597315276a12c07545e2e36da67e37d5

# Diff at Mon, 21 Oct 2024 11:07:37 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20928041
- current block number: 20928041

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20928041 (main branch discovery), not current.

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum.
      values.$pastUpgrades.1.2:
+        ["0x64F4244eEA17a361bb919A28F614C3ad1aC565ad"]
      values.$pastUpgrades.1.1:
-        ["0x64F4244eEA17a361bb919A28F614C3ad1aC565ad"]
+        "0x43792ca3e5547575169e63a6c3d65cb80aea4d078f8b74c67e0db11a14d64012"
      values.$pastUpgrades.0.2:
+        ["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]
      values.$pastUpgrades.0.1:
-        ["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]
+        "0x9d5d1ea782248f506d764d83e7cbf9f5f3b612481d064348e55e2b9192b6202b"
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: Contract managing different investment strategies, forked from EigenLayer StrategyManager.
      values.$pastUpgrades.1.2:
+        ["0x7C4813A9AF2FEA4ca765a26b05d128926E94e72E"]
      values.$pastUpgrades.1.1:
-        ["0x7C4813A9AF2FEA4ca765a26b05d128926E94e72E"]
+        "0xdbf4832652157cf7ac7025536a4ea46c98eb9ea0fd8aea5d9806ae0a88ec037f"
      values.$pastUpgrades.0.2:
+        ["0xa288E750401E6d15A62e3400C87d3ee331650a0C"]
      values.$pastUpgrades.0.1:
-        ["0xa288E750401E6d15A62e3400C87d3ee331650a0C"]
+        "0xeb7dc422709447d9ec652639cd04c817fe931d17a444f63c347c26b76aa64720"
    }
```

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades.0.2:
+        ["0xD1230865641561653406906Fb08873F011c19080"]
      values.$pastUpgrades.0.1:
-        ["0xD1230865641561653406906Fb08873F011c19080"]
+        "0xa5fff128e999954c7dfe8e3360d0844e439425124922e85cd32fdcf2e3582247"
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      values.$pastUpgrades.0.2:
+        ["0xCd368c1d80120b0Dd92447c87eB570154f8e685c"]
      values.$pastUpgrades.0.1:
-        ["0xCd368c1d80120b0Dd92447c87eB570154f8e685c"]
+        "0x8f7867724cfba4b9b1b19ca140711809b40dda9ae245caf7bcff9473a5a7e45e"
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades.0.2:
+        ["0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3"]
      values.$pastUpgrades.0.1:
-        ["0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3"]
+        "0x667a55493b70812eedb69586be570fa87bb305ff046ebd1419cdc71163f770ac"
    }
```

```diff
    contract EigenDataLayerChain (0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xDF401d4229Fc6cA52238f7e55A04FA8EBc24C55a"]
      values.$pastUpgrades.0.1:
-        ["0xDF401d4229Fc6cA52238f7e55A04FA8EBc24C55a"]
+        "0x2b2bda7f01a3baec5d0e7b369e36172365d35b9eb9137c074d3260308c838ce8"
    }
```

```diff
    contract DataLayrServiceManager (0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1) {
    +++ description: This contract is the main entry point for data availability. It is responsible for storing transaction data headers and confirming the data store by verifying operators signatures.
      values.$pastUpgrades.1.2:
+        ["0xAB42127980a3bff124E6465e097a5fC97228827e"]
      values.$pastUpgrades.1.1:
-        ["0xAB42127980a3bff124E6465e097a5fC97228827e"]
+        "0x8c0b0f089bb73496f62f5676329337f1c6df8c9678fced830fb8ae25573c04e0"
      values.$pastUpgrades.0.2:
+        ["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]
      values.$pastUpgrades.0.1:
-        ["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]
+        "0x09367d337ef0395ea117d413b4a06a2dca0e5e7e1f4e40270716e26dfe750a35"
    }
```

```diff
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.2.2:
+        ["0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308"]
      values.$pastUpgrades.2.1:
-        ["0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308"]
+        "0xa5fff128e999954c7dfe8e3360d0844e439425124922e85cd32fdcf2e3582247"
      values.$pastUpgrades.1.2:
+        ["0x0000000000000000000000000000000000000000"]
      values.$pastUpgrades.1.1:
-        ["0x0000000000000000000000000000000000000000"]
+        "0x667a55493b70812eedb69586be570fa87bb305ff046ebd1419cdc71163f770ac"
      values.$pastUpgrades.0.2:
+        ["0x4692363048d0F32a2dE7816860D48fff0c61B24B"]
      values.$pastUpgrades.0.1:
-        ["0x4692363048d0F32a2dE7816860D48fff0c61B24B"]
+        "0x3ef2116cdd9366a646b6625affcf0cbe96bb3c59c3ffc629432d3f79ff1f886c"
    }
```

```diff
    contract PubkeyCompendium (0x92986cd63C3409b7dA2882624B6d6E7Cf660707a) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x18Dd3cBE484f955217165FEaC6fe928D04a56a72"]
      values.$pastUpgrades.1.1:
-        ["0x18Dd3cBE484f955217165FEaC6fe928D04a56a72"]
+        "0x50bd8f78f61dc27f5c2359db587111c67e23cc9de4703a0c8e1657b351461e53"
      values.$pastUpgrades.0.2:
+        ["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]
      values.$pastUpgrades.0.1:
-        ["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]
+        "0x09d04d4b63ad6b712ebdfb04212905e21e2c64b5ba19cf01bfcc07d66dd652fb"
    }
```

```diff
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5) {
    +++ description: Basic do-nothing investment strategy.
      values.$pastUpgrades.0.2:
+        ["0x9FEcF38689349a5CFf97526610CdB27618edc6b9"]
      values.$pastUpgrades.0.1:
-        ["0x9FEcF38689349a5CFf97526610CdB27618edc6b9"]
+        "0xfbe66fac37b117b0700dd1c6711a91362ebf626904438f6f6c336b28db471d76"
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xAb00B934DE01c1b4931047125C2ba5B3d6186b85"]
      values.$pastUpgrades.1.1:
-        ["0xAb00B934DE01c1b4931047125C2ba5B3d6186b85"]
+        "0x199dbe55b2c0f54e8fa60a1eebcac985184a17b405e277c1abde3e8bd9524436"
      values.$pastUpgrades.0.2:
+        ["0xa288E750401E6d15A62e3400C87d3ee331650a0C"]
      values.$pastUpgrades.0.1:
-        ["0xa288E750401E6d15A62e3400C87d3ee331650a0C"]
+        "0x2cd887c0e49e302ecc909ae1ef5987405940228e4cae643f191801919e08a235"
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades.0.2:
+        ["0xe1399f54ba2597b4EaDA9E3450c34D393fb131A7"]
      values.$pastUpgrades.0.1:
-        ["0xe1399f54ba2597b4EaDA9E3450c34D393fb131A7"]
+        "0xa5fff128e999954c7dfe8e3360d0844e439425124922e85cd32fdcf2e3582247"
    }
```

```diff
    contract DataLayrChallenge (0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x6EE53D3d6e622Ac0296369445AFB3CBBDc57C066"]
      values.$pastUpgrades.1.1:
-        ["0x6EE53D3d6e622Ac0296369445AFB3CBBDc57C066"]
+        "0x957f5ec20d401a1a74111cb01b0f840afea478a31759b127b37ab8b7faaebb2d"
      values.$pastUpgrades.0.2:
+        ["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]
      values.$pastUpgrades.0.1:
-        ["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]
+        "0xb95bdea06d55863c8b2e41ca71ab8dbe459408d0017f2bbdfaef7e1bf30fbad1"
    }
```

```diff
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1) {
    +++ description: Basic do-nothing investment strategy.
      values.$pastUpgrades.0.2:
+        ["0x9FEcF38689349a5CFf97526610CdB27618edc6b9"]
      values.$pastUpgrades.0.1:
-        ["0x9FEcF38689349a5CFf97526610CdB27618edc6b9"]
+        "0x4a9c5808169c5a6fabfae05048c44c24dfb04d48815357a215a5af3809123f4f"
    }
```

```diff
    contract DataLayrChallengeUtils (0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xd8d731624d97a66e012E62208cFc921d7033c564"]
      values.$pastUpgrades.1.1:
-        ["0xd8d731624d97a66e012E62208cFc921d7033c564"]
+        "0xdde13172352499d10a1ff109d22d19980be5b84634ac36b003b0fb25eaf54508"
      values.$pastUpgrades.0.2:
+        ["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]
      values.$pastUpgrades.0.1:
-        ["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]
+        "0xfa65c0cef1bde23cdca16d9863bf43a83579f73cb40199ed18bda7e4853033df"
    }
```

```diff
    contract Delegation (0xeA4F1fE4928f1f83a450899C068bcd455BaF4798) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xAdA69A18B30B3B9235AB2748116bB9195e16aDba"]
      values.$pastUpgrades.1.1:
-        ["0xAdA69A18B30B3B9235AB2748116bB9195e16aDba"]
+        "0x609574ecb43797c58ee51ad0c87bdf5dc9f1b6a21f72406c1679f579bb865e5d"
      values.$pastUpgrades.0.2:
+        ["0xa288E750401E6d15A62e3400C87d3ee331650a0C"]
      values.$pastUpgrades.0.1:
-        ["0xa288E750401E6d15A62e3400C87d3ee331650a0C"]
+        "0xccf37452298ddc5f50e741118a64f4ee4b8ff9d1ea7c60bda84bf22a3c11a719"
    }
```

Generated with discovered.json: 0xc2f3a90e11e7fdd6cba7115ca15e9412c288ff61

# Diff at Wed, 16 Oct 2024 11:37:48 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 20928041
- current block number: 20928041

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20928041 (main branch discovery), not current.

```diff
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      roles:
-        ["Challenger","Guardian"]
      receivedPermissions:
+        [{"permission":"challenge","target":"0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"},{"permission":"guard","target":"0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"}]
    }
```

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}]}
      issuedPermissions.1:
+        {"permission":"propose","target":"0x6667961f5e9C98A76a48767522150889703Ed77D","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
      issuedPermissions.0.via.0:
-        {"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.1.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749"
      issuedPermissions.1.via.0:
-        {"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.target:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
      issuedPermissions.0.via.0:
-        {"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}
    }
```

Generated with discovered.json: 0xaab779aa74b0bcbb74641ca22b729257df8a023c

# Diff at Mon, 14 Oct 2024 10:52:53 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20928041
- current block number: 20928041

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20928041 (main branch discovery), not current.

```diff
    contract PauserRegistry (0x075a48633dc6845f92339741E9c96b88f1b2A86f) {
    +++ description: None
      sourceHashes:
+        ["0x8fa8f20d7c33aea934963671e5ac4fc1d3b586d40deb93cc4768d4a6ef323662"]
    }
```

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      template:
-        "opstack/ProxyAdmin"
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x68f689a23d3badd91255602a1eb13d4789baedc16d904c3103244642fc78ca8f"]
    }
```

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum.
      sourceHashes:
+        ["0x3f8d1d2461c05779ca5de685fd391f6a4c07e91953373effd46d11f72b025dc3","0x25c9049ce3c6e3d0fb455a5ceecf01cc2d9a92f415e869786ef2f2221e85b803"]
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: Contract managing different investment strategies, forked from EigenLayer StrategyManager.
      sourceHashes:
+        ["0x3f8d1d2461c05779ca5de685fd391f6a4c07e91953373effd46d11f72b025dc3","0x943049d488a42420a15934ca27ae2fc159c395727536ee64c38afdde4215c561"]
    }
```

```diff
    contract ProxyAdmin (0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83) {
    +++ description: None
      template:
-        "opstack/ProxyAdmin"
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0xae641c7d7a83bba7fa913b9544f946dc23ca0527c2f4abb9c6a3496f49375218"]
    }
```

```diff
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0x45368d302fba850124115aa8ee67238f47d47d89c2b1b8c5dfd39818369e6cea"]
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0x13e07c3c64aef03cfd7f5c01b2b1b443fd1dfb19c4128447fe316bb5fcd128cd"]
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0xb2a3bda11c08328ecb46ec5789f3264be5d816bc218a5024a4cafd1c59017160"]
    }
```

```diff
    contract ProxyAdmin (0x47D58744D8515d9aaEAf961bc03625118bd91EBb) {
    +++ description: None
      template:
-        "opstack/ProxyAdmin"
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0xae641c7d7a83bba7fa913b9544f946dc23ca0527c2f4abb9c6a3496f49375218"]
    }
```

```diff
    contract PauserRegistry2 (0x4ca725D446EcE6e3fFd3E072A6f2A6a16Ca492D0) {
    +++ description: None
      sourceHashes:
+        ["0x8fa8f20d7c33aea934963671e5ac4fc1d3b586d40deb93cc4768d4a6ef323662"]
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract EigenDataLayerChain (0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A) {
    +++ description: None
      sourceHashes:
+        ["0x63677738b5ca073872cd350783b51e6dcd4bf6469f02eadf4cead9aef171c781","0x5333d2d13f53d445ff99fbe5845e2658fbafd68944683fb56a2644d76e5a4f36"]
    }
```

```diff
    contract DataLayrServiceManager (0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1) {
    +++ description: This contract is the main entry point for data availability. It is responsible for storing transaction data headers and confirming the data store by verifying operators signatures.
      sourceHashes:
+        ["0x3f8d1d2461c05779ca5de685fd391f6a4c07e91953373effd46d11f72b025dc3","0xf52658c0dbe857c858ac93c9c3dad449fff36d7e6454b67ac61a5bf3dcecca30"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes:
+        ["0x6e4b297b822bdda2bb8bbf4dde360ee51379af5a0de55c0d726a2d7b68791bf7","0x430d270834512dafe98bf268d6912f12a10c5a6287e7463830a22e4616dd63a0"]
    }
```

```diff
    contract Lib_AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sourceHashes:
+        ["0x763c5728a19538783edf38c17731f9cf79ff6f38bfa4bce61333cef0aac5452e"]
    }
```

```diff
    contract GnosisSafe (0x7735cDcc85E63A7684C29652DbE8B845e0b4635A) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract PubkeyCompendium (0x92986cd63C3409b7dA2882624B6d6E7Cf660707a) {
    +++ description: None
      sourceHashes:
+        ["0x3f8d1d2461c05779ca5de685fd391f6a4c07e91953373effd46d11f72b025dc3","0x8ae883de7991fc1ec2291f58deabd148cec4b61384f2eafa6c703304b9a2c757"]
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      sourceHashes:
+        ["0x18e98a64fbfe011a7514d7a547900c02a3e0f9a49ab3413d517fd7e0e3c539dd","0x1cd5cb2fa146b2a5dfb07279a52cd93855b268115912df60292b18394cc532e8"]
    }
```

```diff
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5) {
    +++ description: Basic do-nothing investment strategy.
      sourceHashes:
+        ["0x3f8d1d2461c05779ca5de685fd391f6a4c07e91953373effd46d11f72b025dc3","0x20018f70ed5942c8b643f26e7f19c6d30f27dead8e6eb6f1127d87a2f2a04589"]
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      sourceHashes:
+        ["0x3f8d1d2461c05779ca5de685fd391f6a4c07e91953373effd46d11f72b025dc3","0xc65400995a550bff2a6272beee2e54f8cf8f9369406fe8531bd5d39add1635b7"]
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0x3a064711ad01291b3644b5f657fd8317cd07f19222c9f216e25557d4d69ea295"]
    }
```

```diff
    contract DataLayrChallenge (0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94) {
    +++ description: None
      sourceHashes:
+        ["0x3f8d1d2461c05779ca5de685fd391f6a4c07e91953373effd46d11f72b025dc3","0xe8b1ba037124dea50d3eec5112ed3b8507e29739b723810a9f6f00976b9e2d08"]
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      template:
-        "opstack/ProxyAdmin"
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x96d2f0fa1bd83ebd61ba6a2351c64c7fda7aa580b11ea67bb6bf4338e5c28512"]
    }
```

```diff
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1) {
    +++ description: Basic do-nothing investment strategy.
      sourceHashes:
+        ["0x3f8d1d2461c05779ca5de685fd391f6a4c07e91953373effd46d11f72b025dc3","0x20018f70ed5942c8b643f26e7f19c6d30f27dead8e6eb6f1127d87a2f2a04589"]
    }
```

```diff
    contract DataLayrChallengeUtils (0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D) {
    +++ description: None
      sourceHashes:
+        ["0x3f8d1d2461c05779ca5de685fd391f6a4c07e91953373effd46d11f72b025dc3","0x9dc36b80e92cea40c02d3b9d2684d85d4141dcab44cf882b91cf3148476432ee"]
    }
```

```diff
    contract Delegation (0xeA4F1fE4928f1f83a450899C068bcd455BaF4798) {
    +++ description: None
      sourceHashes:
+        ["0x3f8d1d2461c05779ca5de685fd391f6a4c07e91953373effd46d11f72b025dc3","0xa961eebaaac6cb33d38501294b0f98165b96d04af2f99311bd99b282798990be"]
    }
```

Generated with discovered.json: 0x245c7ed19c7553bb6880d725a68bbcc743ec7b08

# Diff at Wed, 09 Oct 2024 12:30:38 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@37683e2b3d0587372f886eef49e921277810c8bf block: 20675899
- current block number: 20928041

## Description

Move to discovery driven data.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20675899 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x3c3a81e81dc49A522A592e7622A7E711c06bf354"}]
      template:
+        "opstack/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x3c3a81e81dc49A522A592e7622A7E711c06bf354"}]
    }
```

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum.
      issuedPermissions.0.target:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb","delay":0}
      descriptions:
+        ["This contract stores the number of Mantle DA operators and their public keys. It also store the quorum threshold and the minimum stake required to be part of the quorum."]
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: Contract managing different investment strategies, forked from EigenLayer StrategyManager.
      issuedPermissions.0.target:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83","delay":0}
      descriptions:
+        ["Contract managing different investment strategies, forked from EigenLayer StrategyManager."]
    }
```

```diff
-   Status: DELETED
    contract CanonicalTransactionChain (0x291dc3819b863e19b0a9b9809F8025d2EB4aaE93)
    +++ description: None
```

```diff
    contract ProxyAdmin (0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x23754725a49c0f003C349A6C7869fF8609a7CEfd"},{"permission":"upgrade","target":"0xA937660031787C4408587D2c6A67Ec4B260630F5"},{"permission":"upgrade","target":"0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"},{"permission":"upgrade","target":"0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1"},{"permission":"upgrade","target":"0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"}]
      template:
+        "opstack/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x23754725a49c0f003C349A6C7869fF8609a7CEfd"},{"permission":"upgrade","target":"0xA937660031787C4408587D2c6A67Ec4B260630F5"},{"permission":"upgrade","target":"0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"},{"permission":"upgrade","target":"0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1"},{"permission":"upgrade","target":"0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"}]
    }
```

```diff
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      roles:
+        ["Challenger","Guardian"]
    }
```

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      template:
+        "opstack/L2OutputOracle"
      descriptions:
+        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT.
      issuedPermissions.0.target:
-        "0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd","delay":0}
      descriptions:
+        ["MNT token contract: Mantle uses Mantle (MNT) as the designated gas token, allowing users pay for gas in MNT."]
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.via.0:
-        {"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}
      template:
+        "opstack/SystemConfig"
      descriptions:
+        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      fieldMeta:
+        {"gasLimit":{"severity":"LOW","description":"Gas limit for blocks on L2."}}
    }
```

```diff
    contract ProxyAdmin (0x47D58744D8515d9aaEAf961bc03625118bd91EBb) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"},{"permission":"upgrade","target":"0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"},{"permission":"upgrade","target":"0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"},{"permission":"upgrade","target":"0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"},{"permission":"upgrade","target":"0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"}]
      template:
+        "opstack/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"},{"permission":"upgrade","target":"0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"},{"permission":"upgrade","target":"0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"},{"permission":"upgrade","target":"0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"},{"permission":"upgrade","target":"0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"}]
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      receivedPermissions.17:
+        {"permission":"upgrade","target":"0xeA4F1fE4928f1f83a450899C068bcd455BaF4798","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      receivedPermissions.16:
+        {"permission":"upgrade","target":"0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D","via":[{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]}
      receivedPermissions.15:
+        {"permission":"upgrade","target":"0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      receivedPermissions.14:
+        {"permission":"upgrade","target":"0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94","via":[{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]}
      receivedPermissions.13:
+        {"permission":"upgrade","target":"0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.12:
+        {"permission":"upgrade","target":"0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      receivedPermissions.11:
+        {"permission":"upgrade","target":"0xA937660031787C4408587D2c6A67Ec4B260630F5","via":[{"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}]}
      receivedPermissions.10:
+        {"permission":"upgrade","target":"0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012","description":"upgrading bridge implementation allows to access all funds and change every system component.","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.9:
+        {"permission":"upgrade","target":"0x92986cd63C3409b7dA2882624B6d6E7Cf660707a","via":[{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","target":"0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1","via":[{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0x427Ea0710FA5252057F0D88274f7aeb308386cAf","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0x3c3a81e81dc49A522A592e7622A7E711c06bf354","via":[{"address":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd"}]}
      receivedPermissions.4.target:
-        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
+        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      receivedPermissions.3.target:
-        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
+        "0x23754725a49c0f003C349A6C7869fF8609a7CEfd"
      receivedPermissions.3.via.0.address:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
      receivedPermissions.2.target:
-        "0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"
+        "0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"
      receivedPermissions.2.via:
+        [{"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}]
      receivedPermissions.1.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.1.target:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      receivedPermissions.1.description:
+        "set and change address mappings."
      receivedPermissions.0.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.0.target:
-        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.0.via:
-        [{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]
      receivedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      directlyReceivedPermissions.3:
+        {"permission":"act","target":"0xca35F8338054739D138884685e08b39EE2217794"}
      directlyReceivedPermissions.2:
+        {"permission":"act","target":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb"}
      directlyReceivedPermissions.1:
+        {"permission":"act","target":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"}
      directlyReceivedPermissions.0.target:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x0cac2B1a172ac24012621101634DD5ABD6399ADd"
    }
```

```diff
    contract DataLayrServiceManager (0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1) {
    +++ description: This contract is the main entry point for data availability. It is responsible for storing transaction data headers and confirming the data store by verifying operators signatures.
      issuedPermissions.0.target:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb","delay":0}
      descriptions:
+        ["This contract is the main entry point for data availability. It is responsible for storing transaction data headers and confirming the data store by verifying operators signatures."]
    }
```

```diff
-   Status: DELETED
    contract ChainStorageContainerCTC (0x5Dd48eF85B99E3e3d711Ca8B41cBC07dA1677F3E)
    +++ description: None
```

```diff
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      template:
+        "opstack/L1CrossDomainMessenger"
      descriptions:
+        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      categories:
+        ["Core"]
    }
```

```diff
    contract Lib_AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      name:
-        "AddressManager"
+        "Lib_AddressManager"
      values.BondManager:
-        "0x0000000000000000000000000000000000000000"
      values.CanonicalTransactionChain:
-        "0x291dc3819b863e19b0a9b9809F8025d2EB4aaE93"
      values.ChainStorageContainerCTC:
-        "0x5Dd48eF85B99E3e3d711Ca8B41cBC07dA1677F3E"
      values.ChainStorageContainerSCC:
-        "0xd3f0BD982D72e28cccc69e0A9dA439e9D587b3bD"
      values.FraudVerifier:
-        "0x0000000000000000000000000000000000000000"
      values.L1CrossDomainMessenger:
-        "0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308"
      values.L1CrossDomainMessengerProxy:
-        "0x676A795fe6E43C17c668de16730c3F690FEB7120"
      values.L1MantleAddress:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      values.L1StandardBridgeProxy:
-        "0x0000000000000000000000000000000000000000"
      values.proposer:
-        "0x0000000000000000000000000000000000000000"
      values.rolluper:
-        "0x6667961f5e9C98A76a48767522150889703Ed77D"
      values.sequencer:
-        "0x0000000000000000000000000000000000000000"
      values.StateCommitmentChain:
-        "0x89E9D387555AF0cDE22cb98833Bae40d640AD7fa"
      values.TssGroupManager:
-        "0xF7576237087F808eB39531cA490b4F8eFd4a0c69"
      values.TssGroupManagerProxy:
-        "0x399ca67660B79F7aA8A7Efd5BEF9836A4c19CACF"
      values.TssStakingSlashing:
-        "0x09b276F9EcB83Fb6a37970e655863B04143Dc431"
      values.TssStakingSlashingProxy:
-        "0x78CF48880E9e1b3ab209779c0D8A76f611e53e81"
      template:
+        "opstack/AddressManager"
      displayName:
+        "AddressManager"
      descriptions:
+        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      issuedPermissions:
+        [{"permission":"configure","target":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0,"description":"set and change address mappings."}]}]
    }
```

```diff
-   Status: DELETED
    contract StateCommitmentChain (0x89E9D387555AF0cDE22cb98833Bae40d640AD7fa)
    +++ description: None
```

```diff
    contract PubkeyCompendium (0x92986cd63C3409b7dA2882624B6d6E7Cf660707a) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb","delay":0}
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
      template:
+        "opstack/L1StandardBridge"
      descriptions:
+        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
    }
```

```diff
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5) {
    +++ description: Basic do-nothing investment strategy.
      issuedPermissions.0.target:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83","delay":0}
      descriptions:
+        ["Basic do-nothing investment strategy."]
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83","delay":0}
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      template:
+        "opstack/OptimismPortal"
      descriptions:
+        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
    }
```

```diff
    contract DataLayrChallenge (0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb","delay":0}
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      directlyReceivedPermissions.4:
+        {"permission":"upgrade","target":"0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"}
      directlyReceivedPermissions.3.target:
-        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
+        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      directlyReceivedPermissions.3.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
      directlyReceivedPermissions.2.target:
-        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      directlyReceivedPermissions.1.target:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      directlyReceivedPermissions.0.permission:
-        "upgrade"
+        "configure"
      directlyReceivedPermissions.0.target:
-        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
+        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1) {
    +++ description: Basic do-nothing investment strategy.
      issuedPermissions.0.target:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83","delay":0}
      descriptions:
+        ["Basic do-nothing investment strategy."]
    }
```

```diff
    contract DataLayrChallengeUtils (0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x47D58744D8515d9aaEAf961bc03625118bd91EBb"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb","delay":0}
    }
```

```diff
-   Status: DELETED
    contract ChainStorageContainerSCC (0xd3f0BD982D72e28cccc69e0A9dA439e9D587b3bD)
    +++ description: None
```

```diff
    contract Delegation (0xeA4F1fE4928f1f83a450899C068bcd455BaF4798) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83","delay":0}
    }
```

Generated with discovered.json: 0x4bc1aea05c2646ed4a46497d6d84f24ee0904a70

# Diff at Tue, 01 Oct 2024 10:52:32 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20675899
- current block number: 20675899

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20675899 (main branch discovery), not current.

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-28T06:00:47.000Z",["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]],["2023-06-28T06:05:35.000Z",["0x64F4244eEA17a361bb919A28F614C3ad1aC565ad"]]]
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-28T05:42:35.000Z",["0xa288E750401E6d15A62e3400C87d3ee331650a0C"]],["2023-06-28T05:46:11.000Z",["0x7C4813A9AF2FEA4ca765a26b05d128926E94e72E"]]]
    }
```

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-15T08:19:35.000Z",["0xD1230865641561653406906Fb08873F011c19080"]]]
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-20T06:16:35.000Z",["0xCd368c1d80120b0Dd92447c87eB570154f8e685c"]]]
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-15T01:47:47.000Z",["0x6Dbb7D9C5dC60844B8CF442ddC6Be081c060B2E3"]]]
    }
```

```diff
    contract EigenDataLayerChain (0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-07-02T07:18:23.000Z",["0xDF401d4229Fc6cA52238f7e55A04FA8EBc24C55a"]]]
    }
```

```diff
    contract DataLayrServiceManager (0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-28T05:59:35.000Z",["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]],["2023-06-28T06:04:23.000Z",["0xAB42127980a3bff124E6465e097a5fC97228827e"]]]
    }
```

```diff
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-28T13:13:59.000Z",["0x4692363048d0F32a2dE7816860D48fff0c61B24B"]],["2024-03-15T01:47:47.000Z",["0x0000000000000000000000000000000000000000"]],["2024-03-15T08:19:35.000Z",["0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308"]]]
      values.$upgradeCount:
+        3
    }
```

```diff
    contract PubkeyCompendium (0x92986cd63C3409b7dA2882624B6d6E7Cf660707a) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-28T05:59:59.000Z",["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]],["2023-06-28T06:04:47.000Z",["0x18Dd3cBE484f955217165FEaC6fe928D04a56a72"]]]
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-28T05:48:11.000Z",["0x9FEcF38689349a5CFf97526610CdB27618edc6b9"]]]
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-28T05:42:59.000Z",["0xa288E750401E6d15A62e3400C87d3ee331650a0C"]],["2023-06-28T05:46:35.000Z",["0xAb00B934DE01c1b4931047125C2ba5B3d6186b85"]]]
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-15T08:19:35.000Z",["0xe1399f54ba2597b4EaDA9E3450c34D393fb131A7"]]]
    }
```

```diff
    contract DataLayrChallenge (0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-28T06:00:23.000Z",["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]],["2023-06-28T06:05:11.000Z",["0x6EE53D3d6e622Ac0296369445AFB3CBBDc57C066"]]]
    }
```

```diff
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-28T05:47:23.000Z",["0x9FEcF38689349a5CFf97526610CdB27618edc6b9"]]]
    }
```

```diff
    contract DataLayrChallengeUtils (0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-28T05:59:11.000Z",["0x4b64d1Fd7cf1230468AEdF3a401cFe74cA9B366f"]],["2023-06-28T06:03:47.000Z",["0xd8d731624d97a66e012E62208cFc921d7033c564"]]]
    }
```

```diff
    contract Delegation (0xeA4F1fE4928f1f83a450899C068bcd455BaF4798) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-06-28T05:41:47.000Z",["0xa288E750401E6d15A62e3400C87d3ee331650a0C"]],["2023-06-28T05:45:11.000Z",["0xAdA69A18B30B3B9235AB2748116bB9195e16aDba"]]]
    }
```

Generated with discovered.json: 0x526487d00c87592c0df139620a2a63ce4ceb29ce

# Diff at Sun, 08 Sep 2024 17:18:43 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fd881462cca0d7ef4519f907f3c6cfd5fe1cde8f block: 20675899
- current block number: 20675899

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20675899 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      descriptions:
-        ["It can act on behalf of 0xca35F8338054739D138884685e08b39EE2217794, inheriting its permissions."]
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","target":"0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012","via":[{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]}
      receivedPermissions.2:
+        {"permission":"upgrade","target":"0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"}
      receivedPermissions.1.target:
-        "0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      receivedPermissions.1.via:
+        [{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]
      receivedPermissions.0.permission:
-        "configure"
+        "upgrade"
      receivedPermissions.0.target:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
      receivedPermissions.0.via:
+        [{"address":"0xca35F8338054739D138884685e08b39EE2217794"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0xca35F8338054739D138884685e08b39EE2217794"}]
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xca35F8338054739D138884685e08b39EE2217794"
+        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      issuedPermissions.0.via.0:
+        {"address":"0xca35F8338054739D138884685e08b39EE2217794","delay":0}
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"configure","target":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[]}]
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"},{"permission":"upgrade","target":"0x427Ea0710FA5252057F0D88274f7aeb308386cAf"},{"permission":"upgrade","target":"0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"},{"permission":"upgrade","target":"0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"}]
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"},{"permission":"upgrade","target":"0x427Ea0710FA5252057F0D88274f7aeb308386cAf"},{"permission":"upgrade","target":"0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"},{"permission":"upgrade","target":"0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"}]
    }
```

Generated with discovered.json: 0xd84b7f1294db4201d0ccc3fa0b7e535ebfd494af

# Diff at Wed, 04 Sep 2024 08:04:35 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@878a951312cec062f5003f6749f781861b0cdba1 block: 20433272
- current block number: 20675899

## Description

One signer of MantleEngineeringMultisig is changed.

## Watched changes

```diff
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      values.$members.3:
-        "0x66f13847536153eFFFFdfD7Bd4Dea5eD3F60f639"
+        "0x00da2F87c56C3a19BD863613995705095F55b524"
    }
```

Generated with discovered.json: 0x504f9af21a4c06cbc2570fc45c518eac5f65a44a

# Diff at Fri, 30 Aug 2024 07:53:40 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20433272
- current block number: 20433272

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20433272 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract ProxyAdmin (0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83) {
    +++ description: None
      receivedPermissions.4.via:
-        []
      receivedPermissions.3.via:
-        []
      receivedPermissions.2.via:
-        []
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract ProxyAdmin (0x47D58744D8515d9aaEAf961bc03625118bd91EBb) {
    +++ description: None
      receivedPermissions.4.via:
-        []
      receivedPermissions.3.via:
-        []
      receivedPermissions.2.via:
-        []
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: It can act on behalf of 0xca35F8338054739D138884685e08b39EE2217794, inheriting its permissions.
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      receivedPermissions.3.via:
-        []
      receivedPermissions.2.via:
-        []
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0xf0434885c949482e2f00d4ee14e60b71354d2882

# Diff at Fri, 23 Aug 2024 09:53:16 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20433272
- current block number: 20433272

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20433272 (main branch discovery), not current.

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract EigenDataLayerChain (0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract DataLayrServiceManager (0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract PubkeyCompendium (0x92986cd63C3409b7dA2882624B6d6E7Cf660707a) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract DataLayrChallenge (0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract DataLayrChallengeUtils (0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract Delegation (0xeA4F1fE4928f1f83a450899C068bcd455BaF4798) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

Generated with discovered.json: 0x877e6cb0131e4f2a7530ddf4b9ac44004723cc22

# Diff at Wed, 21 Aug 2024 10:04:02 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20433272
- current block number: 20433272

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20433272 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x3c3a81e81dc49A522A592e7622A7E711c06bf354"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x3c3a81e81dc49A522A592e7622A7E711c06bf354","via":[]}]
    }
```

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb","via":[]}]
    }
```

```diff
    contract InvestmentManager (0x23754725a49c0f003C349A6C7869fF8609a7CEfd) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x23754725a49c0f003C349A6C7869fF8609a7CEfd","0xA937660031787C4408587D2c6A67Ec4B260630F5","0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01","0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1","0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x23754725a49c0f003C349A6C7869fF8609a7CEfd","via":[]},{"permission":"upgrade","target":"0xA937660031787C4408587D2c6A67Ec4B260630F5","via":[]},{"permission":"upgrade","target":"0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01","via":[]},{"permission":"upgrade","target":"0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1","via":[]},{"permission":"upgrade","target":"0xeA4F1fE4928f1f83a450899C068bcd455BaF4798","via":[]}]
    }
```

```diff
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xca35F8338054739D138884685e08b39EE2217794","via":[]}]
    }
```

```diff
    contract L1MantleToken (0x3c3a81e81dc49A522A592e7622A7E711c06bf354) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x0cac2B1a172ac24012621101634DD5ABD6399ADd","via":[]}]
    }
```

```diff
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xca35F8338054739D138884685e08b39EE2217794","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x47D58744D8515d9aaEAf961bc03625118bd91EBb) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x1eD35B793d887e028493dAC4a11AA5Feb811dd67","0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1","0x92986cd63C3409b7dA2882624B6d6E7Cf660707a","0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D","0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x1eD35B793d887e028493dAC4a11AA5Feb811dd67","via":[]},{"permission":"upgrade","target":"0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1","via":[]},{"permission":"upgrade","target":"0x92986cd63C3409b7dA2882624B6d6E7Cf660707a","via":[]},{"permission":"upgrade","target":"0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94","via":[]},{"permission":"upgrade","target":"0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D","via":[]}]
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: It can act on behalf of 0xca35F8338054739D138884685e08b39EE2217794, inheriting its permissions.
      assignedPermissions:
-        {"upgrade":["0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"],"configure":["0xca35F8338054739D138884685e08b39EE2217794"]}
      receivedPermissions:
+        [{"permission":"configure","target":"0xca35F8338054739D138884685e08b39EE2217794","via":[]},{"permission":"upgrade","target":"0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A","via":[]}]
    }
```

```diff
    contract EigenDataLayerChain (0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[]}]
    }
```

```diff
    contract DataLayrServiceManager (0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb","via":[]}]
    }
```

```diff
    contract PubkeyCompendium (0x92986cd63C3409b7dA2882624B6d6E7Cf660707a) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xca35F8338054739D138884685e08b39EE2217794","via":[]}]
    }
```

```diff
    contract MantleSecondStrat (0xA937660031787C4408587D2c6A67Ec4B260630F5) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83","via":[]}]
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83","via":[]}]
    }
```

```diff
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xca35F8338054739D138884685e08b39EE2217794","via":[]}]
    }
```

```diff
    contract DataLayrChallenge (0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","0x427Ea0710FA5252057F0D88274f7aeb308386cAf","0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012","0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"]}
      issuedPermissions:
+        [{"permission":"configure","target":"0x4e59e778a0fb77fBb305637435C62FaeD9aED40f","via":[]}]
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","via":[]},{"permission":"upgrade","target":"0x427Ea0710FA5252057F0D88274f7aeb308386cAf","via":[]},{"permission":"upgrade","target":"0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012","via":[]},{"permission":"upgrade","target":"0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb","via":[]}]
    }
```

```diff
    contract MantleFirstStrat (0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83","via":[]}]
    }
```

```diff
    contract DataLayrChallengeUtils (0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x47D58744D8515d9aaEAf961bc03625118bd91EBb","via":[]}]
    }
```

```diff
    contract Delegation (0xeA4F1fE4928f1f83a450899C068bcd455BaF4798) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83","via":[]}]
    }
```

Generated with discovered.json: 0x1e623bbead202cc00edaf74464ffdc390a2e1e8e

# Diff at Fri, 09 Aug 2024 12:00:25 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 20433272
- current block number: 20433272

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20433272 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83) {
    +++ description: None
      assignedPermissions.upgrade.4:
-        "0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"
+        "0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"
      assignedPermissions.upgrade.3:
-        "0xA937660031787C4408587D2c6A67Ec4B260630F5"
+        "0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1"
      assignedPermissions.upgrade.2:
-        "0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"
+        "0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"
      assignedPermissions.upgrade.1:
-        "0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1"
+        "0xA937660031787C4408587D2c6A67Ec4B260630F5"
    }
```

```diff
    contract ProxyAdmin (0x47D58744D8515d9aaEAf961bc03625118bd91EBb) {
    +++ description: None
      assignedPermissions.upgrade.4:
-        "0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"
+        "0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"
      assignedPermissions.upgrade.3:
-        "0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"
+        "0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"
      assignedPermissions.upgrade.2:
-        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
+        "0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"
      assignedPermissions.upgrade.1:
-        "0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"
+        "0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1"
      assignedPermissions.upgrade.0:
-        "0x92986cd63C3409b7dA2882624B6d6E7Cf660707a"
+        "0x1eD35B793d887e028493dAC4a11AA5Feb811dd67"
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      assignedPermissions.upgrade.3:
-        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
+        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      assignedPermissions.upgrade.2:
-        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
+        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
      assignedPermissions.upgrade.1:
-        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
+        "0x427Ea0710FA5252057F0D88274f7aeb308386cAf"
      assignedPermissions.upgrade.0:
-        "0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012"
+        "0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481"
    }
```

Generated with discovered.json: 0x12ff3e5e8ad11504598d06b204dad21c188db736

# Diff at Fri, 09 Aug 2024 10:10:31 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20433272
- current block number: 20433272

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20433272 (main branch discovery), not current.

```diff
    contract MantleTokenProxyAdmin (0x0cac2B1a172ac24012621101634DD5ABD6399ADd) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x3c3a81e81dc49A522A592e7622A7E711c06bf354"]
      assignedPermissions.upgrade:
+        ["0x3c3a81e81dc49A522A592e7622A7E711c06bf354"]
    }
```

```diff
    contract ProxyAdmin (0x2Cd33d3DC4d6Ea24B6941e4741F4Bf4772929e83) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x23754725a49c0f003C349A6C7869fF8609a7CEfd","0xA937660031787C4408587D2c6A67Ec4B260630F5","0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01","0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1","0xeA4F1fE4928f1f83a450899C068bcd455BaF4798"]
      assignedPermissions.upgrade:
+        ["0x23754725a49c0f003C349A6C7869fF8609a7CEfd","0xCAD08A7B9eF6ADeFAef08d0d85a577a288F93Ee1","0xeA4F1fE4928f1f83a450899C068bcd455BaF4798","0xA937660031787C4408587D2c6A67Ec4B260630F5","0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01"]
    }
```

```diff
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      values.$multisigThreshold:
-        "3 of 7 (43%)"
      values.getOwners:
-        ["0xC37642355c18ec9c3b3268AAC67e33516aa115eb","0x207E804758e28F2b3fD6E4219671B327100b82f8","0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317","0x66f13847536153eFFFFdfD7Bd4Dea5eD3F60f639","0xbE73dea9c8DcDdB6b03F7e5797b85982065fe34e","0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8","0x915dc866e2e5E64f912A5ac1D40E3be4597F172a"]
      values.getThreshold:
-        3
      values.$members:
+        ["0xC37642355c18ec9c3b3268AAC67e33516aa115eb","0x207E804758e28F2b3fD6E4219671B327100b82f8","0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317","0x66f13847536153eFFFFdfD7Bd4Dea5eD3F60f639","0xbE73dea9c8DcDdB6b03F7e5797b85982065fe34e","0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8","0x915dc866e2e5E64f912A5ac1D40E3be4597F172a"]
      values.$threshold:
+        3
      values.multisigThreshold:
+        "3 of 7 (43%)"
    }
```

```diff
    contract ProxyAdmin (0x47D58744D8515d9aaEAf961bc03625118bd91EBb) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x1eD35B793d887e028493dAC4a11AA5Feb811dd67","0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1","0x92986cd63C3409b7dA2882624B6d6E7Cf660707a","0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D","0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94"]
      assignedPermissions.upgrade:
+        ["0x92986cd63C3409b7dA2882624B6d6E7Cf660707a","0x1eD35B793d887e028493dAC4a11AA5Feb811dd67","0x5BD63a7ECc13b955C4F57e3F12A64c10263C14c1","0xc9C24f1aaD2614E81f033746292F5Dc5d7Ccad94","0xCDC78c5eaea2dE33B00a9200Ee1700937fb0f55D"]
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: It can act on behalf of 0xca35F8338054739D138884685e08b39EE2217794, inheriting its permissions.
      assignedPermissions.admin:
-        ["0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"]
      assignedPermissions.owner:
-        ["0xca35F8338054739D138884685e08b39EE2217794"]
      assignedPermissions.upgrade:
+        ["0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"]
      assignedPermissions.configure:
+        ["0xca35F8338054739D138884685e08b39EE2217794"]
      values.$multisigThreshold:
-        "6 of 13 (46%)"
      values.getOwners:
-        ["0xf73546Da2F971bD0Ed1b3c5F9C01092180Db5089","0x61Af7a48B0EeA8481E5A055A35f829d0e8505fE3","0x422f2df38B96395A7E61d4C02aDd4413bb79A9FC","0x207E804758e28F2b3fD6E4219671B327100b82f8","0xbE73dea9c8DcDdB6b03F7e5797b85982065fe34e","0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317","0x7735cDcc85E63A7684C29652DbE8B845e0b4635A","0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8","0xf5b16239f88B54894e03e0293d3d7FDdEb9f9070","0xe75D7324d6BC4E70A200c5E268160332F43b2d2B","0x3000BE80ad204D327990eB403654aCd1Eaa8eCeb","0xc4143711aA5bd6d37F1b0A690120AA5859e32A93","0x915dc866e2e5E64f912A5ac1D40E3be4597F172a"]
      values.getThreshold:
-        6
      values.$members:
+        ["0xf73546Da2F971bD0Ed1b3c5F9C01092180Db5089","0x61Af7a48B0EeA8481E5A055A35f829d0e8505fE3","0x422f2df38B96395A7E61d4C02aDd4413bb79A9FC","0x207E804758e28F2b3fD6E4219671B327100b82f8","0xbE73dea9c8DcDdB6b03F7e5797b85982065fe34e","0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317","0x7735cDcc85E63A7684C29652DbE8B845e0b4635A","0x3Dc5FcB0Ad5835C6059112e51A75b57DBA668eB8","0xf5b16239f88B54894e03e0293d3d7FDdEb9f9070","0xe75D7324d6BC4E70A200c5E268160332F43b2d2B","0x3000BE80ad204D327990eB403654aCd1Eaa8eCeb","0xc4143711aA5bd6d37F1b0A690120AA5859e32A93","0x915dc866e2e5E64f912A5ac1D40E3be4597F172a"]
      values.$threshold:
+        6
      values.multisigThreshold:
+        "6 of 13 (46%)"
    }
```

```diff
    contract GnosisSafe (0x7735cDcc85E63A7684C29652DbE8B845e0b4635A) {
    +++ description: None
      values.$multisigThreshold:
-        "2 of 2 (100%)"
      values.getOwners:
-        ["0x5881541E79f5D9d5d72c87E8Ea6F681CAb289B12","0x2288226d687c01B7332c2A99A0C5A4a112c63f1e"]
      values.getThreshold:
-        2
      values.$members:
+        ["0x5881541E79f5D9d5d72c87E8Ea6F681CAb289B12","0x2288226d687c01B7332c2A99A0C5A4a112c63f1e"]
      values.$threshold:
+        2
      values.multisigThreshold:
+        "2 of 2 (100%)"
    }
```

```diff
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","0x427Ea0710FA5252057F0D88274f7aeb308386cAf","0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012","0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"]
      assignedPermissions.upgrade:
+        ["0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012","0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb","0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481","0x427Ea0710FA5252057F0D88274f7aeb308386cAf"]
    }
```

Generated with discovered.json: 0x47f246c1b4fd1e4a70f61cb95293dbfa09886564

# Diff at Thu, 01 Aug 2024 11:03:10 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@03fdf86a062c9d83062b678171d068bd5c4a79aa block: 19531981
- current block number: 20433272

## Description

Add the total stake for of MantleDA.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19531981 (main branch discovery), not current.

```diff
    contract BLSRegistry (0x1eD35B793d887e028493dAC4a11AA5Feb811dd67) {
    +++ description: None
      values.totalStake:
+        ["1000000000000000000000000",0]
    }
```

```diff
    contract MantleEngineeringMultisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      name:
-        "Owner2Multisig"
+        "MantleEngineeringMultisig"
    }
```

```diff
    contract MantleSecurityMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: It can act on behalf of 0xca35F8338054739D138884685e08b39EE2217794, inheriting its permissions.
      name:
-        "OwnerMultisig"
+        "MantleSecurityMultisig"
    }
```

```diff
    contract RegistryPermission (0xBcF6d8273DAF842b6Fc288b08E48C438Fa911D01) {
    +++ description: None
      values.dataStorePermission:
+        ["0x2f40D796917ffB642bD2e2bdD2C762A5e40fd749","0x50Fa427235C7C8cAA4A0C21b5009f5a0d015B23A"]
      values.deregisterOperatorPermission:
+        []
      values.registerOperatorPermission:
+        ["0x1888e4aC2Ab37A73B33448B87bABdD1ce1dcBAbe","0x717c3DC6Df69c316d6Ac593077BC84Cc86f214A4","0x8BEF0466b7C2CbFD753eF340e062dF06E93ADA7f","0xc1dEd495E1dDf089B2b41d6397C0aBa04BDA1A21","0x6cc5A6F5a9E4757790e4068Aa9757226Cb854B64","0x550b3CB2D5fB5E4F0A08322CaC7b04291558CDa8","0x8A3D6c77E5BAcE8cb0822B28E4Fc56FC06fB5645","0xB61298691FE0df10634A67dd83b2253E74cbF7fb","0xcEb157a9bB9c80a845d5924e8CEAA591Caf705a5","0x0B6F2C77C3740A5e6f88A4eCdd02C10BE8a2e323"]
    }
```

Generated with discovered.json: 0x565461d71ce076e91d1237caa87e8dd7846f5c5e

# Diff at Thu, 18 Jul 2024 10:31:51 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@d89fe52cb65d643cef712d1d7910564a7acf2dce block: 19531981
- current block number: 19531981

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19531981 (main branch discovery), not current.

```diff
    contract OwnerMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      descriptions:
+        ["It can act on behalf of 0xca35F8338054739D138884685e08b39EE2217794, inheriting its permissions."]
    }
```

Generated with discovered.json: 0x3515691705b04980bf76d4b6f6cc0b6ce2f50896

# Diff at Thu, 28 Mar 2024 10:21:51 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@dd32bb06b292cc8459fb09925454ee3a90f5c27e block: 19477042
- current block number: 19531981

## Description

Update discovery to include the multisig threshold.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19477042 (main branch discovery), not current.

```diff
    contract Owner2Multisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
    +++ description: None
      upgradeability.threshold:
+        "3 of 7 (43%)"
    }
```

```diff
    contract OwnerMultisig (0x4e59e778a0fb77fBb305637435C62FaeD9aED40f) {
    +++ description: None
      upgradeability.threshold:
+        "6 of 13 (46%)"
    }
```

```diff
    contract GnosisSafe (0x7735cDcc85E63A7684C29652DbE8B845e0b4635A) {
    +++ description: None
      upgradeability.threshold:
+        "2 of 2 (100%)"
    }
```

Generated with discovered.json: 0xc9d1fbc1a9147a6b42e379d18dc691e2e6e62438

# Diff at Wed, 20 Mar 2024 16:17:11 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@88f881ab370a6b85fd531f2bc620891afd1f41bb block: 19469245
- current block number: 19477042

## Description

Removed from discovery not utilized old contracts.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19469245 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract TssGroupManager (0x399ca67660B79F7aA8A7Efd5BEF9836A4c19CACF)
    +++ description: None
```

```diff
-   Status: DELETED
    contract TssStakingSlashing (0x78CF48880E9e1b3ab209779c0D8A76f611e53e81)
    +++ description: None
```

```diff
-   Status: DELETED
    contract TssDelegationSlasher (0x910265C29c099eAc87EF6d374b6f3bE45B516EB7)
    +++ description: None
```

```diff
-   Status: DELETED
    contract TssDelegationManager (0xA90FCe37D274e673f3850b835F18790542b1755d)
    +++ description: None
```

```diff
-   Status: DELETED
    contract TssDelegation (0xd4B5E3D46D202C3523C3Ad89dfe74eC272BFC96A)
    +++ description: None
```

Generated with discovered.json: 0x69e2aa7bef3e340dd92701d3a1b540b16e9354b4

# Diff at Tue, 19 Mar 2024 14:00:41 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@ed3dd09f83459eadf3704e0797de8bbf1ae98817 block: 18469566
- current block number: 19469245

## Description

Update discovery to include the multisig threshold.

## Watched changes

```diff
-   Status: DELETED
    contract BondManager (0x31aBe1c466C2A8b95fd84258dD1471472979B650)
    +++ description: None
```

```diff
-   Status: DELETED
    contract VerifierEntry (0x3F77D44E1789D47e076a4d5f2779a1fCAb821C2a)
    +++ description: None
```

```diff
-   Status: DELETED
    contract GnosisSafe (0x47336ae44F573a7C3C41a9ae04A9D48E5dFD8f8E)
    +++ description: None
```

```diff
    contract L1CrossDomainMessenger (0x676A795fe6E43C17c668de16730c3F690FEB7120) {
    +++ description: None
      upgradeability.implementation:
-        "0x4692363048d0F32a2dE7816860D48fff0c61B24B"
+        "0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308"
      implementations.0:
-        "0x4692363048d0F32a2dE7816860D48fff0c61B24B"
+        "0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308"
      values.getPauseOwner:
-        "0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
      values.libAddressManager:
-        "0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42"
      values.owner:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
      values.paused:
-        false
      values.HASH_MESSAGE_BASE_GAS:
+        800
      values.HASH_MESSAGE_GAS_PER_BYTE:
+        2
      values.L1_MNT_ADDRESS:
+        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      values.MESSAGE_VERSION:
+        1
      values.MIN_GAS_CALLDATA_OVERHEAD:
+        16
      values.MIN_GAS_DYNAMIC_OVERHEAD_DENOMINATOR:
+        63
      values.MIN_GAS_DYNAMIC_OVERHEAD_NUMERATOR:
+        64
      values.OTHER_MESSENGER:
+        "0x4200000000000000000000000000000000000007"
      values.PORTAL:
+        "0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb"
      values.RELAY_CALL_OVERHEAD:
+        40000
      values.RELAY_CONSTANT_OVERHEAD:
+        200000
      values.RELAY_GAS_CHECK_BUFFER:
+        55000
      values.RELAY_RESERVED_GAS:
+        90000
      values.version:
+        "1.5.0"
    }
```

```diff
    contract AddressManager (0x6968f3F16C3e64003F02E121cf0D5CCBf5625a42) {
    +++ description: None
      values.BondManager:
-        "0x31aBe1c466C2A8b95fd84258dD1471472979B650"
+        "0x0000000000000000000000000000000000000000"
      values.FraudVerifier:
-        "0x2F44BD2a54aC3fB20cd7783cF94334069641daC9"
+        "0x0000000000000000000000000000000000000000"
      values.L1CrossDomainMessenger:
-        "0x4692363048d0F32a2dE7816860D48fff0c61B24B"
+        "0xb8DE82551fA4BA3bE4B3d9097763EDBeED541308"
      values.owner:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      values.proposer:
-        "0xD1328C9167e0693B689b5aa5a024379d4e437858"
+        "0x0000000000000000000000000000000000000000"
      values.sequencer:
-        "0x2F6AFE2E3feA041b892a6e240Fd1A0E5b51e8376"
+        "0x0000000000000000000000000000000000000000"
    }
```

```diff
-   Status: DELETED
    contract GnosisSafe (0x84A628347537d4900a0b720Ee294445F90c3887a)
    +++ description: None
```

```diff
    contract L1StandardBridge (0x95fC37A27a2f68e3A647CDc081F0A89bb47c3012) {
    +++ description: None
      upgradeability.implementation:
-        "0x6B6e0dC564d4603452E40752ecDAa0e9630B38A2"
+        "0xb4133552BA49dFb60DA6eb5cA0102d0f94ce071f"
      upgradeability.admin:
-        "0x4e59e778a0fb77fBb305637435C62FaeD9aED40f"
+        "0xca35F8338054739D138884685e08b39EE2217794"
      implementations.0:
-        "0x6B6e0dC564d4603452E40752ecDAa0e9630B38A2"
+        "0xb4133552BA49dFb60DA6eb5cA0102d0f94ce071f"
      values.l1MantleAddress:
-        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      values.L1_MNT_ADDRESS:
+        "0x3c3a81e81dc49A522A592e7622A7E711c06bf354"
      values.MESSENGER:
+        "0x676A795fe6E43C17c668de16730c3F690FEB7120"
      values.OTHER_BRIDGE:
+        "0x4200000000000000000000000000000000000010"
      values.version:
+        "1.1.0"
    }
```

```diff
-   Status: DELETED
    contract AssertionMap (0xa0d79E982bfD3C2ccD09D2E374ddC75fe328f317)
    +++ description: None
```

```diff
-   Status: DELETED
    contract Rollup (0xD1328C9167e0693B689b5aa5a024379d4e437858)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x31d543e7BE1dA6eFDc2206Ef7822879045B9f481)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x427Ea0710FA5252057F0D88274f7aeb308386cAf)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal (0xc54cb22944F2bE476E02dECfCD7e3E7d3e15A8Fb)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xca35F8338054739D138884685e08b39EE2217794)
    +++ description: None
```

## Source code changes

```diff
.../L1/fraud-proof/AssertionMap.sol => /dev/null   |  153 ---
 .../fraud-proof/libraries/Errors.sol => /dev/null  |   40 -
 .../implementation/meta.txt => /dev/null           |    2 -
 .../proxy/ERC1967/ERC1967Proxy.sol => /dev/null    |   32 -
 .../proxy/ERC1967/ERC1967Upgrade.sol => /dev/null  |  193 ---
 .../contracts/proxy/Proxy.sol => /dev/null         |   85 --
 .../proxy/beacon/IBeacon.sol => /dev/null          |   15 -
 .../contracts/utils/StorageSlot.sol => /dev/null   |   83 --
 .../TransparentUpgradeableProxy.sol => /dev/null   |  124 --
 .../AssertionMap/proxy/meta.txt => /dev/null       |    2 -
 .../L1/verification/BondManager.sol => /dev/null   |   33 -
 .../L1/verification/IBondManager.sol => /dev/null  |   13 -
 .../resolver/Lib_AddressManager.sol => /dev/null   |   61 -
 .../resolver/Lib_AddressResolver.sol => /dev/null  |   40 -
 .../BondManager/meta.txt => /dev/null              |    2 -
 .../implementation/contracts/GnosisSafe.sol        |    0
 .../implementation/contracts/base/Executor.sol     |    0
 .../contracts/base/FallbackManager.sol             |    0
 .../implementation/contracts/base/GuardManager.sol |    0
 .../contracts/base/ModuleManager.sol               |    0
 .../implementation/contracts/base/OwnerManager.sol |    0
 .../implementation/contracts/common/Enum.sol       |    0
 .../contracts/common/EtherPaymentFallback.sol      |    0
 .../contracts/common/SecuredTokenTransfer.sol      |    0
 .../contracts/common/SelfAuthorized.sol            |    0
 .../contracts/common/SignatureDecoder.sol          |    0
 .../implementation/contracts/common/Singleton.sol  |    0
 .../contracts/common/StorageAccessible.sol         |    0
 .../contracts/external/GnosisSafeMath.sol          |    0
 .../contracts/interfaces/ISignatureValidator.sol   |    0
 .../GnosisSafe}/implementation/meta.txt            |    0
 .../GnosisSafe}/proxy/GnosisSafeProxy.sol          |    0
 .../GnosisSafe}/proxy/meta.txt                     |    0
 .../proxy/meta.txt => /dev/null                    |    2 -
 .../contracts/GnosisSafe.sol => /dev/null          |  422 ------
 .../contracts/base/Executor.sol => /dev/null       |   27 -
 .../base/FallbackManager.sol => /dev/null          |   53 -
 .../contracts/base/GuardManager.sol => /dev/null   |   50 -
 .../contracts/base/ModuleManager.sol => /dev/null  |  133 --
 .../contracts/base/OwnerManager.sol => /dev/null   |  149 ---
 .../contracts/common/Enum.sol => /dev/null         |    8 -
 .../common/EtherPaymentFallback.sol => /dev/null   |   13 -
 .../common/SecuredTokenTransfer.sol => /dev/null   |   35 -
 .../common/SelfAuthorized.sol => /dev/null         |   16 -
 .../common/SignatureDecoder.sol => /dev/null       |   36 -
 .../contracts/common/Singleton.sol => /dev/null    |   11 -
 .../common/StorageAccessible.sol => /dev/null      |   47 -
 .../external/GnosisSafeMath.sol => /dev/null       |   54 -
 .../ISignatureValidator.sol => /dev/null           |   20 -
 .../implementation/meta.txt => /dev/null           |    2 -
 .../proxy/GnosisSafeProxy.sol => /dev/null         |  155 ---
 .../contracts/GnosisSafe.sol => /dev/null          |  422 ------
 .../contracts/base/Executor.sol => /dev/null       |   27 -
 .../base/FallbackManager.sol => /dev/null          |   53 -
 .../contracts/base/GuardManager.sol => /dev/null   |   50 -
 .../contracts/base/ModuleManager.sol => /dev/null  |  133 --
 .../contracts/base/OwnerManager.sol => /dev/null   |  149 ---
 .../contracts/common/Enum.sol => /dev/null         |    8 -
 .../common/EtherPaymentFallback.sol => /dev/null   |   13 -
 .../common/SecuredTokenTransfer.sol => /dev/null   |   35 -
 .../common/SelfAuthorized.sol => /dev/null         |   16 -
 .../common/SignatureDecoder.sol => /dev/null       |   36 -
 .../contracts/common/Singleton.sol => /dev/null    |   11 -
 .../common/StorageAccessible.sol => /dev/null      |   47 -
 .../external/GnosisSafeMath.sol => /dev/null       |   54 -
 .../ISignatureValidator.sol => /dev/null           |   20 -
 .../implementation/meta.txt => /dev/null           |    2 -
 .../proxy/GnosisSafeProxy.sol => /dev/null         |  155 ---
 .../proxy/meta.txt => /dev/null                    |    2 -
 .../security/PausableUpgradeable.sol => /dev/null  |  117 --
 .../ReentrancyGuardUpgradeable.sol => /dev/null    |   75 --
 .../contracts/L1/L1CrossDomainMessenger.sol        |  299 +++++
 .../implementation/contracts/L1/L2OutputOracle.sol |  350 +++++
 .../implementation/contracts/L1/OptimismPortal.sol |  552 ++++++++
 .../contracts/L1/ResourceMetering.sol              |  188 +++
 .../implementation/contracts/L1/SystemConfig.sol   |  319 +++++
 .../IL1CrossDomainMessenger.sol => /dev/null       |   63 -
 .../L1CrossDomainMessenger.sol => /dev/null        |  401 ------
 .../ICanonicalTransactionChain.sol => /dev/null    |  179 ---
 .../rollup/IChainStorageContainer.sol => /dev/null |   67 -
 .../rollup/IStateCommitmentChain.sol => /dev/null  |  101 --
 .../contracts/L2/L2CrossDomainMessenger.sol        |  307 +++++
 .../contracts/L2/L2ToL1MessagePasser.sol           |  164 +++
 .../contracts/libraries/Arithmetic.sol             |   48 +
 .../implementation/contracts/libraries/Burn.sol    |   42 +
 .../implementation/contracts/libraries/Bytes.sol}  |   99 +-
 .../contracts/libraries/Constants.sol              |   49 +
 .../contracts/libraries/Encoding.sol               |  169 +++
 .../implementation/contracts/libraries/Hashing.sol |  177 +++
 .../contracts/libraries/Predeploys.sol             |  119 ++
 .../contracts/libraries/SafeCall.sol               |  160 +++
 .../implementation/contracts/libraries/Types.sol   |   90 ++
 .../bridge/ICrossDomainMessenger.sol => /dev/null  |   43 -
 .../bridge/Lib_CrossDomainUtils.sol => /dev/null   |   31 -
 .../libraries/codec/Lib_BVMCodec.sol => /dev/null  |  145 ---
 .../constants/Lib_DefaultValues.sol => /dev/null   |   12 -
 .../Lib_PredeployAddresses.sol => /dev/null        |   22 -
 .../resolver/Lib_AddressManager.sol => /dev/null   |   61 -
 .../resolver/Lib_AddressResolver.sol => /dev/null  |   40 -
 .../libraries/rlp/Lib_RLPReader.sol => /dev/null   |  388 ------
 .../libraries/rlp/Lib_RLPWriter.sol => /dev/null   |  208 ---
 .../contracts/libraries/rlp/RLPReader.sol          |  359 ++++++
 .../contracts/libraries/rlp}/RLPWriter.sol         |   10 +-
 .../libraries/trie/Lib_MerkleTrie.sol => /dev/null |  304 -----
 .../trie/Lib_SecureMerkleTrie.sol => /dev/null     |   66 -
 .../contracts/libraries/trie/MerkleTrie.sol        |  288 +++++
 .../contracts/libraries/trie/SecureMerkleTrie.sol  |   64 +
 .../utils/Lib_Bytes32Utils.sol => /dev/null        |   47 -
 .../contracts/universal/CrossDomainMessenger.sol   |  598 +++++++++
 .../contracts/universal/IOptimismMintableERC20.sol |   34 +
 .../contracts/universal/OptimismMintableERC20.sol  |  149 +++
 .../implementation/contracts/universal/Semver.sol  |   58 +
 .../contracts/vendor}/AddressAliasHelper.sol       |    2 +-
 .../L1CrossDomainMessenger/implementation/meta.txt |    2 +-
 .../contracts/proxy/utils/Initializable.sol        |  138 ++
 .../@openzeppelin/contracts/token/ERC20/ERC20.sol  |  383 ++++++
 .../@openzeppelin/contracts/token/ERC20/IERC20.sol |   39 +-
 .../token/ERC20/extensions/IERC20Metadata.sol      |   28 +
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |   60 +
 .../contracts/token/ERC20/utils/SafeERC20.sol      |   18 +
 .../@openzeppelin/contracts/utils/Address.sol      |   26 +-
 .../@openzeppelin/contracts/utils/Context.sol      |    1 +
 .../@openzeppelin/contracts/utils/Strings.sol      |   75 ++
 .../contracts/utils/introspection/IERC165.sol      |   25 +
 .../@openzeppelin/contracts/utils/math/Math.sol    |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../access/OwnableUpgradeable.sol                  |    0
 .../proxy/utils/Initializable.sol                  |    0
 .../utils/AddressUpgradeable.sol                   |    0
 .../utils/ContextUpgradeable.sol                   |    0
 .../solmate/src/utils/FixedPointMathLib.sol        |  366 ++++++
 .../contracts/L1/L1StandardBridge.sol              |  896 +++++++++++++
 .../contracts/L1/ResourceMetering.sol              |  188 +++
 .../L1/messaging/IL1ERC20Bridge.sol => /dev/null   |  124 --
 .../messaging/IL1StandardBridge.sol => /dev/null   |   75 --
 .../L1/messaging/L1StandardBridge.sol => /dev/null |  298 -----
 .../contracts/L2/L2StandardBridge.sol              |  711 ++++++++++
 .../L2/messaging/IL2ERC20Bridge.sol => /dev/null   |  108 --
 .../contracts/libraries/Arithmetic.sol             |   48 +
 .../implementation/contracts/libraries/Burn.sol    |   42 +
 .../contracts/libraries/Constants.sol              |   49 +
 .../contracts/libraries/Encoding.sol               |  169 +++
 .../implementation/contracts/libraries/Hashing.sol |  177 +++
 .../contracts/libraries/Predeploys.sol             |  119 ++
 .../contracts/libraries/SafeCall.sol               |  160 +++
 .../implementation/contracts/libraries/Types.sol   |   90 ++
 .../bridge/CrossDomainEnabled.sol => /dev/null     |   83 --
 .../bridge/ICrossDomainMessenger.sol => /dev/null  |   43 -
 .../Lib_PredeployAddresses.sol => /dev/null        |   22 -
 .../contracts/libraries/rlp}/RLPWriter.sol         |   10 +-
 .../contracts/universal/CrossDomainMessenger.sol   |  598 +++++++++
 .../contracts/universal/IOptimismMintableERC20.sol |   34 +
 .../contracts/universal/OptimismMintableERC20.sol  |  149 +++
 .../implementation/contracts/universal/Semver.sol  |   58 +
 .../contracts/universal/StandardBridge.sol         |  643 ++++++++++
 .../L1StandardBridge/implementation/meta.txt       |    2 +-
 .../contracts/proxy/utils/Initializable.sol        |  138 ++
 .../@openzeppelin/contracts/token/ERC20/ERC20.sol  |  383 ++++++
 .../@openzeppelin/contracts/token/ERC20/IERC20.sol |   39 +-
 .../token/ERC20/extensions/IERC20Metadata.sol      |   28 +
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |   60 +
 .../contracts/token/ERC20/utils/SafeERC20.sol      |  116 ++
 .../@openzeppelin/contracts/utils/Address.sol      |   26 +-
 .../@openzeppelin/contracts/utils/Context.sol      |    1 +
 .../@openzeppelin/contracts/utils/Strings.sol      |   75 ++
 .../utils/introspection/ERC165Checker.sol          |  123 ++
 .../contracts/utils/introspection/IERC165.sol      |   25 +
 .../@openzeppelin/contracts/utils/math/Math.sol    |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../proxy/utils/Initializable.sol                  |    0
 .../utils/AddressUpgradeable.sol                   |    0
 .../solmate/src/utils/FixedPointMathLib.sol        |  366 ++++++
 .../implementation/contracts/L1/L2OutputOracle.sol |  350 +++++
 .../implementation/contracts/libraries/Types.sol   |   90 ++
 .../implementation/contracts/universal/Semver.sol  |   58 +
 .../.code/L2OutputOracle/implementation/meta.txt   |    2 +
 .../contracts/proxy/utils/Initializable.sol        |  138 ++
 .../@openzeppelin/contracts/utils/Address.sol      |   26 +-
 .../@openzeppelin/contracts/utils/Strings.sol      |   75 ++
 .../proxy/contracts/universal/Proxy.sol            |  217 ++++
 .../ethereum/.code/L2OutputOracle/proxy/meta.txt   |    2 +
 .../implementation/contracts/L1/L2OutputOracle.sol |  350 +++++
 .../implementation/contracts/L1/OptimismPortal.sol |  552 ++++++++
 .../contracts/L1/ResourceMetering.sol              |  188 +++
 .../implementation/contracts/L1/SystemConfig.sol   |  319 +++++
 .../contracts/libraries/Arithmetic.sol             |   48 +
 .../implementation/contracts/libraries/Burn.sol    |   42 +
 .../implementation/contracts/libraries/Bytes.sol}  |   99 +-
 .../contracts/libraries/Constants.sol              |   49 +
 .../contracts/libraries/Encoding.sol               |  169 +++
 .../implementation/contracts/libraries/Hashing.sol |  177 +++
 .../contracts/libraries/SafeCall.sol               |  160 +++
 .../implementation/contracts/libraries/Types.sol   |   90 ++
 .../contracts/libraries/rlp/RLPReader.sol          |  359 ++++++
 .../contracts/libraries/rlp/RLPWriter.sol}         |   69 +-
 .../contracts/libraries/trie/MerkleTrie.sol        |  288 +++++
 .../contracts/libraries/trie/SecureMerkleTrie.sol  |   64 +
 .../implementation/contracts/universal/Semver.sol  |   58 +
 .../contracts/vendor/AddressAliasHelper.sol        |   43 +
 .../.code/OptimismPortal/implementation/meta.txt   |    2 +
 .../contracts/proxy/utils/Initializable.sol        |  138 ++
 .../@openzeppelin/contracts/token/ERC20/IERC20.sol |   82 ++
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |   60 +
 .../contracts/token/ERC20/utils/SafeERC20.sol      |  116 ++
 .../@openzeppelin/contracts/utils/Address.sol      |   26 +-
 .../@openzeppelin/contracts/utils/Strings.sol      |   75 ++
 .../@openzeppelin/contracts/utils/math/Math.sol    |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../access/OwnableUpgradeable.sol                  |    0
 .../proxy/utils/Initializable.sol                  |    0
 .../utils/AddressUpgradeable.sol                   |    0
 .../utils/ContextUpgradeable.sol                   |    0
 .../solmate/src/utils/FixedPointMathLib.sol        |  366 ++++++
 .../proxy/contracts/universal/Proxy.sol            |  217 ++++
 .../ethereum/.code/OptimismPortal/proxy/meta.txt   |    2 +
 .../contracts/legacy/AddressManager.sol            |   64 +
 .../contracts/legacy/L1ChugSplashProxy.sol         |  289 +++++
 .../contracts/universal/Proxy.sol                  |  217 ++++
 .../contracts/universal/ProxyAdmin.sol             |  254 ++++
 .../meta.txt                                       |    2 +
 .../@openzeppelin/contracts/access/Ownable.sol     |   26 +-
 .../@openzeppelin/contracts/utils/Context.sol      |    1 +
 .../contracts/access/Ownable.sol => /dev/null      |   71 -
 .../L1/fraud-proof/AssertionMap.sol => /dev/null   |  153 ---
 .../L1/fraud-proof/IRollup.sol => /dev/null        |  254 ----
 .../L1/fraud-proof/Rollup.sol => /dev/null         |  642 ----------
 .../L1/fraud-proof/RollupLib.sol => /dev/null      |   39 -
 .../L1/fraud-proof/WhiteList.sol => /dev/null      |   96 --
 .../challenge/Challenge.sol => /dev/null           |  301 -----
 .../challenge/ChallengeLib.sol => /dev/null        |   63 -
 .../challenge/IChallenge.sol => /dev/null          |  121 --
 .../libraries/BytesLib.sol => /dev/null            |  494 -------
 .../libraries/DeserializationLib.sol => /dev/null  |   37 -
 .../fraud-proof/libraries/Errors.sol => /dev/null  |   40 -
 .../libraries/MerkleLib.sol => /dev/null           | 1354 --------------------
 .../libraries/RLPReader.sol => /dev/null           |  369 ------
 .../verifier/IVerifier.sol => /dev/null            |   28 -
 .../verifier/IVerifierEntry.sol => /dev/null       |   30 -
 .../verifier/libraries/BloomLib.sol => /dev/null   |   72 --
 .../libraries/EVMTypesLib.sol => /dev/null         |  141 --
 .../verifier/libraries/MemoryLib.sol => /dev/null  |  311 -----
 .../libraries/OneStepProof.sol => /dev/null        |  598 ---------
 .../libraries/VerificationContext.sol => /dev/null |  122 --
 .../libraries/codec/Lib_BVMCodec.sol => /dev/null  |  145 ---
 .../resolver/Lib_AddressManager.sol => /dev/null   |   61 -
 .../resolver/Lib_AddressResolver.sol => /dev/null  |   40 -
 .../libraries/rlp/Lib_RLPReader.sol => /dev/null   |  388 ------
 .../utils/Lib_Bytes32Utils.sol => /dev/null        |   47 -
 .../Rollup/implementation/meta.txt => /dev/null    |    2 -
 .../proxy/ERC1967/ERC1967Proxy.sol => /dev/null    |   32 -
 .../proxy/ERC1967/ERC1967Upgrade.sol => /dev/null  |  193 ---
 .../contracts/proxy/Proxy.sol => /dev/null         |   85 --
 .../proxy/beacon/IBeacon.sol => /dev/null          |   15 -
 .../contracts/utils/StorageSlot.sol => /dev/null   |   83 --
 .../TransparentUpgradeableProxy.sol => /dev/null   |  124 --
 .../Rollup/proxy/meta.txt => /dev/null             |    2 -
 .../contracts/L1/ResourceMetering.sol              |  188 +++
 .../implementation/contracts/L1/SystemConfig.sol   |  319 +++++
 .../contracts/libraries/Arithmetic.sol             |   48 +
 .../implementation/contracts/libraries/Burn.sol    |   42 +
 .../implementation/contracts/universal/Semver.sol  |   58 +
 .../.code/SystemConfig/implementation/meta.txt     |    2 +
 .../contracts/proxy/utils/Initializable.sol        |  138 ++
 .../@openzeppelin/contracts/utils/Address.sol      |  222 ++++
 .../@openzeppelin/contracts/utils/Strings.sol      |   75 ++
 .../@openzeppelin/contracts/utils/math/Math.sol    |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../access/OwnableUpgradeable.sol}                 |   44 +-
 .../proxy/utils/Initializable.sol                  |    0
 .../utils/AddressUpgradeable.sol                   |    0
 .../utils/ContextUpgradeable.sol                   |   37 +
 .../solmate/src/utils/FixedPointMathLib.sol        |  366 ++++++
 .../proxy/contracts/universal/Proxy.sol            |  217 ++++
 .../ethereum/.code/SystemConfig/proxy/meta.txt     |    2 +
 .../libraries/BytesLib.sol => /dev/null            |  494 -------
 .../libraries/DeserializationLib.sol => /dev/null  |   37 -
 .../libraries/MerkleLib.sol => /dev/null           | 1354 --------------------
 .../libraries/RLPReader.sol => /dev/null           |  369 ------
 .../verifier/IVerifier.sol => /dev/null            |   28 -
 .../verifier/IVerifierEntry.sol => /dev/null       |   30 -
 .../verifier/VerifierEntry.sol => /dev/null        |  106 --
 .../verifier/libraries/BloomLib.sol => /dev/null   |   72 --
 .../libraries/EVMTypesLib.sol => /dev/null         |  141 --
 .../verifier/libraries/MemoryLib.sol => /dev/null  |  311 -----
 .../libraries/OneStepProof.sol => /dev/null        |  598 ---------
 .../verifier/libraries/Params.sol => /dev/null     |   78 --
 .../libraries/VerificationContext.sol => /dev/null |  122 --
 .../implementation/meta.txt => /dev/null           |    2 -
 .../proxy/ERC1967/ERC1967Proxy.sol => /dev/null    |   32 -
 .../proxy/ERC1967/ERC1967Upgrade.sol => /dev/null  |  193 ---
 .../contracts/proxy/Proxy.sol => /dev/null         |   85 --
 .../proxy/beacon/IBeacon.sol => /dev/null          |   15 -
 .../contracts/utils/StorageSlot.sol => /dev/null   |   83 --
 .../TransparentUpgradeableProxy.sol => /dev/null   |  124 --
 .../VerifierEntry/proxy/meta.txt => /dev/null      |    2 -
 295 files changed, 20015 insertions(+), 17512 deletions(-)
```

Generated with discovered.json: 0x1b3cadc80c62eb2f9d718b15120e4a03fa6ec7dd

# Diff at Tue, 31 Oct 2023 10:41:08 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@9fa31f2a6274083dfe7f01b69d1220921459db02

## Description

Change in Owner2Multisig owner.

## Watched changes

```diff
    contract Owner2Multisig (0x2F44BD2a54aC3fB20cd7783cF94334069641daC9) {
      values.getOwners.2:
-        "0x895562F29cd2d6B46Da776B3a7778f77E99DbDEE"
+        "0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317"
      values.getOwners.1:
-        "0x5a021DC06A9630bb56099b8aEdfaDC2dEa7eB317"
+        "0x207E804758e28F2b3fD6E4219671B327100b82f8"
      values.getOwners.0:
-        "0x207E804758e28F2b3fD6E4219671B327100b82f8"
+        "0xC37642355c18ec9c3b3268AAC67e33516aa115eb"
    }
```
