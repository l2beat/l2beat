No contract of Starfish can be paused or upgraded. A new version needs a new chain, and you decide whether to move your funds to it.

The Tacit Operations Multisig, fixed at deployment as the chain's governance, has four powers:

- **Deposit caps.** It sets how much of each asset the chain may hold, at most once per hour. Caps limit new deposits, not withdrawals.
- **Dropping a proof system.** After 7 days' notice it can remove the SP1 verifier. It can remove the Ziren verifier only after retiring the chain, once a posted payment has waited at least 8 days with no block. One verifier always stays, and none can be added.
- **Retiring the chain.** It can name one successor contract, which ends deposits. Blocks and withdrawals go on, and you can move your notes to the successor privately.
- **Replacing TAC.** It can replace TAC inside the chain one time, with a new token of fixed supply. The deposited TAC then stays locked.

The multisig cannot move ETH, DAI or wstETH, change a withdrawal or interfere with a closed chain.

A call of the multisig runs {{opsApproval}}. The owners can change the owners, the threshold and the delay the same way. They are the Z DAO, the accounts behind z0r0z.eth and deployer.nani.eth, and two addresses without a public name. z0r0z.eth held 18% of the Z DAO's votes on 24 December 2026. That passes a proposal unless others outvote it. Whoever controls z0r0z.eth can then supply two signatures, as many as the multisig needs.

Seats decide only who may submit a block first. The Tacit EOA holds {{HOUSE_STANDING_SEATS}} seats without a stake and can hand them to another address or give them up.

No one can change the code of the page that ETHBEAT reviewed. The multisig owns the name tacit.wei and can point it at another page. It can also append one successor to the page and change the Ethereum endpoints that the page adds to its own. Tacit can change its second app, tacit.finance, at any time.
