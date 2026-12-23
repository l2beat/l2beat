# How a transfer works

The user's tokens are locked in the `Portal` on the source chain, in a separate vault for each intent. The intent says what must arrive on the destination chain, by when, and which contract confirms the delivery. A solver makes the delivery through the `Portal` on the destination chain with its own tokens. Once the delivery is confirmed on the source chain, the vault pays the solver.

# Who confirms a delivery

Each intent names the contract that confirms its delivery. Nearly all the value uses one of two kinds:

- `HyperProver` accepts a Hyperlane message from the destination chain. It relies on the default verification of Hyperlane, which Hyperlane can change.
- `AggregatorProver` accepts a message from any one of several bridges. On Ethereum these are {{memberBridges}}.

A forged message from one accepted bridge is enough to release the locked tokens. The solver loses them if it already delivered, otherwise the user does.

# If nothing is delivered

After a deadline, anyone can send the locked tokens back to the creator of the intent. The deadline is part of the intent and usually 7 days. The refund can come sooner: once the time for the delivery is over, usually after 5 minutes, anyone can cancel the intent on the destination chain, and a message that confirms the cancellation unlocks the refund.

# Solvers

Anyone can deliver an intent onchain. To quote prices in Eco's API, a solver has to [register with Eco](https://docs.eco.com/quickstarts/become-a-solver). In the week to December 23, 2026, one solver made more than 99.9% of the deliveries by value.

# Who can change the contracts

Nobody can upgrade the contracts, and none of them has an owner. The role that could change how `LayerZeroProver` verifies messages was given up. The contracts listed on this page are the ones on Ethereum.
