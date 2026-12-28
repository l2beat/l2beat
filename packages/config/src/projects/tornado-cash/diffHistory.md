Generated with discovered.json: 0xe1b7e497400aff09e6f96de1660e1281b6c66bf2

# Diff at Mon, 28 Dec 2026 12:35:48 GMT:

- id: 1702982d
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@e21b502cf2d1df5009f3e545076605b106dd6d08 block: 1797886679
- current timestamp: 1798461282

## Description

[Proposal 77](https://etherscan.io/address/0xC1253c7718b81C3022Ae50B6D248bb7710425859) was executed: tornadocash.eth now points at a rebuilt and matching app version that only changes gas and fee settings, and the author received 100 TORN. [Proposal 78](https://etherscan.io/address/0x16E7B8b691a3cbA991789c047C55E0735A1Db000), in voting until 2026-12-30, would replace the app again to fix its compatibility with older relayers and pay its author 200 TORN.

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
+++ description: IPFS contenthash of tornadocash.eth, the app that governance pins.
+++ severity: HIGH
      values.appContenthash:
-        "0xe3010170122012a9c0344ccb44fd4fe38e545ecf573d328bfa50841428e4ada7ef3f64062011"
+        "0xe30101701220ac77b022a9ff18c4d778c56f83a6601656c11ae69d214b64b327d3b58fb4b9bf"
      values.proposalCount:
-        77
+        78
    }
```

Generated with discovered.json: 0x8f0d963d09ee53fb39cbb9332dde9e5dd74d8a93

# Diff at Mon, 21 Dec 2026 20:59:09 GMT:

- id: 3caefd68
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@190a858fda2900ca46e0b90e492e350256aa7da6 block: 1797414820
- current timestamp: 1797886679

## Description

A [proposal](https://etherscan.io/address/0xC1253c7718b81C3022Ae50B6D248bb7710425859) in voting would point tornadocash.eth at a new build of the classic app that only changes gas fee settings. If it passes, it can be executed from 2026-12-27 on.

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
      values.proposalCount:
-        76
+        77
    }
```

Generated with discovered.json: 0x785765a38828250ef115e01aa4f14d722d31237b

# Diff at Mon, 14 Dec 2026 17:53:23 GMT:

- id: 73ed4094
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796886497
- current timestamp: 1796886497

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886497 (main branch discovery), not current.

```diff
    contract Pool_50K_cDAI (eth:0x03893a7c7463AE47D46bc7f091665f1893656003) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 50K cDAI deposits.
      values.$bytecodeAddresses:
+        ["eth:0x5d3a536E4D6DbD6114cc1Ead35777bAB948E3643","eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x75626D69747465644554482076616C7565206973","eth:0x7563636565644D65726b6c652074726565206973","eth:0x7570706f73656420746f206265203020666f7220","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe","eth:0xc00e94Cb662C3520282E6f5717214004A7f26888","eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A"]
    }
```

```diff
    contract Pool_10K_DAI (eth:0x07687e702b410Fa43f4cB4Af7FA097918ffD2730) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 10K DAI deposits.
      values.$bytecodeAddresses:
+        ["eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0x75626D69747465644554482076616C7565206973","eth:0x7563636565644D65726b6c652074726565206973","eth:0x7570706f73656420746f206265203020666f7220","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe","eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A"]
    }
```

```diff
    contract Pool_1000_USDT (eth:0x0836222F2B2B24A3F36f98668Ed8F0B38D1a872f) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDT deposits.
      values.$bytecodeAddresses:
+        ["eth:0x2e20546F6B656e2072657475726e732066616C73","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract WithdrawVerifier (eth:0x09193888b3f38C82dEdfda55259A82C0E7De875E) [tornado-cash/WithdrawVerifier] {
    +++ description: Anonymity Mining - Verifier contract for Tornado anonymity-mining withdrawal proofs.
      values.$bytecodeAddresses:
+        ["eth:0x63616c61722D6669656c6476657269666965722d"]
    }
```

```diff
    contract Pool_0.1_ETH (eth:0x12D66f87A04A9E220743712cE6d9bB1B5616B8Fc) [tornado-cash/TornadoCash_Eth_01] {
    +++ description: Fixed-denomination Tornado Cash pool for 0.1 ETH deposits.
      values.$bytecodeAddresses:
+        ["eth:0x75626d69747465647061796D656e7420746F205f","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract Pool_100_USDT (eth:0x169AD27A470D064DEDE56a2D3ff727986b15D52B) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDT deposits.
      values.$bytecodeAddresses:
+        ["eth:0x2e20546F6B656e2072657475726e732066616C73","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract Pool_0.1_WBTC (eth:0x178169B423a011fff22B9e3F3abeA13414dDD0F1) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 0.1 WBTC deposits.
      values.$bytecodeAddresses:
+        ["eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599","eth:0x75626D69747465644554482076616C7565206973","eth:0x7563636565644D65726b6c652074726565206973","eth:0x7570706f73656420746f206265203020666f7220","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe","eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A"]
    }
```

```diff
    contract Pool_0.01_ETH (eth:0x199112Eb461ea7eeC1D75B33343542e1d069B41c) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination pool for 0.01 ETH deposits with the classic Tornado Cash pool code, deployed in October 2026 and absent from the InstanceRegistry.
      values.$bytecodeAddresses:
+        ["eth:0x75626d69747465647061796D656e7420746F205f","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract Pool_5K_cDAI (eth:0x22aaA7720ddd5388A3c0A3333430953C68f1849b) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 5K cDAI deposits.
      values.$bytecodeAddresses:
+        ["eth:0x2e20546F6B656e2072657475726e732066616C73","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract Pool_100K_DAI (eth:0x23773E65ed146A459791799d01336DB287f25334) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 100K DAI deposits.
      values.$bytecodeAddresses:
+        ["eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0x75626D69747465644554482076616C7565206973","eth:0x7563636565644D65726b6c652074726565206973","eth:0x7570706f73656420746f206265203020666f7220","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe","eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A"]
    }
```

```diff
    contract Pool_500K_cDAI (eth:0x2717c5e28cf931547B621a5dddb772Ab6A35B701) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 500K cDAI deposits.
      values.$bytecodeAddresses:
+        ["eth:0x5d3a536E4D6DbD6114cc1Ead35777bAB948E3643","eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x75626D69747465644554482076616C7565206973","eth:0x7563636565644D65726b6c652074726565206973","eth:0x7570706f73656420746f206265203020666f7220","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe","eth:0xc00e94Cb662C3520282E6f5717214004A7f26888","eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A"]
    }
```

```diff
    contract TornadoVault (eth:0x2F50508a8a3D323B91336FA3eA6ae50E55f32185) [tornado-cash/TornadoVault] {
    +++ description: Vault that escrows locked TORN of governance participants who wish to receive voting rights.
      values.$bytecodeAddresses:
+        ["eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x77777FeDdddFfC19Ff86DB637967013e6C6A116C"]
    }
```

```diff
    contract Pool_0.03_ETH (eth:0x398971a7Ae0FeD4ae435F353eF00D3d4e4c18fD4) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination pool for 0.03 ETH deposits with the classic Tornado Cash pool code, deployed in October 2026 and absent from the InstanceRegistry.
      values.$bytecodeAddresses:
+        ["eth:0x75626d69747465647061796D656e7420746F205f","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract TornadoTreesV1 (eth:0x43a3bE4Ae954d9869836702AFd10393D3a7Ea417) [tornado-cash/TornadoTreesV1] {
    +++ description: Anonymity Mining - Legacy Tornado Trees contract that records deposit and withdrawal leaves from TornadoProxyV1 and maintains the roots later consumed by migration and mining logic.
      values.$bytecodeAddresses:
+        ["eth:0x125b98DbDc9C9958dd081DdA5d1A191c985DD85B","eth:0x6234c4C2734D2B246AE074492F402D8f58ff3226","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE","eth:0x905b63Fff465B9fFBF41DeA908CEb12478ec7601","eth:0xD82ed8786D7c69DC7e052F7A542AB047971E73d2","eth:0xbFA347D89Ac54F7C2De2433458cb98A85fc03CEd"]
    }
```

```diff
    contract Pool_1000_USDC (eth:0x4736dCf1b7A3d580672CcE6E7c65cd5cc9cFBa9D) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDC deposits.
      values.$bytecodeAddresses:
+        ["eth:0x2e20546F6B656e2072657475726e732066616C73","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract Pool_1_ETH (eth:0x47CE0C6eD5B0Ce3d3A51fdb1C52DC66a7c3c2936) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 1 ETH deposits.
      values.$bytecodeAddresses:
+        ["eth:0x75626d69747465647061796D656e7420746F205f","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract Proposal (eth:0x4B6C07B8940a7602fE4332AFa915b366e56eAce5) [tornado-cash/Proposal] {
    +++ description: Anonymity Mining - One-off governance proposal payload that deployed the newer Tornado Trees and proxy wiring, migrated legacy tree state, and disabled old mineable instances on the legacy proxy.
      values.$bytecodeAddresses:
+        ["eth:0x125b98DbDc9C9958dd081DdA5d1A191c985DD85B","eth:0x43a3bE4Ae954d9869836702AFd10393D3a7Ea417","eth:0x746Aebc06D2aE31B71ac51429A19D54E797878E9","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE","eth:0x905b63Fff465B9fFBF41DeA908CEb12478ec7601","eth:0xCd0C1853E67Fd6e864736F6c634300060c003355","eth:0xEd3B00B651c4c7AF77c2fDdce4a388de84b507C6"]
    }
```

```diff
    contract TornadoTreesV2 (eth:0x527653eA119F3E6a1F5BD18fbF4714081D7B31ce) [tornado-cash/TornadoTreesV2] {
    +++ description: Anonymity Mining - Upgradeable batch-based Tornado Trees contract that reuses legacy tree state, queues new leaves from the newer proxy, and accepts batched root updates proven by a verifier.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x125b98DbDc9C9958dd081DdA5d1A191c985DD85B","eth:0x43a3bE4Ae954d9869836702AFd10393D3a7Ea417","eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce"]
    }
```

```diff
    contract RelayerRegistry (eth:0x58E8dCC13BE9780fC42E8723D8EaD4CF46943dF2) [tornado-cash/RelayerRegistry] {
    +++ description: Upgradeable registry of relayers, their worker addresses and their staked TORN. The app lists the relayers registered here, while the pools pay any relayer a withdrawal names.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x5B3f656C80E8ddb9ec01Dd9018815576E9238c29","eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x5f6c97C6AD7bdd0AE7E0Dd4ca33A4ED3fDabD4D7","eth:0x77777FeDdddFfC19Ff86DB637967013e6C6A116C","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE","eth:0xD4416b13d2b3a9aBae7AcD5D6C2BbDBE25686401"]
    }
```

```diff
    contract TornadoStakingRewards (eth:0x5B3f656C80E8ddb9ec01Dd9018815576E9238c29) [tornado-cash/TornadoStakingRewards] {
    +++ description: Staking contract that escrows TORN staked by relayers. With time, their stake is subtracted from for being officially registered as relayers and receiving fees from each withdrawal, and is redirected as TORN rewards for governance participants who are locking their TORN for voting/staking.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x58E8dCC13BE9780fC42E8723D8EaD4CF46943dF2","eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x77777FeDdddFfC19Ff86DB637967013e6C6A116C","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE"]
    }
```

```diff
    contract RewardSwap (eth:0x5cab7692D4E94096462119ab7bF57319726Eed2A) [tornado-cash/RewardSwap] {
    +++ description: Anonymity Mining - Liquidity schedule that pays out TORN rewards for anonymity mining. Only the Miner contract can draw from it or adjust the reward weight.
      values.$bytecodeAddresses:
+        ["eth:0x746Aebc06D2aE31B71ac51429A19D54E797878E9","eth:0x77777FeDdddFfC19Ff86DB637967013e6C6A116C","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE"]
    }
```

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x2F50508a8a3D323B91336FA3eA6ae50E55f32185","eth:0x5B3f656C80E8ddb9ec01Dd9018815576E9238c29","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE","eth:0xFA4C1f3f7D5dd7c12a9Adb82Cd7dDA542E3d59ef","eth:0xb04E030140b30C27bcdfaafFFA98C57d80eDa7B4"]
    }
```

```diff
    contract FeeManager (eth:0x5f6c97C6AD7bdd0AE7E0Dd4ca33A4ED3fDabD4D7) [tornado-cash/FeeManager] {
    +++ description: Upgradeable fee manager that derives relayer burn fees for each Tornado instance from registry settings and Uniswap TWAP data.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1F98431c8aD98523631AE4a59f267346ea31F984","eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x77777FeDdddFfC19Ff86DB637967013e6C6A116C","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE","eth:0xB20c66C4DE72433F3cE747b58B86830c459CA911","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"]
    }
```

```diff
    contract Pool_1_WBTC (eth:0x610B717796ad172B316836AC95a2ffad065CeaB4) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 1 WBTC deposits.
      values.$bytecodeAddresses:
+        ["eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599","eth:0x75626D69747465644554482076616C7565206973","eth:0x7563636565644D65726b6c652074726565206973","eth:0x7570706f73656420746f206265203020666f7220","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe","eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A"]
    }
```

```diff
    contract DepositTree (eth:0x6234c4C2734D2B246AE074492F402D8f58ff3226) [tornado-cash/OwnableMerkleTree] {
    +++ description: Anonymity Mining - Legacy Poseidon merkle tree that stores deposit or withdrawal leaves for TornadoTreesV1. Only its owner can insert leaves.
      values.$bytecodeAddresses:
+        ["eth:0x7065636966696564206C65617665734F776E6162"]
    }
```

```diff
    contract TreeUpdateVerifier (eth:0x653477c392c16b0765603074f157314Cc4f40c32) [tornado-cash/TreeUpdateVerifier] {
    +++ description: Anonymity Mining - Verifier contract for Tornado mining account-tree update proofs.
      values.$bytecodeAddresses:
+        ["eth:0x63616c61722D6669656c6476657269666965722d"]
      values.$stateless:
+        true
    }
