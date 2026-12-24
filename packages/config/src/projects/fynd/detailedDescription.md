You choose two tokens and an amount. Fynd's server finds a route across exchanges and writes the swap transaction. Your wallet signs and sends it. A multisig decides which contracts can run code inside the router.

### From quote to settlement

1. Fynd receives your wallet address, token pair, amount and slippage limit even if you decline the quote.
2. The server supplies the router and Permit2 addresses and quotes an input amount. Your wallet authorizes spending as described below.
3. Fynd refreshes the quote and sends the transaction to your wallet. Check its receiver and minimum output before signing.
4. TychoRouterV3 swaps your tokens and deducts fees. If the output falls short, the router can draw on the integrator’s vault up to the signed limit. The swap reverts if the final output falls below the encoded minimum.

### Approvals after a cancelled swap

If the wallet has no code or the lookup fails, the app requests an unlimited token allowance for Permit2 when needed. A separate signed permit limits the router to the quoted amount. Check both spenders. Clearing the router’s allowance in Permit2 leaves unused signatures valid. Advance the permit nonce to invalidate a signed permit before it expires.

Wallets with code approve the router directly for the quoted amount. The approval remains if you cancel or the swap reverts. Revoke any unused allowance.

### Router roles

TychoRouterV3 has no upgrade function. It runs each swap executor in the router’s own context using delegatecall. The executor setter can remove executors immediately or add them after {{executorDelay}}.

Pausers can halt the router. Unpausers resume it and control who can pause. Other roles administer themselves. Nobody holds the general admin role.

### App

The hosted app at swap.fynd.xyz has no public source. The routing server uses Tycho to index and simulate trades. Both server and indexer are available under the Fynd License. It [requires](https://github.com/propeller-heads/fynd/blob/fc7a4abc7707beeadd21ae3efcb410a0c864ef2e/LICENSE.md#3-settlement-through-the-designated-router) swaps built with them to settle through Fynd’s router.

### Fees

By default, the fee receiver collects all output above the quote. The fee setter can immediately change this share, the output fee and the router’s share of integrator fees, each up to 100%. It can also set them for a single integrator. Replacing the FeeCalculator takes two transactions, at least {{feeCalculatorDelay}} apart. The minimum output still applies.
