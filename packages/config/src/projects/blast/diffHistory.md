Generated with discovered.json: 0x199719ee996e24a702857478feef9a8d2d9373d3

# Diff at Mon, 14 Dec 2026 17:52:43 GMT:

- id: a60bbb4d
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1793803409
- current timestamp: 1793803409

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793803409 (main branch discovery), not current.

```diff
    contract DSRYieldProvider (eth:0x0733F618118bF420b6b604c969498ecf143681a8) [N/A] {
    +++ description: Yield Provider for DAI investing DAI into the MakerDAO DSR.
      values.$bytecodeAddresses:
+        ["eth:0x373238337Bfe1146fb49989fc222523f83081dDb","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xa230285d5683C74935aD14c446e137c8c8828438"]
    }
```

```diff
    contract OptimismPortal (eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0x30b71034b73B30B634B2103932b6B0b4B73232b9","eth:0x6E8836F050A315611208A5CD7e228701563D09c5","eth:0xbf9ad762DBaE603BC8FC79DFD3Fb26f2b9740E87","eth:0xc207Fa4b17cA710BA53F06fEFF56ca9d315915B7"]
    }
```

```diff
    contract BlastExit2 (eth:0x23eA8c6ACEb5673BBd712137cE2Aa33db36CB513) [blast/BlastExit] {
    +++ description: Merkle claim contract that pays out ETH and DAI. A user, or a redeemer approved for that user, claims once against a root of balances set by the authority.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xBd905D3d62f5D72ab18c4c2D3eDCfE549CBeA46D"]
    }
```

```diff
    contract ProxyAdmin (eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1BlastBridge (eth:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) [N/A] {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x0d8F240C4cA40C4E4D2c8CeCAc840e8dE408Aa89","eth:0x4300000000000000000000000000000000000005"]
    }
```

```diff
    contract LidoYieldProvider (eth:0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db) [N/A] {
    +++ description: Yield Provider for ETH investing ETH into stETH.
      values.$bytecodeAddresses:
+        ["eth:0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db","eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1","eth:0x98078db053902644191f93988341E31289E1C8FE","eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84"]
    }
```

```diff
    contract BlastMultisig 1 (eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SystemConfig (eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract LaunchBridge (eth:0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x0bD88b59D580549285f0A207Db5F06bf24a8e561","eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0x373238337Bfe1146fb49989fc222523f83081dDb","eth:0x89B78CfA322F6C5dE0aBcEecab66Aee45393cC5A","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract BlastMultisig 2 (eth:0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1StandardBridge (eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x6B916DcCa661d23794e78509723A6f4348564847) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x33b29031b0b71036b4B73a1030B73210313AB937"]
    }
```

```diff
    contract L2OutputOracle (eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ETHYieldManager (eth:0x98078db053902644191f93988341E31289E1C8FE) [N/A] {
    +++ description: Contract managing Yield Providers for ETH.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract BlastExit (eth:0x9D31771458B421C7EA8A06CB8D12663E91617869) [blast/BlastExit] {
    +++ description: Merkle claim contract that pays out ETH and DAI. A user, or a redeemer approved for that user, claims once against a root of balances set by the authority.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0xC0ed1264c60540591D3D9fe224c7b957d24F69df"]
    }
```

```diff
    contract USDYieldManager (eth:0xa230285d5683C74935aD14c446e137c8c8828438) [N/A] {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x0A59649758aa4d66E25f08Dd01271e891fe52199","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0x6B175474e89094C44da98b954EEdeAC495271D0e","eth:0x89B78CfA322F6C5dE0aBcEecab66Aee45393cC5A","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xDAc17f958d2ee523a2206206994597C13d831eC6","eth:0xa0b86991c6218B36C1d19d4a2E9EB0Ce3606eB47","eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract L1ERC721Bridge (eth:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract AddressManager (eth:0xE064B565Cf2A312a3e66Fe4118890583727380C0) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x28375009a95d4b061ab5a0b3f05010c13f25b1c2

# Diff at Wed, 04 Nov 2026 15:19:03 GMT:

- id: 8a65e7f7
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@314cc03cc4ab30a27af0a163e966f35b69ed7ff0 block: 1791966825
- current timestamp: 1793803409

## Description

OptimismPortal: paused.
L1BlastBridge: upgraded; its ETH and ERC20 deposit functions revert after L1 block 26298276 (2026-10-29).
ETHYieldManager and USDYieldManager: upgraded; new `withdrawFunds` lets the owner send any amount of ETH or tokens to any address.
BlastMultisig 1: threshold 3/5 → 2/5.
BlastExit and BlastExit2: added to discovery; shutdown claim contracts holding the funds withdrawn from the yield managers, with BlastMultisig 1 as authority.

## Watched changes

```diff
    contract OptimismPortal (eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
+++ severity: MEDIUM
      values.paused:
-        false
+        true
    }
```

```diff
    contract BlastExit2 (eth:0x23eA8c6ACEb5673BBd712137cE2Aa33db36CB513) [blast/BlastExit] {
    +++ description: Merkle claim contract that pays out ETH and DAI. A user, or a redeemer approved for that user, claims once against a root of balances set by the authority.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "blast/BlastExit"
      sourceHashes:
+        ["0x5d5be4899b381a760f67129f9b207a2a06866a3ce03792b093825eaceb64a3c8","0x0a02cf40e3095fd3fa8301811da5b24c2c4de75548e8294f33faf0e8e6ab063a"]
      description:
+        "Merkle claim contract that pays out ETH and DAI. A user, or a redeemer approved for that user, claims once against a root of balances set by the authority."
      deployerAddress:
+        "eth:0x32BB93599Eb77eD5d3A357d3898fcF8200f5b2E9"
      sinceTimestamp:
+        1793675279
      sinceBlock:
+        26331479
      values:
+        {"$admin":"eth:0x0000000000000000000000000000000000000000","$implementation":"eth:0xBd905D3d62f5D72ab18c4c2D3eDCfE549CBeA46D","$pastUpgrades":[["2026-11-03T03:07:59.000Z","0x448c08150fd23d7ca3e2e7955ca62d4d7d6bb50dbd4ffa5a2cf5bad3979264bc",["eth:0x8b8B4bF2020b29872d374CAf8d078354d3DFC880"]],["2026-11-03T03:08:35.000Z","0xd2c105fc4ad8d6244eeac2150626f751dbf3248ab750612cd45bfa06ec0c8c2d",["eth:0xBd905D3d62f5D72ab18c4c2D3eDCfE549CBeA46D"]]],"$upgradeCount":2,"authority":"eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","DAI":"eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","paused":false,"UPGRADE_INTERFACE_VERSION":"5.0.0"}
      implementationNames:
+        {"eth:0x23eA8c6ACEb5673BBd712137cE2Aa33db36CB513":"ERC1967Proxy","eth:0xBd905D3d62f5D72ab18c4c2D3eDCfE549CBeA46D":"BlastExit"}
    }
```

```diff
    contract L1BlastBridge (eth:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) [N/A] {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      sourceHashes.1:
-        "0x2de77137c7520591ce7be53e8fdff330d246d95d6713af63b93c30d6188df3c1"
+        "0xd60c5c590b884d3f4f0577a2f6666baeefbdfcc317e2aba4749d5d388bd2c279"
      values.$implementation:
-        "eth:0x7A2075519Dd9598b62075FD397aF0Dd34b14619a"
+        "eth:0xC245b4994cd229ad6Ab7B464205d71bfe85a96b7"
      values.DEPOSIT_CUTOFF_BLOCK:
+        26298276
      implementationNames.eth:0x7A2075519Dd9598b62075FD397aF0Dd34b14619a:
-        "L1BlastBridge"
      implementationNames.eth:0xC245b4994cd229ad6Ab7B464205d71bfe85a96b7:
+        "L1BlastBridge"
    }
