No contract of Starfish can be paused or upgraded. A new version needs a new chain, and users decide whether to move their funds to it.

The Tacit Operations Multisig is the chain's governance, fixed when the chain was deployed. It has four powers over the chain:

- **Deposit caps.** It sets how much of each asset the chain may hold, at most once per hour. Caps limit new deposits, not withdrawals.
- **Dropping a proof system.** It can schedule the removal of one of the two verifiers, which anyone can carry out 7 days later. Without the SP1 verifier, every later block needs only the Ziren proof. The Ziren verifier can be removed only when the chain is stuck, so that users can still get out with the SP1 proof alone. Stuck means the Tacit Operations Multisig has retired the chain, and a forced spend has waited at least 8 days with no block landing. One verifier always stays, and none can be added.
- **Retiring the chain.** It can name one successor contract, which ends deposits for good. Blocks and withdrawals go on, and users can move their notes to the successor privately.
- **Replacing TAC.** It can replace TAC inside the chain one time. The chain then owes every TAC balance in a new token with a fixed supply, and the TAC already deposited stays locked. This is refused while a TAC deposit is pending and after a freeze.

The Tacit Operations Multisig cannot move ETH, DAI or wstETH, change a withdrawal or interfere with a frozen chain.

A call of the Tacit Operations Multisig runs {{opsApproval}}. The owners can change the owners, the threshold and the delay in the same way. Four owners are EOAs, two of which run smart account code through EIP-7702, and one is Moloch, a DAO whose share holders vote.

Seats decide only who may submit a block first. Anyone can take a seat by locking {{seatStake}} TAC, which comes back {{seatExitDelay}} after leaving. The Tacit EOA holds {{HOUSE_STANDING_SEATS}} seats without a stake. It can hand them to another address or give them up for good.

Tacit serves the web app from tacit.finance and can change it at any time.
