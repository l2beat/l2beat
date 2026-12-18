No contract of Starfish can be paused or upgraded. A new version needs a new chain, and users decide whether to move their funds to it.

A multisig has four powers over the chain:

- **Deposit caps.** It sets how much of each asset the chain may hold, at most once per hour. Caps limit new deposits, not withdrawals.
- **Dropping a proof.** It can schedule the end of the SP1 proof. Anyone can carry this out 7 days later, and blocks then need only the Ziren proof. The Ziren proof can be dropped only from a retired chain where a forced spend has waited, and no block has landed, for at least 8 days. One proof always stays, and none can be added.
- **Retiring the chain.** It can name a successor contract once, which ends deposits for good. Blocks and withdrawals go on, and users can move their notes to the successor privately.
- **Replacing TAC.** It can replace TAC inside the chain once. The chain then owes every TAC balance in a new token with a fixed supply, and the TAC already deposited stays locked. This is refused while a TAC deposit is pending and after a freeze.

The multisig cannot move ETH, DAI or wstETH, change a withdrawal or interfere with a frozen chain.

A call of the multisig runs {{opsApproval}}. The owners can change the owners, the threshold and the delay in the same way. Two owners are plain accounts, two are accounts that use smart wallet code, and one is the Z DAO, whose token holders vote.

Seats decide only who may submit a block first. Anyone can take a seat by locking {{seatStake}} TAC, which comes back {{seatExitDelay}} after leaving. An address of Tacit holds {{HOUSE_STANDING_SEATS}} seats without a stake. It can hand them to another address or give them up for good.

Tacit serves the web app from tacit.finance and can change it at any time.