```

```diff
    contract BlastMultisig 1 (eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) [GnosisSafe] {
    +++ description: None
      values.$threshold:
-        3
+        2
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "2 of 5 (40%)"
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x23eA8c6ACEb5673BBd712137cE2Aa33db36CB513","description":"set the Merkle roots of claimable balances, approve redeemers for any user (who then receive that user's claim), pause claims and transfer or give up the authority.","role":".authority"}
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0x9D31771458B421C7EA8A06CB8D12663E91617869","description":"set the Merkle roots of claimable balances, approve redeemers for any user (who then receive that user's claim), pause claims and transfer or give up the authority.","role":".authority"}
      receivedPermissions.9:
+        {"permission":"upgrade","from":"eth:0x23eA8c6ACEb5673BBd712137cE2Aa33db36CB513","description":"upgrade the contract (UUPS).","role":".authority"}
      receivedPermissions.17:
+        {"permission":"upgrade","from":"eth:0x9D31771458B421C7EA8A06CB8D12663E91617869","description":"upgrade the contract (UUPS).","role":".authority"}
    }
```

```diff
    contract ETHYieldManager (eth:0x98078db053902644191f93988341E31289E1C8FE) [N/A] {
    +++ description: Contract managing Yield Providers for ETH.
      sourceHashes.1:
-        "0xb87f66cb0d382c418fb77d2ac7850660f016f0817764937c3d267c8f4eda3088"
+        "0x7fc9f40b99aca9703746db2c15109f5208bd6bf266a4249e43d916868091bace"
      values.$implementation:
-        "eth:0xf2F6148327B3020610FCa26E094D9A5cc4689525"
+        "eth:0x7B646deC285dA35AD81C6e330435b1f92D8799AB"
      implementationNames.eth:0xf2F6148327B3020610FCa26E094D9A5cc4689525:
-        "ETHYieldManager"
      implementationNames.eth:0x7B646deC285dA35AD81C6e330435b1f92D8799AB:
+        "ETHYieldManager"
    }
```

```diff
    contract BlastExit (eth:0x9D31771458B421C7EA8A06CB8D12663E91617869) [blast/BlastExit] {
    +++ description: Merkle claim contract that pays out ETH and DAI. A user, or a redeemer approved for that user, claims once against a root of balances set by the authority.
      type:
-        "EOA"
+        "Contract"
      proxyType:
-        "EOA"
+        "EIP1967 proxy"
      template:
+        "blast/BlastExit"
      sourceHashes:
+        ["0x5d5be4899b381a760f67129f9b207a2a06866a3ce03792b093825eaceb64a3c8","0x0a02cf40e3095fd3fa8301811da5b24c2c4de75548e8294f33faf0e8e6ab063a"]
      description:
+        "Merkle claim contract that pays out ETH and DAI. A user, or a redeemer approved for that user, claims once against a root of balances set by the authority."
      deployerAddress:
+        "eth:0x32BB93599Eb77eD5d3A357d3898fcF8200f5b2E9"
      sinceTimestamp:
+        1793400635
      sinceBlock:
+        26308673
      values:
+        {"$admin":"eth:0x0000000000000000000000000000000000000000","$implementation":"eth:0xC0ed1264c60540591D3D9fe224c7b957d24F69df","$pastUpgrades":[["2026-10-30T22:50:35.000Z","0x18c8b568f4e82fe43e09c674892cd4310fce2208e6ee2208eb65177a0b92e562",["eth:0x556e323EDA06e37393B019F044457832B7b3786b"]],["2026-10-30T23:02:59.000Z","0xb91392d2b4123fcf5850cff9fb8336b1177f95341b03e35853d32d708823f562",["eth:0xbAAC0CeA4915a61B194124C09B50A2A44b727C54"]],["2026-10-30T23:40:59.000Z","0x6318712b87a1db3ec976c41807a77c1913dcd1fd4c9259645546b70f46151200",["eth:0x27D04309350eD79D03441a746d5A7563BF8f755e"]],["2026-10-31T00:00:35.000Z","0x73ddd4db61f5adff0bff6b488f9696fc7a1597aaa9f0113af119e0e09dd1b5a4",["eth:0xB5983040A5639c92A71fcA0845bF6a9b898386e7"]],["2026-10-31T00:31:35.000Z","0x27d128c0ee4cce17fff4037a60624a1ef223d100bcc4ab072e17d8683dfee9cc",["eth:0xC0ed1264c60540591D3D9fe224c7b957d24F69df"]]],"$upgradeCount":5,"authority":"eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","DAI":"eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","paused":false,"UPGRADE_INTERFACE_VERSION":"5.0.0"}
      implementationNames:
+        {"eth:0x9D31771458B421C7EA8A06CB8D12663E91617869":"ERC1967Proxy","eth:0xC0ed1264c60540591D3D9fe224c7b957d24F69df":"BlastExit"}
    }
```

```diff
    contract USDYieldManager (eth:0xa230285d5683C74935aD14c446e137c8c8828438) [N/A] {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      sourceHashes.1:
-        "0x956934682bbb4fe0586d036110d75b514aac8f9dc5c5aa1958fe59d2d023d69f"
+        "0x5301073ef907295441e06a95bb25caecdd13e1b257e854941b63355c05b8443d"
      values.$implementation:
-        "eth:0xeCDdf748A60E23609c07af6CA3856744B139B911"
+        "eth:0x697751527e199b9C2C350D68fBA840558cFfC52a"
      implementationNames.eth:0xeCDdf748A60E23609c07af6CA3856744B139B911:
-        "USDYieldManager"
      implementationNames.eth:0x697751527e199b9C2C350D68fBA840558cFfC52a:
+        "USDYieldManager"
    }
```

## Source code changes

```diff
.../projects/blast/.flat/BlastExit/BlastExit.sol   | 1714 ++++++++++++++++++++
 .../blast/.flat/BlastExit/ERC1967Proxy.p.sol       |  773 +++++++++
 .../projects/blast/.flat/BlastExit2/BlastExit.sol  | 1714 ++++++++++++++++++++
 .../blast/.flat/BlastExit2/ERC1967Proxy.p.sol      |  773 +++++++++
 .../ETHYieldManager/ETHYieldManager.sol            |   91 +-
 .../L1BlastBridge/L1BlastBridge.sol                |  132 +-
 .../USDYieldManager/USDYieldManager.sol            |   68 +-
 7 files changed, 5236 insertions(+), 29 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791966825 (main branch discovery), not current.

```diff
    contract ETHYieldManager (eth:0x98078db053902644191f93988341E31289E1C8FE) [N/A] {
    +++ description: Contract managing Yield Providers for ETH.
      values.sharePrice:
-        "1000000000000000000000000000"
    }
```

```diff
    contract USDYieldManager (eth:0xa230285d5683C74935aD14c446e137c8c8828438) [N/A] {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      values.sharePrice:
-        "1000000000000000000000000000"
    }
```

Generated with discovered.json: 0x8e20e6e55ccdbf85af2353cdec6347e623bc595d

# Diff at Fri, 16 Oct 2026 09:37:44 GMT:

- id: cfae408e
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1791966825
- current timestamp: 1791966825

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791966825 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) [opstack/SystemConfig] {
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
    contract AddressManager (eth:0xE064B565Cf2A312a3e66Fe4118890583727380C0) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xba2e922bc48c35b401f8ad7bc543f66283b3b1c0

# Diff at Wed, 14 Oct 2026 08:34:53 GMT:

- id: ec5eb970
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@54e2fac6e37e04c70f7a26682917ed70a7c5e994 block: 1772118382
- current timestamp: 1791966825

## Description

L2OutputOracle implementation replaced: proposed state roots, and with them withdrawals, now finalize after 1d instead of 7d.

## Watched changes

```diff
    contract L2OutputOracle (eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$implementation:
-        "eth:0x1C90963D451316E3DBFdD5A30354EE56C29016EB"
+        "eth:0x550893B7041E91A090e7d03Cf437029Fe0f68ABc"
      values.$pastUpgrades.3:
+        ["2026-10-02T18:05:11.000Z","0xf80d3e9a9768cde2683afdc6a71b7d595d4dc32768c965446b1bb79bb0bc63a8",["eth:0x550893B7041E91A090e7d03Cf437029Fe0f68ABc"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Challenge period (Number of seconds until a state root is finalized).
      values.FINALIZATION_PERIOD_SECONDS:
-        604800
+        86400
      values.finalizationPeriodSeconds:
-        604800
+        86400
      implementationNames.eth:0x1C90963D451316E3DBFdD5A30354EE56C29016EB:
-        "L2OutputOracle"
      implementationNames.eth:0x550893B7041E91A090e7d03Cf437029Fe0f68ABc:
+        "L2OutputOracle"
    }
```

Generated with discovered.json: 0x933178658ad917b117babc306f33dd02a046d174

# Diff at Wed, 23 Sep 2026 05:45:29 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1772118382
- current timestamp: 1772118382

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772118382 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) [opstack/OptimismPortal] {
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
    contract ProxyAdmin (eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
      directlyReceivedPermissions.5.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.5.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract BlastMultisig 1 (eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) [GnosisSafe] {
    +++ description: None
      receivedPermissions.10.role:
-        ".$admin"
+        "admin"
      receivedPermissions.10.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SystemConfig (eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) [opstack/SystemConfig] {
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
    contract L1CrossDomainMessenger (eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) [opstack/L1CrossDomainMessenger] {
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
    contract L1StandardBridge (eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524) [opstack/L1StandardBridge] {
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
    contract AddressManager (eth:0xE064B565Cf2A312a3e66Fe4118890583727380C0) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xe7aa49973c404ab2b3177d1e48fdd454a6641224

# Diff at Mon, 21 Sep 2026 11:23:57 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1772118382
- current timestamp: 1772118382

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772118382 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"L1_MNT_ADDRESS":{"severity":"HIGH"},"SYSTEM_CONFIG":{"severity":"HIGH"},"L2_ORACLE":{"severity":"HIGH"},"$admin":{"severity":"HIGH"},"guardian":{"severity":"MEDIUM"},"GUARDIAN":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) [opstack/SystemConfig] {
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
    contract L1CrossDomainMessenger (eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) [opstack/L1CrossDomainMessenger] {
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
    contract L1StandardBridge (eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524) [opstack/L1StandardBridge] {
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

Generated with discovered.json: 0xa3eba0c334c243aae55373530d49d1f475035e9e

# Diff at Fri, 18 Sep 2026 10:24:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1772118382
- current timestamp: 1772118382

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772118382 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) [opstack/SystemConfig] {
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
    contract L1CrossDomainMessenger (eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L1StandardBridge (eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L2OutputOracle (eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

```diff
    contract AddressManager (eth:0xE064B565Cf2A312a3e66Fe4118890583727380C0) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x05908a3ba5cd03596dfba4b2fd9a7c98b8080ed0

# Diff at Tue, 09 Jun 2026 12:43:31 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1772118382
- current timestamp: 1772118382

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772118382 (main branch discovery), not current.

```diff
    EOA  (eth:0x082b616Ec99167B2FEdee053F07db6795D4dA821) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.0.permission:
-        "propose"
+        "interact"
      receivedPermissions.1.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.1.permission:
-        "propose"
+        "interact"
    }
```

```diff
    EOA  (eth:0x415c8893D514F9BC5211d36eEDA4183226b84AA7) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    contract BlastMultisig 1 (eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76","role":".challenger"}
      receivedPermissions.1:
-        {"permission":"challenge","from":"eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76","role":".CHALLENGER"}
      receivedPermissions.2.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.2.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challenger"}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".CHALLENGER"}
    }
```

Generated with discovered.json: 0x7bd5b74e5b4109c91dd1ea8d8c8ae7b16a7599ac

# Diff at Fri, 08 May 2026 07:51:08 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1772118382
- current timestamp: 1772118382

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772118382 (main branch discovery), not current.

```diff
    contract DSRYieldProvider (eth:0x0733F618118bF420b6b604c969498ecf143681a8) [N/A] {
    +++ description: Yield Provider for DAI investing DAI into the MakerDAO DSR.
      sourceHashes.0:
-        "0xb4bd2b8453fbde4b776b6b9653139c16e0c673e589025d3d3fe553933fdab859"
+        "0xa2ea6af2b3a3cc2b5ad3149197be1b907dc65f3d6c86523a41732093a23a72a1"
    }
```

```diff
    contract OptimismPortal (eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.1:
-        "0xd40fa201f3d213c5e7a8e44bcd59d3f28c198741c50a733c20af045c60a2914d"
+        "0x6f18d3d375bfb0591d1169a0f990fefd6b7360221834ea0dbe6ae4bff1ac8b74"
    }
```

```diff
    contract ProxyAdmin (eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883) [global/ProxyAdmin] {
    +++ description: None
      sourceHashes.0:
-        "0xb6eaecb36b3255721e6a4b99c79ab661b8c1691f6d6e630956458b67ae012104"
+        "0x68f4fccce7d06f884dca696ec976dcdecc0c4b7a2eb20d8408b860132263d170"
    }
```

```diff
    contract L1BlastBridge (eth:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) [N/A] {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      sourceHashes.1:
-        "0x9b25fea33ece84240133b9633d6edebfa268b929644604f9ec3ef4fbcd97ac60"
+        "0x2de77137c7520591ce7be53e8fdff330d246d95d6713af63b93c30d6188df3c1"
    }
```

```diff
    contract LidoYieldProvider (eth:0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db) [N/A] {
    +++ description: Yield Provider for ETH investing ETH into stETH.
      sourceHashes.0:
-        "0x085a7e18c46eb9d391f5ffaf3469ac7fcb4a361abf098f4aee3e6f4c03670368"
+        "0x476a9614293e04b80561c3979a3b7d10a8725e5739275d018dce616273ee8518"
    }
```

```diff
    contract BlastMultisig 1 (eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract SystemConfig (eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x5287b087cec2244d57a3cea230c0c70a9b5fd8d4fdca71f7d85d34a8a22792b1"
+        "0xfb5ca7945962ca184ae52d18bad1815f3bd10e5c86cf0f81fe43c6af0aa0a00a"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x62b0361291c40e624393723bdac21e4ecdb590904474346417c941734984bb25"
+        "0x3126968e259fe634511b73797b5d68920a1ac2e5949f110b67593234696d72e2"
    }
```

```diff
    contract LaunchBridge (eth:0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x73794f4d5d902d84fab5db7010571b31475a0a5d0de21348cbea9f221964a26a"
+        "0xcefdabef7fe40aabfc6ac3f03c69e7ad8ac090ee14b0140126c899ea5d561fae"
      sourceHashes.1:
-        "0x5c353b5bca59f0970c0a2ab9d5bebc21738761aa447e35d48814660b52ae9955"
+        "0xdb6261e93a3e06970df0452dfa432c4336325a7e33af8ad47989f84f13329751"
    }
```

```diff
    contract BlastMultisig 2 (eth:0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract L1StandardBridge (eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xf5e9d1b6ac4bf84529eacc8e29c0731ef1524f2a84cbd91fb9840cf631cfff7c"
+        "0x377d7d9884c6b5a01cc0338355b17f22b16e609f1ffa70ba947c52603dc670f5"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x6B916DcCa661d23794e78509723A6f4348564847) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x3199ce561d915dec4e96a05f056d262ab4af7342a28a8c1b65b73aad49850d0e"
+        "0x4710eea9a3f4d8962d2a8a22e311386af24c308a65cfb2c25a4538ba6503480a"
    }
```

```diff
    contract L2OutputOracle (eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x373b0cddb16922a75ab98dfce0c4913a0970c018bfa1d55d123d4ff6511179a6"
+        "0xa8a23a23332311d341acf01f001ca6e041cc46d6e277f1c3197195d288fd1108"
    }
```

```diff
    contract ETHYieldManager (eth:0x98078db053902644191f93988341E31289E1C8FE) [N/A] {
    +++ description: Contract managing Yield Providers for ETH.
      sourceHashes.1:
-        "0x5d1416fc2e9565203ff83a5f989b55c635a3c9c11d7655a7d7f8e4a2e63ede7d"
+        "0xb87f66cb0d382c418fb77d2ac7850660f016f0817764937c3d267c8f4eda3088"
    }
```

```diff
    contract USDYieldManager (eth:0xa230285d5683C74935aD14c446e137c8c8828438) [N/A] {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      sourceHashes.1:
-        "0xf99e492f3d76fa74e24ea285b4e7de6199ab1f71a8de99f523785133dac44581"
+        "0x956934682bbb4fe0586d036110d75b514aac8f9dc5c5aa1958fe59d2d023d69f"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x17f0c97db13062aa8299e78c5d1a68b5152ce948b2fe10e5283857bd6a15ce4f"
+        "0xbf91cfbe2fd261a806ece3b6317522bc80d49e675dbc9334305279b3c521954b"
    }
```

Generated with discovered.json: 0x19d4e173ef451f3c1785be8bf87a5e7752b3c02f

# Diff at Tue, 05 May 2026 10:22:00 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1772118382
- current timestamp: 1772118382

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772118382 (main branch discovery), not current.

```diff
    contract DSRYieldProvider (eth:0x0733F618118bF420b6b604c969498ecf143681a8) {
    +++ description: Yield Provider for DAI investing DAI into the MakerDAO DSR.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract OptimismPortal (eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract ProxyAdmin (eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract L1BlastBridge (eth:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract LidoYieldProvider (eth:0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db) {
    +++ description: Yield Provider for ETH investing ETH into stETH.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract BlastMultisig 1 (eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract SystemConfig (eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract LaunchBridge (eth:0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      deployerAddress:
+        "eth:0x52c31C77974667Bc17d3c4A336AC60A1584f18B7"
    }
```

```diff
    contract BlastMultisig 2 (eth:0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      deployerAddress:
+        "eth:0x1f97306039530ADB4173C3786e86fab5e6b90F41"
    }
```

```diff
    contract L1StandardBridge (eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract L2OutputOracle (eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract ETHYieldManager (eth:0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: Contract managing Yield Providers for ETH.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract USDYieldManager (eth:0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

```diff
    contract AddressManager (eth:0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x263EFB012774435efFB168f9Ebd94f7b03BDb825"
    }
```

Generated with discovered.json: 0x6da793428421d0cb4cc21169b622955bc2920d5c

# Diff at Thu, 26 Feb 2026 15:07:26 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@17ff9ba367ef55b34e16f082bde7902f4760911e block: 1730369759
- current timestamp: 1772118382

## Description

BlastMultisig 1: member #5 rotated from 0x2cF48F69 to 0x7DbDFbb2. Threshold remains 3 of 5.

## Watched changes

```diff
    contract BlastMultisig 1 (eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      values.$members.4:
-        "eth:0x2cF48F69a61261e67e3317D28Cf0EdD1aCAfA03d"
+        "eth:0x7DbDFbb265bF26e626B44132eF4e3A3E6eEc1282"
    }
```

Generated with discovered.json: 0x5e4768dda10139392764ecc3b2bbfdcf8759d781

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xbed16e488028a90fb533e7e7e21de985a7ad3cc5

# Diff at Mon, 14 Jul 2025 12:44:49 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 21084957
- current block number: 21084957

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract DSRYieldProvider (0x0733F618118bF420b6b604c969498ecf143681a8) {
    +++ description: Yield Provider for DAI investing DAI into the MakerDAO DSR.
      address:
-        "0x0733F618118bF420b6b604c969498ecf143681a8"
+        "eth:0x0733F618118bF420b6b604c969498ecf143681a8"
      values.DAI:
-        "0x6B175474E89094C44Da98b954EedeAC495271d0F"
+        "eth:0x6B175474E89094C44Da98b954EedeAC495271d0F"
      values.DSR_MANAGER:
-        "0x373238337Bfe1146fb49989fc222523f83081dDb"
+        "eth:0x373238337Bfe1146fb49989fc222523f83081dDb"
      values.YIELD_MANAGER:
-        "0xa230285d5683C74935aD14c446e137c8c8828438"
+        "eth:0xa230285d5683C74935aD14c446e137c8c8828438"
      implementationNames.0x0733F618118bF420b6b604c969498ecf143681a8:
-        "DSRYieldProvider"
      implementationNames.eth:0x0733F618118bF420b6b604c969498ecf143681a8:
+        "DSRYieldProvider"
    }
```

```diff
    EOA  (0x082b616Ec99167B2FEdee053F07db6795D4dA821) {
    +++ description: None
      address:
-        "0x082b616Ec99167B2FEdee053F07db6795D4dA821"
+        "eth:0x082b616Ec99167B2FEdee053F07db6795D4dA821"
    }
```

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      values.$admin:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      values.$implementation:
-        "0xA280aEBF81c917DbD2aA1b39f979dfECEc9e4391"
+        "eth:0xA280aEBF81c917DbD2aA1b39f979dfECEc9e4391"
      values.$pastUpgrades.0.2.0:
-        "0xd7bfDa9B3b014b16bada89F206607a8Ac7c6FB32"
+        "eth:0xd7bfDa9B3b014b16bada89F206607a8Ac7c6FB32"
      values.$pastUpgrades.1.2.0:
-        "0xA280aEBF81c917DbD2aA1b39f979dfECEc9e4391"
+        "eth:0xA280aEBF81c917DbD2aA1b39f979dfECEc9e4391"
      values.guardian:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
+        "eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      values.GUARDIAN:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
+        "eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      values.L2_ORACLE:
-        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      values.l2Oracle:
-        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.SYSTEM_CONFIG:
-        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      values.systemConfig:
-        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      values.yieldManager:
-        "0x98078db053902644191f93988341E31289E1C8FE"
+        "eth:0x98078db053902644191f93988341E31289E1C8FE"
      implementationNames.0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb:
-        "Proxy"
      implementationNames.0xA280aEBF81c917DbD2aA1b39f979dfECEc9e4391:
-        "OptimismPortal"
      implementationNames.eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb:
+        "Proxy"
      implementationNames.eth:0xA280aEBF81c917DbD2aA1b39f979dfECEc9e4391:
+        "OptimismPortal"
    }
```

```diff
    EOA  (0x164768144C688BF2bDa28E4072B2b30Ab705d568) {
    +++ description: None
      address:
-        "0x164768144C688BF2bDa28E4072B2b30Ab705d568"
+        "eth:0x164768144C688BF2bDa28E4072B2b30Ab705d568"
    }
```

```diff
    EOA  (0x1f97306039530ADB4173C3786e86fab5e6b90F41) {
    +++ description: None
      address:
-        "0x1f97306039530ADB4173C3786e86fab5e6b90F41"
+        "eth:0x1f97306039530ADB4173C3786e86fab5e6b90F41"
    }
```

```diff
    EOA  (0x2cF48F69a61261e67e3317D28Cf0EdD1aCAfA03d) {
    +++ description: None
      address:
-        "0x2cF48F69a61261e67e3317D28Cf0EdD1aCAfA03d"
+        "eth:0x2cF48F69a61261e67e3317D28Cf0EdD1aCAfA03d"
    }
```

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      address:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      values.addressManager:
-        "0xE064B565Cf2A312a3e66Fe4118890583727380C0"
+        "eth:0xE064B565Cf2A312a3e66Fe4118890583727380C0"
      values.owner:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
+        "eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      implementationNames.0x364289230b8cc7d9120eF962AF37ebCFe23cE883:
-        "ProxyAdmin"
      implementationNames.eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883:
+        "ProxyAdmin"
    }
```

```diff
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      address:
-        "0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
+        "eth:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      values.$admin:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      values.$implementation:
-        "0x7A2075519Dd9598b62075FD397aF0Dd34b14619a"
+        "eth:0x7A2075519Dd9598b62075FD397aF0Dd34b14619a"
      values.ethYieldManager:
-        "0x98078db053902644191f93988341E31289E1C8FE"
+        "eth:0x98078db053902644191f93988341E31289E1C8FE"
      values.messenger:
-        "0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      values.MESSENGER:
-        "0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      values.OTHER_BRIDGE:
-        "0x4300000000000000000000000000000000000005"
+        "eth:0x4300000000000000000000000000000000000005"
      values.otherBridge:
-        "0x4300000000000000000000000000000000000005"
+        "eth:0x4300000000000000000000000000000000000005"
      values.portal:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      values.usdYieldManager:
-        "0xa230285d5683C74935aD14c446e137c8c8828438"
+        "eth:0xa230285d5683C74935aD14c446e137c8c8828438"
      implementationNames.0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115:
-        "L1ChugSplashProxy"
      implementationNames.0x7A2075519Dd9598b62075FD397aF0Dd34b14619a:
-        "L1BlastBridge"
      implementationNames.eth:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x7A2075519Dd9598b62075FD397aF0Dd34b14619a:
+        "L1BlastBridge"
    }
```

```diff
    EOA  (0x415c8893D514F9BC5211d36eEDA4183226b84AA7) {
    +++ description: None
      address:
-        "0x415c8893D514F9BC5211d36eEDA4183226b84AA7"
+        "eth:0x415c8893D514F9BC5211d36eEDA4183226b84AA7"
    }
```

```diff
    EOA  (0x4300000000000000000000000000000000000005) {
    +++ description: None
      address:
-        "0x4300000000000000000000000000000000000005"
+        "eth:0x4300000000000000000000000000000000000005"
    }
```

```diff
    contract LidoYieldProvider (0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db) {
    +++ description: Yield Provider for ETH investing ETH into stETH.
      address:
-        "0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db"
+        "eth:0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db"
      values.LIDO:
-        "0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84"
+        "eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84"
      values.THIS:
-        "0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db"
+        "eth:0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db"
      values.WITHDRAWAL_QUEUE:
-        "0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1"
+        "eth:0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1"
      values.YIELD_MANAGER:
-        "0x98078db053902644191f93988341E31289E1C8FE"
+        "eth:0x98078db053902644191f93988341E31289E1C8FE"
      implementationNames.0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db:
-        "LidoYieldProvider"
      implementationNames.eth:0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db:
+        "LidoYieldProvider"
    }
```

```diff
    EOA  (0x46e31F27Df5047D7Fad9b1E8DFFec635cF6efAcF) {
    +++ description: None
      address:
-        "0x46e31F27Df5047D7Fad9b1E8DFFec635cF6efAcF"
+        "eth:0x46e31F27Df5047D7Fad9b1E8DFFec635cF6efAcF"
    }
```

```diff
    EOA  (0x480Ea8bA8De8d05A30F4f4CBedE1e28E05aE1B2C) {
    +++ description: None
      address:
-        "0x480Ea8bA8De8d05A30F4f4CBedE1e28E05aE1B2C"
+        "eth:0x480Ea8bA8De8d05A30F4f4CBedE1e28E05aE1B2C"
    }
```

```diff
    EOA  (0x49d495DE356259458120bfd7bCB463CFb6D6c6BA) {
    +++ description: None
      address:
-        "0x49d495DE356259458120bfd7bCB463CFb6D6c6BA"
+        "eth:0x49d495DE356259458120bfd7bCB463CFb6D6c6BA"
    }
```

```diff
    contract BlastMultisig 1 (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      address:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
+        "eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x6520ad883d3D76f0120443c72AD7463cab2439a4"
+        "eth:0x6520ad883d3D76f0120443c72AD7463cab2439a4"
      values.$members.1:
-        "0x480Ea8bA8De8d05A30F4f4CBedE1e28E05aE1B2C"
+        "eth:0x480Ea8bA8De8d05A30F4f4CBedE1e28E05aE1B2C"
      values.$members.2:
-        "0xf97eC9b92Efda3afe52945B4e9adE0394C9E705d"
+        "eth:0xf97eC9b92Efda3afe52945B4e9adE0394C9E705d"
      values.$members.3:
-        "0xAb5972612e8CEe66f246feaCB8D500DF3C6cfADA"
+        "eth:0xAb5972612e8CEe66f246feaCB8D500DF3C6cfADA"
      values.$members.4:
-        "0x2cF48F69a61261e67e3317D28Cf0EdD1aCAfA03d"
+        "eth:0x2cF48F69a61261e67e3317D28Cf0EdD1aCAfA03d"
      implementationNames.0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      values.$admin:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      values.$implementation:
-        "0xA150f19B681a06E1a0B7E03934299a9bf9238cb7"
+        "eth:0xA150f19B681a06E1a0B7E03934299a9bf9238cb7"
      values.$pastUpgrades.0.2.0:
-        "0xA150f19B681a06E1a0B7E03934299a9bf9238cb7"
+        "eth:0xA150f19B681a06E1a0B7E03934299a9bf9238cb7"
      values.batcherHash:
-        "0x415c8893D514F9BC5211d36eEDA4183226b84AA7"
+        "eth:0x415c8893D514F9BC5211d36eEDA4183226b84AA7"
      values.batchInbox:
-        "0xFf00000000000000000000000000000000081457"
+        "eth:0xFf00000000000000000000000000000000081457"
      values.l1CrossDomainMessenger:
-        "0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      values.l1ERC721Bridge:
-        "0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
+        "eth:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
      values.l1StandardBridge:
-        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
+        "eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      values.l2OutputOracle:
-        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      values.optimismMintableERC20Factory:
-        "0x6B916DcCa661d23794e78509723A6f4348564847"
+        "eth:0x6B916DcCa661d23794e78509723A6f4348564847"
      values.optimismPortal:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      values.owner:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
+        "eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      values.sequencerInbox:
-        "0xFf00000000000000000000000000000000081457"
+        "eth:0xFf00000000000000000000000000000000081457"
      values.unsafeBlockSigner:
-        "0x164768144C688BF2bDa28E4072B2b30Ab705d568"
+        "eth:0x164768144C688BF2bDa28E4072B2b30Ab705d568"
      implementationNames.0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9:
-        "Proxy"
      implementationNames.0xA150f19B681a06E1a0B7E03934299a9bf9238cb7:
-        "SystemConfig"
      implementationNames.eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9:
+        "Proxy"
      implementationNames.eth:0xA150f19B681a06E1a0B7E03934299a9bf9238cb7:
+        "SystemConfig"
    }
```

```diff
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      values.$admin:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      values.$implementation:
-        "0x84efcFCE2dEe08072d5D57BF232D379b6E92A836"
+        "eth:0x84efcFCE2dEe08072d5D57BF232D379b6E92A836"
      values.$pastUpgrades.0.2.0:
-        "0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      values.$pastUpgrades.1.2.0:
-        "0xe7406f6d89a14aC3Fc28530479327948ea500659"
+        "eth:0xe7406f6d89a14aC3Fc28530479327948ea500659"
      values.$pastUpgrades.2.2.0:
-        "0x84efcFCE2dEe08072d5D57BF232D379b6E92A836"
+        "eth:0x84efcFCE2dEe08072d5D57BF232D379b6E92A836"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      values.PORTAL:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      values.ResolvedDelegateProxy_addressManager:
-        "0xE064B565Cf2A312a3e66Fe4118890583727380C0"
+        "eth:0xE064B565Cf2A312a3e66Fe4118890583727380C0"
      implementationNames.0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0:
-        "ResolvedDelegateProxy"
      implementationNames.0x84efcFCE2dEe08072d5D57BF232D379b6E92A836:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x84efcFCE2dEe08072d5D57BF232D379b6E92A836:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract LaunchBridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      address:
-        "0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d"
+        "eth:0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d"
      values.$admin:
-        "0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C"
+        "eth:0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C"
      values.$implementation:
-        "0x0bD88b59D580549285f0A207Db5F06bf24a8e561"
+        "eth:0x0bD88b59D580549285f0A207Db5F06bf24a8e561"
      values.$pastUpgrades.0.2.0:
-        "0xa01Def05A37850b2e13C8c839AA268845Df14276"
+        "eth:0xa01Def05A37850b2e13C8c839AA268845Df14276"
      values.$pastUpgrades.1.2.0:
-        "0x829e8Bf84569A0B2da7B27f975F026fDb6e0a774"
+        "eth:0x829e8Bf84569A0B2da7B27f975F026fDb6e0a774"
      values.$pastUpgrades.2.2.0:
-        "0x0bD88b59D580549285f0A207Db5F06bf24a8e561"
+        "eth:0x0bD88b59D580549285f0A207Db5F06bf24a8e561"
      values.CURVE_3POOL:
-        "0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7"
+        "eth:0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7"
      values.DAI:
-        "0x6B175474E89094C44Da98b954EedeAC495271d0F"
+        "eth:0x6B175474E89094C44Da98b954EedeAC495271d0F"
      values.DSR_MANAGER:
-        "0x373238337Bfe1146fb49989fc222523f83081dDb"
+        "eth:0x373238337Bfe1146fb49989fc222523f83081dDb"
      values.getMainnetBridge:
-        "0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
+        "eth:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      values.LIDO:
-        "0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84"
+        "eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84"
      values.owner:
-        "0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C"
+        "eth:0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C"
      values.pendingOwner:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.PSM:
-        "0x89B78CfA322F6C5dE0aBcEecab66Aee45393cC5A"
+        "eth:0x89B78CfA322F6C5dE0aBcEecab66Aee45393cC5A"
      values.staker:
-        "0x9eDFc192fC4d29b8f2b18f484211161b6Fc8063E"
+        "eth:0x9eDFc192fC4d29b8f2b18f484211161b6Fc8063E"
      values.USDC:
-        "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
+        "eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
      values.USDT:
-        "0xdAC17F958D2ee523a2206206994597C13D831ec7"
+        "eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"
      implementationNames.0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d:
-        "ERC1967Proxy"
      implementationNames.0x0bD88b59D580549285f0A207Db5F06bf24a8e561:
-        "LaunchBridge"
      implementationNames.eth:0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d:
+        "ERC1967Proxy"
      implementationNames.eth:0x0bD88b59D580549285f0A207Db5F06bf24a8e561:
+        "LaunchBridge"
    }
```

```diff
    EOA  (0x6520ad883d3D76f0120443c72AD7463cab2439a4) {
    +++ description: None
      address:
-        "0x6520ad883d3D76f0120443c72AD7463cab2439a4"
+        "eth:0x6520ad883d3D76f0120443c72AD7463cab2439a4"
    }
```

```diff
    contract BlastMultisig 2 (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      address:
-        "0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C"
+        "eth:0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x49d495DE356259458120bfd7bCB463CFb6D6c6BA"
+        "eth:0x49d495DE356259458120bfd7bCB463CFb6D6c6BA"
      values.$members.1:
-        "0xb7c719eB2649c1F03bFab68b0AAa35AD538a7cC8"
+        "eth:0xb7c719eB2649c1F03bFab68b0AAa35AD538a7cC8"
      values.$members.2:
-        "0x1f97306039530ADB4173C3786e86fab5e6b90F41"
+        "eth:0x1f97306039530ADB4173C3786e86fab5e6b90F41"
      values.$members.3:
-        "0x6a356C0EAA560f00127Adf5108FfAf503b9f1e11"
+        "eth:0x6a356C0EAA560f00127Adf5108FfAf503b9f1e11"
      values.$members.4:
-        "0x46e31F27Df5047D7Fad9b1E8DFFec635cF6efAcF"
+        "eth:0x46e31F27Df5047D7Fad9b1E8DFFec635cF6efAcF"
      implementationNames.0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
+        "eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      values.$admin:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      values.$implementation:
-        "0xD2C23A5A280AFF9182b953579f62EDdDF1c7ff22"
+        "eth:0xD2C23A5A280AFF9182b953579f62EDdDF1c7ff22"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      values.MESSENGER:
-        "0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      implementationNames.0x697402166Fbf2F22E970df8a6486Ef171dbfc524:
-        "L1ChugSplashProxy"
      implementationNames.0xD2C23A5A280AFF9182b953579f62EDdDF1c7ff22:
-        "L1StandardBridge"
      implementationNames.eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xD2C23A5A280AFF9182b953579f62EDdDF1c7ff22:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0x6a356C0EAA560f00127Adf5108FfAf503b9f1e11) {
    +++ description: None
      address:
-        "0x6a356C0EAA560f00127Adf5108FfAf503b9f1e11"
+        "eth:0x6a356C0EAA560f00127Adf5108FfAf503b9f1e11"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x6B916DcCa661d23794e78509723A6f4348564847"
+        "eth:0x6B916DcCa661d23794e78509723A6f4348564847"
      values.$admin:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      values.$implementation:
-        "0xBF21bc9AFaF817145B3886caDAF0860A2A0D782F"
+        "eth:0xBF21bc9AFaF817145B3886caDAF0860A2A0D782F"
      values.$pastUpgrades.0.2.0:
-        "0xBF21bc9AFaF817145B3886caDAF0860A2A0D782F"
+        "eth:0xBF21bc9AFaF817145B3886caDAF0860A2A0D782F"
      values.bridge:
-        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
+        "eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      values.BRIDGE:
-        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
+        "eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      implementationNames.0x6B916DcCa661d23794e78509723A6f4348564847:
-        "Proxy"
      implementationNames.0xBF21bc9AFaF817145B3886caDAF0860A2A0D782F:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x6B916DcCa661d23794e78509723A6f4348564847:
+        "Proxy"
      implementationNames.eth:0xBF21bc9AFaF817145B3886caDAF0860A2A0D782F:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      values.$admin:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      values.$implementation:
-        "0x1C90963D451316E3DBFdD5A30354EE56C29016EB"
+        "eth:0x1C90963D451316E3DBFdD5A30354EE56C29016EB"
      values.$pastUpgrades.0.2.0:
-        "0x1c952514f0353d84d9ad35BcfB8E9Ea979289031"
+        "eth:0x1c952514f0353d84d9ad35BcfB8E9Ea979289031"
      values.$pastUpgrades.1.2.0:
-        "0xaEbA6c3042B463DfAA6A2DFA96486D5A92186cFF"
+        "eth:0xaEbA6c3042B463DfAA6A2DFA96486D5A92186cFF"
      values.$pastUpgrades.2.2.0:
-        "0x1C90963D451316E3DBFdD5A30354EE56C29016EB"
+        "eth:0x1C90963D451316E3DBFdD5A30354EE56C29016EB"
+++ severity: HIGH
      values.challenger:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
+        "eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      values.CHALLENGER:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
+        "eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
+++ severity: HIGH
      values.proposer:
-        "0x082b616Ec99167B2FEdee053F07db6795D4dA821"
+        "eth:0x082b616Ec99167B2FEdee053F07db6795D4dA821"
      values.PROPOSER:
-        "0x082b616Ec99167B2FEdee053F07db6795D4dA821"
+        "eth:0x082b616Ec99167B2FEdee053F07db6795D4dA821"
      implementationNames.0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76:
-        "Proxy"
      implementationNames.0x1C90963D451316E3DBFdD5A30354EE56C29016EB:
-        "L2OutputOracle"
      implementationNames.eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76:
+        "Proxy"
      implementationNames.eth:0x1C90963D451316E3DBFdD5A30354EE56C29016EB:
+        "L2OutputOracle"
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: Contract managing Yield Providers for ETH.
      address:
-        "0x98078db053902644191f93988341E31289E1C8FE"
+        "eth:0x98078db053902644191f93988341E31289E1C8FE"
      values.$admin:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      values.$implementation:
-        "0xf2F6148327B3020610FCa26E094D9A5cc4689525"
+        "eth:0xf2F6148327B3020610FCa26E094D9A5cc4689525"
      values.admin:
-        "0xF0218c491421B5830cbf96804CD9680b56ef70BD"
+        "eth:0xF0218c491421B5830cbf96804CD9680b56ef70BD"
      values.blastBridge:
-        "0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
+        "eth:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      values.insurance:
-        "0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873"
+        "eth:0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873"
      values.owner:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
+        "eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      values.pendingOwner:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.portal:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      values.TOKEN:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0x98078db053902644191f93988341E31289E1C8FE:
-        "L1ChugSplashProxy"
      implementationNames.0xf2F6148327B3020610FCa26E094D9A5cc4689525:
-        "ETHYieldManager"
      implementationNames.eth:0x98078db053902644191f93988341E31289E1C8FE:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xf2F6148327B3020610FCa26E094D9A5cc4689525:
+        "ETHYieldManager"
    }
```

```diff
    EOA  (0x9eDFc192fC4d29b8f2b18f484211161b6Fc8063E) {
    +++ description: None
      address:
-        "0x9eDFc192fC4d29b8f2b18f484211161b6Fc8063E"
+        "eth:0x9eDFc192fC4d29b8f2b18f484211161b6Fc8063E"
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      address:
-        "0xa230285d5683C74935aD14c446e137c8c8828438"
+        "eth:0xa230285d5683C74935aD14c446e137c8c8828438"
      values.$admin:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      values.$implementation:
-        "0xeCDdf748A60E23609c07af6CA3856744B139B911"
+        "eth:0xeCDdf748A60E23609c07af6CA3856744B139B911"
      values.admin:
-        "0xF0218c491421B5830cbf96804CD9680b56ef70BD"
+        "eth:0xF0218c491421B5830cbf96804CD9680b56ef70BD"
      values.blastBridge:
-        "0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
+        "eth:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      values.insurance:
-        "0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6"
+        "eth:0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6"
      values.owner:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
+        "eth:0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      values.pendingOwner:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.portal:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      values.TOKEN:
-        "0x6B175474E89094C44Da98b954EedeAC495271d0F"
+        "eth:0x6B175474E89094C44Da98b954EedeAC495271d0F"
      implementationNames.0xa230285d5683C74935aD14c446e137c8c8828438:
-        "L1ChugSplashProxy"
      implementationNames.0xeCDdf748A60E23609c07af6CA3856744B139B911:
-        "USDYieldManager"
      implementationNames.eth:0xa230285d5683C74935aD14c446e137c8c8828438:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xeCDdf748A60E23609c07af6CA3856744B139B911:
+        "USDYieldManager"
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
+        "eth:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
      values.$admin:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      values.$implementation:
-        "0x3B01aDF2f199144233A536b08244d63e5eb691B8"
+        "eth:0x3B01aDF2f199144233A536b08244d63e5eb691B8"
      values.$pastUpgrades.0.2.0:
-        "0x3B01aDF2f199144233A536b08244d63e5eb691B8"
+        "eth:0x3B01aDF2f199144233A536b08244d63e5eb691B8"
      values.messenger:
-        "0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      values.MESSENGER:
-        "0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      implementationNames.0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975:
-        "Proxy"
      implementationNames.0x3B01aDF2f199144233A536b08244d63e5eb691B8:
-        "L1ERC721Bridge"
      implementationNames.eth:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975:
+        "Proxy"
      implementationNames.eth:0x3B01aDF2f199144233A536b08244d63e5eb691B8:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0xAb5972612e8CEe66f246feaCB8D500DF3C6cfADA) {
    +++ description: None
      address:
-        "0xAb5972612e8CEe66f246feaCB8D500DF3C6cfADA"
+        "eth:0xAb5972612e8CEe66f246feaCB8D500DF3C6cfADA"
    }
```

```diff
    EOA  (0xb7c719eB2649c1F03bFab68b0AAa35AD538a7cC8) {
    +++ description: None
      address:
-        "0xb7c719eB2649c1F03bFab68b0AAa35AD538a7cC8"
+        "eth:0xb7c719eB2649c1F03bFab68b0AAa35AD538a7cC8"
    }
```

```diff
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0xE064B565Cf2A312a3e66Fe4118890583727380C0"
+        "eth:0xE064B565Cf2A312a3e66Fe4118890583727380C0"
      values.owner:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      implementationNames.0xE064B565Cf2A312a3e66Fe4118890583727380C0:
-        "AddressManager"
      implementationNames.eth:0xE064B565Cf2A312a3e66Fe4118890583727380C0:
+        "AddressManager"
    }
```

```diff
    EOA  (0xF0218c491421B5830cbf96804CD9680b56ef70BD) {
    +++ description: None
      address:
-        "0xF0218c491421B5830cbf96804CD9680b56ef70BD"
+        "eth:0xF0218c491421B5830cbf96804CD9680b56ef70BD"
    }
```

```diff
    EOA  (0xf97eC9b92Efda3afe52945B4e9adE0394C9E705d) {
    +++ description: None
      address:
-        "0xf97eC9b92Efda3afe52945B4e9adE0394C9E705d"
+        "eth:0xf97eC9b92Efda3afe52945B4e9adE0394C9E705d"
    }
```

```diff
    EOA  (0xFf00000000000000000000000000000000081457) {
    +++ description: None
      address:
-        "0xFf00000000000000000000000000000000081457"
+        "eth:0xFf00000000000000000000000000000000081457"
    }
```

```diff
+   Status: CREATED
    contract DSRYieldProvider (0x0733F618118bF420b6b604c969498ecf143681a8)
    +++ description: Yield Provider for DAI investing DAI into the MakerDAO DSR.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115)
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
```

```diff
+   Status: CREATED
    contract LidoYieldProvider (0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db)
    +++ description: Yield Provider for ETH investing ETH into stETH.
```

```diff
+   Status: CREATED
    contract BlastMultisig 1 (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract LaunchBridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BlastMultisig 2 (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE)
    +++ description: Contract managing Yield Providers for ETH.
```

```diff
+   Status: CREATED
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438)
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

Generated with discovered.json: 0x60023fbd382feb7e3ae21d24d436dd70140aeec6

# Diff at Mon, 14 Jul 2025 08:02:43 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 21084957
- current block number: 21084957

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0xdd814eb3e4d9b2bf9f9e37c4cef2dc8f8deedaea

# Diff at Fri, 04 Jul 2025 12:18:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 21084957
- current block number: 21084957

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    EOA  (0x082b616Ec99167B2FEdee053F07db6795D4dA821) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      receivedPermissions.1.from:
-        "ethereum:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
    }
```

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0xE064B565Cf2A312a3e66Fe4118890583727380C0"
+        "eth:0xE064B565Cf2A312a3e66Fe4118890583727380C0"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
+        "eth:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
+        "eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x6B916DcCa661d23794e78509723A6f4348564847"
+        "eth:0x6B916DcCa661d23794e78509723A6f4348564847"
      directlyReceivedPermissions.7.from:
-        "ethereum:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      directlyReceivedPermissions.8.from:
-        "ethereum:0x98078db053902644191f93988341E31289E1C8FE"
+        "eth:0x98078db053902644191f93988341E31289E1C8FE"
      directlyReceivedPermissions.9.from:
-        "ethereum:0xa230285d5683C74935aD14c446e137c8c8828438"
+        "eth:0xa230285d5683C74935aD14c446e137c8c8828438"
      directlyReceivedPermissions.10.from:
-        "ethereum:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
+        "eth:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
    }
```

```diff
    EOA  (0x415c8893D514F9BC5211d36eEDA4183226b84AA7) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
    }
```

```diff
    contract BlastMultisig 1 (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      receivedPermissions.1.from:
-        "ethereum:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      receivedPermissions.2.from:
-        "ethereum:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.3.from:
-        "ethereum:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.4.from:
-        "ethereum:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      receivedPermissions.5.from:
-        "ethereum:0xE064B565Cf2A312a3e66Fe4118890583727380C0"
+        "eth:0xE064B565Cf2A312a3e66Fe4118890583727380C0"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      receivedPermissions.6.from:
-        "ethereum:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "eth:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      receivedPermissions.7.from:
-        "ethereum:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
+        "eth:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      receivedPermissions.8.from:
-        "ethereum:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "eth:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      receivedPermissions.9.from:
-        "ethereum:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      receivedPermissions.10.from:
-        "ethereum:0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
+        "eth:0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      receivedPermissions.11.via.0.address:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      receivedPermissions.11.from:
-        "ethereum:0x6B916DcCa661d23794e78509723A6f4348564847"
+        "eth:0x6B916DcCa661d23794e78509723A6f4348564847"
      receivedPermissions.12.via.0.address:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      receivedPermissions.12.from:
-        "ethereum:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "eth:0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      receivedPermissions.13.via.0.address:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      receivedPermissions.13.from:
-        "ethereum:0x98078db053902644191f93988341E31289E1C8FE"
+        "eth:0x98078db053902644191f93988341E31289E1C8FE"
      receivedPermissions.14.via.0.address:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      receivedPermissions.14.from:
-        "ethereum:0xa230285d5683C74935aD14c446e137c8c8828438"
+        "eth:0xa230285d5683C74935aD14c446e137c8c8828438"
      receivedPermissions.15.via.0.address:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      receivedPermissions.15.from:
-        "ethereum:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
+        "eth:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "eth:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
    }
```

```diff
    contract BlastMultisig 2 (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d"
+        "eth:0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d"
    }
```

Generated with discovered.json: 0x21af2c664f70e8f012338555bf72f36226370ad7

# Diff at Mon, 16 Jun 2025 08:41:44 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 21084957
- current block number: 21084957

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      directlyReceivedPermissions.10:
+        {"permission":"upgrade","from":"ethereum:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975","role":"admin"}
      directlyReceivedPermissions.9.from:
-        "ethereum:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
+        "ethereum:0x98078db053902644191f93988341E31289E1C8FE"
      directlyReceivedPermissions.8.from:
-        "ethereum:0x98078db053902644191f93988341E31289E1C8FE"
+        "ethereum:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      directlyReceivedPermissions.7.from:
-        "ethereum:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
+        "ethereum:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "ethereum:0x6B916DcCa661d23794e78509723A6f4348564847"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x6B916DcCa661d23794e78509723A6f4348564847"
+        "ethereum:0xa230285d5683C74935aD14c446e137c8c8828438"
      directlyReceivedPermissions.4.from:
-        "ethereum:0xa230285d5683C74935aD14c446e137c8c8828438"
+        "ethereum:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "ethereum:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
    }
```

```diff
    contract BlastMultisig 1 (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      receivedPermissions.15:
+        {"permission":"upgrade","from":"ethereum:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975","role":"admin","via":[{"address":"ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.14.from:
-        "ethereum:0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
+        "ethereum:0x98078db053902644191f93988341E31289E1C8FE"
      receivedPermissions.13.from:
-        "ethereum:0x98078db053902644191f93988341E31289E1C8FE"
+        "ethereum:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      receivedPermissions.12.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.12.from:
-        "ethereum:0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
+        "ethereum:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.12.role:
-        "admin"
+        ".GUARDIAN"
      receivedPermissions.12.via:
-        [{"address":"ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      receivedPermissions.11.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.11.role:
-        ".GUARDIAN"
+        "admin"
      receivedPermissions.11.via:
+        [{"address":"ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      receivedPermissions.10.from:
-        "ethereum:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "ethereum:0x6B916DcCa661d23794e78509723A6f4348564847"
      receivedPermissions.9.from:
-        "ethereum:0x6B916DcCa661d23794e78509723A6f4348564847"
+        "ethereum:0xa230285d5683C74935aD14c446e137c8c8828438"
      receivedPermissions.8.from:
-        "ethereum:0xa230285d5683C74935aD14c446e137c8c8828438"
+        "ethereum:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      receivedPermissions.7.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.7.from:
-        "ethereum:0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "ethereum:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.7.role:
-        "admin"
+        ".guardian"
      receivedPermissions.7.via:
-        [{"address":"ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      receivedPermissions.6.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.6.from:
-        "ethereum:0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "ethereum:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      receivedPermissions.6.role:
-        ".guardian"
+        "admin"
      receivedPermissions.6.via:
+        [{"address":"ethereum:0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
    }
```

```diff
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
    }
```

Generated with discovered.json: 0x236a7f491945ba80b3612c377bd6607083cf5553

# Diff at Fri, 30 May 2025 06:55:34 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 21084957
- current block number: 21084957

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0x336f34bc9b5042a9cc32fe786d89e251c3910e4f

# Diff at Fri, 23 May 2025 09:40:54 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 21084957
- current block number: 21084957

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    EOA  (0x082b616Ec99167B2FEdee053F07db6795D4dA821) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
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
      directlyReceivedPermissions.3.from:
-        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
+        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      directlyReceivedPermissions.3.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.from:
-        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "0x6B916DcCa661d23794e78509723A6f4348564847"
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.from:
-        "0x6B916DcCa661d23794e78509723A6f4348564847"
+        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      directlyReceivedPermissions.1.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x415c8893D514F9BC5211d36eEDA4183226b84AA7) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract BlastMultisig 1 (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      receivedPermissions.14:
+        {"permission":"upgrade","from":"0xa230285d5683C74935aD14c446e137c8c8828438","role":"admin","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.13:
+        {"permission":"upgrade","from":"0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975","role":"admin","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.12.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.12.from:
-        "0xa230285d5683C74935aD14c446e137c8c8828438"
+        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.12.via:
-        [{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      receivedPermissions.12.role:
+        ".GUARDIAN"
      receivedPermissions.11.from:
-        "0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
+        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.11.role:
+        "admin"
      receivedPermissions.10.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.10.from:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.10.via:
+        [{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      receivedPermissions.9.from:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "0x98078db053902644191f93988341E31289E1C8FE"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.permission:
-        "challenge"
+        "upgrade"
      receivedPermissions.8.from:
-        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
+        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.8.via:
+        [{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      receivedPermissions.7.from:
-        "0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
+        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.from:
-        "0x98078db053902644191f93988341E31289E1C8FE"
+        "0x6B916DcCa661d23794e78509723A6f4348564847"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.5.from:
-        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.5.via:
-        [{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      receivedPermissions.5.role:
+        ".guardian"
      receivedPermissions.4.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.4.from:
-        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
+        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      receivedPermissions.4.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.4.via:
-        [{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      receivedPermissions.4.role:
+        ".CHALLENGER"
      receivedPermissions.3.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.3.via:
-        [{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      receivedPermissions.3.role:
+        ".challenger"
      receivedPermissions.2.from:
-        "0x6B916DcCa661d23794e78509723A6f4348564847"
+        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      receivedPermissions.2.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.2.role:
+        ".$admin"
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract BlastMultisig 2 (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      receivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0x55a1207cd9ad119fba9d62211ccda1e78c347321

# Diff at Mon, 12 May 2025 13:18:50 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5e25d362b71032c18a3417a2307d6923e1b5a519 block: 21084957
- current block number: 21084957

## Description

replace medium severity everywhere.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: Contract managing Yield Providers for ETH.
      fieldMeta.insuranceFeeBips.severity:
-        "MEDIUM"
+        "LOW"
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      fieldMeta.insuranceFeeBips.severity:
-        "MEDIUM"
+        "LOW"
    }
```

Generated with discovered.json: 0x44b3252516c869f9eb946e0a1958cde506bc6d7b

# Diff at Tue, 29 Apr 2025 08:19:00 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21084957
- current block number: 21084957

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","via":[]},{"permission":"upgrade","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}]
    }
```

```diff
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}]
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x415c8893D514F9BC5211d36eEDA4183226b84AA7","via":[]},{"permission":"upgrade","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}]
    }
```

```diff
    contract LaunchBridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}]
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","via":[]},{"permission":"propose","to":"0x082b616Ec99167B2FEdee053F07db6795D4dA821","via":[]},{"permission":"upgrade","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}]
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: Contract managing Yield Providers for ETH.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}]
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}]
    }
```

```diff
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05","description":"set and change address mappings.","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}]
    }
```

Generated with discovered.json: 0x50b1184950c4c0720a9892539187628fc937d836

# Diff at Thu, 27 Mar 2025 11:14:03 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21084957
- current block number: 21084957

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x751bd15b01cb148e0e5cfefd2655f7946de82ee2

# Diff at Wed, 19 Mar 2025 13:04:27 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21084957
- current block number: 21084957

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract undefined (0x082b616Ec99167B2FEdee053F07db6795D4dA821) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract BlastMultisig 1 (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x37d91059705772d4f5a34498f54b9e0749bfa46a

# Diff at Tue, 18 Mar 2025 08:12:30 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 21084957
- current block number: 21084957

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract BlastMultisig 1 (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      name:
-        "BlastMultisig"
+        "BlastMultisig 1"
    }
```

```diff
    contract BlastMultisig 2 (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      name:
-        "BridgeOwner"
+        "BlastMultisig 2"
    }
```

Generated with discovered.json: 0xb7f233cae118451506efc6bc50c5b9828843d6d6

# Diff at Tue, 04 Mar 2025 11:25:29 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21084957
- current block number: 21084957

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0x3064e68cdd6e265b3f0851f90569646cd46d99cd

# Diff at Tue, 04 Mar 2025 10:38:59 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21084957
- current block number: 21084957

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract DSRYieldProvider (0x0733F618118bF420b6b604c969498ecf143681a8) {
    +++ description: Yield Provider for DAI investing DAI into the MakerDAO DSR.
      sinceBlock:
+        19300419
    }
```

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        19300357
    }
```

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      sinceBlock:
+        19300355
    }
```

```diff
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      sinceBlock:
+        19300361
    }
```

```diff
    contract LidoYieldProvider (0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db) {
    +++ description: Yield Provider for ETH investing ETH into stETH.
      sinceBlock:
+        19300417
    }
```

```diff
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      sinceBlock:
+        19300385
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        19300359
    }
```

```diff
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        19300366
    }
```

```diff
    contract LaunchBridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      sinceBlock:
+        18602739
    }
```

```diff
    contract BridgeOwner (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      sinceBlock:
+        18574084
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        19300360
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        19300368
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        19300358
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: Contract managing Yield Providers for ETH.
      sinceBlock:
+        19300362
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      sinceBlock:
+        19300363
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        19300369
    }
```

```diff
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        19300354
    }
