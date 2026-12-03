Generated with discovered.json: 0x39c440e21c667408d6611354b2298a5e145e70a1

# Diff at Thu, 03 Dec 2026 13:04:42 GMT:

- id: d8de6e01
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@4c3c48fc5436e7a5f4cd55c28d37825518a5f00a block: 1791537166
- current timestamp: 1791537166

## Description

Remodel permissions with fail-closed Clingo rules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791537166 (main branch discovery), not current.

```diff
    contract GovernorBravo (eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3) [uniswapv3/GovernorBravoDelegate] {
    +++ description: Upgradeable Governor Bravo governance proxy. Holders with more than the current proposal threshold of 1,000,000 UNI can create proposals. Voting begins 13,140 blocks after proposal creation and lasts 40,320 blocks; success requires more for-votes than against-votes and at least 40,000,000 UNI voting for. Successful proposals are queued in the configured timelock. The proxy admin can replace the implementation or nominate a new admin.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x0D5Cd355e2aBEB8fb1552F56c965B867346d6721","description":"can change the burn-token amount required per token-jar release.","role":".thresholdSetter","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800}]},{"permission":"interact","from":"eth:0x0D5Cd355e2aBEB8fb1552F56c965B867346d6721","description":"can replace the thresholdSetter.","role":".owner","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800}]},{"permission":"interact","from":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","description":"can queue, cancel, and execute timelocked transactions, and change the delay or admin (through the timelock itself).","role":".admin"},{"permission":"interact","from":"eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984","description":"can mint up to 2% of the token supply per mint after the minimum 1y interval, and set a new minter.","role":".minter","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800}]},{"permission":"interact","from":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3","description":"can set the voting delay, the voting period, and the proposal threshold.","role":".admin","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800}]},{"permission":"interact","from":"eth:0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f","description":"can set the protocol fee recipient, which switches on a protocol fee of 1/6 of LP swap fees on every pair, and transfer the fee setter role.","role":".feeToSetter","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800}]},{"permission":"interact","from":"eth:0xf38521f130fcCF29dB1961597bc5d2B60F995f85","description":"can replace the releaser and thereby redirect all held and future token balances.","role":".owner","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800}]},{"permission":"upgrade","from":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3","description":"can replace the governor implementation or nominate a new proxy admin; the nominee can accept and thereafter control upgrades.","role":".admin","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800}]}]
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","description":"can queue, cancel, and execute timelocked transactions, and change the delay or admin (through the timelock itself).","role":".admin"}
      unknownControl:
+        {"reasons":["unmodelled"],"unaccountedFields":["timelock","uni"],"receivedPermissions":[{"permission":"interact","from":"eth:0x0D5Cd355e2aBEB8fb1552F56c965B867346d6721","description":"can change the burn-token amount required per token-jar release.","role":".thresholdSetter","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800},{"address":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3"}]},{"permission":"interact","from":"eth:0x0D5Cd355e2aBEB8fb1552F56c965B867346d6721","description":"can replace the thresholdSetter.","role":".owner","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800},{"address":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3"}]},{"permission":"interact","from":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","description":"can queue, cancel, and execute timelocked transactions, and change the delay or admin (through the timelock itself).","role":".admin","via":[{"address":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3"}]},{"permission":"interact","from":"eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984","description":"can mint up to 2% of the token supply per mint after the minimum 1y interval, and set a new minter.","role":".minter","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800},{"address":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3"}]},{"permission":"interact","from":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3","description":"can set the voting delay, the voting period, and the proposal threshold.","role":".admin","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800},{"address":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3"}]},{"permission":"interact","from":"eth:0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f","description":"can set the protocol fee recipient, which switches on a protocol fee of 1/6 of LP swap fees on every pair, and transfer the fee setter role.","role":".feeToSetter","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800},{"address":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3"}]},{"permission":"interact","from":"eth:0xf38521f130fcCF29dB1961597bc5d2B60F995f85","description":"can replace the releaser and thereby redirect all held and future token balances.","role":".owner","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800},{"address":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3"}]},{"permission":"upgrade","from":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3","description":"can replace the governor implementation or nominate a new proxy admin; the nominee can accept and thereafter control upgrades.","role":".admin","via":[{"address":"eth:0x1a9C8182C09F50C8318d769245beA52c32BE35BC","delay":172800},{"address":"eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3"}]}],"canUpgrade":true}
    }
```

