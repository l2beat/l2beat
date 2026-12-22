Generated with discovered.json: 0xc46a1844726544c357899bf8a2aa0da3766a8074

# Diff at Mon, 14 Dec 2026 17:52:51 GMT:

- id: 4e723a1a
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1744201739
- current timestamp: 1744201739

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1744201739 (main branch discovery), not current.

```diff
    contract StakingManager (eth:0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) [N/A] {
    +++ description: Manages strategies to be used with funds forwarded from the EdgelessDeposit contract.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x121892C0620E349723dfd3E1535cD668CD414dfD","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract OneStepProofEntry (eth:0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OneStepProverHostIo (eth:0x251E34E4644D06b319AD39c602b857E47cCa13C3) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        ["eth:0x096B48EBeA0a49e9E8Cbeaea49E9c8ebe9082a69","eth:0x4241445f534551494e424F585f4d455353414745","eth:0x57524F4e475f434f5448524541445f454D505459"]
    }
```

```diff
    contract ValidatorUtils (eth:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) [orbitstack/ValidatorUtils] {
    +++ description: This contract implements view only utilities for validators.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OrbitProxyAdmin (eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract EdgelessMultisig (eth:0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Outbox (eth:0x5e8749760c5051fF80b73319cCf4d05ef9959563) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x19431dc37098877486532250FB3158140717C00C"]
    }
```

```diff
    contract OneStepProverMemory (eth:0x6119D59799E83329847de25Dc787A0D9ab4c0323) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract ERC20Gateway (eth:0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Bridge (eth:0x6B595398152999bBc759D5D8ed8169793F915488) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x75Ef99D9D2c166579fEB09c9015CC99e0Ca44a10"]
    }
```

```diff
    contract EdgelessDeposit (eth:0x7E0bc314535f430122caFEF18eAbd508d62934bf) [N/A] {
    +++ description: Receives deposits and issues ewETH tokens. Funds are forwarded to the StakingManger contract.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xE4E2BBaCAb9bE9258D7cf3eF9D993cfA81a55356"]
    }
```

```diff
    contract RollupProxy (eth:0x890025891508a463A636f81D2f532a97210240de) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.$bytecodeAddresses:
+        ["eth:0x0Aa9c8aB0A08a86A88A88be9c9E888ABe9082A69","eth:0x10D210525397D25117D393d517d0d2105391D151","eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0x24A72B20a624A22Fa2A9A1A927abAFa7ABA722A9","eth:0x24A72b20A624A22fa2A9a1A927ABAFa0a226A4A7","eth:0x4944f77757AE7050A7EF843FacA82FC449aB5901","eth:0xA798E033b1B3976d77a4A6aeDC496873a7264156"]
    }
```

```diff
    contract ChallengeManager (eth:0x893057442A952E3254CA53d007AD6BBB502f557e) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x92726c81BbECbC9b871304B290b412EC78cF842b"]
    }
```

```diff
    contract CustomGateway (eth:0x99790790B030CF116efed1c7577e2262072EfCc9) [orbitstack/CustomGateway] {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract StrategiesProxyAdmin (eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OneStepProver0 (eth:0xaac292Cb9a205A140003775529181787fdbc4DC6) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract GatewayRouter (eth:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x27A7262caFa7AAAA2127aaa7222fA927aaAa22a9"]
    }
```

```diff
    contract RenzoStrategy (eth:0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) [N/A] {
    +++ description: Deposits funds into the Renzo protocol.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x74a09653A083691711cF8215a6ab074BB4e99ef5","eth:0xbf5495Efe5DB9ce00f80364C8B423567e58d2110","eth:0xfF03657dCe3c3EAE996Bf82fD41572D47D049747"]
    }
```

```diff
    contract EthStrategy (eth:0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) [N/A] {
    +++ description: Deposits funds into the Lido protocol.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","eth:0xaD69577988FD1fF2F265C0B46E45fbC722F4Cf4c","eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84"]
    }
```

```diff
    contract UpgradeExecutor (eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract WrappedToken (eth:0xcD0aa40948c662dEDd9F157085fd6369A255F2f7) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0x7E0bc314535f430122caFEF18eAbd508d62934bf"]
    }
```

```diff
    contract OneStepProverMath (eth:0xE6068c35d4FB1899b9419cE3e7B66D318C652847) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Inbox (eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0xd29ED48868E393248645680ee4432999812eb30e"]
    }
```

```diff
    contract RollupEventInbox (eth:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"]
    }
```

```diff
    contract SequencerInbox (eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x115615149057D1d054D7D393d517D55253950D8d","eth:0x6607189DAA612804Bf9C992e19fba5D7E0740cED","eth:0x87Ca4B22A63c546eB998c26Ebec0aFE2821FC03C","eth:0x94F4a19a13C7B92b5bB71033245305946eF78452"]
    }
```

Generated with discovered.json: 0x95c8ff532805727ae4961cb29720d2108b478946

# Diff at Fri, 16 Oct 2026 09:37:46 GMT:

- id: 08122633
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1744201739
- current timestamp: 1744201739

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1744201739 (main branch discovery), not current.