```

Generated with discovered.json: 0x4879e86fc5514c43d3f67ca682654162775d02d3

# Diff at Wed, 26 Feb 2025 10:32:32 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21084957
- current block number: 21084957

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

Generated with discovered.json: 0xf87665a181f48adebbac76d96bc6e855aeeadbda

# Diff at Fri, 21 Feb 2025 14:05:21 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21084957
- current block number: 21084957

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      severity:
+        "HIGH"
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x1ee061059024a79e08269c743427b56fb5816081

# Diff at Fri, 21 Feb 2025 08:59:16 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21084957
- current block number: 21084957

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      categories:
-        ["Gateways&Escrows"]
    }
```

Generated with discovered.json: 0x7dd6e55af8e43a0fa837ffc72a7718feb22f612c

# Diff at Mon, 10 Feb 2025 19:03:44 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21084957
- current block number: 21084957

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0xb2f4fba18d14845386d2666f588410b64a8bd4ba

# Diff at Tue, 04 Feb 2025 12:30:50 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21084957
- current block number: 21084957

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.from:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "0xE064B565Cf2A312a3e66Fe4118890583727380C0"
      receivedPermissions.3.description:
+        "set and change address mappings."
      receivedPermissions.3.via:
+        [{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      receivedPermissions.2.permission:
-        "configure"
+        "interact"
      receivedPermissions.2.from:
-        "0xE064B565Cf2A312a3e66Fe4118890583727380C0"
+        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      receivedPermissions.2.description:
-        "set and change address mappings."
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.2.via:
-        [{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      receivedPermissions.1.permission:
-        "configure"
+        "guard"
      receivedPermissions.1.from:
-        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0xa9836c33d4c045291f505b58c9b60a7cdd041808

# Diff at Mon, 20 Jan 2025 11:09:19 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21084957
- current block number: 21084957

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
    }
```

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      directlyReceivedPermissions.9.target:
-        "0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
      directlyReceivedPermissions.9.from:
+        "0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
      directlyReceivedPermissions.8.target:
-        "0xa230285d5683C74935aD14c446e137c8c8828438"
      directlyReceivedPermissions.8.from:
+        "0xa230285d5683C74935aD14c446e137c8c8828438"
      directlyReceivedPermissions.7.target:
-        "0x98078db053902644191f93988341E31289E1C8FE"
      directlyReceivedPermissions.7.from:
+        "0x98078db053902644191f93988341E31289E1C8FE"
      directlyReceivedPermissions.6.target:
-        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      directlyReceivedPermissions.6.from:
+        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      directlyReceivedPermissions.5.target:
-        "0x6B916DcCa661d23794e78509723A6f4348564847"
      directlyReceivedPermissions.5.from:
+        "0x6B916DcCa661d23794e78509723A6f4348564847"
      directlyReceivedPermissions.4.target:
-        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      directlyReceivedPermissions.4.from:
+        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      directlyReceivedPermissions.3.target:
-        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      directlyReceivedPermissions.3.from:
+        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      directlyReceivedPermissions.2.target:
-        "0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      directlyReceivedPermissions.2.from:
+        "0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      directlyReceivedPermissions.1.target:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      directlyReceivedPermissions.1.from:
+        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      directlyReceivedPermissions.0.target:
-        "0xE064B565Cf2A312a3e66Fe4118890583727380C0"
      directlyReceivedPermissions.0.from:
+        "0xE064B565Cf2A312a3e66Fe4118890583727380C0"
    }
```

```diff
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      issuedPermissions.0.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
    }
```

```diff
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      receivedPermissions.12.target:
-        "0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
      receivedPermissions.12.from:
+        "0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
      receivedPermissions.11.target:
-        "0xa230285d5683C74935aD14c446e137c8c8828438"
      receivedPermissions.11.from:
+        "0xa230285d5683C74935aD14c446e137c8c8828438"
      receivedPermissions.10.target:
-        "0x98078db053902644191f93988341E31289E1C8FE"
      receivedPermissions.10.from:
+        "0x98078db053902644191f93988341E31289E1C8FE"
      receivedPermissions.9.target:
-        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      receivedPermissions.9.from:
+        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      receivedPermissions.8.target:
-        "0x6B916DcCa661d23794e78509723A6f4348564847"
      receivedPermissions.8.from:
+        "0x6B916DcCa661d23794e78509723A6f4348564847"
      receivedPermissions.7.target:
-        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      receivedPermissions.7.from:
+        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      receivedPermissions.6.target:
-        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      receivedPermissions.6.from:
+        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      receivedPermissions.5.target:
-        "0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      receivedPermissions.5.from:
+        "0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
      receivedPermissions.4.target:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.4.from:
+        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.3.target:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.3.from:
+        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
      receivedPermissions.2.target:
-        "0xE064B565Cf2A312a3e66Fe4118890583727380C0"
      receivedPermissions.2.from:
+        "0xE064B565Cf2A312a3e66Fe4118890583727380C0"
      receivedPermissions.1.target:
-        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      receivedPermissions.1.from:
+        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      receivedPermissions.0.target:
-        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      receivedPermissions.0.from:
+        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      directlyReceivedPermissions.0.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
      directlyReceivedPermissions.0.from:
+        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.1.target:
-        "0x415c8893D514F9BC5211d36eEDA4183226b84AA7"
      issuedPermissions.1.to:
+        "0x415c8893D514F9BC5211d36eEDA4183226b84AA7"
      issuedPermissions.0.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract LaunchBridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C"
      issuedPermissions.0.to:
+        "0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C"
    }
```

```diff
    contract BridgeOwner (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d"
      receivedPermissions.0.from:
+        "0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d"
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.1.target:
-        "0x082b616Ec99167B2FEdee053F07db6795D4dA821"
      issuedPermissions.1.to:
+        "0x082b616Ec99167B2FEdee053F07db6795D4dA821"
      issuedPermissions.0.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: Contract managing Yield Providers for ETH.
      issuedPermissions.0.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      issuedPermissions.0.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
    }
```

```diff
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

Generated with discovered.json: 0x024b72a9859fd8b21cea24c6eacc40aca81fe4ca

# Diff at Wed, 08 Jan 2025 08:59:01 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 21084957
- current block number: 21084957

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0x5f11551b9ea8e37340906047bca04d2003726e17

# Diff at Fri, 01 Nov 2024 12:09:08 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 21084957
- current block number: 21084957

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21084957 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      directlyReceivedPermissions.4.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      receivedPermissions.7.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0x4fdc678d5c1ed9d013292a90b0e86abefae2d4a4

# Diff at Thu, 31 Oct 2024 10:16:18 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@84a13943cfff44401b50d4994977c7433a8d7a1d block: 20921743
- current block number: 21084957

## Description

Config related (new shape match).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20921743 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.1.via.0:
+        {"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","delay":0}
    }
```

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"configure","target":"0xE064B565Cf2A312a3e66Fe4118890583727380C0","description":"set and change address mappings."},{"permission":"upgrade","target":"0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"},{"permission":"upgrade","target":"0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"},{"permission":"upgrade","target":"0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"},{"permission":"upgrade","target":"0x697402166Fbf2F22E970df8a6486Ef171dbfc524","description":"upgrading bridge implementation allows to access all funds and change every system component."},{"permission":"upgrade","target":"0x6B916DcCa661d23794e78509723A6f4348564847"},{"permission":"upgrade","target":"0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"},{"permission":"upgrade","target":"0x98078db053902644191f93988341E31289E1C8FE"},{"permission":"upgrade","target":"0xa230285d5683C74935aD14c446e137c8c8828438"},{"permission":"upgrade","target":"0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"configure","target":"0xE064B565Cf2A312a3e66Fe4118890583727380C0","description":"set and change address mappings."},{"permission":"upgrade","target":"0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"},{"permission":"upgrade","target":"0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"},{"permission":"upgrade","target":"0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"},{"permission":"upgrade","target":"0x697402166Fbf2F22E970df8a6486Ef171dbfc524","description":"upgrading bridge implementation allows to access all funds and change every system component."},{"permission":"upgrade","target":"0x6B916DcCa661d23794e78509723A6f4348564847"},{"permission":"upgrade","target":"0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"},{"permission":"upgrade","target":"0x98078db053902644191f93988341E31289E1C8FE"},{"permission":"upgrade","target":"0xa230285d5683C74935aD14c446e137c8c8828438"},{"permission":"upgrade","target":"0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"}]
    }
```

```diff
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      issuedPermissions.0.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0:
+        {"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","delay":0}
    }
```

```diff
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      receivedPermissions.12:
+        {"permission":"upgrade","target":"0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.11:
+        {"permission":"upgrade","target":"0xa230285d5683C74935aD14c446e137c8c8828438","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.10:
+        {"permission":"upgrade","target":"0x98078db053902644191f93988341E31289E1C8FE","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.9:
+        {"permission":"upgrade","target":"0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","target":"0x6B916DcCa661d23794e78509723A6f4348564847","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0x697402166Fbf2F22E970df8a6486Ef171dbfc524","description":"upgrading bridge implementation allows to access all funds and change every system component.","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb","via":[{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]}
      receivedPermissions.3:
+        {"permission":"guard","target":"0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"}
      receivedPermissions.2.permission:
-        "guard"
+        "configure"
      receivedPermissions.2.target:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "0xE064B565Cf2A312a3e66Fe4118890583727380C0"
      receivedPermissions.2.description:
+        "set and change address mappings."
      receivedPermissions.2.via:
+        [{"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883"}]
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.2.via.0:
+        {"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","delay":0}
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0:
+        {"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","delay":0,"description":"upgrading bridge implementation allows to access all funds and change every system component."}
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0:
+        {"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","delay":0}
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.2.via.0:
+        {"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","delay":0}
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: Contract managing Yield Providers for ETH.
      issuedPermissions.0.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0:
+        {"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","delay":0}
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      issuedPermissions.0.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0:
+        {"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","delay":0}
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0:
+        {"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","delay":0}
    }
```

```diff
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      issuedPermissions.0.via.0:
+        {"address":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","delay":0,"description":"set and change address mappings."}
    }
```

Generated with discovered.json: 0x654059fa7af8ba369109b23366a10be3d7eeddaf

# Diff at Tue, 29 Oct 2024 13:05:01 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 20921743
- current block number: 20921743

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20921743 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta:
+        {"FINALIZATION_PERIOD_SECONDS":{"description":"Challenge period (Number of seconds until a state root is finalized)."}}
    }
```

Generated with discovered.json: 0xcae4dbacefc716968d5b6606979fe780b86fc417

# Diff at Mon, 21 Oct 2024 12:43:06 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20921743
- current block number: 20921743

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20921743 (main branch discovery), not current.

```diff
    contract DSRYieldProvider (0x0733F618118bF420b6b604c969498ecf143681a8) {
    +++ description: Yield Provider for DAI investing DAI into the MakerDAO DSR.
      descriptions:
-        ["Yield Provider for DAI investing DAI into the MakerDAO DSR."]
      description:
+        "Yield Provider for DAI investing DAI into the MakerDAO DSR."
    }
```

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      descriptions:
-        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
      description:
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
    }
```

```diff
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      descriptions:
-        ["Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2."]
      description:
+        "Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2."
    }
```

```diff
    contract LidoYieldProvider (0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db) {
    +++ description: Yield Provider for ETH investing ETH into stETH.
      descriptions:
-        ["Yield Provider for ETH investing ETH into stETH."]
      description:
+        "Yield Provider for ETH investing ETH into stETH."
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      descriptions:
-        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      description:
+        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
    }
```

```diff
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      descriptions:
-        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      description:
+        "Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      descriptions:
-        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
      description:
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      descriptions:
-        ["A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."]
      description:
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      descriptions:
-        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
      description:
+        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: Contract managing Yield Providers for ETH.
      descriptions:
-        ["Contract managing Yield Providers for ETH."]
      description:
+        "Contract managing Yield Providers for ETH."
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      descriptions:
-        ["Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI)."]
      description:
+        "Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI)."
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      descriptions:
-        ["Used to bridge ERC-721 tokens from host chain to this chain."]
      description:
+        "Used to bridge ERC-721 tokens from host chain to this chain."
    }
```

```diff
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      descriptions:
-        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      description:
+        "Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
    }
