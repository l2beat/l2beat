Generated with discovered.json: 0x86eeb14765d6da3d03a09a2690dbcd9325843a41

# Diff at Thu, 17 Dec 2026 11:04:49 GMT:

- id: e62c8a4a
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@3b8d25022de66cba8b5d575cd61f34f130fbc4f0 block: 1797289629
- current timestamp: 1797289629

## Description

Model two-party gated upgrades on StakeWise vaults and SubVaultsRegistry proxies via each vault's VaultsRegistry owner, deriving SubVaultsRegistry's gate from its parent MetaVault. Split EthPrivVaultV3 from V5 vaults with accurate admin, validatorsManager, and fixed feePercent metadata, clarify the 0% to 1% initial fee increase exception on V5 vaults, and scope StakeWise DAO RealityModule's canActIndependently override to the StakeWise deployment.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1797289629 (main branch discovery), not current.

```diff
    contract SubVaultsRegistry_3428 (eth:0x1376D0233E70E021ecFFdcB2254519a66b8680E7) [stakewise/SubVaultsRegistry] {
    +++ description: Per-meta-vault list of sub-vaults and the curator that allocates among them. Only the meta vault's admin changes either, and adding a meta vault as a sub-vault needs the vault registry owner's acceptance.
      values.implConstructorArgs:
+        {"curatorsRegistry":"eth:0xa23F7c8d25f4503cA4cEd84d9CC2428e8745933C","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59"}
      values.keeper:
+        "eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"
+++ description: Admin of the parent meta vault.
+++ severity: HIGH
      values.metaVaultAdmin:
+        "eth:0x2685C0e39EEAAd383fB71ec3F493991d532A87ae"
      values.metaVaultImplConstructorArgs:
+        {"args":{"keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","subVaultsRegistryFactory":"eth:0xBB3aa7F8D85dB3e39aD859D8e4f295e0E8bDD647","exitingAssetsClaimDelay":"54000"}}
      values.metaVaultImplementation:
+        "eth:0x3f2B82285907b4163ad8A600a7893D50d4eF85Ed"
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
      fieldMeta.metaVaultAdmin:
+        {"severity":"HIGH","description":"Admin of the parent meta vault."}
    }
```

```diff
    contract MetaVault_1563 (eth:0x15639E82d2072Fa510E5d2b5F0db361c823bCad3) [stakewise/EthMetaVault] {
    +++ description: Vault holding shares of other vaults: deposits and exits are spread across the sub-vaults by a curator from the curators registry, the admin manages sub-vaults and curator through the vault's sub-vaults registry, and rewards, losses, exits and osToken minting pass through. Upgrades need the admin and a registry-approved implementation of the next version.
      values.implConstructorArgs:
+        {"args":{"keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","subVaultsRegistryFactory":"eth:0xBB3aa7F8D85dB3e39aD859D8e4f295e0E8bDD647","exitingAssetsClaimDelay":"54000"}}
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
    }
```

```diff
    EOA (eth:0x23c910023a65A2a18f0B5C8aD1206530D75ce0f7) {
    +++ description: None
      receivedPermissions.0.description:
-        "appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay."
+        "appoint the validators manager, fee recipient and whitelister, with no delay."
      receivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0xB266274F55e784689e97b7E363B0666d92e6305B","description":"upgrade the vault to the next implementation approved in VaultsRegistry.","role":".admin","condition":"only to a next-version implementation approved in VaultsRegistry","via":[{"address":"eth:0x9CE3027b2144e02ACD61bE66E81D48aE482A5222"}]}
    }
```

```diff
    contract Safe (eth:0x25854e2a49A6CDAeC7f0505b4179834509038549) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x663a8C9e88c5cdc565Cc4bF0b2BEC8d862D744a6","description":"appoint the key manager, deposit data manager, fee recipient and access managers, and raise the fee by at most a fifth every three days, or from 0% up to 1% initially, with no delay.","role":".admin"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xB144B3b2D2a7d82e53BC70659Be03Bcd21CD94e8","description":"appoint the key manager, deposit data manager, fee recipient and access managers, and raise the fee by at most a fifth every three days, or from 0% up to 1% initially, with no delay.","role":".admin"}
      receivedPermissions.0.condition:
+        "only to a next-version implementation approved in VaultsRegistry"
      receivedPermissions.0.description:
-        "appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay."
+        "upgrade the vault to the next implementation approved in VaultsRegistry."
      receivedPermissions.0.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.1.condition:
+        "only to a next-version implementation approved in VaultsRegistry"
      receivedPermissions.1.description:
-        "appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay."
+        "upgrade the vault to the next implementation approved in VaultsRegistry."
      receivedPermissions.1.permission:
-        "interact"
+        "upgrade"
    }
```

```diff
    contract StakeWise Operations Multisig (eth:0x2685C0e39EEAAd383fB71ec3F493991d532A87ae) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x1376D0233E70E021ecFFdcB2254519a66b8680E7","description":"add and eject sub-vaults and appoint the sub-vaults curator.","role":".metaVaultAdmin"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x15639E82d2072Fa510E5d2b5F0db361c823bCad3","description":"set the fee recipient, and raise the fee by at most a fifth every three days, or from 0% up to 1% initially, with no delay.","role":".admin"}
      receivedPermissions.0.role:
-        ".admin"
+        ".metaVaultAdmin"
      receivedPermissions.0.description:
-        "add and eject sub-vaults, appoint the curator that allocates deposits among them, set the fee recipient, raise the fee by at most a fifth every three days, and upgrade the vault to the next approved implementation, with no delay."
+        "add and eject sub-vaults and appoint the sub-vaults curator."
      receivedPermissions.0.from:
-        "eth:0x15639E82d2072Fa510E5d2b5F0db361c823bCad3"
+        "eth:0x29626C6b7F09cc2B6164e48683f453223FFA8ae4"
      receivedPermissions.1.description:
-        "add and eject sub-vaults, appoint the curator that allocates deposits among them, set the fee recipient, raise the fee by at most a fifth every three days, and upgrade the vault to the next approved implementation, with no delay."
+        "set the fee recipient, and raise the fee by at most a fifth every three days, or from 0% up to 1% initially, with no delay."
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x1376D0233E70E021ecFFdcB2254519a66b8680E7","description":"upgrade the sub-vaults registry in place when upgrading the meta vault to the next implementation approved in VaultsRegistry.","role":".metaVaultAdmin","condition":"only when upgrading the meta vault to a next-version implementation approved in VaultsRegistry"}
      receivedPermissions.6:
+        {"permission":"upgrade","from":"eth:0x15639E82d2072Fa510E5d2b5F0db361c823bCad3","description":"upgrade the vault to the next implementation approved in VaultsRegistry.","role":".admin","condition":"only to a next-version implementation approved in VaultsRegistry"}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0x29626C6b7F09cc2B6164e48683f453223FFA8ae4","description":"upgrade the sub-vaults registry in place when upgrading the meta vault to the next implementation approved in VaultsRegistry.","role":".metaVaultAdmin","condition":"only when upgrading the meta vault to a next-version implementation approved in VaultsRegistry"}
      receivedPermissions.8:
+        {"permission":"upgrade","from":"eth:0x34284C27A2304132aF751b0dEc5bBa2CF98eD039","description":"upgrade the vault to the next implementation approved in VaultsRegistry.","role":".admin","condition":"only to a next-version implementation approved in VaultsRegistry"}
    }
```

```diff
    contract SubVaultsRegistry_1563 (eth:0x29626C6b7F09cc2B6164e48683f453223FFA8ae4) [stakewise/SubVaultsRegistry] {
    +++ description: Per-meta-vault list of sub-vaults and the curator that allocates among them. Only the meta vault's admin changes either, and adding a meta vault as a sub-vault needs the vault registry owner's acceptance.
      values.implConstructorArgs:
+        {"curatorsRegistry":"eth:0xa23F7c8d25f4503cA4cEd84d9CC2428e8745933C","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59"}
      values.keeper:
+        "eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"
+++ description: Admin of the parent meta vault.
+++ severity: HIGH
      values.metaVaultAdmin:
+        "eth:0x2685C0e39EEAAd383fB71ec3F493991d532A87ae"
      values.metaVaultImplConstructorArgs:
+        {"args":{"keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","subVaultsRegistryFactory":"eth:0xBB3aa7F8D85dB3e39aD859D8e4f295e0E8bDD647","exitingAssetsClaimDelay":"54000"}}
      values.metaVaultImplementation:
+        "eth:0x3f2B82285907b4163ad8A600a7893D50d4eF85Ed"
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
      fieldMeta.metaVaultAdmin:
+        {"severity":"HIGH","description":"Admin of the parent meta vault."}
    }
```

```diff
    contract MetaVault_3428 (eth:0x34284C27A2304132aF751b0dEc5bBa2CF98eD039) [stakewise/EthMetaVault] {
    +++ description: Vault holding shares of other vaults: deposits and exits are spread across the sub-vaults by a curator from the curators registry, the admin manages sub-vaults and curator through the vault's sub-vaults registry, and rewards, losses, exits and osToken minting pass through. Upgrades need the admin and a registry-approved implementation of the next version.
      values.implConstructorArgs:
+        {"args":{"keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","subVaultsRegistryFactory":"eth:0xBB3aa7F8D85dB3e39aD859D8e4f295e0E8bDD647","exitingAssetsClaimDelay":"54000"}}
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
    }
```