```diff
    contract OrbitProxyAdmin (eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract Outbox (eth:0x5e8749760c5051fF80b73319cCf4d05ef9959563) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Bridge (eth:0x6B595398152999bBc759D5D8ed8169793F915488) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allowedOutboxList.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.allowedDelayedInboxList.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract StrategiesProxyAdmin (eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract GatewayRouter (eth:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.defaultGateway:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract UpgradeExecutor (eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.executors.severity:
-        "LOW"
+        "MEDIUM"
      fieldMeta.accessControl:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract Inbox (eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract RollupEventInbox (eth:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract SequencerInbox (eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x588d41c44c40d44ccfea66fecba5129415e48bf4

# Diff at Sun, 04 Oct 2026 05:55:32 GMT:

- id: efce2d01
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1744201739
- current timestamp: 1744201739

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1744201739 (main branch discovery), not current.

```diff
    contract SequencerInbox (eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.isUsingFeeToken:
-        {"severity":"HIGH"}
      fieldMeta.isDelayBufferable:
-        {"severity":"HIGH"}
      fieldMeta.batchPosterManager.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x129d05f495ba71bea8c0ce1bcb6e71757199df5b

# Diff at Wed, 23 Sep 2026 05:46:12 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1744201739
- current timestamp: 1744201739

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1744201739 (main branch discovery), not current.

```diff
    contract OrbitProxyAdmin (eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract StrategiesProxyAdmin (eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xeecad23f9297870a32229f50a81e4454f5b0ada7

# Diff at Mon, 21 Sep 2026 11:23:59 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1744201739
- current timestamp: 1744201739

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1744201739 (main branch discovery), not current.

```diff
    contract StakingManager (eth:0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) [N/A] {
    +++ description: Manages strategies to be used with funds forwarded from the EdgelessDeposit contract.
      sourceHashes.1:
-        "0xae4f01314954d6bf92eaca0c3e5c760f63db6376d826d9cb3d41136003123856"
+        "0x868c9600334ecb43fe9137518954f4c33829c349fec7a9768d1d7c997d200815"
      deployerAddress:
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
    }
```

```diff
    contract OneStepProofEntry (eth:0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x96f85480073b58d0e985cd6c68956f4a52f5ed8b2ce751b18868e2e830be3678"
+        "0x294155e99018f1d390be420f29ef940f9843f3ce54ed4e515d998653e2ce4293"
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
      fieldMeta:
+        {"proverMem":{"severity":"HIGH"},"proverMath":{"severity":"HIGH"},"proverHostIo":{"severity":"HIGH"},"prover0":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProverHostIo (eth:0x251E34E4644D06b319AD39c602b857E47cCa13C3) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x2e969e0e83aea53307795f6826413e39bb416a64bc6da18f3a339ffeef444d32"
+        "0x081875b93df655e91ec23245390ad21db0990c12125dad497f1cbf118501ccc2"
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract ValidatorUtils (eth:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) [orbitstack/ValidatorUtils] {
    +++ description: This contract implements view only utilities for validators.
      sourceHashes.0:
-        "0xd9b36ec321be937cc727b5bdb0afa0e1a0a28448ef1a202d4f181a01ce57bdc8"
+        "0xebcd95194086ae9c3b9095578172a3192d9d209e5b159956f1d266910d248334"
      deployerAddress:
+        "eth:0x7A9D9dAdDd745897c06e8664E1DC2702B6E6f341"
    }
```

```diff
    contract OrbitProxyAdmin (eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
    }
```

```diff
    contract EdgelessMultisig (eth:0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      deployerAddress:
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    contract Outbox (eth:0x5e8749760c5051fF80b73319cCf4d05ef9959563) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
      fieldMeta:
+        {"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProverMemory (eth:0x6119D59799E83329847de25Dc787A0D9ab4c0323) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3955092d1dbd80f0910d7782a25da1e3da45533c7890928a1c6c63cbf5def5bf"
+        "0x9e22e05e7953684e6f00507684bb902908d6d4383b2e82ecdce789027bebc33a"
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract ERC20Gateway (eth:0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sourceHashes.1:
-        "0x17c9d8bf5017982cb88ab1d4f22a085c097ab9c7a910fa109fe9e7204840bef8"
+        "0xe51bf51c986c2124e5af39cc6e16ee63de27ee0cfa9b73dc4b10c49a4d994d2f"
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
    }
```

```diff
    contract Bridge (eth:0x6B595398152999bBc759D5D8ed8169793F915488) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0x32c73666d391a33c17183e4ab20bcb0f2b925d8a99da436d2ff99c13f403e289"
+        "0x44eab8a1244ce0ae33674b88b4211d02a3f4d060cf9a7791854f3263c039813a"
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
    }
```

```diff
    contract EdgelessDeposit (eth:0x7E0bc314535f430122caFEF18eAbd508d62934bf) [N/A] {
    +++ description: Receives deposits and issues ewETH tokens. Funds are forwarded to the StakingManger contract.
      sourceHashes.1:
-        "0xc29a00d40454333c33bef95b7bf7c77adf0ed23d17de616fa962e665b386ca2e"
+        "0x7c1a8dfb211c00487228cf346c8244864a1be5eb2e65507426d9983973f8423b"
      deployerAddress:
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
    }
```

```diff
    contract RollupProxy (eth:0x890025891508a463A636f81D2f532a97210240de) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.0:
-        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
+        "0xb739f8156f36efd1dca81c7048413241da1e5bf4a5f98001523a474136b8defd"
      sourceHashes.1:
-        "0x86c7032e0f4b5468f1eb92c79b73ab4c7f053fc7bdfc88fdd360e2fe7baa1072"
+        "0x6639f412df425cd0592b0ca4cf5e4ad9d39436f0e7255e83726bb7ac6a9e37b4"
      usedTypes.0.arg.0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97:
+        "ArbOS v61 wasmModuleRoot"
      usedTypes.0.arg.0xc2c02df561d4afaf9a1d6785f70098ec3874765c638e3cb6dbe8d3c83333e14c:
+        "ArbOS v51.1 wasmModuleRoot"
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
    }
```

```diff
    contract ChallengeManager (eth:0x893057442A952E3254CA53d007AD6BBB502f557e) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x1a095768302d7d1c3d02375eaa3341833b4f1aaac707e1c608bce478c87cbf27"
+        "0x1eba00857f5477dbcd075b48ce8af9c74d5cb4f93a5e714dd27b3df498737e54"
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
    }
```

```diff
    contract CustomGateway (eth:0x99790790B030CF116efed1c7577e2262072EfCc9) [orbitstack/CustomGateway] {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      sourceHashes.1:
-        "0xee0b7e8945470e5da2cfe232d3703b0ec005472afd2eb66e4b2534c19f0100d0"
+        "0x533d2e631d62dc72c526e13aab73ccd293f75cc4c136d14fbaefc29709305ad7"
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
    }
```

```diff
    contract StrategiesProxyAdmin (eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
      deployerAddress:
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
    }
```

```diff
    contract OneStepProver0 (eth:0xaac292Cb9a205A140003775529181787fdbc4DC6) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x642d283934aef1189cf62e1bcd34a5081762b33fdd3ec8e823f304f874e48748"
+        "0x063a1b3c4451e69f827acd833c42e986c2c617bfaabb13884fb438185b192407"
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract GatewayRouter (eth:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sourceHashes.1:
-        "0x33422e0ac90902db5dad442b006c9df60e262556d8ad286808d133b5429a3eb0"
+        "0xf536eecfe8b70bf9ba1ea603efcc5ee20c36b0413e4e5258494893cbde454898"
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
      fieldMeta:
+        {"whitelist":{"severity":"HIGH"},"router":{"severity":"HIGH"},"inbox":{"severity":"HIGH"},"counterpartGateway":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract RenzoStrategy (eth:0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) [N/A] {
    +++ description: Deposits funds into the Renzo protocol.
      sourceHashes.1:
-        "0xad43639684e818ceea7a4da925f6ac94c1005d69a423f65afcc40461fa2f16d2"
+        "0xa456c1d24e2549022963aee202ea3c64f4778cdd988c62aed2dcdcac1dcbcf47"
      deployerAddress:
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
    }
```

```diff
    contract EthStrategy (eth:0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) [N/A] {
    +++ description: Deposits funds into the Lido protocol.
      sourceHashes.1:
-        "0xe44c1094ba5445d7a4760ceeae485cef71bc9c9b38a30d781d128eb8ac93caf7"
+        "0x1ce3c5729d4d9640e7753e28d0d7eb5236554bc6ee35162530463ff99bc41d95"
      deployerAddress:
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
    }
```

```diff
    contract UpgradeExecutor (eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sourceHashes.1:
-        "0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"
+        "0x11607080f3c3b6b77778e75183e140bfe8604333e71de324adebee0f02b9dbcc"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
    }
```

```diff
    contract WrappedToken (eth:0xcD0aa40948c662dEDd9F157085fd6369A255F2f7) [N/A] {
    +++ description: None
      deployerAddress:
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
    }
```

```diff
    contract OneStepProverMath (eth:0xE6068c35d4FB1899b9419cE3e7B66D318C652847) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3de1ddc210fe283d7298c5f06879df577c6a475329a206b1928c74d10db656d5"
+        "0xd38b92884347e76d4ce463bc343cbf508eefb150146ed51cb80c2aee8c565122"
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract Inbox (eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x25984fdfffb8141859c99299fb29e7a7460732d77111e5fe23792baa99f336a3"
+        "0xb33f29d585cf178f81b64440ee9a3c598cd398ad18d2b3c6dc6c711eaf63d5e4"
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"allowListEnabled":{"severity":"HIGH"},"sequencerInbox":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract RollupEventInbox (eth:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
      fieldMeta:
+        {"rollup":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract SequencerInbox (eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
+        "0x38fab1c44903c11839e1113e339b7268b07f99808721133182f57fdd891be63a"
      fieldMeta.maxTimeVariation.severity:
+        "HIGH"
      fieldMeta.isUsingFeeToken:
+        {"severity":"HIGH"}
      fieldMeta.isDelayBufferable:
+        {"severity":"HIGH"}
      fieldMeta.rollup:
+        {"severity":"HIGH"}
      fieldMeta.bridge:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.batchPosterManager:
+        {"severity":"HIGH"}
      deployerAddress:
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
    }
```

Generated with discovered.json: 0xb241fe38605032811a63da074506d93c2d81502c

# Diff at Fri, 18 Sep 2026 10:24:49 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1744201739
- current timestamp: 1744201739

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1744201739 (main branch discovery), not current.

```diff
    contract OneStepProofEntry (eth:0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract OneStepProverHostIo (eth:0x251E34E4644D06b319AD39c602b857E47cCa13C3) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract OrbitProxyAdmin (eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract Outbox (eth:0x5e8749760c5051fF80b73319cCf4d05ef9959563) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMemory (eth:0x6119D59799E83329847de25Dc787A0D9ab4c0323) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract ERC20Gateway (eth:0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      critical:
+        true
    }
```

```diff
    contract Bridge (eth:0x6B595398152999bBc759D5D8ed8169793F915488) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      critical:
+        true
    }
```

```diff
    contract RollupProxy (eth:0x890025891508a463A636f81D2f532a97210240de) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      fieldMeta.wasmModuleRoot.severity:
+        "HIGH"
      fieldMeta.validators:
+        {"severity":"LOW"}
      fieldMeta.anyTrustFastConfirmer:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract ChallengeManager (eth:0x893057442A952E3254CA53d007AD6BBB502f557e) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      critical:
+        true
    }
```

```diff
    contract StrategiesProxyAdmin (eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProver0 (eth:0xaac292Cb9a205A140003775529181787fdbc4DC6) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract GatewayRouter (eth:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      critical:
+        true
    }
```

```diff
    contract UpgradeExecutor (eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
    }
```

```diff
    contract OneStepProverMath (eth:0xE6068c35d4FB1899b9419cE3e7B66D318C652847) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Inbox (eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      critical:
+        true
    }
```

```diff
    contract RollupEventInbox (eth:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      critical:
+        true
    }
```

```diff
    contract SequencerInbox (eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.batchPosters:
+        {"severity":"LOW"}
      fieldMeta.dacKeyset:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

Generated with discovered.json: 0x800ac0e7ea66334df92d724490c702a10a5fc502

# Diff at Fri, 12 Jun 2026 10:18:46 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1744201739
- current timestamp: 1744201739

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1744201739 (main branch discovery), not current.

```diff
    EOA  (eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A) {
    +++ description: None
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0x3d095d486c0b068f19153725f10fbe5df382b9db

# Diff at Tue, 09 Jun 2026 12:43:33 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1744201739
- current timestamp: 1744201739

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1744201739 (main branch discovery), not current.

```diff
    EOA  (eth:0x282e630b33B684DF61e3459316BAe4f27a28dE29) {
    +++ description: None
      receivedPermissions.0.permission:
-        "validate"
+        "interact"
    }
```

```diff
    EOA  (eth:0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0x22caf48ab45cd8677cee30f7ef3836ce3aad534e

# Diff at Mon, 05 Jan 2026 17:44:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c679543996c33dd4145a38ea0d7fccd3b24d8951 block: 1744201739
- current timestamp: 1744201739

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1744201739 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x8a7513bf7bb3e3db04b0d982d0e973bcf57bf8b88aef7c6d03dba3a81a56a499:
+        "ArbOS v51 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xc996d5247bd20bb6c14745b655b6736f15c52aaa

# Diff at Fri, 26 Sep 2025 12:45:17 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec4b16fd723bf2a8625a616c4b3a1119ce79fb29 block: 1744201739
- current timestamp: 1744201739

## Description

add new celestia nitro wasmmoduleroot

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1744201739 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x597de35fc2ee60e5b2840157370d037542d6a4bc587af7f88202636c54e6bd8d:
+        "Celestia Nitro ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x8404cde4356d1e2efeefcb81fd1c39980c141bfc

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x4a8223bdea957cfe03f5d5074d210231d752fe4f

# Diff at Mon, 14 Jul 2025 12:45:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22231350
- current block number: 22231350

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231350 (main branch discovery), not current.

```diff
    EOA  (0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A) {
    +++ description: None
      address:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    EOA  (0x1606f9a327baDb924B1E67CbB4Bd3227EcC7ad9a) {
    +++ description: None
      address:
-        "0x1606f9a327baDb924B1E67CbB4Bd3227EcC7ad9a"
+        "eth:0x1606f9a327baDb924B1E67CbB4Bd3227EcC7ad9a"
    }
```

```diff
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) {
    +++ description: Manages strategies to be used with funds forwarded from the EdgelessDeposit contract.
      address:
-        "0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
+        "eth:0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
      values.$admin:
-        "0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
      values.$implementation:
-        "0x121892C0620E349723dfd3E1535cD668CD414dfD"
+        "eth:0x121892C0620E349723dfd3E1535cD668CD414dfD"
      values.$pastUpgrades.0.2.0:
-        "0x121892C0620E349723dfd3E1535cD668CD414dfD"
+        "eth:0x121892C0620E349723dfd3E1535cD668CD414dfD"
      values.activeStrategiesIndex.0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE:
-        0
      values.activeStrategiesIndex.eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE:
+        0
      values.ETH_ADDRESS:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.owner:
-        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      values.pendingOwner:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.staker:
-        "0x7E0bc314535f430122caFEF18eAbd508d62934bf"
+        "eth:0x7E0bc314535f430122caFEF18eAbd508d62934bf"
      values.strategies.0:
-        "0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"
+        "eth:0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"
      values.strategies.1:
-        "0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"
+        "eth:0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"
      implementationNames.0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227:
-        "TransparentUpgradeableProxy"
      implementationNames.0x121892C0620E349723dfd3E1535cD668CD414dfD:
-        "StakingManager"
      implementationNames.eth:0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x121892C0620E349723dfd3E1535cD668CD414dfD:
+        "StakingManager"
    }
```

```diff
    contract OneStepProofEntry (0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95"
+        "eth:0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95"
      values.prover0:
-        "0xaac292Cb9a205A140003775529181787fdbc4DC6"
+        "eth:0xaac292Cb9a205A140003775529181787fdbc4DC6"
      values.proverHostIo:
-        "0x251E34E4644D06b319AD39c602b857E47cCa13C3"
+        "eth:0x251E34E4644D06b319AD39c602b857E47cCa13C3"
      values.proverMath:
-        "0xE6068c35d4FB1899b9419cE3e7B66D318C652847"
+        "eth:0xE6068c35d4FB1899b9419cE3e7B66D318C652847"
      values.proverMem:
-        "0x6119D59799E83329847de25Dc787A0D9ab4c0323"
+        "eth:0x6119D59799E83329847de25Dc787A0D9ab4c0323"
      implementationNames.0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95:
-        "OneStepProofEntry"
      implementationNames.eth:0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95:
+        "OneStepProofEntry"
    }
```

```diff
    contract OneStepProverHostIo (0x251E34E4644D06b319AD39c602b857E47cCa13C3) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x251E34E4644D06b319AD39c602b857E47cCa13C3"
+        "eth:0x251E34E4644D06b319AD39c602b857E47cCa13C3"
      implementationNames.0x251E34E4644D06b319AD39c602b857E47cCa13C3:
-        "OneStepProverHostIo"
      implementationNames.eth:0x251E34E4644D06b319AD39c602b857E47cCa13C3:
+        "OneStepProverHostIo"
    }
```

```diff
    EOA  (0x282e630b33B684DF61e3459316BAe4f27a28dE29) {
    +++ description: None
      address:
-        "0x282e630b33B684DF61e3459316BAe4f27a28dE29"
+        "eth:0x282e630b33B684DF61e3459316BAe4f27a28dE29"
    }
```

```diff
    contract ValidatorUtils (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) {
    +++ description: This contract implements view only utilities for validators.
      address:
-        "0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
+        "eth:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
      implementationNames.0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF:
-        "ValidatorUtils"
      implementationNames.eth:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF:
+        "ValidatorUtils"
    }
```

```diff
    EOA Caldera (0x356000Cec4fC967f8FC372381D983426760A0391) {
    +++ description: None
      address:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "eth:0x356000Cec4fC967f8FC372381D983426760A0391"
    }
```

```diff
    EOA  (0x37ac40B07AC1148EEbb0919C63767aBfF533Db1D) {
    +++ description: None
      address:
-        "0x37ac40B07AC1148EEbb0919C63767aBfF533Db1D"
+        "eth:0x37ac40B07AC1148EEbb0919C63767aBfF533Db1D"
    }
```

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.owner:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      implementationNames.0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006:
-        "ProxyAdmin"
      implementationNames.eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006:
+        "ProxyAdmin"
    }
```

```diff
    contract EdgelessMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      address:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
+        "eth:0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      values.$members.1:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "eth:0x356000Cec4fC967f8FC372381D983426760A0391"
      values.$members.2:
-        "0xA61A62352FAF6AD883A8D36975cf39cDEB477D25"
+        "eth:0xA61A62352FAF6AD883A8D36975cf39cDEB477D25"
      values.$members.3:
-        "0xC616EA9D34ec12D6879A9DE7910CA9Bf5f28C9E7"
+        "eth:0xC616EA9D34ec12D6879A9DE7910CA9Bf5f28C9E7"
      implementationNames.0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f) {
    +++ description: None
      address:
-        "0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f"
+        "eth:0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f"
    }
```

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      address:
-        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
+        "eth:0x5e8749760c5051fF80b73319cCf4d05ef9959563"
      values.$admin:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.$implementation:
-        "0x19431dc37098877486532250FB3158140717C00C"
+        "eth:0x19431dc37098877486532250FB3158140717C00C"
      values.$pastUpgrades.0.2.0:
-        "0x19431dc37098877486532250FB3158140717C00C"
+        "eth:0x19431dc37098877486532250FB3158140717C00C"
      values.bridge:
-        "0x6B595398152999bBc759D5D8ed8169793F915488"
+        "eth:0x6B595398152999bBc759D5D8ed8169793F915488"
      values.l2ToL1Sender:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x890025891508a463A636f81D2f532a97210240de"
+        "eth:0x890025891508a463A636f81D2f532a97210240de"
      implementationNames.0x5e8749760c5051fF80b73319cCf4d05ef9959563:
-        "TransparentUpgradeableProxy"
      implementationNames.0x19431dc37098877486532250FB3158140717C00C:
-        "ERC20Outbox"
      implementationNames.eth:0x5e8749760c5051fF80b73319cCf4d05ef9959563:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x19431dc37098877486532250FB3158140717C00C:
+        "ERC20Outbox"
    }
```

```diff
    contract OneStepProverMemory (0x6119D59799E83329847de25Dc787A0D9ab4c0323) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x6119D59799E83329847de25Dc787A0D9ab4c0323"
+        "eth:0x6119D59799E83329847de25Dc787A0D9ab4c0323"
      implementationNames.0x6119D59799E83329847de25Dc787A0D9ab4c0323:
-        "OneStepProverMemory"
      implementationNames.eth:0x6119D59799E83329847de25Dc787A0D9ab4c0323:
+        "OneStepProverMemory"
    }
```

```diff
    contract ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      address:
-        "0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
+        "eth:0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
      values.$admin:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.$implementation:
-        "0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848"
+        "eth:0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848"
      values.$pastUpgrades.0.2.0:
-        "0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848"
+        "eth:0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848"
      values.counterpartGateway:
-        "0x37ac40B07AC1148EEbb0919C63767aBfF533Db1D"
+        "eth:0x37ac40B07AC1148EEbb0919C63767aBfF533Db1D"
      values.inbox:
-        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+        "eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      values.l2BeaconProxyFactory:
-        "0x1606f9a327baDb924B1E67CbB4Bd3227EcC7ad9a"
+        "eth:0x1606f9a327baDb924B1E67CbB4Bd3227EcC7ad9a"
      values.router:
-        "0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
+        "eth:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78:
-        "TransparentUpgradeableProxy"
      implementationNames.0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848:
-        "L1OrbitERC20Gateway"
      implementationNames.eth:0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848:
+        "L1OrbitERC20Gateway"
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      address:
-        "0x6B595398152999bBc759D5D8ed8169793F915488"
+        "eth:0x6B595398152999bBc759D5D8ed8169793F915488"
      values.$admin:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.$implementation:
-        "0x75Ef99D9D2c166579fEB09c9015CC99e0Ca44a10"
+        "eth:0x75Ef99D9D2c166579fEB09c9015CC99e0Ca44a10"
      values.$pastUpgrades.0.2.0:
-        "0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"
+        "eth:0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"
      values.$pastUpgrades.1.2.0:
-        "0x75Ef99D9D2c166579fEB09c9015CC99e0Ca44a10"
+        "eth:0x75Ef99D9D2c166579fEB09c9015CC99e0Ca44a10"
      values.activeOutbox:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.0:
-        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+        "eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.1:
-        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
+        "eth:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
+++ description: Can make calls as the bridge, steal all funds.
+++ severity: HIGH
      values.allowedOutboxList.0:
-        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
+        "eth:0x5e8749760c5051fF80b73319cCf4d05ef9959563"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.0:
-        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+        "eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.1:
-        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
+        "eth:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
      values.nativeToken:
-        "0xcD0aa40948c662dEDd9F157085fd6369A255F2f7"
+        "eth:0xcD0aa40948c662dEDd9F157085fd6369A255F2f7"
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory.0:
-        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
+        "eth:0x5e8749760c5051fF80b73319cCf4d05ef9959563"
      values.rollup:
-        "0x890025891508a463A636f81D2f532a97210240de"
+        "eth:0x890025891508a463A636f81D2f532a97210240de"
      values.sequencerInbox:
-        "0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
+        "eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
      implementationNames.0x6B595398152999bBc759D5D8ed8169793F915488:
-        "TransparentUpgradeableProxy"
      implementationNames.0x75Ef99D9D2c166579fEB09c9015CC99e0Ca44a10:
-        "ERC20Bridge"
      implementationNames.eth:0x6B595398152999bBc759D5D8ed8169793F915488:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x75Ef99D9D2c166579fEB09c9015CC99e0Ca44a10:
+        "ERC20Bridge"
    }
```

```diff
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf) {
    +++ description: Receives deposits and issues ewETH tokens. Funds are forwarded to the StakingManger contract.
      address:
-        "0x7E0bc314535f430122caFEF18eAbd508d62934bf"
+        "eth:0x7E0bc314535f430122caFEF18eAbd508d62934bf"
      values.$admin:
-        "0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
      values.$implementation:
-        "0xE4E2BBaCAb9bE9258D7cf3eF9D993cfA81a55356"
+        "eth:0xE4E2BBaCAb9bE9258D7cf3eF9D993cfA81a55356"
      values.$pastUpgrades.0.2.0:
-        "0xE4E2BBaCAb9bE9258D7cf3eF9D993cfA81a55356"
+        "eth:0xE4E2BBaCAb9bE9258D7cf3eF9D993cfA81a55356"
      values.owner:
-        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      values.pendingOwner:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.stakingManager:
-        "0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
+        "eth:0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
      values.wrappedEth:
-        "0xcD0aa40948c662dEDd9F157085fd6369A255F2f7"
+        "eth:0xcD0aa40948c662dEDd9F157085fd6369A255F2f7"
      implementationNames.0x7E0bc314535f430122caFEF18eAbd508d62934bf:
-        "TransparentUpgradeableProxy"
      implementationNames.0xE4E2BBaCAb9bE9258D7cf3eF9D993cfA81a55356:
-        "EdgelessDeposit"
      implementationNames.eth:0x7E0bc314535f430122caFEF18eAbd508d62934bf:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xE4E2BBaCAb9bE9258D7cf3eF9D993cfA81a55356:
+        "EdgelessDeposit"
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      address:
-        "0x890025891508a463A636f81D2f532a97210240de"
+        "eth:0x890025891508a463A636f81D2f532a97210240de"
      values.$admin:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      values.$implementation.0:
-        "0xA798E033b1B3976d77a4A6aeDC496873a7264156"
+        "eth:0xA798E033b1B3976d77a4A6aeDC496873a7264156"
      values.$implementation.1:
-        "0x4944f77757AE7050A7EF843FacA82FC449aB5901"
+        "eth:0x4944f77757AE7050A7EF843FacA82FC449aB5901"
      values.$pastUpgrades.0.2.0:
-        "0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
+        "eth:0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
      values.$pastUpgrades.0.2.1:
-        "0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
+        "eth:0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
      values.$pastUpgrades.1.2.0:
-        "0xA798E033b1B3976d77a4A6aeDC496873a7264156"
+        "eth:0xA798E033b1B3976d77a4A6aeDC496873a7264156"
      values.$pastUpgrades.1.2.1:
-        "0x4944f77757AE7050A7EF843FacA82FC449aB5901"
+        "eth:0x4944f77757AE7050A7EF843FacA82FC449aB5901"
      values.anyTrustFastConfirmer:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.bridge:
-        "0x6B595398152999bBc759D5D8ed8169793F915488"
+        "eth:0x6B595398152999bBc759D5D8ed8169793F915488"
      values.challengeManager:
-        "0x893057442A952E3254CA53d007AD6BBB502f557e"
+        "eth:0x893057442A952E3254CA53d007AD6BBB502f557e"
      values.inbox:
-        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+        "eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      values.loserStakeEscrow:
-        "0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
      values.outbox:
-        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
+        "eth:0x5e8749760c5051fF80b73319cCf4d05ef9959563"
      values.owner:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      values.rollupEventInbox:
-        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
+        "eth:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
      values.sequencerInbox:
-        "0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
+        "eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
      values.stakeToken:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.validators.0:
-        "0x282e630b33B684DF61e3459316BAe4f27a28dE29"
+        "eth:0x282e630b33B684DF61e3459316BAe4f27a28dE29"
      values.validatorUtils:
-        "0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
+        "eth:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
      values.validatorWalletCreator:
-        "0x9CAd81628aB7D8e239F1A5B497313341578c5F71"
+        "eth:0x9CAd81628aB7D8e239F1A5B497313341578c5F71"
      implementationNames.0x890025891508a463A636f81D2f532a97210240de:
-        "RollupProxy"
      implementationNames.0xA798E033b1B3976d77a4A6aeDC496873a7264156:
-        "RollupAdminLogic"
      implementationNames.0x4944f77757AE7050A7EF843FacA82FC449aB5901:
-        "RollupUserLogic"
      implementationNames.eth:0x890025891508a463A636f81D2f532a97210240de:
+        "RollupProxy"
      implementationNames.eth:0xA798E033b1B3976d77a4A6aeDC496873a7264156:
+        "RollupAdminLogic"
      implementationNames.eth:0x4944f77757AE7050A7EF843FacA82FC449aB5901:
+        "RollupUserLogic"
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      address:
-        "0x893057442A952E3254CA53d007AD6BBB502f557e"
+        "eth:0x893057442A952E3254CA53d007AD6BBB502f557e"
      values.$admin:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.$implementation:
-        "0x92726c81BbECbC9b871304B290b412EC78cF842b"
+        "eth:0x92726c81BbECbC9b871304B290b412EC78cF842b"
      values.$pastUpgrades.0.2.0:
-        "0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"
+        "eth:0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"
      values.$pastUpgrades.1.2.0:
-        "0x38B79f7D08326833051AA4D0a119D8095247716f"
+        "eth:0x38B79f7D08326833051AA4D0a119D8095247716f"
      values.$pastUpgrades.2.2.0:
-        "0x92726c81BbECbC9b871304B290b412EC78cF842b"
+        "eth:0x92726c81BbECbC9b871304B290b412EC78cF842b"
      values.bridge:
-        "0x6B595398152999bBc759D5D8ed8169793F915488"
+        "eth:0x6B595398152999bBc759D5D8ed8169793F915488"
      values.osp:
-        "0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95"
+        "eth:0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95"
      values.resultReceiver:
-        "0x890025891508a463A636f81D2f532a97210240de"
+        "eth:0x890025891508a463A636f81D2f532a97210240de"
      values.sequencerInbox:
-        "0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
+        "eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
      implementationNames.0x893057442A952E3254CA53d007AD6BBB502f557e:
-        "TransparentUpgradeableProxy"
      implementationNames.0x92726c81BbECbC9b871304B290b412EC78cF842b:
-        "ChallengeManager"
      implementationNames.eth:0x893057442A952E3254CA53d007AD6BBB502f557e:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x92726c81BbECbC9b871304B290b412EC78cF842b:
+        "ChallengeManager"
    }
```

```diff
    EOA  (0x9860207d8786Df59ebB220C6a747802100D0bCf2) {
    +++ description: None
      address:
-        "0x9860207d8786Df59ebB220C6a747802100D0bCf2"
+        "eth:0x9860207d8786Df59ebB220C6a747802100D0bCf2"
    }
```

```diff
    contract CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      address:
-        "0x99790790B030CF116efed1c7577e2262072EfCc9"
+        "eth:0x99790790B030CF116efed1c7577e2262072EfCc9"
      values.$admin:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.$implementation:
-        "0x688c7b64776421668a91Ed4D23554d78626c8E69"
+        "eth:0x688c7b64776421668a91Ed4D23554d78626c8E69"
      values.$pastUpgrades.0.2.0:
-        "0x688c7b64776421668a91Ed4D23554d78626c8E69"
+        "eth:0x688c7b64776421668a91Ed4D23554d78626c8E69"
      values.counterpartGateway:
-        "0x9860207d8786Df59ebB220C6a747802100D0bCf2"
+        "eth:0x9860207d8786Df59ebB220C6a747802100D0bCf2"
      values.inbox:
-        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+        "eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      values.owner:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      values.router:
-        "0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
+        "eth:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0x99790790B030CF116efed1c7577e2262072EfCc9:
-        "TransparentUpgradeableProxy"
      implementationNames.0x688c7b64776421668a91Ed4D23554d78626c8E69:
-        "L1OrbitCustomGateway"
      implementationNames.eth:0x99790790B030CF116efed1c7577e2262072EfCc9:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x688c7b64776421668a91Ed4D23554d78626c8E69:
+        "L1OrbitCustomGateway"
    }
```

```diff
    EOA  (0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461) {
    +++ description: None
      address:
-        "0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
+        "eth:0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
      address:
-        "0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
      values.owner:
-        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      implementationNames.0xa5f13fbc57f14Bf322C900Cae0F67b4819364281:
-        "ProxyAdmin"
      implementationNames.eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0xA61A62352FAF6AD883A8D36975cf39cDEB477D25) {
    +++ description: None
      address:
-        "0xA61A62352FAF6AD883A8D36975cf39cDEB477D25"
+        "eth:0xA61A62352FAF6AD883A8D36975cf39cDEB477D25"
    }
```

```diff
    contract OneStepProver0 (0xaac292Cb9a205A140003775529181787fdbc4DC6) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xaac292Cb9a205A140003775529181787fdbc4DC6"
+        "eth:0xaac292Cb9a205A140003775529181787fdbc4DC6"
      implementationNames.0xaac292Cb9a205A140003775529181787fdbc4DC6:
-        "OneStepProver0"
      implementationNames.eth:0xaac292Cb9a205A140003775529181787fdbc4DC6:
+        "OneStepProver0"
    }
```

```diff
    contract GatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      address:
-        "0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
+        "eth:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
      values.$admin:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.$implementation:
-        "0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0"
+        "eth:0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0"
      values.$pastUpgrades.0.2.0:
-        "0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0"
+        "eth:0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0"
      values.counterpartGateway:
-        "0xE7CeeAd21Ba7891AC86F75AfEB7BD1945127a72f"
+        "eth:0xE7CeeAd21Ba7891AC86F75AfEB7BD1945127a72f"
      values.defaultGateway:
-        "0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
+        "eth:0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
      values.inbox:
-        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+        "eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      values.owner:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      values.router:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC:
-        "TransparentUpgradeableProxy"
      implementationNames.0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0:
-        "L1OrbitGatewayRouter"
      implementationNames.eth:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0:
+        "L1OrbitGatewayRouter"
    }
```

```diff
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) {
    +++ description: Deposits funds into the Renzo protocol.
      address:
-        "0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"
+        "eth:0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"
      values.$admin:
-        "0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
      values.$implementation:
-        "0xfF03657dCe3c3EAE996Bf82fD41572D47D049747"
+        "eth:0xfF03657dCe3c3EAE996Bf82fD41572D47D049747"
      values.$pastUpgrades.0.2.0:
-        "0xfF03657dCe3c3EAE996Bf82fD41572D47D049747"
+        "eth:0xfF03657dCe3c3EAE996Bf82fD41572D47D049747"
      values.ezETH:
-        "0xbf5495Efe5DB9ce00f80364C8B423567e58d2110"
+        "eth:0xbf5495Efe5DB9ce00f80364C8B423567e58d2110"
      values.owner:
-        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      values.pendingOwner:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.renzo:
-        "0x74a09653A083691711cF8215a6ab074BB4e99ef5"
+        "eth:0x74a09653A083691711cF8215a6ab074BB4e99ef5"
      values.stakingManager:
-        "0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
+        "eth:0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
      implementationNames.0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9:
-        "TransparentUpgradeableProxy"
      implementationNames.0xfF03657dCe3c3EAE996Bf82fD41572D47D049747:
-        "RenzoStrategy"
      implementationNames.eth:0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xfF03657dCe3c3EAE996Bf82fD41572D47D049747:
+        "RenzoStrategy"
    }
```

```diff
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) {
    +++ description: Deposits funds into the Lido protocol.
      address:
-        "0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"
+        "eth:0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"
      values.$admin:
-        "0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
      values.$implementation:
-        "0xaD69577988FD1fF2F265C0B46E45fbC722F4Cf4c"
+        "eth:0xaD69577988FD1fF2F265C0B46E45fbC722F4Cf4c"
      values.$pastUpgrades.0.2.0:
-        "0xaD69577988FD1fF2F265C0B46E45fbC722F4Cf4c"
+        "eth:0xaD69577988FD1fF2F265C0B46E45fbC722F4Cf4c"
      values.owner:
-        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      values.pendingOwner:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.stakingManager:
-        "0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
+        "eth:0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
      implementationNames.0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b:
-        "TransparentUpgradeableProxy"
      implementationNames.0xaD69577988FD1fF2F265C0B46E45fbC722F4Cf4c:
-        "EthStrategy"
      implementationNames.eth:0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xaD69577988FD1fF2F265C0B46E45fbC722F4Cf4c:
+        "EthStrategy"
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      address:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      values.$admin:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.$implementation:
-        "0x6c21303F5986180B1394d2C89f3e883890E2867b"
+        "eth:0x6c21303F5986180B1394d2C89f3e883890E2867b"
      values.$pastUpgrades.0.2.0:
-        "0x6c21303F5986180B1394d2C89f3e883890E2867b"
+        "eth:0x6c21303F5986180B1394d2C89f3e883890E2867b"
      values.accessControl.ADMIN_ROLE.members.0:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
+        "eth:0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      values.executors.0:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
+        "eth:0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      implementationNames.0xc213d433802ea473e23623476b26FB12e9B4eFe6:
-        "TransparentUpgradeableProxy"
      implementationNames.0x6c21303F5986180B1394d2C89f3e883890E2867b:
-        "UpgradeExecutor"
      implementationNames.eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x6c21303F5986180B1394d2C89f3e883890E2867b:
+        "UpgradeExecutor"
    }
```

```diff
    EOA  (0xC616EA9D34ec12D6879A9DE7910CA9Bf5f28C9E7) {
    +++ description: None
      address:
-        "0xC616EA9D34ec12D6879A9DE7910CA9Bf5f28C9E7"
+        "eth:0xC616EA9D34ec12D6879A9DE7910CA9Bf5f28C9E7"
    }
```

```diff
    EOA  (0xcB58d1142e53e37aDE44E1F125248FbfAc99352A) {
    +++ description: None
      address:
-        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
+        "eth:0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
    }
```

```diff
    contract WrappedToken (0xcD0aa40948c662dEDd9F157085fd6369A255F2f7) {
    +++ description: None
      address:
-        "0xcD0aa40948c662dEDd9F157085fd6369A255F2f7"
+        "eth:0xcD0aa40948c662dEDd9F157085fd6369A255F2f7"
      values.minter:
-        "0x7E0bc314535f430122caFEF18eAbd508d62934bf"
+        "eth:0x7E0bc314535f430122caFEF18eAbd508d62934bf"
      implementationNames.0xcD0aa40948c662dEDd9F157085fd6369A255F2f7:
-        "WrappedToken"
      implementationNames.eth:0xcD0aa40948c662dEDd9F157085fd6369A255F2f7:
+        "WrappedToken"
    }
```

```diff
    contract OneStepProverMath (0xE6068c35d4FB1899b9419cE3e7B66D318C652847) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xE6068c35d4FB1899b9419cE3e7B66D318C652847"
+        "eth:0xE6068c35d4FB1899b9419cE3e7B66D318C652847"
      implementationNames.0xE6068c35d4FB1899b9419cE3e7B66D318C652847:
-        "OneStepProverMath"
      implementationNames.eth:0xE6068c35d4FB1899b9419cE3e7B66D318C652847:
+        "OneStepProverMath"
    }
```

```diff
    EOA  (0xE7CeeAd21Ba7891AC86F75AfEB7BD1945127a72f) {
    +++ description: None
      address:
-        "0xE7CeeAd21Ba7891AC86F75AfEB7BD1945127a72f"
+        "eth:0xE7CeeAd21Ba7891AC86F75AfEB7BD1945127a72f"
    }
```

```diff
    EOA  (0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE) {
    +++ description: None
      address:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      address:
-        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+        "eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      values.$admin:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.$implementation:
-        "0xd29ED48868E393248645680ee4432999812eb30e"
+        "eth:0xd29ED48868E393248645680ee4432999812eb30e"
      values.$pastUpgrades.0.2.0:
-        "0x31fAAAB44e74eB408d1FC69A14806B4b9cA09da2"
+        "eth:0x31fAAAB44e74eB408d1FC69A14806B4b9cA09da2"
      values.$pastUpgrades.1.2.0:
-        "0xd29ED48868E393248645680ee4432999812eb30e"
+        "eth:0xd29ED48868E393248645680ee4432999812eb30e"
      values.bridge:
-        "0x6B595398152999bBc759D5D8ed8169793F915488"
+        "eth:0x6B595398152999bBc759D5D8ed8169793F915488"
      values.getProxyAdmin:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.sequencerInbox:
-        "0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
+        "eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
      implementationNames.0xf51551afD112a50Fc5EDa0454111078fE6E6096E:
-        "TransparentUpgradeableProxy"
      implementationNames.0xd29ED48868E393248645680ee4432999812eb30e:
-        "ERC20Inbox"
      implementationNames.eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xd29ED48868E393248645680ee4432999812eb30e:
+        "ERC20Inbox"
    }
```

```diff
    contract RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      address:
-        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
+        "eth:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
      values.$admin:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.$implementation:
-        "0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"
+        "eth:0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"
      values.$pastUpgrades.0.2.0:
-        "0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"
+        "eth:0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"
      values.bridge:
-        "0x6B595398152999bBc759D5D8ed8169793F915488"
+        "eth:0x6B595398152999bBc759D5D8ed8169793F915488"
      values.rollup:
-        "0x890025891508a463A636f81D2f532a97210240de"
+        "eth:0x890025891508a463A636f81D2f532a97210240de"
      implementationNames.0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1:
-        "TransparentUpgradeableProxy"
      implementationNames.0x302275067251F5FcdB9359Bda735fD8f7A4A54c0:
-        "ERC20RollupEventInbox"
      implementationNames.eth:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x302275067251F5FcdB9359Bda735fD8f7A4A54c0:
+        "ERC20RollupEventInbox"
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      address:
-        "0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
+        "eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
      values.$admin:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      values.$implementation:
-        "0x87Ca4B22A63c546eB998c26Ebec0aFE2821FC03C"
+        "eth:0x87Ca4B22A63c546eB998c26Ebec0aFE2821FC03C"
      values.$pastUpgrades.0.2.0:
-        "0x873484Ba63353C8b71210ce123B465512d408B27"
+        "eth:0x873484Ba63353C8b71210ce123B465512d408B27"
      values.$pastUpgrades.1.2.0:
-        "0x5054375f50f36812d1C45E6091b167aaFC3cA5b6"
+        "eth:0x5054375f50f36812d1C45E6091b167aaFC3cA5b6"
      values.$pastUpgrades.2.2.0:
-        "0x87Ca4B22A63c546eB998c26Ebec0aFE2821FC03C"
+        "eth:0x87Ca4B22A63c546eB998c26Ebec0aFE2821FC03C"
      values.batchPosterManager:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.batchPosters.0:
-        "0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f"
+        "eth:0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f"
      values.bridge:
-        "0x6B595398152999bBc759D5D8ed8169793F915488"
+        "eth:0x6B595398152999bBc759D5D8ed8169793F915488"
      values.reader4844:
-        "0x6607189DAA612804Bf9C992e19fba5D7E0740cED"
+        "eth:0x6607189DAA612804Bf9C992e19fba5D7E0740cED"
      values.rollup:
-        "0x890025891508a463A636f81D2f532a97210240de"
+        "eth:0x890025891508a463A636f81D2f532a97210240de"
      implementationNames.0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086:
-        "TransparentUpgradeableProxy"
      implementationNames.0x87Ca4B22A63c546eB998c26Ebec0aFE2821FC03C:
-        "SequencerInbox"
      implementationNames.eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x87Ca4B22A63c546eB998c26Ebec0aFE2821FC03C:
+        "SequencerInbox"
    }
```

```diff
+   Status: CREATED
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227)
    +++ description: Manages strategies to be used with funds forwarded from the EdgelessDeposit contract.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x251E34E4644D06b319AD39c602b857E47cCa13C3)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EdgelessMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x6119D59799E83329847de25Dc787A0D9ab4c0323)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78)
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
```

```diff
+   Status: CREATED
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf)
    +++ description: Receives deposits and issues ewETH tokens. Funds are forwarded to the StakingManger contract.
```

```diff
+   Status: CREATED
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9)
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
```

```diff
+   Status: CREATED
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0xaac292Cb9a205A140003775529181787fdbc4DC6)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract GatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC)
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
```

```diff
+   Status: CREATED
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9)
    +++ description: Deposits funds into the Renzo protocol.
```

```diff
+   Status: CREATED
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b)
    +++ description: Deposits funds into the Lido protocol.
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract WrappedToken (0xcD0aa40948c662dEDd9F157085fd6369A255F2f7)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xE6068c35d4FB1899b9419cE3e7B66D318C652847)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

Generated with discovered.json: 0xe78c8719f06f6d167857eab5998ed5f386def301

# Diff at Fri, 04 Jul 2025 12:18:58 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22231350
- current block number: 22231350

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231350 (main branch discovery), not current.

```diff
    EOA  (0x282e630b33B684DF61e3459316BAe4f27a28dE29) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x890025891508a463A636f81D2f532a97210240de"
+        "eth:0x890025891508a463A636f81D2f532a97210240de"
    }
```

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x5e8749760c5051fF80b73319cCf4d05ef9959563"
+        "eth:0x5e8749760c5051fF80b73319cCf4d05ef9959563"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
+        "eth:0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x6B595398152999bBc759D5D8ed8169793F915488"
+        "eth:0x6B595398152999bBc759D5D8ed8169793F915488"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x893057442A952E3254CA53d007AD6BBB502f557e"
+        "eth:0x893057442A952E3254CA53d007AD6BBB502f557e"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x99790790B030CF116efed1c7577e2262072EfCc9"
+        "eth:0x99790790B030CF116efed1c7577e2262072EfCc9"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
+        "eth:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+        "eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
+        "eth:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
      directlyReceivedPermissions.9.from:
-        "ethereum:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
+        "eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
    }
```

```diff
    contract EdgelessMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.0.from:
-        "ethereum:0x890025891508a463A636f81D2f532a97210240de"
+        "eth:0x890025891508a463A636f81D2f532a97210240de"
      receivedPermissions.1.via.1.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      receivedPermissions.1.from:
-        "ethereum:0x5e8749760c5051fF80b73319cCf4d05ef9959563"
+        "eth:0x5e8749760c5051fF80b73319cCf4d05ef9959563"
      receivedPermissions.2.via.1.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      receivedPermissions.2.from:
-        "ethereum:0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
+        "eth:0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
      receivedPermissions.3.via.1.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      receivedPermissions.3.from:
-        "ethereum:0x6B595398152999bBc759D5D8ed8169793F915488"
+        "eth:0x6B595398152999bBc759D5D8ed8169793F915488"
      receivedPermissions.4.via.0.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.4.from:
-        "ethereum:0x890025891508a463A636f81D2f532a97210240de"
+        "eth:0x890025891508a463A636f81D2f532a97210240de"
      receivedPermissions.5.via.1.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      receivedPermissions.5.from:
-        "ethereum:0x893057442A952E3254CA53d007AD6BBB502f557e"
+        "eth:0x893057442A952E3254CA53d007AD6BBB502f557e"
      receivedPermissions.6.via.1.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      receivedPermissions.6.from:
-        "ethereum:0x99790790B030CF116efed1c7577e2262072EfCc9"
+        "eth:0x99790790B030CF116efed1c7577e2262072EfCc9"
      receivedPermissions.7.via.1.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      receivedPermissions.7.from:
-        "ethereum:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
+        "eth:0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
      receivedPermissions.8.via.1.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      receivedPermissions.8.from:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.9.via.1.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      receivedPermissions.9.from:
-        "ethereum:0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+        "eth:0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      receivedPermissions.10.via.1.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      receivedPermissions.10.from:
-        "ethereum:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
+        "eth:0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
      receivedPermissions.11.via.1.address:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.11.via.0.address:
-        "ethereum:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      receivedPermissions.11.from:
-        "ethereum:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
+        "eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "eth:0xc213d433802ea473e23623476b26FB12e9B4eFe6"
    }
```

```diff
    EOA  (0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
+        "eth:0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
+        "eth:0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x7E0bc314535f430122caFEF18eAbd508d62934bf"
+        "eth:0x7E0bc314535f430122caFEF18eAbd508d62934bf"
      directlyReceivedPermissions.2.from:
-        "ethereum:0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"
+        "eth:0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"
      directlyReceivedPermissions.3.from:
-        "ethereum:0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"
+        "eth:0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.0.from:
-        "ethereum:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "eth:0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x890025891508a463A636f81D2f532a97210240de"
+        "eth:0x890025891508a463A636f81D2f532a97210240de"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x890025891508a463A636f81D2f532a97210240de"
+        "eth:0x890025891508a463A636f81D2f532a97210240de"
    }
```

```diff
    EOA  (0xcB58d1142e53e37aDE44E1F125248FbfAc99352A) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
      receivedPermissions.0.from:
-        "ethereum:0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
+        "eth:0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
      receivedPermissions.1.via.0.address:
-        "ethereum:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
      receivedPermissions.1.from:
-        "ethereum:0x7E0bc314535f430122caFEF18eAbd508d62934bf"
+        "eth:0x7E0bc314535f430122caFEF18eAbd508d62934bf"
      receivedPermissions.2.via.0.address:
-        "ethereum:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
      receivedPermissions.2.from:
-        "ethereum:0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"
+        "eth:0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"
      receivedPermissions.3.via.0.address:
-        "ethereum:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
      receivedPermissions.3.from:
-        "ethereum:0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"
+        "eth:0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "eth:0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
    }
```

Generated with discovered.json: 0x49e81ee1e3b88fdde773df56a5bdf71859cdd9ef

# Diff at Wed, 18 Jun 2025 12:22:44 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 22231350
- current block number: 22231350

## Description

config: wasmmoduleroot map updated.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231350 (main branch discovery), not current.

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a:
+        "ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x95c1fbc21d2da15c0828f5a3ca07d87f688c1858

# Diff at Tue, 27 May 2025 08:26:48 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@fd658a9ed4bbd45fc5705d23b1906ca057d0d8b0 block: 22231350
- current block number: 22231350

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231350 (main branch discovery), not current.

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.2:
-        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
      sourceHashes.1:
-        "0x9349e73cbc2d2b818c1d79711574ba210b56249d8d3845bc78c776caf8f8ff42"
+        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
      sourceHashes.0:
-        "0x7ee21b18b2e18c636bfafc08ff72692cc43302b2599ba75f0abad67282866dd5"
+        "0x86c7032e0f4b5468f1eb92c79b73ab4c7f053fc7bdfc88fdd360e2fe7baa1072"
    }
```

Generated with discovered.json: 0x64c9ec2f9f3a2593580527a1368fa09fe2202bd4

# Diff at Fri, 23 May 2025 09:40:55 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22231350
- current block number: 22231350

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231350 (main branch discovery), not current.

```diff
    EOA  (0x282e630b33B684DF61e3459316BAe4f27a28dE29) {
    +++ description: None
      receivedPermissions.0.role:
+        ".validators"
    }
```

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      directlyReceivedPermissions.9.role:
+        "admin"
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
+        "admin"
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract EdgelessMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      receivedPermissions.11.role:
+        "admin"
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.9.role:
+        "admin"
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
+        "admin"
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".executors"
    }
```

```diff
    EOA  (0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batchPosters"
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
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
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0xcB58d1142e53e37aDE44E1F125248FbfAc99352A) {
    +++ description: None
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

Generated with discovered.json: 0x562e83f2b91b6e82937351131a39bd8d47e48ad4

# Diff at Fri, 02 May 2025 17:23:33 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c598e33a0c469175b7abbd6c2a13b47b63d6b6a4 block: 22231350
- current block number: 22231350

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231350 (main branch discovery), not current.

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xaf1dbdfceb871c00bfbb1675983133df04f0ed04e89647812513c091e3a982b3:
+        "Celestia Nitro 3.3.2 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xfd0f214f29bc161e4d2aad20f0f6bd7a0304673a

# Diff at Tue, 29 Apr 2025 08:19:02 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22231350
- current block number: 22231350

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231350 (main branch discovery), not current.

```diff
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) {
    +++ description: Manages strategies to be used with funds forwarded from the EdgelessDeposit contract.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xcB58d1142e53e37aDE44E1F125248FbfAc99352A","via":[{"address":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"}]}]
    }
```

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}]
    }
```

```diff
    contract ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}]
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}]
    }
```

```diff
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf) {
    +++ description: Receives deposits and issues ewETH tokens. Funds are forwarded to the StakingManger contract.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xcB58d1142e53e37aDE44E1F125248FbfAc99352A","via":[{"address":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"}]}]
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions:
-        [{"permission":"interact","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"upgrade","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"validate","to":"0x282e630b33B684DF61e3459316BAe4f27a28dE29","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}]
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}]
    }
```

```diff
    contract CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}]
    }
```

```diff
    contract GatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}]
    }
```

```diff
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) {
    +++ description: Deposits funds into the Renzo protocol.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xcB58d1142e53e37aDE44E1F125248FbfAc99352A","via":[{"address":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"}]}]
    }
```

```diff
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) {
    +++ description: Deposits funds into the Lido protocol.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xcB58d1142e53e37aDE44E1F125248FbfAc99352A","via":[{"address":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"}]}]
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}]
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}]
    }
```

```diff
    contract RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}]
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions:
-        [{"permission":"sequence","to":"0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f","description":"Can submit transaction batches or commitments to the SequencerInbox contract on the host chain.","via":[]},{"permission":"upgrade","to":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}]
    }
```

Generated with discovered.json: 0x7825ff715f8eeac31f8262111f281ffe1d39eb25

# Diff at Thu, 10 Apr 2025 14:42:23 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 22231350
- current block number: 22231350

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231350 (main branch discovery), not current.

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0xd0129264745a9d6d7abc10d6487f381cf0f2ed9d

# Diff at Wed, 09 Apr 2025 12:29:51 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@45b707d5b88f76d72dd5f8252dbef76321c2f829 block: 21993999
- current block number: 22231350

## Description

Small Bridge upgrade introducing custom decimals for the gas token and eip 7702 support (known contracts).

## Watched changes

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0x057de68a7007d55f4394ba6eafb2c802efcaf13583ff9342ea4d0ee3924d9be1"
+        "0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67"
      sourceHashes.0:
-        "0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67"
+        "0x32c73666d391a33c17183e4ab20bcb0f2b925d8a99da436d2ff99c13f403e289"
      values.$implementation:
-        "0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"
+        "0x75Ef99D9D2c166579fEB09c9015CC99e0Ca44a10"
      values.$pastUpgrades.1:
+        ["2024-03-22T01:00:23.000Z","0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810",["0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"]]
      values.$pastUpgrades.0.2.0:
-        "0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"
+        "0x75Ef99D9D2c166579fEB09c9015CC99e0Ca44a10"
      values.$pastUpgrades.0.1:
-        "0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810"
+        "0x6bbb4ef7e5fa8da1f41817558cbe9615c86c81a59d9eeecb90085ab91dd1beea"
      values.$pastUpgrades.0.0:
-        "2024-03-22T01:00:23.000Z"
+        "2025-04-07T16:23:23.000Z"
      values.$upgradeCount:
-        1
+        2
      values.nativeTokenDecimals:
+        18
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.0:
-        "0xcb390b491549387c8fcc09fb22fbea7adf54cc74b7247a0c738369ddd7049b92"
+        "0x25984fdfffb8141859c99299fb29e7a7460732d77111e5fe23792baa99f336a3"
      values.$implementation:
-        "0x31fAAAB44e74eB408d1FC69A14806B4b9cA09da2"
+        "0xd29ED48868E393248645680ee4432999812eb30e"
      values.$pastUpgrades.1:
+        ["2024-03-22T01:00:23.000Z","0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810",["0x31fAAAB44e74eB408d1FC69A14806B4b9cA09da2"]]
      values.$pastUpgrades.0.2:
-        "0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810"
+        "0x1ead0e15dc06839305e7101c4f6ceeea0573e53ed013c571e3e66cd988906a1c"
      values.$pastUpgrades.0.1:
-        ["0x31fAAAB44e74eB408d1FC69A14806B4b9cA09da2"]
+        "2025-04-07T18:51:47.000Z"
      values.$pastUpgrades.0.0:
-        "2024-03-22T01:00:23.000Z"
+        ["0xd29ED48868E393248645680ee4432999812eb30e"]
      values.$upgradeCount:
-        1
+        2
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.0:
-        "0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"
+        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
      values.$implementation:
-        "0x5054375f50f36812d1C45E6091b167aaFC3cA5b6"
+        "0x87Ca4B22A63c546eB998c26Ebec0aFE2821FC03C"
      values.$pastUpgrades.2:
+        ["2025-04-07T18:51:47.000Z","0x1ead0e15dc06839305e7101c4f6ceeea0573e53ed013c571e3e66cd988906a1c",["0x87Ca4B22A63c546eB998c26Ebec0aFE2821FC03C"]]
      values.$upgradeCount:
-        2
+        3
      values.reader4844:
-        "0x4Cc63d9A2aA0E0168F5EDfFA2D31d1F8cF0C270E"
+        "0x6607189DAA612804Bf9C992e19fba5D7E0740cED"
    }