```

Generated with discovered.json: 0xe6ec803978363407182b5b2c3b208cff240fa54d

# Diff at Mon, 21 Oct 2024 11:04:43 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20921743
- current block number: 20921743

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20921743 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades.1.2:
+        ["0xA280aEBF81c917DbD2aA1b39f979dfECEc9e4391"]
      values.$pastUpgrades.1.1:
-        ["0xA280aEBF81c917DbD2aA1b39f979dfECEc9e4391"]
+        "0xb813416a1e599fbebc813b4e9a8c29e5d94d45e8da6e10e86935768caed38e98"
      values.$pastUpgrades.0.2:
+        ["0xd7bfDa9B3b014b16bada89F206607a8Ac7c6FB32"]
      values.$pastUpgrades.0.1:
-        ["0xd7bfDa9B3b014b16bada89F206607a8Ac7c6FB32"]
+        "0xf82923e94578148fd33c7e506f9e5db98ca060c911b41c5b6697d167738dd6a0"
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades.0.2:
+        ["0xA150f19B681a06E1a0B7E03934299a9bf9238cb7"]
      values.$pastUpgrades.0.1:
-        ["0xA150f19B681a06E1a0B7E03934299a9bf9238cb7"]
+        "0xbe85666f88251637a983ac9ef301efcaa2fb56f8303b769b634404955be5dabf"
    }
```

