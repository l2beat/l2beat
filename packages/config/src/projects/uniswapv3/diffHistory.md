Generated with discovered.json: 0xb1642d558016d1bed6b9f5a9e69d688f6a2acbd5

# Diff at Mon, 21 Dec 2026 08:21:44 GMT:

- id: 73897d51
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@988497d75a6bfb0b62230dbd3e71e7d362211def block: 1786913047
- current timestamp: 1786913047

## Description

Permit2 lockdown clears existing allowances. Invalidating unused allowance permits requires advancing the nonce.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786913047 (main branch discovery), not current.

```diff
    contract Permit2 (eth:0x000000000022D473030F116dDEE9F6B43aC78BA3) [uniswapv3/Permit2] {
    +++ description: Users approve Permit2 once per token and sign permits for individual spenders. For allowance permits, lockdown clears current allowances. Advancing the nonce invalidates outstanding signatures for earlier nonces. Permit2 is immutable and has no owner.
      description:
-        "Signature-based token approval hub. Users grant it one ERC20 approval per token, then authorize spenders via time- and amount-bounded signed permits, revocable via lockdown. Immutable and ownerless; any spender with a valid permit can pull the permitted amount."
+        "Users approve Permit2 once per token and sign permits for individual spenders. For allowance permits, lockdown clears current allowances. Advancing the nonce invalidates outstanding signatures for earlier nonces. Permit2 is immutable and has no owner."
    }
```

Generated with discovered.json: 0x82e0e83188dfb676d918e5a46313e30f255a4bbf

# Diff at Mon, 14 Dec 2026 17:53:24 GMT:

- id: b3a4285e
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1786913047
- current timestamp: 1786913047

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786913047 (main branch discovery), not current.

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
    contract UNIToken (eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984) [uniswapv3/Uni] {
    +++ description: ERC20 governance token with checkpoint voting. Its constructor mints a fixed initial supply; the minter can mint at most 2% of supply per mint, with a minimum interval of 1y. Votes count only when delegated.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract UniswapV3Factory (eth:0x1F98431c8aD98523631AE4a59f267346ea31F984) [uniswapv3/UniswapV3Factory] {
    +++ description: Deploys Uniswap v3 pools: anyone can create one pool per token pair and enabled fee tier, at a CREATE2 address deterministic in (token0, token1, fee). Immutable. Its owner holds exactly three powers: enable new fee tiers (irreversible), call setFeeProtocol/collectProtocol on pools, and transfer the owner role. It cannot modify, pause, or upgrade deployed pools.
      values.$bytecodeAddresses:
+        ["eth:0x1F98431c8aD98523631AE4a59f267346ea31F984","eth:0xfFfD8963eFD1FC6A506488495D951d5263988d26","eth:0xffFFfFFf00000000000000000000000000000000"]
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
    contract SwapRouter02 (eth:0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45) [uniswapv3/SwapRouter02] {
    +++ description: Swap router covering both v2 and v3 pools with multicall batching. Immutable and unprivileged: it only moves funds of callers who approved it, along routes the caller encodes.
      values.$bytecodeAddresses:
+        ["eth:0x1F98431c8aD98523631AE4a59f267346ea31F984","eth:0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xC36442b4a4522E871399CD717aBDD847Ab11FE88","eth:0xfFfd8963EFd1fC6A506488495d951d5263988d25"]
    }
```

```diff
    contract UniswapV3Pool_USDC_WETH_005 (eth:0x88e6A0c2dDD26FEEb64F039a2c41296FcB3f5640) [uniswapv3/UniswapV3Pool] {
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
      values.$bytecodeAddresses:
+        ["eth:0x1F98431c8aD98523631AE4a59f267346ea31F984","eth:0x88e6A0c2dDD26FEEb64F039a2c41296FcB3f5640","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xfFfD8963eFD1FC6A506488495D951d5263988d26","eth:0xffFFfFFf00000000000000000000000000000000"]
    }
```

```diff
    contract NonfungiblePositionManager (eth:0xC36442b4a4522E871399CD717aBDD847Ab11FE88) [uniswapv3/NonfungiblePositionManager] {
    +++ description: Wraps pool positions into ERC721 NFTs: it is the pool-level owner of the wrapped positions and tracks each tokenId's range, liquidity, and fees, so NFT holders manage and collect through it. Immutable and unprivileged: no special rights in the pools, which can equally be used directly.
      values.$bytecodeAddresses:
+        ["eth:0x1F98431c8aD98523631AE4a59f267346ea31F984","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xEe6A57eC80ea46401049E92587E52f5Ec1c24785"]
    }
```

```diff
    contract UniswapV3Pool_WBTC_WETH_03 (eth:0xCBCdF9626bC03E24f779434178A73a0B4bad62eD) [uniswapv3/UniswapV3Pool] {
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
      values.$bytecodeAddresses:
+        ["eth:0x1F98431c8aD98523631AE4a59f267346ea31F984","eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xCBCdF9626bC03E24f779434178A73a0B4bad62eD","eth:0xfFfD8963eFD1FC6A506488495D951d5263988d26","eth:0xffFFfFFf00000000000000000000000000000000"]
    }
```

```diff
    contract SwapRouter (eth:0xE592427A0AEce92De3Edee1F18E0157C05861564) [uniswapv3/SwapRouter] {
    +++ description: V3 swap router supporting single- and multi-hop exact-input and exact-output swaps. Immutable and unprivileged; it executes the route encoded by the caller.
      values.$bytecodeAddresses:
+        ["eth:0x1F98431c8aD98523631AE4a59f267346ea31F984","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xfFfd8963EFd1fC6A506488495d951d5263988d25"]
    }
```

```diff
    contract V3OpenFeeAdapter (eth:0xf2371551Fe3937Db7c750f4DfABe5c2fFFdcBf5A) [uniswapv3/V3OpenFeeAdapter] {
    +++ description: Adapter for administering a configured Uniswap v3 factory. While it holds the factory owner role, anyone can ask it to apply configured protocol fees to pools or collect accrued fees to its fixed recipient. The fee setter controls global, per-tier, and per-pool fee settings; the owner can replace the fee setter, enable factory fee tiers, or transfer factory ownership.
      values.$bytecodeAddresses:
+        ["eth:0x1F98431c8aD98523631AE4a59f267346ea31F984","eth:0xf38521f130fcCF29dB1961597bc5d2B60F995f85"]
    }
```

```diff
    contract TokenJar (eth:0xf38521f130fcCF29dB1961597bc5d2B60F995f85) [uniswapv3/TokenJar] {
    +++ description: Token escrow whose releaser can transfer held balances. The owner can replace the releaser, changing who controls accumulated and future deposits.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x341467c3561a1f12b624e0d65b7cb1386dcc47d0

# Diff at Mon, 07 Dec 2026 10:12:16 GMT:

- id: bd370caf
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1786913047
- current timestamp: 1786913047

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786913047 (main branch discovery), not current.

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
    contract NonfungiblePositionManager (eth:0xC36442b4a4522E871399CD717aBDD847Ab11FE88) [uniswapv3/NonfungiblePositionManager] {
    +++ description: Wraps pool positions into ERC721 NFTs: it is the pool-level owner of the wrapped positions and tracks each tokenId's range, liquidity, and fees, so NFT holders manage and collect through it. Immutable and unprivileged: no special rights in the pools, which can equally be used directly.
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0xb924fff62664c342f51cf52b76269ab7d79c17c6

# Diff at Thu, 03 Dec 2026 12:03:45 GMT:

- id: 1621655d
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2e23e0d06cc2f6fb5ec0a5960885d37bd3fb88b8
- current timestamp: 1796299425

## Description

Start monitoring published audit reports

## Offchain changes

```diff
    audits {
+     {"Uniswap/v3-core:audits/abdk/audit.pdf":{"sha":"d851413d0d76e3dee9559ebad2837f438bbd9858","size":1149996},"Uniswap/v3-core:audits/tob/README.md":{"sha":"5e4b55e125fa0b1d517e5c2839a85aefb76cb3ad","size":7732},"Uniswap/v3-core:audits/tob/audit.pdf":{"sha":"7a7f0dc49436abdd9f8966ba2e274aa9dade6335","size":573061}}
    }
```

# Diff at Fri, 16 Oct 2026 05:36:54 GMT:

- id: af276260
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1786913047
- current timestamp: 1786913047

## Description

Ossification review: governance leaves the critical perimeter, factory owner and protocol fee MEDIUM.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786913047 (main branch discovery), not current.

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
    contract UniswapV3Factory (eth:0x1F98431c8aD98523631AE4a59f267346ea31F984) [uniswapv3/UniswapV3Factory] {
    +++ description: Deploys Uniswap v3 pools: anyone can create one pool per token pair and enabled fee tier, at a CREATE2 address deterministic in (token0, token1, fee). Immutable. Its owner holds exactly three powers: enable new fee tiers (irreversible), call setFeeProtocol/collectProtocol on pools, and transfer the owner role. It cannot modify, pause, or upgrade deployed pools.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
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
    contract UniswapV3Pool_USDC_WETH_005 (eth:0x88e6A0c2dDD26FEEb64F039a2c41296FcB3f5640) [uniswapv3/UniswapV3Pool] {
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
      fieldMeta.feeProtocol.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract UniswapV3Pool_WBTC_WETH_03 (eth:0xCBCdF9626bC03E24f779434178A73a0B4bad62eD) [uniswapv3/UniswapV3Pool] {
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
      fieldMeta.feeProtocol.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract V3OpenFeeAdapter (eth:0xf2371551Fe3937Db7c750f4DfABe5c2fFFdcBf5A) [uniswapv3/V3OpenFeeAdapter] {
    +++ description: Adapter for administering a configured Uniswap v3 factory. While it holds the factory owner role, anyone can ask it to apply configured protocol fees to pools or collect accrued fees to its fixed recipient. The fee setter controls global, per-tier, and per-pool fee settings; the owner can replace the fee setter, enable factory fee tiers, or transfer factory ownership.
      critical:
-        true
    }
```

Generated with discovered.json: 0x00a23137b21c922d6107e4ec510750c516892648

# Diff at Sun, 04 Oct 2026 05:55:37 GMT:

- id: 6bc2c791
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1786913047
- current timestamp: 1786913047

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786913047 (main branch discovery), not current.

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

Generated with discovered.json: 0xc64018c4dfe0074dd021a9b7f81b1c9f421c5415

# Diff at Wed, 23 Sep 2026 05:56:13 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1786913047
- current timestamp: 1786913047

## Description

Review ossification configuration at the main-branch discovery block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786913047 (main branch discovery), not current.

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
    contract UniswapV3Pool_USDC_WETH_005 (eth:0x88e6A0c2dDD26FEEb64F039a2c41296FcB3f5640) [uniswapv3/UniswapV3Pool] {
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
+++ description: Current token0/token1 protocol-fee shares packed into two nibbles; changing them redirects a share of future LP swap fees.
+++ severity: HIGH
      values.feeProtocol:
+        68
      fieldMeta.factory:
-        {"severity":"HIGH"}
      fieldMeta.feeProtocol:
+        {"severity":"HIGH","description":"Current token0/token1 protocol-fee shares packed into two nibbles; changing them redirects a share of future LP swap fees."}
    }
```

```diff
    contract NonfungiblePositionManager (eth:0xC36442b4a4522E871399CD717aBDD847Ab11FE88) [uniswapv3/NonfungiblePositionManager] {
    +++ description: Wraps pool positions into ERC721 NFTs: it is the pool-level owner of the wrapped positions and tracks each tokenId's range, liquidity, and fees, so NFT holders manage and collect through it. Immutable and unprivileged: no special rights in the pools, which can equally be used directly.
      fieldMeta.WETH9:
-        {"severity":"HIGH"}
      fieldMeta.factory:
-        {"severity":"HIGH"}
    }
```

```diff
    contract UniswapV3Pool_WBTC_WETH_03 (eth:0xCBCdF9626bC03E24f779434178A73a0B4bad62eD) [uniswapv3/UniswapV3Pool] {
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
+++ description: Current token0/token1 protocol-fee shares packed into two nibbles; changing them redirects a share of future LP swap fees.
+++ severity: HIGH
      values.feeProtocol:
+        102
      fieldMeta.factory:
-        {"severity":"HIGH"}
      fieldMeta.feeProtocol:
+        {"severity":"HIGH","description":"Current token0/token1 protocol-fee shares packed into two nibbles; changing them redirects a share of future LP swap fees."}
    }
```

Generated with discovered.json: 0x03283864d53ad88f4e89e5fc17e941786b685cd0

# Diff at Mon, 21 Sep 2026 11:24:08 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1786913047
- current timestamp: 1786913047

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786913047 (main branch discovery), not current.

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
    contract UniswapV3Pool_USDC_WETH_005 (eth:0x88e6A0c2dDD26FEEb64F039a2c41296FcB3f5640) [uniswapv3/UniswapV3Pool] {
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
      fieldMeta.factory:
+        {"severity":"HIGH"}
    }
```

```diff
    contract NonfungiblePositionManager (eth:0xC36442b4a4522E871399CD717aBDD847Ab11FE88) [uniswapv3/NonfungiblePositionManager] {
    +++ description: Wraps pool positions into ERC721 NFTs: it is the pool-level owner of the wrapped positions and tracks each tokenId's range, liquidity, and fees, so NFT holders manage and collect through it. Immutable and unprivileged: no special rights in the pools, which can equally be used directly.
      fieldMeta.WETH9:
+        {"severity":"HIGH"}
      fieldMeta.factory:
+        {"severity":"HIGH"}
    }
```

```diff
    contract UniswapV3Pool_WBTC_WETH_03 (eth:0xCBCdF9626bC03E24f779434178A73a0B4bad62eD) [uniswapv3/UniswapV3Pool] {
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
      fieldMeta.factory:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x58f84ae8f06ce2fc40d8e1e0b608544e04231abd

# Diff at Fri, 18 Sep 2026 10:24:58 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1786913047
- current timestamp: 1786913047

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786913047 (main branch discovery), not current.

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
    contract UniswapV3Factory (eth:0x1F98431c8aD98523631AE4a59f267346ea31F984) [uniswapv3/UniswapV3Factory] {
    +++ description: Deploys Uniswap v3 pools: anyone can create one pool per token pair and enabled fee tier, at a CREATE2 address deterministic in (token0, token1, fee). Immutable. Its owner holds exactly three powers: enable new fee tiers (irreversible), call setFeeProtocol/collectProtocol on pools, and transfer the owner role. It cannot modify, pause, or upgrade deployed pools.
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
    contract UniswapV3Pool_USDC_WETH_005 (eth:0x88e6A0c2dDD26FEEb64F039a2c41296FcB3f5640) [uniswapv3/UniswapV3Pool] {
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
      critical:
+        true
    }
```

```diff
    contract NonfungiblePositionManager (eth:0xC36442b4a4522E871399CD717aBDD847Ab11FE88) [uniswapv3/NonfungiblePositionManager] {
    +++ description: Wraps pool positions into ERC721 NFTs: it is the pool-level owner of the wrapped positions and tracks each tokenId's range, liquidity, and fees, so NFT holders manage and collect through it. Immutable and unprivileged: no special rights in the pools, which can equally be used directly.
      critical:
+        true
    }
```

```diff
    contract UniswapV3Pool_WBTC_WETH_03 (eth:0xCBCdF9626bC03E24f779434178A73a0B4bad62eD) [uniswapv3/UniswapV3Pool] {
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
      critical:
+        true
    }
```

```diff
    contract V3OpenFeeAdapter (eth:0xf2371551Fe3937Db7c750f4DfABe5c2fFFdcBf5A) [uniswapv3/V3OpenFeeAdapter] {
    +++ description: Adapter for administering a configured Uniswap v3 factory. While it holds the factory owner role, anyone can ask it to apply configured protocol fees to pools or collect accrued fees to its fixed recipient. The fee setter controls global, per-tier, and per-pool fee settings; the owner can replace the fee setter, enable factory fee tiers, or transfer factory ownership.
+++ description: Fee tiers whose explicit protocol-fee setting has been cleared in favor of the global default.
+++ severity: MEDIUM
      values.feeTierDefaultClears:
+        []
+++ description: History of per-tier protocol-fee settings. A new entry changes the share of LP fees that can be diverted for pools in that tier.
+++ severity: MEDIUM
      values.feeTierDefaultUpdates:
+        [{"feeTier":100,"feeValue":68},{"feeTier":500,"feeValue":68},{"feeTier":3000,"feeValue":102},{"feeTier":10000,"feeValue":102}]
+++ description: Pools whose explicit protocol-fee setting has been cleared in favor of their tier or the global default.
+++ severity: MEDIUM
      values.poolOverrideClears:
+        []
+++ description: History of pool-specific protocol-fee settings.
+++ severity: MEDIUM
      values.poolOverrideUpdates:
+        []
      fieldMeta.defaultFee.severity:
+        "MEDIUM"
      fieldMeta.tier03DefaultFee.severity:
+        "MEDIUM"
      fieldMeta.feeTierDefaultUpdates:
+        {"severity":"MEDIUM","description":"History of per-tier protocol-fee settings. A new entry changes the share of LP fees that can be diverted for pools in that tier."}
      fieldMeta.feeTierDefaultClears:
+        {"severity":"MEDIUM","description":"Fee tiers whose explicit protocol-fee setting has been cleared in favor of the global default."}
      fieldMeta.poolOverrideUpdates:
+        {"severity":"MEDIUM","description":"History of pool-specific protocol-fee settings."}
      fieldMeta.poolOverrideClears:
+        {"severity":"MEDIUM","description":"Pools whose explicit protocol-fee setting has been cleared in favor of their tier or the global default."}
      critical:
+        true
    }
```

Generated with discovered.json: 0xd517c2ee1c3df2862a209ae0817f905613dde41d

# Diff at Thu, 06 Aug 2026 17:07:11 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- current timestamp: 1786035958

## Description

Discovery rerun on the same block number with only config-related changes.

## Initial discovery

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
    contract UNIToken (eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984) [uniswapv3/Uni]
    +++ description: ERC20 governance token with checkpoint voting. Its constructor mints a fixed initial supply; the minter can mint at most 2% of supply per mint, with a minimum interval of 1y. Votes count only when delegated.
```

```diff
+   Status: CREATED
    contract UniswapV3Factory (eth:0x1F98431c8aD98523631AE4a59f267346ea31F984) [uniswapv3/UniswapV3Factory]
    +++ description: Deploys Uniswap v3 pools: anyone can create one pool per token pair and enabled fee tier, at a CREATE2 address deterministic in (token0, token1, fee). Immutable. Its owner holds exactly three powers: enable new fee tiers (irreversible), call setFeeProtocol/collectProtocol on pools, and transfer the owner role. It cannot modify, pause, or upgrade deployed pools.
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
    contract SwapRouter02 (eth:0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45) [uniswapv3/SwapRouter02]
    +++ description: Swap router covering both v2 and v3 pools with multicall batching. Immutable and unprivileged: it only moves funds of callers who approved it, along routes the caller encodes.
```

```diff
+   Status: CREATED
    contract UniswapV3Pool_USDC_WETH_005 (eth:0x88e6A0c2dDD26FEEb64F039a2c41296FcB3f5640) [uniswapv3/UniswapV3Pool]
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
```

```diff
+   Status: CREATED
    contract NonfungiblePositionManager (eth:0xC36442b4a4522E871399CD717aBDD847Ab11FE88) [uniswapv3/NonfungiblePositionManager]
    +++ description: Wraps pool positions into ERC721 NFTs: it is the pool-level owner of the wrapped positions and tracks each tokenId's range, liquidity, and fees, so NFT holders manage and collect through it. Immutable and unprivileged: no special rights in the pools, which can equally be used directly.
```

```diff
+   Status: CREATED
    contract UniswapV3Pool_WBTC_WETH_03 (eth:0xCBCdF9626bC03E24f779434178A73a0B4bad62eD) [uniswapv3/UniswapV3Pool]
    +++ description: A concentrated-liquidity AMM pool for one token pair at one fee tier, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. LPs provide liquidity on tick ranges; swap fees accrue to in-range positions. The factory owner can divert up to 1/4 of the swap fee per side as protocol fee. Also a TWAP oracle whose observation buffer anyone can grow.
```

```diff
+   Status: CREATED
    contract SwapRouter (eth:0xE592427A0AEce92De3Edee1F18E0157C05861564) [uniswapv3/SwapRouter]
    +++ description: V3 swap router supporting single- and multi-hop exact-input and exact-output swaps. Immutable and unprivileged; it executes the route encoded by the caller.
```

```diff
+   Status: CREATED
    contract V3OpenFeeAdapter (eth:0xf2371551Fe3937Db7c750f4DfABe5c2fFFdcBf5A) [uniswapv3/V3OpenFeeAdapter]
    +++ description: Adapter for administering a configured Uniswap v3 factory. While it holds the factory owner role, anyone can ask it to apply configured protocol fees to pools or collect accrued fees to its fixed recipient. The fee setter controls global, per-tier, and per-pool fee settings; the owner can replace the fee setter, enable factory fee tiers, or transfer factory ownership.
```

```diff
+   Status: CREATED
    contract TokenJar (eth:0xf38521f130fcCF29dB1961597bc5d2B60F995f85) [uniswapv3/TokenJar]
    +++ description: Token escrow whose releaser can transfer held balances. The owner can replace the releaser, changing who controls accumulated and future deposits.
```
