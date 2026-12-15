Fynd finds a route for a swap across DEX pools and returns one transaction that the user's own wallet sends. Nobody holds the funds between transactions. The user trusts the app and the quote server for what that transaction says, and a multisig for which executors the router runs.

### Architecture

Fynd is a routing server built on Tycho, Propeller Heads' indexer and simulation library for DEX pools. It settles through the TychoRouterV3 contract, which has no upgrade path. For each hop the router runs an executor contract by delegatecall. A FeeCalculator contract computes the router's fees.

### Flow

1. The app sends token pair, amount, slippage and the wallet address to the quote server.
2. For ERC-20 swaps, wallets without code grant Permit2 unlimited approval if needed. They sign a separate router permit for the quoted amount. Wallets with code approve the router directly for that amount.
3. The server supplies the router and Permit2 addresses, the input amount and the transaction. The transaction encodes the route, receiver and minimum output.
4. The wallet sends it. The router pulls the input, runs each hop, takes fees from the output and pays the receiver.
5. The router reverts when the output after fees is below the minimum.

### Roles

Unpausers grant and revoke the pauser role. All other roles administer themselves. Nobody holds the general admin role. New executors become active {{executorDelay}} after approval. The executor setter can remove them immediately. A fee setter changes fee values at once and replaces the FeeCalculator after {{feeCalculatorDelay}}. Pausers halt the router, and an unpauser resumes it. A direct approval survives cancellation of the swap. Revoke unused allowances on the router.

### App

swap.fynd.xyz is a hosted web app whose source is not public. Fynd and Tycho are published under the source-available Fynd License. Anyone can call the router directly or run their own Fynd server.

### Fees

Output above the amount the quote expected goes to the fee receiver. The fee setter controls the output fee and the router’s share of each integrator fee, both capped at 100%. The swap must still meet the minimum output.