```diff
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.2.2:
+        ["0x84efcFCE2dEe08072d5D57BF232D379b6E92A836"]
      values.$pastUpgrades.2.1:
-        ["0x84efcFCE2dEe08072d5D57BF232D379b6E92A836"]
+        "0xcd5f72853d01d93a1fbf3d219a77c7f0243b0fd537d14737c3b0691f0897d67c"
      values.$pastUpgrades.1.2:
+        ["0xe7406f6d89a14aC3Fc28530479327948ea500659"]
      values.$pastUpgrades.1.1:
-        ["0xe7406f6d89a14aC3Fc28530479327948ea500659"]
+        "0x718f17591631857e26554f08b52874c1826d990a5c53d8496b12c860509615ed"
      values.$pastUpgrades.0.2:
+        ["0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"]
      values.$pastUpgrades.0.1:
-        ["0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"]
+        "0xb9df50a5931e96f2c6f8055055cf2943009705a369b845fbb3e0202a7b897223"
    }
```

```diff
    contract LaunchBridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      values.$pastUpgrades.2.2:
+        ["0x0bD88b59D580549285f0A207Db5F06bf24a8e561"]
      values.$pastUpgrades.2.1:
-        ["0x0bD88b59D580549285f0A207Db5F06bf24a8e561"]
+        "0x57c1c448e2afa4910ac0637260bcca28a4f0cd0b32abb001b261338962d38052"
      values.$pastUpgrades.1.2:
+        ["0x829e8Bf84569A0B2da7B27f975F026fDb6e0a774"]
      values.$pastUpgrades.1.1:
-        ["0x829e8Bf84569A0B2da7B27f975F026fDb6e0a774"]
+        "0xb325f82fb0bd7454471789a44740a7bd3a81690a4e9c411e5c53e9412de149ca"
      values.$pastUpgrades.0.2:
+        ["0xa01Def05A37850b2e13C8c839AA268845Df14276"]
      values.$pastUpgrades.0.1:
-        ["0xa01Def05A37850b2e13C8c839AA268845Df14276"]
+        "0xb7f9a32a4d0d38440243d90730e7048ab1eea8c5301da80805131205a7759b4e"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades.0.2:
+        ["0xBF21bc9AFaF817145B3886caDAF0860A2A0D782F"]
      values.$pastUpgrades.0.1:
-        ["0xBF21bc9AFaF817145B3886caDAF0860A2A0D782F"]
+        "0x56b371e38c6925d31d80525dc061b211c4c5070dfea14e6e34036f731443c516"
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades.2.2:
+        ["0x1C90963D451316E3DBFdD5A30354EE56C29016EB"]
      values.$pastUpgrades.2.1:
-        ["0x1C90963D451316E3DBFdD5A30354EE56C29016EB"]
+        "0xf9716c8e311c27decc5858f10b2a2c83ef3d8ce3958cfb242df5415a75b1e6eb"
      values.$pastUpgrades.1.2:
+        ["0xaEbA6c3042B463DfAA6A2DFA96486D5A92186cFF"]
      values.$pastUpgrades.1.1:
-        ["0xaEbA6c3042B463DfAA6A2DFA96486D5A92186cFF"]
+        "0x4e7b5b82e00b92a5b0380e3a47801760a35f00462793f28926184e984cddc478"
      values.$pastUpgrades.0.2:
+        ["0x1c952514f0353d84d9ad35BcfB8E9Ea979289031"]
      values.$pastUpgrades.0.1:
-        ["0x1c952514f0353d84d9ad35BcfB8E9Ea979289031"]
+        "0x6294e04e136d66468e369543e2789863e2f036ab8e80d473d6808e414c3e233a"
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.0.2:
+        ["0x3B01aDF2f199144233A536b08244d63e5eb691B8"]
      values.$pastUpgrades.0.1:
-        ["0x3B01aDF2f199144233A536b08244d63e5eb691B8"]
+        "0x90946309f20c1cbbf4e4204b8f1aebb438908064a941cbd0882028dbe04dab22"
    }
```

Generated with discovered.json: 0x1950acbccf345dbf152e230d91647a664bec1c3b

# Diff at Wed, 16 Oct 2024 11:35:10 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 20921743
- current block number: 20921743

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20921743 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
    }
```

```diff
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      roles:
-        ["Challenger","Guardian"]
      receivedPermissions.2:
+        {"permission":"guard","target":"0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"}
      receivedPermissions.1:
+        {"permission":"configure","target":"0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."}
      receivedPermissions.0.permission:
-        "configure"
+        "challenge"
      receivedPermissions.0.target:
-        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76"
      receivedPermissions.0.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.1.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x415c8893D514F9BC5211d36eEDA4183226b84AA7"
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}
      issuedPermissions.1:
+        {"permission":"propose","target":"0x082b616Ec99167B2FEdee053F07db6795D4dA821","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
    }
```

Generated with discovered.json: 0x41bdcabe0915cb0b2b769a7aa71a1d620238d40b

# Diff at Mon, 14 Oct 2024 10:49:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20921743
- current block number: 20921743

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20921743 (main branch discovery), not current.

```diff
    contract DSRYieldProvider (0x0733F618118bF420b6b604c969498ecf143681a8) {
    +++ description: Yield Provider for DAI investing DAI into the MakerDAO DSR.
      sourceHashes:
+        ["0xb4bd2b8453fbde4b776b6b9653139c16e0c673e589025d3d3fe553933fdab859"]
    }
```

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes:
+        ["0xb3a50793a004e7679dcb326be57efe8df5bea72fc250e4fc7505b2c5dc53fb86","0xd40fa201f3d213c5e7a8e44bcd59d3f28c198741c50a733c20af045c60a2914d"]
    }
```

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      sourceHashes:
+        ["0xb6eaecb36b3255721e6a4b99c79ab661b8c1691f6d6e630956458b67ae012104"]
    }
```

```diff
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      sourceHashes:
+        ["0x25b3b37613a93de74b5c7b795eb7f1446dfea8b9e763cfebe29c2f2881acfbb3","0x9b25fea33ece84240133b9633d6edebfa268b929644604f9ec3ef4fbcd97ac60"]
    }
```

```diff
    contract LidoYieldProvider (0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db) {
    +++ description: Yield Provider for ETH investing ETH into stETH.
      sourceHashes:
+        ["0x085a7e18c46eb9d391f5ffaf3469ac7fcb4a361abf098f4aee3e6f4c03670368"]
    }
```

```diff
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes:
+        ["0xb3a50793a004e7679dcb326be57efe8df5bea72fc250e4fc7505b2c5dc53fb86","0x5287b087cec2244d57a3cea230c0c70a9b5fd8d4fdca71f7d85d34a8a22792b1"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes:
+        ["0x20a2eb4d3677fc8a15e944f7b1843acd01b2e92acdc4c7a7f7a35b07b891149b","0x62b0361291c40e624393723bdac21e4ecdb590904474346417c941734984bb25"]
    }
```

```diff
    contract LaunchBridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      sourceHashes:
+        ["0x73794f4d5d902d84fab5db7010571b31475a0a5d0de21348cbea9f221964a26a","0x5c353b5bca59f0970c0a2ab9d5bebc21738761aa447e35d48814660b52ae9955"]
    }
```

```diff
    contract BridgeOwner (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      sourceHashes:
+        ["0x25b3b37613a93de74b5c7b795eb7f1446dfea8b9e763cfebe29c2f2881acfbb3","0xf5e9d1b6ac4bf84529eacc8e29c0731ef1524f2a84cbd91fb9840cf631cfff7c"]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes:
+        ["0xb3a50793a004e7679dcb326be57efe8df5bea72fc250e4fc7505b2c5dc53fb86","0x3199ce561d915dec4e96a05f056d262ab4af7342a28a8c1b65b73aad49850d0e"]
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes:
+        ["0xb3a50793a004e7679dcb326be57efe8df5bea72fc250e4fc7505b2c5dc53fb86","0x373b0cddb16922a75ab98dfce0c4913a0970c018bfa1d55d123d4ff6511179a6"]
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: Contract managing Yield Providers for ETH.
      sourceHashes:
+        ["0x25b3b37613a93de74b5c7b795eb7f1446dfea8b9e763cfebe29c2f2881acfbb3","0x5d1416fc2e9565203ff83a5f989b55c635a3c9c11d7655a7d7f8e4a2e63ede7d"]
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      sourceHashes:
+        ["0x25b3b37613a93de74b5c7b795eb7f1446dfea8b9e763cfebe29c2f2881acfbb3","0xf99e492f3d76fa74e24ea285b4e7de6199ab1f71a8de99f523785133dac44581"]
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes:
+        ["0xb3a50793a004e7679dcb326be57efe8df5bea72fc250e4fc7505b2c5dc53fb86","0x17f0c97db13062aa8299e78c5d1a68b5152ce948b2fe10e5283857bd6a15ce4f"]
    }
```

```diff
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sourceHashes:
+        ["0xdc86a850f11dc2b5c0472a05d0e3c14f239baf2c3b1ab19631591b0827985380"]
    }
```

Generated with discovered.json: 0x283fe44c581b2f8b94c41dac3552f53a413107d2

# Diff at Wed, 09 Oct 2024 13:09:00 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@37683e2b3d0587372f886eef49e921277810c8bf block: 20921743
- current block number: 20921743

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20921743 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      receivedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      descriptions:
+        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
    }
```

Generated with discovered.json: 0x275e73455341fbccfe83604eb8606015aa998bbb

# Diff at Tue, 08 Oct 2024 16:23:05 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@bca55174129419533cd4173605c170ea99ac6f98 block: 20661171
- current block number: 20921743

## Description

Use discovery driven data.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20661171 (main branch discovery), not current.

```diff
    contract DSRYieldProvider (0x0733F618118bF420b6b604c969498ecf143681a8) {
    +++ description: Yield Provider for DAI investing DAI into the MakerDAO DSR.
      descriptions:
+        ["Yield Provider for DAI investing DAI into the MakerDAO DSR."]
    }
```

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      template:
+        "opstack/OptimismPortal"
      descriptions:
+        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
    }
```

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      receivedPermissions.11:
-        {"permission":"upgrade","target":"0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873"}
      receivedPermissions.10:
-        {"permission":"upgrade","target":"0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6"}
      receivedPermissions.4.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
    }
```

```diff
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2.
      descriptions:
+        ["Custom bridge gateway for Blast that allows the Operators to reinvest L1 tokens while they are bridged to the L2."]
    }
```

```diff
    contract LidoYieldProvider (0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db) {
    +++ description: Yield Provider for ETH investing ETH into stETH.
      descriptions:
+        ["Yield Provider for ETH investing ETH into stETH."]
    }
```

```diff
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      roles:
+        ["Challenger","Guardian"]
      receivedPermissions:
+        [{"permission":"configure","target":"0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."}]
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.target:
-        "0x364289230b8cc7d9120eF962AF37ebCFe23cE883"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
      template:
+        "opstack/SystemConfig"
      descriptions:
+        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
    }
```

```diff
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) {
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
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      template:
+        "opstack/L1StandardBridge"
      descriptions:
+        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
      categories:
+        ["Gateways&Escrows"]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      template:
+        "opstack/OptimismMintableERC20Factory"
      descriptions:
+        ["A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."]
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      template:
+        "opstack/L2OutputOracle"
      descriptions:
+        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: Contract managing Yield Providers for ETH.
      descriptions:
+        ["Contract managing Yield Providers for ETH."]
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI).
      descriptions:
+        ["Contract escrowing stablecoins and managing Yield Providers for stablecoins (like for example DAI)."]
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      template:
+        "opstack/L1ERC721Bridge"
      descriptions:
+        ["Used to bridge ERC-721 tokens from host chain to this chain."]
    }
```

```diff
-   Status: DELETED
    contract Insurance (0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6)
    +++ description: None
```

```diff
-   Status: DELETED
    contract Insurance (0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873)
    +++ description: None
```

Generated with discovered.json: 0x05766ad6e7bc3f039704cf4f8fafb808b23d4b4b

# Diff at Tue, 01 Oct 2024 10:50:07 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20661171
- current block number: 20661171

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20661171 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-02-24T22:26:11.000Z",["0xd7bfDa9B3b014b16bada89F206607a8Ac7c6FB32"]],["2024-03-27T01:00:59.000Z",["0xA280aEBF81c917DbD2aA1b39f979dfECEc9e4391"]]]
    }
```

```diff
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-02-24T22:20:35.000Z",["0xA150f19B681a06E1a0B7E03934299a9bf9238cb7"]]]
    }
```

```diff
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-02-24T22:16:35.000Z",["0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"]],["2024-02-24T22:25:11.000Z",["0xe7406f6d89a14aC3Fc28530479327948ea500659"]],["2024-02-27T01:32:47.000Z",["0x84efcFCE2dEe08072d5D57BF232D379b6E92A836"]]]
      values.$upgradeCount:
+        3
    }
```

```diff
    contract LaunchBridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-11-19T01:59:47.000Z",["0xa01Def05A37850b2e13C8c839AA268845Df14276"]],["2023-12-11T19:01:59.000Z",["0x829e8Bf84569A0B2da7B27f975F026fDb6e0a774"]],["2024-02-19T01:12:23.000Z",["0x0bD88b59D580549285f0A207Db5F06bf24a8e561"]]]
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-02-24T22:24:35.000Z",["0xBF21bc9AFaF817145B3886caDAF0860A2A0D782F"]]]
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-02-24T22:25:35.000Z",["0x1c952514f0353d84d9ad35BcfB8E9Ea979289031"]],["2024-02-29T09:56:59.000Z",["0xaEbA6c3042B463DfAA6A2DFA96486D5A92186cFF"]],["2024-07-16T03:45:47.000Z",["0x1C90963D451316E3DBFdD5A30354EE56C29016EB"]]]
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-02-24T22:24:23.000Z",["0x3B01aDF2f199144233A536b08244d63e5eb691B8"]]]
    }
