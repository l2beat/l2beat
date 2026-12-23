# How a transfer works

The user's tokens are locked in the `Portal` on the source chain, in a separate vault for each intent. The intent says what must arrive on the destination chain, by when, and which contract confirms the delivery. A solver makes the delivery through the `Portal` on the destination chain with its own tokens. Once the delivery is confirmed on the source chain, the vault pays the solver.

Some intents stay on one chain, for example to swap tokens or to burn USDC through CCTP. They pay the solver in the same transaction, without a message from a bridge. After such a burn there is no refund, and the user depends on Circle to receive the USDC. Those transfers are counted under CCTP.

# Who confirms a delivery

Each intent names the contract that confirms its delivery. The `Portal` accepts any contract, so users depend on the app that creates the intent to name a proper one. Since December 23, 2026, nearly all the value uses `AggregatorProver`, which accepts a message from any one of several bridges (on Ethereum: {{memberBridges}}). Not every bridge covers every destination chain. In the week before, most of the value used `HyperProver`, which accepts only messages from Hyperlane.

A forged message from one accepted bridge is enough to release the locked tokens. The solver loses them if it already delivered, otherwise the user does.

Circle (CCTP), Chainlink (CCIP) and Hyperlane can change how their messages are checked. Several of these bridges also confirm a delivery before it is final, so the destination chain could still drop it afterwards.

# If no delivery is confirmed

After a deadline, anyone can send the locked tokens back to the creator of the intent, as long as no confirmation has arrived by then. The deadline is part of the intent and usually 7 days. This is also possible when a solver did deliver but no confirmation arrived in time. That solver then loses what it delivered. Before a refund, the `Portal` asks the contract that confirms deliveries. If that contract fails to answer, the tokens stay locked.

If nothing was delivered, the refund can come sooner. Once the time for the delivery is over, usually after 5 minutes, anyone can cancel the intent on the destination chain, and a message that confirms the cancellation unlocks the refund.

# Solvers

Anyone can deliver an intent onchain. To quote prices in Eco's API, a solver has to [register with Eco](https://docs.eco.com/quickstarts/become-a-solver). In the week to December 23, 2026, one solver made more than 99% of the deliveries by value.

# Who can change the contracts

Nobody can upgrade the contracts, and none of them has an owner. The role that could change how `LayerZeroProver` verifies messages was given up. The verifiers it relies on are fixed, but each of them can replace its own signers. The contracts listed on this page are the ones on Ethereum. As of December 2026, the ones on the other chains cannot be upgraded either, including the programs on Solana.