```

## Source code changes

```diff
.../Bridge/ERC20Bridge.sol                         | 54 +++++++++++++
 .../{.flat@21993999 => .flat}/Inbox/ERC20Inbox.sol | 92 +++++++++++++++++++---
 .../SequencerInbox/SequencerInbox.sol              | 24 ++++--
 3 files changed, 152 insertions(+), 18 deletions(-)
```

Generated with discovered.json: 0xeb560d580d5ea11723f4765704a5aaaf2f1357e0

# Diff at Fri, 07 Mar 2025 09:07:17 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@454ef41fea41bcea030780b23fd1f11519ff78d2 block: 21766618
- current block number: 21993999

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766618 (main branch discovery), not current.

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.isPostBoLD:
+        false
    }
```

Generated with discovered.json: 0xf9c61cef7e0f9dbe41d1fe7076a18eabb8a97407

# Diff at Thu, 06 Mar 2025 09:38:59 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7119c715545bc86a4194761f42815f811ac6307a block: 21766618
- current block number: 21766618

## Description

Config related: set severity for arbitrum inbox/outbox changes to high and add historical In- and Outboxes via events.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766618 (main branch discovery), not current.

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory:
+        ["0xf51551afD112a50Fc5EDa0454111078fE6E6096E","0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"]
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory:
+        ["0x5e8749760c5051fF80b73319cCf4d05ef9959563"]
      fieldMeta:
+        {"allowedOutboxList":{"severity":"HIGH","description":"Can make calls as the bridge, steal all funds."},"outboxHistory":{"severity":"HIGH","description":"All Outboxes that were ever set as allowed in the bridge."},"allowedDelayedInboxList":{"severity":"HIGH","description":"Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge."},"inboxHistory":{"severity":"HIGH","description":"All Inboxes that were ever set as allowed in the bridge."}}
    }
```

Generated with discovered.json: 0xe1780c76231014a5b07309d390d3cc87654699ef

# Diff at Tue, 04 Mar 2025 10:39:06 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21766618
- current block number: 21766618

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766618 (main branch discovery), not current.

```diff
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) {
    +++ description: Manages strategies to be used with funds forwarded from the EdgelessDeposit contract.
      sinceBlock:
+        19486054
    }
```

```diff
    contract OneStepProofEntry (0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        21228198
    }
```

```diff
    contract OneStepProverHostIo (0x251E34E4644D06b319AD39c602b857E47cCa13C3) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        21228197
    }
```

```diff
    contract ValidatorUtils (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) {
    +++ description: This contract implements view only utilities for validators.
      sinceBlock:
+        18736154
    }
```

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      sinceBlock:
+        19486756
    }
```

```diff
    contract EdgelessMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      sinceBlock:
+        19543369
    }
```

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      sinceBlock:
+        19486756
    }
```

```diff
    contract OneStepProverMemory (0x6119D59799E83329847de25Dc787A0D9ab4c0323) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        21228195
    }
```

```diff
    contract ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sinceBlock:
+        19486759
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sinceBlock:
+        19486756
    }
```

```diff
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf) {
    +++ description: Receives deposits and issues ewETH tokens. Funds are forwarded to the StakingManger contract.
      sinceBlock:
+        19486056
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sinceBlock:
+        19486756
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sinceBlock:
+        19486756
    }
```

```diff
    contract CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      sinceBlock:
+        19486759
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
      sinceBlock:
+        19486051
    }
```

```diff
    contract OneStepProver0 (0xaac292Cb9a205A140003775529181787fdbc4DC6) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        21228194
    }
```

```diff
    contract GatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sinceBlock:
+        19486759
    }
```

```diff
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) {
    +++ description: Deposits funds into the Renzo protocol.
      sinceBlock:
+        19723689
    }
```

```diff
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) {
    +++ description: Deposits funds into the Lido protocol.
      sinceBlock:
+        19486059
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sinceBlock:
+        19486756
    }
```

```diff
    contract WrappedToken (0xcD0aa40948c662dEDd9F157085fd6369A255F2f7) {
    +++ description: None
      sinceBlock:
+        19486056
    }
```

```diff
    contract OneStepProverMath (0xE6068c35d4FB1899b9419cE3e7B66D318C652847) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        21228196
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sinceBlock:
+        19486756
    }
```

```diff
    contract RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sinceBlock:
+        19486756
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sinceBlock:
+        19486756
    }
