Generated with discovered.json: 0x3332067dec1a159c53cdc7f018b34102419a1f94

# Diff at Mon, 21 Dec 2026 08:21:48 GMT:

- id: 70b7890b
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@988497d75a6bfb0b62230dbd3e71e7d362211def block: 1787836675
- current timestamp: 1787836675

## Description

Permit2 lockdown clears existing allowances. Invalidating unused allowance permits requires advancing the nonce.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787836675 (main branch discovery), not current.

```diff
    contract Permit2 (eth:0x000000000022D473030F116dDEE9F6B43aC78BA3) [uniswapv3/Permit2] {
    +++ description: Users approve Permit2 once per token and sign permits for individual spenders. For allowance permits, lockdown clears current allowances. Advancing the nonce invalidates outstanding signatures for earlier nonces. Permit2 is immutable and has no owner.
      description:
-        "Signature-based token approval hub. Users grant it one ERC20 approval per token, then authorize spenders via time- and amount-bounded signed permits, revocable via lockdown. Immutable and ownerless; any spender with a valid permit can pull the permitted amount."
+        "Users approve Permit2 once per token and sign permits for individual spenders. For allowance permits, lockdown clears current allowances. Advancing the nonce invalidates outstanding signatures for earlier nonces. Permit2 is immutable and has no owner."
    }
```

Generated with discovered.json: 0xed805ceec52e29bf1a3c276494bc66df9ea4e235

# Diff at Mon, 14 Dec 2026 17:53:24 GMT:

- id: f46eea8c
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1787836675
- current timestamp: 1787836675

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787836675 (main branch discovery), not current.

```diff
    contract PoolManager (eth:0x000000000004444c5dc75cB358380D2e3dE08A90) [uniswapv4/PoolManager] {
    +++ description: Uniswap v4 core: a non-upgradeable singleton that holds every v4 pool as a storage entry keyed by its currency pair, LP fee, tick spacing, and hook address. Anyone can create a pool with any static LP fee up to 100%, or a dynamic fee controlled by the pool's hook. All interactions run inside a lock that settles only net token amounts at the end of each transaction (flash accounting). The owner's only powers are replacing the protocol fee controller and transferring the owner role; the controller can set protocol fees on pools, hard-capped in code at 0.1% per swap direction, and collect the accrued fees.
      values.$bytecodeAddresses:
+        ["eth:0xFFFD8963efd1FC6a506488495d951D5163961682","eth:0xfFfD8963eFD1FC6A506488495D951d5263988d26"]
    }
```

```diff
    contract Permit2 (eth:0x000000000022D473030F116dDEE9F6B43aC78BA3) [uniswapv3/Permit2] {
    +++ description: Signature-based token approval hub. Users grant it one ERC20 approval per token, then authorize spenders via time- and amount-bounded signed permits, revocable via lockdown. Immutable and ownerless; any spender with a valid permit can pull the permitted amount.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Firepit (eth:0x0D5Cd355e2aBEB8fb1552F56c965B867346d6721) [uniswapv3/Firepit] {
    +++ description: Burn-and-release contract: anyone can transfer the configured threshold (currently 4,000 UNI) to a fixed burn address and release selected balances from its token jar to a chosen recipient. The threshold setter can change the threshold, including to zero, and the owner can replace the threshold setter.
      values.$bytecodeAddresses:
+        ["eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984","eth:0xf38521f130fcCF29dB1961597bc5d2B60F995f85"]
    }
```

```diff
    contract Timelock (eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC) [uniswapv3/Timelock] {
    +++ description: Compound-style timelock. Its admin can queue, cancel, and execute transactions. A queued transaction becomes executable after 2d and remains executable for a 14d grace period. The delay can be changed only through the timelock itself and must remain between 2d and 1mo. After the one-time admin initialization path has been used, changing the admin requires a timelocked self-call; there is no emergency bypass.
      values.$bytecodeAddresses:
+        ["eth:0x616374696f6E3A2043616c6c206D75737420636F"]
    }
```

