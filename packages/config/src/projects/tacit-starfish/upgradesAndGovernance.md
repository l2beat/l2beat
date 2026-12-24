No contract of Starfish can be paused or upgraded. A new version needs a new chain, and users decide whether to move their funds to it.

The Tacit Operations Multisig, fixed at deployment as the chain's governance, has four powers:

- **Deposit caps.** It sets how much of each asset the chain may hold, at most once per hour. Caps limit new deposits, not withdrawals.
- **Dropping a proof system.** After 7 days' notice it can remove the SP1 verifier, and blocks then need only the Ziren proof. It can remove the Ziren verifier only after retiring the chain, once a forced spend has waited at least 8 days with no block. One verifier always stays, and none can be added.
- **Retiring the chain.** It can name one successor contract, which ends deposits. Blocks and withdrawals go on, and users can move their notes to the successor privately.
- **Replacing TAC.** It can replace TAC inside the chain one time, with a new token of fixed supply. The deposited TAC then stays locked.

The multisig cannot move ETH, DAI or wstETH, change a withdrawal or interfere with a frozen chain.

A call of the multisig runs {{opsApproval}}. The owners can change the owners, the threshold and the delay the same way.

Seats decide only who may submit a block first. The Tacit EOA holds {{HOUSE_STANDING_SEATS}} seats without a stake and can hand them to another address or give them up.

The app page that ETHBEAT reviewed is contract code that no one can change. The multisig owns the name tacit.wei and can point it at another page. It can also append one successor to the page and change the Ethereum endpoints that the page adds to its own. Tacit serves a second app from tacit.finance and can change it at any time.
