# Swapping without Fynd’s quoting service

Fork Ethereum at [block 26,663,007](https://etherscan.io/block/26663007) with Anvil, chain ID 31337 and the Prague hardfork. Use a fresh local account with test ETH and no token allowances. Run all calls on the fork.

## Build a direct route

1. Read `token0()`, `token1()` and `fee()` from the [Uniswap V3 pool](https://etherscan.io/address/0x88e6A0c2dDD26FEEb64F039a2c41296FcB3f5640#readContract). They identify USDC, WETH and fee tier 500. The trade goes from token 1 to token 0.
2. For 0.01 WETH, use `amountIn = 10^16` base units. Read `sqrtPriceX96` from `slot0()`. The value was `2000130729182622817245454242108568`.
3. For this simulation, set `expectedAmountOut` to the integer part of `amountIn × 2^192 / sqrtPriceX96^2`, or 15,690,703 USDC base units. This spot estimate omits fees and price impact.
4. Pack the [executor](https://etherscan.io/address/0x667cB014F2b3C470b53089d984c3CCA840d23052#code) and pool fields as `abi.encodePacked(executor, WETH, USDC, uint24(500), pool, false)`. Use 20 bytes for each address. The [router](https://etherscan.io/address/0xe41c726421007e133a59365432fE886a73B45126#code) reads the executor first. The executor reads the remaining 64 bytes.

## Check the approval and output

1. Call `deposit()` on WETH with 0.01 ETH. Approve the router for exactly the resulting WETH balance in a separate transaction.
2. Construct `singleSwap(amountIn, WETH, USDC, expectedAmountOut, minimum, account, fees, swapData)`. Use `(0, address(0), 0, 0, 0x)` for the client fee fields. No client signature is required for these values.
3. Simulate with the minimum equal to the spot estimate. The call reverted with `TychoRouter__NegativeSlippage` (`0xfd56708c`). The router still had the full allowance.
4. Set the minimum to 99% of the estimate, rounded down to 15,533,795. Send the call on the fork. The account received 15,682,853 USDC base units, matching the return value. Its WETH balance and router allowance both fell to zero.

This reproduces a single direct route. It requires a live router, an enabled executor and pool liquidity. It does not reproduce Fynd’s route search or the app’s Permit2 flow.