```diff
    EOA (eth:0x39e00F53Be8512b02F857723534e0e63241Cbb57) {
    +++ description: None
      receivedPermissions.0.description:
-        "choose which staking keys the vault's ETH funds, subject to oracle approval, and exit or consolidate the vault's stakes."
+        "choose which staking keys the vault's ETH funds, subject to oracle approval."
    }
```

```diff
    contract EthPrivVault_47fD (eth:0x47fd7ac6C6bc73F2D419a18D0692F37Df3f48034) [stakewise/EthPrivVault] {
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      values.implConstructorArgs:
+        {"args":{"keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","validatorsRegistry":"eth:0x00000000219ab540356cBB839Cbe05303d7705Fa","validatorsWithdrawals":"eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","validatorsConsolidations":"eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","consolidationsChecker":"eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","sharedMevEscrow":"eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","depositDataRegistry":"eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","exitingAssetsClaimDelay":"0"}}
      values.keeper:
+        "eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
    }
```

```diff
    contract EthVault_4aAf (eth:0x4AafdB911085dd7703e57951279744DD713f744d) [stakewise/EthVault] {
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      values.implConstructorArgs:
+        {"args":{"keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","validatorsRegistry":"eth:0x00000000219ab540356cBB839Cbe05303d7705Fa","validatorsWithdrawals":"eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","validatorsConsolidations":"eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","consolidationsChecker":"eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","sharedMevEscrow":"eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","depositDataRegistry":"eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","exitingAssetsClaimDelay":"54000"}}
      values.keeper:
+        "eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
    }
```

```diff
    contract FoxVault (eth:0x4FEF9D741011476750A243aC70b9789a63dd47Df) [stakewise/EthFoxVault] {
    +++ description: First-generation vault with a blocklist and no osToken minting: deposits are open to anyone not barred, the keys manager publishes the root of staking keys that anyone can register with oracle approval, withdrawals return to the vault, and every harvest applies the keeper's root, minting 1500 basis points of gains (fixed at creation) to the fee recipient. Upgrades need the admin and a registry-approved implementation of the next version.
      values.implConstructorArgs:
+        {"_keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","_vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","_validatorsRegistry":"eth:0x00000000219ab540356cBB839Cbe05303d7705Fa","sharedMevEscrow":"eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","exitedAssetsClaimDelay":"86400"}
      values.keeper:
+        "eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
    }
```

```diff
    EOA (eth:0x63e7549Ea16F52Bcb0415B308F17f3FeE6415138) {
    +++ description: None
      receivedPermissions.0.description:
-        "appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay."
+        "appoint the validators manager, fee recipient and whitelister, with no delay."
      receivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0xB266274F55e784689e97b7E363B0666d92e6305B","description":"upgrade the vault to the next implementation approved in VaultsRegistry.","role":".admin","condition":"only to a next-version implementation approved in VaultsRegistry","via":[{"address":"eth:0x9CE3027b2144e02ACD61bE66E81D48aE482A5222"}]}
    }
```

```diff
    contract EthPrivVault_663a (eth:0x663a8C9e88c5cdc565Cc4bF0b2BEC8d862D744a6) [stakewise/EthPrivVault] {
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      values.implConstructorArgs:
+        {"args":{"keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","validatorsRegistry":"eth:0x00000000219ab540356cBB839Cbe05303d7705Fa","validatorsWithdrawals":"eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","validatorsConsolidations":"eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","consolidationsChecker":"eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","sharedMevEscrow":"eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","depositDataRegistry":"eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","exitingAssetsClaimDelay":"0"}}
      values.keeper:
+        "eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
    }
```

```diff
    contract Safe (eth:0x830B0c3F0b06cB0d72F3c26c449F3317Dbc230E2) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x47fd7ac6C6bc73F2D419a18D0692F37Df3f48034","description":"appoint the key manager, deposit data manager, fee recipient and access managers, and raise the fee by at most a fifth every three days, or from 0% up to 1% initially, with no delay.","role":".admin"}
      receivedPermissions.0.condition:
+        "only to a next-version implementation approved in VaultsRegistry"
      receivedPermissions.0.description:
-        "appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay."
+        "upgrade the vault to the next implementation approved in VaultsRegistry."
      receivedPermissions.0.permission:
-        "interact"
+        "upgrade"
    }
```

```diff
    contract Safe (eth:0x9136DE31D17Ce92563469a72CD9cc01F90BeCf89) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x4AafdB911085dd7703e57951279744DD713f744d","description":"appoint the key manager, deposit data manager, fee recipient and access managers, and raise the fee by at most a fifth every three days, or from 0% up to 1% initially, with no delay.","role":".admin"}
      receivedPermissions.0.condition:
+        "only to a next-version implementation approved in VaultsRegistry"
      receivedPermissions.0.description:
-        "appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay."
+        "upgrade the vault to the next implementation approved in VaultsRegistry."
      receivedPermissions.0.permission:
-        "interact"
+        "upgrade"
    }
```

```diff
    EOA (eth:0x9934cE3D368F320EFdC26c8eCe543B8C7FEF026e) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xA8cB2e35F594b308726b242136f0a8995BF19E97","description":"appoint the key manager, deposit data manager, fee recipient and access managers, and raise the fee by at most a fifth every three days, or from 0% up to 1% initially, with no delay.","role":".admin"}
      receivedPermissions.0.condition:
+        "only to a next-version implementation approved in VaultsRegistry"
      receivedPermissions.0.description:
-        "appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay."
+        "upgrade the vault to the next implementation approved in VaultsRegistry."
      receivedPermissions.0.permission:
-        "interact"
+        "upgrade"
    }
```

```diff
    contract GnosisSafe (eth:0x9CE3027b2144e02ACD61bE66E81D48aE482A5222) [GnosisSafe] {
    +++ description: None
      directlyReceivedPermissions.0.description:
-        "appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay."
+        "appoint the validators manager, fee recipient and whitelister, with no delay."
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0xB266274F55e784689e97b7E363B0666d92e6305B","description":"upgrade the vault to the next implementation approved in VaultsRegistry.","role":".admin","condition":"only to a next-version implementation approved in VaultsRegistry"}
    }
```

```diff
    EOA (eth:0xA54fBd150518B6131E15B1514466d89d08bdd54c) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xe6d8d8aC54461b1C5eD15740EEe322043F696C08","description":"appoint the key manager, deposit data manager, fee recipient and access managers, and raise the fee by at most a fifth every three days, or from 0% up to 1% initially, with no delay.","role":".admin"}
      receivedPermissions.0.condition:
+        "only to a next-version implementation approved in VaultsRegistry"
      receivedPermissions.0.description:
-        "appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay."
+        "upgrade the vault to the next implementation approved in VaultsRegistry."
      receivedPermissions.0.permission:
-        "interact"
+        "upgrade"
    }
```

```diff
    contract EthVault_A8cB (eth:0xA8cB2e35F594b308726b242136f0a8995BF19E97) [stakewise/EthVault] {
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      values.implConstructorArgs:
+        {"args":{"keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","validatorsRegistry":"eth:0x00000000219ab540356cBB839Cbe05303d7705Fa","validatorsWithdrawals":"eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","validatorsConsolidations":"eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","consolidationsChecker":"eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","sharedMevEscrow":"eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","depositDataRegistry":"eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","exitingAssetsClaimDelay":"54000"}}
      values.keeper:
+        "eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
    }
```

```diff
    contract GenesisVault (eth:0xAC0F906E433d58FA868F936E8A43230473652885) [stakewise/EthGenesisVault] {
    +++ description: Staking vault with open deposits that absorbed the StakeWise V2 pool: V2 reward-token holders migrate by burning their tokens for shares, and the V2 pool escrow that still receives the legacy stakes' withdrawals is owned by the vault and counted in its assets. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      values.implConstructorArgs:
+        {"args":{"keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","validatorsRegistry":"eth:0x00000000219ab540356cBB839Cbe05303d7705Fa","validatorsWithdrawals":"eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","validatorsConsolidations":"eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","consolidationsChecker":"eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","sharedMevEscrow":"eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","depositDataRegistry":"eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","exitingAssetsClaimDelay":"54000"},"poolEscrow":"eth:0x2296e122c1a20Fca3CAc3371357BdAd3be0dF079","rewardEthToken":"eth:0x20BC832ca081b91433ff6c17f85701B6e92486c5"}
      values.keeper:
+        "eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
    }
```

```diff
    contract EthPrivErc20Vault_ccmETH (eth:0xB144B3b2D2a7d82e53BC70659Be03Bcd21CD94e8) [stakewise/EthPrivErc20Vault] {
    +++ description: Staking vault with ERC20 shares (ccmETH) that only whitelisted accounts can deposit, send or receive. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      values.implConstructorArgs:
+        {"args":{"keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","validatorsRegistry":"eth:0x00000000219ab540356cBB839Cbe05303d7705Fa","validatorsWithdrawals":"eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","validatorsConsolidations":"eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","consolidationsChecker":"eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","sharedMevEscrow":"eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","depositDataRegistry":"eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","exitingAssetsClaimDelay":"0"}}
      values.keeper:
+        "eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
    }
```