```

```diff
    contract TornadoProxyV2 (eth:0x722122dF12D4e14e13Ac3b6895a86e84145b6967) [tornado-cash/TornadoProxyV2] {
    +++ description: Anonymity Mining - Newer immutable Tornado proxy that routes deposits and withdrawals to supported pool instances and records them in the upgraded Tornado Trees contract.
      values.$bytecodeAddresses:
+        ["eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce"]
    }
```

```diff
    contract Pool_3_ETH (eth:0x74185A3f30b873c0ce1F4257298D1CdA61be2f9f) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination pool for 3 ETH deposits with the classic Tornado Cash pool code, deployed in October 2026 and absent from the InstanceRegistry.
      values.$bytecodeAddresses:
+        ["eth:0x75626d69747465647061796D656e7420746F205f","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract Miner (eth:0x746Aebc06D2aE31B71ac51429A19D54E797878E9) [tornado-cash/Miner] {
    +++ description: Anonymity Mining - Mining and reward-distribution contract for Tornado anonymity mining. It verifies reward and withdrawal proofs, maintains account roots, and routes TORN rewards through the swap contract.
      values.$bytecodeAddresses:
+        ["eth:0x125B9d985B1a59081858d8dBDD5b9D081c9BDbDD","eth:0x24B73B30b634B2103932BBB0B93210383937B7B3","eth:0x5cab7692D4E94096462119ab7bF57319726Eed2A","eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE"]
    }
```

```diff
    contract TORN (eth:0x77777FeDdddFfC19Ff86DB637967013e6C6A116C) [tornado-cash/TORN] {
    +++ description: TORN governance token contract. Transfers start paused and can later be toggled by governance, which also controls the paused-transfer allowlist and token rescue functions.
      values.$bytecodeAddresses:
+        ["eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0x2062616c616E636545524332303A207472616E73","eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x656420616C6C6F77616E63652062656c6F77207A","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE"]
    }
