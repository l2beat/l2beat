Generated with discovered.json: 0x9c7839c67ed8ce027575cb38407a98725a844a4e

# Diff at Mon, 14 Dec 2026 17:53:19 GMT:

- id: faba6210
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1793982695
- current timestamp: 1793982695

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793982695 (main branch discovery), not current.

```diff
    contract L2OutputOracle (eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) [opstack/L2OutputOracle_soon] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract OptimismPortal (eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) [opstack/OptimismPortal_soon] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract L1ERC721Bridge (eth:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AddressManager (eth:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract Safe (eth:0xc5B6f119823BA48C1366235cFc941aC0E2a6B306) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SuperchainConfig (eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SoonMultisig (eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1StandardBridge (eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) [opstack/L1StandardBridge_soon] {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

Generated with discovered.json: 0x3fa0b501c033cba8a397979cca6f51747622c1ed

# Diff at Mon, 07 Dec 2026 10:12:02 GMT:

- id: 66009c0a
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1793982695
- current timestamp: 1793982695

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793982695 (main branch discovery), not current.

```diff
    contract Safe (eth:0xc5B6f119823BA48C1366235cFc941aC0E2a6B306) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SoonMultisig (eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x28d28eea05e1615ada9403420f726382f16be00c

# Diff at Fri, 06 Nov 2026 16:33:01 GMT:

- id: 738ca5ba
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@42d599abc7be8cc38122c72abc4da1c1dda6fbeb block: 1787239875
- current timestamp: 1793982695

## Description

SOON paused its bridges on 2026-10-31 after an exploit causing abnormal withdrawals ([announcement](https://www.kucoin.com/news/flash/soon-foundation-suspends-two-cross-chain-bridges-after-abnormal-withdrawals)).
- SuperchainConfig: the guardian paused it on 2026-10-31; it was unpaused on 2026-11-04.
- OptimismPortal: the guardian froze 6 withdrawals.
- L2OutputOracle: the challenger (SoonMultisig) deleted the 2 latest outputs and raised the finalization period from 3d to 7d.
- Guardian: moved to a 1/2 Safe whose signers include the previous guardian EOA.

## Watched changes

```diff
    contract L2OutputOracle (eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) [opstack/L2OutputOracle_soon] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
+++ severity: HIGH
      values.deletedOutputs.0:
+        {"prevNextOutputIndex":1200,"newNextOutputIndex":1198}
+++ description: Challenge period (Number of seconds until a state root is finalized).
+++ severity: HIGH
      values.FINALIZATION_PERIOD_SECONDS:
-        259200
+        604800
      values.finalizationPeriodSeconds:
-        259200
+        604800
    }
```

```diff
    contract OptimismPortal (eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) [opstack/OptimismPortal_soon] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
+++ description: Lists all frozen withdrawals.
      values.frozenWithdrawals.0:
+        "0xbd3b5993b37edcd561be51ab4022df88631d4650c016293ae910dafacf2d325e"
+++ description: Lists all frozen withdrawals.
      values.frozenWithdrawals.1:
+        "0xfc6fb240754bb03e416f6fcfa17598decc2caa070f1896051c735384cc4772c5"
+++ description: Lists all frozen withdrawals.
      values.frozenWithdrawals.2:
+        "0x0d835f3f5f388931678e8373df8208f9d1a3bfe3a0f89b3bcc71cf1a16b6a943"
+++ description: Lists all frozen withdrawals.
      values.frozenWithdrawals.3:
+        "0x1e8c60e4d74f38af78f53c17c1870b0f20cee8d16d390ad390d2636ac61e2bfe"
+++ description: Lists all frozen withdrawals.
      values.frozenWithdrawals.4:
+        "0xd1113c38f110b747b015cf68975db42c149af415f4d91b36065c8f198d76b777"
+++ description: Lists all frozen withdrawals.
      values.frozenWithdrawals.5:
+        "0x8d43f16f44bdd0be1b00bfd2e81f10a1b174587cd554eb0a06e6b1073616497c"
      values.guardian:
-        "eth:0xcb17B5F3Cf75eb40F0Addf97B0D457922f10B911"
+        "eth:0xc5B6f119823BA48C1366235cFc941aC0E2a6B306"
    }
```

```diff
    EOA (eth:0xcb17B5F3Cf75eb40F0Addf97B0D457922f10B911) {
    +++ description: None
      receivedPermissions.0.via:
+        [{"address":"eth:0xc5B6f119823BA48C1366235cFc941aC0E2a6B306"}]
      receivedPermissions.1.via:
+        [{"address":"eth:0xc5B6f119823BA48C1366235cFc941aC0E2a6B306"}]
      receivedPermissions.2.via:
+        [{"address":"eth:0xc5B6f119823BA48C1366235cFc941aC0E2a6B306"}]
    }
```

```diff
    contract SuperchainConfig (eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.guardian:
-        "eth:0xcb17B5F3Cf75eb40F0Addf97B0D457922f10B911"
+        "eth:0xc5B6f119823BA48C1366235cFc941aC0E2a6B306"
    }
```

```diff
    EOA (eth:0xd1bc675f91C9E54C8eA5Adc7B22Cae4C6AD39BB8) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian","via":[{"address":"eth:0xc5B6f119823BA48C1366235cFc941aC0E2a6B306"}]},{"permission":"interact","from":"eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07","description":"freeze specific withdrawals.","role":".guardian","via":[{"address":"eth:0xc5B6f119823BA48C1366235cFc941aC0E2a6B306"}]},{"permission":"interact","from":"eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian","via":[{"address":"eth:0xc5B6f119823BA48C1366235cFc941aC0E2a6B306"}]}]
    }
```

```diff
+   Status: CREATED
    contract Safe (eth:0xc5B6f119823BA48C1366235cFc941aC0E2a6B306) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
.../src/projects/soon/.flat/Safe/Safe.sol          | 1797 ++++++++++++++++++++
 .../src/projects/soon/.flat/Safe/SafeProxy.p.sol   |   28 +
 2 files changed, 1825 insertions(+)
```

Generated with discovered.json: 0xf33ad0354c1e6a8f7c7b4f47c0e7d4eab1379159

# Diff at Fri, 16 Oct 2026 09:37:50 GMT:

- id: c986aaa3
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1787239875
- current timestamp: 1787239875

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787239875 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AddressManager (eth:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1StandardBridge (eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) [opstack/L1StandardBridge_soon] {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      fieldMeta:
+        {"$admin":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x2067c68fb67fd447dcf3a74fb63af9729a2e4f6b

# Diff at Wed, 23 Sep 2026 05:49:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1787239875
- current timestamp: 1787239875

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787239875 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6) [opstack/L1CrossDomainMessenger] {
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

Generated with discovered.json: 0x808165759cc323fd4b65fee15eedd9e392597af6

# Diff at Mon, 21 Sep 2026 11:24:07 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1787239875
- current timestamp: 1787239875

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787239875 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6) [opstack/L1CrossDomainMessenger] {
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

Generated with discovered.json: 0x619fb17d3bb7419e96f227d4dfc22d909623d78f

# Diff at Fri, 18 Sep 2026 10:24:55 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1787239875
- current timestamp: 1787239875

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787239875 (main branch discovery), not current.

```diff
    contract L2OutputOracle (eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) [opstack/L2OutputOracle_soon] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) [opstack/SystemConfig] {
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
    contract OptimismPortal (eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) [opstack/OptimismPortal_soon] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainConfig (eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1StandardBridge (eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) [opstack/L1StandardBridge_soon] {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      critical:
+        true
    }
```

Generated with discovered.json: 0xd578f0f4b125bd7cd47f2b9dfe2e3ce22e2969ef

# Diff at Thu, 20 Aug 2026 15:32:19 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@490d1ebdb014748d72479deb28674a95e7cdbfb3 block: 1785450156
- current timestamp: 1787239875

## Description

The batcher resumed posting batches on 2026-08-17 after 37 days of inactivity, now publishing EigenDA v3 certificates to the batch inbox hourly through a new EigenDA on-demand payment account (`0xcB3a6380C666Ff97F474E11FD41519c320b7a276`).

## Watched changes

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
-        false
+        "v3"
      values.sequencerInbox:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0xfF000000000000000000000000000000000000FF"
    }
```

Generated with discovered.json: 0x7a4fb7de5de606f78eda69e66b0d883b3a9ac97f

# Diff at Thu, 30 Jul 2026 22:24:05 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5f4f144c2fac250fa93419ac64df30086f06d90f block: 1784044779
- current timestamp: 1785450156

## Description

State validation reverted from the Kailua ZK fault proof system to the permissioned L2OutputOracle: the OptimismPortal implementation was replaced and now reads state roots from the L2OutputOracle instead of the DisputeGameFactory. Only the permissioned proposer can submit state roots and rotate its own address. The SoonMultisig (challenger) can delete proposed outputs, change the 3-day finalization period and the submission interval, and rotate the challenger address. DisputeGameFactory, KailuaGame, KailuaTreasury, FaultDisputeGame, PermissionedDisputeGame and RiscZeroVerifier are no longer referenced.

- OptimismPortal 3.11.0-beta.2 -> 2.8.1-beta.1 (SOON fork): https://disco.l2beat.com/diff/eth:0xcd87F6B5B03A73733ab5A9cbB56951600f3330A6/eth:0x24331B68bea70c2b086BC883EEEA551BAF80C2BA

Batcher rotated. The last batch was posted to the batch inbox on 2026-07-11 and the new batcher has not posted since.

## Watched changes

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.batcherHash:
-        "eth:0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6"
+        "eth:0x267576444F8504B23B98F2b3C0e31bB32eB6Eb7a"
      values.sequencerInbox:
-        "eth:0xfF000000000000000000000000000000000000FF"
+        "eth:0x0000000000000000000000000000000000000000"
      values.sequencerPubkeyInfos.1:
+        [6544083,"0xa8caa55df61160c0561d0e762b4d460df8c9e44578963e04741132e6a9044f10"]
    }
```

```diff
-   Status: DELETED
    contract RiscZeroVerifier (eth:0x455218fa82e96A6adCcf182EE8A90A93BE7a6Bc6) [N/A]
    +++ description: None
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x57d53F9715A0A8bEBDFf74b72eCE85950CcfD087) [N/A]
    +++ description: None
```

```diff
    contract OptimismPortal (eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) [opstack/OptimismPortal_soon] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      name:
-        "OptimismPortal2"
+        "OptimismPortal"
      template:
-        "opstack/OptimismPortal2_soon"
+        "opstack/OptimismPortal_soon"
      sourceHashes.1:
-        "0x020cd1f3781cbab14e8093d3fa6bc9d2b4079839f36be9eb7adaf2a099f4f41e"
+        "0xd8927de1b0bb795177ecf745c74d3cdfcb0990dbaafe9c16803b5fddac9de99d"
      values.$implementation:
-        "eth:0xcd87F6B5B03A73733ab5A9cbB56951600f3330A6"
+        "eth:0x24331B68bea70c2b086BC883EEEA551BAF80C2BA"
      values.$pastUpgrades.4:
+        ["2026-07-29T02:34:11.000Z","0xe885648ef6a4a0df9bb07233d1cd890015d0c00cdd713e388eadd58fd149803c",["eth:0x24331B68bea70c2b086BC883EEEA551BAF80C2BA"]]
      values.$upgradeCount:
-        4
+        5
      values.disputeGameFactory:
-        "eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2"
      values.disputeGameFinalityDelaySeconds:
-        864000
      values.paused:
-        true
+        false
      values.proofMaturityDelaySeconds:
-        864000
      values.RespectedGameString:
-        "KailuaGame"
      values.respectedGameType:
-        2000
      values.respectedGameTypeUpdatedAt:
-        1765180799
      values.version:
-        "3.11.0-beta.2"
+        "2.8.1-beta.1"
      values.l2Oracle:
+        "eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      fieldMeta.respectedGameType:
-        {"severity":"HIGH"}
      fieldMeta.paused:
-        {"severity":"HIGH","description":"Whether the contract is paused or not. Determined by the SuperchainConfig contract PAUSED_SLOT. Here it pauses withdrawals. If this is paused, also the L1CrossDomainMessenger and ERC-20, ERC-721 deposits are paused."}
      implementationNames.eth:0xcd87F6B5B03A73733ab5A9cbB56951600f3330A6:
-        "OptimismPortal2"
      implementationNames.eth:0x24331B68bea70c2b086BC883EEEA551BAF80C2BA:
+        "OptimismPortal"
      usedTypes.1:
-        {"typeCaster":"Mapping","arg":{"0":"FaultDisputeGame","1":"PermissionedDisputeGame","2000":"KailuaGame"}}
    }
```

```diff
-   Status: DELETED
    contract KailuaGame (eth:0x62CFb085Ce639a7C3896E51548378cFE5829Bd32) [risc0/KailuaGame]
    +++ description: Implementation of the KailuaGame with type 2000. Based on this implementation, new KailuaGames are created with every new state root proposal.
```

```diff
    contract L1ERC721Bridge (eth:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.paused:
-        true
+        false
    }
```

```diff
    contract ProxyAdmin (eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.1:
+        {"permission":"upgrade","from":"eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448","role":"admin"}
      directlyReceivedPermissions.5:
-        {"permission":"upgrade","from":"eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2","role":"admin"}
    }
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (eth:0xAa17a7021054a984199a5bC40538f3DD6d04d36e) [N/A]
    +++ description: None
```

```diff
    contract L1CrossDomainMessenger (eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.paused:
-        true
+        false
    }
```

```diff
-   Status: DELETED
    contract DisputeGameFactory (eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2) [opstack/DisputeGameFactory]
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
    contract SuperchainConfig (eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.paused:
-        true
+        false
    }
```

```diff
    contract SoonMultisig (eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challenger"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".CHALLENGER"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448","description":"change the finalization period (challenge period).","role":".challenger"}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448","role":"admin","via":[{"address":"eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
      receivedPermissions.6:
-        {"permission":"upgrade","from":"eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2","role":"admin","via":[{"address":"eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
    }
```

```diff
-   Status: DELETED
    contract KailuaTreasury (eth:0xd6E6c8bd7A86C2ba6e846D8ae2f9cC013c533beb) [risc0/KailuaTreasury_soon]
    +++ description: Entrypoint for state root proposals. Manages bonds (currently 0.01 ETH) and tournaments for the OP Kailua state validation system, wrapping the OP stack native DisputeGameFactory.
```

```diff
    contract L1StandardBridge (eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) [opstack/L1StandardBridge_soon] {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      values.paused:
-        true
+        false
    }
```

```diff
+   Status: CREATED
    contract L2OutputOracle (eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) [opstack/L2OutputOracle_soon]
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

## Source code changes

```diff
.../DisputeGameFactory.sol => /dev/null            | 2058 ------
 .../.flat@1784044779/KailuaGame.sol => /dev/null   | 7546 --------------------
 .../KailuaTreasury.sol => /dev/null                | 7308 -------------------
 .../soon/.flat/L2OutputOracle/L2OutputOracle.sol   |  807 +++
 .../L2OutputOracle}/Proxy.p.sol                    |    0
 .../OptimismPortal/OptimismPortal.sol}             | 2805 ++------
 .../OptimismPortal}/Proxy.p.sol                    |    0
 7 files changed, 1477 insertions(+), 19047 deletions(-)
```

Generated with discovered.json: 0xf708d7a955a91db408820da9f51428f0a5642419

# Diff at Tue, 14 Jul 2026 16:01:07 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@40c68fc8d6e39f5b4f69bb2e62b69938a949b435 block: 1769535666
- current timestamp: 1784044779

## Description

SOON paused on 2026-07-12; reason unknown. Guardian EOA rotated (`0x7fFB…1593` → `0xcb17…B911`), the new guardian was also added to SoonMultisig (member[3]), then it called `pause` on the `SuperchainConfigFake` — OptimismPortal2, L1CrossDomainMessenger, L1StandardBridge, L1ERC721Bridge all read `paused: true` through it. OptimismPortal2 impl upgraded ([tx](https://etherscan.io/tx/0xa4ccaddf2ef0b79355fce160a4241d1b637cb32d6a1b6b7c12eea57f32577f0c)); `disputeGameFinalityDelaySeconds` and `proofMaturityDelaySeconds` extended 8h → 10d. SystemConfig `opStackDA.isUsingEigenDA` set to `false` (was `"v3"`) — EigenDA disabled.

## Watched changes

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
-        "v3"
+        false
    }
```

```diff
    contract OptimismPortal2 (eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) [opstack/OptimismPortal2_soon] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      values.$implementation:
-        "eth:0x29174FC953F163452093aFa9eE3904168C74b2E7"
+        "eth:0xcd87F6B5B03A73733ab5A9cbB56951600f3330A6"
      values.$pastUpgrades.3:
+        ["2026-07-12T16:28:23.000Z","0xa4ccaddf2ef0b79355fce160a4241d1b637cb32d6a1b6b7c12eea57f32577f0c",["eth:0xcd87F6B5B03A73733ab5A9cbB56951600f3330A6"]]
      values.$upgradeCount:
-        3
+        4
      values.disputeGameFinalityDelaySeconds:
-        28800
+        864000
      values.guardian:
-        "eth:0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
+        "eth:0xcb17B5F3Cf75eb40F0Addf97B0D457922f10B911"
+++ description: Whether the contract is paused or not. Determined by the SuperchainConfig contract PAUSED_SLOT. Here it pauses withdrawals. If this is paused, also the L1CrossDomainMessenger and ERC-20, ERC-721 deposits are paused.
+++ severity: HIGH
      values.paused:
-        false
+        true
      values.proofMaturityDelaySeconds:
-        28800
+        864000
      implementationNames.eth:0x29174FC953F163452093aFa9eE3904168C74b2E7:
-        "OptimismPortal2"
      implementationNames.eth:0xcd87F6B5B03A73733ab5A9cbB56951600f3330A6:
+        "OptimismPortal2"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.paused:
-        false
+        true
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.paused:
-        false
+        true
    }
```

```diff
    contract SuperchainConfig (eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.guardian:
-        "eth:0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
+        "eth:0xcb17B5F3Cf75eb40F0Addf97B0D457922f10B911"
      values.paused:
-        false
+        true
    }
```

```diff
    contract SoonMultisig (eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) [GnosisSafe] {
    +++ description: None
      values.$members.3:
-        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
+        "eth:0xcb17B5F3Cf75eb40F0Addf97B0D457922f10B911"
    }
```

```diff
    contract L1StandardBridge (eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) [opstack/L1StandardBridge_soon] {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      values.paused:
-        false
+        true
    }
```

Generated with discovered.json: 0x0604a0b6a01d2d94faca77d685154a7e935ccbc1

# Diff at Tue, 09 Jun 2026 12:43:39 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1769535666
- current timestamp: 1769535666

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769535666 (main branch discovery), not current.

```diff
    EOA  (eth:0x7fFB604c57FAFbAeaE6587DF035a0DB032301593) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"guard","from":"eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07","role":".guardian"}
      receivedPermissions.1.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.1.from:
-        "eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      receivedPermissions.1.permission:
-        "guard"
+        "interact"
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian"}
    }
```

```diff
    EOA  (eth:0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0xf06a0ab8d66e1bc56f045ca88bb9deb7ff93253f

# Diff at Fri, 08 May 2026 07:52:23 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1769535666
- current timestamp: 1769535666

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769535666 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x839b34401a76cc25acc40c619feca981ae72bcbfea47fcc684c44caed2ece257"
+        "0x30ec974e5d46c5401659af784839bae305ed2419a3a39b112dc4b58237afbd94"
    }
```

```diff
    contract OptimismPortal2 (eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) [opstack/OptimismPortal2_soon] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      sourceHashes.1:
-        "0x110afdef90725a52a9718b18c76ee94eedc98dbaa26f8818c43489caa0c4096d"
+        "0x020cd1f3781cbab14e8093d3fa6bc9d2b4079839f36be9eb7adaf2a099f4f41e"
    }
```

```diff
    contract KailuaGame (eth:0x62CFb085Ce639a7C3896E51548378cFE5829Bd32) [risc0/KailuaGame] {
    +++ description: Implementation of the KailuaGame with type 2000. Based on this implementation, new KailuaGames are created with every new state root proposal.
      sourceHashes.0:
-        "0xbf453d00f5e94a4688e269a30c6e5666cb18400a5ae67b17d1cd94fb227c391a"
+        "0x6b063ede72e6ec21a4b348934166e1ae8c9ab9e2ce3365ec3338a76e50fd2aec"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x24cb1546f4d13c900c36748855b85910c515856750676e6d425b2cd42204ff9f"
+        "0xec73147ff0c60e8bedce72aa2413e771a573eaa8c0aef9c1f6300d2c7a58cfe6"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xb085c0ecb42d97e9bd5fab260dd0fb686b8e112ba9b1ec07ece067a8ce17e2a3"
+        "0xe74145e75ea8e68c3fd39e721c2247e0b55bfce42ae36292b76e5676a5120457"
    }
```

```diff
    contract DisputeGameFactory (eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x7f307d6191215a72b6c24c01b3c2fc87c84f7fb346790132e58736caa2d1dd14"
+        "0x1980306d226136cbad2449a2c202c25d6c85457e35b935b96acd59ad61c467ce"
    }
```

```diff
    contract SuperchainConfig (eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x280407852e66d748a811537f910566851115897f01a3de6b9cc11aebe341b900"
+        "0xc04c40a5965a9a7fb752080e0daff6acdb5264072991da48abeb089f4ef49e96"
    }
```

```diff
    contract SoonMultisig (eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract KailuaTreasury (eth:0xd6E6c8bd7A86C2ba6e846D8ae2f9cC013c533beb) [risc0/KailuaTreasury_soon] {
    +++ description: Entrypoint for state root proposals. Manages bonds (currently 0.01 ETH) and tournaments for the OP Kailua state validation system, wrapping the OP stack native DisputeGameFactory.
      sourceHashes.0:
-        "0x81207087384c13355df32b8597b7fff27ebc2f9943c46f62de7bd8546af54f77"
+        "0x27bd26097d017bf5c000629f14cc723a31a47350d46c2a97ee84a01a1e6ab1d7"
    }
```

```diff
    contract L1StandardBridge (eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) [opstack/L1StandardBridge_soon] {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      sourceHashes.1:
-        "0x31171ab8eadf4234ec9b516f45a99b4ba57e9270edb7dd669d39db328abe95eb"
+        "0x4e5886534493cca2b7663bf55924a64094f905426f547997ca167c4de5d78362"
    }
```

Generated with discovered.json: 0xce4192f88d7dd2d42f6599960c42d3a510af4359

# Diff at Tue, 05 May 2026 10:23:09 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1769535666
- current timestamp: 1769535666

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769535666 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract RiscZeroVerifier (eth:0x455218fa82e96A6adCcf182EE8A90A93BE7a6Bc6) {
    +++ description: None
      deployerAddress:
+        "eth:0x703Dc8DbE17C5011b89533be5610abC118dA0dA1"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x57d53F9715A0A8bEBDFf74b72eCE85950CcfD087) {
    +++ description: None
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract OptimismPortal2 (eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract KailuaGame (eth:0x62CFb085Ce639a7C3896E51548378cFE5829Bd32) {
    +++ description: Implementation of the KailuaGame with type 2000. Based on this implementation, new KailuaGames are created with every new state root proposal.
      deployerAddress:
+        "eth:0x703Dc8DbE17C5011b89533be5610abC118dA0dA1"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract ProxyAdmin (eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) {
    +++ description: None
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract AddressManager (eth:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract FaultDisputeGame (eth:0xAa17a7021054a984199a5bC40538f3DD6d04d36e) {
    +++ description: None
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract DisputeGameFactory (eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract SuperchainConfig (eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract SoonMultisig (eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract KailuaTreasury (eth:0xd6E6c8bd7A86C2ba6e846D8ae2f9cC013c533beb) {
    +++ description: Entrypoint for state root proposals. Manages bonds (currently 0.01 ETH) and tournaments for the OP Kailua state validation system, wrapping the OP stack native DisputeGameFactory.
      deployerAddress:
+        "eth:0x703Dc8DbE17C5011b89533be5610abC118dA0dA1"
    }
```

```diff
    contract L1StandardBridge (eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      deployerAddress:
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

Generated with discovered.json: 0x1dd3aa7492fc0b605a2816244da33e5bc3062522

# Diff at Fri, 13 Feb 2026 11:33:23 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@55ab80636f1e0c000e757a7a146f11035a19e9c0 block: 1769535666
- current timestamp: 1769535666

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769535666 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.challengerFromDGF:
+        "UNRESOLVED"
      values.proposerFromDGF:
+        "UNRESOLVED"
      values.wethFromDGF:
+        "UNRESOLVED"
      usedTypes:
+        [{"typeCaster":"SliceAddress","arg":{"offset":124}},{"typeCaster":"SliceAddress","arg":{"offset":144}},{"typeCaster":"SliceAddress","arg":{"offset":72}}]
    }
```

Generated with discovered.json: 0x6a900cfd42458c3c89368c1cfe28f24d4a827423

# Diff at Fri, 12 Dec 2025 16:20:12 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d2235ef7f5c90cb4a3a617fea7d52a655dc22fa1 block: 1760436956
- current timestamp: 1765554035

## Description

OptimismPortal replaced with OptimismPortal2 using dispute games. Significant change compared to standard OptimismPortal2 is the possibility for a Guardian to freeze withdrawals with updateWithdrawalFrozenState().

## Watched changes

```diff
-   Status: DELETED
    contract L2OutputOracle (eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
    contract OptimismPortal2 (eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      name:
-        "OptimismPortal"
+        "OptimismPortal2"
      template:
-        "opstack/OptimismPortal_soon"
+        "opstack/OptimismPortal2_soon"
      sourceHashes.1:
-        "0x8970317120da471aba019c65d0f23fec669b03ba35e9eceec59a50a85bb53201"
+        "0x110afdef90725a52a9718b18c76ee94eedc98dbaa26f8818c43489caa0c4096d"
      values.$implementation:
-        "eth:0x24331B68bea70c2b086BC883EEEA551BAF80C2BA"
+        "eth:0x29174FC953F163452093aFa9eE3904168C74b2E7"
      values.$pastUpgrades.2:
+        ["2025-12-08T07:12:35.000Z","0xd73f4c3b5fed189876a719ed9a80e649b30e2eabba32d6e642deab3bc7f1e149",["eth:0x29174FC953F163452093aFa9eE3904168C74b2E7"]]
      values.$upgradeCount:
-        2
+        3
      values.l2Oracle:
-        "eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      values.version:
-        "2.8.1-beta.1"
+        "3.11.0-beta.2"
      values.disputeGameFactory:
+        "eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2"
      values.disputeGameFinalityDelaySeconds:
+        28800
      values.proofMaturityDelaySeconds:
+        28800
      values.RespectedGameString:
+        "KailuaGame"
+++ severity: HIGH
      values.respectedGameType:
+        2000
      values.respectedGameTypeUpdatedAt:
+        1765180799
      fieldMeta.respectedGameType:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"HIGH","description":"Whether the contract is paused or not. Determined by the SuperchainConfig contract PAUSED_SLOT. Here it pauses withdrawals. If this is paused, also the L1CrossDomainMessenger and ERC-20, ERC-721 deposits are paused."}
      implementationNames.eth:0x24331B68bea70c2b086BC883EEEA551BAF80C2BA:
-        "OptimismPortal"
      implementationNames.eth:0x29174FC953F163452093aFa9eE3904168C74b2E7:
+        "OptimismPortal2"
      usedTypes.1:
+        {"typeCaster":"Mapping","arg":{"0":"FaultDisputeGame","1":"PermissionedDisputeGame","2000":"KailuaGame"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) {
    +++ description: None
      directlyReceivedPermissions.1:
-        {"permission":"upgrade","from":"eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448","role":"admin"}
      directlyReceivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2","role":"admin"}
    }
```

```diff
    contract SoonMultisig (eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448","role":".challenger"}
      receivedPermissions.1:
-        {"permission":"challenge","from":"eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448","role":".CHALLENGER"}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448","description":"change the finalization period (challenge period).","role":".challenger"}
      receivedPermissions.5:
-        {"permission":"upgrade","from":"eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448","role":"admin","via":[{"address":"eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","from":"eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2","role":"admin","via":[{"address":"eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
    }
```

```diff
+   Status: CREATED
    contract RiscZeroVerifier (eth:0x455218fa82e96A6adCcf182EE8A90A93BE7a6Bc6)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x57d53F9715A0A8bEBDFf74b72eCE85950CcfD087)
    +++ description: None
```

```diff
+   Status: CREATED
    contract KailuaGame (eth:0x62CFb085Ce639a7C3896E51548378cFE5829Bd32)
    +++ description: Implementation of the KailuaGame with type 2000. Based on this implementation, new KailuaGames are created with every new state root proposal.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (eth:0xAa17a7021054a984199a5bC40538f3DD6d04d36e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract KailuaTreasury (eth:0xd6E6c8bd7A86C2ba6e846D8ae2f9cC013c533beb)
    +++ description: Entrypoint for state root proposals. Manages bonds (currently 0.01 ETH) and tournaments for the OP Kailua state validation system, wrapping the OP stack native DisputeGameFactory.
```

## Source code changes

```diff
.../DisputeGameFactory/DisputeGameFactory.sol      | 1550 +++++++++++++++++++
 .../DisputeGameFactory}/Proxy.p.sol                |    0
 .../src/projects/soon/.flat/KailuaGame.sol         | 1409 ++++++++++++++++++
 .../src/projects/soon/.flat/KailuaTreasury.sol     | 1561 ++++++++++++++++++++
 .../L2OutputOracle/L2OutputOracle.sol => /dev/null |  723 ---------
 .../OptimismPortal2/OptimismPortal2.sol}           |  404 +++--
 .../OptimismPortal2}/Proxy.p.sol                   |    0
 7 files changed, 4771 insertions(+), 876 deletions(-)
```

Generated with discovered.json: 0x203f7e072e3df52940450ccfc926018940f3ff86

# Diff at Tue, 04 Nov 2025 11:34:33 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1760436956
- current timestamp: 1760436956

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1760436956 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xc55288826f56a35e98165958789bfe8d6d7b222e1d4b406ef195bb4a390bfd71"
+        "0x839b34401a76cc25acc40c619feca981ae72bcbfea47fcc684c44caed2ece257"
    }
```

Generated with discovered.json: 0x13965e8bf5b21c897264c4aa2c9ceefbea2ceca5

# Diff at Tue, 14 Oct 2025 10:17:00 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@ed4c0b131a4890ffd9886e9edafe28cdc6ce8d83 block: 1759843609
- current timestamp: 1760436956

## Description

Manually decoded commitment, turns out it's v3.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759843609 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
-        "v1"
+        "v3"
    }
```

Generated with discovered.json: 0x823a1e9b9d74f25fee76ebf3aa824d8ebb79876e

# Diff at Tue, 07 Oct 2025 13:27:54 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@35c66883381c129b532058fe13c23f404b4daea9 block: 1755161806
- current timestamp: 1759843609

## Description

EigenDA handler should return certificate versioning (v1,v2,v3) so that descriptions and risks are accurate.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755161806 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
-        true
+        "v1"
    }
```

Generated with discovered.json: 0x4fc94d0e4015f7f79768ecfcb17b407349564758

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x6cd64641c65d2437f49107b2bf2ea119250a5e7f

# Diff at Mon, 14 Jul 2025 12:46:26 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22593538
- current block number: 22593538

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22593538 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
+        "eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      values.$admin:
-        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      values.$implementation:
-        "0x240d0038d87b5A27e4Fb7FB0c27F9b45D89b2C4F"
+        "eth:0x240d0038d87b5A27e4Fb7FB0c27F9b45D89b2C4F"
      values.$pastUpgrades.0.2.0:
-        "0x2B11300E3A6eaBA8C7AF4Fae8A92589eA417D7eE"
+        "eth:0x2B11300E3A6eaBA8C7AF4Fae8A92589eA417D7eE"
      values.$pastUpgrades.1.2.0:
-        "0x3131933F07dC5822ced67416F3744B2C0D0D22B2"
+        "eth:0x3131933F07dC5822ced67416F3744B2C0D0D22B2"
      values.$pastUpgrades.2.2.0:
-        "0x240d0038d87b5A27e4Fb7FB0c27F9b45D89b2C4F"
+        "eth:0x240d0038d87b5A27e4Fb7FB0c27F9b45D89b2C4F"
+++ severity: HIGH
      values.challenger:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
+        "eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      values.CHALLENGER:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
+        "eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
+++ severity: HIGH
      values.proposer:
-        "0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F"
+        "eth:0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F"
      values.PROPOSER:
-        "0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F"
+        "eth:0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F"
      implementationNames.0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448:
-        "Proxy"
      implementationNames.0x240d0038d87b5A27e4Fb7FB0c27F9b45D89b2C4F:
-        "L2OutputOracle"
      implementationNames.eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448:
+        "Proxy"
      implementationNames.eth:0x240d0038d87b5A27e4Fb7FB0c27F9b45D89b2C4F:
+        "L2OutputOracle"
    }
```

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      values.$admin:
-        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      values.$implementation:
-        "0x2B0634e5b534BA765e24640281b4eB636d446dF3"
+        "eth:0x2B0634e5b534BA765e24640281b4eB636d446dF3"
      values.$pastUpgrades.0.2.0:
-        "0x9711256c6F2dFFabff9671dBaf1B4A3F7FB3Cffb"
+        "eth:0x9711256c6F2dFFabff9671dBaf1B4A3F7FB3Cffb"
      values.$pastUpgrades.1.2.0:
-        "0x2B0634e5b534BA765e24640281b4eB636d446dF3"
+        "eth:0x2B0634e5b534BA765e24640281b4eB636d446dF3"
      values.batcherHash:
-        "0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6"
+        "eth:0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6"
      values.batchInbox:
-        "0xfF000000000000000000000000000000000000FF"
+        "eth:0xfF000000000000000000000000000000000000FF"
      values.disputeGameFactory:
-        "0xcf0f094b6765eD31038003831F7f75bD07Bd49c2"
+        "eth:0xcf0f094b6765eD31038003831F7f75bD07Bd49c2"
      values.gasPayingToken.addr_:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.l1CrossDomainMessenger:
-        "0xbB138cE37870443d5b2B02a36619D3478738E0f6"
+        "eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6"
      values.l1ERC721Bridge:
-        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
+        "eth:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
      values.l1StandardBridge:
-        "0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
+        "eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
      values.optimismMintableERC20Factory:
-        "0xa41694e4f8bb50f10A5eb3ea3CB04aC187F19326"
+        "eth:0xa41694e4f8bb50f10A5eb3ea3CB04aC187F19326"
      values.optimismPortal:
-        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
+        "eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      values.owner:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
+        "eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      values.sequencerInbox:
-        "0xfF000000000000000000000000000000000000FF"
+        "eth:0xfF000000000000000000000000000000000000FF"
      implementationNames.0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8:
-        "Proxy"
      implementationNames.0x2B0634e5b534BA765e24640281b4eB636d446dF3:
-        "SystemConfig"
      implementationNames.eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8:
+        "Proxy"
      implementationNames.eth:0x2B0634e5b534BA765e24640281b4eB636d446dF3:
+        "SystemConfig"
    }
```

```diff
    contract OptimismPortal (0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      address:
-        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
+        "eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      values.$admin:
-        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      values.$implementation:
-        "0x24331B68bea70c2b086BC883EEEA551BAF80C2BA"
+        "eth:0x24331B68bea70c2b086BC883EEEA551BAF80C2BA"
      values.$pastUpgrades.0.2.0:
-        "0x84Afee7709273060212BA3223F250a1E3EaEa317"
+        "eth:0x84Afee7709273060212BA3223F250a1E3EaEa317"
      values.$pastUpgrades.1.2.0:
-        "0x24331B68bea70c2b086BC883EEEA551BAF80C2BA"
+        "eth:0x24331B68bea70c2b086BC883EEEA551BAF80C2BA"
      values.guardian:
-        "0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
+        "eth:0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
      values.l2Oracle:
-        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
+        "eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      values.superchainConfig:
-        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      values.systemConfig:
-        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      implementationNames.0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07:
-        "Proxy"
      implementationNames.0x24331B68bea70c2b086BC883EEEA551BAF80C2BA:
-        "OptimismPortal"
      implementationNames.eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07:
+        "Proxy"
      implementationNames.eth:0x24331B68bea70c2b086BC883EEEA551BAF80C2BA:
+        "OptimismPortal"
    }
```

```diff
    EOA  (0x6437a4b69e0CF59F21D2cdB59FFaB9dc115A0643) {
    +++ description: None
      address:
-        "0x6437a4b69e0CF59F21D2cdB59FFaB9dc115A0643"
+        "eth:0x6437a4b69e0CF59F21D2cdB59FFaB9dc115A0643"
    }
```

```diff
    EOA  (0x7b12Dc6d2b7F13d1283E9CCe9eC818C09CB02432) {
    +++ description: None
      address:
-        "0x7b12Dc6d2b7F13d1283E9CCe9eC818C09CB02432"
+        "eth:0x7b12Dc6d2b7F13d1283E9CCe9eC818C09CB02432"
    }
```

```diff
    EOA  (0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F) {
    +++ description: None
      address:
-        "0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F"
+        "eth:0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F"
    }
```

```diff
    EOA  (0x7b4d0e4d7C961CF967e88f600399d610736DeE51) {
    +++ description: None
      address:
-        "0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
    }
```

```diff
    contract L1ERC721Bridge (0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
+        "eth:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
      values.$admin:
-        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      values.$implementation:
-        "0x5ef275bed4d7d3eD69BAc22a0dEf8947f8cA1b4B"
+        "eth:0x5ef275bed4d7d3eD69BAc22a0dEf8947f8cA1b4B"
      values.$pastUpgrades.0.2.0:
-        "0x5ef275bed4d7d3eD69BAc22a0dEf8947f8cA1b4B"
+        "eth:0x5ef275bed4d7d3eD69BAc22a0dEf8947f8cA1b4B"
      values.messenger:
-        "0xbB138cE37870443d5b2B02a36619D3478738E0f6"
+        "eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6"
      values.MESSENGER:
-        "0xbB138cE37870443d5b2B02a36619D3478738E0f6"
+        "eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6"
      values.superchainConfig:
-        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      implementationNames.0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2:
-        "Proxy"
      implementationNames.0x5ef275bed4d7d3eD69BAc22a0dEf8947f8cA1b4B:
-        "L1ERC721Bridge"
      implementationNames.eth:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2:
+        "Proxy"
      implementationNames.eth:0x5ef275bed4d7d3eD69BAc22a0dEf8947f8cA1b4B:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0x7fFB604c57FAFbAeaE6587DF035a0DB032301593) {
    +++ description: None
      address:
-        "0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
+        "eth:0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
    }
```

```diff
    contract ProxyAdmin (0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) {
    +++ description: None
      address:
-        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      values.addressManager:
-        "0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
+        "eth:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
      values.owner:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
+        "eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      implementationNames.0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d:
-        "ProxyAdmin"
      implementationNames.eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d:
+        "ProxyAdmin"
    }
```

```diff
    contract AddressManager (0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
+        "eth:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
      values.owner:
-        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      implementationNames.0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd:
-        "AddressManager"
      implementationNames.eth:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd:
+        "AddressManager"
    }
```

```diff
    EOA  (0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6) {
    +++ description: None
      address:
-        "0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6"
+        "eth:0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6"
    }
```

```diff
    contract L1CrossDomainMessenger (0xbB138cE37870443d5b2B02a36619D3478738E0f6) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0xbB138cE37870443d5b2B02a36619D3478738E0f6"
+        "eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6"
      values.$admin:
-        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      values.$implementation:
-        "0x6846B4E0b9992E154fE7d315667B1e385445C503"
+        "eth:0x6846B4E0b9992E154fE7d315667B1e385445C503"
      values.$pastUpgrades.0.2.0:
-        "0x6846B4E0b9992E154fE7d315667B1e385445C503"
+        "eth:0x6846B4E0b9992E154fE7d315667B1e385445C503"
      values.portal:
-        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
+        "eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      values.PORTAL:
-        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
+        "eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      values.ResolvedDelegateProxy_addressManager:
-        "0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
+        "eth:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
      values.superchainConfig:
-        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      values.systemConfig:
-        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      implementationNames.0xbB138cE37870443d5b2B02a36619D3478738E0f6:
-        "ResolvedDelegateProxy"
      implementationNames.0x6846B4E0b9992E154fE7d315667B1e385445C503:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x6846B4E0b9992E154fE7d315667B1e385445C503:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract SuperchainConfig (0xD02631b334FfDCD5674217e57fe524c44B341DD4) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      values.$admin:
-        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      values.$implementation:
-        "0xDA90C58e1BE0d55eA246C33CDF5Fd2Ed379c02be"
+        "eth:0xDA90C58e1BE0d55eA246C33CDF5Fd2Ed379c02be"
      values.$pastUpgrades.0.2.0:
-        "0xB64160864b3b092a5F482e606A17453f90d0c965"
+        "eth:0xB64160864b3b092a5F482e606A17453f90d0c965"
      values.$pastUpgrades.1.2.0:
-        "0xDA90C58e1BE0d55eA246C33CDF5Fd2Ed379c02be"
+        "eth:0xDA90C58e1BE0d55eA246C33CDF5Fd2Ed379c02be"
      values.guardian:
-        "0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
+        "eth:0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
      implementationNames.0xD02631b334FfDCD5674217e57fe524c44B341DD4:
-        "Proxy"
      implementationNames.0xDA90C58e1BE0d55eA246C33CDF5Fd2Ed379c02be:
-        "SuperchainConfig"
      implementationNames.eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4:
+        "Proxy"
      implementationNames.eth:0xDA90C58e1BE0d55eA246C33CDF5Fd2Ed379c02be:
+        "SuperchainConfig"
    }
```

```diff
    EOA  (0xd1bc675f91C9E54C8eA5Adc7B22Cae4C6AD39BB8) {
    +++ description: None
      address:
-        "0xd1bc675f91C9E54C8eA5Adc7B22Cae4C6AD39BB8"
+        "eth:0xd1bc675f91C9E54C8eA5Adc7B22Cae4C6AD39BB8"
    }
```

```diff
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      address:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
+        "eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xd1bc675f91C9E54C8eA5Adc7B22Cae4C6AD39BB8"
+        "eth:0xd1bc675f91C9E54C8eA5Adc7B22Cae4C6AD39BB8"
      values.$members.1:
-        "0x7b12Dc6d2b7F13d1283E9CCe9eC818C09CB02432"
+        "eth:0x7b12Dc6d2b7F13d1283E9CCe9eC818C09CB02432"
      values.$members.2:
-        "0x6437a4b69e0CF59F21D2cdB59FFaB9dc115A0643"
+        "eth:0x6437a4b69e0CF59F21D2cdB59FFaB9dc115A0643"
      values.$members.3:
-        "0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
+        "eth:0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
      implementationNames.0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract L1StandardBridge (0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      address:
-        "0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
+        "eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
      values.$admin:
-        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      values.$implementation:
-        "0xE6874d09046173911A5e2bD4B4e6148dBB1B4f8A"
+        "eth:0xE6874d09046173911A5e2bD4B4e6148dBB1B4f8A"
      values.messenger:
-        "0xbB138cE37870443d5b2B02a36619D3478738E0f6"
+        "eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6"
      values.MESSENGER:
-        "0xbB138cE37870443d5b2B02a36619D3478738E0f6"
+        "eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6"
      values.superchainConfig:
-        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      values.systemConfig:
-        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      implementationNames.0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9:
-        "L1ChugSplashProxy"
      implementationNames.0xE6874d09046173911A5e2bD4B4e6148dBB1B4f8A:
-        "L1StandardBridge"
      implementationNames.eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xE6874d09046173911A5e2bD4B4e6148dBB1B4f8A:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0xfF000000000000000000000000000000000000FF) {
    +++ description: None
      address:
-        "0xfF000000000000000000000000000000000000FF"
+        "eth:0xfF000000000000000000000000000000000000FF"
    }
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xbB138cE37870443d5b2B02a36619D3478738E0f6)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xD02631b334FfDCD5674217e57fe524c44B341DD4)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9)
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
```

Generated with discovered.json: 0x998aab31186e6ed377ea8df155e5f40a3ec9d310

# Diff at Fri, 04 Jul 2025 12:19:21 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22593538
- current block number: 22593538

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22593538 (main branch discovery), not current.

```diff
    EOA  (0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
+        "eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.1.from:
-        "ethereum:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
+        "eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
    }
```

```diff
    EOA  (0x7fFB604c57FAFbAeaE6587DF035a0DB032301593) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
+        "eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      receivedPermissions.1.from:
-        "ethereum:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      receivedPermissions.2.from:
-        "ethereum:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
+        "eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
    }
```

```diff
    contract ProxyAdmin (0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
+        "eth:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
+        "eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
+        "eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
+        "eth:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xbB138cE37870443d5b2B02a36619D3478738E0f6"
+        "eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
+        "eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
    }
```

```diff
    EOA  (0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
    }
```

```diff
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
+        "eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.1.from:
-        "ethereum:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
+        "eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.2.from:
-        "ethereum:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
+        "eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.3.from:
-        "ethereum:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      receivedPermissions.4.from:
-        "ethereum:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
+        "eth:0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      receivedPermissions.5.from:
-        "ethereum:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
+        "eth:0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      receivedPermissions.6.from:
-        "ethereum:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "eth:0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      receivedPermissions.7.from:
-        "ethereum:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
+        "eth:0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      receivedPermissions.8.from:
-        "ethereum:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
+        "eth:0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      receivedPermissions.9.from:
-        "ethereum:0xbB138cE37870443d5b2B02a36619D3478738E0f6"
+        "eth:0xbB138cE37870443d5b2B02a36619D3478738E0f6"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      receivedPermissions.10.from:
-        "ethereum:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "eth:0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      receivedPermissions.11.via.0.address:
-        "ethereum:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      receivedPermissions.11.from:
-        "ethereum:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
+        "eth:0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
+        "eth:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
    }
```

Generated with discovered.json: 0xbb5784f551b1e28b378990537254891c90bbc270

# Diff at Mon, 16 Jun 2025 08:43:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22593538
- current block number: 22593538

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22593538 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) {
    +++ description: None
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"ethereum:0xbB138cE37870443d5b2B02a36619D3478738E0f6","role":"admin"}
    }
```

```diff
    contract L1CrossDomainMessenger (0xbB138cE37870443d5b2B02a36619D3478738E0f6) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
    }
```

```diff
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","from":"ethereum:0xbB138cE37870443d5b2B02a36619D3478738E0f6","role":"admin","via":[{"address":"ethereum:0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
    }
```

Generated with discovered.json: 0xdb1622f3e907cc7886e1c1801318df58e709ce99

# Diff at Fri, 30 May 2025 05:44:16 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22231693
- current block number: 22593538

## Description

signer change.

## Watched changes

```diff
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      values.$members.3:
-        "0x939cd11e4fCeAA2De82eEf7E4aC918Bf556D676B"
+        "0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
      values.$members.2:
-        "0x7b4d0e4d7C961CF967e88f600399d610736DeE51"
+        "0x7b12Dc6d2b7F13d1283E9CCe9eC818C09CB02432"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231693 (main branch discovery), not current.

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xb1d93f385868611b4936f2fca13568d7b7a56bd8

# Diff at Fri, 23 May 2025 09:41:05 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22231693
- current block number: 22231693

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231693 (main branch discovery), not current.

```diff
    EOA  (0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    EOA  (0x7fFB604c57FAFbAeaE6587DF035a0DB032301593) {
    +++ description: None
      receivedPermissions.2.role:
+        ".guardian"
      receivedPermissions.1.role:
+        ".guardian"
      receivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    contract ProxyAdmin (0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) {
    +++ description: None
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

```diff
    EOA  (0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      receivedPermissions.10:
+        {"permission":"upgrade","from":"0xD02631b334FfDCD5674217e57fe524c44B341DD4","role":"admin","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
      receivedPermissions.9.from:
-        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.from:
-        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.7.from:
-        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
      receivedPermissions.7.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.7.via:
+        [{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]
      receivedPermissions.6.from:
-        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
+        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.5.from:
-        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
+        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      receivedPermissions.5.via:
-        [{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]
      receivedPermissions.5.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.5.role:
+        ".owner"
      receivedPermissions.4.role:
+        ".CHALLENGER"
      receivedPermissions.3.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.3.via:
-        [{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]
      receivedPermissions.3.role:
+        ".challenger"
      receivedPermissions.2.role:
+        ".$admin"
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".challenger"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0x08e5b361971c07780db55bcd56cc4082efae576c

# Diff at Tue, 29 Apr 2025 08:19:12 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22231693
- current block number: 22231693

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231693 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","via":[]},{"permission":"interact","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","description":"change the finalization period (challenge period).","via":[]},{"permission":"propose","to":"0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F","via":[]},{"permission":"upgrade","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}]
    }
```

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6","via":[]},{"permission":"upgrade","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}]
    }
```

```diff
    contract OptimismPortal (0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      issuedPermissions:
-        [{"permission":"guard","to":"0x7fFB604c57FAFbAeaE6587DF035a0DB032301593","via":[]},{"permission":"interact","to":"0x7fFB604c57FAFbAeaE6587DF035a0DB032301593","description":"freeze specific withdrawals.","via":[]},{"permission":"upgrade","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}]
    }
```

```diff
    contract AddressManager (0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","description":"set and change address mappings.","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}]
    }
```

```diff
    contract SuperchainConfig (0xD02631b334FfDCD5674217e57fe524c44B341DD4) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x7fFB604c57FAFbAeaE6587DF035a0DB032301593","via":[]},{"permission":"upgrade","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}]
    }
```

```diff
    contract L1StandardBridge (0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}]
    }
```

Generated with discovered.json: 0x7d96bf7f77f8a673a83ca4ad43e36b26dce40069

# Diff at Wed, 09 Apr 2025 13:41:14 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@45b707d5b88f76d72dd5f8252dbef76321c2f829 block: 21995453
- current block number: 22231693

## Description

L2OutputOracle upgrade: Challenger can change the challenge period.

## Watched changes

```diff
    contract L2OutputOracle (0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      template:
-        "opstack/L2OutputOracle"
+        "opstack/L2OutputOracle_soon"
      sourceHashes.1:
-        "0xc308d0e8c98d070154567f6e8fc7c99c648506f9d557f38c98fea53c9c11a499"
+        "0x61e72134169ef064707afe9b40515ed8ef072661ac812a38c32b2782fcd67e58"
      issuedPermissions.3:
+        {"permission":"upgrade","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
      issuedPermissions.2.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.2.via.0:
-        {"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}
      issuedPermissions.1.permission:
-        "challenge"
+        "propose"
      issuedPermissions.1.to:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
+        "0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F"
      issuedPermissions.0.permission:
-        "propose"
+        "interact"
      issuedPermissions.0.to:
-        "0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F"
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.0.description:
+        "change the finalization period (challenge period)."
      values.$implementation:
-        "0x3131933F07dC5822ced67416F3744B2C0D0D22B2"
+        "0x240d0038d87b5A27e4Fb7FB0c27F9b45D89b2C4F"
      values.$pastUpgrades.2:
+        ["2025-02-21T11:11:23.000Z","0x85ae39c842797b6560c6dc220ef962770829eae91b47fd766f02c9b6e5e5c7bd",["0x3131933F07dC5822ced67416F3744B2C0D0D22B2"]]
      values.$pastUpgrades.1.2:
-        "0x85ae39c842797b6560c6dc220ef962770829eae91b47fd766f02c9b6e5e5c7bd"
+        "2025-01-03T04:15:23.000Z"
      values.$pastUpgrades.1.1:
-        "2025-02-21T11:11:23.000Z"
+        "0xe4431d061b75e4acc45b425b8f5ccfb214f723db5d79bea73f4fd4fac6529e42"
      values.$pastUpgrades.1.0.0:
-        "0x3131933F07dC5822ced67416F3744B2C0D0D22B2"
+        "0x2B11300E3A6eaBA8C7AF4Fae8A92589eA417D7eE"
      values.$pastUpgrades.0.2:
-        "2025-01-03T04:15:23.000Z"
+        "2025-04-08T08:05:11.000Z"
      values.$pastUpgrades.0.1:
-        "0xe4431d061b75e4acc45b425b8f5ccfb214f723db5d79bea73f4fd4fac6529e42"
+        "0xcb1f3a1d4b660d563fcf62e0a5298e23a24e5b3022caa1295e66fb5342a8a860"
      values.$pastUpgrades.0.0.0:
-        "0x2B11300E3A6eaBA8C7AF4Fae8A92589eA417D7eE"
+        "0x240d0038d87b5A27e4Fb7FB0c27F9b45D89b2C4F"
      values.$upgradeCount:
-        2
+        3
+++ description: Challenge period (Number of seconds until a state root is finalized).
+++ severity: HIGH
      values.FINALIZATION_PERIOD_SECONDS:
-        604800
+        86400
      values.finalizationPeriodSeconds:
-        604800
+        86400
      fieldMeta.FINALIZATION_PERIOD_SECONDS.severity:
+        "HIGH"
    }
```

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.sequencerPubkeyInfos.0:
+        [0,"0x2e5eab6be83536723972e4d6824a2f739c6adbf4a413dcad6f7bd9e89e798af4"]
    }
```

```diff
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      receivedPermissions.9:
+        {"permission":"upgrade","from":"0xD02631b334FfDCD5674217e57fe524c44B341DD4","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
      receivedPermissions.8.from:
-        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      receivedPermissions.7.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.7.via:
-        [{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]
      receivedPermissions.7.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.6.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.6.from:
-        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      receivedPermissions.6.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.6.via:
+        [{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]
      receivedPermissions.5.from:
-        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
+        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
      receivedPermissions.4.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.4.from:
-        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
+        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.4.via:
-        [{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]
      receivedPermissions.3.permission:
-        "challenge"
+        "upgrade"
      receivedPermissions.3.via:
+        [{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]
      receivedPermissions.2.from:
-        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
+        "0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
      receivedPermissions.2.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.1.from:
-        "0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
+        "0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
      receivedPermissions.1.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
+        "set and change address mappings."
      receivedPermissions.0.from:
-        "0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
+        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.0.description:
-        "set and change address mappings."
+        "change the finalization period (challenge period)."
      receivedPermissions.0.via:
-        [{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]
    }
```

## Source code changes

```diff
.../L2OutputOracle/L2OutputOracle.sol                      | 14 ++++++++++++++
 1 file changed, 14 insertions(+)
```

Generated with discovered.json: 0x350cb1ca76e582679695007e81455bc2959a030d

# Diff at Thu, 27 Mar 2025 11:15:23 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21995453
- current block number: 21995453

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21995453 (main branch discovery), not current.

```diff
    contract AddressManager (0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0xad04696a60d398461205d6acce47f12792c5bf33

# Diff at Wed, 19 Mar 2025 13:05:38 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21995453
- current block number: 21995453

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21995453 (main branch discovery), not current.

```diff
    contract undefined (0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x8067c7d9e444b9042dd19babe729d8f43f7566bc

# Diff at Fri, 07 Mar 2025 14:39:01 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c5dbe2ef6b8273c834507deba40dda8a1affce55 block: 21931798
- current block number: 21995453

## Description

`SequencerPubkeyInfos` struct added to the SystemConfig. This is not used by anything but assumed to store sequencer pubkeys for their EigenDA sequencer.

## Watched changes

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xe25c80e0504b1ab9202b66f81f2f479e695d2440a0b5fe1ad31a300a75e64f2a"
+        "0xc55288826f56a35e98165958789bfe8d6d7b222e1d4b406ef195bb4a390bfd71"
      values.$implementation:
-        "0x9711256c6F2dFFabff9671dBaf1B4A3F7FB3Cffb"
+        "0x2B0634e5b534BA765e24640281b4eB636d446dF3"
      values.$pastUpgrades.1:
+        ["2025-03-06T04:22:47.000Z","0x56dec8be0d5584f5dc8bce241414c6ee8e9df12ffab1bb6f31d4a2ea33218bf3",["0x2B0634e5b534BA765e24640281b4eB636d446dF3"]]
      values.$upgradeCount:
-        1
+        2
      values.sequencerPubkeyInfos:
+        []
    }
```

## Source code changes

```diff
.../SystemConfig/SystemConfig.sol                  | 56 ++++++++++++++++++++--
 1 file changed, 52 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0xa27dadb0a62ab11102240bdfa0729bf469482769

# Diff at Tue, 04 Mar 2025 11:26:34 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21931798
- current block number: 21931798

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21931798 (main branch discovery), not current.

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0x61f1666ae7bb704c907ae0a6dcd33dad9ee9034c

# Diff at Tue, 04 Mar 2025 10:40:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21931798
- current block number: 21931798

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21931798 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        21541474
    }
```

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        21541468
    }
```

```diff
    contract OptimismPortal (0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      sinceBlock:
+        21541467
    }
```

```diff
    contract L1ERC721Bridge (0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        21541472
    }
```

```diff
    contract ProxyAdmin (0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) {
    +++ description: None
      sinceBlock:
+        21541457
    }
```

```diff
    contract AddressManager (0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        21541456
    }
```

```diff
    contract L1CrossDomainMessenger (0xbB138cE37870443d5b2B02a36619D3478738E0f6) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        21541470
    }
```

```diff
    contract SuperchainConfig (0xD02631b334FfDCD5674217e57fe524c44B341DD4) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        21541461
    }
```

```diff
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      sinceBlock:
+        21541455
    }
```

```diff
    contract L1StandardBridge (0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      sinceBlock:
+        21541469
    }
```

Generated with discovered.json: 0xaea8be7dab8997ac1e362494a2f943131e35911a

# Diff at Wed, 26 Feb 2025 16:48:04 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9eb8b2d626938c85a098b11b809352a92a892736 block: 21895028
- current block number: 21931798

## Description

Withdrawal unfrozen and finalized:
- prove (https://etherscan.io/tx/0x79eda9b1db8676c0bac77e96a1eb76b27e9c4bd557019b35632f70bd7b90f90c)
- freeze (https://etherscan.io/tx/0x296cc7e2aa191bcf14b2c2f157f86e336448c696c07994b39671c89c396a9eb0)
- unfreeze (https://etherscan.io/tx/0x7b49b8bd227cd19e5e5535ca8860d3c3ce5f7c1b202b19f463a2e64903810f7d)
- finalize (https://etherscan.io/tx/0xf6ac1f315271e5db80c179889623c8fddef37c6cccc6dccdc2c1e9ea25a03347)

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Watched changes

```diff
    contract OptimismPortal (0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
+++ description: Lists all frozen withdrawals.
      values.frozenWithdrawals.0:
-        "0x5783689b654645b28b467e821b79f6d159056b605f538188905e6d41c4c66fba"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21895028 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract OptimismPortal (0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1ERC721Bridge (0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1CrossDomainMessenger (0xbB138cE37870443d5b2B02a36619D3478738E0f6) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SuperchainConfig (0xD02631b334FfDCD5674217e57fe524c44B341DD4) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract L1StandardBridge (0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

Generated with discovered.json: 0x36439fad1e3c0e0f03e1239b71c8cb3bf51d7120

# Diff at Fri, 21 Feb 2025 13:37:14 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21829713
- current block number: 21895028

## Description

Minor upgrade to allow changing the proposer, challenger and guardian by the respective role itself.

## Watched changes

```diff
    contract L2OutputOracle (0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x3703a67e457793b9a26cf1ac8548b5ea17dd768da63011587bb1af5c1f7c1d99"
+        "0xc308d0e8c98d070154567f6e8fc7c99c648506f9d557f38c98fea53c9c11a499"
      issuedPermissions.1.to:
-        "0xe5EB57C3AaedaDf90fC7924D1fb88b551039464A"
+        "0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F"
      issuedPermissions.0.to:
-        "0x854703cB4360ECe00a8C6010486997fa7d3cEF6D"
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      values.$implementation:
-        "0x2B11300E3A6eaBA8C7AF4Fae8A92589eA417D7eE"
+        "0x3131933F07dC5822ced67416F3744B2C0D0D22B2"
      values.$pastUpgrades.1:
+        ["2025-02-21T11:11:23.000Z","0x85ae39c842797b6560c6dc220ef962770829eae91b47fd766f02c9b6e5e5c7bd",["0x3131933F07dC5822ced67416F3744B2C0D0D22B2"]]
      values.$upgradeCount:
-        1
+        2
+++ severity: HIGH
      values.challenger:
-        "0x854703cB4360ECe00a8C6010486997fa7d3cEF6D"
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      values.CHALLENGER:
-        "0x854703cB4360ECe00a8C6010486997fa7d3cEF6D"
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
+++ severity: HIGH
      values.proposer:
-        "0xe5EB57C3AaedaDf90fC7924D1fb88b551039464A"
+        "0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F"
      values.PROPOSER:
-        "0xe5EB57C3AaedaDf90fC7924D1fb88b551039464A"
+        "0x7b208fCB3a6a86101EaC90Df0a0923699fb9231F"
    }
```

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.1.to:
-        "0x3fc806bAa8C15Ec8c3C9FA0c85a2B8d643053F95"
+        "0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6"
      issuedPermissions.0.to:
-        "0xa657C403b17eBB9b03fC93568b09bb7E4b7343d1"
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      values.batcherHash:
-        "0x3fc806bAa8C15Ec8c3C9FA0c85a2B8d643053F95"
+        "0xae0Fbdd7CEC6036F3364000eE6d2a60BdAbb10c6"
      values.owner:
-        "0xa657C403b17eBB9b03fC93568b09bb7E4b7343d1"
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
    }
```

```diff
    contract OptimismPortal (0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
+++ description: Lists all frozen withdrawals.
      values.frozenWithdrawals.1:
-        "0x77c7fcaac9f6db1aaa8dabe8e1cd1b1c6969c556ad076c5d1f05b22f8d95cb2b"
    }
```

```diff
    contract SuperchainConfig (0xD02631b334FfDCD5674217e57fe524c44B341DD4) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"
+        "0x280407852e66d748a811537f910566851115897f01a3de6b9cc11aebe341b900"
      values.$implementation:
-        "0xB64160864b3b092a5F482e606A17453f90d0c965"
+        "0xDA90C58e1BE0d55eA246C33CDF5Fd2Ed379c02be"
      values.$pastUpgrades.1:
+        ["2025-02-21T11:14:23.000Z","0xa6c23125cba636f52bf3aeef46e6567b9862fbcb82157c92af4f1c35321804ce",["0xDA90C58e1BE0d55eA246C33CDF5Fd2Ed379c02be"]]
      values.$upgradeCount:
-        1
+        2
    }
```

```diff
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      receivedPermissions.8:
+        {"permission":"upgrade","from":"0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"0xD02631b334FfDCD5674217e57fe524c44B341DD4","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
      receivedPermissions.6.from:
-        "0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
+        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
      receivedPermissions.6.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.5.from:
-        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
+        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      receivedPermissions.4.from:
-        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
+        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      receivedPermissions.3.from:
-        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
+        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.2.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.2.from:
-        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
+        "0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
      receivedPermissions.2.description:
+        "set and change address mappings."
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.1.from:
-        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
+        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      receivedPermissions.1.via:
-        [{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]
      receivedPermissions.1.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.0.permission:
-        "interact"
+        "challenge"
      receivedPermissions.0.from:
-        "0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
+        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.0.description:
-        "set and change address mappings."
      receivedPermissions.0.via:
-        [{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]
      severity:
+        "HIGH"
    }
```

## Source code changes

```diff
.../L2OutputOracle/L2OutputOracle.sol              | 30 ++++++++++++++++++++++
 .../SuperchainConfig/SuperchainConfig.sol          |  5 ++++
 2 files changed, 35 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21829713 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      template:
+        "opstack/SystemConfig"
    }
```

```diff
    contract L1ERC721Bridge (0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      template:
+        "opstack/L1ERC721Bridge"
      description:
+        "Used to bridge ERC-721 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0xa3607f0b7cb7ddd27383a47d9140b246a690633c

# Diff at Fri, 21 Feb 2025 09:00:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21829713
- current block number: 21829713

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21829713 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0xbB138cE37870443d5b2B02a36619D3478738E0f6) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

```diff
    contract SuperchainConfig (0xD02631b334FfDCD5674217e57fe524c44B341DD4) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

Generated with discovered.json: 0x60bdddbca822d6bd327eb3c371358fba035c25fa

# Diff at Wed, 12 Feb 2025 15:49:29 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@99b931e3c906ad8727878e6db62973bf6f794d21 block: 21665575
- current block number: 21829713

## Description

OptimismPortal upgrade: Add function to 'freeze' specific withdrawals, which prevents finalization and withdrawal.

## Watched changes

```diff
    contract OptimismPortal (0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      sourceHashes.1:
-        "0x59c5fe4b963d6487e129935b3a6f9f6340305c191ed4ed9d5623fe4dcd4b473c"
+        "0x8970317120da471aba019c65d0f23fec669b03ba35e9eceec59a50a85bb53201"
      issuedPermissions.2:
+        {"permission":"upgrade","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
      issuedPermissions.1:
+        {"permission":"interact","to":"0x7fFB604c57FAFbAeaE6587DF035a0DB032301593","description":"freeze specific withdrawals.","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.to:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
+        "0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
      issuedPermissions.0.via.0:
-        {"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}
      values.$implementation:
-        "0x84Afee7709273060212BA3223F250a1E3EaEa317"
+        "0x24331B68bea70c2b086BC883EEEA551BAF80C2BA"
      values.$pastUpgrades.1:
+        ["2025-02-12T03:13:59.000Z","0x171143120577a3f09614a4054f56a007ccc92e1ab16a0dedb844b9559872a51b",["0x24331B68bea70c2b086BC883EEEA551BAF80C2BA"]]
      values.$upgradeCount:
-        1
+        2
      values.balance:
-        "251419500001000000000"
      values.isOutputFinalized:
-        [true,true,true,true,true]
+++ description: Minimum deposit value.
      values.MIN_BRIDGE_VALUE:
-        1000000000000000
+        "0.001"
+++ description: Lists all frozen withdrawals.
      values.frozenWithdrawals:
+        ["0x5783689b654645b28b467e821b79f6d159056b605f538188905e6d41c4c66fba","0x77c7fcaac9f6db1aaa8dabe8e1cd1b1c6969c556ad076c5d1f05b22f8d95cb2b"]
      errors:
-        {"isOutputFinalized":"Processing error occurred."}
      template:
+        "opstack/OptimismPortal_soon"
      description:
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It disallows ERC20 token deposits and L1->L2 transactions that would create a contract. Withdrawals can be frozen / blacklisted by a permissioned actor. Has a MIN_BRIDGE_VALUE set to 0.001 ETH."
      fieldMeta:
+        {"MIN_BRIDGE_VALUE":{"description":"Minimum deposit value."},"frozenWithdrawals":{"description":"Lists all frozen withdrawals."}}
      usedTypes:
+        [{"typeCaster":"Undecimal","arg":{"decimals":18}}]
    }
```

## Source code changes

```diff
.../OptimismPortal/OptimismPortal.sol              | 31 +++++++++++++++++++---
 1 file changed, 27 insertions(+), 4 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21665575 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) {
    +++ description: None
      template:
-        "opstack/OptimismPortal_soon"
      description:
-        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It also disallows ERC20 token deposits. Has a MIN_BRIDGE_VALUE set to 0.001 ETH."
      issuedPermissions.1:
-        {"permission":"upgrade","to":"0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701","via":[{"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}]}
      issuedPermissions.0.permission:
-        "guard"
+        "upgrade"
      issuedPermissions.0.to:
-        "0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.0.via.0:
+        {"address":"0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"}
      values.MIN_BRIDGE_VALUE:
-        "0.001"
+        1000000000000000
      values.balance:
+        "251419500001000000000"
      values.isOutputFinalized:
+        [true,true,true,true,true]
      fieldMeta:
-        {"MIN_BRIDGE_VALUE":{"description":"Minimum deposit value."}}
      usedTypes:
-        [{"typeCaster":"Undecimal","arg":{"decimals":18}}]
      errors:
+        {"isOutputFinalized":"Processing error occurred."}
    }
```

Generated with discovered.json: 0xbbb501a0b90f5bcb1f5acc7cbdb00e4dc85f8a26

# Diff at Mon, 10 Feb 2025 19:04:48 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21665575
- current block number: 21665575

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21665575 (main branch discovery), not current.

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        true
    }
```

Generated with discovered.json: 0xc03fd57e105072e96976fe79c77c637d7db6e159

# Diff at Tue, 04 Feb 2025 12:32:46 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21665575
- current block number: 21665575

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21665575 (main branch discovery), not current.

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ProxyAdmin (0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract AddressManager (0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x3ed747cb7d3919a315383dceaecd716fcd4a6878

# Diff at Mon, 20 Jan 2025 12:05:49 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@658eb33e9afd98eac45a3037d195357115d19a86 block: 21637371
- current block number: 21665575

## Description

Upgrade of the L1StandardBridge with a one-line change: ERC20SharedDecimals = 9 (was 12).

## Watched changes

```diff
    contract L1StandardBridge (0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      sourceHashes.1:
-        "0xe2afd35e21cefc5b6eda770f7082c3916b8353d50c158a857cfc2ada89027f5b"
+        "0x31171ab8eadf4234ec9b516f45a99b4ba57e9270edb7dd669d39db328abe95eb"
      values.$implementation:
-        "0x3d20b96e5635CfCFF58c9CE66017F2240313B47C"
+        "0xE6874d09046173911A5e2bD4B4e6148dBB1B4f8A"
      values.ERC20SharedDecimals:
-        12
+        9
    }
```

## Source code changes

```diff
.../{.flat@21637371 => .flat}/L1StandardBridge/L1StandardBridge.sol     | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Generated with discovered.json: 0x74ecb7d8e4aea3ba5765a37a91c823535f5096fd

# Diff at Mon, 20 Jan 2025 11:10:09 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21637371
- current block number: 21637371

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21637371 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.1.target:
-        "0xe5EB57C3AaedaDf90fC7924D1fb88b551039464A"
      issuedPermissions.1.to:
+        "0xe5EB57C3AaedaDf90fC7924D1fb88b551039464A"
      issuedPermissions.0.target:
-        "0x854703cB4360ECe00a8C6010486997fa7d3cEF6D"
      issuedPermissions.0.to:
+        "0x854703cB4360ECe00a8C6010486997fa7d3cEF6D"
    }
```

```diff
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.1.target:
-        "0x3fc806bAa8C15Ec8c3C9FA0c85a2B8d643053F95"
      issuedPermissions.1.to:
+        "0x3fc806bAa8C15Ec8c3C9FA0c85a2B8d643053F95"
      issuedPermissions.0.target:
-        "0xa657C403b17eBB9b03fC93568b09bb7E4b7343d1"
      issuedPermissions.0.to:
+        "0xa657C403b17eBB9b03fC93568b09bb7E4b7343d1"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract OptimismPortal (0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It also disallows ERC20 token deposits. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
      issuedPermissions.1.target:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.0.target:
-        "0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
      issuedPermissions.0.to:
+        "0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
    }
```

```diff
    contract L1ERC721Bridge (0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
    }
```

```diff
    contract ProxyAdmin (0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d) {
    +++ description: None
      directlyReceivedPermissions.6.target:
-        "0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
      directlyReceivedPermissions.6.from:
+        "0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
      directlyReceivedPermissions.5.target:
-        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      directlyReceivedPermissions.5.from:
+        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      directlyReceivedPermissions.4.target:
-        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
      directlyReceivedPermissions.4.from:
+        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
      directlyReceivedPermissions.3.target:
-        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      directlyReceivedPermissions.3.from:
+        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      directlyReceivedPermissions.2.target:
-        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      directlyReceivedPermissions.2.from:
+        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      directlyReceivedPermissions.1.target:
-        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      directlyReceivedPermissions.1.from:
+        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      directlyReceivedPermissions.0.target:
-        "0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
      directlyReceivedPermissions.0.from:
+        "0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
    }
```

```diff
    contract AddressManager (0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract SuperchainConfig (0xD02631b334FfDCD5674217e57fe524c44B341DD4) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1.target:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.0.target:
-        "0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
      issuedPermissions.0.to:
+        "0x7fFB604c57FAFbAeaE6587DF035a0DB032301593"
    }
```

```diff
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701) {
    +++ description: None
      receivedPermissions.6.target:
-        "0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
      receivedPermissions.6.from:
+        "0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9"
      receivedPermissions.5.target:
-        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      receivedPermissions.5.from:
+        "0xD02631b334FfDCD5674217e57fe524c44B341DD4"
      receivedPermissions.4.target:
-        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
      receivedPermissions.4.from:
+        "0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2"
      receivedPermissions.3.target:
-        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      receivedPermissions.3.from:
+        "0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07"
      receivedPermissions.2.target:
-        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      receivedPermissions.2.from:
+        "0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8"
      receivedPermissions.1.target:
-        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.1.from:
+        "0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448"
      receivedPermissions.0.target:
-        "0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
      receivedPermissions.0.from:
+        "0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd"
      directlyReceivedPermissions.0.target:
-        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
      directlyReceivedPermissions.0.from:
+        "0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d"
    }
```

```diff
    contract L1StandardBridge (0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9) {
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
      issuedPermissions.0.target:
-        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0x9e9fe6f9db92e7647ecaa77bc7be57bb23217c32

# Diff at Thu, 16 Jan 2025 13:34:05 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 21637371

## Description

Initial discovery.

    SOON is a fairly standard OP Stack (with no proofs) with SVM as the execution environment
    all EVM addresses are changed to SOL addresses (byte32)
    ERC20 token transfers are not allowed, only ETH
    they are using EigenDA for DA with no bridge (no trace of Service Manager)


## Initial discovery

```diff
+   Status: CREATED
    contract L2OutputOracle (0x017A4D5A1F670F5a9dfEBD0F0cB25C2C44a82448)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x1E69C2522Dc139c9fC74E6ecb89373d435E70Dd8)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x5A0702C7EbbEC83802b35DB737FCcDc5fc6c5E07)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This version (originally from SOON) of the OptimismPortal is modified to support Solana addresses. It also disallows ERC20 token deposits. Has a MIN_BRIDGE_VALUE set to 0.001 ETH.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x7d34832fc0cc6ed718a993CAAb4c6CAdaE9763A2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x90b2Da5f99C0ca658067D621E3694C2Ec49C233d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0xA131FB9Ac1D86651Cf863baaE9190A787Aef56dd)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xbB138cE37870443d5b2B02a36619D3478738E0f6)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xD02631b334FfDCD5674217e57fe524c44B341DD4)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SoonMultisig (0xD686D498a67Bb96FAa4afA3b2b1Cf182f5c3A701)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xe822c3d76ac133f7d9f12c39c1BF28a797624AA9)
    +++ description: The main entry point to deposit ETH from host chain to this chain. This version (originally from SOON) is modified to support Solana addresses. It requires specifying the destination SOL address and removes support for ERC20 tokens.
```

