Generated with discovered.json: 0xbaa3cfddb53581114207799c86823f1faaee36d3

# Diff at Thu, 03 Dec 2026 13:04:40 GMT:

- id: 83e7686b
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@4c3c48fc5436e7a5f4cd55c28d37825518a5f00a block: 1793883886
- current timestamp: 1793883886

## Description

Remodel permissions with fail-closed Clingo rules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793883886 (main branch discovery), not current.

```diff
    contract SubVaultsRegistry_3428 (eth:0x1376D0233E70E021ecFFdcB2254519a66b8680E7) [stakewise/SubVaultsRegistry] {
    +++ description: Per-meta-vault list of sub-vaults and the curator that allocates among them. Only the meta vault's admin changes either, and adding a meta vault as a sub-vault needs the vault registry owner's acceptance.
      unknownControl:
+        {"unaccountedFields":["getSubVaults","metaVault","subVaultsCurator"]}
    }
```

```diff
    contract MetaVault_1563 (eth:0x15639E82d2072Fa510E5d2b5F0db361c823bCad3) [stakewise/EthMetaVault] {
    +++ description: Vault holding shares of other vaults: deposits and exits are spread across the sub-vaults by a curator from the curators registry, the admin manages sub-vaults and curator through the vault's sub-vaults registry, and rewards, losses, exits and osToken minting pass through. Upgrades need the admin and a registry-approved implementation of the next version.
      unknownControl:
+        {"unaccountedFields":["feeRecipient","subVaultsRegistry"]}
    }
```

```diff
    contract SubVaultsRegistry_1563 (eth:0x29626C6b7F09cc2B6164e48683f453223FFA8ae4) [stakewise/SubVaultsRegistry] {
    +++ description: Per-meta-vault list of sub-vaults and the curator that allocates among them. Only the meta vault's admin changes either, and adding a meta vault as a sub-vault needs the vault registry owner's acceptance.
      unknownControl:
+        {"unaccountedFields":["getSubVaults","metaVault","subVaultsCurator"]}
    }
```

```diff
    contract MetaVault_3428 (eth:0x34284C27A2304132aF751b0dEc5bBa2CF98eD039) [stakewise/EthMetaVault] {
    +++ description: Vault holding shares of other vaults: deposits and exits are spread across the sub-vaults by a curator from the curators registry, the admin manages sub-vaults and curator through the vault's sub-vaults registry, and rewards, losses, exits and osToken minting pass through. Upgrades need the admin and a registry-approved implementation of the next version.
      unknownControl:
+        {"unaccountedFields":["feeRecipient","subVaultsRegistry"]}
    }
```

```diff
    contract EthPrivVault_47fD (eth:0x47fd7ac6C6bc73F2D419a18D0692F37Df3f48034) [stakewise/EthPrivVault] {
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      unknownControl:
+        {"unaccountedFields":["feeRecipient","mevEscrow"]}
    }
```

```diff
    contract EthVault_4aAf (eth:0x4AafdB911085dd7703e57951279744DD713f744d) [stakewise/EthVault] {
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      unknownControl:
+        {"unaccountedFields":["feeRecipient","mevEscrow"]}
    }
```

```diff
    contract FoxVault (eth:0x4FEF9D741011476750A243aC70b9789a63dd47Df) [stakewise/EthFoxVault] {
    +++ description: First-generation vault with a blocklist and no osToken minting: deposits are open to anyone not barred, the keys manager publishes the root of staking keys that anyone can register with oracle approval, withdrawals return to the vault, and every harvest applies the keeper's root, minting 1500 basis points of gains (fixed at creation) to the fee recipient. Upgrades need the admin and a registry-approved implementation of the next version.
      unknownControl:
+        {"unaccountedFields":["feeRecipient","mevEscrow"]}
    }
```

