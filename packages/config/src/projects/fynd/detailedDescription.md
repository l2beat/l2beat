Fynd finds a route for a swap across DEX pools and returns one transaction that the user's own wallet sends. Nobody holds the funds between transactions. The user trusts the app and the quote server for what that transaction says, and a multisig for which executors the router runs.

### Architecture

Fynd is a routing server built on Tycho, Propeller Heads' indexer and simulation library for DEX pools. It settles through the TychoRouterV3 contract, which has no upgrade path. For each hop the router runs an executor contract by delegatecall. A FeeCalculator contract computes the router's fees.

### Flow

1. The app sends token pair, amount, slippage and the wallet address to the quote server.
2. For an ERC-20 input, the wallet approves Permit2 once and signs a permit for the router with the exact amount.
3. The server returns a transaction for the router. It encodes the route, the receiver and the minimum output.
4. The wallet sends it. The router pulls the input, runs each hop, takes fees from the output and pays the receiver.
5. The router reverts when the output after fees is below the minimum.

### Roles

Each role administers itself, and nobody holds a general admin role. An executor setter approves executors, which become active after {{executorDelay}}. A fee setter changes fee values at once and replaces the FeeCalculator after {{feeCalculatorDelay}}. Pausers halt the router, and an unpauser resumes it.

### App

swap.fynd.xyz is a hosted web app whose source is not public. Fynd and Tycho are published under the source-available Fynd License. Anyone can call the router directly or run their own Fynd server.

### Fees

Output above the amount the quote expected goes to the fee receiver. The fee on output and the router's share of an integrator's fee are set by the fee setter, each up to 100%, and bounded in effect by the minimum output of each swap.
