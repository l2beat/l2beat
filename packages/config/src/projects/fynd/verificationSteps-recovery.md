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

## Requests to the wallet

On 25 December 2026, [Fynd’s API](https://swap.fynd.xyz/api/info) reported version 0.130.2 for Ethereum. Its router was [TychoRouterV3](https://etherscan.io/address/0xe41c726421007e133a59365432fe886a73b45126#code). It also supplied the [Permit2 address](https://etherscan.io/address/0x000000000022d473030f116ddee9f6b43ac78ba3#code). The server version does not identify the web build.

1. Open [the swap page](https://swap.fynd.xyz/) and look for `waiting_approval` and `sending_swap` in the loaded scripts. Save the JavaScript response body before formatting it. On that date the path was `/_next/static/chunks/2m6w5f2fdyyd0.js` and the SHA-256 was `d5dab6327b0769ad5bd7a2ad15b7f7862d7e4acb23c45e3c4aba628695c587a3`. A redeployment can remove this file.
2. Follow `rawAmount:au.order.amount_in` into `execute`. The app uses the input amount from the quote. It takes both spender addresses from `au.routerInfo`.
3. For an ERC-20 input, trace the account code lookup. If the wallet has code, it approves the router directly for the quoted amount when needed. The app waits for the transaction or a sufficient allowance before continuing. This approval has no expiry and stays open if you cancel the swap. If the lookup fails or returns no code, the app uses Permit2. The token approval to Permit2 is unlimited. The permit names the router, the exact amount and an expiry 30 minutes later.
4. Follow the next quote’s `orders[0]`. After waiting for additional signers, the app compares `fee_breakdown.min_amount_received` with the earlier minimum. A lower value stops the swap.
5. At `sending_swap`, the wallet receives `B.transaction.to`, `B.transaction.data` and `B.transaction.value`. The app does not decode the receiver or minimum from that calldata before submitting it. A comparison of two quoted amounts cannot verify what the router will pay.

This checks the hosted code path. The direct swap above tests the router independently.

## False server answers

On 25 December 2026 we opened the live page with a mock wallet that signs nothing and changed one server answer at a time. Each run swaps 100 USDC for WETH.

1. In `/api/info`, replace `permit2_address`. The app asks for an unlimited USDC approval for the false address.
2. In `/api/quote`, replace `transaction` with a USDT transfer. The app passes it to the wallet. The dialog still shows the swap.
3. In `/api/tokens`, give USDC 8 decimals and pick it from the list. The app shows 100 USDC. The permit and the swap are for 10,000 USDC.
4. In `/api/info` and `/api/quote`, replace the router with [FyndJITRouter](https://etherscan.io/address/0x7e67f82476bb4bd4c5078F63e5a588dFD9CDD91E#code). The permit names it and the swap goes to it.

## Wallet display

On 25 December 2026 we asked two wallets to sign a swap on the real router with a foreign receiver. MetaMask 13.61.1 shows the ETH that leaves and the receiver only under advanced details. Rabby 0.94.21 shows the receiver, marks it as a danger and blocks signing until you dismiss the alert. The [ERC-7730 entry](https://github.com/ethereum/clear-signing-erc7730-registry/blob/97e600571eaee44b0cd06ef11ca483967e34143e/registry/propeller-heads/calldata-TychoRouterV3.json) gives Ledger devices a Recipient field. We did not test a device.