```

Generated with discovered.json: 0xe8de6b916237d4b5199015ef19e7df0591b2bf16

# Diff at Thu, 27 Feb 2025 11:45:36 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 21766618
- current block number: 21766618

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766618 (main branch discovery), not current.

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      name:
-        "ERC20Outbox"
+        "Outbox"
      displayName:
-        "Outbox"
    }
```

```diff
    contract ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      name:
-        "L1OrbitERC20Gateway"
+        "ERC20Gateway"
      displayName:
-        "ERC20Gateway"
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      name:
-        "ERC20Bridge"
+        "Bridge"
      displayName:
-        "Bridge"
    }
```

```diff
    contract CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      name:
-        "L1OrbitCustomGateway"
+        "CustomGateway"
      displayName:
-        "CustomGateway"
    }
```

```diff
    contract GatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      name:
-        "L1OrbitGatewayRouter"
+        "GatewayRouter"
      displayName:
-        "GatewayRouter"
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      name:
-        "ERC20Inbox"
+        "Inbox"
      displayName:
-        "Inbox"
    }
```

```diff
    contract RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      name:
-        "ERC20RollupEventInbox"
+        "RollupEventInbox"
      displayName:
-        "RollupEventInbox"
    }
```

Generated with discovered.json: 0x4e8e58bb60d0ddd3e834341d1d686929007025bf

# Diff at Fri, 21 Feb 2025 14:06:20 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21766618
- current block number: 21766618

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766618 (main branch discovery), not current.

```diff
    contract ERC20Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1OrbitERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract ERC20Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1OrbitCustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract L1OrbitGatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract ERC20Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x6ef2b7c3cebd2c5d57e9569aa0fb34729e5847c7

# Diff at Tue, 04 Feb 2025 12:31:23 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21766618
- current block number: 21766618

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766618 (main branch discovery), not current.

```diff
    contract EdgelessMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x96bd7f19550cf1d531dff6ec34a086ba323eb845

# Diff at Mon, 20 Jan 2025 11:09:27 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21628441
- current block number: 21628441

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21628441 (main branch discovery), not current.

```diff
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) {
    +++ description: Manages strategies to be used with funds forwarded from the EdgelessDeposit contract.
      issuedPermissions.0.target:
-        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
    }
```

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      directlyReceivedPermissions.9.target:
-        "0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
      directlyReceivedPermissions.9.from:
+        "0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
      directlyReceivedPermissions.8.target:
-        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
      directlyReceivedPermissions.8.from:
+        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
      directlyReceivedPermissions.7.target:
-        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      directlyReceivedPermissions.7.from:
+        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      directlyReceivedPermissions.6.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      directlyReceivedPermissions.6.from:
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      directlyReceivedPermissions.5.target:
-        "0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
      directlyReceivedPermissions.5.from:
+        "0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
      directlyReceivedPermissions.4.target:
-        "0x99790790B030CF116efed1c7577e2262072EfCc9"
      directlyReceivedPermissions.4.from:
+        "0x99790790B030CF116efed1c7577e2262072EfCc9"
      directlyReceivedPermissions.3.target:
-        "0x893057442A952E3254CA53d007AD6BBB502f557e"
      directlyReceivedPermissions.3.from:
+        "0x893057442A952E3254CA53d007AD6BBB502f557e"
      directlyReceivedPermissions.2.target:
-        "0x6B595398152999bBc759D5D8ed8169793F915488"
      directlyReceivedPermissions.2.from:
+        "0x6B595398152999bBc759D5D8ed8169793F915488"
      directlyReceivedPermissions.1.target:
-        "0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
      directlyReceivedPermissions.1.from:
+        "0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
      directlyReceivedPermissions.0.target:
-        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
      directlyReceivedPermissions.0.from:
+        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
    }
```

```diff
    contract EdgelessMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      receivedPermissions.11.target:
-        "0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
      receivedPermissions.11.from:
+        "0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
      receivedPermissions.10.target:
-        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
      receivedPermissions.10.from:
+        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
      receivedPermissions.9.target:
-        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      receivedPermissions.9.from:
+        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      receivedPermissions.8.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.8.from:
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.7.target:
-        "0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
      receivedPermissions.7.from:
+        "0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
      receivedPermissions.6.target:
-        "0x99790790B030CF116efed1c7577e2262072EfCc9"
      receivedPermissions.6.from:
+        "0x99790790B030CF116efed1c7577e2262072EfCc9"
      receivedPermissions.5.target:
-        "0x893057442A952E3254CA53d007AD6BBB502f557e"
      receivedPermissions.5.from:
+        "0x893057442A952E3254CA53d007AD6BBB502f557e"
      receivedPermissions.4.target:
-        "0x890025891508a463A636f81D2f532a97210240de"
      receivedPermissions.4.from:
+        "0x890025891508a463A636f81D2f532a97210240de"
      receivedPermissions.3.target:
-        "0x6B595398152999bBc759D5D8ed8169793F915488"
      receivedPermissions.3.from:
+        "0x6B595398152999bBc759D5D8ed8169793F915488"
      receivedPermissions.2.target:
-        "0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
      receivedPermissions.2.from:
+        "0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
      receivedPermissions.1.target:
-        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
      receivedPermissions.1.from:
+        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
      receivedPermissions.0.target:
-        "0x890025891508a463A636f81D2f532a97210240de"
      receivedPermissions.0.from:
+        "0x890025891508a463A636f81D2f532a97210240de"
      directlyReceivedPermissions.0.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      directlyReceivedPermissions.0.from:
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
    }
```

```diff
    contract ERC20Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions.0.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
    }
```

```diff
    contract L1OrbitERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      issuedPermissions.0.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
    }
```

```diff
    contract ERC20Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions.0.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
    }
```

```diff
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf) {
    +++ description: Receives deposits and issues ewETH tokens. Funds are forwarded to the StakingManger contract.
      issuedPermissions.0.target:
-        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.2.target:
-        "0x282e630b33B684DF61e3459316BAe4f27a28dE29"
      issuedPermissions.2.to:
+        "0x282e630b33B684DF61e3459316BAe4f27a28dE29"
      issuedPermissions.2.description:
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.1.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.0.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions.0.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
    }
```

```diff
    contract L1OrbitCustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      issuedPermissions.0.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
      directlyReceivedPermissions.3.target:
-        "0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"
      directlyReceivedPermissions.3.from:
+        "0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"
      directlyReceivedPermissions.2.target:
-        "0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"
      directlyReceivedPermissions.2.from:
+        "0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"
      directlyReceivedPermissions.1.target:
-        "0x7E0bc314535f430122caFEF18eAbd508d62934bf"
      directlyReceivedPermissions.1.from:
+        "0x7E0bc314535f430122caFEF18eAbd508d62934bf"
      directlyReceivedPermissions.0.target:
-        "0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
      directlyReceivedPermissions.0.from:
+        "0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
    }
```

```diff
    contract L1OrbitGatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      issuedPermissions.0.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
    }
```

```diff
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) {
    +++ description: Deposits funds into the Renzo protocol.
      issuedPermissions.0.target:
-        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
    }
```

```diff
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) {
    +++ description: Deposits funds into the Lido protocol.
      issuedPermissions.0.target:
-        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      directlyReceivedPermissions.2.target:
-        "0x890025891508a463A636f81D2f532a97210240de"
      directlyReceivedPermissions.2.from:
+        "0x890025891508a463A636f81D2f532a97210240de"
      directlyReceivedPermissions.1.target:
-        "0x890025891508a463A636f81D2f532a97210240de"
      directlyReceivedPermissions.1.from:
+        "0x890025891508a463A636f81D2f532a97210240de"
      directlyReceivedPermissions.0.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      directlyReceivedPermissions.0.from:
+        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
    }
```

```diff
    contract ERC20Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions.0.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
    }
```

```diff
    contract ERC20RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions.0.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.1.via.1.delay:
-        0
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.target:
-        "0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f"
      issuedPermissions.0.to:
+        "0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f"
      issuedPermissions.0.description:
+        "Can submit transaction batches or commitments to the SequencerInbox contract on the host chain."
    }
```

Generated with discovered.json: 0xc9cb889dedc735cdaecf885f8ab0c89acc92d800

# Diff at Wed, 15 Jan 2025 07:39:57 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3ea176aee1470e5ec80e65adfc81a954f84584d8 block: 21465158
- current block number: 21628441

## Description

Config related: displayName.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465158 (main branch discovery), not current.

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      displayName:
+        "ProxyAdmin"
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
      displayName:
+        "ProxyAdmin"
    }
```

Generated with discovered.json: 0xb12ead8687d5d3eb9a3ac1c9d97a3dc04649ad43

# Diff at Wed, 08 Jan 2025 10:44:48 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@20bf0eaa1dce373e2c004314fef59d2d1bdf5502 block: 21465158
- current block number: 21465158

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465158 (main branch discovery), not current.

```diff
    contract ERC20Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      description:
-        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
+        "Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
    }
```

Generated with discovered.json: 0x64dacbd012c10162f8ee6890adba9ce897954718

# Diff at Mon, 23 Dec 2024 12:24:10 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18325a975c44684702f30ee366361589e4c2ed8c block: 21292438
- current block number: 21465158

## Description

Config related: Celestia-Nitro wmroot added.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21292438 (main branch discovery), not current.

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xe81f986823a85105c5fd91bb53b4493d38c0c26652d23f76a7405ac889908287:
+        "Celestia Nitro 3.2.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xa51db138a6d818c835e8d329d8c56a13d81d8249

# Diff at Fri, 06 Dec 2024 08:09:41 GMT:

- chain: ethereum
- author: Piotr Szlachciak (<szlachciak.piotr@gmail.com>)
- comparing to: main@f9ded76f7930b0c86788e4c4595d553b165b87d1 block: 21292438
- current block number: 21292438

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21292438 (main branch discovery), not current.

```diff
    contract ValidatorUtils (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) {
    +++ description: This contract implements view only utilities for validators.
      template:
+        "orbitstack/ValidatorUtils"
      description:
+        "This contract implements view only utilities for validators."
    }
```

Generated with discovered.json: 0x391277b8601350966c0cfd9fa749100ef23852ec

# Diff at Fri, 29 Nov 2024 11:28:38 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9776abb8b1f960f6f1ec6ec27558b5eff7eb5b87 block: 21292438
- current block number: 21292438

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21292438 (main branch discovery), not current.

```diff
    contract EdgelessMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      receivedPermissions.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.via.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

Generated with discovered.json: 0xc97001087552679743ff93b015a45100a44266d0

# Diff at Fri, 29 Nov 2024 09:31:30 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c60f4ba86fcd7b86d6876d1634b83081095f33d7 block: 21264245
- current block number: 21292438

## Description

Config related: remove manual template override.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21264245 (main branch discovery), not current.

```diff
    contract EdgelessMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      receivedPermissions.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      template:
-        "orbitstack/RollupProxy"
+        "orbitstack/RollupProxy_fastConfirm"
      issuedPermissions.0.via.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      fieldMeta.minimumAssertionPeriod:
+        {"description":"Minimum time delta between newly created nodes (stateUpdates). This is checked on `stakeOnNewNode()`. Format is number of ETHEREUM blocks, even for L3s. "}
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

Generated with discovered.json: 0x9fa70b15bcf471cbdb237d297b04d4b7740b1f82

# Diff at Mon, 25 Nov 2024 10:42:29 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@62a44faa52866a55f9881cb2852ac75b1fcc60b0 block: 21235631
- current block number: 21264245

## Description

ArbOS v32 upgrade to known contracts with unused fastConfirmer.

## Watched changes

```diff
-   Status: DELETED
    contract OneStepProver0 (0x05cd95968709034744797cC37a58FD43fabFff9F)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverHostIo (0x34da361b71484F3F6B459531852ff4a60C36fE55)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMemory (0x7B3cF41acea4230183e4e367c456d878467925Bf)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.2:
-        "0xef94a66bd5339efd18fb9ca1f8031482e7ef7bbe6c5a0a10fae254ab83712406"
+        "0x7ee21b18b2e18c636bfafc08ff72692cc43302b2599ba75f0abad67282866dd5"
      sourceHashes.1:
-        "0x8b48118fe606012c0dcac2ccc1821785935aec89fab8f219f47b32c482b0017e"
+        "0x9349e73cbc2d2b818c1d79711574ba210b56249d8d3845bc78c776caf8f8ff42"
      values.$implementation.1:
-        "0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
+        "0x4944f77757AE7050A7EF843FacA82FC449aB5901"
      values.$implementation.0:
-        "0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
+        "0xA798E033b1B3976d77a4A6aeDC496873a7264156"
      values.$pastUpgrades.1:
+        ["2024-11-24T16:28:35.000Z","0xf0976079c29124f6917774cf38e659b554b89d59a451fd9c6ebe546e87b53cbd",["0xA798E033b1B3976d77a4A6aeDC496873a7264156","0x4944f77757AE7050A7EF843FacA82FC449aB5901"]]
      values.$upgradeCount:
-        1
+        2
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "ArbOS v20 wasmModuleRoot"
+        "ArbOS v32 wasmModuleRoot"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0x8b104a2e80ac6165dc58b9048de12f301d70b02a0ab51396c22b4b4b802a16a4"
+        "0x184884e1eb9fefdc158f6c8ac912bb183bf3cf83f0090317e0bc4ac5860baa39"
      values.anyTrustFastConfirmer:
+        "0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x58a6261c83c2766f749641902ad6fdb695ea189d2747f073b57a8f35b9a547e5"
+        "0x1a095768302d7d1c3d02375eaa3341833b4f1aaac707e1c608bce478c87cbf27"
      values.$implementation:
-        "0x38B79f7D08326833051AA4D0a119D8095247716f"
+        "0x92726c81BbECbC9b871304B290b412EC78cF842b"
      values.$pastUpgrades.2:
+        ["2024-11-24T16:28:35.000Z","0xf0976079c29124f6917774cf38e659b554b89d59a451fd9c6ebe546e87b53cbd",["0x92726c81BbECbC9b871304B290b412EC78cF842b"]]
      values.$upgradeCount:
-        2
+        3
      values.osp:
-        "0xcd6fda29E15919de86De6E94C348776d544cFa6E"
+        "0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95"
    }
```

```diff
-   Status: DELETED
    contract OneStepProofEntry (0xcd6fda29E15919de86De6E94C348776d544cFa6E)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMath (0xdFa7A279F4DF9dd16cA91094ac429eC5B12EDB94)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x1F58949AB4C6A65C4055f45fdF9297C5F216CD95)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x251E34E4644D06b319AD39c602b857E47cCa13C3)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x6119D59799E83329847de25Dc787A0D9ab4c0323)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0xaac292Cb9a205A140003775529181787fdbc4DC6)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xE6068c35d4FB1899b9419cE3e7B66D318C652847)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

## Source code changes

```diff
.../ChallengeManager/ChallengeManager.sol          | 404 ++++++----
 .../OneStepProofEntry.sol                          | 485 +++++++++--
 .../{.flat@21235631 => .flat}/OneStepProver0.sol   | 765 +++++++++++++-----
 .../OneStepProverHostIo.sol                        | 892 +++++++++++++++++----
 .../OneStepProverMath.sol                          |  65 +-
 .../OneStepProverMemory.sol                        | 315 ++++++--
 .../RollupProxy/RollupAdminLogic.1.sol             | 370 ++++++---
 .../RollupProxy/RollupUserLogic.2.sol              | 415 ++++++----
 8 files changed, 2766 insertions(+), 945 deletions(-)
```

Generated with discovered.json: 0xea39f03c2a2b14f40d83705240bef1054c6ff480

# Diff at Thu, 21 Nov 2024 10:53:29 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@de1745323b367dd0fbb18ad6c862147dd90e90b0 block: 21041831
- current block number: 21235631

## Description

ArbOS v20 upgrade (to known contracts). Move to discoverydriven data.

## Watched changes

```diff
-   Status: DELETED
    contract OneStepProofEntry (0x09824fe72BFF474d16D9c2774432E381BBD60662)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMemory (0x4811500e0d376Fa8d2EA3CCb7c61E0afB4F5A7f1)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "ArbOS v11.1 wasmModuleRoot"
+        "ArbOS v20 wasmModuleRoot"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0x68e4fe5023f792d4ef584796c84d710303a5e12ea02d6e37e2b5e9c4332507c4"
+        "0x8b104a2e80ac6165dc58b9048de12f301d70b02a0ab51396c22b4b4b802a16a4"
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x7e1cd1e10119e118ffaa576ddbe1c0f9810a0859a4bf2f65a4ff596c0ed4183d"
+        "0x58a6261c83c2766f749641902ad6fdb695ea189d2747f073b57a8f35b9a547e5"
      values.$implementation:
-        "0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"
+        "0x38B79f7D08326833051AA4D0a119D8095247716f"
      values.$pastUpgrades.1:
+        ["2024-11-18T17:15:59.000Z","0xbc68abaef39524b8b9ee1cf1d43eee32963c1c9c3ebf91e38a9e40d9b1fadcb3",["0x38B79f7D08326833051AA4D0a119D8095247716f"]]
      values.$upgradeCount:
-        1
+        2
      values.osp:
-        "0x09824fe72BFF474d16D9c2774432E381BBD60662"
+        "0xcd6fda29E15919de86De6E94C348776d544cFa6E"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverMath (0x89AF7C4C2198c426cFe6E86de0680A0850503e06)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverHostIo (0x99a2A31300816C1FA3f40818AC9280fe7271F878)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProver0 (0xDf94F0474F205D086dbc2e66D69a856FCf520622)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x08792f333db7e8a060c38033f92e3fc10c30e2648c56fc49c7460ee1c94343a0"
+        "0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"
      values.$implementation:
-        "0x873484Ba63353C8b71210ce123B465512d408B27"
+        "0x5054375f50f36812d1C45E6091b167aaFC3cA5b6"
      values.$pastUpgrades.1:
+        ["2024-11-18T17:15:59.000Z","0xbc68abaef39524b8b9ee1cf1d43eee32963c1c9c3ebf91e38a9e40d9b1fadcb3",["0x5054375f50f36812d1C45E6091b167aaFC3cA5b6"]]
      values.$upgradeCount:
-        1
+        2
      values.batchPosterManager:
+        "0x0000000000000000000000000000000000000000"
      values.BROTLI_MESSAGE_HEADER_FLAG:
+        "0x00"
      values.DAS_MESSAGE_HEADER_FLAG:
+        "0x80"
      values.DATA_BLOB_HEADER_FLAG:
+        "0x50"
      values.isUsingFeeToken:
+        true
      values.reader4844:
+        "0x4Cc63d9A2aA0E0168F5EDfFA2D31d1F8cF0C270E"
      values.TREE_DAS_MESSAGE_HEADER_FLAG:
+        "0x08"
      values.ZERO_HEAVY_MESSAGE_HEADER_FLAG:
+        "0x20"
    }
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x05cd95968709034744797cC37a58FD43fabFff9F)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x34da361b71484F3F6B459531852ff4a60C36fE55)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x7B3cF41acea4230183e4e367c456d878467925Bf)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0xcd6fda29E15919de86De6E94C348776d544cFa6E)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xdFa7A279F4DF9dd16cA91094ac429eC5B12EDB94)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

## Source code changes

```diff
.../ChallengeManager/ChallengeManager.sol          |   6 +
 .../OneStepProverHostIo.sol                        | 107 +++-
 .../SequencerInbox/SequencerInbox.sol              | 662 ++++++++++++++++-----
 3 files changed, 611 insertions(+), 164 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041831 (main branch discovery), not current.

```diff
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) {
    +++ description: Manages strategies to be used with funds forwarded from the EdgelessDeposit contract.
      issuedPermissions.0.target:
-        "0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      issuedPermissions.0.via.0:
+        {"address":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281","delay":0}
      description:
+        "Manages strategies to be used with funds forwarded from the EdgelessDeposit contract."
    }
```

```diff
    contract EdgelessMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      name:
-        "ExecutorMultisig"
+        "EdgelessMultisig"
    }
```

```diff
    contract ERC20Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      name:
-        "Outbox"
+        "ERC20Outbox"
      displayName:
+        "Outbox"
    }
```

```diff
    contract L1OrbitERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      name:
-        "L1ERC20Gateway"
+        "L1OrbitERC20Gateway"
    }
```

```diff
    contract ERC20Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      name:
-        "Bridge"
+        "ERC20Bridge"
      displayName:
+        "Bridge"
    }
```

```diff
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf) {
    +++ description: Receives deposits and issues ewETH tokens. Funds are forwarded to the StakingManger contract.
      issuedPermissions.0.target:
-        "0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      issuedPermissions.0.via.0:
+        {"address":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281","delay":0}
      description:
+        "Receives deposits and issues ewETH tokens. Funds are forwarded to the StakingManger contract."
    }
```

```diff
    contract L1OrbitCustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      name:
-        "L1CustomGateway"
+        "L1OrbitCustomGateway"
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"},{"permission":"upgrade","target":"0x7E0bc314535f430122caFEF18eAbd508d62934bf"},{"permission":"upgrade","target":"0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"},{"permission":"upgrade","target":"0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"},{"permission":"upgrade","target":"0x7E0bc314535f430122caFEF18eAbd508d62934bf"},{"permission":"upgrade","target":"0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9"},{"permission":"upgrade","target":"0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"}]
    }
```

```diff
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) {
    +++ description: Deposits funds into the Renzo protocol.
      issuedPermissions.0.target:
-        "0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      issuedPermissions.0.via.0:
+        {"address":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281","delay":0}
      description:
+        "Deposits funds into the Renzo protocol."
    }
```

```diff
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) {
    +++ description: Deposits funds into the Lido protocol.
      issuedPermissions.0.target:
-        "0xa5f13fbc57f14Bf322C900Cae0F67b4819364281"
+        "0xcB58d1142e53e37aDE44E1F125248FbfAc99352A"
      issuedPermissions.0.via.0:
+        {"address":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281","delay":0}
      description:
+        "Deposits funds into the Lido protocol."
    }
```

```diff
    contract ERC20Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      name:
-        "Inbox"
+        "ERC20Inbox"
      displayName:
+        "Inbox"
    }
```

Generated with discovered.json: 0x788082b9f78a873b5c629c85fa5d048c9a48810a

# Diff at Fri, 15 Nov 2024 08:18:09 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a00c2a67d12a174a45864b549412045028598606 block: 21041831
- current block number: 21041831

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041831 (main branch discovery), not current.

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.3:
-        {"permission":"upgrade","target":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","delay":0}]}
      issuedPermissions.2.permission:
-        "propose"
+        "validate"
      issuedPermissions.1.permission:
-        "configure"
+        "upgrade"
      issuedPermissions.1.via.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.0.permission:
-        "challenge"
+        "configure"
      issuedPermissions.0.target:
-        "0x282e630b33B684DF61e3459316BAe4f27a28dE29"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.0:
+        {"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","delay":0,"description":"can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."}
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      template:
+        "orbitstack/ChallengeManager"
      description:
+        "Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor."
    }
```

```diff
    contract L1CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      template:
+        "orbitstack/CustomGateway"
      displayName:
+        "CustomGateway"
      description:
+        "Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability."
    }
```

```diff
    contract OneStepProverHostIo (0x99a2A31300816C1FA3f40818AC9280fe7271F878) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverHostIo"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract L1OrbitGatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      template:
+        "orbitstack/GatewayRouter"
      displayName:
+        "GatewayRouter"
      description:
+        "This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging."
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      description:
-        "Central contract defining the access control for upgrading the system contract implementations."
+        "Central contract defining the access control permissions for upgrading the system contract implementations."
    }
```

```diff
    contract ERC20RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      template:
+        "orbitstack/RollupEventInbox"
      displayName:
+        "RollupEventInbox"
      description:
+        "Helper contract sending configuration data over the bridge during the systems initialization."
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.maxTimeVariation.description:
-        "Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
+        "Settable by the Rollup Owner. Transactions can only be force-included after the `delayBlocks` window (Sequencer-only) has passed."
    }
```

Generated with discovered.json: 0xfb7c0c0c842e8491d98de0b7df403518b989c0d9

# Diff at Mon, 04 Nov 2024 07:55:36 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@950c85bf556f084c302d2b03100375cf3c7ed376 block: 21041831
- current block number: 21041831

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041831 (main branch discovery), not current.

```diff
    contract ExecutorMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","target":"0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"},{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]}
      receivedPermissions.10.target:
-        "0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"
+        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
      receivedPermissions.9.target:
-        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
+        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      receivedPermissions.8.target:
-        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.7.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
      receivedPermissions.6.target:
-        "0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
+        "0x99790790B030CF116efed1c7577e2262072EfCc9"
      receivedPermissions.5.target:
-        "0x99790790B030CF116efed1c7577e2262072EfCc9"
+        "0x893057442A952E3254CA53d007AD6BBB502f557e"
      receivedPermissions.4.target:
-        "0x893057442A952E3254CA53d007AD6BBB502f557e"
+        "0x890025891508a463A636f81D2f532a97210240de"
      receivedPermissions.4.via.1:
-        {"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}
      receivedPermissions.4.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.3.target:
-        "0x890025891508a463A636f81D2f532a97210240de"
+        "0x6B595398152999bBc759D5D8ed8169793F915488"
      receivedPermissions.3.via.1:
+        {"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}
      receivedPermissions.3.via.0.address:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
      receivedPermissions.2.target:
-        "0x6B595398152999bBc759D5D8ed8169793F915488"
+        "0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
      receivedPermissions.1.target:
-        "0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
+        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
      receivedPermissions.0.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.0.target:
-        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
+        "0x890025891508a463A636f81D2f532a97210240de"
      receivedPermissions.0.via.1:
-        {"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}
      receivedPermissions.0.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions.0.description:
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.3:
+        {"permission":"upgrade","target":"0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","delay":0}]}
      issuedPermissions.2.permission:
-        "upgrade"
+        "propose"
      issuedPermissions.2.target:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
+        "0x282e630b33B684DF61e3459316BAe4f27a28dE29"
      issuedPermissions.2.via.0:
-        {"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","delay":0}
      issuedPermissions.1.permission:
-        "propose"
+        "configure"
      issuedPermissions.1.target:
-        "0x282e630b33B684DF61e3459316BAe4f27a28dE29"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.1.via.0:
+        {"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","delay":0,"description":"can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."}
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","target":"0x890025891508a463A636f81D2f532a97210240de"}
      directlyReceivedPermissions.1.permission:
-        "upgrade"
+        "configure"
      directlyReceivedPermissions.1.description:
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.postsBlobs:
+        false
      fieldMeta.maxTimeVariation.description:
-        "Struct: delayBlocks, futureBlocks, delaySeconds, futureSeconds. onlyRollupOwner settable. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
+        "Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
    }
```

Generated with discovered.json: 0x52322974cc65cb3e6bce18e4e3252b77f5ee2096

# Diff at Tue, 29 Oct 2024 13:07:07 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 21041831
- current block number: 21041831

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041831 (main branch discovery), not current.

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      description:
-        "Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) which eventually resolve in execution on L1."
+        "Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1."
    }
```

```diff
    contract L1ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      template:
+        "orbitstack/ERC20Gateway"
      displayName:
+        "ERC20Gateway"
      description:
+        "Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract."
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      description:
-        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for bridge messaging."
+        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      fieldMeta.confirmPeriodBlocks.description:
-        "Challenge period. (Number of blocks until a node is confirmed)."
+        "Challenge period. (Number of ETHEREUM blocks until a node is confirmed, even for L3s)."
    }
```

Generated with discovered.json: 0x553752024f513385c86520421e0be7d2aff727a2

# Diff at Tue, 29 Oct 2024 08:01:05 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@dd2750779d294ea31d352eac7a7f2e0e655f6440 block: 21041831
- current block number: 21041831

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041831 (main branch discovery), not current.

```diff
    contract ExecutorMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x5e8749760c5051fF80b73319cCf4d05ef9959563","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"},{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"upgrade","target":"0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"},{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"upgrade","target":"0x6B595398152999bBc759D5D8ed8169793F915488","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"},{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"upgrade","target":"0x890025891508a463A636f81D2f532a97210240de","via":[{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"upgrade","target":"0x893057442A952E3254CA53d007AD6BBB502f557e","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"},{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"upgrade","target":"0x99790790B030CF116efed1c7577e2262072EfCc9","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"},{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"upgrade","target":"0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"},{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"upgrade","target":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"},{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"upgrade","target":"0xf51551afD112a50Fc5EDa0454111078fE6E6096E","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"},{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"upgrade","target":"0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"},{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]},{"permission":"upgrade","target":"0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"},{"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"}]
    }
```

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) which eventually resolve in execution on L1.
      issuedPermissions.0.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
    }
```

```diff
    contract L1ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for bridge messaging.
      issuedPermissions.0.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.2.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.2.via.0:
+        {"address":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","delay":0}
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
    }
```

```diff
    contract L1CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
    }
```

```diff
    contract L1OrbitGatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x5e8749760c5051fF80b73319cCf4d05ef9959563","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]},{"permission":"upgrade","target":"0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]},{"permission":"upgrade","target":"0x6B595398152999bBc759D5D8ed8169793F915488","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]},{"permission":"upgrade","target":"0x890025891508a463A636f81D2f532a97210240de"},{"permission":"upgrade","target":"0x893057442A952E3254CA53d007AD6BBB502f557e","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]},{"permission":"upgrade","target":"0x99790790B030CF116efed1c7577e2262072EfCc9","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]},{"permission":"upgrade","target":"0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]},{"permission":"upgrade","target":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]},{"permission":"upgrade","target":"0xf51551afD112a50Fc5EDa0454111078fE6E6096E","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]},{"permission":"upgrade","target":"0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]},{"permission":"upgrade","target":"0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}]
      directlyReceivedPermissions.1:
+        {"permission":"upgrade","target":"0x890025891508a463A636f81D2f532a97210240de"}
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions.0.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
    }
```

```diff
    contract ERC20RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.0.via.1:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      issuedPermissions.1.via.1:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
      issuedPermissions.1.via.0.address:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
    }
```

Generated with discovered.json: 0x9202cab45d1db696cf5deff8819a4c8e97058731

# Diff at Mon, 28 Oct 2024 14:03:27 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@846d03afee15838cf7b18315c02ebdb6a2071f6c block: 21041831
- current block number: 21041831

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041831 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      values.executors:
+        ["0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"]
    }
```

Generated with discovered.json: 0xb8eedb84907ab36866b6a3ecdbb1ecc19f9be4b8

# Diff at Fri, 25 Oct 2024 09:48:26 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e7501f424c0cea9b5438386ee76e509448999836 block: 20842587
- current block number: 21041831

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20842587 (main branch discovery), not current.

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x5e8749760c5051fF80b73319cCf4d05ef9959563"},{"permission":"upgrade","target":"0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"},{"permission":"upgrade","target":"0x6B595398152999bBc759D5D8ed8169793F915488"},{"permission":"upgrade","target":"0x893057442A952E3254CA53d007AD6BBB502f557e"},{"permission":"upgrade","target":"0x99790790B030CF116efed1c7577e2262072EfCc9"},{"permission":"upgrade","target":"0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"},{"permission":"upgrade","target":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"permission":"upgrade","target":"0xf51551afD112a50Fc5EDa0454111078fE6E6096E"},{"permission":"upgrade","target":"0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"},{"permission":"upgrade","target":"0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x5e8749760c5051fF80b73319cCf4d05ef9959563"},{"permission":"upgrade","target":"0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"},{"permission":"upgrade","target":"0x6B595398152999bBc759D5D8ed8169793F915488"},{"permission":"upgrade","target":"0x893057442A952E3254CA53d007AD6BBB502f557e"},{"permission":"upgrade","target":"0x99790790B030CF116efed1c7577e2262072EfCc9"},{"permission":"upgrade","target":"0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"},{"permission":"upgrade","target":"0xc213d433802ea473e23623476b26FB12e9B4eFe6"},{"permission":"upgrade","target":"0xf51551afD112a50Fc5EDa0454111078fE6E6096E"},{"permission":"upgrade","target":"0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"},{"permission":"upgrade","target":"0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086"}]
    }
```

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) which eventually resolve in execution on L1.
      issuedPermissions.0.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      issuedPermissions.0.via.0:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
    }
```

```diff
    contract L1ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      issuedPermissions.0.via.0:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for bridge messaging.
      issuedPermissions.0.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      issuedPermissions.0.via.0:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      issuedPermissions.0.via.0:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
    }
```

```diff
    contract L1CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      issuedPermissions.0.via.0:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
    }
```

```diff
    contract L1OrbitGatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      issuedPermissions.0.via.0:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      issuedPermissions.0.via.0:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
      receivedPermissions.10:
