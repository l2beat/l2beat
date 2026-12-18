Fynd quotes a swap across exchanges. Your wallet sends a single transaction that settles it. The server chooses the trade terms. A multisig controls which contracts can run code inside the router.

### From quote to settlement

1. The app sends the token pair, amount, slippage and wallet address to Fynd.
2. The server returns the router and Permit2 addresses, input amount and transaction. It sets the route, receiver and minimum output.
3. Your wallet authorizes spending as described below.
4. TychoRouterV3 pulls the input, swaps it through each pool, deducts fees and pays the receiver. The transaction reverts if the output after fees falls below the encoded minimum.

### What survives cancellation?

Wallets without code grant Permit2 an unlimited token allowance when needed. A separate signed permit limits the router to the quoted amount. Check both spenders.

Wallets with code approve the router directly for the quoted amount. Cancelling the swap leaves that approval in place. Revoke any unused allowance.

### Who controls execution?

TychoRouterV3 has no upgrade function. It runs each swap executor in the router’s own context using delegatecall. The executor setter can remove executors immediately or add them after {{executorDelay}}.

Pausers can halt the router. Unpausers resume it and control who can pause. Other roles administer themselves. Nobody holds the general admin role.

### App

The hosted app at swap.fynd.xyz has no public source. The routing server uses Tycho to index and simulate trades. Both server and indexer are available under the Fynd License.

### Fees

The fee receiver collects output above the quote. The fee setter can immediately change the output fee and the router’s share of integrator fees, each up to 100%. Replacing the FeeCalculator takes {{feeCalculatorDelay}}. The minimum output still applies.