```diff
    contract EthPrivVault_663a (eth:0x663a8C9e88c5cdc565Cc4bF0b2BEC8d862D744a6) [stakewise/EthPrivVault] {
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      unknownControl:
+        {"unaccountedFields":["feeRecipient","mevEscrow"]}
    }
```

```diff
    contract EthVault_A8cB (eth:0xA8cB2e35F594b308726b242136f0a8995BF19E97) [stakewise/EthVault] {
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      unknownControl:
+        {"unaccountedFields":["feeRecipient","mevEscrow"]}
    }
```

```diff
    contract GenesisVault (eth:0xAC0F906E433d58FA868F936E8A43230473652885) [stakewise/EthGenesisVault] {
    +++ description: Staking vault with open deposits that absorbed the StakeWise V2 pool: V2 reward-token holders migrate by burning their tokens for shares, and the V2 pool escrow that still receives the legacy stakes' withdrawals is owned by the vault and counted in its assets. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      unknownControl:
+        {"unaccountedFields":["feeRecipient","mevEscrow"]}
    }
```

```diff
    contract EthPrivErc20Vault_ccmETH (eth:0xB144B3b2D2a7d82e53BC70659Be03Bcd21CD94e8) [stakewise/EthPrivErc20Vault] {
    +++ description: Staking vault with ERC20 shares (ccmETH) that only whitelisted accounts can deposit, send or receive. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      unknownControl:
+        {"unaccountedFields":["feeRecipient","mevEscrow"]}
    }
```

```diff
    contract EthPrivVault_B266 (eth:0xB266274F55e784689e97b7E363B0666d92e6305B) [stakewise/EthPrivVault] {
    +++ description: Staking vault that only whitelisted accounts can deposit into. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after any claim delay set by its implementation.
      unknownControl:
+        {"unaccountedFields":["feeRecipient","mevEscrow"]}
    }
```

```diff
    contract StakeWise DAO RealityModule (eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0) [gnosisSafeModules/RealityModule] {
    +++ description: Zodiac Reality module (SafeSnap): executes transactions from the Safe once a Reality.eth question confirming an off-chain vote resolves. A question needs a bond of at least 1,000,000 of the oracle's bond token, stays open for 1d after the last answer, can execute after a further 1d and expires 7d later.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","description":"set the liquidation threshold and bonus for escrowed positions and replace the authenticator that decides which vaults may register positions, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"}]},{"permission":"interact","from":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","description":"set the loan-to-value, liquidation threshold and bonus for any vault or by default, including disabling liquidations, and replace the redeemer, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"}]},{"permission":"interact","from":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","description":"replace the keeper allowed to write the reward rate, which also replaces the rate ceiling, and set the fee up to 100%, the treasury and the capacity, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"}]},{"permission":"interact","from":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","description":"approve or remove the vault implementations that vault admins may upgrade to, add or remove vault factories, register vaults directly, and accept a meta vault as a sub-vault of another meta vault, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"}]},{"permission":"interact","from":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","description":"add and remove oracles, which can also halt every update and with it every vault exit queue by removing them below a threshold, set both signature thresholds down to one, and replace the off-chain oracle configuration, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"}]},{"permission":"interact","from":"eth:0xa23F7c8d25f4503cA4cEd84d9CC2428e8745933C","description":"add and remove curators available to meta vaults, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"}]},{"permission":"interact","from":"eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0","description":"invalidate any proposal before it executes, and change the arbitrator, question template, minimum bond, timeout, cooldown, expiration, avatar and target of the vote-execution module, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"}]}]
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["ZodiacModule_avatar","ZodiacModule_target","avatar","oracle","questionArbitrator","target"],"receivedPermissions":[{"permission":"interact","from":"eth:0x09e84205DF7c68907e619D07aFD90143c5763605","description":"set the liquidation threshold and bonus for escrowed positions and replace the authenticator that decides which vaults may register positions, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"},{"address":"eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0"}]},{"permission":"interact","from":"eth:0x287d1e2A8dE183A8bf8f2b09Fa1340fBd766eb59","description":"set the loan-to-value, liquidation threshold and bonus for any vault or by default, including disabling liquidations, and replace the redeemer, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"},{"address":"eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0"}]},{"permission":"interact","from":"eth:0x2A261e60FB14586B474C208b1B7AC6D0f5000306","description":"replace the keeper allowed to write the reward rate, which also replaces the rate ceiling, and set the fee up to 100%, the treasury and the capacity, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"},{"address":"eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0"}]},{"permission":"interact","from":"eth:0x3a0008a588772446f6e656133C2D5029CC4FC20E","description":"approve or remove the vault implementations that vault admins may upgrade to, add or remove vault factories, register vaults directly, and accept a meta vault as a sub-vault of another meta vault, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"},{"address":"eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0"}]},{"permission":"interact","from":"eth:0x6B5815467da09DaA7DC83Db21c9239d98Bb487b5","description":"add and remove oracles, which can also halt every update and with it every vault exit queue by removing them below a threshold, set both signature thresholds down to one, and replace the off-chain oracle configuration, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"},{"address":"eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0"}]},{"permission":"interact","from":"eth:0xa23F7c8d25f4503cA4cEd84d9CC2428e8745933C","description":"add and remove curators available to meta vaults, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"},{"address":"eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0"}]},{"permission":"interact","from":"eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0","description":"invalidate any proposal before it executes, and change the arbitrator, question template, minimum bond, timeout, cooldown, expiration, avatar and target of the vote-execution module, with no delay.","role":".owner","via":[{"address":"eth:0x144a98cb1CdBb23610501fE6108858D9B7D24934"},{"address":"eth:0xB5cF5363c3e766e64B37b2fB9554bFE8D48ED1A0"}]}]}
    }
```