```diff
    contract V4FeePolicy (eth:0x1cd822b70a0591420F65E94b9B3A0D0b0fB3a314) [uniswapv4/V4FeePolicy] {
    +++ description: Computes the protocol fee for Uniswap v4 pools. Hookless pools are priced from a piecewise-linear schedule of their LP fee (the fee buckets); hooked pools pay a fee only if their hook is classified - by the fee setter directly, or through self-reported flag rules - into a family with a configured fee. The fee setter configures the schedule and classifications; the owner can replace the fee setter.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract UNIToken (eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984) [uniswapv3/Uni] {
    +++ description: ERC20 governance token with checkpoint voting. Its constructor mints a fixed initial supply; the minter can mint at most 2% of supply per mint, with a minimum interval of 1y. Votes count only when delegated.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract GovernorBravo (eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3) [uniswapv3/GovernorBravoDelegate] {
    +++ description: Upgradeable Governor Bravo governance proxy. Holders with more than the current proposal threshold of 1,000,000 UNI can create proposals. Voting begins 13,140 blocks after proposal creation and lasts 40,320 blocks; success requires more for-votes than against-votes and at least 40,000,000 UNI voting for. Successful proposals are queued in the configured timelock. The proxy admin can replace the implementation or nominate a new admin.
      values.$bytecodeAddresses:
+        ["eth:0x081d9bdD195c88185B1C9958591E481D9BDd1959","eth:0x696E76616C696420766f74696e672064656C6179"]
    }
```

```diff
    contract UniversalRouter (eth:0x66a9893cC07D91D95644AEDD05D03f95e1dBA8Af) [uniswapv3/UniversalRouter] {
    +++ description: Command-based router that executes caller-supplied operations such as v2/v3/v4 swaps, Permit2 transfers, WETH wrapping, and token sweeps in one transaction. Immutable and unprivileged; routes are computed off-chain by the caller.
      values.$bytecodeAddresses:
+        ["eth:0x1F98431c8aD98523631AE4a59f267346ea31F984","eth:0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xC36442b4a4522E871399CD717aBDD847Ab11FE88","eth:0xbD216513d74C8cf14cf4747E6AaA6420FF64ee9e","eth:0xfFfd8963EFd1fC6A506488495d951d5263988d25"]
    }
```

```diff
    contract V4FeeAdapter (eth:0x89A5D5bF00a27D55c02951E49078a5C5771051dB) [uniswapv4/V4FeeAdapter] {
    +++ description: Protocol fee controller for a configured Uniswap v4 pool manager. Anyone can ask it to apply the protocol fee computed by the configured policy contract to a pool, and to collect accrued protocol fees to its fixed recipient. The fee setter can override the fee for individual pools; the owner can replace the policy contract and the fee setter.
      values.$bytecodeAddresses:
+        ["eth:0xf38521f130fcCF29dB1961597bc5d2B60F995f85"]
    }
```

```diff
    contract ProxyAdmin (eth:0xbd123D5b1E148266154F5722C1d059D70059Cf93) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PositionManager (eth:0xbD216513d74C8cf14cf4747E6AaA6420FF64ee9e) [uniswapv4/PositionManager] {
    +++ description: Uniswap v4 periphery: represents v4 liquidity positions as ERC-721 NFTs and batches liquidity operations against the configured pool manager, pulling tokens through Permit2. It has no owner and no special privileges in the core.
      values.$bytecodeAddresses:
+        ["eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xd1428Ba554F4C8450b763a0B2040A4935c63f06C"]
    }
```