```diff
    contract EthPrivVault_B266 (eth:0xB266274F55e784689e97b7E363B0666d92e6305B) [stakewise/EthPrivVaultV3] {
    +++ description: Staking vault that only whitelisted accounts can deposit into or mint osToken from. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      template:
-        "stakewise/EthPrivVault"
+        "stakewise/EthPrivVaultV3"
      description:
-        "Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation."
+        "Staking vault that only whitelisted accounts can deposit into or mint osToken from. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment."
      values.implConstructorArgs:
+        {"_keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","_vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","_validatorsRegistry":"eth:0x00000000219ab540356cBB839Cbe05303d7705Fa","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","sharedMevEscrow":"eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","depositDataRegistry":"eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","exitingAssetsClaimDelay":"86400"}
      values.keeper:
+        "eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
      fieldMeta.feePercent.severity:
-        "HIGH"
      fieldMeta.feePercent.description:
-        "Share of rewards minted to the fee recipient, in basis points."
+        "Share of rewards minted to the fee recipient, in basis points, fixed at creation."
    }
```

```diff
    contract EthVault_e6d8 (eth:0xe6d8d8aC54461b1C5eD15740EEe322043F696C08) [stakewise/EthVault] {
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      values.implConstructorArgs:
+        {"args":{"keeper":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","vaultsRegistry":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","validatorsRegistry":"eth:0x00000000219ab540356cBB839Cbe05303d7705Fa","validatorsWithdrawals":"eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","validatorsConsolidations":"eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","consolidationsChecker":"eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","osTokenVaultController":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","osTokenConfig":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","osTokenVaultEscrow":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","sharedMevEscrow":"eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","depositDataRegistry":"eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","exitingAssetsClaimDelay":"54000"}}
      values.keeper:
+        "eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"
      values.vaultsRegistryOwner:
+        "eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"
    }
```

```diff
    contract Genesis Vault Admin Multisig (eth:0xf330b5fE72E91d1a3782E65eED876CF3624c7802) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xAC0F906E433d58FA868F936E8A43230473652885","description":"appoint the key manager, deposit data manager, fee recipient and access managers, and raise the fee by at most a fifth every three days, or from 0% up to 1% initially, with no delay.","role":".admin"}
      receivedPermissions.0.condition:
+        "only to a next-version implementation approved in VaultsRegistry"
      receivedPermissions.0.description:
-        "appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay."
+        "upgrade the vault to the next implementation approved in VaultsRegistry."
      receivedPermissions.0.permission:
-        "interact"
+        "upgrade"
    }
```

```diff
    contract Fox Vault Admin Multisig (eth:0xFD8100AA60F851e0EB585C7c893B8Ef6A7F88788) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x4FEF9D741011476750A243aC70b9789a63dd47Df","description":"appoint the keys manager, fee recipient and blocklist manager, with no delay.","role":".admin"}
      receivedPermissions.0.condition:
+        "only to a next-version implementation approved in VaultsRegistry"
      receivedPermissions.0.description:
-        "appoint the keys manager, fee recipient and blocklist manager, and upgrade the vault to the next implementation approved by the vault registry, with no delay."
+        "upgrade the vault to the next implementation approved in VaultsRegistry."
      receivedPermissions.0.permission:
-        "interact"
+        "upgrade"
    }
```

Generated with discovered.json: 0xb1a6bdcef4005816eb3a4152abae11d3edcd98ec

# Diff at Wed, 16 Dec 2026 12:13:24 GMT:

- id: 50f91ac3
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@7152a933df17180783d6b6b2d4fbb3f2596c9870 block: 1793883886
- current timestamp: 1797289629

## Description