```diff
    contract EthVault_e6d8 (eth:0xe6d8d8aC54461b1C5eD15740EEe322043F696C08) [stakewise/EthVault] {
    +++ description: Staking vault with open deposits. Validators it registers withdraw to the vault, its shares can back osToken, and each harvest applies the vault's reward or loss from the keeper's root and pays the exit queue from spare assets, claimable after a delay fixed at deployment.
      unknownControl:
+        {"unaccountedFields":["feeRecipient","mevEscrow"]}
    }
```

```diff
    contract OsTokenFlashLoans (eth:0xeBe12d858E55DDc5FC5A8153dC3e117824fbf5d2) [stakewise/OsTokenFlashLoans] {
    +++ description: Flash loans of the osToken: mints up to a fixed amount to the borrower and burns it back within the same transaction through its minter right. No admin.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38","description":"mint and burn the token for any address.","role":".controllers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38","description":"mint and burn the token for any address.","role":".controllers"}]
      unknownControl:
+        {"reasons":["unmodelled"],"receivedPermissions":[{"permission":"interact","from":"eth:0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38","description":"mint and burn the token for any address.","role":".controllers","via":[{"address":"eth:0xeBe12d858E55DDc5FC5A8153dC3e117824fbf5d2"}]}]}
    }
```

```diff
    external contract (eth:0xCFbFaC74C26F8647cBDb8c5caf80BB5b32E43134) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x663a8C9e88c5cdc565Cc4bF0b2BEC8d862D744a6","description":"appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay.","role":".admin","via":[{"address":"eth:0x25854e2a49A6CDAeC7f0505b4179834509038549"}]},{"permission":"interact","from":"eth:0xB144B3b2D2a7d82e53BC70659Be03Bcd21CD94e8","description":"appoint the key manager, deposit data manager, fee recipient and access managers, raise the fee by at most a fifth every three days, and upgrade the vault to the next registry-approved implementation, with no delay.","role":".admin","via":[{"address":"eth:0x25854e2a49A6CDAeC7f0505b4179834509038549"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x25854e2a49A6CDAeC7f0505b4179834509038549","role":".GnosisSafe_modules"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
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