+        {"permission":"upgrade","target":"0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}
      receivedPermissions.9:
+        {"permission":"upgrade","target":"0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","target":"0xf51551afD112a50Fc5EDa0454111078fE6E6096E","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0x99790790B030CF116efed1c7577e2262072EfCc9","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0x893057442A952E3254CA53d007AD6BBB502f557e","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","target":"0x890025891508a463A636f81D2f532a97210240de"}
      receivedPermissions.2:
+        {"permission":"upgrade","target":"0x6B595398152999bBc759D5D8ed8169793F915488","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78","via":[{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]}
      receivedPermissions.0.target:
-        "0x890025891508a463A636f81D2f532a97210240de"
+        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
      receivedPermissions.0.via:
+        [{"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"}]
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions.0.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      issuedPermissions.0.via.0:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
    }
```

```diff
    contract ERC20RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      issuedPermissions.0.via.0:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      issuedPermissions.1.via.0:
+        {"address":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","delay":0}
    }
```

Generated with discovered.json: 0xf20b6572d94c3b589bbda9d264f5f123d8fc4f71

# Diff at Wed, 23 Oct 2024 14:35:49 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9cc37d16a5f0b172bb41f98d8a970963e5ca4afb block: 20842587
- current block number: 20842587

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20842587 (main branch discovery), not current.

```diff
    contract OneStepProofEntry (0x09824fe72BFF474d16D9c2774432E381BBD60662) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProofEntry"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
-   Status: DELETED
    contract  (0x27C7Bfd2cC11429e9b80c443b42FDBe4754F6c91)
    +++ description: None
```

```diff
    contract OneStepProverMemory (0x4811500e0d376Fa8d2EA3CCb7c61E0afB4F5A7f1) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverMemory"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) which eventually resolve in execution on L1.
      template:
+        "orbitstack/Outbox"
      description:
+        "Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) which eventually resolve in execution on L1."
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for bridge messaging.
      template:
+        "orbitstack/Bridge"
      description:
+        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for bridge messaging."
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      description:
-        "Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."
+        "Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators)."
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","via":[]}
      issuedPermissions.1.permission:
-        "validate"
+        "propose"
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x282e630b33B684DF61e3459316BAe4f27a28dE29"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "ArbOS v11.1 wasmModuleRoot"
+        "0x68e4fe5023f792d4ef584796c84d710303a5e12ea02d6e37e2b5e9c4332507c4"
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
+        "ArbOS v11.1 wasmModuleRoot"
      fieldMeta.arbOsFromWmRoot:
+        {"description":"ArbOS version derived from known wasmModuleRoots."}
      fieldMeta.setValidatorCount:
+        {"description":"Increments on each Validator change."}
      fieldMeta.challenges:
+        {"description":"Emitted on createChallenge() in RollupUserLogic."}
    }
```

```diff
    contract OneStepProverMath (0x89AF7C4C2198c426cFe6E86de0680A0850503e06) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverMath"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
-   Status: DELETED
    contract ValidatorWalletCreator (0x9CAd81628aB7D8e239F1A5B497313341578c5F71)
    +++ description: None
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      template:
+        "orbitstack/UpgradeExecutor"
      description:
+        "Central contract defining the access control for upgrading the system contract implementations."
    }
```

```diff
    contract OneStepProver0 (0xDf94F0474F205D086dbc2e66D69a856FCf520622) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProver0"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      template:
+        "orbitstack/Inbox"
      description:
+        "Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds."
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      description:
-        "State batches / commitments get posted here."
+        "A sequencer (registered in this contract) can submit transaction batches or commitments here."
    }
```

Generated with discovered.json: 0x59b84dea1c4a0da724798a4ac7c16ce0cb52b544

# Diff at Mon, 21 Oct 2024 12:44:09 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20842587
- current block number: 20842587

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20842587 (main branch discovery), not current.

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      descriptions:
-        ["Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."]
      description:
+        "Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: State batches / commitments get posted here.
      descriptions:
-        ["State batches / commitments get posted here."]
      description:
+        "State batches / commitments get posted here."
    }
```

Generated with discovered.json: 0x9fc611d94abea92fe942d6d25ff9a47aa50d8ce8

# Diff at Mon, 21 Oct 2024 11:05:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20842587
- current block number: 20842587

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20842587 (main branch discovery), not current.

```diff
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x121892C0620E349723dfd3E1535cD668CD414dfD"]
      values.$pastUpgrades.0.1:
-        ["0x121892C0620E349723dfd3E1535cD668CD414dfD"]
+        "0x7248e4a0fa1c9b5d591d69a0b712108b069eaf7d005be389eed187f77635aff8"
    }
```

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x19431dc37098877486532250FB3158140717C00C"]
      values.$pastUpgrades.0.1:
-        ["0x19431dc37098877486532250FB3158140717C00C"]
+        "0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810"
    }
```

```diff
    contract L1ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848"]
      values.$pastUpgrades.0.1:
-        ["0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848"]
+        "0xab9a182d783bfb5c66ed9aa081fa601c6c508c66985433e473587fec72792ccb"
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"]
      values.$pastUpgrades.0.1:
-        ["0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"]
+        "0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810"
    }
```

```diff
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xE4E2BBaCAb9bE9258D7cf3eF9D993cfA81a55356"]
      values.$pastUpgrades.0.1:
-        ["0xE4E2BBaCAb9bE9258D7cf3eF9D993cfA81a55356"]
+        "0xfbea2e40af670e98d892dbcfde2f2a51c4bcf3c70d31f62bd773faf954041e27"
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      values.$pastUpgrades.0.2:
+        ["0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A","0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"]
      values.$pastUpgrades.0.1:
-        ["0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A","0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"]
+        "0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810"
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"]
      values.$pastUpgrades.0.1:
-        ["0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"]
+        "0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810"
    }
```

```diff
    contract L1CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x688c7b64776421668a91Ed4D23554d78626c8E69"]
      values.$pastUpgrades.0.1:
-        ["0x688c7b64776421668a91Ed4D23554d78626c8E69"]
+        "0xab9a182d783bfb5c66ed9aa081fa601c6c508c66985433e473587fec72792ccb"
    }
```

```diff
    contract L1OrbitGatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0"]
      values.$pastUpgrades.0.1:
-        ["0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0"]
+        "0xab9a182d783bfb5c66ed9aa081fa601c6c508c66985433e473587fec72792ccb"
    }
```

```diff
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xfF03657dCe3c3EAE996Bf82fD41572D47D049747"]
      values.$pastUpgrades.0.1:
-        ["0xfF03657dCe3c3EAE996Bf82fD41572D47D049747"]
+        "0x54b39e358fb6d7bd09c4b715a036f9db0a581dad7a302cfc074b81696f41b4af"
    }
```

```diff
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xaD69577988FD1fF2F265C0B46E45fbC722F4Cf4c"]
      values.$pastUpgrades.0.1:
-        ["0xaD69577988FD1fF2F265C0B46E45fbC722F4Cf4c"]
+        "0x9ca85ff7f69422a81a189a421f97be95b14ffc3e369c4090621bee0fa86f06b3"
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x6c21303F5986180B1394d2C89f3e883890E2867b"]
      values.$pastUpgrades.0.1:
-        ["0x6c21303F5986180B1394d2C89f3e883890E2867b"]
+        "0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810"
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x31fAAAB44e74eB408d1FC69A14806B4b9cA09da2"]
      values.$pastUpgrades.0.1:
-        ["0x31fAAAB44e74eB408d1FC69A14806B4b9cA09da2"]
+        "0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810"
    }
```

```diff
    contract ERC20RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"]
      values.$pastUpgrades.0.1:
-        ["0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"]
+        "0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810"
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: State batches / commitments get posted here.
      values.$pastUpgrades.0.2:
+        ["0x873484Ba63353C8b71210ce123B465512d408B27"]
      values.$pastUpgrades.0.1:
-        ["0x873484Ba63353C8b71210ce123B465512d408B27"]
+        "0x9a69d7f74c80826a8d5c84398da524ff12f3bef236ff9115094e086382a33810"
    }
```

Generated with discovered.json: 0x879aeacb373db85f5c88bc6ea06fcaaa26a54da7

# Diff at Wed, 16 Oct 2024 11:36:06 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 20842587
- current block number: 20842587

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20842587 (main branch discovery), not current.

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      issuedPermissions.1:
+        {"permission":"validate","target":"0x282e630b33B684DF61e3459316BAe4f27a28dE29","via":[]}
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: State batches / commitments get posted here.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.0.target:
-        "0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006"
+        "0x4e4aC6F04106964b5B69FDA5EcC207295bCae81f"
    }
```

Generated with discovered.json: 0x02911dabd2fe2ca5e604eed273f89a9cc439904f

# Diff at Mon, 14 Oct 2024 10:50:46 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20842587
- current block number: 20842587

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20842587 (main branch discovery), not current.

```diff
    contract OneStepProofEntry (0x09824fe72BFF474d16D9c2774432E381BBD60662) {
    +++ description: None
      sourceHashes:
+        ["0xf3479c667d20b1c17ea2573dc7fe09e4315a3e20bc09d31bc92603520cc962cc"]
    }
```

```diff
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) {
    +++ description: None
      sourceHashes:
+        ["0xccb5b222f823953e2082d6174b99d09cb9046c862bb91c6fe6cb57e5289a9738","0xae4f01314954d6bf92eaca0c3e5c760f63db6376d826d9cb3d41136003123856"]
    }
```

```diff
    contract ValidatorUtils (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) {
    +++ description: None
      sourceHashes:
+        ["0xd9b36ec321be937cc727b5bdb0afa0e1a0a28448ef1a202d4f181a01ce57bdc8"]
    }
```

```diff
    contract OneStepProverMemory (0x4811500e0d376Fa8d2EA3CCb7c61E0afB4F5A7f1) {
    +++ description: None
      sourceHashes:
+        ["0x731b4466319a83c95ce227d1a6c85aa03864f5d2bed03bda186843033a8b8d61"]
    }
```

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      sourceHashes:
+        ["0xf944f88083f41ff959fefbdcd6fc3ae633692b072b8497fb14cbdd843eded490"]
    }
```

```diff
    contract ExecutorMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x3073f29910dee50069a001fb20e58cca3dcc1b3c8da4b91809af2dd356ef0c8c"]
    }
```

```diff
    contract L1ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: None
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0x17c9d8bf5017982cb88ab1d4f22a085c097ab9c7a910fa109fe9e7204840bef8"]
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x057de68a7007d55f4394ba6eafb2c802efcaf13583ff9342ea4d0ee3924d9be1"]
    }
```

```diff
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf) {
    +++ description: None
      sourceHashes:
+        ["0xccb5b222f823953e2082d6174b99d09cb9046c862bb91c6fe6cb57e5289a9738","0xc29a00d40454333c33bef95b7bf7c77adf0ed23d17de616fa962e665b386ca2e"]
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      sourceHashes:
+        ["0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca","0x8b48118fe606012c0dcac2ccc1821785935aec89fab8f219f47b32c482b0017e","0xef94a66bd5339efd18fb9ca1f8031482e7ef7bbe6c5a0a10fae254ab83712406"]
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x7e1cd1e10119e118ffaa576ddbe1c0f9810a0859a4bf2f65a4ff596c0ed4183d"]
    }
```

```diff
    contract OneStepProverMath (0x89AF7C4C2198c426cFe6E86de0680A0850503e06) {
    +++ description: None
      sourceHashes:
+        ["0xb2555ede3dfe7d6df28bd96d12a0113b658c213c7ce4e34fa539df7497bc51a1"]
    }
```

```diff
    contract L1CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: None
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0xee0b7e8945470e5da2cfe232d3703b0ec005472afd2eb66e4b2534c19f0100d0"]
    }
```

```diff
    contract OneStepProverHostIo (0x99a2A31300816C1FA3f40818AC9280fe7271F878) {
    +++ description: None
      sourceHashes:
+        ["0x0a8f8db8198082757cc8145891c633c20ed4313dab05beab40618258e534a1e8"]
    }
```

```diff
    contract ValidatorWalletCreator (0x9CAd81628aB7D8e239F1A5B497313341578c5F71) {
    +++ description: None
      sourceHashes:
+        ["0x4ef3473c840bed3b4c6258271a494794c1545f0d0f13c6a386d1e39e6180d67c"]
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
      sourceHashes:
+        ["0x1c9416031605fbda74b5da95a290e00995eaed2f6f6ba85ff2681131efe940a0"]
    }
```

```diff
    contract L1OrbitGatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: None
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0x33422e0ac90902db5dad442b006c9df60e262556d8ad286808d133b5429a3eb0"]
    }
```

```diff
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) {
    +++ description: None
      sourceHashes:
+        ["0xccb5b222f823953e2082d6174b99d09cb9046c862bb91c6fe6cb57e5289a9738","0xad43639684e818ceea7a4da925f6ac94c1005d69a423f65afcc40461fa2f16d2"]
    }
```

```diff
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) {
    +++ description: None
      sourceHashes:
+        ["0xccb5b222f823953e2082d6174b99d09cb9046c862bb91c6fe6cb57e5289a9738","0xe44c1094ba5445d7a4760ceeae485cef71bc9c9b38a30d781d128eb8ac93caf7"]
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"]
    }
```

```diff
    contract WrappedToken (0xcD0aa40948c662dEDd9F157085fd6369A255F2f7) {
    +++ description: None
      sourceHashes:
+        ["0x153b6efe4e6ab2b68b61be626944cbd2bd163bbe29c7d290c19e47b32831a4a0"]
    }
```

```diff
    contract OneStepProver0 (0xDf94F0474F205D086dbc2e66D69a856FCf520622) {
    +++ description: None
      sourceHashes:
+        ["0x20330713abbbcf0219ef7d1c0aa3a6ede1b421f14c9d21b25c973e54fb75f5df"]
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0xcb390b491549387c8fcc09fb22fbea7adf54cc74b7247a0c738369ddd7049b92"]
    }
```

```diff
    contract ERC20RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x88c3a2fa81cad2f98a156402c78de0fc804b2a1866ea4f449aa90ae92ceabc6c"]
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: State batches / commitments get posted here.
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x08792f333db7e8a060c38033f92e3fc10c30e2648c56fc49c7460ee1c94343a0"]
    }
```

Generated with discovered.json: 0xc2eb7df0a765c1ec3b8de040873a199be1653765

# Diff at Tue, 01 Oct 2024 10:51:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20842587
- current block number: 20842587

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20842587 (main branch discovery), not current.

```diff
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-21T22:38:59.000Z",["0x121892C0620E349723dfd3E1535cD668CD414dfD"]]]
    }
```

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T01:00:23.000Z",["0x19431dc37098877486532250FB3158140717C00C"]]]
    }
```

```diff
    contract L1ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T01:00:59.000Z",["0xe80b4E0ed5e92d865F4708eeE0E1564287a7D848"]]]
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T01:00:23.000Z",["0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"]]]
    }
```

```diff
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-21T22:39:23.000Z",["0xE4E2BBaCAb9bE9258D7cf3eF9D993cfA81a55356"]]]
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      values.$pastUpgrades:
+        [["2024-03-22T01:00:23.000Z",["0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A","0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"]]]
      values.$upgradeCount:
+        1
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T01:00:23.000Z",["0xEe9E5546A11Cb5b4A86e92DA05f2ef75C26E4754"]]]
    }
```

```diff
    contract L1CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T01:00:59.000Z",["0x688c7b64776421668a91Ed4D23554d78626c8E69"]]]
    }
```

```diff
    contract L1OrbitGatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T01:00:59.000Z",["0x5Ff3feD7aad041ACe66E4ecDd7AfbCC43b6446b0"]]]
    }
```

```diff
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-04-24T07:16:11.000Z",["0xfF03657dCe3c3EAE996Bf82fD41572D47D049747"]]]
    }
```

```diff
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-21T22:39:59.000Z",["0xaD69577988FD1fF2F265C0B46E45fbC722F4Cf4c"]]]
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T01:00:23.000Z",["0x6c21303F5986180B1394d2C89f3e883890E2867b"]]]
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T01:00:23.000Z",["0x31fAAAB44e74eB408d1FC69A14806B4b9cA09da2"]]]
    }
```

```diff
    contract ERC20RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T01:00:23.000Z",["0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"]]]
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: State batches / commitments get posted here.
      values.$pastUpgrades:
+        [["2024-03-22T01:00:23.000Z",["0x873484Ba63353C8b71210ce123B465512d408B27"]]]
    }
```

Generated with discovered.json: 0xe1624081c5527701dc14035960585b6ecb14985f

# Diff at Fri, 27 Sep 2024 14:36:38 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@4cb14cc1bdc343d171a7988f9f91f11edbf568a8 block: 20583954
- current block number: 20842587

## Description

Config.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20583954 (main branch discovery), not current.

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      usedTypes.0.arg.0x184884e1eb9fefdc158f6c8ac912bb183bf3cf83f0090317e0bc4ac5860baa39:
+        "ArbOS v32 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x442c8408e7f3d863f8dd0e28bf4a02a1fb0471e1

