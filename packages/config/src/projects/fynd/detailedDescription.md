You choose two tokens and an amount. Fynd's server finds a route across exchanges and writes the swap transaction. Your wallet signs and sends it. A multisig decides which contracts can run code inside the router.

### From quote to settlement

1. Fynd receives your wallet address, token pair, amount and slippage limit even if you decline the quote.
2. The server supplies the router and Permit2 addresses and quotes an input amount. Your wallet authorizes spending as described below.
3. Fynd refreshes the quote and sends the transaction to your wallet. The app checks neither its target nor its receiver.
4. TychoRouterV3 swaps your tokens and deducts fees. The swap reverts if the final output falls below the encoded minimum.

### Approvals after a cancelled swap

Unless it detects a smart account, a wallet with code, the app asks for an unlimited token allowance for [Permit2](https://etherscan.io/address/0x000000000022d473030f116ddee9f6b43ac78ba3#code). Check that address, since Fynd's server supplies it. A separate permit limits the [router](https://etherscan.io/address/0xe41c726421007e133a59365432fe886a73b45126#code) to the quoted amount and expires after 30 minutes. The allowance for Permit2 stays open.

Smart accounts approve the router directly for the quoted amount. The approval remains if you cancel or the swap reverts. Revoke any unused allowance.

### Router roles

TychoRouterV3 has no upgrade function. It runs each swap executor in the router’s own context using delegatecall. The executor setter can remove executors immediately or add them after {{executorDelay}}.

Pausers can halt the router. Unpausers resume it and control who can pause. Other roles administer themselves. Nobody holds the general admin role.

Fynd’s server also names a second router, [FyndJITRouter](https://etherscan.io/address/0x7e67f82476bb4bd4c5078F63e5a588dFD9CDD91E#code). Its code is unverified and one key can [replace it after an hour](https://etherscan.io/tx/0xeecb7b42bd73aa12ef5fddf8039f029337fe209bc239e7b20cf7adf3b81804f2#eventlog). The app’s quotes go to TychoRouterV3 today. The server can switch them without a change to the app.

### App

The hosted app at swap.fynd.xyz has no public source. The routing server uses Tycho to index and simulate trades. Server and indexer are published under versions of the Fynd License. It [requires](https://github.com/propeller-heads/fynd/blob/fc7a4abc7707beeadd21ae3efcb410a0c864ef2e/LICENSE.md#3-settlement-through-the-designated-router) swaps built with them to settle through Fynd’s router.

### Fees

By default, the fee receiver collects all output above the quote. The fee setter can immediately change this share, the output fee and the router’s share of integrator fees, each up to 100%. It can also set all three for one integrator, or the output fee for one token pair. Replacing the FeeCalculator takes two transactions, at least {{feeCalculatorDelay}} apart.