```

```diff
    contract Insurance (0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract Insurance (0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

Generated with discovered.json: 0xcfb42636cbc1fe3f8d87d1234f42014f5df2a21b

# Diff at Mon, 02 Sep 2024 06:44:16 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8fcb30f6c613b5454aa9ecdec05a118442e9dc7b block: 20317887
- current block number: 20661171

## Description

USDYieldManager contract is upgraded to change the immutable constant PSM to the [new price stability module 'LITE-PSM-USDC-A'](https://vote.makerdao.com/executive/template-executive-vote-lite-psm-usdc-a-phase-2-setup-august-22-2024) by MakerDAO.

## Watched changes

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: None
      values.$implementation:
-        "0xE1cB7358311eCc408e1EFC47ceDc6740A8F68013"
+        "0xeCDdf748A60E23609c07af6CA3856744B139B911"
    }
```

## Source code changes

```diff
.../USDYieldManager/USDYieldManager.sol            | 25 ++++++++++++++--------
 1 file changed, 16 insertions(+), 9 deletions(-)
```

Generated with discovered.json: 0x77eb9fea3bccc1e71fd3c0ab81a739c8ab32a583

# Diff at Fri, 30 Aug 2024 07:51:32 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20317887
- current block number: 20317887

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20317887 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      receivedPermissions.11.via:
-        []
      receivedPermissions.10.via:
-        []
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
    contract BridgeOwner (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x26d0d903cf1bd821fbb66fb1166263964a0cadd0

# Diff at Fri, 23 Aug 2024 09:51:27 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20317887
- current block number: 20317887

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20317887 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract LaunchBridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      values.$upgradeCount:
+        3
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: None
      values.$upgradeCount:
+        3
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract Insurance (0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract Insurance (0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

Generated with discovered.json: 0xeefc75d66ebcf4bcfe51051346a30ffe199caf10

# Diff at Wed, 21 Aug 2024 10:02:12 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20317887
- current block number: 20317887

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20317887 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb","0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115","0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9","0x697402166Fbf2F22E970df8a6486Ef171dbfc524","0x6B916DcCa661d23794e78509723A6f4348564847","0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76","0x98078db053902644191f93988341E31289E1C8FE","0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6","0xa230285d5683C74935aD14c446e137c8c8828438","0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975","0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873"],"configure":["0xE064B565Cf2A312a3e66Fe4118890583727380C0"]}
      receivedPermissions:
+        [{"permission":"configure","target":"0xE064B565Cf2A312a3e66Fe4118890583727380C0","via":[]},{"permission":"upgrade","target":"0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb","via":[]},{"permission":"upgrade","target":"0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115","via":[]},{"permission":"upgrade","target":"0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9","via":[]},{"permission":"upgrade","target":"0x697402166Fbf2F22E970df8a6486Ef171dbfc524","via":[]},{"permission":"upgrade","target":"0x6B916DcCa661d23794e78509723A6f4348564847","via":[]},{"permission":"upgrade","target":"0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76","via":[]},{"permission":"upgrade","target":"0x98078db053902644191f93988341E31289E1C8FE","via":[]},{"permission":"upgrade","target":"0xa230285d5683C74935aD14c446e137c8c8828438","via":[]},{"permission":"upgrade","target":"0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975","via":[]},{"permission":"upgrade","target":"0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6","via":[]},{"permission":"upgrade","target":"0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873","via":[]}]
    }
```

```diff
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

```diff
    contract LaunchBridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C","via":[]}]
    }
```

```diff
    contract BridgeOwner (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

```diff
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

```diff
    contract Insurance (0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

```diff
    contract Insurance (0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

```diff
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"configure","target":"0x364289230b8cc7d9120eF962AF37ebCFe23cE883","via":[]}]
    }
```

Generated with discovered.json: 0x1318dd2a0af906c783808d5fdf134705f2461b47

# Diff at Fri, 09 Aug 2024 11:58:44 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 20317887
- current block number: 20317887

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20317887 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      assignedPermissions.upgrade.10:
-        "0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
+        "0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873"
      assignedPermissions.upgrade.9:
-        "0x6B916DcCa661d23794e78509723A6f4348564847"
+        "0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"
      assignedPermissions.upgrade.8:
-        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
+        "0xa230285d5683C74935aD14c446e137c8c8828438"
      assignedPermissions.upgrade.7:
-        "0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873"
+        "0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6"
      assignedPermissions.upgrade.6:
-        "0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6"
+        "0x98078db053902644191f93988341E31289E1C8FE"
      assignedPermissions.upgrade.4:
-        "0x98078db053902644191f93988341E31289E1C8FE"
+        "0x6B916DcCa661d23794e78509723A6f4348564847"
      assignedPermissions.upgrade.3:
-        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
+        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
      assignedPermissions.upgrade.2:
-        "0xa230285d5683C74935aD14c446e137c8c8828438"
+        "0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9"
      assignedPermissions.upgrade.0:
-        "0x697402166Fbf2F22E970df8a6486Ef171dbfc524"
+        "0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb"
    }
```

Generated with discovered.json: 0xe370735166d156dbd90132dc22198e3271d71f0c

# Diff at Fri, 09 Aug 2024 10:08:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20317887
- current block number: 20317887

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20317887 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb","0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115","0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9","0x697402166Fbf2F22E970df8a6486Ef171dbfc524","0x6B916DcCa661d23794e78509723A6f4348564847","0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76","0x98078db053902644191f93988341E31289E1C8FE","0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6","0xa230285d5683C74935aD14c446e137c8c8828438","0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975","0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873"]
      assignedPermissions.owner:
-        ["0xE064B565Cf2A312a3e66Fe4118890583727380C0"]
      assignedPermissions.upgrade:
+        ["0x697402166Fbf2F22E970df8a6486Ef171dbfc524","0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115","0xa230285d5683C74935aD14c446e137c8c8828438","0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb","0x98078db053902644191f93988341E31289E1C8FE","0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76","0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6","0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873","0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9","0x6B916DcCa661d23794e78509723A6f4348564847","0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975"]
      assignedPermissions.configure:
+        ["0xE064B565Cf2A312a3e66Fe4118890583727380C0"]
    }
```

```diff
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      values.$multisigThreshold:
-        "3 of 5 (60%)"
      values.getOwners:
-        ["0x6520ad883d3D76f0120443c72AD7463cab2439a4","0x480Ea8bA8De8d05A30F4f4CBedE1e28E05aE1B2C","0xf97eC9b92Efda3afe52945B4e9adE0394C9E705d","0xAb5972612e8CEe66f246feaCB8D500DF3C6cfADA","0x2cF48F69a61261e67e3317D28Cf0EdD1aCAfA03d"]
      values.getThreshold:
-        3
      values.$members:
+        ["0x6520ad883d3D76f0120443c72AD7463cab2439a4","0x480Ea8bA8De8d05A30F4f4CBedE1e28E05aE1B2C","0xf97eC9b92Efda3afe52945B4e9adE0394C9E705d","0xAb5972612e8CEe66f246feaCB8D500DF3C6cfADA","0x2cF48F69a61261e67e3317D28Cf0EdD1aCAfA03d"]
      values.$threshold:
+        3
      values.multisigThreshold:
+        "3 of 5 (60%)"
    }
```

```diff
    contract BridgeOwner (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d"]
      assignedPermissions.upgrade:
+        ["0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d"]
      values.$multisigThreshold:
-        "3 of 5 (60%)"
      values.getOwners:
-        ["0x49d495DE356259458120bfd7bCB463CFb6D6c6BA","0xb7c719eB2649c1F03bFab68b0AAa35AD538a7cC8","0x1f97306039530ADB4173C3786e86fab5e6b90F41","0x6a356C0EAA560f00127Adf5108FfAf503b9f1e11","0x46e31F27Df5047D7Fad9b1E8DFFec635cF6efAcF"]
      values.getThreshold:
-        3
      values.$members:
+        ["0x49d495DE356259458120bfd7bCB463CFb6D6c6BA","0xb7c719eB2649c1F03bFab68b0AAa35AD538a7cC8","0x1f97306039530ADB4173C3786e86fab5e6b90F41","0x6a356C0EAA560f00127Adf5108FfAf503b9f1e11","0x46e31F27Df5047D7Fad9b1E8DFFec635cF6efAcF"]
      values.$threshold:
+        3
      values.multisigThreshold:
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0x8668975cc5917b7f754d3dba2e2b0e39cc6b7e4c

# Diff at Tue, 30 Jul 2024 11:11:07 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b2b6471ff62871f4956541f42ec025c356c08f7e block: 20317887
- current block number: 20317887

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20317887 (main branch discovery), not current.

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: None
      fieldMeta:
+        {"gasLimit":{"severity":"LOW","description":"Gas limit for blocks on L2."}}
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: None
      fieldMeta:
+        {"insuranceFeeBips":{"severity":"MEDIUM","description":"Insurance fee taken from positive yields"}}
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: None
      fieldMeta:
+        {"insuranceFeeBips":{"severity":"MEDIUM","description":"Insurance fee taken from positive yields"}}
    }
```

Generated with discovered.json: 0x06e5f4fa7163e9ba26f1ac71a9f5417d0f521b2c

# Diff at Tue, 16 Jul 2024 08:31:24 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4cebc868d0be9a9868d2842c2670f1974594c48e block: 19976249
- current block number: 20317887

## Description

A new L2OutputOracle implementation is deployed in order to change the constant FINALIZATION_PERIOD_SECONDS (challenge period) from 12 to 7 days.

## Watched changes

```diff
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76) {
    +++ description: None
      values.$implementation:
-        "0xaEbA6c3042B463DfAA6A2DFA96486D5A92186cFF"
+        "0x1C90963D451316E3DBFdD5A30354EE56C29016EB"
      values.FINALIZATION_PERIOD_SECONDS:
-        1036800
+        604800
      values.finalizationPeriodSeconds:
-        1036800
+        604800
    }
```

Generated with discovered.json: 0xffe3764813ca09ee3350871b64f6453b893cfed7

# Diff at Wed, 29 May 2024 14:56:01 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@d0877009edde2713b2b4f20a593b40156f5de045 block: 19966417
- current block number: 19976249

## Description

Config related: Owner is upgrade admin.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19966417 (main branch discovery), not current.

```diff
    contract LaunchBridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      upgradeability.admin:
-        "0x0000000000000000000000000000000000000000"
+        "0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C"
    }
```

Generated with discovered.json: 0x4aae1613d57de7e3527114f668b01cb0dba6ccf3

# Diff at Tue, 28 May 2024 05:57:09 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@dbc274621a752b9a0e3943e430166c617d1edd06 block: 19531453
- current block number: 19966417

## Description

Blast uses blobs.

## Watched changes

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: None
      values.opStackDA.isSequencerSendingBlobTx:
-        false
+        true
      values.overhead:
-        188
+        0
      values.owner:
-        "0x7c4682F89313810582fb77CF6A4A388A6C77f3aF"
+        "0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05"
    }
```

Generated with discovered.json: 0x0c410f5f03c4e57c70159f8c31458a9b0ce17204

# Diff at Thu, 28 Mar 2024 08:36:10 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@867de6120241d47b66bf76f83c490408eb3595b0 block: 19525946
- current block number: 19531453

## Description

Update discovery to include the multisig threshold.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19525946 (main branch discovery), not current.

```diff
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05) {
    +++ description: None
      upgradeability.threshold:
+        "3 of 5 (60%)"
    }
```

```diff
    contract BridgeOwner (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    +++ description: None
      upgradeability.threshold:
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0x5808f9f020c28c1148c03cf988791bbb5ca41f06

# Diff at Wed, 27 Mar 2024 13:29:26 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@324b798e8080757ab73bc31bc6d77fb908845e40 block: 19467922
- current block number: 19525946

## Description

Blast is manually blacklisting three addresses from the depositTransaction() function in this implementation change of the OptimismPortal.

One of them is labeled 'Munchables exploiter' on etherscan.
(0x6E8836F050A315611208A5CD7e228701563D09c5, 0xc207Fa4b17cA710BA53F06fEFF56ca9d315915B7, 0xbf9ad762DBaE603BC8FC79DFD3Fb26f2b9740E87)

depositTransaction() in the OptimismPortal would allow a user to force an L2 transaction from L1 (e.g. a bridge transaction). Censoring it combined with censoring the L2 addresses from the Sequencer's side can effectively freeze the funds on L2.

The only other change is that a YIELD_CONTRACT_ADDRESS is introduced to a null address in constants.sol.

## Watched changes

```diff
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb) {
    +++ description: None
      upgradeability.implementation:
-        "0xd7bfDa9B3b014b16bada89F206607a8Ac7c6FB32"
+        "0xA280aEBF81c917DbD2aA1b39f979dfECEc9e4391"
      implementations.0:
-        "0xd7bfDa9B3b014b16bada89F206607a8Ac7c6FB32"
+        "0xA280aEBF81c917DbD2aA1b39f979dfECEc9e4391"
    }
```

## Source code changes

```diff
.../OptimismPortal/implementation/meta.txt                          | 2 +-
 .../OptimismPortal/implementation/src/L1/OptimismPortal.sol         | 6 ++++++
 .../OptimismPortal/implementation/src/libraries/Constants.sol       | 2 ++
 3 files changed, 9 insertions(+), 1 deletion(-)
```

Generated with discovered.json: 0xcfae335c90cdabe1d8ccbbe0768f35c7cebc867e

# Diff at Tue, 19 Mar 2024 09:33:27 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@ed3dd09f83459eadf3704e0797de8bbf1ae98817 block: 19445792
- current block number: 19467922

## Description

The insurance fee is disabled on ETH- and USDYieldManager. This fee was taken from positive yields.

## Watched changes

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: None
+++ description: Insurance fee taken from positive yields
+++ severity: MEDIUM
      values.insuranceFeeBips:
-        1000
+        0
    }
```

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: None
+++ description: Insurance fee taken from positive yields
+++ severity: MEDIUM
      values.insuranceFeeBips:
-        1000
+        0
    }
```

Generated with discovered.json: 0xcc0da57db3780a3761dad14cb6e4147cbdcfd583

# Diff at Sat, 16 Mar 2024 06:51:20 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@3450b932efb78f57c769514b9e5b949f63bbe612 block: 19439804
- current block number: 19445792

## Description

Values related to yield checkpoints and withdrawal queue are ignored.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19439804 (main branch discovery), not current.

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: None
      values.getLastCheckpointId:
-        3
      values.getLastFinalizedRequestId:
-        3
    }
```

Generated with discovered.json: 0x688972e6824f5f85d707d2b62d1dc1d8931a5172

# Diff at Wed, 13 Mar 2024 09:32:22 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@800d2d30954e8bfb14ad062b9806c50997706541 block: 19411954
- current block number: 19425273

## Description

Ignore value changes related to queued withdrawals from the USDYieldManager as any withdrawals are generally queued.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19411954 (main branch discovery), not current.

```diff
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438) {
    +++ description: None
      values.getLastRequestId:
-        3
      values.unfinalizedRequestNumber:
-        0
    }
```

Generated with discovered.json: 0x15c383d1d808622bddcc23f20acc371a66bd7a71

# Diff at Mon, 11 Mar 2024 12:49:39 GMT:

- chain: ethereum
- author: Michał Sobieraj-Jakubiec (<michalsidzej@gmail.com>)
- comparing to: main@64454506aee2b4b4e15b121f096369e92ec4cf20 block: 19369456
- current block number: 19411954

## Description

Update discovery to include the multisig threshold.

## Watched changes

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: None
      values.opStackDA:
+        {"isSomeTxsLengthEqualToCelestiaDAExample":false,"isSequencerSendingBlobTx":false}
      values.sequencerInbox:
+        "0xFf00000000000000000000000000000000081457"
      errors:
-        {"opStackDA":"network timeout at: https://api.etherscan.io/api?module=account&action=txlist&address=0x415c8893D514F9BC5211d36eEDA4183226b84AA7&startblock=0&endblock=19369456&page=1&offset=20&sort=desc&apikey=RC2W28PYNA2EUU86RJW52W2QXDXF13EWFK","sequencerInbox":"network timeout at: https://api.etherscan.io/api?module=account&action=txlist&address=0x415c8893D514F9BC5211d36eEDA4183226b84AA7&startblock=0&endblock=19369456&page=1&offset=20&sort=desc&apikey=RC2W28PYNA2EUU86RJW52W2QXDXF13EWFK"}
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19369456 (main branch discovery), not current.

```diff
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9) {
    +++ description: None
      values.opStackDA:
-        {"isSomeTxsLengthEqualToCelestiaDAExample":false}
      values.sequencerInbox:
-        "0xFf00000000000000000000000000000000081457"
      errors:
+        {"opStackDA":"network timeout at: https://api.etherscan.io/api?module=account&action=txlist&address=0x415c8893D514F9BC5211d36eEDA4183226b84AA7&startblock=0&endblock=19369456&page=1&offset=20&sort=desc&apikey=RC2W28PYNA2EUU86RJW52W2QXDXF13EWFK","sequencerInbox":"network timeout at: https://api.etherscan.io/api?module=account&action=txlist&address=0x415c8893D514F9BC5211d36eEDA4183226b84AA7&startblock=0&endblock=19369456&page=1&offset=20&sort=desc&apikey=RC2W28PYNA2EUU86RJW52W2QXDXF13EWFK"}
    }
```

Generated with discovered.json: 0xa46181ad6f33c6f53fd35605946f062d156b404c

# Diff at Tue, 05 Mar 2024 14:07:32 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@529206d4dcd4dd7502f78a4a18a97240a3a0211b block: 19361335
- current block number: 19369456

## Description

Added manually Yield Providers. This will have to be updated to find them automatically.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19361335 (main branch discovery), not current.

```diff
+   Status: CREATED
    contract DSRYieldProvider (0x0733F618118bF420b6b604c969498ecf143681a8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LidoYieldProvider (0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db)
    +++ description: None
```

Generated with discovered.json: 0x1e9f26865d3ec0429a0cda6113646e364c3281df

# Diff at Mon, 04 Mar 2024 10:56:28 GMT:

- chain: ethereum
- author: Bartek Kiepuszewski (<bkiepuszewski@gmail.com>)
- comparing to: main@46496e7b791dcbec71231179f69ae70b677b485e block: 19340848
- current block number: 19361335

## Description

Blast is using different Yield Providers and generally invests token deposits
to a bridge on L1. We should in the future discover different yield providers
but this will require discovery improvements. Right now the decision is made
to treat minted tokens on BLAST as externally bridged given fundamentally different
risk profile of these tokens.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19340848 (main branch discovery), not current.

```diff
    contract Bridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      name:
-        "Bridge"
+        "LaunchBridge"
      values.getMainnetBridge:
+        "0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115"
    }
```

```diff
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE) {
    +++ description: None
      values.availableBalance:
-        "5089206326412676222939"
      values.getLastCheckpointId:
-        5
      values.getLastFinalizedRequestId:
-        42
      values.getLastRequestId:
-        314
      values.getLockedBalance:
-        "7273904440000000000000"
      values.getProviderInfoAt:
-        [["0xa9a273106b6a6346a0d4fadf546958a10e831e1594b2598065098554b0f8b5d6","0x4316A00D31da1313617DbB04fD92F9fF8D1aF7Db","494025835709703704601078",0,"493983307705724120970957","494025835709703704601078","42528003979583630121"]]
      values.tokenBalance:
-        "12363110766412676222939"
      values.totalProviderValue:
-        "494025835709703704601078"
      values.totalValue:
-        "499115042036116380824017"
      values.unfinalizedRequestNumber:
-        272
    }
```

```diff
+   Status: CREATED
    contract USDYieldManager (0xa230285d5683C74935aD14c446e137c8c8828438)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Insurance (0xBbE2cd60BD30Ef2aaceFD74C3199282ee35fBBa6)
    +++ description: None
```

Generated with discovered.json: 0xd7b5a29c6417765e76a8c2a625f2d82edd1e9d72

# Diff at Fri, 01 Mar 2024 14:14:26 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b9ede39955273871351ca0f0c491301537f7a861 block: 19260868
- current block number: 19340848

## Description

Mainnet launch, the config is not yet complete. Assume that the project after
this commit is in under-review state.