# Diff at Sun, 01 Sep 2024 08:44:46 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@bee35b6cff7c52634ae8667cbb331e18ad4ec17a block: 20583954
- current block number: 20583954

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20583954 (main branch discovery), not current.

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0x68e4fe5023f792d4ef584796c84d710303a5e12ea02d6e37e2b5e9c4332507c4"
+        "ArbOS v11.1 wasmModuleRoot"
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"0xbb9d58e9527566138b682f3a207c0976d5359837f6e330f4017434cca983ff41":"ArbOS v1-rc1 wasmModuleRoot","0x9d68e40c47e3b87a8a7e6368cc52915720a6484bb2f47ceabad7e573e3a11232":"ArbOS v2.1 wasmModuleRoot","0x53c288a0ca7100c0f2db8ab19508763a51c7fd1be125d376d940a65378acaee7":"ArbOS v3 wasmModuleRoot","0x588762be2f364be15d323df2aa60ffff60f2b14103b34823b6f7319acd1ae7a3":"ArbOS v3.1 wasmModuleRoot","0xcfba6a883c50a1b4475ab909600fa88fc9cceed9e3ff6f43dccd2d27f6bd57cf":"ArbOS v3.2 wasmModuleRoot","0xa24ccdb052d92c5847e8ea3ce722442358db4b00985a9ee737c4e601b6ed9876":"ArbOS v4 wasmModuleRoot","0x1e09e6d9e35b93f33ed22b2bc8dc10bbcf63fdde5e8a1fb8cc1bcd1a52f14bd0":"ArbOS v5 wasmModuleRoot","0x3848eff5e0356faf1fc9cafecb789584c5e7f4f8f817694d842ada96613d8bab":"ArbOS v6 wasmModuleRoot","0x53dd4b9a3d807a8cbb4d58fbfc6a0857c3846d46956848cae0a1cc7eca2bb5a8":"ArbOS v7 wasmModuleRoot","0x2b20e1490d1b06299b222f3239b0ae07e750d8f3b4dedd19f500a815c1548bbc":"ArbOS v7.1 wasmModuleRoot","0xd1842bfbe047322b3f3b3635b5fe62eb611557784d17ac1d2b1ce9c170af6544":"ArbOS v9 wasmModuleRoot","0x6b94a7fc388fd8ef3def759297828dc311761e88d8179c7ee8d3887dc554f3c3":"ArbOS v10 wasmModuleRoot","0xda4e3ad5e7feacb817c21c8d0220da7650fe9051ece68a3f0b1c5d38bbb27b21":"ArbOS v10.1 wasmModuleRoot","0x0754e09320c381566cc0449904c377a52bd34a6b9404432e80afd573b67f7b17":"ArbOS v10.2 wasmModuleRoot","0xf559b6d4fa869472dabce70fe1c15221bdda837533dfd891916836975b434dec":"ArbOS v10.3 wasmModuleRoot","0xf4389b835497a910d7ba3ebfb77aa93da985634f3c052de1290360635be40c4a":"ArbOS v11 wasmModuleRoot","0x68e4fe5023f792d4ef584796c84d710303a5e12ea02d6e37e2b5e9c4332507c4":"ArbOS v11.1 wasmModuleRoot","0x8b104a2e80ac6165dc58b9048de12f301d70b02a0ab51396c22b4b4b802a16a4":"ArbOS v20 wasmModuleRoot","0xb0de9cb89e4d944ae6023a3b62276e54804c242fd8c4c2d8e6cc4450f5fa8b1b":"ArbOS v30 wasmModuleRoot","0x260f5fa5c3176a856893642e149cf128b5a8de9f828afec8d11184415dd8dc69":"ArbOS v31 wasmModuleRoot"}}]
    }
```

Generated with discovered.json: 0xc3a6477e24d09efc9815b42caa67a39295b9b063

# Diff at Fri, 30 Aug 2024 07:52:10 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20583954
- current block number: 20583954

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20583954 (main branch discovery), not current.

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      receivedPermissions.9.via:
-        []
      receivedPermissions.8.via:
-        []
      receivedPermissions.7.via:
-        []
      receivedPermissions.6.via:
-        []
      receivedPermissions.5.via:
-        []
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
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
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

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0xe4f0454b71485d75b4e952e6d2d3bceb4b4c91af

# Diff at Fri, 23 Aug 2024 09:52:10 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20583954
- current block number: 20583954

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20583954 (main branch discovery), not current.

```diff
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1OrbitGatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract ERC20RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: State batches / commitments get posted here.
      values.$upgradeCount:
+        1
    }
```

Generated with discovered.json: 0x7c6e21bcaa06a1abcbe3ba796420b651e7919971

# Diff at Thu, 22 Aug 2024 11:51:34 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@bf2d0ebf21a279d76dfafc24de12b751244afaf6 block: 20525344
- current block number: 20583954

## Description

New handler now fetching BLS signature keys of DAC members.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20525344 (main branch discovery), not current.

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: State batches / commitments get posted here.
      values.dacKeyset.blsSignatures:
+        ["YBL4joOU9aS9yzzZL/uE5mvNkreZ1bz331f4bv8mEqfsvCxuG47A9V5948qg/7skexRhdRYgoiIqMyuiIl0LeFyeUCmcD9BXhi7lco4q5PzJHaHHHxnJofKncKT5wMziqBkzFLoIWLXhoE6j8BOUfOX7EQqnOCSJjqq7hnj7o307gKWrNw63l9XD4Aulzw+MoxTzxDEL8CLA71jp+2d6r6lesVtk4+IAd4CLOgysC0hJhSyRajOlq/r0LKtgFs7NNwMuFf8pzp6DHy7QirCbP1KOtDE813xW3lt2tEL0tb3kWbQUasHSPdsPYFS8v21RXg7Htow2LF7asLJtYnKmzGEN2D4pJq5+hJbJxATrO7aq3XrctjBLSWhrtIwjIVcNwg=="]
    }
```

Generated with discovered.json: 0x66d33384f719296a382ae511ccfc3184ec4fe4ec

# Diff at Wed, 21 Aug 2024 10:02:57 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20525344
- current block number: 20525344

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20525344 (main branch discovery), not current.

```diff
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281","via":[]}]
    }
```

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x5e8749760c5051fF80b73319cCf4d05ef9959563","0x6B595398152999bBc759D5D8ed8169793F915488","0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78","0x893057442A952E3254CA53d007AD6BBB502f557e","0x99790790B030CF116efed1c7577e2262072EfCc9","0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1","0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086","0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC","0xc213d433802ea473e23623476b26FB12e9B4eFe6","0xf51551afD112a50Fc5EDa0454111078fE6E6096E"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x5e8749760c5051fF80b73319cCf4d05ef9959563","via":[]},{"permission":"upgrade","target":"0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78","via":[]},{"permission":"upgrade","target":"0x6B595398152999bBc759D5D8ed8169793F915488","via":[]},{"permission":"upgrade","target":"0x893057442A952E3254CA53d007AD6BBB502f557e","via":[]},{"permission":"upgrade","target":"0x99790790B030CF116efed1c7577e2262072EfCc9","via":[]},{"permission":"upgrade","target":"0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC","via":[]},{"permission":"upgrade","target":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","via":[]},{"permission":"upgrade","target":"0xf51551afD112a50Fc5EDa0454111078fE6E6096E","via":[]},{"permission":"upgrade","target":"0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1","via":[]},{"permission":"upgrade","target":"0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086","via":[]}]
    }
```

```diff
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","via":[]}]
    }
```

```diff
    contract L1ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","via":[]}]
    }
```

```diff
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","via":[]}]
    }
```

```diff
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281","via":[]}]
    }
```

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xc213d433802ea473e23623476b26FB12e9B4eFe6","via":[]}]
    }
```

```diff
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","via":[]}]
    }
```

```diff
    contract L1CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","via":[]}]
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227","0x7E0bc314535f430122caFEF18eAbd508d62934bf","0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9","0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227","via":[]},{"permission":"upgrade","target":"0x7E0bc314535f430122caFEF18eAbd508d62934bf","via":[]},{"permission":"upgrade","target":"0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9","via":[]},{"permission":"upgrade","target":"0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b","via":[]}]
    }
```

```diff
    contract L1OrbitGatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","via":[]}]
    }
```

```diff
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281","via":[]}]
    }
```

```diff
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xa5f13fbc57f14Bf322C900Cae0F67b4819364281","via":[]}]
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x890025891508a463A636f81D2f532a97210240de"]}
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","via":[]}]
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x890025891508a463A636f81D2f532a97210240de","via":[]}]
    }
```

```diff
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","via":[]}]
    }
```

```diff
    contract ERC20RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","via":[]}]
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: State batches / commitments get posted here.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006","via":[]}]
    }
```

Generated with discovered.json: 0xf68de6fda4db9aeaadbbad8a5d10b29255daddd8

# Diff at Wed, 14 Aug 2024 07:23:14 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@e32dcc268a9af9f45ad205490c9d650c487e04f1 block: 20318530
- current block number: 20525344

## Description

The EOA that was able to execute upgrades was removed. Now there's only the 3/4 multisig left.

## Watched changes

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: None
      values.accessControl.EXECUTOR_ROLE.members.1:
-        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0xa43ce4721Ac0faB33E8636e0DDB55E76e3EFF461"
+        "0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4"
    }
```

Generated with discovered.json: 0x7458ebca3950e7d7a4d2441bdab89761c5e16de1

# Diff at Fri, 09 Aug 2024 11:59:22 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 20318530
- current block number: 20318530

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20318530 (main branch discovery), not current.

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      assignedPermissions.upgrade.9:
-        "0x893057442A952E3254CA53d007AD6BBB502f557e"
+        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
      assignedPermissions.upgrade.8:
-        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
+        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
      assignedPermissions.upgrade.7:
-        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
+        "0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
      assignedPermissions.upgrade.5:
-        "0x6B595398152999bBc759D5D8ed8169793F915488"
+        "0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1"
      assignedPermissions.upgrade.4:
-        "0xc213d433802ea473e23623476b26FB12e9B4eFe6"
+        "0x99790790B030CF116efed1c7577e2262072EfCc9"
      assignedPermissions.upgrade.3:
-        "0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC"
+        "0x893057442A952E3254CA53d007AD6BBB502f557e"
      assignedPermissions.upgrade.2:
-        "0xf51551afD112a50Fc5EDa0454111078fE6E6096E"
+        "0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
      assignedPermissions.upgrade.1:
-        "0x99790790B030CF116efed1c7577e2262072EfCc9"
+        "0x6B595398152999bBc759D5D8ed8169793F915488"
      assignedPermissions.upgrade.0:
-        "0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78"
+        "0x5e8749760c5051fF80b73319cCf4d05ef9959563"
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
      assignedPermissions.upgrade.1:
-        "0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
+        "0x7E0bc314535f430122caFEF18eAbd508d62934bf"
      assignedPermissions.upgrade.0:
-        "0x7E0bc314535f430122caFEF18eAbd508d62934bf"
+        "0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227"
    }
```

Generated with discovered.json: 0x6904195e587c378f852b66fd64ec149869508185

# Diff at Fri, 09 Aug 2024 10:09:29 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20318530
- current block number: 20318530

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20318530 (main branch discovery), not current.

```diff
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x5e8749760c5051fF80b73319cCf4d05ef9959563","0x6B595398152999bBc759D5D8ed8169793F915488","0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78","0x893057442A952E3254CA53d007AD6BBB502f557e","0x99790790B030CF116efed1c7577e2262072EfCc9","0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1","0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086","0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC","0xc213d433802ea473e23623476b26FB12e9B4eFe6","0xf51551afD112a50Fc5EDa0454111078fE6E6096E"]
      assignedPermissions.upgrade:
+        ["0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78","0x99790790B030CF116efed1c7577e2262072EfCc9","0xf51551afD112a50Fc5EDa0454111078fE6E6096E","0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC","0xc213d433802ea473e23623476b26FB12e9B4eFe6","0x6B595398152999bBc759D5D8ed8169793F915488","0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086","0x5e8749760c5051fF80b73319cCf4d05ef9959563","0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1","0x893057442A952E3254CA53d007AD6BBB502f557e"]
    }
```

```diff
    contract ExecutorMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4) {
    +++ description: None
      values.$multisigThreshold:
-        "3 of 4 (75%)"
      values.getOwners:
-        ["0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A","0x356000Cec4fC967f8FC372381D983426760A0391","0xA61A62352FAF6AD883A8D36975cf39cDEB477D25","0xC616EA9D34ec12D6879A9DE7910CA9Bf5f28C9E7"]
      values.getThreshold:
-        3
      values.$members:
+        ["0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A","0x356000Cec4fC967f8FC372381D983426760A0391","0xA61A62352FAF6AD883A8D36975cf39cDEB477D25","0xC616EA9D34ec12D6879A9DE7910CA9Bf5f28C9E7"]
      values.$threshold:
+        3
      values.multisigThreshold:
+        "3 of 4 (75%)"
    }
```

```diff
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227","0x7E0bc314535f430122caFEF18eAbd508d62934bf","0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9","0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"]
      assignedPermissions.upgrade:
+        ["0x7E0bc314535f430122caFEF18eAbd508d62934bf","0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227","0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9","0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b"]
    }
```

```diff
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x890025891508a463A636f81D2f532a97210240de"]
      assignedPermissions.upgrade:
+        ["0x890025891508a463A636f81D2f532a97210240de"]
    }
```

Generated with discovered.json: 0x0c9702e1fa67068c11beb0c68343eb720b10fa4f

# Diff at Tue, 30 Jul 2024 11:11:43 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b2b6471ff62871f4956541f42ec025c356c08f7e block: 20318530
- current block number: 20318530

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20318530 (main branch discovery), not current.

```diff
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      fieldMeta:
+        {"confirmPeriodBlocks":{"description":"Challenge period. (Number of blocks until a node is confirmed)."},"wasmModuleRoot":{"description":"Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions."}}
    }
```

```diff
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086) {
    +++ description: State batches / commitments get posted here.
      fieldMeta:
+        {"maxTimeVariation":{"description":"Struct: delayBlocks, futureBlocks, delaySeconds, futureSeconds. onlyRollupOwner settable. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."}}
    }
```

Generated with discovered.json: 0x851dddada727016068d89b57be2a2b27fd730c3c

# Diff at Tue, 16 Jul 2024 10:40:08 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 20318530

## Description

Orbit chain with investment strategies baked in the deposit contract.

## Initial discovery

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x09824fe72BFF474d16D9c2774432E381BBD60662)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakingManager (0x1e6d08769be5Dc83d38C64C5776305Ad6F01c227)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (0x27C7Bfd2cC11429e9b80c443b42FDBe4754F6c91)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x4811500e0d376Fa8d2EA3CCb7c61E0afB4F5A7f1)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OrbitProxyAdmin (0x48E84C45fE99859B1D72FA56Ce5D3c76FF2F7006)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ExecutorMultisig (0x4dE424B0BDe70504Ad7b3c644EaAd052F4D993b4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Outbox (0x5e8749760c5051fF80b73319cCf4d05ef9959563)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Gateway (0x6a1B2ea25c3099CAFcbd4E60a3Ae251E52B69e78)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Bridge (0x6B595398152999bBc759D5D8ed8169793F915488)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EdgelessDeposit (0x7E0bc314535f430122caFEF18eAbd508d62934bf)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RollupProxy (0x890025891508a463A636f81D2f532a97210240de)
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0x893057442A952E3254CA53d007AD6BBB502f557e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x89AF7C4C2198c426cFe6E86de0680A0850503e06)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CustomGateway (0x99790790B030CF116efed1c7577e2262072EfCc9)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x99a2A31300816C1FA3f40818AC9280fe7271F878)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorWalletCreator (0x9CAd81628aB7D8e239F1A5B497313341578c5F71)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StrategiesProxyAdmin (0xa5f13fbc57f14Bf322C900Cae0F67b4819364281)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1OrbitGatewayRouter (0xb47D14b4282DF795E036e9Ea43E54C31FCB0eCAC)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RenzoStrategy (0xBCc1Ceb75De4BBb75918627E7CB301DF9Ccc8aF9)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EthStrategy (0xbD95aa0f68B95e6C01d02F1a36D8fde29C6C8e7b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0xc213d433802ea473e23623476b26FB12e9B4eFe6)
    +++ description: None
```

```diff
+   Status: CREATED
    contract WrappedToken (0xcD0aa40948c662dEDd9F157085fd6369A255F2f7)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0xDf94F0474F205D086dbc2e66D69a856FCf520622)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Inbox (0xf51551afD112a50Fc5EDa0454111078fE6E6096E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20RollupEventInbox (0xFa213CdA43f879FfaF17170B6E3b3AbE9900cAB1)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xFfbf2b49524e09B1F1fBcA707B830e79c68c2086)
    +++ description: State batches / commitments get posted here.
```