```

```diff
    contract MiMCHasher (eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe) [N/A] {
    +++ description: MiMC hasher used by every Tornado pool for commitment-tree operations (linked library in the 2019 pools, constructor argument in the 2021 pools), manually verified against the pinned Tornado circomlib generator.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract RewardVerifier (eth:0x88fd245fEdeC4A936e700f9173454D1931B4C307) [tornado-cash/RewardVerifier] {
    +++ description: Anonymity Mining - Verifier contract for Tornado anonymity-mining reward proofs.
      values.$bytecodeAddresses:
+        ["eth:0x63616c61722D6669656c6476657269666965722d"]
      values.$stateless:
+        true
    }
```

```diff
    contract TornadoProxyV1 (eth:0x905b63Fff465B9fFBF41DeA908CEb12478ec7601) [tornado-cash/TornadoProxyV1] {
    +++ description: Anonymity Mining - Legacy immutable Tornado proxy that routes deposits and withdrawals to pool instances and records them in the legacy Tornado Trees contract.
      values.$bytecodeAddresses:
+        ["eth:0x43a3bE4Ae954d9869836702AFd10393D3a7Ea417","eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE"]
    }
```

```diff
    contract Pool_10_ETH (eth:0x910Cbd523D972eb0a6f4cAe4618aD62622b39DbF) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 10 ETH deposits.
      values.$bytecodeAddresses:
+        ["eth:0x75626d69747465647061796D656e7420746F205f","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract PoseidonHasher2 (eth:0x94C92F096437ab9958fC0A37F09348f30389Ae79) [N/A] {
    +++ description: Anonymity Mining - Poseidon hasher with two inputs (Tornado's 35-partial-round variant) used by the legacy DepositTree and WithdrawalTree to hash tree nodes, manually verified against the pinned Tornado circomlib generator.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Pool_100_ETH (eth:0xA160cdAB225685dA1d56aa342Ad8841c3b53f291) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 ETH deposits.
      values.$bytecodeAddresses:
+        ["eth:0x75626d69747465647061796D656e7420746F205f","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract GnosisSafe (eth:0xb04E030140b30C27bcdfaafFFA98C57d80eDa7B4) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0x656e74436F756c64206e6f742070617920676173","eth:0x686f6c64206e6565647320746F20626520677265","eth:0x746174696320706172744d6574686F642063616E"]
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract InstanceRegistry (eth:0xB20c66C4DE72433F3cE747b58B86830c459CA911) [tornado-cash/InstanceRegistry] {
    +++ description: Upgradeable registry of supported Tornado Cash pool instances and their mutable per-instance fee and routing configuration.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE"]
    }
```

```diff
    contract Pool_10_WBTC (eth:0xbB93e510BbCD0B7beb5A853875f9eC60275CF498) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 10 WBTC deposits.
      values.$bytecodeAddresses:
+        ["eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599","eth:0x75626D69747465644554482076616C7565206973","eth:0x7563636565644D65726b6c652074726565206973","eth:0x7570706f73656420746f206265203020666f7220","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe","eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A"]
    }
```

```diff
    contract WithdrawalTree (eth:0xbFA347D89Ac54F7C2De2433458cb98A85fc03CEd) [tornado-cash/OwnableMerkleTree] {
    +++ description: Anonymity Mining - Legacy Poseidon merkle tree that stores deposit or withdrawal leaves for TornadoTreesV1. Only its owner can insert leaves.
      values.$bytecodeAddresses:
+        ["eth:0x7065636966696564206C65617665734F776E6162"]
    }
```

```diff
    contract Pool_30_ETH (eth:0xC11197f71C7730C8B5dB7C84191E07575F1DB896) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination pool for 30 ETH deposits with the classic Tornado Cash pool code, deployed in October 2026 and absent from the InstanceRegistry.
      values.$bytecodeAddresses:
+        ["eth:0x75626d69747465647061796D656e7420746F205f","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract Verifier (eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A) [tornado-cash/Verifier] {
    +++ description: Groth16 verifier contract used by Tornado Cash pool withdrawal proofs.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Pool_5M_cDAI (eth:0xD21be7248e0197Ee08E0c20D4a96DEBdaC3D20Af) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 5M cDAI deposits.
      values.$bytecodeAddresses:
+        ["eth:0x5d3a536E4D6DbD6114cc1Ead35777bAB948E3643","eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x75626D69747465644554482076616C7565206973","eth:0x7563636565644D65726b6c652074726565206973","eth:0x7570706f73656420746f206265203020666f7220","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe","eth:0xc00e94Cb662C3520282E6f5717214004A7f26888","eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A"]
    }
```

```diff
    contract Pool_100_DAI (eth:0xD4B88Df4D29F5CedD6857912842cff3b20C8Cfa3) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 DAI deposits.
      values.$bytecodeAddresses:
+        ["eth:0x2e20546F6B656e2072657475726e732066616C73","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract PoseidonHasher (eth:0xD82ed8786D7c69DC7e052F7A542AB047971E73d2) [N/A] {
    +++ description: Anonymity Mining - Poseidon hasher with three inputs (Tornado's 35-partial-round variant) used by TornadoTreesV1 to hash deposit and withdrawal leaves, manually verified against the pinned Tornado circomlib generator.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract TornadoRouter (eth:0xd90e2f925DA726b50C4Ed8D0Fb90Ad053324F31b) [tornado-cash/TornadoRouter] {
    +++ description: Router contract that validates supported instances, forwards deposits and withdrawals, and subtracts from relayer stake through the relayer registry during withdrawals.
      values.$bytecodeAddresses:
+        ["eth:0x58E8dCC13BE9780fC42E8723D8EaD4CF46943dF2","eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce","eth:0x8595bFb0D940DfEDC98943FA8a907091203f25EE","eth:0xB20c66C4DE72433F3cE747b58B86830c459CA911"]
    }
```

```diff
    contract Pool_100_USDC (eth:0xd96f2B1c14Db8458374d9Aca76E26c3D18364307) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDC deposits.
      values.$bytecodeAddresses:
+        ["eth:0x2e20546F6B656e2072657475726e732066616C73","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract BatchTreeUpdateVerifier (eth:0xEd3B00B651c4c7AF77c2fDdce4a388de84b507C6) [tornado-cash/BatchTreeUpdateVerifier] {
    +++ description: Anonymity Mining - Verifier contract for batched Tornado Trees root updates.
      values.$bytecodeAddresses:
+        ["eth:0x63616c61722D6669656c6476657269666965722d"]
      values.$stateless:
+        true
    }
```

```diff
    contract Pool_0.3_ETH (eth:0xf22487b84A618192aa68C0E1da24e9Bbd892f774) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination pool for 0.3 ETH deposits with the classic Tornado Cash pool code, deployed in October 2026 and absent from the InstanceRegistry.
      values.$bytecodeAddresses:
+        ["eth:0x75626d69747465647061796D656e7420746F205f","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

```diff
    contract GasCompensationVault (eth:0xFA4C1f3f7D5dd7c12a9Adb82Cd7dDA542E3d59ef) [tornado-cash/GasCompensationVault] {
    +++ description: Vault that escrows ETH for governance gas-compensation payouts and can return unused funds to governance.
      values.$bytecodeAddresses:
+        ["eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce"]
    }
```

```diff
    contract Pool_1000_DAI (eth:0xFD8610d20aA15b7B2E3Be39B396a1bC3516c7144) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 DAI deposits.
      values.$bytecodeAddresses:
+        ["eth:0x2e20546F6B656e2072657475726e732066616C73","eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe"]
    }
```

Generated with discovered.json: 0x8d475aa018e9953cde8bd7b908ef153016757428

# Diff at Thu, 10 Dec 2026 07:09:24 GMT:

- id: d03a3a34
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4fc000e3d52eb449886a8e879adf49c23ee71455 block: 1796293687
- current timestamp: 1796886497

## Description

tornadocash.eth pins bafybeiasvhaditglit6u7y4okrpm6vz5gkf7uueecquojlnh547wibrace (proposal 75), built from torndao777-eng/classic-ui 4b1fbc4 instead of 8af0abd. The app checks relayers through one Multicall3 call on the user's RPC, drops its Pocket Network name lookup, loads the relayer list from The Graph on every start instead of from its cache, and sends donations to Governance. Open proposal 76 calls proposal 75's contract again: it pays 0x914d…b20E another 200 TORN and rewrites the same contenthash. It does not pin the zhj0829/classic-ui df8f7ac build its description names, so a vote for it pays for a UI update it does not make. ETHBEAT recommends voting against it.

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
+++ description: IPFS contenthash of tornadocash.eth, the app that governance pins.
+++ severity: HIGH
      values.appContenthash:
-        "0xe3010170122018a6a515f9d667a630a15ea00227a5694729bd0e6f3f311b0151229622be2a75"
+        "0xe3010170122012a9c0344ccb44fd4fe38e545ecf573d328bfa50841428e4ada7ef3f64062011"
      values.proposalCount:
-        75
+        76
    }
```

Generated with discovered.json: 0x43e4c00b72473cc5b1d386b50294bfcfc14622b1

# Diff at Mon, 07 Dec 2026 10:12:10 GMT:

- id: 98812875
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796293687
- current timestamp: 1796293687

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796293687 (main branch discovery), not current.

```diff
    contract WithdrawVerifier (eth:0x09193888b3f38C82dEdfda55259A82C0E7De875E) [tornado-cash/WithdrawVerifier] {
    +++ description: Anonymity Mining - Verifier contract for Tornado anonymity-mining withdrawal proofs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract RelayerRegistry (eth:0x58E8dCC13BE9780fC42E8723D8EaD4CF46943dF2) [tornado-cash/RelayerRegistry] {
    +++ description: Upgradeable registry of relayers, their worker addresses and their staked TORN. The app lists the relayers registered here, while the pools pay any relayer a withdrawal names.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract TreeUpdateVerifier (eth:0x653477c392c16b0765603074f157314Cc4f40c32) [tornado-cash/TreeUpdateVerifier] {
    +++ description: Anonymity Mining - Verifier contract for Tornado mining account-tree update proofs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract TORN (eth:0x77777FeDdddFfC19Ff86DB637967013e6C6A116C) [tornado-cash/TORN] {
    +++ description: TORN governance token contract. Transfers start paused and can later be toggled by governance, which also controls the paused-transfer allowlist and token rescue functions.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract RewardVerifier (eth:0x88fd245fEdeC4A936e700f9173454D1931B4C307) [tornado-cash/RewardVerifier] {
    +++ description: Anonymity Mining - Verifier contract for Tornado anonymity-mining reward proofs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract PoseidonHasher2 (eth:0x94C92F096437ab9958fC0A37F09348f30389Ae79) [N/A] {
    +++ description: Anonymity Mining - Poseidon hasher with two inputs (Tornado's 35-partial-round variant) used by the legacy DepositTree and WithdrawalTree to hash tree nodes, manually verified against the pinned Tornado circomlib generator.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract GnosisSafe (eth:0xb04E030140b30C27bcdfaafFFA98C57d80eDa7B4) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Verifier (eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A) [tornado-cash/Verifier] {
    +++ description: Groth16 verifier contract used by Tornado Cash pool withdrawal proofs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract PoseidonHasher (eth:0xD82ed8786D7c69DC7e052F7A542AB047971E73d2) [N/A] {
    +++ description: Anonymity Mining - Poseidon hasher with three inputs (Tornado's 35-partial-round variant) used by TornadoTreesV1 to hash deposit and withdrawal leaves, manually verified against the pinned Tornado circomlib generator.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract BatchTreeUpdateVerifier (eth:0xEd3B00B651c4c7AF77c2fDdce4a388de84b507C6) [tornado-cash/BatchTreeUpdateVerifier] {
    +++ description: Anonymity Mining - Verifier contract for batched Tornado Trees root updates.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

Generated with discovered.json: 0x9e17cced713511fe66bd07fb4ef4f4070bd2933f

# Diff at Thu, 03 Dec 2026 10:29:58 GMT:

- id: ea79471e
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@180d3f22a6641a62c9d60eea60349f862c45d459 block: 1796203540
- current timestamp: 1796293687

## Description

Proposal 75: pays 200 TORN to the proposer of 73 and pins a new app build (`torndao777-eng/classic-ui 4b1fbc4`). The new build changes how relayers are loaded and sets the Donate address to Governance. ETHBEAT rebuilt its CID exactly, proposal is verified to not be malicious.

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
      values.proposalCount:
-        74
+        75
    }
```

Generated with discovered.json: 0x242b537dcee78c932fd7a338b34880f986167670

# Diff at Thu, 03 Dec 2026 12:03:45 GMT:

- id: bececbb4
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2e23e0d06cc2f6fb5ec0a5960885d37bd3fb88b8
- current timestamp: 1796299424

## Description

Start monitoring published audit reports

## Offchain changes

```diff
    audits {
+     abdk-consulting/audits:tornado/TornadoCash_anonymity_mining_first_audit_ABDK.pdf: {"sha":"3f50ebd90da1e0f66afa26ffa80f6cbba93d0b7c","size":100167}
+     abdk-consulting/audits:tornado/Tornado_circuit_audit.pdf: {"sha":"02d2aa8a29c4935b95b2541fe87567cad91e698d","size":107923}
+     abdk-consulting/audits:tornado/Tornado_cryptographic_review.pdf: {"sha":"8841bbf960f8b7895c51a7fca7181bec6c460e46","size":261581}
+     abdk-consulting/audits:tornado/Tornado_solidity_audit.pdf: {"sha":"5c6d2a7506f2ad98cafcc653ce51b883d938723d","size":131096}
    }
```

# Diff at Fri, 27 Nov 2026 15:21:53 GMT:

- id: 45c41db8
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@d291347d0b7c704458e8b61c6b53e670fd9474de block: 1795621431
- current timestamp: 1795621431

## Description

Manually verified the Poseidon hasher bytecode against its generator (circomlibjs v0.1.7, or Tornado's circomlib fork at 3b492f9 for Tornado Cash).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1795621431 (main branch discovery), not current.

```diff
    contract PoseidonHasher2 (eth:0x94C92F096437ab9958fC0A37F09348f30389Ae79) [N/A] {
    +++ description: Anonymity Mining - Poseidon hasher with two inputs (Tornado's 35-partial-round variant) used by the legacy DepositTree and WithdrawalTree to hash tree nodes, manually verified against the pinned Tornado circomlib generator.
      unverified:
-        true
      description:
-        "Anonymity Mining - Unverified Poseidon hasher used by the legacy DepositTree and WithdrawalTree to hash tree nodes."
+        "Anonymity Mining - Poseidon hasher with two inputs (Tornado's 35-partial-round variant) used by the legacy DepositTree and WithdrawalTree to hash tree nodes, manually verified against the pinned Tornado circomlib generator."
      sourceHashes:
+        ["0x274fe4b57b8e8505d2799877c79040421e7fb06ea3c5ccfada2d1e36868126af"]
      references:
+        [{"text":"Tornado anonymity mining circomlib pin","href":"https://github.com/tornadocash/tornado-anonymity-mining/blob/95f6bbfe17498f3a77b157652274b27a5e31fed0/package.json"},{"text":"Source Code","href":"https://github.com/tornadocash/circomlib/blob/3b492f9801573eebcfe1b6c584afe8a3beecf2b4/src/poseidon_gencontract.js"}]
    }
```

```diff
    contract PoseidonHasher (eth:0xD82ed8786D7c69DC7e052F7A542AB047971E73d2) [N/A] {
    +++ description: Anonymity Mining - Poseidon hasher with three inputs (Tornado's 35-partial-round variant) used by TornadoTreesV1 to hash deposit and withdrawal leaves, manually verified against the pinned Tornado circomlib generator.
      unverified:
-        true
      description:
-        "Anonymity Mining - Unverified Poseidon hasher used by TornadoTreesV1 to hash deposit and withdrawal leaves."
+        "Anonymity Mining - Poseidon hasher with three inputs (Tornado's 35-partial-round variant) used by TornadoTreesV1 to hash deposit and withdrawal leaves, manually verified against the pinned Tornado circomlib generator."
      sourceHashes:
+        ["0x274fe4b57b8e8505d2799877c79040421e7fb06ea3c5ccfada2d1e36868126af"]
      references:
+        [{"text":"Tornado anonymity mining circomlib pin","href":"https://github.com/tornadocash/tornado-anonymity-mining/blob/95f6bbfe17498f3a77b157652274b27a5e31fed0/package.json"},{"text":"Source Code","href":"https://github.com/tornadocash/circomlib/blob/3b492f9801573eebcfe1b6c584afe8a3beecf2b4/src/poseidon_gencontract.js"}]
    }
```

Generated with discovered.json: 0x685a8cce2024d4875ab843d0f30a2473c28fdf78

# Diff at Wed, 25 Nov 2026 15:48:08 GMT:

- id: 72add764
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0e6984f6c8df82c5ddf570afe05e751c33796300 block: 1794568077
- current timestamp: 1795621431

## Description

Added five ETH pools (0.01, 0.03, 0.3, 3 and 30 ETH) that the EOA 0xCBF64e88…0eef deployed on 2026-10-15 without a governance vote. They run the classic pool code with the same verifier and hasher and have no operator. The InstanceRegistry does not list them, so the router and the app pinned on tornadocash.eth do not offer them. The kohaku-cli wallet deposits into them by default.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1794568077 (main branch discovery), not current.

```diff
+   Status: CREATED
    contract Pool_0.01_ETH (eth:0x199112Eb461ea7eeC1D75B33343542e1d069B41c) [tornado-cash/TornadoCash_eth]
    +++ description: Fixed-denomination pool for 0.01 ETH deposits with the classic Tornado Cash pool code, deployed in October 2026 and absent from the InstanceRegistry.
```

```diff
+   Status: CREATED
    contract Pool_0.03_ETH (eth:0x398971a7Ae0FeD4ae435F353eF00D3d4e4c18fD4) [tornado-cash/TornadoCash_eth]
    +++ description: Fixed-denomination pool for 0.03 ETH deposits with the classic Tornado Cash pool code, deployed in October 2026 and absent from the InstanceRegistry.
```

```diff
+   Status: CREATED
    contract Pool_3_ETH (eth:0x74185A3f30b873c0ce1F4257298D1CdA61be2f9f) [tornado-cash/TornadoCash_eth]
    +++ description: Fixed-denomination pool for 3 ETH deposits with the classic Tornado Cash pool code, deployed in October 2026 and absent from the InstanceRegistry.
```

```diff
+   Status: CREATED
    contract Pool_30_ETH (eth:0xC11197f71C7730C8B5dB7C84191E07575F1DB896) [tornado-cash/TornadoCash_eth]
    +++ description: Fixed-denomination pool for 30 ETH deposits with the classic Tornado Cash pool code, deployed in October 2026 and absent from the InstanceRegistry.
```

```diff
+   Status: CREATED
    contract Pool_0.3_ETH (eth:0xf22487b84A618192aa68C0E1da24e9Bbd892f774) [tornado-cash/TornadoCash_eth]
    +++ description: Fixed-denomination pool for 0.3 ETH deposits with the classic Tornado Cash pool code, deployed in October 2026 and absent from the InstanceRegistry.
```

Generated with discovered.json: 0x946a43ba5ba56f4efae02675a470b2d5a11e0392

# Diff at Fri, 13 Nov 2026 13:04:14 GMT:

- id: 6d8a7175
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ced572b97485e6dc1fc02f958ee2a731593430e block: 1794319707
- current timestamp: 1794568077

## Description

Proposal 73 was executed. tornadocash.eth pins bafybeiayu2srl6owm6tdbik6uabcpjlji4u32dtph4yrwakreklcfprkou, built from torndao777-eng/classic-ui 8af0abd: two commits on top of the previous pin that only change relayer list loading. ETHBEAT reproduced this CID with the DAO's recipe. Proposal 74, which pins another build, ends voting on 2026-11-14 and is executable from 2026-11-16.

Config: the reproduced CID, the reference app source and the source links follow the new pin. ETHBEAT's rebuild recipe, verificationSteps-app.md (the DAO recipe with two download fixes, build offline), replaces the link to the DAO recipe.

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
+++ description: IPFS contenthash of tornadocash.eth, the app that governance pins.
+++ severity: HIGH
      values.appContenthash:
-        "0xe30101701220c3a350e49a11cfc9cab672331d51ad1b723e0d3db9cd73a316ebaa7788595fe8"
+        "0xe3010170122018a6a515f9d667a630a15ea00227a5694729bd0e6f3f311b0151229622be2a75"
    }
```

Generated with discovered.json: 0x42aeb2a13363e4fdd524558211913dd36bffbddf

# Diff at Tue, 10 Nov 2026 14:26:49 GMT:

- id: b062d935
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@28ea16426fac1900c2fffd1cec3ecc6b84981c76 block: 1793874630
- current timestamp: 1794319707

## Description

Proposal 74 is in voting, with no votes yet. It pays 500 TORN to its proposer (eth:0xE90D1518e517453C6d6df4b251082216CeF3EFBb, not the proposer of 73) and pins another app build on tornadocash.eth (contenthash e30101701220ff5f...85e8, CID bafybeih7l55bvm33s2svdk65hxdirbtws2mteif6a6y3akurjljbgpuf5a). Voting ends 2026-11-14 14:23 UTC, execution is possible from 2026-11-16 after the 2-day delay. The verified proposal contract only does these two things.

The build is the pin of proposal 73 plus one source change (jack-dev-crypto/classic-ui 3ed76ef): the app reads relayer data from a new Aggregator (eth:0x660b51d7487AdED069EdE885895c17E4877664B1) that takes ENS names instead of namehashes. The proposer deployed it. It is verified, immutable and ownerless, reads the same RelayerRegistry, and resolves owners through the ENSv2 UniversalHelper first and the ENSv1 registry second. The app still only lists a relayer whose ENS owner is its registered address.

L2BEAT rebuilt the pinned CID exactly, but not with the recipe the proposer published. That recipe (jack-dev-crypto/tornado-ipfs-ui 7eb1835) names the parent commit 9481e80 and gives bafybeihjxlzmbk2cqv6yjvu6lrkp3szuvlm2y5xo7bk7drgogxr4ywnxku. The pin matches commit 3ed76ef built with CHAINNODES_KEY=0x1234, WC_BRIDGE=0x1234, STORE_NAME=tornado and APP_ENS_NAME=tornadocash.eth, added to IPFS with CIDv0 defaults and hidden files, and with one chunk under another file name (69d78b5.js, same bytes as the rebuilt 701328a.js). All 242 files are otherwise byte-identical.

Proposal 73 passed and is executable from 2026-11-12. If both execute, the pin of 74 replaces the pin of 73. After either executes, REBUILT_APP_CID and the source links in tornado-cash.ts need the new pin.

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
      values.proposalCount:
-        73
+        74
    }
```

Generated with discovered.json: 0xe201b8fb561dffc26b5d25105c0f01a11763a393

# Diff at Thu, 05 Nov 2026 10:31:57 GMT:

- id: 045be3d9
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ed3b78ee5d7973829dff175055ab7e54cc7df91 block: 1791619122
- current timestamp: 1793874630

## Description

Proposal 73 is in voting: it pays 200 TORN to the proposer and pins a new app build on tornadocash.eth (contenthash e301017012...2a75). Voting ends 2026-11-10 06:49 UTC, execution is possible from 2026-11-12 after the 2-day delay. The source moves from tornado-dao/classic-ui to the fork torndao777-eng/classic-ui (account created 2026-09-20). Its two commits on top of the current pin 17c54dae only change relayer list loading in services/registry/index.js. The proposal contract matches its verified source and only does these two things. L2BEAT rebuilt the new CID bafybeiayu2srl6owm6tdbik6uabcpjlji4u32dtph4yrwakreklcfprkou from torndao777-eng/classic-ui 8af0abd with the DAO's recipe (tornado-dao/tornado-ipfs-ui d2aa401), and it matches. Once the proposal executes, REBUILT_APP_CID in tornado-cash.ts needs this CID.

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
      values.proposalCount:
-        72
+        73
    }
```

Generated with discovered.json: 0x8f523afc15fbc31e7e1c5f4e3f18a8f169db93b4

# Diff at Sat, 24 Oct 2026 16:41:09 GMT:

- id: 55046262
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@466c0ed155939c67d1118322a0272a7923e178e7 block: 1791619122
- current timestamp: 1791619122

## Description

`operatorRenounced` and `isMigrated` are MEDIUM: one-way locks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791619122 (main branch discovery), not current.

```diff
    contract Pool_1000_USDT (eth:0x0836222F2B2B24A3F36f98668Ed8F0B38D1a872f) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDT deposits.
      fieldMeta.operatorRenounced.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Pool_0.1_ETH (eth:0x12D66f87A04A9E220743712cE6d9bB1B5616B8Fc) [tornado-cash/TornadoCash_Eth_01] {
    +++ description: Fixed-denomination Tornado Cash pool for 0.1 ETH deposits.
      fieldMeta.operatorRenounced.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isMigrated.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Pool_100_USDT (eth:0x169AD27A470D064DEDE56a2D3ff727986b15D52B) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDT deposits.
      fieldMeta.operatorRenounced.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Pool_5K_cDAI (eth:0x22aaA7720ddd5388A3c0A3333430953C68f1849b) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 5K cDAI deposits.
      fieldMeta.operatorRenounced.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Pool_1000_USDC (eth:0x4736dCf1b7A3d580672CcE6E7c65cd5cc9cFBa9D) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDC deposits.
      fieldMeta.operatorRenounced.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Pool_1_ETH (eth:0x47CE0C6eD5B0Ce3d3A51fdb1C52DC66a7c3c2936) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 1 ETH deposits.
      fieldMeta.operatorRenounced.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Pool_10_ETH (eth:0x910Cbd523D972eb0a6f4cAe4618aD62622b39DbF) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 10 ETH deposits.
      fieldMeta.operatorRenounced.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Pool_100_ETH (eth:0xA160cdAB225685dA1d56aa342Ad8841c3b53f291) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 ETH deposits.
      fieldMeta.operatorRenounced.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Pool_100_DAI (eth:0xD4B88Df4D29F5CedD6857912842cff3b20C8Cfa3) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 DAI deposits.
      fieldMeta.operatorRenounced.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Pool_100_USDC (eth:0xd96f2B1c14Db8458374d9Aca76E26c3D18364307) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDC deposits.
      fieldMeta.operatorRenounced.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Pool_1000_DAI (eth:0xFD8610d20aA15b7B2E3Be39B396a1bC3516c7144) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 DAI deposits.
      fieldMeta.operatorRenounced.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0xca1bf7d0789c204503397c391eacf952af19f797

# Diff at Fri, 16 Oct 2026 05:36:54 GMT:

- id: e8461fd1
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1791619122
- current timestamp: 1791619122

## Description

Ossification review: operator MEDIUM, the 2021 ERC20Tornado rewrite counts as a reviewed code event.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791619122 (main branch discovery), not current.

```diff
    contract Pool_1000_USDT (eth:0x0836222F2B2B24A3F36f98668Ed8F0B38D1a872f) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDT deposits.
      fieldMeta.operator.severity:
+        "MEDIUM"
    }
```

```diff
    contract Pool_0.1_ETH (eth:0x12D66f87A04A9E220743712cE6d9bB1B5616B8Fc) [tornado-cash/TornadoCash_Eth_01] {
    +++ description: Fixed-denomination Tornado Cash pool for 0.1 ETH deposits.
      fieldMeta.operator.severity:
+        "MEDIUM"
    }
```

```diff
    contract Pool_100_USDT (eth:0x169AD27A470D064DEDE56a2D3ff727986b15D52B) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDT deposits.
      fieldMeta.operator.severity:
+        "MEDIUM"
    }
```

```diff
    contract Pool_5K_cDAI (eth:0x22aaA7720ddd5388A3c0A3333430953C68f1849b) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 5K cDAI deposits.
      fieldMeta.operator.severity:
+        "MEDIUM"
    }
```

```diff
    contract Pool_1000_USDC (eth:0x4736dCf1b7A3d580672CcE6E7c65cd5cc9cFBa9D) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDC deposits.
      fieldMeta.operator.severity:
+        "MEDIUM"
    }
```

```diff
    contract Pool_1_ETH (eth:0x47CE0C6eD5B0Ce3d3A51fdb1C52DC66a7c3c2936) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 1 ETH deposits.
      fieldMeta.operator.severity:
+        "MEDIUM"
    }
```

```diff
    contract Pool_10_ETH (eth:0x910Cbd523D972eb0a6f4cAe4618aD62622b39DbF) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 10 ETH deposits.
      fieldMeta.operator.severity:
+        "MEDIUM"
    }
```

```diff
    contract Pool_100_ETH (eth:0xA160cdAB225685dA1d56aa342Ad8841c3b53f291) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 ETH deposits.
      fieldMeta.operator.severity:
+        "MEDIUM"
    }
```

```diff
    contract Pool_100_DAI (eth:0xD4B88Df4D29F5CedD6857912842cff3b20C8Cfa3) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 DAI deposits.
      fieldMeta.operator.severity:
+        "MEDIUM"
    }
```

```diff
    contract Pool_100_USDC (eth:0xd96f2B1c14Db8458374d9Aca76E26c3D18364307) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDC deposits.
      fieldMeta.operator.severity:
+        "MEDIUM"
    }
```

```diff
    contract Pool_1000_DAI (eth:0xFD8610d20aA15b7B2E3Be39B396a1bC3516c7144) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 DAI deposits.
      fieldMeta.operator.severity:
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x0235290d511905d26887355f5fc63968fb7e80a5

# Diff at Sat, 10 Oct 2026 08:00:08 GMT:

- id: 52c48b32
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@22c541703ff2e8c94ffcd7f942a71969eee3e84d block: 1791454331
- current timestamp: 1791619122

## Description

The RelayerRegistry description now says that the app lists registered relayers while the pools pay any relayer. Governance gets two watched fields for tornadocash.eth, its ENS resolver and the IPFS contenthash of the app it pins.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791454331 (main branch discovery), not current.

```diff
    contract RelayerRegistry (eth:0x58E8dCC13BE9780fC42E8723D8EaD4CF46943dF2) [tornado-cash/RelayerRegistry] {
    +++ description: Upgradeable registry of relayers, their worker addresses and their staked TORN. The app lists the relayers registered here, while the pools pay any relayer a withdrawal names.
      description:
-        "Upgradeable registry that tracks registered relayers, their worker addresses, and their staked TORN balances used to service withdrawals. Relayers registered here could be queried by a tornadocash frontend to facilitate discovery for users, but users are free to use any (unregistered) relayer at withdrawal time."
+        "Upgradeable registry of relayers, their worker addresses and their staked TORN. The app lists the relayers registered here, while the pools pay any relayer a withdrawal names."
    }
```

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
+++ description: IPFS contenthash of tornadocash.eth, the app that governance pins.
+++ severity: HIGH
      values.appContenthash:
+        "0xe30101701220c3a350e49a11cfc9cab672331d51ad1b723e0d3db9cd73a316ebaa7788595fe8"
+++ description: Resolver set for tornadocash.eth in the ENS registry.
+++ severity: HIGH
      values.appEnsResolver:
+        "eth:0x4976fb03C32e5B8cfe2b6cCB31c09Ba78EBaBa41"
      fieldMeta.appEnsResolver:
+        {"severity":"HIGH","description":"Resolver set for tornadocash.eth in the ENS registry."}
      fieldMeta.appContenthash:
+        {"severity":"HIGH","description":"IPFS contenthash of tornadocash.eth, the app that governance pins."}
    }
```

Generated with discovered.json: 0x915be121c3bde25ede63f3145adfb76ff7fc19a3

# Diff at Thu, 08 Oct 2026 10:13:17 GMT:

- id: ce95ad25
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@ea0f844d485c4192528096e99c5cace57e234c4c block: 1790851757
- current timestamp: 1791454331

## Description

Created two new proposals. Both deploy new pools.

- Proposal 71: deploy five new classic ETH pools (0.01, 0.03, 0.3, 3, 30 ETH) with protocol fee 0 for the three small pools and 0.3% for 3 and 30 ETH.
- Proposal 72: deploy one 0.01 ETH pool of a new type, `FeeEnforcedTornado_eth` (https://github.com/frogheadtornado/tc-new-pool-design-proposal). It has a 0.3% withdrawal fee. Direct withdrwals (not by registered routers) pay additional fee, governance can raise withdrawal fees up to 5% total.

Also, several anonymity mining legacy contract sources are verified now, they were templatized.

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
      values.proposalCount:
-        70
+        72
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790851757 (main branch discovery), not current.

```diff
    contract DepositTree (eth:0x6234c4C2734D2B246AE074492F402D8f58ff3226) [tornado-cash/OwnableMerkleTree] {
    +++ description: Anonymity Mining - Legacy Poseidon merkle tree that stores deposit or withdrawal leaves for TornadoTreesV1. Only its owner can insert leaves.
      unverified:
-        true
      description:
-        "Unverified merkle tree instance that stores legacy Tornado deposit leaves for TornadoTreesV1."
+        "Anonymity Mining - Legacy Poseidon merkle tree that stores deposit or withdrawal leaves for TornadoTreesV1. Only its owner can insert leaves."
+++ description: Poseidon hasher used to compute the tree nodes.
      values.hasher:
+        "eth:0x94C92F096437ab9958fC0A37F09348f30389Ae79"
+++ description: Height of the merkle tree.
+++ severity: LOW
      values.levels:
+        20
+++ description: Only this address can insert leaves into the tree.
+++ severity: HIGH
      values.owner:
+        "eth:0x43a3bE4Ae954d9869836702AFd10393D3a7Ea417"
      implementationNames.eth:0x6234c4C2734D2B246AE074492F402D8f58ff3226:
-        ""
+        "OwnableMerkleTree"
      template:
+        "tornado-cash/OwnableMerkleTree"
      sourceHashes:
+        ["0x218d9a152ab9d469cf4baf2591677b19bb64e6885452ccc071bfbf6eca60c9aa"]
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Only this address can insert leaves into the tree."},"hasher":{"description":"Poseidon hasher used to compute the tree nodes."},"levels":{"severity":"LOW","description":"Height of the merkle tree."}}
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract WithdrawalTree (eth:0xbFA347D89Ac54F7C2De2433458cb98A85fc03CEd) [tornado-cash/OwnableMerkleTree] {
    +++ description: Anonymity Mining - Legacy Poseidon merkle tree that stores deposit or withdrawal leaves for TornadoTreesV1. Only its owner can insert leaves.
      unverified:
-        true
      description:
-        "Unverified merkle tree instance that stores legacy Tornado withdrawal leaves for TornadoTreesV1."
+        "Anonymity Mining - Legacy Poseidon merkle tree that stores deposit or withdrawal leaves for TornadoTreesV1. Only its owner can insert leaves."
+++ description: Poseidon hasher used to compute the tree nodes.
      values.hasher:
+        "eth:0x94C92F096437ab9958fC0A37F09348f30389Ae79"
+++ description: Height of the merkle tree.
+++ severity: LOW
      values.levels:
+        20
+++ description: Only this address can insert leaves into the tree.
+++ severity: HIGH
      values.owner:
+        "eth:0x43a3bE4Ae954d9869836702AFd10393D3a7Ea417"
      implementationNames.eth:0xbFA347D89Ac54F7C2De2433458cb98A85fc03CEd:
-        ""
+        "OwnableMerkleTree"
      template:
+        "tornado-cash/OwnableMerkleTree"
      sourceHashes:
+        ["0x218d9a152ab9d469cf4baf2591677b19bb64e6885452ccc071bfbf6eca60c9aa"]
      fieldMeta:
+        {"owner":{"severity":"HIGH","description":"Only this address can insert leaves into the tree."},"hasher":{"description":"Poseidon hasher used to compute the tree nodes."},"levels":{"severity":"LOW","description":"Height of the merkle tree."}}
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract PoseidonHasher (eth:0xD82ed8786D7c69DC7e052F7A542AB047971E73d2) [N/A] {
    +++ description: Anonymity Mining - Unverified Poseidon hasher used by TornadoTreesV1 to hash deposit and withdrawal leaves.
      description:
-        "Anonymity Mining - Unverified Poseidon hasher used by the legacy Tornado Trees merkle trees."
+        "Anonymity Mining - Unverified Poseidon hasher used by TornadoTreesV1 to hash deposit and withdrawal leaves."
    }
```

```diff
+   Status: CREATED
    contract PoseidonHasher2 (eth:0x94C92F096437ab9958fC0A37F09348f30389Ae79) [N/A]
    +++ description: Anonymity Mining - Unverified Poseidon hasher used by the legacy DepositTree and WithdrawalTree to hash tree nodes.
```

Generated with discovered.json: 0x5cf00481296f5f8e04dd452a5210148459815e1a

# Diff at Sun, 04 Oct 2026 05:55:37 GMT:

- id: 1259a7ec
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1790851757
- current timestamp: 1790851757

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790851757 (main branch discovery), not current.

```diff
    contract MiMCHasher (eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe) [N/A] {
    +++ description: MiMC hasher used by every Tornado pool for commitment-tree operations (linked library in the 2019 pools, constructor argument in the 2021 pools), manually verified against the pinned Tornado circomlib generator.
      description:
-        "MiMC hasher used by newer Tornado pool generations for commitment-tree operations, manually verified against the pinned Tornado circomlib generator."
+        "MiMC hasher used by every Tornado pool for commitment-tree operations (linked library in the 2019 pools, constructor argument in the 2021 pools), manually verified against the pinned Tornado circomlib generator."
    }
```

Generated with discovered.json: 0xf755477ff1fe7222cad81e3cd93f56dbc2396c2b

# Diff at Thu, 01 Oct 2026 11:11:05 GMT:

- id: 6b9ec1ab
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed7cdd77b1978c118fb9b1f824ae6cb10dfb566e block: 1790592851
- current timestamp: 1790851757

## Description

Proposal 69 (1,000 TORN to Mr Anon) was defeated (~163k for vs ~458k TORN against). The same proposer resubmitted it as proposal 70 (voting active, ends 2026-10-06) with a new verified Proposal contract (eth:0x04C2eb6Df3bF6032b8e07a03Fc9a5Ca424414483): 1,000 TORN split into 500 TORN to abusedotch and 500 TORN to JJ (Mr Anon's share, redirected as repayment). It only transfers TORN from governance, no protocol parameters or contracts are changed.

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
      values.proposalCount:
-        69
+        70
    }
```

Generated with discovered.json: 0x2e16fadd112013d339429f6094c9434c899a3237

# Diff at Mon, 28 Sep 2026 13:34:46 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@fbb62178514657dac087ecb2d9e8937daa7f4e31 block: 1787307944
- current timestamp: 1790592851

## Description

New proposal on DAO to reward Mr Anon with 1000 TORN for taking down fradulent `tornado.cash` frontend. This is a legit proposal that originates from Tornado Cash DAO tg channel.

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
      values.proposalCount:
-        68
+        69
    }
```

Generated with discovered.json: 0xaeedbc07b4239fde7b8504b096b3fb96343757f9

# Diff at Wed, 23 Sep 2026 05:56:10 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1787307944
- current timestamp: 1787307944

## Description

Review ossification configuration at the main-branch discovery block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787307944 (main branch discovery), not current.

```diff
    contract Pool_50K_cDAI (eth:0x03893a7c7463AE47D46bc7f091665f1893656003) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 50K cDAI deposits.
      fieldMeta.token.severity:
-        "HIGH"
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.hasher.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_10K_DAI (eth:0x07687e702b410Fa43f4cB4Af7FA097918ffD2730) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 10K DAI deposits.
      fieldMeta.token.severity:
-        "HIGH"
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.hasher.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_1000_USDT (eth:0x0836222F2B2B24A3F36f98668Ed8F0B38D1a872f) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDT deposits.
      fieldMeta.token.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_100_USDT (eth:0x169AD27A470D064DEDE56a2D3ff727986b15D52B) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDT deposits.
      fieldMeta.token.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_0.1_WBTC (eth:0x178169B423a011fff22B9e3F3abeA13414dDD0F1) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 0.1 WBTC deposits.
      fieldMeta.token.severity:
-        "HIGH"
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.hasher.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_5K_cDAI (eth:0x22aaA7720ddd5388A3c0A3333430953C68f1849b) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 5K cDAI deposits.
      fieldMeta.token.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_100K_DAI (eth:0x23773E65ed146A459791799d01336DB287f25334) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 100K DAI deposits.
      fieldMeta.token.severity:
-        "HIGH"
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.hasher.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_500K_cDAI (eth:0x2717c5e28cf931547B621a5dddb772Ab6A35B701) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 500K cDAI deposits.
      fieldMeta.token.severity:
-        "HIGH"
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.hasher.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_1000_USDC (eth:0x4736dCf1b7A3d580672CcE6E7c65cd5cc9cFBa9D) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDC deposits.
      fieldMeta.token.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_1_WBTC (eth:0x610B717796ad172B316836AC95a2ffad065CeaB4) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 1 WBTC deposits.
      fieldMeta.token.severity:
-        "HIGH"
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.hasher.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_10_WBTC (eth:0xbB93e510BbCD0B7beb5A853875f9eC60275CF498) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 10 WBTC deposits.
      fieldMeta.token.severity:
-        "HIGH"
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.hasher.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_5M_cDAI (eth:0xD21be7248e0197Ee08E0c20D4a96DEBdaC3D20Af) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 5M cDAI deposits.
      fieldMeta.token.severity:
-        "HIGH"
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.hasher.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_100_DAI (eth:0xD4B88Df4D29F5CedD6857912842cff3b20C8Cfa3) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 DAI deposits.
      fieldMeta.token.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_100_USDC (eth:0xd96f2B1c14Db8458374d9Aca76E26c3D18364307) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDC deposits.
      fieldMeta.token.severity:
-        "HIGH"
    }
```

```diff
    contract Pool_1000_DAI (eth:0xFD8610d20aA15b7B2E3Be39B396a1bC3516c7144) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 DAI deposits.
      fieldMeta.token.severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0xfc217563c8fb4e06f81f73bc033a7c6ddd52a915

# Diff at Mon, 21 Sep 2026 11:24:08 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1787307944
- current timestamp: 1787307944

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787307944 (main branch discovery), not current.

```diff
    contract Pool_50K_cDAI (eth:0x03893a7c7463AE47D46bc7f091665f1893656003) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 50K cDAI deposits.
      fieldMeta.token.severity:
+        "HIGH"
      fieldMeta.verifier.severity:
+        "HIGH"
      fieldMeta.hasher.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_10K_DAI (eth:0x07687e702b410Fa43f4cB4Af7FA097918ffD2730) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 10K DAI deposits.
      fieldMeta.token.severity:
+        "HIGH"
      fieldMeta.verifier.severity:
+        "HIGH"
      fieldMeta.hasher.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_1000_USDT (eth:0x0836222F2B2B24A3F36f98668Ed8F0B38D1a872f) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDT deposits.
      fieldMeta.token.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_100_USDT (eth:0x169AD27A470D064DEDE56a2D3ff727986b15D52B) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDT deposits.
      fieldMeta.token.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_0.1_WBTC (eth:0x178169B423a011fff22B9e3F3abeA13414dDD0F1) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 0.1 WBTC deposits.
      fieldMeta.token.severity:
+        "HIGH"
      fieldMeta.verifier.severity:
+        "HIGH"
      fieldMeta.hasher.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_5K_cDAI (eth:0x22aaA7720ddd5388A3c0A3333430953C68f1849b) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 5K cDAI deposits.
      fieldMeta.token.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_100K_DAI (eth:0x23773E65ed146A459791799d01336DB287f25334) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 100K DAI deposits.
      fieldMeta.token.severity:
+        "HIGH"
      fieldMeta.verifier.severity:
+        "HIGH"
      fieldMeta.hasher.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_500K_cDAI (eth:0x2717c5e28cf931547B621a5dddb772Ab6A35B701) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 500K cDAI deposits.
      fieldMeta.token.severity:
+        "HIGH"
      fieldMeta.verifier.severity:
+        "HIGH"
      fieldMeta.hasher.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_1000_USDC (eth:0x4736dCf1b7A3d580672CcE6E7c65cd5cc9cFBa9D) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDC deposits.
      fieldMeta.token.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_1_WBTC (eth:0x610B717796ad172B316836AC95a2ffad065CeaB4) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 1 WBTC deposits.
      fieldMeta.token.severity:
+        "HIGH"
      fieldMeta.verifier.severity:
+        "HIGH"
      fieldMeta.hasher.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_10_WBTC (eth:0xbB93e510BbCD0B7beb5A853875f9eC60275CF498) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 10 WBTC deposits.
      fieldMeta.token.severity:
+        "HIGH"
      fieldMeta.verifier.severity:
+        "HIGH"
      fieldMeta.hasher.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_5M_cDAI (eth:0xD21be7248e0197Ee08E0c20D4a96DEBdaC3D20Af) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 5M cDAI deposits.
      fieldMeta.token.severity:
+        "HIGH"
      fieldMeta.verifier.severity:
+        "HIGH"
      fieldMeta.hasher.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_100_DAI (eth:0xD4B88Df4D29F5CedD6857912842cff3b20C8Cfa3) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 DAI deposits.
      fieldMeta.token.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_100_USDC (eth:0xd96f2B1c14Db8458374d9Aca76E26c3D18364307) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDC deposits.
      fieldMeta.token.severity:
+        "HIGH"
    }
```

```diff
    contract Pool_1000_DAI (eth:0xFD8610d20aA15b7B2E3Be39B396a1bC3516c7144) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 DAI deposits.
      fieldMeta.token.severity:
+        "HIGH"
    }
```

Generated with discovered.json: 0xa7438c8073e99200a8f3521da0a89437a311a183

# Diff at Fri, 18 Sep 2026 10:24:58 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1787307944
- current timestamp: 1787307944

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787307944 (main branch discovery), not current.

```diff
    contract Pool_50K_cDAI (eth:0x03893a7c7463AE47D46bc7f091665f1893656003) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 50K cDAI deposits.
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.verifier.description:
-        "zkSNARK verifier used to authorize withdrawals from the pool."
+        "Immutable zkSNARK verifier used to authorize withdrawals from the pool."
      fieldMeta.comp.severity:
+        "LOW"
      fieldMeta.governance.description:
-        "Recipient of claimed COMP rewards from this pool."
+        "Recipient of claimed COMP rewards from this pool. It has no other permissions on the pool."
      fieldMeta.governance.severity:
+        "LOW"
      critical:
+        true
    }
```

```diff
    contract Pool_10K_DAI (eth:0x07687e702b410Fa43f4cB4Af7FA097918ffD2730) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 10K DAI deposits.
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.verifier.description:
-        "zkSNARK verifier used to authorize withdrawals from the pool."
+        "Immutable zkSNARK verifier used to authorize withdrawals from the pool."
      critical:
+        true
    }
```

```diff
    contract Pool_1000_USDT (eth:0x0836222F2B2B24A3F36f98668Ed8F0B38D1a872f) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDT deposits.
+++ description: Whether verifier-upgrade authority has been permanently renounced.
+++ severity: HIGH
      values.operatorRenounced:
+        true
      fieldMeta.operator.severity:
-        "HIGH"
      fieldMeta.operatorRenounced:
+        {"severity":"HIGH","description":"Whether verifier-upgrade authority has been permanently renounced."}
      critical:
+        true
    }
```

```diff
    contract Pool_0.1_ETH (eth:0x12D66f87A04A9E220743712cE6d9bB1B5616B8Fc) [tornado-cash/TornadoCash_Eth_01] {
    +++ description: Fixed-denomination Tornado Cash pool for 0.1 ETH deposits.
+++ description: Whether verifier-upgrade and migration authority has been permanently renounced.
+++ severity: HIGH
      values.operatorRenounced:
+        true
      fieldMeta.operator.severity:
-        "HIGH"
      fieldMeta.operatorRenounced:
+        {"severity":"HIGH","description":"Whether verifier-upgrade and migration authority has been permanently renounced."}
      critical:
+        true
    }
```

```diff
    contract Pool_100_USDT (eth:0x169AD27A470D064DEDE56a2D3ff727986b15D52B) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDT deposits.
+++ description: Whether verifier-upgrade authority has been permanently renounced.
+++ severity: HIGH
      values.operatorRenounced:
+        true
      fieldMeta.operator.severity:
-        "HIGH"
      fieldMeta.operatorRenounced:
+        {"severity":"HIGH","description":"Whether verifier-upgrade authority has been permanently renounced."}
      critical:
+        true
    }
```

```diff
    contract Pool_0.1_WBTC (eth:0x178169B423a011fff22B9e3F3abeA13414dDD0F1) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 0.1 WBTC deposits.
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.verifier.description:
-        "zkSNARK verifier used to authorize withdrawals from the pool."
+        "Immutable zkSNARK verifier used to authorize withdrawals from the pool."
      critical:
+        true
    }
```

```diff
    contract Pool_5K_cDAI (eth:0x22aaA7720ddd5388A3c0A3333430953C68f1849b) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 5K cDAI deposits.
+++ description: Whether verifier-upgrade authority has been permanently renounced.
+++ severity: HIGH
      values.operatorRenounced:
+        true
      fieldMeta.operator.severity:
-        "HIGH"
      fieldMeta.operatorRenounced:
+        {"severity":"HIGH","description":"Whether verifier-upgrade authority has been permanently renounced."}
      critical:
+        true
    }
```

```diff
    contract Pool_100K_DAI (eth:0x23773E65ed146A459791799d01336DB287f25334) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 100K DAI deposits.
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.verifier.description:
-        "zkSNARK verifier used to authorize withdrawals from the pool."
+        "Immutable zkSNARK verifier used to authorize withdrawals from the pool."
      critical:
+        true
    }
```

```diff
    contract Pool_500K_cDAI (eth:0x2717c5e28cf931547B621a5dddb772Ab6A35B701) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 500K cDAI deposits.
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.verifier.description:
-        "zkSNARK verifier used to authorize withdrawals from the pool."
+        "Immutable zkSNARK verifier used to authorize withdrawals from the pool."
      fieldMeta.comp.severity:
+        "LOW"
      fieldMeta.governance.description:
-        "Recipient of claimed COMP rewards from this pool."
+        "Recipient of claimed COMP rewards from this pool. It has no other permissions on the pool."
      fieldMeta.governance.severity:
+        "LOW"
      critical:
+        true
    }
```

```diff
    contract Pool_1000_USDC (eth:0x4736dCf1b7A3d580672CcE6E7c65cd5cc9cFBa9D) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDC deposits.
+++ description: Whether verifier-upgrade authority has been permanently renounced.
+++ severity: HIGH
      values.operatorRenounced:
+        true
      fieldMeta.operator.severity:
-        "HIGH"
      fieldMeta.operatorRenounced:
+        {"severity":"HIGH","description":"Whether verifier-upgrade authority has been permanently renounced."}
      critical:
+        true
    }
```

```diff
    contract Pool_1_ETH (eth:0x47CE0C6eD5B0Ce3d3A51fdb1C52DC66a7c3c2936) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 1 ETH deposits.
+++ description: Whether verifier-upgrade authority has been permanently renounced.
+++ severity: HIGH
      values.operatorRenounced:
+        true
      fieldMeta.operator.severity:
-        "HIGH"
      fieldMeta.operatorRenounced:
+        {"severity":"HIGH","description":"Whether verifier-upgrade authority has been permanently renounced."}
      critical:
+        true
    }
```

```diff
    contract Pool_1_WBTC (eth:0x610B717796ad172B316836AC95a2ffad065CeaB4) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 1 WBTC deposits.
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.verifier.description:
-        "zkSNARK verifier used to authorize withdrawals from the pool."
+        "Immutable zkSNARK verifier used to authorize withdrawals from the pool."
      critical:
+        true
    }
```

```diff
    contract MiMCHasher (eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe) [N/A] {
    +++ description: MiMC hasher used by newer Tornado pool generations for commitment-tree operations, manually verified against the pinned Tornado circomlib generator.
      critical:
+        true
    }
```

```diff
    contract Pool_10_ETH (eth:0x910Cbd523D972eb0a6f4cAe4618aD62622b39DbF) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 10 ETH deposits.
+++ description: Whether verifier-upgrade authority has been permanently renounced.
+++ severity: HIGH
      values.operatorRenounced:
+        true
      fieldMeta.operator.severity:
-        "HIGH"
      fieldMeta.operatorRenounced:
+        {"severity":"HIGH","description":"Whether verifier-upgrade authority has been permanently renounced."}
      critical:
+        true
    }
```

```diff
    contract Pool_100_ETH (eth:0xA160cdAB225685dA1d56aa342Ad8841c3b53f291) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 ETH deposits.
+++ description: Whether verifier-upgrade authority has been permanently renounced.
+++ severity: HIGH
      values.operatorRenounced:
+        true
      fieldMeta.operator.severity:
-        "HIGH"
      fieldMeta.operatorRenounced:
+        {"severity":"HIGH","description":"Whether verifier-upgrade authority has been permanently renounced."}
      critical:
+        true
    }
```

```diff
    contract Pool_10_WBTC (eth:0xbB93e510BbCD0B7beb5A853875f9eC60275CF498) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 10 WBTC deposits.
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.verifier.description:
-        "zkSNARK verifier used to authorize withdrawals from the pool."
+        "Immutable zkSNARK verifier used to authorize withdrawals from the pool."
      critical:
+        true
    }
```

```diff
    contract Verifier (eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A) [tornado-cash/Verifier] {
    +++ description: Groth16 verifier contract used by Tornado Cash pool withdrawal proofs.
      critical:
+        true
    }
```

```diff
    contract Pool_5M_cDAI (eth:0xD21be7248e0197Ee08E0c20D4a96DEBdaC3D20Af) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 5M cDAI deposits.
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.verifier.description:
-        "zkSNARK verifier used to authorize withdrawals from the pool."
+        "Immutable zkSNARK verifier used to authorize withdrawals from the pool."
      fieldMeta.comp.severity:
+        "LOW"
      fieldMeta.governance.description:
-        "Recipient of claimed COMP rewards from this pool."
+        "Recipient of claimed COMP rewards from this pool. It has no other permissions on the pool."
      fieldMeta.governance.severity:
+        "LOW"
      critical:
+        true
    }
```

```diff
    contract Pool_100_DAI (eth:0xD4B88Df4D29F5CedD6857912842cff3b20C8Cfa3) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 DAI deposits.
+++ description: Whether verifier-upgrade authority has been permanently renounced.
+++ severity: HIGH
      values.operatorRenounced:
+        true
      fieldMeta.operator.severity:
-        "HIGH"
      fieldMeta.operatorRenounced:
+        {"severity":"HIGH","description":"Whether verifier-upgrade authority has been permanently renounced."}
      critical:
+        true
    }
```

```diff
    contract Pool_100_USDC (eth:0xd96f2B1c14Db8458374d9Aca76E26c3D18364307) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDC deposits.
+++ description: Whether verifier-upgrade authority has been permanently renounced.
+++ severity: HIGH
      values.operatorRenounced:
+        true
      fieldMeta.operator.severity:
-        "HIGH"
      fieldMeta.operatorRenounced:
+        {"severity":"HIGH","description":"Whether verifier-upgrade authority has been permanently renounced."}
      critical:
+        true
    }
```

```diff
    contract Pool_1000_DAI (eth:0xFD8610d20aA15b7B2E3Be39B396a1bC3516c7144) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 DAI deposits.
+++ description: Whether verifier-upgrade authority has been permanently renounced.
+++ severity: HIGH
      values.operatorRenounced:
+        true
      fieldMeta.operator.severity:
-        "HIGH"
      fieldMeta.operatorRenounced:
+        {"severity":"HIGH","description":"Whether verifier-upgrade authority has been permanently renounced."}
      critical:
+        true
    }
```

Generated with discovered.json: 0x8f1c9f97df1968dec89017ac8bd3d7363e56953b

# Diff at Fri, 21 Aug 2026 10:26:51 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@97be884924a799765834458d955d84040bed3cfb block: 1783068981
- current timestamp: 1787307944

## Description

New proposal to update DAO-controled tornado cash frontend: https://github.com/tornado-dao/classic-ui/compare/e312df5a4f6caaa7e93f1b5960c603d8dd7ec67a...17c54dae9ad91bb3c6d62a7860df6cd365ab76d4. It replaces RPC queries with Graph queries, sources proposal states from the onchain data, changes source link from Codeberg to GitHub and adds a phishing website notice board for tornado.cash.

Sol verified that the published CID matches the changes.

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
      values.proposalCount:
-        67
+        68
    }
```

Generated with discovered.json: 0x20c0960a1fae73c6cf95e435cb22b97b777ef4e3

# Diff at Thu, 30 Jul 2026 14:13:58 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@66fa629d20cb3eebcd8a566401e5b4f335fafdf2 block: 1783068981
- current timestamp: 1783068981

## Description

Added TORN balances to gov staking and the treasury.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1783068981 (main branch discovery), not current.

```diff
    contract TornadoVault (eth:0x2F50508a8a3D323B91336FA3eA6ae50E55f32185) [tornado-cash/TornadoVault] {
    +++ description: Vault that escrows locked TORN of governance participants who wish to receive voting rights.
      fieldMeta:
+        {"TORNStaked":{"description":"TORN locked by governance participants for voting power, escrowed in this vault."}}
    }
```

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
      fieldMeta.TORNTreasury:
+        {"description":"TORN held by the governance contract itself (the governance treasury). Does not include TORN locked by users for voting, which is escrowed in userVault."}
    }
```

Generated with discovered.json: 0x757a65684bafe278143f918b51bbfbb15873ed73

# Diff at Fri, 03 Jul 2026 08:58:07 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5c2c1f8c2ecc3435b5c793f216a30d876a29ac0a block: 1782391445
- current timestamp: 1783068981

## Description

Manually verified the Tornado Cash MiMC hasher against the pinned Tornado circomlib MiMC sponge generator and deployment bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782391445 (main branch discovery), not current.

```diff
    contract MiMCHasher (eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe) [N/A] {
    +++ description: MiMC hasher used by newer Tornado pool generations for commitment-tree operations, manually verified against the pinned Tornado circomlib generator.
      unverified:
-        true
      description:
-        "Unverified MiMC hasher used by newer Tornado pool generations for commitment-tree operations. If this contract were malicious or had a backdoor, all pools using it would be compromised."
+        "MiMC hasher used by newer Tornado pool generations for commitment-tree operations, manually verified against the pinned Tornado circomlib generator."
      sourceHashes:
+        ["0x96acbaf2288d4cc44cf8e9634da42d922960c005a6982e0b54a84823be2776f2"]
      references:
+        [{"text":"Tornado Cash hasher build script","href":"https://github.com/tornadocash/tornado-core/blob/master/scripts/compileHasher.js"},{"text":"Source Code","href":"https://github.com/tornadocash/circomlib/blob/c372f14d324d57339c88451834bf2824e73bbdbc/src/mimcsponge_gencontract.js"}]
    }
```

Generated with discovered.json: 0x29e07dffcaf2328a9178fd62c8aceebe29247046

# Diff at Thu, 25 Jun 2026 12:45:24 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8df370c30d58cf2a24a9fe5df1aafba41971f447 block: 1779439938
- current timestamp: 1782391445

## Description

New proposal, (yet) unverified and malicious, see https://x.com/pcaversaccio/status/2070125180261896246 .

## Watched changes

```diff
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade] {
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
      values.proposalCount:
-        66
+        67
    }
```

Generated with discovered.json: 0x925773d2287b4e6481fbbc071a65518ced353c0d

# Diff at Mon, 25 May 2026 09:49:32 GMT:

- author: torztomasz (<tomasz.torz@l2beat.com>)
- comparing to: main@639891c3b013ffc79bd0575fa15360dd2e0e6ae1 block: 1779099959
- current timestamp: 1779439938

## Description

Cleaned up tornado cash configs. Also, because this disco is on a different branch, spammy values reappeared.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779099959 (main branch discovery), not current.

```diff
    contract Pool_50K_cDAI (eth:0x03893a7c7463AE47D46bc7f091665f1893656003) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 50K cDAI deposits.
      name:
-        "cTornado"
+        "Pool_50K_cDAI"
      description:
-        "Fixed-denomination cToken-based mixer pool. Anyone can sweep accrued COMP rewards, but the claimed COMP is always sent to the governance address."
+        "Fixed-denomination Tornado Cash pool for 50K cDAI deposits."
    }
```

```diff
    contract Pool_10K_DAI (eth:0x07687e702b410Fa43f4cB4Af7FA097918ffD2730) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 10K DAI deposits.
      name:
-        "ERC20Tornado"
+        "Pool_10K_DAI"
      description:
-        "Fixed-denomination ERC20 mixer pool from the newer Tornado Cash pool generation. Funds are governed by the withdrawal verifier and the immutable verifier/hasher pair configured at deployment."
+        "Fixed-denomination Tornado Cash pool for 10K DAI deposits."
    }
```

```diff
    contract Pool_1000_USDT (eth:0x0836222F2B2B24A3F36f98668Ed8F0B38D1a872f) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDT deposits.
      name:
-        "TornadoCash_erc20"
+        "Pool_1000_USDT"
      template:
-        "tornado-cash/TornadoCash_erc20"
+        "tornado-cash/TornadoCash_erc20_v1"
      description:
-        "Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced."
+        "Fixed-denomination Tornado Cash pool for 1000 USDT deposits."
    }
```

```diff
    contract WithdrawVerifier (eth:0x09193888b3f38C82dEdfda55259A82C0E7De875E) [tornado-cash/WithdrawVerifier] {
    +++ description: Anonymity Mining - Verifier contract for Tornado anonymity-mining withdrawal proofs.
      description:
-        "Verifier contract for Tornado anonymity-mining withdrawal proofs."
+        "Anonymity Mining - Verifier contract for Tornado anonymity-mining withdrawal proofs."
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract Pool_0.1_ETH (eth:0x12D66f87A04A9E220743712cE6d9bB1B5616B8Fc) [tornado-cash/TornadoCash_Eth_01] {
    +++ description: Fixed-denomination Tornado Cash pool for 0.1 ETH deposits.
      name:
-        "TornadoCash_Eth_01"
+        "Pool_0.1_ETH"
      description:
-        "Legacy fixed-denomination ETH mixer for 0.1 ETH deposits. This older pool generation keeps an operator role that can replace the withdrawal verifier and, for this instance, perform a one-time state migration."
+        "Fixed-denomination Tornado Cash pool for 0.1 ETH deposits."
      fieldMeta.isMigrated.severity:
-        "LOW"
+        "HIGH"
      fieldMeta.isMigrated.description:
-        "Whether the one-time legacy state migration path has already been used."
+        "Whether the one-time legacy state migration path has already been used. If true, this pool behaves like the ones without this function."
    }
```

```diff
    contract Pool_100_USDT (eth:0x169AD27A470D064DEDE56a2D3ff727986b15D52B) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDT deposits.
      name:
-        "TornadoCash_erc20"
+        "Pool_100_USDT"
      template:
-        "tornado-cash/TornadoCash_erc20"
+        "tornado-cash/TornadoCash_erc20_v1"
      description:
-        "Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced."
+        "Fixed-denomination Tornado Cash pool for 100 USDT deposits."
    }
```

```diff
    contract Pool_0.1_WBTC (eth:0x178169B423a011fff22B9e3F3abeA13414dDD0F1) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 0.1 WBTC deposits.
      name:
-        "ERC20Tornado"
+        "Pool_0.1_WBTC"
      description:
-        "Fixed-denomination ERC20 mixer pool from the newer Tornado Cash pool generation. Funds are governed by the withdrawal verifier and the immutable verifier/hasher pair configured at deployment."
+        "Fixed-denomination Tornado Cash pool for 0.1 WBTC deposits."
    }
```

```diff
    contract Pool_5K_cDAI (eth:0x22aaA7720ddd5388A3c0A3333430953C68f1849b) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 5K cDAI deposits.
      name:
-        "TornadoCash_erc20"
+        "Pool_5K_cDAI"
      template:
-        "tornado-cash/TornadoCash_erc20"
+        "tornado-cash/TornadoCash_erc20_v1"
      description:
-        "Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced."
+        "Fixed-denomination Tornado Cash pool for 5K cDAI deposits."
    }
```

```diff
    contract Pool_100K_DAI (eth:0x23773E65ed146A459791799d01336DB287f25334) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 100K DAI deposits.
      name:
-        "ERC20Tornado"
+        "Pool_100K_DAI"
      description:
-        "Fixed-denomination ERC20 mixer pool from the newer Tornado Cash pool generation. Funds are governed by the withdrawal verifier and the immutable verifier/hasher pair configured at deployment."
+        "Fixed-denomination Tornado Cash pool for 100K DAI deposits."
    }
```

```diff
    contract Pool_500K_cDAI (eth:0x2717c5e28cf931547B621a5dddb772Ab6A35B701) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 500K cDAI deposits.
      name:
-        "cTornado"
+        "Pool_500K_cDAI"
      description:
-        "Fixed-denomination cToken-based mixer pool. Anyone can sweep accrued COMP rewards, but the claimed COMP is always sent to the governance address."
+        "Fixed-denomination Tornado Cash pool for 500K cDAI deposits."
    }
```

```diff
    contract TornadoVault (eth:0x2F50508a8a3D323B91336FA3eA6ae50E55f32185) [tornado-cash/TornadoVault] {
    +++ description: Vault that escrows locked TORN of governance participants who wish to receive voting rights.
      description:
-        "Vault that escrows locked TORN on behalf of governance users and serves withdrawals initiated by the governance contract."
+        "Vault that escrows locked TORN of governance participants who wish to receive voting rights."
    }
```

```diff
    contract TornadoTreesV1 (eth:0x43a3bE4Ae954d9869836702AFd10393D3a7Ea417) [tornado-cash/TornadoTreesV1] {
    +++ description: Anonymity Mining - Legacy Tornado Trees contract that records deposit and withdrawal leaves from TornadoProxyV1 and maintains the roots later consumed by migration and mining logic.
      description:
-        "Legacy Tornado Trees contract that records deposit and withdrawal leaves from TornadoProxyV1 and maintains the roots later consumed by migration and mining logic."
+        "Anonymity Mining - Legacy Tornado Trees contract that records deposit and withdrawal leaves from TornadoProxyV1 and maintains the roots later consumed by migration and mining logic."
      category.name:
-        "Local Infrastructure"
+        "External Bridges"
      category.priority:
-        5
+        1
    }
```

```diff
    contract Pool_1000_USDC (eth:0x4736dCf1b7A3d580672CcE6E7c65cd5cc9cFBa9D) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 USDC deposits.
      name:
-        "TornadoCash_erc20"
+        "Pool_1000_USDC"
      template:
-        "tornado-cash/TornadoCash_erc20"
+        "tornado-cash/TornadoCash_erc20_v1"
      description:
-        "Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced."
+        "Fixed-denomination Tornado Cash pool for 1000 USDC deposits."
    }
```

```diff
    contract Pool_1_ETH (eth:0x47CE0C6eD5B0Ce3d3A51fdb1C52DC66a7c3c2936) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 1 ETH deposits.
      name:
-        "TornadoCash_eth"
+        "Pool_1_ETH"
      description:
-        "Legacy fixed-denomination ETH mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced."
+        "Fixed-denomination Tornado Cash pool for 1 ETH deposits."
    }
```

```diff
    contract Proposal (eth:0x4B6C07B8940a7602fE4332AFa915b366e56eAce5) [tornado-cash/Proposal] {
    +++ description: Anonymity Mining - One-off governance proposal payload that deployed the newer Tornado Trees and proxy wiring, migrated legacy tree state, and disabled old mineable instances on the legacy proxy.
      description:
-        "One-off governance proposal payload that deployed the newer Tornado Trees and proxy wiring, migrated legacy tree state, and disabled old mineable instances on the legacy proxy."
+        "Anonymity Mining - One-off governance proposal payload that deployed the newer Tornado Trees and proxy wiring, migrated legacy tree state, and disabled old mineable instances on the legacy proxy."
      category.name:
-        "Governance"
+        "Spam"
      category.priority:
-        3
+        -1
    }
```

```diff
    contract TornadoTreesV2 (eth:0x527653eA119F3E6a1F5BD18fbF4714081D7B31ce) [tornado-cash/TornadoTreesV2] {
    +++ description: Anonymity Mining - Upgradeable batch-based Tornado Trees contract that reuses legacy tree state, queues new leaves from the newer proxy, and accepts batched root updates proven by a verifier.
      description:
-        "Upgradeable batch-based Tornado Trees contract that reuses legacy tree state, queues new leaves from the newer proxy, and accepts batched root updates proven by a verifier."
+        "Anonymity Mining - Upgradeable batch-based Tornado Trees contract that reuses legacy tree state, queues new leaves from the newer proxy, and accepts batched root updates proven by a verifier."
      category.name:
-        "Local Infrastructure"
+        "External Bridges"
      category.priority:
-        5
+        1
    }
```

```diff
    contract RelayerRegistry (eth:0x58E8dCC13BE9780fC42E8723D8EaD4CF46943dF2) [tornado-cash/RelayerRegistry] {
    +++ description: Upgradeable registry that tracks registered relayers, their worker addresses, and their staked TORN balances used to service withdrawals. Relayers registered here could be queried by a tornadocash frontend to facilitate discovery for users, but users are free to use any (unregistered) relayer at withdrawal time.
      description:
-        "Upgradeable registry that tracks registered relayers, their worker addresses, and their staked TORN balances used to service withdrawals."
+        "Upgradeable registry that tracks registered relayers, their worker addresses, and their staked TORN balances used to service withdrawals. Relayers registered here could be queried by a tornadocash frontend to facilitate discovery for users, but users are free to use any (unregistered) relayer at withdrawal time."
    }
```

```diff
    contract TornadoStakingRewards (eth:0x5B3f656C80E8ddb9ec01Dd9018815576E9238c29) [tornado-cash/TornadoStakingRewards] {
    +++ description: Staking contract that escrows TORN staked by relayers. With time, their stake is subtracted from for being officially registered as relayers and receiving fees from each withdrawal, and is redirected as TORN rewards for governance participants who are locking their TORN for voting/staking.
      description:
-        "Upgradeable staking rewards contract that holds relayer stake, distributes burn-derived rewards to locked TORN holders, and lets governance recover TORN from the contract."
+        "Staking contract that escrows TORN staked by relayers. With time, their stake is subtracted from for being officially registered as relayers and receiving fees from each withdrawal, and is redirected as TORN rewards for governance participants who are locking their TORN for voting/staking."
    }
```

```diff
    contract RewardSwap (eth:0x5cab7692D4E94096462119ab7bF57319726Eed2A) [tornado-cash/RewardSwap] {
    +++ description: Anonymity Mining - Liquidity schedule that pays out TORN rewards for anonymity mining. Only the Miner contract can draw from it or adjust the reward weight.
      description:
-        "Liquidity schedule that pays out TORN rewards for anonymity mining. Only the Miner contract can draw from it or adjust the reward weight."
+        "Anonymity Mining - Liquidity schedule that pays out TORN rewards for anonymity mining. Only the Miner contract can draw from it or adjust the reward weight."
      category.name:
-        "Local Infrastructure"
+        "External Bridges"
      category.priority:
-        5
+        1
    }
```

```diff
    contract Pool_1_WBTC (eth:0x610B717796ad172B316836AC95a2ffad065CeaB4) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 1 WBTC deposits.
      name:
-        "ERC20Tornado"
+        "Pool_1_WBTC"
      description:
-        "Fixed-denomination ERC20 mixer pool from the newer Tornado Cash pool generation. Funds are governed by the withdrawal verifier and the immutable verifier/hasher pair configured at deployment."
+        "Fixed-denomination Tornado Cash pool for 1 WBTC deposits."
    }
```

```diff
    contract TreeUpdateVerifier (eth:0x653477c392c16b0765603074f157314Cc4f40c32) [tornado-cash/TreeUpdateVerifier] {
    +++ description: Anonymity Mining - Verifier contract for Tornado mining account-tree update proofs.
      description:
-        "Verifier contract for Tornado mining account-tree update proofs."
+        "Anonymity Mining - Verifier contract for Tornado mining account-tree update proofs."
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract TornadoProxyV2 (eth:0x722122dF12D4e14e13Ac3b6895a86e84145b6967) [tornado-cash/TornadoProxyV2] {
    +++ description: Anonymity Mining - Newer immutable Tornado proxy that routes deposits and withdrawals to supported pool instances and records them in the upgraded Tornado Trees contract.
      description:
-        "Newer immutable Tornado proxy that routes deposits and withdrawals to supported pool instances and records them in the upgraded Tornado Trees contract."
+        "Anonymity Mining - Newer immutable Tornado proxy that routes deposits and withdrawals to supported pool instances and records them in the upgraded Tornado Trees contract."
      category.name:
-        "Local Infrastructure"
+        "External Bridges"
      category.priority:
-        5
+        1
    }
```

```diff
    contract Miner (eth:0x746Aebc06D2aE31B71ac51429A19D54E797878E9) [tornado-cash/Miner] {
    +++ description: Anonymity Mining - Mining and reward-distribution contract for Tornado anonymity mining. It verifies reward and withdrawal proofs, maintains account roots, and routes TORN rewards through the swap contract.
      description:
-        "Mining and reward-distribution contract for Tornado anonymity mining. It verifies reward and withdrawal proofs, maintains account roots, and routes TORN rewards through the swap contract."
+        "Anonymity Mining - Mining and reward-distribution contract for Tornado anonymity mining. It verifies reward and withdrawal proofs, maintains account roots, and routes TORN rewards through the swap contract."
      category.name:
-        "Local Infrastructure"
+        "External Bridges"
      category.priority:
-        5
+        1
    }
```

```diff
    contract MiMCHasher (eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe) [N/A] {
    +++ description: Unverified MiMC hasher used by newer Tornado pool generations for commitment-tree operations. If this contract were malicious or had a backdoor, all pools using it would be compromised.
      description:
-        "Unverified MiMC hasher used by newer Tornado pool generations for commitment-tree operations."
+        "Unverified MiMC hasher used by newer Tornado pool generations for commitment-tree operations. If this contract were malicious or had a backdoor, all pools using it would be compromised."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RewardVerifier (eth:0x88fd245fEdeC4A936e700f9173454D1931B4C307) [tornado-cash/RewardVerifier] {
    +++ description: Anonymity Mining - Verifier contract for Tornado anonymity-mining reward proofs.
      description:
-        "Verifier contract for Tornado anonymity-mining reward proofs."
+        "Anonymity Mining - Verifier contract for Tornado anonymity-mining reward proofs."
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract TornadoProxyV1 (eth:0x905b63Fff465B9fFBF41DeA908CEb12478ec7601) [tornado-cash/TornadoProxyV1] {
    +++ description: Anonymity Mining - Legacy immutable Tornado proxy that routes deposits and withdrawals to pool instances and records them in the legacy Tornado Trees contract.
      description:
-        "Legacy immutable Tornado proxy that routes deposits and withdrawals to pool instances and records them in the legacy Tornado Trees contract."
+        "Anonymity Mining - Legacy immutable Tornado proxy that routes deposits and withdrawals to pool instances and records them in the legacy Tornado Trees contract."
      category.name:
-        "Local Infrastructure"
+        "External Bridges"
      category.priority:
-        5
+        1
    }
```

```diff
    contract Pool_10_ETH (eth:0x910Cbd523D972eb0a6f4cAe4618aD62622b39DbF) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 10 ETH deposits.
      name:
-        "TornadoCash_eth"
+        "Pool_10_ETH"
      description:
-        "Legacy fixed-denomination ETH mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced."
+        "Fixed-denomination Tornado Cash pool for 10 ETH deposits."
    }
```

```diff
    contract Pool_100_ETH (eth:0xA160cdAB225685dA1d56aa342Ad8841c3b53f291) [tornado-cash/TornadoCash_eth] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 ETH deposits.
      name:
-        "TornadoCash_eth"
+        "Pool_100_ETH"
      description:
-        "Legacy fixed-denomination ETH mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced."
+        "Fixed-denomination Tornado Cash pool for 100 ETH deposits."
    }
```

```diff
    contract Pool_10_WBTC (eth:0xbB93e510BbCD0B7beb5A853875f9eC60275CF498) [tornado-cash/ERC20Tornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 10 WBTC deposits.
      name:
-        "ERC20Tornado"
+        "Pool_10_WBTC"
      description:
-        "Fixed-denomination ERC20 mixer pool from the newer Tornado Cash pool generation. Funds are governed by the withdrawal verifier and the immutable verifier/hasher pair configured at deployment."
+        "Fixed-denomination Tornado Cash pool for 10 WBTC deposits."
    }
```

```diff
    contract Pool_5M_cDAI (eth:0xD21be7248e0197Ee08E0c20D4a96DEBdaC3D20Af) [tornado-cash/cTornado] {
    +++ description: Fixed-denomination Tornado Cash pool for 5M cDAI deposits.
      name:
-        "cTornado"
+        "Pool_5M_cDAI"
      description:
-        "Fixed-denomination cToken-based mixer pool. Anyone can sweep accrued COMP rewards, but the claimed COMP is always sent to the governance address."
+        "Fixed-denomination Tornado Cash pool for 5M cDAI deposits."
    }
```

```diff
    contract Pool_100_DAI (eth:0xD4B88Df4D29F5CedD6857912842cff3b20C8Cfa3) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 DAI deposits.
      name:
-        "TornadoCash_erc20"
+        "Pool_100_DAI"
      template:
-        "tornado-cash/TornadoCash_erc20"
+        "tornado-cash/TornadoCash_erc20_v1"
      description:
-        "Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced."
+        "Fixed-denomination Tornado Cash pool for 100 DAI deposits."
    }
```

```diff
    contract PoseidonHasher (eth:0xD82ed8786D7c69DC7e052F7A542AB047971E73d2) [N/A] {
    +++ description: Anonymity Mining - Unverified Poseidon hasher used by the legacy Tornado Trees merkle trees.
      description:
-        "Unverified Poseidon hasher used by the legacy Tornado Trees merkle trees."
+        "Anonymity Mining - Unverified Poseidon hasher used by the legacy Tornado Trees merkle trees."
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract TornadoRouter (eth:0xd90e2f925DA726b50C4Ed8D0Fb90Ad053324F31b) [tornado-cash/TornadoRouter] {
    +++ description: Router contract that validates supported instances, forwards deposits and withdrawals, and subtracts from relayer stake through the relayer registry during withdrawals.
      description:
-        "Router contract that validates supported instances, forwards deposits and withdrawals, and burns relayer stake through the relayer registry during withdrawals."
+        "Router contract that validates supported instances, forwards deposits and withdrawals, and subtracts from relayer stake through the relayer registry during withdrawals."
    }
```

```diff
    contract Pool_100_USDC (eth:0xd96f2B1c14Db8458374d9Aca76E26c3D18364307) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 100 USDC deposits.
      name:
-        "TornadoCash_erc20"
+        "Pool_100_USDC"
      template:
-        "tornado-cash/TornadoCash_erc20"
+        "tornado-cash/TornadoCash_erc20_v1"
      description:
-        "Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced."
+        "Fixed-denomination Tornado Cash pool for 100 USDC deposits."
    }
```

```diff
    contract BatchTreeUpdateVerifier (eth:0xEd3B00B651c4c7AF77c2fDdce4a388de84b507C6) [tornado-cash/BatchTreeUpdateVerifier] {
    +++ description: Anonymity Mining - Verifier contract for batched Tornado Trees root updates.
      description:
-        "Verifier contract for batched Tornado Trees root updates."
+        "Anonymity Mining - Verifier contract for batched Tornado Trees root updates."
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract Pool_1000_DAI (eth:0xFD8610d20aA15b7B2E3Be39B396a1bC3516c7144) [tornado-cash/TornadoCash_erc20_v1] {
    +++ description: Fixed-denomination Tornado Cash pool for 1000 DAI deposits.
      name:
-        "TornadoCash_erc20"
+        "Pool_1000_DAI"
      template:
-        "tornado-cash/TornadoCash_erc20"
+        "tornado-cash/TornadoCash_erc20_v1"
      description:
-        "Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced."
+        "Fixed-denomination Tornado Cash pool for 1000 DAI deposits."
    }
```

Generated with discovered.json: 0xde4e5709bcc2016ada2dd90c69d6097a97a45e23

# Diff at Mon, 18 May 2026 10:37:33 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@81908b566e918425ebf298c08aed66029316c1ad block: 1777548282
- current timestamp: 1779099959

## Description

Clean up spammy values.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777548282 (main branch discovery), not current.

```diff
    contract TornadoTreesV1 (eth:0x43a3bE4Ae954d9869836702AFd10393D3a7Ea417) [tornado-cash/TornadoTreesV1] {
    +++ description: Legacy Tornado Trees contract that records deposit and withdrawal leaves from TornadoProxyV1 and maintains the roots later consumed by migration and mining logic.
      values.blockNumber:
-        24992607
      values.lastProcessedDepositLeaf:
-        6144
      values.lastProcessedWithdrawalLeaf:
-        5632
    }
```

```diff
    contract TornadoTreesV2 (eth:0x527653eA119F3E6a1F5BD18fbF4714081D7B31ce) [tornado-cash/TornadoTreesV2] {
    +++ description: Upgradeable batch-based Tornado Trees contract that reuses legacy tree state, queues new leaves from the newer proxy, and accepts batched root updates proven by a verifier.
      values.blockNumber:
-        24992607
      values.depositsLength:
-        92895
      values.depositsV1Length:
-        22008
      values.lastProcessedDepositLeaf:
-        70656
      values.lastProcessedWithdrawalLeaf:
-        74752
      values.withdrawalsLength:
-        85961
      values.withdrawalsV1Length:
-        14884
    }
```

```diff
    contract RewardSwap (eth:0x5cab7692D4E94096462119ab7bF57319726Eed2A) [tornado-cash/RewardSwap] {
    +++ description: Liquidity schedule that pays out TORN rewards for anonymity mining. Only the Miner contract can draw from it or adjust the reward weight.
      values.getTimestamp:
-        1777548275
    }
```

```diff
    contract TORN (eth:0x77777FeDdddFfC19Ff86DB637967013e6C6A116C) [tornado-cash/TORN] {
    +++ description: TORN governance token contract. Transfers start paused and can later be toggled by governance, which also controls the paused-transfer allowlist and token rescue functions.
      values.blockTimestamp:
-        1777548275
      fieldMeta.canUnpauseAfter.severity:
-        "LOW"
+        "HIGH"
    }
```

Generated with discovered.json: 0xa08143f070688c421cd9c5b5ca3cdc0716cd9c3b

# Diff at Tue, 12 May 2026 10:06:35 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- current timestamp: 1777548282

## Description

Config: use the new flattener implementation. Also cleaned up spammy disco

## Initial discovery

```diff
+   Status: CREATED
    contract cTornado (eth:0x03893a7c7463AE47D46bc7f091665f1893656003) [tornado-cash/cTornado]
    +++ description: Fixed-denomination cToken-based mixer pool. Anyone can sweep accrued COMP rewards, but the claimed COMP is always sent to the governance address.
```

```diff
+   Status: CREATED
    contract ERC20Tornado (eth:0x07687e702b410Fa43f4cB4Af7FA097918ffD2730) [tornado-cash/ERC20Tornado]
    +++ description: Fixed-denomination ERC20 mixer pool from the newer Tornado Cash pool generation. Funds are governed by the withdrawal verifier and the immutable verifier/hasher pair configured at deployment.
```

```diff
+   Status: CREATED
    contract TornadoCash_erc20 (eth:0x0836222F2B2B24A3F36f98668Ed8F0B38D1a872f) [tornado-cash/TornadoCash_erc20]
    +++ description: Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced.
```

```diff
+   Status: CREATED
    contract WithdrawVerifier (eth:0x09193888b3f38C82dEdfda55259A82C0E7De875E) [tornado-cash/WithdrawVerifier]
    +++ description: Verifier contract for Tornado anonymity-mining withdrawal proofs.
```

```diff
+   Status: CREATED
    contract TornadoCash_Eth_01 (eth:0x12D66f87A04A9E220743712cE6d9bB1B5616B8Fc) [tornado-cash/TornadoCash_Eth_01]
    +++ description: Legacy fixed-denomination ETH mixer for 0.1 ETH deposits. This older pool generation keeps an operator role that can replace the withdrawal verifier and, for this instance, perform a one-time state migration.
```

```diff
+   Status: CREATED
    contract TornadoCash_erc20 (eth:0x169AD27A470D064DEDE56a2D3ff727986b15D52B) [tornado-cash/TornadoCash_erc20]
    +++ description: Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced.
```

```diff
+   Status: CREATED
    contract ERC20Tornado (eth:0x178169B423a011fff22B9e3F3abeA13414dDD0F1) [tornado-cash/ERC20Tornado]
    +++ description: Fixed-denomination ERC20 mixer pool from the newer Tornado Cash pool generation. Funds are governed by the withdrawal verifier and the immutable verifier/hasher pair configured at deployment.
```

```diff
+   Status: CREATED
    contract TornadoCash_erc20 (eth:0x22aaA7720ddd5388A3c0A3333430953C68f1849b) [tornado-cash/TornadoCash_erc20]
    +++ description: Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced.
```

```diff
+   Status: CREATED
    contract ERC20Tornado (eth:0x23773E65ed146A459791799d01336DB287f25334) [tornado-cash/ERC20Tornado]
    +++ description: Fixed-denomination ERC20 mixer pool from the newer Tornado Cash pool generation. Funds are governed by the withdrawal verifier and the immutable verifier/hasher pair configured at deployment.
```

```diff
+   Status: CREATED
    contract cTornado (eth:0x2717c5e28cf931547B621a5dddb772Ab6A35B701) [tornado-cash/cTornado]
    +++ description: Fixed-denomination cToken-based mixer pool. Anyone can sweep accrued COMP rewards, but the claimed COMP is always sent to the governance address.
```

```diff
+   Status: CREATED
    contract TornadoVault (eth:0x2F50508a8a3D323B91336FA3eA6ae50E55f32185) [tornado-cash/TornadoVault]
    +++ description: Vault that escrows locked TORN on behalf of governance users and serves withdrawals initiated by the governance contract.
```

```diff
+   Status: CREATED
    contract TornadoTreesV1 (eth:0x43a3bE4Ae954d9869836702AFd10393D3a7Ea417) [tornado-cash/TornadoTreesV1]
    +++ description: Legacy Tornado Trees contract that records deposit and withdrawal leaves from TornadoProxyV1 and maintains the roots later consumed by migration and mining logic.
```

```diff
+   Status: CREATED
    contract TornadoCash_erc20 (eth:0x4736dCf1b7A3d580672CcE6E7c65cd5cc9cFBa9D) [tornado-cash/TornadoCash_erc20]
    +++ description: Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced.
```

```diff
+   Status: CREATED
    contract TornadoCash_eth (eth:0x47CE0C6eD5B0Ce3d3A51fdb1C52DC66a7c3c2936) [tornado-cash/TornadoCash_eth]
    +++ description: Legacy fixed-denomination ETH mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced.
```

```diff
+   Status: CREATED
    contract Proposal (eth:0x4B6C07B8940a7602fE4332AFa915b366e56eAce5) [tornado-cash/Proposal]
    +++ description: One-off governance proposal payload that deployed the newer Tornado Trees and proxy wiring, migrated legacy tree state, and disabled old mineable instances on the legacy proxy.
```

```diff
+   Status: CREATED
    contract TornadoTreesV2 (eth:0x527653eA119F3E6a1F5BD18fbF4714081D7B31ce) [tornado-cash/TornadoTreesV2]
    +++ description: Upgradeable batch-based Tornado Trees contract that reuses legacy tree state, queues new leaves from the newer proxy, and accepts batched root updates proven by a verifier.
```

```diff
+   Status: CREATED
    contract RelayerRegistry (eth:0x58E8dCC13BE9780fC42E8723D8EaD4CF46943dF2) [tornado-cash/RelayerRegistry]
    +++ description: Upgradeable registry that tracks registered relayers, their worker addresses, and their staked TORN balances used to service withdrawals.
```

```diff
+   Status: CREATED
    contract TornadoStakingRewards (eth:0x5B3f656C80E8ddb9ec01Dd9018815576E9238c29) [tornado-cash/TornadoStakingRewards]
    +++ description: Upgradeable staking rewards contract that holds relayer stake, distributes burn-derived rewards to locked TORN holders, and lets governance recover TORN from the contract.
```

```diff
+   Status: CREATED
    contract RewardSwap (eth:0x5cab7692D4E94096462119ab7bF57319726Eed2A) [tornado-cash/RewardSwap]
    +++ description: Liquidity schedule that pays out TORN rewards for anonymity mining. Only the Miner contract can draw from it or adjust the reward weight.
```

```diff
+   Status: CREATED
    contract GovernanceProposalStateUpgrade (eth:0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) [tornado-cash/GovernanceProposalStateUpgrade]
    +++ description: Upgradeable Tornado Cash governance contract that manages proposals, voting, execution, and treasury-connected governance modules. If you trust this contract, you trust its upgrade path and proposal rules to change protocol governance behavior.
```

```diff
+   Status: CREATED
    contract FeeManager (eth:0x5f6c97C6AD7bdd0AE7E0Dd4ca33A4ED3fDabD4D7) [tornado-cash/FeeManager]
    +++ description: Upgradeable fee manager that derives relayer burn fees for each Tornado instance from registry settings and Uniswap TWAP data.
```

```diff
+   Status: CREATED
    contract ERC20Tornado (eth:0x610B717796ad172B316836AC95a2ffad065CeaB4) [tornado-cash/ERC20Tornado]
    +++ description: Fixed-denomination ERC20 mixer pool from the newer Tornado Cash pool generation. Funds are governed by the withdrawal verifier and the immutable verifier/hasher pair configured at deployment.
```

```diff
+   Status: CREATED
    contract DepositTree (eth:0x6234c4C2734D2B246AE074492F402D8f58ff3226) [N/A]
    +++ description: Unverified merkle tree instance that stores legacy Tornado deposit leaves for TornadoTreesV1.
```

```diff
+   Status: CREATED
    contract TreeUpdateVerifier (eth:0x653477c392c16b0765603074f157314Cc4f40c32) [tornado-cash/TreeUpdateVerifier]
    +++ description: Verifier contract for Tornado mining account-tree update proofs.
```

```diff
+   Status: CREATED
    contract TornadoProxyV2 (eth:0x722122dF12D4e14e13Ac3b6895a86e84145b6967) [tornado-cash/TornadoProxyV2]
    +++ description: Newer immutable Tornado proxy that routes deposits and withdrawals to supported pool instances and records them in the upgraded Tornado Trees contract.
```

```diff
+   Status: CREATED
    contract Miner (eth:0x746Aebc06D2aE31B71ac51429A19D54E797878E9) [tornado-cash/Miner]
    +++ description: Mining and reward-distribution contract for Tornado anonymity mining. It verifies reward and withdrawal proofs, maintains account roots, and routes TORN rewards through the swap contract.
```

```diff
+   Status: CREATED
    contract TORN (eth:0x77777FeDdddFfC19Ff86DB637967013e6C6A116C) [tornado-cash/TORN]
    +++ description: TORN governance token contract. Transfers start paused and can later be toggled by governance, which also controls the paused-transfer allowlist and token rescue functions.
```

```diff
+   Status: CREATED
    contract MiMCHasher (eth:0x83584f83f26aF4eDDA9CBe8C730bc87C364b28fe) [N/A]
    +++ description: Unverified MiMC hasher used by newer Tornado pool generations for commitment-tree operations.
```

```diff
+   Status: CREATED
    contract RewardVerifier (eth:0x88fd245fEdeC4A936e700f9173454D1931B4C307) [tornado-cash/RewardVerifier]
    +++ description: Verifier contract for Tornado anonymity-mining reward proofs.
```

```diff
+   Status: CREATED
    contract TornadoProxyV1 (eth:0x905b63Fff465B9fFBF41DeA908CEb12478ec7601) [tornado-cash/TornadoProxyV1]
    +++ description: Legacy immutable Tornado proxy that routes deposits and withdrawals to pool instances and records them in the legacy Tornado Trees contract.
```

```diff
+   Status: CREATED
    contract TornadoCash_eth (eth:0x910Cbd523D972eb0a6f4cAe4618aD62622b39DbF) [tornado-cash/TornadoCash_eth]
    +++ description: Legacy fixed-denomination ETH mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced.
```

```diff
+   Status: CREATED
    contract TornadoCash_eth (eth:0xA160cdAB225685dA1d56aa342Ad8841c3b53f291) [tornado-cash/TornadoCash_eth]
    +++ description: Legacy fixed-denomination ETH mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced.
```

```diff
+   Status: CREATED
    contract GnosisSafe (eth:0xb04E030140b30C27bcdfaafFFA98C57d80eDa7B4) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract InstanceRegistry (eth:0xB20c66C4DE72433F3cE747b58B86830c459CA911) [tornado-cash/InstanceRegistry]
    +++ description: Upgradeable registry of supported Tornado Cash pool instances and their mutable per-instance fee and routing configuration.
```

```diff
+   Status: CREATED
    contract ERC20Tornado (eth:0xbB93e510BbCD0B7beb5A853875f9eC60275CF498) [tornado-cash/ERC20Tornado]
    +++ description: Fixed-denomination ERC20 mixer pool from the newer Tornado Cash pool generation. Funds are governed by the withdrawal verifier and the immutable verifier/hasher pair configured at deployment.
```

```diff
+   Status: CREATED
    contract WithdrawalTree (eth:0xbFA347D89Ac54F7C2De2433458cb98A85fc03CEd) [N/A]
    +++ description: Unverified merkle tree instance that stores legacy Tornado withdrawal leaves for TornadoTreesV1.
```

```diff
+   Status: CREATED
    contract Verifier (eth:0xce172ce1F20EC0B3728c9965470eaf994A03557A) [tornado-cash/Verifier]
    +++ description: Groth16 verifier contract used by Tornado Cash pool withdrawal proofs.
```

```diff
+   Status: CREATED
    contract cTornado (eth:0xD21be7248e0197Ee08E0c20D4a96DEBdaC3D20Af) [tornado-cash/cTornado]
    +++ description: Fixed-denomination cToken-based mixer pool. Anyone can sweep accrued COMP rewards, but the claimed COMP is always sent to the governance address.
```

```diff
+   Status: CREATED
    contract TornadoCash_erc20 (eth:0xD4B88Df4D29F5CedD6857912842cff3b20C8Cfa3) [tornado-cash/TornadoCash_erc20]
    +++ description: Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced.
```

```diff
+   Status: CREATED
    contract PoseidonHasher (eth:0xD82ed8786D7c69DC7e052F7A542AB047971E73d2) [N/A]
    +++ description: Unverified Poseidon hasher used by the legacy Tornado Trees merkle trees.
```

```diff
+   Status: CREATED
    contract TornadoRouter (eth:0xd90e2f925DA726b50C4Ed8D0Fb90Ad053324F31b) [tornado-cash/TornadoRouter]
    +++ description: Router contract that validates supported instances, forwards deposits and withdrawals, and burns relayer stake through the relayer registry during withdrawals.
```

```diff
+   Status: CREATED
    contract TornadoCash_erc20 (eth:0xd96f2B1c14Db8458374d9Aca76E26c3D18364307) [tornado-cash/TornadoCash_erc20]
    +++ description: Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced.
```

```diff
+   Status: CREATED
    contract BatchTreeUpdateVerifier (eth:0xEd3B00B651c4c7AF77c2fDdce4a388de84b507C6) [tornado-cash/BatchTreeUpdateVerifier]
    +++ description: Verifier contract for batched Tornado Trees root updates.
```

```diff
+   Status: CREATED
    contract GasCompensationVault (eth:0xFA4C1f3f7D5dd7c12a9Adb82Cd7dDA542E3d59ef) [tornado-cash/GasCompensationVault]
    +++ description: Vault that escrows ETH for governance gas-compensation payouts and can return unused funds to governance.
```

```diff
+   Status: CREATED
    contract TornadoCash_erc20 (eth:0xFD8610d20aA15b7B2E3Be39B396a1bC3516c7144) [tornado-cash/TornadoCash_erc20]
    +++ description: Legacy fixed-denomination ERC20 mixer from the original Tornado Cash pool generation. It retains an operator role that can replace the withdrawal verifier until renounced.
```