## Watched changes

```diff
    contract Bridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      values.isTransitionEnabled:
-        false
+        true
      values.paused:
-        false
+        true
    }
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x0Ec68c5B10F21EFFb74f2A5C61DFe6b08C0Db6Cb)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x364289230b8cc7d9120eF962AF37ebCFe23cE883)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1BlastBridge (0x3a05E5d33d7Ab3864D53aaEc93c8301C1Fa49115)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BlastMultisig (0x4f72ee94B8ba3Be7F886565d3583A7F636c58B05)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x5531DcfF39EC1ec727C4c5D2fc49835368F805a9)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x697402166Fbf2F22E970df8a6486Ef171dbfc524)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x6B916DcCa661d23794e78509723A6f4348564847)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x826D1B0D4111Ad9146Eb8941D7Ca2B6a44215c76)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ETHYieldManager (0x98078db053902644191f93988341E31289E1C8FE)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xa45A0c7C47DB8C6e99b2d7C4939F7f7Cf69C8975)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Insurance (0xcFF70D7F37b1EBeE89c08E485f08ACAB5f6ff873)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0xE064B565Cf2A312a3e66Fe4118890583727380C0)
    +++ description: None
```

## Source code changes

```diff
.../contracts/access/Ownable.sol                   |   83 ++
 .../contracts/utils/Context.sol                    |   24 +
 .../blast/ethereum/.code/AddressManager/meta.txt   |    2 +
 .../AddressManager/src/legacy/AddressManager.sol   |   46 +
 .../implementation/contracts/GnosisSafe.sol        |  422 ++++++++
 .../implementation/contracts/base/Executor.sol     |   27 +
 .../contracts/base/FallbackManager.sol             |   53 +
 .../implementation/contracts/base/GuardManager.sol |   50 +
 .../contracts/base/ModuleManager.sol               |  133 +++
 .../implementation/contracts/base/OwnerManager.sol |  149 +++
 .../implementation/contracts/common/Enum.sol       |    8 +
 .../contracts/common/EtherPaymentFallback.sol      |   13 +
 .../contracts/common/SecuredTokenTransfer.sol      |   35 +
 .../contracts/common/SelfAuthorized.sol            |   16 +
 .../contracts/common/SignatureDecoder.sol          |   36 +
 .../implementation/contracts/common/Singleton.sol  |   11 +
 .../contracts/common/StorageAccessible.sol         |   47 +
 .../contracts/external/GnosisSafeMath.sol          |   54 +
 .../contracts/interfaces/ISignatureValidator.sol   |   20 +
 .../.code/BlastMultisig/implementation/meta.txt    |    2 +
 .../.code/BlastMultisig/proxy/GnosisSafeProxy.sol  |  155 +++
 .../ethereum/.code/BlastMultisig/proxy/meta.txt    |    2 +
 .../contracts/interfaces/IERC20.sol                |    6 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/token/ERC20/IERC20.sol               |   82 ++
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |   60 ++
 .../contracts/token/ERC20/utils/SafeERC20.sol      |  116 ++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/Strings.sol                    |   75 ++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SafeCast.sol              | 1135 ++++++++++++++++++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../contracts/utils/structs/EnumerableSet.sol      |  367 +++++++
 .../contracts/access/Ownable2StepUpgradeable.sol   |   71 ++
 .../contracts/access/OwnableUpgradeable.sol        |   95 ++
 .../contracts/proxy/utils/Initializable.sol        |  166 +++
 .../contracts/utils/AddressUpgradeable.sol         |  244 +++++
 .../contracts/utils/ContextUpgradeable.sol         |   37 +
 .../lib/solmate/src/tokens/ERC20.sol               |  206 ++++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../lib/solmate/src/utils/SafeTransferLib.sol      |  129 +++
 .../.code/ETHYieldManager/implementation/meta.txt  |    2 +
 .../implementation/src/L1/L2OutputOracle.sol       |  304 ++++++
 .../implementation/src/L1/OptimismPortal.sol       |  490 +++++++++
 .../implementation/src/L1/ResourceMetering.sol     |  162 +++
 .../implementation/src/L1/SystemConfig.sol         |  371 +++++++
 .../implementation/src/L2/Blast.sol                |  336 ++++++
 .../ETHYieldManager/implementation/src/L2/Gas.sol  |  329 ++++++
 .../implementation/src/L2/Shares.sol               |  129 +++
 .../implementation/src/libraries/Arithmetic.sol    |   28 +
 .../implementation/src/libraries/Burn.sol          |   32 +
 .../implementation/src/libraries/Bytes.sol         |  144 +++
 .../implementation/src/libraries/Constants.sol     |   50 +
 .../implementation/src/libraries/Encoding.sol      |  136 +++
 .../implementation/src/libraries/Hashing.sol       |  124 +++
 .../implementation/src/libraries/Predeploys.sol    |   95 ++
 .../implementation/src/libraries/SafeCall.sol      |  142 +++
 .../implementation/src/libraries/Storage.sol       |   69 ++
 .../implementation/src/libraries/Types.sol         |   70 ++
 .../implementation/src/libraries/rlp/RLPReader.sol |  262 +++++
 .../implementation/src/libraries/rlp/RLPWriter.sol |  163 +++
 .../src/libraries/trie/MerkleTrie.sol              |  220 ++++
 .../src/libraries/trie/SecureMerkleTrie.sol        |   49 +
 .../src/mainnet-bridge/DelegateCalls.sol           |   48 +
 .../src/mainnet-bridge/ETHYieldManager.sol         |   50 +
 .../src/mainnet-bridge/USDConversions.sol          |  218 ++++
 .../src/mainnet-bridge/YieldManager.sol            |  421 ++++++++
 .../withdrawal-queue/WithdrawalQueue.sol           |  442 ++++++++
 .../yield-providers/YieldProvider.sol              |  183 ++++
 .../src/universal/CrossDomainMessenger.sol         |  389 +++++++
 .../implementation/src/universal/ISemver.sol       |   13 +
 .../implementation/src/universal/Semver.sol        |   40 +
 .../src/vendor/AddressAliasHelper.sol              |   43 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../ethereum/.code/ETHYieldManager/proxy/meta.txt  |    2 +
 .../proxy/src/L1/ResourceMetering.sol              |  162 +++
 .../proxy/src/legacy/L1ChugSplashProxy.sol         |  232 ++++
 .../proxy/src/libraries/Arithmetic.sol             |   28 +
 .../ETHYieldManager/proxy/src/libraries/Burn.sol   |   32 +
 .../proxy/src/libraries/Constants.sol              |   50 +
 .../contracts/interfaces/IERC20.sol                |    6 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/token/ERC20/IERC20.sol               |   82 ++
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |   60 ++
 .../contracts/token/ERC20/utils/SafeERC20.sol      |  116 ++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/Strings.sol                    |   75 ++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SafeCast.sol              | 1135 ++++++++++++++++++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../contracts/utils/structs/EnumerableSet.sol      |  367 +++++++
 .../contracts/access/Ownable2StepUpgradeable.sol   |   71 ++
 .../contracts/access/OwnableUpgradeable.sol        |   95 ++
 .../contracts/proxy/utils/Initializable.sol        |  166 +++
 .../contracts/utils/AddressUpgradeable.sol         |  244 +++++
 .../contracts/utils/ContextUpgradeable.sol         |   37 +
 .../lib/solmate/src/tokens/ERC20.sol               |  206 ++++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../lib/solmate/src/utils/SafeTransferLib.sol      |  129 +++
 .../.code/Insurance/implementation/meta.txt        |    2 +
 .../implementation/src/L1/L2OutputOracle.sol       |  304 ++++++
 .../implementation/src/L1/OptimismPortal.sol       |  490 +++++++++
 .../implementation/src/L1/ResourceMetering.sol     |  162 +++
 .../implementation/src/L1/SystemConfig.sol         |  371 +++++++
 .../Insurance/implementation/src/L2/Blast.sol      |  336 ++++++
 .../.code/Insurance/implementation/src/L2/Gas.sol  |  329 ++++++
 .../Insurance/implementation/src/L2/Shares.sol     |  129 +++
 .../implementation/src/libraries/Arithmetic.sol    |   28 +
 .../implementation/src/libraries/Burn.sol          |   32 +
 .../implementation/src/libraries/Bytes.sol         |  144 +++
 .../implementation/src/libraries/Constants.sol     |   52 +
 .../implementation/src/libraries/Encoding.sol      |  136 +++
 .../implementation/src/libraries/Hashing.sol       |  124 +++
 .../implementation/src/libraries/Predeploys.sol    |   95 ++
 .../implementation/src/libraries/SafeCall.sol      |  142 +++
 .../implementation/src/libraries/Storage.sol       |   69 ++
 .../implementation/src/libraries/Types.sol         |   70 ++
 .../implementation/src/libraries/rlp/RLPReader.sol |  262 +++++
 .../implementation/src/libraries/rlp/RLPWriter.sol |  163 +++
 .../src/libraries/trie/MerkleTrie.sol              |  220 ++++
 .../src/libraries/trie/SecureMerkleTrie.sol        |   49 +
 .../src/mainnet-bridge/DelegateCalls.sol           |   48 +
 .../src/mainnet-bridge/ETHYieldManager.sol         |   50 +
 .../src/mainnet-bridge/Insurance.sol               |   63 ++
 .../src/mainnet-bridge/USDConversions.sol          |  218 ++++
 .../src/mainnet-bridge/YieldManager.sol            |  421 ++++++++
 .../withdrawal-queue/WithdrawalQueue.sol           |  442 ++++++++
 .../yield-providers/YieldProvider.sol              |  183 ++++
 .../src/universal/CrossDomainMessenger.sol         |  389 +++++++
 .../implementation/src/universal/ISemver.sol       |   13 +
 .../implementation/src/universal/Semver.sol        |   40 +
 .../src/vendor/AddressAliasHelper.sol              |   43 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../blast/ethereum/.code/Insurance/proxy/meta.txt  |    2 +
 .../Insurance/proxy/src/L1/ResourceMetering.sol    |  162 +++
 .../proxy/src/legacy/L1ChugSplashProxy.sol         |  232 ++++
 .../Insurance/proxy/src/libraries/Arithmetic.sol   |   28 +
 .../.code/Insurance/proxy/src/libraries/Burn.sol   |   32 +
 .../Insurance/proxy/src/libraries/Constants.sol    |   50 +
 .../contracts/interfaces/IERC20.sol                |    6 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/token/ERC20/ERC20.sol                |  383 +++++++
 .../contracts/token/ERC20/IERC20.sol               |   82 ++
 .../token/ERC20/extensions/IERC20Metadata.sol      |   28 +
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |   60 ++
 .../contracts/token/ERC20/utils/SafeERC20.sol      |  116 ++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/Context.sol                    |   24 +
 .../contracts/utils/Strings.sol                    |   75 ++
 .../utils/introspection/ERC165Checker.sol          |  123 +++
 .../contracts/utils/introspection/IERC165.sol      |   25 +
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SafeCast.sol              | 1135 ++++++++++++++++++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../contracts/utils/structs/EnumerableSet.sol      |  367 +++++++
 .../contracts/access/Ownable2StepUpgradeable.sol   |   71 ++
 .../contracts/access/OwnableUpgradeable.sol        |   95 ++
 .../contracts/interfaces/IERC5267Upgradeable.sol   |   28 +
 .../contracts/proxy/utils/Initializable.sol        |  166 +++
 .../contracts/token/ERC20/ERC20Upgradeable.sol     |  377 +++++++
 .../contracts/token/ERC20/IERC20Upgradeable.sol    |   78 ++
 .../ERC20/extensions/IERC20MetadataUpgradeable.sol |   28 +
 .../ERC20/extensions/IERC20PermitUpgradeable.sol   |   60 ++
 .../contracts/utils/AddressUpgradeable.sol         |  244 +++++
 .../contracts/utils/ContextUpgradeable.sol         |   37 +
 .../contracts/utils/CountersUpgradeable.sol        |   43 +
 .../contracts/utils/StringsUpgradeable.sol         |   85 ++
 .../utils/cryptography/ECDSAUpgradeable.sol        |  217 ++++
 .../utils/cryptography/EIP712Upgradeable.sol       |  205 ++++
 .../contracts/utils/math/MathUpgradeable.sol       |  339 ++++++
 .../contracts/utils/math/SignedMathUpgradeable.sol |   43 +
 .../lib/solmate/src/tokens/ERC20.sol               |  206 ++++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../lib/solmate/src/utils/SafeTransferLib.sol      |  129 +++
 .../.code/L1BlastBridge/implementation/meta.txt    |    2 +
 .../implementation/src/L1/L2OutputOracle.sol       |  304 ++++++
 .../implementation/src/L1/OptimismPortal.sol       |  490 +++++++++
 .../implementation/src/L1/ResourceMetering.sol     |  162 +++
 .../implementation/src/L1/SystemConfig.sol         |  371 +++++++
 .../L1BlastBridge/implementation/src/L2/Blast.sol  |  336 ++++++
 .../src/L2/ERC20PermitUpgradeable.sol              |  118 ++
 .../implementation/src/L2/ERC20Rebasing.sol        |  415 +++++++
 .../L1BlastBridge/implementation/src/L2/Gas.sol    |  329 ++++++
 .../L1BlastBridge/implementation/src/L2/Shares.sol |  129 +++
 .../L1BlastBridge/implementation/src/L2/USDB.sol   |  116 ++
 .../implementation/src/libraries/Arithmetic.sol    |   28 +
 .../implementation/src/libraries/Burn.sol          |   32 +
 .../implementation/src/libraries/Bytes.sol         |  144 +++
 .../implementation/src/libraries/Constants.sol     |   50 +
 .../implementation/src/libraries/Encoding.sol      |  136 +++
 .../implementation/src/libraries/Hashing.sol       |  124 +++
 .../implementation/src/libraries/Predeploys.sol    |   95 ++
 .../implementation/src/libraries/SafeCall.sol      |  142 +++
 .../implementation/src/libraries/Storage.sol       |   69 ++
 .../implementation/src/libraries/Types.sol         |   70 ++
 .../implementation/src/libraries/rlp/RLPReader.sol |  262 +++++
 .../implementation/src/libraries/rlp/RLPWriter.sol |  163 +++
 .../src/libraries/trie/MerkleTrie.sol              |  220 ++++
 .../src/libraries/trie/SecureMerkleTrie.sol        |   49 +
 .../src/mainnet-bridge/DelegateCalls.sol           |   48 +
 .../src/mainnet-bridge/ETHYieldManager.sol         |   50 +
 .../src/mainnet-bridge/L1BlastBridge.sol           |  319 ++++++
 .../src/mainnet-bridge/L2BlastBridge.sol           |   87 ++
 .../src/mainnet-bridge/USDConversions.sol          |  218 ++++
 .../src/mainnet-bridge/USDYieldManager.sol         |   66 ++
 .../src/mainnet-bridge/YieldManager.sol            |  421 ++++++++
 .../withdrawal-queue/WithdrawalQueue.sol           |  442 ++++++++
 .../yield-providers/YieldProvider.sol              |  183 ++++
 .../src/universal/CrossDomainMessenger.sol         |  389 +++++++
 .../src/universal/IOptimismMintableERC20.sol       |   31 +
 .../implementation/src/universal/ISemver.sol       |   13 +
 .../src/universal/OptimismMintableERC20.sol        |  138 +++
 .../implementation/src/universal/Semver.sol        |   40 +
 .../src/universal/StandardBridge.sol               |  482 +++++++++
 .../src/vendor/AddressAliasHelper.sol              |   43 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../ethereum/.code/L1BlastBridge/proxy/meta.txt    |    2 +
 .../proxy/src/L1/ResourceMetering.sol              |  162 +++
 .../proxy/src/legacy/L1ChugSplashProxy.sol         |  232 ++++
 .../proxy/src/libraries/Arithmetic.sol             |   28 +
 .../L1BlastBridge/proxy/src/libraries/Burn.sol     |   32 +
 .../proxy/src/libraries/Constants.sol              |   50 +
 .../contracts/interfaces/IERC20.sol                |    6 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/token/ERC20/IERC20.sol               |   82 ++
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |   60 ++
 .../contracts/token/ERC20/utils/SafeERC20.sol      |  116 ++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/Strings.sol                    |   75 ++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SafeCast.sol              | 1135 ++++++++++++++++++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../contracts/utils/structs/EnumerableSet.sol      |  367 +++++++
 .../contracts/access/Ownable2StepUpgradeable.sol   |   71 ++
 .../contracts/access/OwnableUpgradeable.sol        |   95 ++
 .../contracts/proxy/utils/Initializable.sol        |  166 +++
 .../contracts/utils/AddressUpgradeable.sol         |  244 +++++
 .../contracts/utils/ContextUpgradeable.sol         |   37 +
 .../lib/solmate/src/tokens/ERC20.sol               |  206 ++++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../lib/solmate/src/utils/SafeTransferLib.sol      |  129 +++
 .../L1CrossDomainMessenger/implementation/meta.txt |    2 +
 .../src/L1/L1CrossDomainMessenger.sol              |  186 ++++
 .../implementation/src/L1/L2OutputOracle.sol       |  304 ++++++
 .../implementation/src/L1/OptimismPortal.sol       |  490 +++++++++
 .../implementation/src/L1/ResourceMetering.sol     |  162 +++
 .../implementation/src/L1/SystemConfig.sol         |  371 +++++++
 .../implementation/src/L2/Blast.sol                |  336 ++++++
 .../implementation/src/L2/Gas.sol                  |  329 ++++++
 .../implementation/src/L2/Shares.sol               |  129 +++
 .../implementation/src/libraries/Arithmetic.sol    |   28 +
 .../implementation/src/libraries/Burn.sol          |   32 +
 .../implementation/src/libraries/Bytes.sol         |  144 +++
 .../implementation/src/libraries/Constants.sol     |   52 +
 .../implementation/src/libraries/Encoding.sol      |  136 +++
 .../implementation/src/libraries/Hashing.sol       |  124 +++
 .../implementation/src/libraries/Predeploys.sol    |   95 ++
 .../implementation/src/libraries/SafeCall.sol      |  142 +++
 .../implementation/src/libraries/Storage.sol       |   69 ++
 .../implementation/src/libraries/Types.sol         |   70 ++
 .../implementation/src/libraries/rlp/RLPReader.sol |  262 +++++
 .../implementation/src/libraries/rlp/RLPWriter.sol |  163 +++
 .../src/libraries/trie/MerkleTrie.sol              |  220 ++++
 .../src/libraries/trie/SecureMerkleTrie.sol        |   49 +
 .../src/mainnet-bridge/DelegateCalls.sol           |   48 +
 .../src/mainnet-bridge/ETHYieldManager.sol         |   50 +
 .../src/mainnet-bridge/USDConversions.sol          |  218 ++++
 .../src/mainnet-bridge/YieldManager.sol            |  421 ++++++++
 .../withdrawal-queue/WithdrawalQueue.sol           |  442 ++++++++
 .../yield-providers/YieldProvider.sol              |  183 ++++
 .../src/universal/CrossDomainMessenger.sol         |  389 +++++++
 .../implementation/src/universal/ISemver.sol       |   13 +
 .../implementation/src/universal/Semver.sol        |   40 +
 .../src/vendor/AddressAliasHelper.sol              |   43 +
 .../contracts/access/Ownable.sol                   |   83 ++
 .../contracts/utils/Context.sol                    |   24 +
 .../.code/L1CrossDomainMessenger/proxy/meta.txt    |    2 +
 .../proxy/src/legacy/AddressManager.sol            |   46 +
 .../proxy/src/legacy/ResolvedDelegateProxy.sol     |   52 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/token/ERC721/IERC721.sol             |  143 +++
 .../token/ERC721/extensions/IERC721Enumerable.sol  |   29 +
 .../contracts/utils/Address.sol                    |  222 ++++
 .../utils/introspection/ERC165Checker.sol          |  123 +++
 .../contracts/utils/introspection/IERC165.sol      |   25 +
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../contracts/proxy/utils/Initializable.sol        |  166 +++
 .../contracts/utils/AddressUpgradeable.sol         |  244 +++++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../.code/L1ERC721Bridge/implementation/meta.txt   |    2 +
 .../implementation/src/L1/L1ERC721Bridge.sol       |  105 ++
 .../implementation/src/L1/ResourceMetering.sol     |  162 +++
 .../implementation/src/L2/L2ERC721Bridge.sol       |  122 +++
 .../implementation/src/libraries/Arithmetic.sol    |   28 +
 .../implementation/src/libraries/Burn.sol          |   32 +
 .../implementation/src/libraries/Constants.sol     |   50 +
 .../implementation/src/libraries/Encoding.sol      |  136 +++
 .../implementation/src/libraries/Hashing.sol       |  124 +++
 .../implementation/src/libraries/Predeploys.sol    |   95 ++
 .../implementation/src/libraries/SafeCall.sol      |  142 +++
 .../implementation/src/libraries/Types.sol         |   70 ++
 .../implementation/src/libraries/rlp/RLPWriter.sol |  163 +++
 .../src/universal/CrossDomainMessenger.sol         |  389 +++++++
 .../implementation/src/universal/ERC721Bridge.sol  |  174 +++
 .../src/universal/IOptimismMintableERC721.sol      |   48 +
 .../implementation/src/universal/ISemver.sol       |   13 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../ethereum/.code/L1ERC721Bridge/proxy/meta.txt   |    2 +
 .../proxy/src/L1/ResourceMetering.sol              |  162 +++
 .../proxy/src/libraries/Arithmetic.sol             |   28 +
 .../L1ERC721Bridge/proxy/src/libraries/Burn.sol    |   32 +
 .../proxy/src/libraries/Constants.sol              |   50 +
 .../L1ERC721Bridge/proxy/src/universal/Proxy.sol   |  168 +++
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/token/ERC20/ERC20.sol                |  383 +++++++
 .../contracts/token/ERC20/IERC20.sol               |   82 ++
 .../token/ERC20/extensions/IERC20Metadata.sol      |   28 +
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |   60 ++
 .../contracts/token/ERC20/utils/SafeERC20.sol      |  116 ++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/Context.sol                    |   24 +
 .../contracts/utils/Strings.sol                    |   75 ++
 .../utils/introspection/ERC165Checker.sol          |  123 +++
 .../contracts/utils/introspection/IERC165.sol      |   25 +
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../contracts/proxy/utils/Initializable.sol        |  166 +++
 .../contracts/utils/AddressUpgradeable.sol         |  244 +++++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../.code/L1StandardBridge/implementation/meta.txt |    2 +
 .../implementation/src/L1/L1StandardBridge.sol     |  338 ++++++
 .../implementation/src/L1/ResourceMetering.sol     |  162 +++
 .../implementation/src/libraries/Arithmetic.sol    |   28 +
 .../implementation/src/libraries/Burn.sol          |   32 +
 .../implementation/src/libraries/Constants.sol     |   50 +
 .../implementation/src/libraries/Encoding.sol      |  136 +++
 .../implementation/src/libraries/Hashing.sol       |  124 +++
 .../implementation/src/libraries/Predeploys.sol    |   95 ++
 .../implementation/src/libraries/SafeCall.sol      |  142 +++
 .../implementation/src/libraries/Types.sol         |   70 ++
 .../implementation/src/libraries/rlp/RLPWriter.sol |  163 +++
 .../src/universal/CrossDomainMessenger.sol         |  389 +++++++
 .../src/universal/IOptimismMintableERC20.sol       |   31 +
 .../implementation/src/universal/ISemver.sol       |   13 +
 .../src/universal/OptimismMintableERC20.sol        |  138 +++
 .../implementation/src/universal/Semver.sol        |   40 +
 .../src/universal/StandardBridge.sol               |  482 +++++++++
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../ethereum/.code/L1StandardBridge/proxy/meta.txt |    2 +
 .../proxy/src/L1/ResourceMetering.sol              |  162 +++
 .../proxy/src/legacy/L1ChugSplashProxy.sol         |  232 ++++
 .../proxy/src/libraries/Arithmetic.sol             |   28 +
 .../L1StandardBridge/proxy/src/libraries/Burn.sol  |   32 +
 .../proxy/src/libraries/Constants.sol              |   50 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../.code/L2OutputOracle/implementation/meta.txt   |    2 +
 .../implementation/src/L1/L2OutputOracle.sol       |  304 ++++++
 .../implementation/src/L1/ResourceMetering.sol     |  162 +++
 .../implementation/src/libraries/Arithmetic.sol    |   28 +
 .../implementation/src/libraries/Burn.sol          |   32 +
 .../implementation/src/libraries/Constants.sol     |   50 +
 .../implementation/src/libraries/Types.sol         |   70 ++
 .../implementation/src/universal/ISemver.sol       |   13 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../ethereum/.code/L2OutputOracle/proxy/meta.txt   |    2 +
 .../proxy/src/L1/ResourceMetering.sol              |  162 +++
 .../proxy/src/libraries/Arithmetic.sol             |   28 +
 .../L2OutputOracle/proxy/src/libraries/Burn.sol    |   32 +
 .../proxy/src/libraries/Constants.sol              |   50 +
 .../L2OutputOracle/proxy/src/universal/Proxy.sol   |  168 +++
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/token/ERC20/ERC20.sol                |  383 +++++++
 .../contracts/token/ERC20/IERC20.sol               |   82 ++
 .../token/ERC20/extensions/IERC20Metadata.sol      |   28 +
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/Context.sol                    |   24 +
 .../contracts/utils/Strings.sol                    |   75 ++
 .../contracts/utils/introspection/IERC165.sol      |   25 +
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../implementation/meta.txt                        |    2 +
 .../implementation/src/L1/ResourceMetering.sol     |  162 +++
 .../implementation/src/libraries/Arithmetic.sol    |   28 +
 .../implementation/src/libraries/Burn.sol          |   32 +
 .../implementation/src/libraries/Constants.sol     |   50 +
 .../src/universal/IOptimismMintableERC20.sol       |   31 +
 .../implementation/src/universal/ISemver.sol       |   13 +
 .../src/universal/OptimismMintableERC20.sol        |  138 +++
 .../src/universal/OptimismMintableERC20Factory.sol |  122 +++
 .../implementation/src/universal/Semver.sol        |   40 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../OptimismMintableERC20Factory/proxy/meta.txt    |    2 +
 .../proxy/src/L1/ResourceMetering.sol              |  162 +++
 .../proxy/src/libraries/Arithmetic.sol             |   28 +
 .../proxy/src/libraries/Burn.sol                   |   32 +
 .../proxy/src/libraries/Constants.sol              |   50 +
 .../proxy/src/universal/Proxy.sol                  |  168 +++
 .../contracts/interfaces/IERC20.sol                |    6 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/token/ERC20/IERC20.sol               |   82 ++
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |   60 ++
 .../contracts/token/ERC20/utils/SafeERC20.sol      |  116 ++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/Strings.sol                    |   75 ++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SafeCast.sol              | 1135 ++++++++++++++++++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../contracts/utils/structs/EnumerableSet.sol      |  367 +++++++
 .../contracts/access/Ownable2StepUpgradeable.sol   |   71 ++
 .../contracts/access/OwnableUpgradeable.sol        |   95 ++
 .../contracts/proxy/utils/Initializable.sol        |  166 +++
 .../contracts/utils/AddressUpgradeable.sol         |  244 +++++
 .../contracts/utils/ContextUpgradeable.sol         |   37 +
 .../lib/solmate/src/tokens/ERC20.sol               |  206 ++++
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../lib/solmate/src/utils/SafeTransferLib.sol      |  129 +++
 .../.code/OptimismPortal/implementation/meta.txt   |    2 +
 .../implementation/src/L1/L2OutputOracle.sol       |  304 ++++++
 .../implementation/src/L1/OptimismPortal.sol       |  490 +++++++++
 .../implementation/src/L1/ResourceMetering.sol     |  162 +++
 .../implementation/src/L1/SystemConfig.sol         |  371 +++++++
 .../OptimismPortal/implementation/src/L2/Blast.sol |  336 ++++++
 .../OptimismPortal/implementation/src/L2/Gas.sol   |  329 ++++++
 .../implementation/src/L2/Shares.sol               |  129 +++
 .../implementation/src/libraries/Arithmetic.sol    |   28 +
 .../implementation/src/libraries/Burn.sol          |   32 +
 .../implementation/src/libraries/Bytes.sol         |  144 +++
 .../implementation/src/libraries/Constants.sol     |   50 +
 .../implementation/src/libraries/Encoding.sol      |  136 +++
 .../implementation/src/libraries/Hashing.sol       |  124 +++
 .../implementation/src/libraries/Predeploys.sol    |   95 ++
 .../implementation/src/libraries/SafeCall.sol      |  142 +++
 .../implementation/src/libraries/Storage.sol       |   69 ++
 .../implementation/src/libraries/Types.sol         |   70 ++
 .../implementation/src/libraries/rlp/RLPReader.sol |  262 +++++
 .../implementation/src/libraries/rlp/RLPWriter.sol |  163 +++
 .../src/libraries/trie/MerkleTrie.sol              |  220 ++++
 .../src/libraries/trie/SecureMerkleTrie.sol        |   49 +
 .../src/mainnet-bridge/DelegateCalls.sol           |   48 +
 .../src/mainnet-bridge/ETHYieldManager.sol         |   50 +
 .../src/mainnet-bridge/USDConversions.sol          |  218 ++++
 .../src/mainnet-bridge/YieldManager.sol            |  421 ++++++++
 .../withdrawal-queue/WithdrawalQueue.sol           |  442 ++++++++
 .../yield-providers/YieldProvider.sol              |  183 ++++
 .../src/universal/CrossDomainMessenger.sol         |  389 +++++++
 .../implementation/src/universal/ISemver.sol       |   13 +
 .../implementation/src/universal/Semver.sol        |   40 +
 .../src/vendor/AddressAliasHelper.sol              |   43 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../ethereum/.code/OptimismPortal/proxy/meta.txt   |    2 +
 .../proxy/src/L1/ResourceMetering.sol              |  162 +++
 .../proxy/src/libraries/Arithmetic.sol             |   28 +
 .../OptimismPortal/proxy/src/libraries/Burn.sol    |   32 +
 .../proxy/src/libraries/Constants.sol              |   50 +
 .../OptimismPortal/proxy/src/universal/Proxy.sol   |  168 +++
 .../contracts/access/Ownable.sol                   |   83 ++
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/Context.sol                    |   24 +
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../blast/ethereum/.code/ProxyAdmin/meta.txt       |    2 +
 .../.code/ProxyAdmin/src/L1/ResourceMetering.sol   |  162 +++
 .../.code/ProxyAdmin/src/legacy/AddressManager.sol |   46 +
 .../ProxyAdmin/src/legacy/L1ChugSplashProxy.sol    |  232 ++++
 .../.code/ProxyAdmin/src/libraries/Arithmetic.sol  |   28 +
 .../.code/ProxyAdmin/src/libraries/Burn.sol        |   32 +
 .../.code/ProxyAdmin/src/libraries/Constants.sol   |   50 +
 .../.code/ProxyAdmin/src/universal/Proxy.sol       |  168 +++
 .../.code/ProxyAdmin/src/universal/ProxyAdmin.sol  |  203 ++++
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../contracts/access/OwnableUpgradeable.sol        |   95 ++
 .../contracts/proxy/utils/Initializable.sol        |  166 +++
 .../contracts/utils/AddressUpgradeable.sol         |  244 +++++
 .../contracts/utils/ContextUpgradeable.sol         |   37 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../.code/SystemConfig/implementation/meta.txt     |    2 +
 .../implementation/src/L1/ResourceMetering.sol     |  162 +++
 .../implementation/src/L1/SystemConfig.sol         |  371 +++++++
 .../implementation/src/libraries/Arithmetic.sol    |   28 +
 .../implementation/src/libraries/Burn.sol          |   32 +
 .../implementation/src/libraries/Constants.sol     |   50 +
 .../implementation/src/libraries/Storage.sol       |   69 ++
 .../implementation/src/universal/ISemver.sol       |   13 +
 .../contracts/proxy/utils/Initializable.sol        |  138 +++
 .../contracts/utils/Address.sol                    |  222 ++++
 .../contracts/utils/math/Math.sol                  |  226 ++++
 .../contracts/utils/math/SignedMath.sol            |   43 +
 .../lib/solmate/src/utils/FixedPointMathLib.sol    |  366 +++++++
 .../ethereum/.code/SystemConfig/proxy/meta.txt     |    2 +
 .../SystemConfig/proxy/src/L1/ResourceMetering.sol |  162 +++
 .../proxy/src/libraries/Arithmetic.sol             |   28 +
 .../SystemConfig/proxy/src/libraries/Burn.sol      |   32 +
 .../SystemConfig/proxy/src/libraries/Constants.sol |   50 +
 .../SystemConfig/proxy/src/universal/Proxy.sol     |  168 +++
 537 files changed, 82096 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19260868 (main branch discovery), not current.

```diff
    contract Bridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    +++ description: None
      values.getMainnetBridge:
-        "EXPECT_REVERT"
    }
```

Generated with discovered.json: 0x73efb82f36e49271fe84dbc69b985b3c4af9f14f

# Diff at Mon, 19 Feb 2024 09:23:53 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@0a522442e2dd6f9a3312ee296e595da0691fa23a block: 18771421
- current block number: 19260868

## Description

The implementation is upgraded. See Diff below for the changes.

## Watched changes

```diff
    contract Bridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
      upgradeability.implementation:
-        "0x829e8Bf84569A0B2da7B27f975F026fDb6e0a774"
+        "0x0bD88b59D580549285f0A207Db5F06bf24a8e561"
      implementations.0:
-        "0x829e8Bf84569A0B2da7B27f975F026fDb6e0a774"
+        "0x0bD88b59D580549285f0A207Db5F06bf24a8e561"
      values.proposedBridgeReadyAt:
-        0
      values.proposedMainnetBridge:
-        ["0x0000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"]
      values.proposedUpgrade:
-        ["0x0000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"]
      values.proposedUpgradeReadyAt:
-        0
    }
```

## Source code changes

```diff
.../contracts/token/ERC20/IERC20.sol               |   8 +-
 .../ERC20/extensions/IERC20Permit.sol => /dev/null |  60 -------
 .../token/ERC20/extensions/draft-IERC20Permit.sol  |  58 ++++++-
 .../Bridge/implementation/meta.txt                 |   2 +-
 .../Bridge/implementation/src/LaunchBridge_v3.sol} | 179 +++++++--------------
 .../implementation/src/libraries/Predeploys.sol    |  95 +++++++++++
 6 files changed, 215 insertions(+), 187 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 18771421 (main branch discovery), not current.

```diff
    contract Bridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
      values.getMainnetBridge:
+        "EXPECT_REVERT"
    }
```

Generated with discovered.json: 0xe9cebe22717eca176ca67be9ef1b813fd5ffaa20

# Diff at Tue, 12 Dec 2023 16:53:48 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@695bd005662e55af5dd20ff984779cea92a8a968

## Description

Change in the Bridge implementation. A 24h timelock is introduced on Admin Proxy updates and Bridge Transition updates. The update proposals can be created by the owner and canceled by the owner if not executed yet. Updates that do not go through the timelock will now revert.

Users can now withdraw in two cases:

- While there is an active proposal for upgrade/transition. In that case users will lose their points.
- After the contract has expired (currently set to 1 June 2024)

Other changes: The \_moveETH and \_moveUSD functions are refactored to return the assets value (previously executing the transfer), the actual transfer to the new bridge is now done within the transition function.

## Watched changes

```diff
    contract Bridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
      upgradeability.implementation:
-        "0xa01Def05A37850b2e13C8c839AA268845Df14276"
+        "0x829e8Bf84569A0B2da7B27f975F026fDb6e0a774"
      implementations.0:
-        "0xa01Def05A37850b2e13C8c839AA268845Df14276"
+        "0x829e8Bf84569A0B2da7B27f975F026fDb6e0a774"
      values.proposedBridgeReadyAt:
+        0
      values.proposedMainnetBridge:
+        ["0x0000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"]
      values.proposedUpgrade:
+        ["0x0000000000000000000000000000000000000000","0x0000000000000000000000000000000000000000000000000000000000000000"]
      values.proposedUpgradeReadyAt:
+        0
    }
```

## Source code changes

```diff
.../Bridge/implementation/meta.txt                 |   2 +-
 .../src/launch-bridge}/LaunchBridge.sol            | 178 ++++++++++++++++++---
 2 files changed, 161 insertions(+), 19 deletions(-)
```

# Diff at Mon, 04 Dec 2023 15:05:33 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@982648829699454aa19300c012f060616045a3f0

## Description

Change in BridgeOwner (multisig) owners.

## Watched changes

```diff
    contract BridgeOwner (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
      values.getOwners.0:
-        "0x59cDa1e234505D460c972e58452c0A6d8e14a5Ce"
+        "0x49d495DE356259458120bfd7bCB463CFb6D6c6BA"
    }
```

# Diff at Tue, 21 Nov 2023 08:08:48 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@

## Description

Update discovery to include the multisig threshold.

## Watched changes

```diff
+   Status: CREATED
    contract Bridge (0x5F6AE08B8AeB7078cf2F96AFb089D7c9f51DA47d) {
    }
```

```diff
+   Status: CREATED
    contract BridgeOwner (0x67CA7Ca75b69711cfd48B44eC3F64E469BaF608C) {
    }
```