Generated with discovered.json: 0x853be1730e12c04695b64f3edcf187c2ef9c2ed0

# Diff at Tue, 03 Nov 2026 11:22:33 GMT:

- id: 398938df
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@fc159c853c5f8d531c99eea56f0d0e8595b6625f block: 1791537166
- current timestamp: 1791537166

## Description

Flattener now keeps contracts whose bytecode is read with type(C).creationCode instead of turning them into interfaces. Only source hashes and flat files change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791537166 (main branch discovery), not current.

```diff
    contract UniswapV2Factory (eth:0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f) [uniswapv2/UniswapV2Factory] {
    +++ description: Deploys Uniswap v2 pairs: anyone can create one pair per token pair, at a CREATE2 address deterministic in the two tokens. Immutable. Its fee setter can switch a protocol fee on or off by choosing its recipient, and can hand the setter role to another address. It cannot modify, pause, or upgrade deployed pairs, or touch their funds.
      sourceHashes.0:
-        "0x740f0bedcd24236a442f73bc92b35f0491744573f6c6248069d63b2e8105c076"
+        "0x3448ad23f0967356ad68756866c394610ffdde82b63068cc36964eb72d0c450e"
    }
```

Generated with discovered.json: 0x8ba572cb26c8daf05fcbf47e0b04db7e6624f385

# Diff at Fri, 16 Oct 2026 12:01:52 GMT:

- id: 60470d30
- author: Luca Donno (<donnoh99@gmail.com>)
- current timestamp: 1791537166

## Description

Initial discovery of Uniswap V2: the factory, two representative pairs, Router02, and the governance and protocol fee contracts it shares with Uniswap V3.

## Initial discovery

```diff
+   Status: CREATED
    contract UniswapV2Pair_WETH_USDT (eth:0x0d4a11d5EEaaC28EC3F61d100daF4d40471f1852) [uniswapv2/UniswapV2Pair]
    +++ description: A constant-product AMM pool for one token pair, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. Swaps pay a 0.3% fee to liquidity providers. If the factory has a protocol fee recipient set, the pair mints it 1/6 of those fees as LP tokens. Also a cumulative-price oracle anyone can read.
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
    contract GovernorBravo (eth:0x408ED6354d4973f66138C91495F2f2FCbd8724C3) [uniswapv3/GovernorBravoDelegate]
    +++ description: Upgradeable Governor Bravo governance proxy. Holders with more than the current proposal threshold of 1,000,000 UNI can create proposals. Voting begins 13,140 blocks after proposal creation and lasts 40,320 blocks; success requires more for-votes than against-votes and at least 40,000,000 UNI voting for. Successful proposals are queued in the configured timelock. The proxy admin can replace the implementation or nominate a new admin.
```

```diff
+   Status: CREATED
    contract UniswapV2Factory (eth:0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f) [uniswapv2/UniswapV2Factory]
    +++ description: Deploys Uniswap v2 pairs: anyone can create one pair per token pair, at a CREATE2 address deterministic in the two tokens. Immutable. Its fee setter can switch a protocol fee on or off by choosing its recipient, and can hand the setter role to another address. It cannot modify, pause, or upgrade deployed pairs, or touch their funds.
```

```diff
+   Status: CREATED
    contract UniswapV2Router02 (eth:0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D) [uniswapv2/UniswapV2Router02]
    +++ description: Stateless periphery that routes swaps and liquidity changes through Uniswap v2 pairs. Immutable, with no owner, and it holds no user funds between transactions.
```

```diff
+   Status: CREATED
    contract UniswapV2Pair_USDC_WETH (eth:0xB4e16d0168e52d35CaCD2c6185b44281Ec28C9Dc) [uniswapv2/UniswapV2Pair]
    +++ description: A constant-product AMM pool for one token pair, deployed by the factory and fully immutable: no owner, no pause, no upgrade path. Swaps pay a 0.3% fee to liquidity providers. If the factory has a protocol fee recipient set, the pair mints it 1/6 of those fees as LP tokens. Also a cumulative-price oracle anyone can read.
```

```diff
+   Status: CREATED
    contract TokenJar (eth:0xf38521f130fcCF29dB1961597bc5d2B60F995f85) [uniswapv3/TokenJar]
    +++ description: Token escrow whose releaser can transfer held balances. The owner can replace the releaser, changing who controls accumulated and future deposits.
```