```diff
    contract PositionDescriptor (eth:0xd1428Ba554F4C8450b763a0B2040A4935c63f06C) [uniswapv4/PositionDescriptor] {
    +++ description: Renders the metadata and SVG image (tokenURI) of Uniswap v4 position NFTs. It takes no part in pool accounting and cannot affect funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x22206475723d223330732220726574654E616D65","eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599","eth:0x3296B634b732b1b0b81e913937BaB7321110179f","eth:0x666f726d3A7472616e736C61746528326577426F","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0x746172744F6666736574222066726f6d3D223025","eth:0x756d22206174747269627565663d22646174613A","eth:0x8dAEBADE922dF735c38C80C7eBD708Af50815fAa","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract TokenJar (eth:0xf38521f130fcCF29dB1961597bc5d2B60F995f85) [uniswapv3/TokenJar] {
    +++ description: Token escrow whose releaser can transfer held balances. The owner can replace the releaser, changing who controls accumulated and future deposits.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0xb29d6e08b59a918f5bec9ce053eb78200aae9f5a

# Diff at Mon, 07 Dec 2026 10:12:17 GMT:

- id: 1959a35a
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1787836675
- current timestamp: 1787836675

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787836675 (main branch discovery), not current.

```diff
    contract Permit2 (eth:0x000000000022D473030F116dDEE9F6B43aC78BA3) [uniswapv3/Permit2] {
    +++ description: Signature-based token approval hub. Users grant it one ERC20 approval per token, then authorize spenders via time- and amount-bounded signed permits, revocable via lockdown. Immutable and ownerless; any spender with a valid permit can pull the permitted amount.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract UNIToken (eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984) [uniswapv3/Uni] {
    +++ description: ERC20 governance token with checkpoint voting. Its constructor mints a fixed initial supply; the minter can mint at most 2% of supply per mint, with a minimum interval of 1y. Votes count only when delegated.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract GovernorBravo (eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3) [uniswapv3/GovernorBravoDelegate] {
    +++ description: Upgradeable Governor Bravo governance proxy. Holders with more than the current proposal threshold of 1,000,000 UNI can create proposals. Voting begins 13,140 blocks after proposal creation and lasts 40,320 blocks; success requires more for-votes than against-votes and at least 40,000,000 UNI voting for. Successful proposals are queued in the configured timelock. The proxy admin can replace the implementation or nominate a new admin.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract PositionManager (eth:0xbD216513d74C8cf14cf4747E6AaA6420FF64ee9e) [uniswapv4/PositionManager] {
    +++ description: Uniswap v4 periphery: represents v4 liquidity positions as ERC-721 NFTs and batches liquidity operations against the configured pool manager, pulling tokens through Permit2. It has no owner and no special privileges in the core.
      values.$precompiles:
+        ["ecrecover"]
      values.$precompilesIncomplete:
+        true
    }
```

Generated with discovered.json: 0xd1972639822f7dd6c4723ad51a82ebc67dfda67a

# Diff at Fri, 16 Oct 2026 05:36:54 GMT:

- id: d0eb45cc
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1787836675
- current timestamp: 1787836675

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787836675 (main branch discovery), not current.

```diff
    contract Timelock (eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC) [uniswapv3/Timelock] {
    +++ description: Compound-style timelock. Its admin can queue, cancel, and execute transactions. A queued transaction becomes executable after 2d and remains executable for a 14d grace period. The delay can be changed only through the timelock itself and must remain between 2d and 1mo. After the one-time admin initialization path has been used, changing the admin requires a timelocked self-call; there is no emergency bypass.
      critical:
-        true
    }
```

```diff
    contract UNIToken (eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984) [uniswapv3/Uni] {
    +++ description: ERC20 governance token with checkpoint voting. Its constructor mints a fixed initial supply; the minter can mint at most 2% of supply per mint, with a minimum interval of 1y. Votes count only when delegated.
      critical:
-        true
    }
```

```diff
    contract GovernorBravo (eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3) [uniswapv3/GovernorBravoDelegate] {
    +++ description: Upgradeable Governor Bravo governance proxy. Holders with more than the current proposal threshold of 1,000,000 UNI can create proposals. Voting begins 13,140 blocks after proposal creation and lasts 40,320 blocks; success requires more for-votes than against-votes and at least 40,000,000 UNI voting for. Successful proposals are queued in the configured timelock. The proxy admin can replace the implementation or nominate a new admin.
      critical:
-        true
    }
```

```diff
    contract ProxyAdmin (eth:0xbd123D5b1E148266154F5722C1d059D70059Cf93) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x447bc7ae087dd2cf113d0223151c974e2b308bd4

# Diff at Sun, 04 Oct 2026 05:55:37 GMT:

- id: 7464e0e0
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1787836675
- current timestamp: 1787836675

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787836675 (main branch discovery), not current.

```diff
    contract Timelock (eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC) [uniswapv3/Timelock] {
    +++ description: Compound-style timelock. Its admin can queue, cancel, and execute transactions. A queued transaction becomes executable after 2d and remains executable for a 14d grace period. The delay can be changed only through the timelock itself and must remain between 2d and 1mo. After the one-time admin initialization path has been used, changing the admin requires a timelocked self-call; there is no emergency bypass.
      fieldMeta.delayFormatted:
+        {"severity":"HIGH"}
    }
```

```diff
    contract GovernorBravo (eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3) [uniswapv3/GovernorBravoDelegate] {
    +++ description: Upgradeable Governor Bravo governance proxy. Holders with more than the current proposal threshold of 1,000,000 UNI can create proposals. Voting begins 13,140 blocks after proposal creation and lasts 40,320 blocks; success requires more for-votes than against-votes and at least 40,000,000 UNI voting for. Successful proposals are queued in the configured timelock. The proxy admin can replace the implementation or nominate a new admin.
      fieldMeta.implementation:
-        {"severity":"HIGH"}
      fieldMeta.quorumVotes.severity:
-        "HIGH"
      fieldMeta.proposalThresholdFmt:
+        {"severity":"HIGH"}
      fieldMeta.votingDelayFmt:
+        {"severity":"HIGH"}
      fieldMeta.votingPeriodFmt:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xd18d0eba4474ec66ac3dd408464fb49060b152f3

# Diff at Wed, 23 Sep 2026 05:50:11 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1787836675
- current timestamp: 1787836675

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787836675 (main branch discovery), not current.

```diff
    contract UNIToken (eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984) [uniswapv3/Uni] {
    +++ description: ERC20 governance token with checkpoint voting. Its constructor mints a fixed initial supply; the minter can mint at most 2% of supply per mint, with a minimum interval of 1y. Votes count only when delegated.
      fieldMeta.minimumTimeBetweenMints:
-        {"severity":"HIGH"}
      fieldMeta.mintCap:
-        {"severity":"HIGH"}
    }
```

```diff
    contract GovernorBravo (eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3) [uniswapv3/GovernorBravoDelegate] {
    +++ description: Upgradeable Governor Bravo governance proxy. Holders with more than the current proposal threshold of 1,000,000 UNI can create proposals. Voting begins 13,140 blocks after proposal creation and lasts 40,320 blocks; success requires more for-votes than against-votes and at least 40,000,000 UNI voting for. Successful proposals are queued in the configured timelock. The proxy admin can replace the implementation or nominate a new admin.
      fieldMeta.uni:
-        {"severity":"HIGH"}
      fieldMeta.timelock:
-        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0xbd123D5b1E148266154F5722C1d059D70059Cf93) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x7d6821a4b8e6f30406fb5f13f3760825d1577773

# Diff at Mon, 21 Sep 2026 11:24:08 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1787836675
- current timestamp: 1787836675

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787836675 (main branch discovery), not current.

```diff
    contract UNIToken (eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984) [uniswapv3/Uni] {
    +++ description: ERC20 governance token with checkpoint voting. Its constructor mints a fixed initial supply; the minter can mint at most 2% of supply per mint, with a minimum interval of 1y. Votes count only when delegated.
      fieldMeta.minimumTimeBetweenMints:
+        {"severity":"HIGH"}
      fieldMeta.mintCap:
+        {"severity":"HIGH"}
    }
```

```diff
    contract GovernorBravo (eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3) [uniswapv3/GovernorBravoDelegate] {
    +++ description: Upgradeable Governor Bravo governance proxy. Holders with more than the current proposal threshold of 1,000,000 UNI can create proposals. Voting begins 13,140 blocks after proposal creation and lasts 40,320 blocks; success requires more for-votes than against-votes and at least 40,000,000 UNI voting for. Successful proposals are queued in the configured timelock. The proxy admin can replace the implementation or nominate a new admin.
      fieldMeta.quorumVotes.severity:
+        "HIGH"
      fieldMeta.uni:
+        {"severity":"HIGH"}
      fieldMeta.timelock:
+        {"severity":"HIGH"}
      fieldMeta.implementation:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0xbd123D5b1E148266154F5722C1d059D70059Cf93) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xa33543877c80a19e5f6349a3c158d5e9f3b12a36

# Diff at Fri, 18 Sep 2026 10:24:59 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1787836675
- current timestamp: 1787836675

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787836675 (main branch discovery), not current.

```diff
    contract Timelock (eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC) [uniswapv3/Timelock] {
    +++ description: Compound-style timelock. Its admin can queue, cancel, and execute transactions. A queued transaction becomes executable after 2d and remains executable for a 14d grace period. The delay can be changed only through the timelock itself and must remain between 2d and 1mo. After the one-time admin initialization path has been used, changing the admin requires a timelocked self-call; there is no emergency bypass.
      fieldMeta.pendingAdmin:
+        {"severity":"HIGH","description":"Address nominated to become timelock admin. It can accept the role without another action by the current admin."}
      critical:
+        true
    }
```

```diff
    contract UNIToken (eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984) [uniswapv3/Uni] {
    +++ description: ERC20 governance token with checkpoint voting. Its constructor mints a fixed initial supply; the minter can mint at most 2% of supply per mint, with a minimum interval of 1y. Votes count only when delegated.
      critical:
+        true
    }
```

```diff
    contract GovernorBravo (eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3) [uniswapv3/GovernorBravoDelegate] {
    +++ description: Upgradeable Governor Bravo governance proxy. Holders with more than the current proposal threshold of 1,000,000 UNI can create proposals. Voting begins 13,140 blocks after proposal creation and lasts 40,320 blocks; success requires more for-votes than against-votes and at least 40,000,000 UNI voting for. Successful proposals are queued in the configured timelock. The proxy admin can replace the implementation or nominate a new admin.
      fieldMeta.votingDelay.severity:
+        "HIGH"
      fieldMeta.votingPeriod.severity:
+        "HIGH"
      fieldMeta.proposalThreshold.severity:
+        "HIGH"
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0xbd123D5b1E148266154F5722C1d059D70059Cf93) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x3754fbade9e188384e0b510e4567dc6c317b222f

# Diff at Mon, 24 Aug 2026 10:11:33 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- current timestamp: 1787566228

## Description

Discovery rerun on the same block number with only config-related changes.

## Initial discovery

```diff
+   Status: CREATED
    contract PoolManager (eth:0x000000000004444c5dc75cB358380D2e3dE08A90) [uniswapv4/PoolManager]
    +++ description: Uniswap v4 core: a non-upgradeable singleton that holds every v4 pool as a storage entry keyed by its currency pair, LP fee, tick spacing, and hook address. Anyone can create a pool with any static LP fee up to 100%, or a dynamic fee controlled by the pool's hook. All interactions run inside a lock that settles only net token amounts at the end of each transaction (flash accounting). The owner's only powers are replacing the protocol fee controller and transferring the owner role; the controller can set protocol fees on pools, hard-capped in code at 0.1% per swap direction, and collect the accrued fees.
```

```diff
+   Status: CREATED
    contract Permit2 (eth:0x000000000022D473030F116dDEE9F6B43aC78BA3) [uniswapv3/Permit2]
    +++ description: Signature-based token approval hub. Users grant it one ERC20 approval per token, then authorize spenders via time- and amount-bounded signed permits, revocable via lockdown. Immutable and ownerless; any spender with a valid permit can pull the permitted amount.
```

```diff
+   Status: CREATED
    contract Firepit (eth:0x0D5Cd355e2aBEB8fb1552F56c965B867346d6721) [uniswapv3/Firepit]
    +++ description: Burn-and-release contract: anyone can transfer the configured threshold (currently 4,000 UNI) to a fixed burn address and release selected balances from its token jar to a chosen recipient. The threshold setter can change the threshold, including to zero, and the owner can replace the threshold setter.
```

```diff
+   Status: CREATED
    contract Timelock (eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC) [uniswapv3/Timelock]
    +++ description: Compound-style timelock. Its admin can queue, cancel, and execute transactions. A queued transaction becomes executable after 2d and remains executable for a 14d grace period. The delay can be changed only through the timelock itself and must remain between 2d and 1mo. After the one-time admin initialization path has been used, changing the admin requires a timelocked self-call; there is no emergency bypass.
```

```diff
+   Status: CREATED
    contract V4FeePolicy (eth:0x1cd822b70a0591420F65E94b9B3A0D0b0fB3a314) [uniswapv4/V4FeePolicy]
    +++ description: Computes the protocol fee for Uniswap v4 pools. Hookless pools are priced from a piecewise-linear schedule of their LP fee (the fee buckets); hooked pools pay a fee only if their hook is classified - by the fee setter directly, or through self-reported flag rules - into a family with a configured fee. The fee setter configures the schedule and classifications; the owner can replace the fee setter.
```

```diff
+   Status: CREATED
    contract UNIToken (eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984) [uniswapv3/Uni]
    +++ description: ERC20 governance token with checkpoint voting. Its constructor mints a fixed initial supply; the minter can mint at most 2% of supply per mint, with a minimum interval of 1y. Votes count only when delegated.
```

```diff
+   Status: CREATED
    contract GovernorBravo (eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3) [uniswapv3/GovernorBravoDelegate]
    +++ description: Upgradeable Governor Bravo governance proxy. Holders with more than the current proposal threshold of 1,000,000 UNI can create proposals. Voting begins 13,140 blocks after proposal creation and lasts 40,320 blocks; success requires more for-votes than against-votes and at least 40,000,000 UNI voting for. Successful proposals are queued in the configured timelock. The proxy admin can replace the implementation or nominate a new admin.
```

```diff
+   Status: CREATED
    contract UniversalRouter (eth:0x66a9893cC07D91D95644AEDD05D03f95e1dBA8Af) [uniswapv3/UniversalRouter]
    +++ description: Command-based router that executes caller-supplied operations such as v2/v3/v4 swaps, Permit2 transfers, WETH wrapping, and token sweeps in one transaction. Immutable and unprivileged; routes are computed off-chain by the caller.
```

```diff
+   Status: CREATED
    contract V4FeeAdapter (eth:0x89A5D5bF00a27D55c02951E49078a5C5771051dB) [uniswapv4/V4FeeAdapter]
    +++ description: Protocol fee controller for a configured Uniswap v4 pool manager. Anyone can ask it to apply the protocol fee computed by the configured policy contract to a pool, and to collect accrued protocol fees to its fixed recipient. The fee setter can override the fee for individual pools; the owner can replace the policy contract and the fee setter.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0xbd123D5b1E148266154F5722C1d059D70059Cf93) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract PositionManager (eth:0xbD216513d74C8cf14cf4747E6AaA6420FF64ee9e) [uniswapv4/PositionManager]
    +++ description: Uniswap v4 periphery: represents v4 liquidity positions as ERC-721 NFTs and batches liquidity operations against the configured pool manager, pulling tokens through Permit2. It has no owner and no special privileges in the core.
```

```diff
+   Status: CREATED
    contract PositionDescriptor (eth:0xd1428Ba554F4C8450b763a0B2040A4935c63f06C) [uniswapv4/PositionDescriptor]
    +++ description: Renders the metadata and SVG image (tokenURI) of Uniswap v4 position NFTs. It takes no part in pool accounting and cannot affect funds.
```

```diff
+   Status: CREATED
    contract TokenJar (eth:0xf38521f130fcCF29dB1961597bc5d2B60F995f85) [uniswapv3/TokenJar]
    +++ description: Token escrow whose releaser can transfer held balances. The owner can replace the releaser, changing who controls accumulated and future deposits.
```
