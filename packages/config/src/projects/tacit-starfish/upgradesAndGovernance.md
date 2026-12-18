The Starfish chain contract, its seats, boxes, zap and verifiers are immutable. No owner, pause or upgrade exists, and the set of block verifiers can never grow.

The Tacit Operations Multisig holds four powers over the chain. It sets the deposit caps, at most once per hour. It can schedule the drop of the SP1 verifier, which anyone can carry out 7 days later, and after that blocks need only the Ziren proof. The Ziren verifier drops only when the chain is retired and a forced spend has waited at least 8 days with no block landing. The multisig can retire the chain to one successor, which stops deposits. It can also replace TAC inside the chain one time: a new token is minted for all TAC the chain owes, and the old TAC stays locked. None of these powers reaches ETH, DAI or wstETH, an exit or the exodus.

The multisig has 5 owners, among them the Z DAO and the founder's wallet. A call runs 1 hour after 2 owners signed it. All 5 owners together can run a call immediately.

The house, the Tacit EOA, holds 10 standing seats in the seats contract and can hand them to another address. Anyone can take a seat by locking 1,000 TAC, which returns 7 days after leaving. The seats decide only who may land a block first.

Tacit serves the app from tacit.finance and can change it at any time.