StakeWise DAO Multisig: all 7 members removed and replaced by the dead address `0x000000000000000000000000000000000000dEaD` at threshold 1, so no one can sign for it and the DAO now acts only through its StakeWise DAO RealityModule. The module executed [SWIP-43 "Tighten StakeWise DAO Governance Security"](https://app.stakewise.io/governance/0x5537699bc8baa8e2db1f37f8b14ee5b863f06b6a17a6480be38ebf63058eb7fa), voted on StakeWise's governance page (3,025,578 SWISE for, 0 against). The same proposal raised the RealityModule's minimum bond from 1,000,000 to 5,000,000 SWISE and its question timeout from 1d to 3d, set the cooldown to 0 and switched to question template 7. One proposal submitted before the change is still unanswered and keeps its 1d timeout.

Safe (admin of two private vaults): AllowanceModule removed.

## Watched changes

```diff
    contract StakeWise DAO Multisig (eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934) [GnosisSafe] {
    +++ description: Its only owner is the burn address, so no one can sign for it and it acts only through its module.
      values.$members.0:
-        "eth:0xC46e791d4fB1207fAB8Cb0e44889127138539c69"
      values.$members.1:
-        "eth:0x9cC9c3de8e710781983a65b90B7efEaaD2D3D7D8"
      values.$members.2:
-        "eth:0x9Aa6Db877742aD8D8c7fE209F561fbd2bE19D5F4"
      values.$members.3:
-        "eth:0x7E36F1fF26cffD6906c11Cd7Eca5f6E993Ba6CE3"
      values.$members.4:
-        "eth:0x1C86117156Ba31b5d62f02eB56bE9aC5a06610d3"
      values.$members.5:
-        "eth:0xc0c9707B552C6970f66Ab91D563Bf9b6048E9da6"
      values.$members.6:
-        "eth:0x61B01a33Aea3e827B3941Ab097778bd3FA48a332"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.$threshold:
-        4
+        1
      values.multisigThreshold:
-        "4 of 7 (57%)"
+        "1 of 1 (100%)"
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","description":"set the liquidation threshold and bonus for escrowed positions and replace the authenticator that decides which vaults may register positions.","role":".owner"},{"permission":"interact","from":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","description":"set the loan-to-value, liquidation threshold and bonus for any vault or by default, including disabling liquidations, and replace the redeemer.","role":".owner"},{"permission":"interact","from":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","description":"replace the keeper allowed to write the reward rate, which also replaces the rate ceiling, and set the fee up to 100%, the treasury and the capacity.","role":".owner"},{"permission":"interact","from":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","description":"approve or remove the vault implementations that vault admins may upgrade to, add or remove vault factories, register vaults directly, and accept a meta vault as a sub-vault of another meta vault.","role":".owner"},{"permission":"interact","from":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","description":"add and remove oracles, which can also halt every update and with it every vault exit queue by removing them below a threshold, set both signature thresholds down to one, and replace the off-chain oracle configuration.","role":".owner"},{"permission":"interact","from":"eth:0xa23F7c8d25f4503cA4cEd84d9CC2428e8745933C","description":"add and remove curators available to meta vaults.","role":".owner"},{"permission":"interact","from":"eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0","description":"invalidate any proposal before it executes, and change the arbitrator, question template, minimum bond, timeout, cooldown, expiration, avatar and target of the vote-execution module.","role":".owner"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","description":"set the liquidation threshold and bonus for escrowed positions and replace the authenticator that decides which vaults may register positions.","role":".owner"},{"permission":"interact","from":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","description":"set the loan-to-value, liquidation threshold and bonus for any vault or by default, including disabling liquidations, and replace the redeemer.","role":".owner"},{"permission":"interact","from":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","description":"replace the keeper allowed to write the reward rate, which also replaces the rate ceiling, and set the fee up to 100%, the treasury and the capacity.","role":".owner"},{"permission":"interact","from":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","description":"approve or remove the vault implementations that vault admins may upgrade to, add or remove vault factories, register vaults directly, and accept a meta vault as a sub-vault of another meta vault.","role":".owner"},{"permission":"interact","from":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","description":"add and remove oracles, which can also halt every update and with it every vault exit queue by removing them below a threshold, set both signature thresholds down to one, and replace the off-chain oracle configuration.","role":".owner"},{"permission":"interact","from":"eth:0xa23F7c8d25f4503cA4cEd84d9CC2428e8745933C","description":"add and remove curators available to meta vaults.","role":".owner"},{"permission":"interact","from":"eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0","description":"invalidate any proposal before it executes, and change the arbitrator, question template, minimum bond, timeout, cooldown, expiration, avatar and target of the vote-execution module.","role":".owner"}]
    }
```

```diff
    contract Safe (eth:0x25854e2a49A6CDAeC7f0505b4179834509038549) [GnosisSafe] {
    +++ description: None
      values.GnosisSafe_modules.0:
-        "eth:0xCFbFaC74C26F8647cBDb8c5caf80BB5b32E43134"
    }
```

```diff
    contract StakeWise DAO RealityModule (eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0) [gnosisSafeModules/RealityModule] {
    +++ description: Zodiac Reality module (SafeSnap): executes transactions from the Safe once a Reality.eth question confirming an off-chain vote resolves. A question needs a bond of at least 5,000,000 of the oracle's bond token, stays open for 3d after the last answer, can execute after a further 0s and expires 7d later.
      description:
-        "Zodiac Reality module (SafeSnap): executes transactions from the Safe once a Reality.eth question confirming an off-chain vote resolves. A question needs a bond of at least 1,000,000 of the oracle's bond token, stays open for 1d after the last answer, can execute after a further 1d and expires 7d later."
+        "Zodiac Reality module (SafeSnap): executes transactions from the Safe once a Reality.eth question confirming an off-chain vote resolves. A question needs a bond of at least 5,000,000 of the oracle's bond token, stays open for 3d after the last answer, can execute after a further 0s and expires 7d later."
+++ severity: HIGH
      values.minimumBond:
-        "1000000000000000000000000"
+        "5000000000000000000000000"
+++ severity: HIGH
      values.minimumBondFormatted:
-        "1,000,000"
+        "5,000,000"
+++ severity: HIGH
      values.questionCooldown:
-        86400
+        0
+++ severity: HIGH
      values.questionCooldownFormatted:
-        "1d"
+        "0s"
+++ severity: HIGH
      values.questionTimeout:
-        86400
+        259200
+++ severity: HIGH
      values.questionTimeoutFormatted:
-        "1d"
+        "3d"
+++ severity: MEDIUM
      values.template:
-        5
+        7
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793883886 (main branch discovery), not current.

```diff
    contract StakeWise DAO Multisig (eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934) [GnosisSafe] {
    +++ description: Its only owner is the burn address, so no one can sign for it and it acts only through its module.
      receivedPermissions.0.description:
-        "set the liquidation threshold and bonus for escrowed positions and replace the authenticator that decides which vaults may register positions, with no delay."
+        "set the liquidation threshold and bonus for escrowed positions and replace the authenticator that decides which vaults may register positions."
      receivedPermissions.1.description:
-        "set the loan-to-value, liquidation threshold and bonus for any vault or by default, including disabling liquidations, and replace the redeemer, with no delay."
+        "set the loan-to-value, liquidation threshold and bonus for any vault or by default, including disabling liquidations, and replace the redeemer."
      receivedPermissions.2.description:
-        "replace the keeper allowed to write the reward rate, which also replaces the rate ceiling, and set the fee up to 100%, the treasury and the capacity, with no delay."
+        "replace the keeper allowed to write the reward rate, which also replaces the rate ceiling, and set the fee up to 100%, the treasury and the capacity."
      receivedPermissions.3.description:
-        "approve or remove the vault implementations that vault admins may upgrade to, add or remove vault factories, register vaults directly, and accept a meta vault as a sub-vault of another meta vault, with no delay."
+        "approve or remove the vault implementations that vault admins may upgrade to, add or remove vault factories, register vaults directly, and accept a meta vault as a sub-vault of another meta vault."
      receivedPermissions.4.description:
-        "add and remove oracles, which can also halt every update and with it every vault exit queue by removing them below a threshold, set both signature thresholds down to one, and replace the off-chain oracle configuration, with no delay."
+        "add and remove oracles, which can also halt every update and with it every vault exit queue by removing them below a threshold, set both signature thresholds down to one, and replace the off-chain oracle configuration."
      receivedPermissions.5.description:
-        "add and remove curators available to meta vaults, with no delay."
+        "add and remove curators available to meta vaults."
      receivedPermissions.6.description:
-        "invalidate any proposal before it executes, and change the arbitrator, question template, minimum bond, timeout, cooldown, expiration, avatar and target of the vote-execution module, with no delay."
+        "invalidate any proposal before it executes, and change the arbitrator, question template, minimum bond, timeout, cooldown, expiration, avatar and target of the vote-execution module."
      description:
+        "Its only owner is the burn address, so no one can sign for it and it acts only through its module."
    }
```

```diff
    contract StakeWise DAO RealityModule (eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0) [gnosisSafeModules/RealityModule] {
    +++ description: Zodiac Reality module (SafeSnap): executes transactions from the Safe once a Reality.eth question confirming an off-chain vote resolves. A question needs a bond of at least 1,000,000 of the oracle's bond token, stays open for 1d after the last answer, can execute after a further 1d and expires 7d later.
      receivedPermissions.0.description:
-        "set the liquidation threshold and bonus for escrowed positions and replace the authenticator that decides which vaults may register positions, with no delay."
+        "set the liquidation threshold and bonus for escrowed positions and replace the authenticator that decides which vaults may register positions."
      receivedPermissions.1.description:
-        "set the loan-to-value, liquidation threshold and bonus for any vault or by default, including disabling liquidations, and replace the redeemer, with no delay."
+        "set the loan-to-value, liquidation threshold and bonus for any vault or by default, including disabling liquidations, and replace the redeemer."
      receivedPermissions.2.description:
-        "replace the keeper allowed to write the reward rate, which also replaces the rate ceiling, and set the fee up to 100%, the treasury and the capacity, with no delay."
+        "replace the keeper allowed to write the reward rate, which also replaces the rate ceiling, and set the fee up to 100%, the treasury and the capacity."
      receivedPermissions.3.description:
-        "approve or remove the vault implementations that vault admins may upgrade to, add or remove vault factories, register vaults directly, and accept a meta vault as a sub-vault of another meta vault, with no delay."
+        "approve or remove the vault implementations that vault admins may upgrade to, add or remove vault factories, register vaults directly, and accept a meta vault as a sub-vault of another meta vault."
      receivedPermissions.4.description:
-        "add and remove oracles, which can also halt every update and with it every vault exit queue by removing them below a threshold, set both signature thresholds down to one, and replace the off-chain oracle configuration, with no delay."
+        "add and remove oracles, which can also halt every update and with it every vault exit queue by removing them below a threshold, set both signature thresholds down to one, and replace the off-chain oracle configuration."
      receivedPermissions.5.description:
-        "add and remove curators available to meta vaults, with no delay."
+        "add and remove curators available to meta vaults."
      receivedPermissions.6.description:
-        "invalidate any proposal before it executes, and change the arbitrator, question template, minimum bond, timeout, cooldown, expiration, avatar and target of the vote-execution module, with no delay."
+        "invalidate any proposal before it executes, and change the arbitrator, question template, minimum bond, timeout, cooldown, expiration, avatar and target of the vote-execution module."
    }
```

Generated with discovered.json: 0x67a896d756154d716a1382050f0b8a1de8c39ff4

# Diff at Mon, 14 Dec 2026 17:53:20 GMT:

- id: 645efc03
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1793883886
- current timestamp: 1793883886

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793883886 (main branch discovery), not current.

```diff
    contract OsTokenVaultEscrow (eth:0x09e84205DF7c68907e619D07aFD90143c5763605) [stakewise/OsTokenVaultEscrow] {
    +++ description: Holds the osToken position of a staker who enters a vault's exit queue with osToken still minted, until the exited assets are claimed. Escrowed positions can be liquidated above the escrow's own threshold or redeemed by the redeemer.
      values.$bytecodeAddresses:
+        ["eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306"]
    }
```

```diff
    contract SubVaultsRegistry_3428 (eth:0x1376D0233E70E021ecFFdcB2254519a66b8680E7) [stakewise/SubVaultsRegistry] {
    +++ description: Per-meta-vault list of sub-vaults and the curator that allocates among them. Only the meta vault's admin changes either, and adding a meta vault as a sub-vault needs the vault registry owner's acceptance.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x43677C04822631eA9E0Fb5De34C84166aD241C0d","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","eth:0xa23F7c8d25f4503cA4cEd84d9CC2428e8745933C"]
    }
```

```diff
    contract StakeWise DAO Multisig (eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract MetaVault_1563 (eth:0x15639E82d2072Fa510E5d2b5F0db361c823bCad3) [stakewise/EthMetaVault] {
    +++ description: Vault holding shares of other vaults: deposits and exits are spread across the sub-vaults by a curator from the curators registry, the admin manages sub-vaults and curator through the vault's sub-vaults registry, and rewards, losses, exits and osToken minting pass through. Upgrades need the admin and a registry-approved implementation of the next version.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x09e84205DF7c68907e619D07aFD90143c5763605","eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x3f2B82285907b4163ad8A600a7893D50d4eF85Ed","eth:0x723399c5a3503a53aF1BDF89BDa7d6d1025cAB97","eth:0xBB3aa7F8D85dB3e39aD859D8e4f295e0E8bDD647","eth:0xb3cE222b28fDA660c1375246A179d2aCCe4A0F74"]
    }
```

```diff
    contract PrivErc20VaultFactory (eth:0x1831834dC4Bf88B9d9183015e1285B105Ec2FdC9) [stakewise/VaultFactory] {
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
      values.$bytecodeAddresses:
+        ["eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x52f109E42B4f762b361e67a30CE07615F981677E"]
    }
```

```diff
    contract OwnMevEscrow (eth:0x1d80A09B60f4A65dfb8Dd3035b1812DCa95FFfe4) [stakewise/OwnMevEscrow] {
    +++ description: Execution-layer reward receiver of a single vault. Only that vault can harvest the balance.
      values.$bytecodeAddresses:
+        ["eth:0xe6d8d8aC54461b1C5eD15740EEe322043F696C08"]
    }
```

```diff
    contract OwnMevEscrow (eth:0x2577609ab927EF4a2Cee449e36cFe156c5aA43B8) [stakewise/OwnMevEscrow] {
    +++ description: Execution-layer reward receiver of a single vault. Only that vault can harvest the balance.
      values.$bytecodeAddresses:
+        ["eth:0x4FEF9D741011476750A243aC70b9789a63dd47Df"]
    }
```

```diff
    contract Safe (eth:0x25854e2a49A6CDAeC7f0505b4179834509038549) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract StakeWise Operations Multisig (eth:0x2685C0e39EEAAd383fB71ec3F493991d532A87ae) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OsTokenConfig (eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59) [stakewise/OsTokenConfig] {
    +++ description: Collateral parameters for minting osToken against vault shares (loan-to-value, liquidation threshold and bonus, 1e18 = 100%), as a default and per-vault overrides. A threshold of 2^64-1 disables liquidations for that vault. Also names the redeemer allowed to burn osToken positions.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SubVaultsRegistry_1563 (eth:0x29626C6b7F09cc2B6164e48683f453223FFA8ae4) [stakewise/SubVaultsRegistry] {
    +++ description: Per-meta-vault list of sub-vaults and the curator that allocates among them. Only the meta vault's admin changes either, and adding a meta vault as a sub-vault needs the vault registry owner's acceptance.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x43677C04822631eA9E0Fb5De34C84166aD241C0d","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","eth:0xa23F7c8d25f4503cA4cEd84d9CC2428e8745933C"]
    }
```

```diff
    contract OsTokenVaultController (eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306) [stakewise/OsTokenVaultController] {
    +++ description: Share accounting behind the osToken. Registered vaults on an approved implementation mint, and registered vaults burn. Total assets grow at the reward rate written by the keeper, 500 basis points of each increment go to the treasury, and the exchange rate is total assets over total shares. Minting is capped at 20,000,000 units of total assets.
      values.$bytecodeAddresses:
+        ["eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38"]
    }
```

```diff
    contract MetaVault_3428 (eth:0x34284C27A2304132aF751b0dEc5bBa2CF98eD039) [stakewise/EthMetaVault] {
    +++ description: Vault holding shares of other vaults: deposits and exits are spread across the sub-vaults by a curator from the curators registry, the admin manages sub-vaults and curator through the vault's sub-vaults registry, and rewards, losses, exits and osToken minting pass through. Upgrades need the admin and a registry-approved implementation of the next version.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x09e84205DF7c68907e619D07aFD90143c5763605","eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x3f2B82285907b4163ad8A600a7893D50d4eF85Ed","eth:0x723399c5a3503a53aF1BDF89BDa7d6d1025cAB97","eth:0xBB3aa7F8D85dB3e39aD859D8e4f295e0E8bDD647","eth:0xb3cE222b28fDA660c1375246A179d2aCCe4A0F74"]
    }
```

```diff
    contract BlocklistErc20VaultFactory (eth:0x39c6eef5f955bcC280966504bc5c82F2394Fa368) [stakewise/VaultFactory] {
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
      values.$bytecodeAddresses:
+        ["eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0xd70f1ca0Ff6E4944BCEd43972500D9cFb22A1578"]
    }
```

```diff
    contract VaultsRegistry (eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E) [stakewise/VaultsRegistry] {
    +++ description: List of vaults, approved vault implementations and factories. Registered factories add the vaults they create. A vault admin can only upgrade to an approved implementation of the next version, and only vaults on an approved implementation can mint osToken.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PrivMetaVaultFactory (eth:0x42427acFf6DdC93f73Fcb53d1a03AA26A292bA1A) [stakewise/VaultFactory] {
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
      values.$bytecodeAddresses:
+        ["eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0xeBF52C2d940F46f2dbFB4982447D15cf589711AD"]
    }
```

```diff
    contract EthPrivVault_47fD (eth:0x47fd7ac6C6bc73F2D419a18D0692F37Df3f48034) [stakewise/EthPrivVault] {
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","eth:0x09e84205DF7c68907e619D07aFD90143c5763605","eth:0x2319ace2793561520Fb600dA1C4B09a660A4ADb5","eth:0x26314bD892ceA77e2731EbBFb7C47Af0BDcFE773","eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","eth:0x723399c5a3503a53aF1BDF89BDa7d6d1025cAB97","eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","eth:0xb3cE222b28fDA660c1375246A179d2aCCe4A0F74","eth:0xd2037CA73ed58B3f97f471Ade4384ac52ee7BEcc"]
    }
```

```diff
    contract SharedMevEscrow (eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86) [stakewise/SharedMevEscrow] {
    +++ description: Smoothing pool for the execution-layer rewards of vaults that opted into it at creation. The oracles attribute its balance in the rewards root and each registered vault pulls its share during a harvest.
      values.$bytecodeAddresses:
+        ["eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E"]
    }
```

```diff
    contract EthVault_4aAf (eth:0x4AafdB911085dd7703e57951279744DD713f744d) [stakewise/EthVault] {
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","eth:0x09e84205DF7c68907e619D07aFD90143c5763605","eth:0x2319ace2793561520Fb600dA1C4B09a660A4ADb5","eth:0x26314bD892ceA77e2731EbBFb7C47Af0BDcFE773","eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","eth:0x723399c5a3503a53aF1BDF89BDa7d6d1025cAB97","eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","eth:0x927A83c679A5e1a6435D6BfaEF7F20D4db23e2cC","eth:0xb3cE222b28fDA660c1375246A179d2aCCe4A0F74"]
    }
```

```diff
    contract PrivVaultFactory (eth:0x4C958642F1CD735F13aed02A4FB015153edDf8Fd) [stakewise/VaultFactory] {
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
      values.$bytecodeAddresses:
+        ["eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0xd2037CA73ed58B3f97f471Ade4384ac52ee7BEcc"]
    }
```

```diff
    contract FoxVault (eth:0x4FEF9D741011476750A243aC70b9789a63dd47Df) [stakewise/EthFoxVault] {
    +++ description: First-generation vault with a blocklist and no osToken minting: deposits are open to anyone not barred, the keys manager publishes the root of staking keys that anyone can register with oracle approval, withdrawals return to the vault, and every harvest applies the keeper's root, minting 1500 basis points of gains (fixed at creation) to the fee recipient. Upgrades need the admin and a registry-approved implementation of the next version.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","eth:0xAEaE7d602b537b2065f3dA05DCCE754fB23A968d"]
    }
```

```diff
    contract RealityETH (eth:0x5b7dD1E86623548AF054A4985F7fc8Ccbb554E2c) [stakewise/RealityETH] {
    +++ description: Reality.eth v3 crowd-sourced oracle. Anyone answers a question by posting a bond at least double the previous one, and an answer stands once the timeout passes without a higher bond, or when the arbitrator rules.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract BlocklistVaultFactory (eth:0x608d8Ca6916b96edf63Dd429e62Fe1366ae6f3B5) [stakewise/VaultFactory] {
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
      values.$bytecodeAddresses:
+        ["eth:0x068Ce8F13EB9Ce282c6ce243a2832F2de9aB3016","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E"]
    }
```

```diff
    contract EthPrivVault_663a (eth:0x663a8C9e88c5cdc565Cc4bF0b2BEC8d862D744a6) [stakewise/EthPrivVault] {
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","eth:0x09e84205DF7c68907e619D07aFD90143c5763605","eth:0x2319ace2793561520Fb600dA1C4B09a660A4ADb5","eth:0x26314bD892ceA77e2731EbBFb7C47Af0BDcFE773","eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","eth:0x723399c5a3503a53aF1BDF89BDa7d6d1025cAB97","eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","eth:0xb3cE222b28fDA660c1375246A179d2aCCe4A0F74","eth:0xd2037CA73ed58B3f97f471Ade4384ac52ee7BEcc"]
    }
```

```diff
    contract Keeper (eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5) [stakewise/Keeper] {
    +++ description: Entry point of the oracle committee: stores the Merkle root of per-vault cumulative rewards that vaults harvest and forwards the osToken reward rate to the vault controller, given 6 of 11 oracle signatures, at least 12h since the previous update and a rate at or below a ceiling fixed at deployment. Staking key registrations, exit signatures and consolidations need 6 oracle signatures over the exact keys.
      values.$bytecodeAddresses:
+        ["eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5"]
    }
```

```diff
    contract DepositDataRegistry (eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e) [stakewise/DepositDataRegistry] {
    +++ description: Default key manager for vaults that publish a Merkle root of deposit data: a per-vault deposit data manager sets the root and anyone can register the next keys in it, subject to oracle approval in the keeper.
      values.$bytecodeAddresses:
+        ["eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E"]
    }
```

```diff
    contract VaultFactory (eth:0x7A8cbBf690084E43De778173cfAcf7313c9122DD) [stakewise/VaultFactory] {
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
      values.$bytecodeAddresses:
+        ["eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x927A83c679A5e1a6435D6BfaEF7F20D4db23e2cC"]
    }
```

```diff
    contract PriceFeed (eth:0x8023518b2192FB5384DAdc596765B3dD1cdFe471) [stakewise/PriceFeed] {
    +++ description: Chainlink-compatible osETH/ETH feed returning the vault controller's exchange rate, with no admin and no staleness check.
      values.$bytecodeAddresses:
+        ["eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306"]
    }
```

```diff
    contract Safe (eth:0x830B0c3F0b06cB0d72F3c26c449F3317Dbc230E2) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract RealityETH_ERC20 (eth:0x867092A32bC16816F12Fb326EfF7A2865E1ec138) [stakewise/RealityETH] {
    +++ description: Reality.eth v3 crowd-sourced oracle. Anyone answers a question by posting a bond at least double the previous one, and an answer stands once the timeout passes without a higher bond, or when the arbitrator rules.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PrivErc20MetaVaultFactory (eth:0x8f347eb308707DC1FA1acCF3ea889CF554b6B8A5) [stakewise/VaultFactory] {
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
      values.$bytecodeAddresses:
+        ["eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x70E1238e3eb4bda45C0E93e114bD5C7d9c512126"]
    }
```

```diff
    contract Safe (eth:0x9136DE31D17Ce92563469a72CD9cc01F90BeCf89) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Erc20VaultFactory (eth:0x97795DA27138BD8d79204D37F3A2e80fA4d30488) [stakewise/VaultFactory] {
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
      values.$bytecodeAddresses:
+        ["eth:0x36F3584391023A566fC1394a6Aa5FF2975a8aBf7","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E"]
    }
```

```diff
    contract GnosisSafe (eth:0x9CE3027b2144e02ACD61bE66E81D48aE482A5222) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract GnosisSafe (eth:0x9e83c6Bf5540f4296D8532e79636993e9eAeD338) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OsTokenRedeemer (eth:0x9Fc8C7F3C1ff6d0DF39EcB5870884d59777Ea2Bb) [stakewise/OsTokenRedeemer] {
    +++ description: Exit queue for osToken holders, processed in batches at least 12h apart and funded by redeeming osToken positions listed in a Merkle root the owner publishes. Anyone can also buy queued osToken with the underlying asset at the protocol rate. Where a redemption fee exists, the vault controller's owner sets it within the deployed ceiling.
      values.$bytecodeAddresses:
+        ["eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x723399c5a3503a53aF1BDF89BDa7d6d1025cAB97","eth:0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38"]
    }
```

```diff
    contract CuratorsRegistry (eth:0xa23F7c8d25f4503cA4cEd84d9CC2428e8745933C) [stakewise/CuratorsRegistry] {
    +++ description: List of curators that meta vaults may appoint to allocate deposits and exits across their sub-vaults.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract EthVault_A8cB (eth:0xA8cB2e35F594b308726b242136f0a8995BF19E97) [stakewise/EthVault] {
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","eth:0x09e84205DF7c68907e619D07aFD90143c5763605","eth:0x2319ace2793561520Fb600dA1C4B09a660A4ADb5","eth:0x26314bD892ceA77e2731EbBFb7C47Af0BDcFE773","eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","eth:0x723399c5a3503a53aF1BDF89BDa7d6d1025cAB97","eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","eth:0x927A83c679A5e1a6435D6BfaEF7F20D4db23e2cC","eth:0xb3cE222b28fDA660c1375246A179d2aCCe4A0F74"]
    }
```

```diff
    contract GenesisVault (eth:0xAC0F906E433d58FA868F936E8A43230473652885) [stakewise/EthGenesisVault] {
    +++ description: Staking vault with open deposits that absorbed the StakeWise V2 pool: V2 reward-token holders migrate by burning their tokens for shares, and the V2 pool escrow that still receives the legacy stakes' withdrawals is owned by the vault and counted in its assets. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","eth:0x09e84205DF7c68907e619D07aFD90143c5763605","eth:0x20BC832ca081b91433ff6c17f85701B6e92486c5","eth:0x2296e122c1a20Fca3CAc3371357BdAd3be0dF079","eth:0x2319ace2793561520Fb600dA1C4B09a660A4ADb5","eth:0x26314bD892ceA77e2731EbBFb7C47Af0BDcFE773","eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","eth:0x723399c5a3503a53aF1BDF89BDa7d6d1025cAB97","eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","eth:0xb3cE222b28fDA660c1375246A179d2aCCe4A0F74","eth:0xf113BfD6423291b1dD2cA76f897bFf54456e7c88"]
    }
```

```diff
    contract OwnMevEscrow (eth:0xB013b4F660108E16514245543f52eA6398202507) [stakewise/OwnMevEscrow] {
    +++ description: Execution-layer reward receiver of a single vault. Only that vault can harvest the balance.
      values.$bytecodeAddresses:
+        ["eth:0xA8cB2e35F594b308726b242136f0a8995BF19E97"]
    }
```

```diff
    contract EthPrivErc20Vault_ccmETH (eth:0xB144B3b2D2a7d82e53BC70659Be03Bcd21CD94e8) [stakewise/EthPrivErc20Vault] {
    +++ description: Staking vault with ERC20 shares (ccmETH) that only whitelisted accounts can deposit, send or receive. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","eth:0x09e84205DF7c68907e619D07aFD90143c5763605","eth:0x2319ace2793561520Fb600dA1C4B09a660A4ADb5","eth:0x26314bD892ceA77e2731EbBFb7C47Af0BDcFE773","eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","eth:0x52f109E42B4f762b361e67a30CE07615F981677E","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","eth:0x723399c5a3503a53aF1BDF89BDa7d6d1025cAB97","eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","eth:0xb3cE222b28fDA660c1375246A179d2aCCe4A0F74"]
    }
```

```diff
    contract EthPrivVault_B266 (eth:0xB266274F55e784689e97b7E363B0666d92e6305B) [stakewise/EthPrivVault] {
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x09e84205DF7c68907e619D07aFD90143c5763605","eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","eth:0xfe076029B7D46fbe2ad4B9CBf377aA10B309e560"]
    }
```

```diff
    contract StakeWise DAO RealityModule (eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0) [gnosisSafeModules/RealityModule] {
    +++ description: Zodiac Reality module (SafeSnap): executes transactions from the Safe once a Reality.eth question confirming an off-chain vote resolves. A question needs a bond of at least 1,000,000 of the oracle's bond token, stays open for 1d after the last answer, can execute after a further 1d and expires 7d later.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RetiredOsTokenRedeemer (eth:0xc43A7b16A7a167c0318390Cba16787C11e9e1FD0) [stakewise/OsTokenRedeemer] {
    +++ description: Previous osToken redeemer. Vaults accept redemptions only from the redeemer named in the collateral config, so this contract can no longer redeem positions. Any osToken still queued in it is paid out only when someone buys it with the underlying asset.
      values.$bytecodeAddresses:
+        ["eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x723399c5a3503a53aF1BDF89BDa7d6d1025cAB97","eth:0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38"]
    }
```

```diff
    contract Erc20MetaVaultFactory (eth:0xCd191DfDF52ae7aa2B1AD7B4a6A9D4d4FFB837B5) [stakewise/VaultFactory] {
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
      values.$bytecodeAddresses:
+        ["eth:0x3F2c0a621369fc54f6DeEC6C9534e980fd2E98d5","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E"]
    }
```

```diff
    contract MetaVaultFactory (eth:0xE51eE4200510498d5964627B25FE7D4685CB858c) [stakewise/VaultFactory] {
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
      values.$bytecodeAddresses:
+        ["eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x3f2B82285907b4163ad8A600a7893D50d4eF85Ed"]
    }
```

```diff
    contract EthVault_e6d8 (eth:0xe6d8d8aC54461b1C5eD15740EEe322043F696C08) [stakewise/EthVault] {
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x00000961Ef480Eb55e80D19ad83579A64c007002","eth:0x0000BBdDc7CE488642fb579F8B00f3a590007251","eth:0x033E5BaE5bdc459CBb7d388b41a9d62020Be810F","eth:0x09e84205DF7c68907e619D07aFD90143c5763605","eth:0x2319ace2793561520Fb600dA1C4B09a660A4ADb5","eth:0x26314bD892ceA77e2731EbBFb7C47Af0BDcFE773","eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86","eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","eth:0x723399c5a3503a53aF1BDF89BDa7d6d1025cAB97","eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e","eth:0x927A83c679A5e1a6435D6BfaEF7F20D4db23e2cC","eth:0xb3cE222b28fDA660c1375246A179d2aCCe4A0F74"]
    }
```

```diff
    contract OsTokenFlashLoans (eth:0xeBe12d858E55DDc5FC5A8153dC3e117824fbf5d2) [stakewise/OsTokenFlashLoans] {
    +++ description: Flash loans of the osToken: mints up to a fixed amount to the borrower and burns it back within the same transaction through its minter right. No admin.
      values.$bytecodeAddresses:
+        ["eth:0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38"]
    }
```

```diff
    contract osETH (eth:0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38) [stakewise/OsToken] {
    +++ description: ERC20 liquid staking token (osETH). Minted and burned by the vault controller and by the registered controllers. Ownership is renounced, so that set is frozen, and there is no pause, blacklist or upgrade.
      values.$bytecodeAddresses:
+        ["eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","eth:0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38"]
    }
```

```diff
    contract Genesis Vault Admin Multisig (eth:0xf330b5fE72E91d1a3782E65eED876CF3624c7802) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Fox Vault Admin Multisig (eth:0xFD8100AA60F851e0EB585C7c893B8Ef6A7F88788) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x148ee47bebf3c1bbf3730999da8bbb7df05e90ca

# Diff at Mon, 07 Dec 2026 10:12:04 GMT:

- id: 69037b0e
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1793883886
- current timestamp: 1793883886

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793883886 (main branch discovery), not current.

```diff
    contract OsTokenVaultEscrow (eth:0x09e84205DF7c68907e619D07aFD90143c5763605) [stakewise/OsTokenVaultEscrow] {
    +++ description: Holds the osToken position of a staker who enters a vault's exit queue with osToken still minted, until the exited assets are claimed. Escrowed positions can be liquidated above the escrow's own threshold or redeemed by the redeemer.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract StakeWise DAO Multisig (eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Safe (eth:0x25854e2a49A6CDAeC7f0505b4179834509038549) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract StakeWise Operations Multisig (eth:0x2685C0e39EEAAd383fB71ec3F493991d532A87ae) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract FoxVault (eth:0x4FEF9D741011476750A243aC70b9789a63dd47Df) [stakewise/EthFoxVault] {
    +++ description: First-generation vault with a blocklist and no osToken minting: deposits are open to anyone not barred, the keys manager publishes the root of staking keys that anyone can register with oracle approval, withdrawals return to the vault, and every harvest applies the keeper's root, minting 1500 basis points of gains (fixed at creation) to the fee recipient. Upgrades need the admin and a registry-approved implementation of the next version.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Keeper (eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5) [stakewise/Keeper] {
    +++ description: Entry point of the oracle committee: stores the Merkle root of per-vault cumulative rewards that vaults harvest and forwards the osToken reward rate to the vault controller, given 6 of 11 oracle signatures, at least 12h since the previous update and a rate at or below a ceiling fixed at deployment. Staking key registrations, exit signatures and consolidations need 6 oracle signatures over the exact keys.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Safe (eth:0x830B0c3F0b06cB0d72F3c26c449F3317Dbc230E2) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Safe (eth:0x9136DE31D17Ce92563469a72CD9cc01F90BeCf89) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract GnosisSafe (eth:0x9CE3027b2144e02ACD61bE66E81D48aE482A5222) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract GnosisSafe (eth:0x9e83c6Bf5540f4296D8532e79636993e9eAeD338) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract EthPrivErc20Vault_ccmETH (eth:0xB144B3b2D2a7d82e53BC70659Be03Bcd21CD94e8) [stakewise/EthPrivErc20Vault] {
    +++ description: Staking vault with ERC20 shares (ccmETH) that only whitelisted accounts can deposit, send or receive. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract EthPrivVault_B266 (eth:0xB266274F55e784689e97b7E363B0666d92e6305B) [stakewise/EthPrivVault] {
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract osETH (eth:0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38) [stakewise/OsToken] {
    +++ description: ERC20 liquid staking token (osETH). Minted and burned by the vault controller and by the registered controllers. Ownership is renounced, so that set is frozen, and there is no pause, blacklist or upgrade.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Genesis Vault Admin Multisig (eth:0xf330b5fE72E91d1a3782E65eED876CF3624c7802) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Fox Vault Admin Multisig (eth:0xFD8100AA60F851e0EB585C7c893B8Ef6A7F88788) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0xa1b0a5307785393a83543262a580a64e12aa00bb

# Diff at Wed, 02 Dec 2026 09:18:28 GMT:

- id: a4b4367f
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@6bac0aec45e5c9becf8d39b72957a714c419afac block: 1793883886
- current timestamp: 1793883886

## Description

Zodiac modules deployed as EIP-1167 clones now report their implementation, so its code is discovered too.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793883886 (main branch discovery), not current.

```diff
    contract StakeWise DAO RealityModule (eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0) [gnosisSafeModules/RealityModule] {
    +++ description: Zodiac Reality module (SafeSnap): executes transactions from the Safe once a Reality.eth question confirming an off-chain vote resolves. A question needs a bond of at least 1,000,000 of the oracle's bond token, stays open for 1d after the last answer, can execute after a further 1d and expires 7d later.
      sourceHashes.0:
+        "0xe5daccf7be0ae7b50a7b7e887d1eb442fff2fb6123b46fa0bb560a05edb0dfdf"
      values.$implementation:
+        "eth:0x6f628F0c3A3Ff75c39CF310901f10d79692Ed889"
      implementationNames.eth:0x6f628F0c3A3Ff75c39CF310901f10d79692Ed889:
+        "RealityModuleERC20"
    }
```

Generated with discovered.json: 0x0dbfbb15957a71e061e071349e2bea7c834a3664

# Diff at Thu, 12 Nov 2026 11:58:15 GMT:

- id: 8df4016b
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- current timestamp: 1793883886

## Description

Initial discovery of StakeWise V3 (osETH): the vault registry, the Keeper and its oracle set, the osETH token and its flash-loan minter, vault controller, collateral config, the current and the retired redeemer, vault escrow, the shared MEV escrow, the deposit data registry, the ten vault factories, the eleven largest vaults (nine with at least 5,000 ETH plus the two nested meta vaults that anchor the osETH rate) with their admins and key managers, and the DAO Safe with its SafeSnap Reality module. The legacy V2 contracts beyond the Genesis vault's migration path, vault fee recipients, three unverified own-MEV escrows and the approved-implementation list are not crawled.

## Initial discovery

```diff
+   Status: CREATED
    contract OsTokenVaultEscrow (eth:0x09e84205DF7c68907e619D07aFD90143c5763605) [stakewise/OsTokenVaultEscrow]
    +++ description: Holds the osToken position of a staker who enters a vault's exit queue with osToken still minted, until the exited assets are claimed. Escrowed positions can be liquidated above the escrow's own threshold or redeemed by the redeemer.
```

```diff
+   Status: CREATED
    contract SubVaultsRegistry_3428 (eth:0x1376D0233E70E021ecFFdcB2254519a66b8680E7) [stakewise/SubVaultsRegistry]
    +++ description: Per-meta-vault list of sub-vaults and the curator that allocates among them. Only the meta vault's admin changes either, and adding a meta vault as a sub-vault needs the vault registry owner's acceptance.
```

```diff
+   Status: CREATED
    contract StakeWise DAO Multisig (eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract MetaVault_1563 (eth:0x15639E82d2072Fa510E5d2b5F0db361c823bCad3) [stakewise/EthMetaVault]
    +++ description: Vault holding shares of other vaults: deposits and exits are spread across the sub-vaults by a curator from the curators registry, the admin manages sub-vaults and curator through the vault's sub-vaults registry, and rewards, losses, exits and osToken minting pass through. Upgrades need the admin and a registry-approved implementation of the next version.
```

```diff
+   Status: CREATED
    EOA (eth:0x1578eD833D986c1188D1a998aA5FEcD418beF5da)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PrivErc20VaultFactory (eth:0x1831834dC4Bf88B9d9183015e1285B105Ec2FdC9) [stakewise/VaultFactory]
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
```

```diff
+   Status: CREATED
    contract OwnMevEscrow (eth:0x1d80A09B60f4A65dfb8Dd3035b1812DCa95FFfe4) [stakewise/OwnMevEscrow]
    +++ description: Execution-layer reward receiver of a single vault. Only that vault can harvest the balance.
```

```diff
+   Status: CREATED
    EOA (eth:0x2421F532abfE33A3AAc7DF2D4b4C8C84A164A653)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OwnMevEscrow (eth:0x2577609ab927EF4a2Cee449e36cFe156c5aA43B8) [stakewise/OwnMevEscrow]
    +++ description: Execution-layer reward receiver of a single vault. Only that vault can harvest the balance.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x25854e2a49A6CDAeC7f0505b4179834509038549) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakeWise Operations Multisig (eth:0x2685C0e39EEAAd383fB71ec3F493991d532A87ae) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract OsTokenConfig (eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59) [stakewise/OsTokenConfig]
    +++ description: Collateral parameters for minting osToken against vault shares (loan-to-value, liquidation threshold and bonus, 1e18 = 100%), as a default and per-vault overrides. A threshold of 2^64-1 disables liquidations for that vault. Also names the redeemer allowed to burn osToken positions.
```

```diff
+   Status: CREATED
    contract SubVaultsRegistry_1563 (eth:0x29626C6b7F09cc2B6164e48683f453223FFA8ae4) [stakewise/SubVaultsRegistry]
    +++ description: Per-meta-vault list of sub-vaults and the curator that allocates among them. Only the meta vault's admin changes either, and adding a meta vault as a sub-vault needs the vault registry owner's acceptance.
```

```diff
+   Status: CREATED
    contract OsTokenVaultController (eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306) [stakewise/OsTokenVaultController]
    +++ description: Share accounting behind the osToken. Registered vaults on an approved implementation mint, and registered vaults burn. Total assets grow at the reward rate written by the keeper, 500 basis points of each increment go to the treasury, and the exchange rate is total assets over total shares. Minting is capped at 20,000,000 units of total assets.
```

```diff
+   Status: CREATED
    contract MetaVault_3428 (eth:0x34284C27A2304132aF751b0dEc5bBa2CF98eD039) [stakewise/EthMetaVault]
    +++ description: Vault holding shares of other vaults: deposits and exits are spread across the sub-vaults by a curator from the curators registry, the admin manages sub-vaults and curator through the vault's sub-vaults registry, and rewards, losses, exits and osToken minting pass through. Upgrades need the admin and a registry-approved implementation of the next version.
```

```diff
+   Status: CREATED
    contract BlocklistErc20VaultFactory (eth:0x39c6eef5f955bcC280966504bc5c82F2394Fa368) [stakewise/VaultFactory]
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
```

```diff
+   Status: CREATED
    contract VaultsRegistry (eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E) [stakewise/VaultsRegistry]
    +++ description: List of vaults, approved vault implementations and factories. Registered factories add the vaults they create. A vault admin can only upgrade to an approved implementation of the next version, and only vaults on an approved implementation can mint osToken.
```

```diff
+   Status: CREATED
    contract PrivMetaVaultFactory (eth:0x42427acFf6DdC93f73Fcb53d1a03AA26A292bA1A) [stakewise/VaultFactory]
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
```

```diff
+   Status: CREATED
    contract EthPrivVault_47fD (eth:0x47fd7ac6C6bc73F2D419a18D0692F37Df3f48034) [stakewise/EthPrivVault]
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
```

```diff
+   Status: CREATED
    contract SharedMevEscrow (eth:0x48319f97E5Da1233c21c48b80097c0FB7a20Ff86) [stakewise/SharedMevEscrow]
    +++ description: Smoothing pool for the execution-layer rewards of vaults that opted into it at creation. The oracles attribute its balance in the rewards root and each registered vault pulls its share during a harvest.
```

```diff
+   Status: CREATED
    contract EthVault_4aAf (eth:0x4AafdB911085dd7703e57951279744DD713f744d) [stakewise/EthVault]
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
```

```diff
+   Status: CREATED
    contract PrivVaultFactory (eth:0x4C958642F1CD735F13aed02A4FB015153edDf8Fd) [stakewise/VaultFactory]
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
```

```diff
+   Status: CREATED
    contract FoxVault (eth:0x4FEF9D741011476750A243aC70b9789a63dd47Df) [stakewise/EthFoxVault]
    +++ description: First-generation vault with a blocklist and no osToken minting: deposits are open to anyone not barred, the keys manager publishes the root of staking keys that anyone can register with oracle approval, withdrawals return to the vault, and every harvest applies the keeper's root, minting 1500 basis points of gains (fixed at creation) to the fee recipient. Upgrades need the admin and a registry-approved implementation of the next version.
```

```diff
+   Status: CREATED
    contract RealityETH (eth:0x5b7dD1E86623548AF054A4985F7fc8Ccbb554E2c) [stakewise/RealityETH]
    +++ description: Reality.eth v3 crowd-sourced oracle. Anyone answers a question by posting a bond at least double the previous one, and an answer stands once the timeout passes without a higher bond, or when the arbitrator rules.
```

```diff
+   Status: CREATED
    contract BlocklistVaultFactory (eth:0x608d8Ca6916b96edf63Dd429e62Fe1366ae6f3B5) [stakewise/VaultFactory]
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
```

```diff
+   Status: CREATED
    contract EthPrivVault_663a (eth:0x663a8C9e88c5cdc565Cc4bF0b2BEC8d862D744a6) [stakewise/EthPrivVault]
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
```

```diff
+   Status: CREATED
    contract Keeper (eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5) [stakewise/Keeper]
    +++ description: Entry point of the oracle committee: stores the Merkle root of per-vault cumulative rewards that vaults harvest and forwards the osToken reward rate to the vault controller, given 6 of 11 oracle signatures, at least 12h since the previous update and a rate at or below a ceiling fixed at deployment. Staking key registrations, exit signatures and consolidations need 6 oracle signatures over the exact keys.
```

```diff
+   Status: CREATED
    contract DepositDataRegistry (eth:0x75AB6DdCe07556639333d3Df1eaa684F5735223e) [stakewise/DepositDataRegistry]
    +++ description: Default key manager for vaults that publish a Merkle root of deposit data: a per-vault deposit data manager sets the root and anyone can register the next keys in it, subject to oracle approval in the keeper.
```

```diff
+   Status: CREATED
    contract VaultFactory (eth:0x7A8cbBf690084E43De778173cfAcf7313c9122DD) [stakewise/VaultFactory]
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
```

```diff
+   Status: CREATED
    contract PriceFeed (eth:0x8023518b2192FB5384DAdc596765B3dD1cdFe471) [stakewise/PriceFeed]
    +++ description: Chainlink-compatible osETH/ETH feed returning the vault controller's exchange rate, with no admin and no staleness check.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x830B0c3F0b06cB0d72F3c26c449F3317Dbc230E2) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract RealityETH_ERC20 (eth:0x867092A32bC16816F12Fb326EfF7A2865E1ec138) [stakewise/RealityETH]
    +++ description: Reality.eth v3 crowd-sourced oracle. Anyone answers a question by posting a bond at least double the previous one, and an answer stands once the timeout passes without a higher bond, or when the arbitrator rules.
```

```diff
+   Status: CREATED
    contract PrivErc20MetaVaultFactory (eth:0x8f347eb308707DC1FA1acCF3ea889CF554b6B8A5) [stakewise/VaultFactory]
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x9136DE31D17Ce92563469a72CD9cc01F90BeCf89) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Erc20VaultFactory (eth:0x97795DA27138BD8d79204D37F3A2e80fA4d30488) [stakewise/VaultFactory]
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
```

```diff
+   Status: CREATED
    contract GnosisSafe (eth:0x9CE3027b2144e02ACD61bE66E81D48aE482A5222) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract GnosisSafe (eth:0x9e83c6Bf5540f4296D8532e79636993e9eAeD338) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract OsTokenRedeemer (eth:0x9Fc8C7F3C1ff6d0DF39EcB5870884d59777Ea2Bb) [stakewise/OsTokenRedeemer]
    +++ description: Exit queue for osToken holders, processed in batches at least 12h apart and funded by redeeming osToken positions listed in a Merkle root the owner publishes. Anyone can also buy queued osToken with the underlying asset at the protocol rate. Where a redemption fee exists, the vault controller's owner sets it within the deployed ceiling.
```

```diff
+   Status: CREATED
    contract CuratorsRegistry (eth:0xa23F7c8d25f4503cA4cEd84d9CC2428e8745933C) [stakewise/CuratorsRegistry]
    +++ description: List of curators that meta vaults may appoint to allocate deposits and exits across their sub-vaults.
```

```diff
+   Status: CREATED
    contract EthVault_A8cB (eth:0xA8cB2e35F594b308726b242136f0a8995BF19E97) [stakewise/EthVault]
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
```

```diff
+   Status: CREATED
    contract GenesisVault (eth:0xAC0F906E433d58FA868F936E8A43230473652885) [stakewise/EthGenesisVault]
    +++ description: Staking vault with open deposits that absorbed the StakeWise V2 pool: V2 reward-token holders migrate by burning their tokens for shares, and the V2 pool escrow that still receives the legacy stakes' withdrawals is owned by the vault and counted in its assets. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
```

```diff
+   Status: CREATED
    contract OwnMevEscrow (eth:0xB013b4F660108E16514245543f52eA6398202507) [stakewise/OwnMevEscrow]
    +++ description: Execution-layer reward receiver of a single vault. Only that vault can harvest the balance.
```

```diff
+   Status: CREATED
    contract EthPrivErc20Vault_ccmETH (eth:0xB144B3b2D2a7d82e53BC70659Be03Bcd21CD94e8) [stakewise/EthPrivErc20Vault]
    +++ description: Staking vault with ERC20 shares (ccmETH) that only whitelisted accounts can deposit, send or receive. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
```

```diff
+   Status: CREATED
    contract EthPrivVault_B266 (eth:0xB266274F55e784689e97b7E363B0666d92e6305B) [stakewise/EthPrivVault]
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
```

```diff
+   Status: CREATED
    contract StakeWise DAO RealityModule (eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0) [gnosisSafeModules/RealityModule]
    +++ description: Zodiac Reality module (SafeSnap): executes transactions from the Safe once a Reality.eth question confirming an off-chain vote resolves. A question needs a bond of at least 1,000,000 of the oracle's bond token, stays open for 1d after the last answer, can execute after a further 1d and expires 7d later.
```

```diff
+   Status: CREATED
    contract RetiredOsTokenRedeemer (eth:0xc43A7b16A7a167c0318390Cba16787C11e9e1FD0) [stakewise/OsTokenRedeemer]
    +++ description: Previous osToken redeemer. Vaults accept redemptions only from the redeemer named in the collateral config, so this contract can no longer redeem positions. Any osToken still queued in it is paid out only when someone buys it with the underlying asset.
```

```diff
+   Status: CREATED
    contract Erc20MetaVaultFactory (eth:0xCd191DfDF52ae7aa2B1AD7B4a6A9D4d4FFB837B5) [stakewise/VaultFactory]
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
```

```diff
+   Status: CREATED
    contract MetaVaultFactory (eth:0xE51eE4200510498d5964627B25FE7D4685CB858c) [stakewise/VaultFactory]
    +++ description: Open factory: anyone deploys a vault of this type as a proxy on the current implementation, registers it in the vault registry and becomes its admin.
```

```diff
+   Status: CREATED
    contract EthVault_e6d8 (eth:0xe6d8d8aC54461b1C5eD15740EEe322043F696C08) [stakewise/EthVault]
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
```

```diff
+   Status: CREATED
    contract OsTokenFlashLoans (eth:0xeBe12d858E55DDc5FC5A8153dC3e117824fbf5d2) [stakewise/OsTokenFlashLoans]
    +++ description: Flash loans of the osToken: mints up to a fixed amount to the borrower and burns it back within the same transaction through its minter right. No admin.
```

```diff
+   Status: CREATED
    contract osETH (eth:0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38) [stakewise/OsToken]
    +++ description: ERC20 liquid staking token (osETH). Minted and burned by the vault controller and by the registered controllers. Ownership is renounced, so that set is frozen, and there is no pause, blacklist or upgrade.
```

```diff
+   Status: CREATED
    contract Genesis Vault Admin Multisig (eth:0xf330b5fE72E91d1a3782E65eED876CF3624c7802) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Fox Vault Admin Multisig (eth:0xFD8100AA60F851e0EB585C7c893B8Ef6A7F88788) [GnosisSafe]
    +++ description: None
```
