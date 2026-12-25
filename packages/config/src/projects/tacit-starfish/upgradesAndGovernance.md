No contract of Starfish can be paused or upgraded. The Tacit Operations Multisig, fixed at deployment as the chain's governance, has four powers over the chain:

- **Deposit caps**: It sets how much of each asset the chain may hold, at most once per hour. Withdrawals have no cap.
- **Dropping a proof system**: It can remove the SP1 verifier after 7 days' notice. It can remove the Ziren verifier only after retiring the chain, once a posted payment has waited at least 8 days with no block. One verifier always stays.
- **Retiring the chain**: It can name one successor contract. Deposits then end. Blocks and withdrawals go on. You decide whether to move your notes there and can do it privately.
- **Replacing TAC**: It can replace TAC inside the chain one time, with a new token of fixed supply. The deposited TAC then stays locked.

The multisig cannot move ETH, DAI or wstETH, change a withdrawal or interfere with a closed chain.

A call of the multisig runs {{opsApproval}}. The owners can change the owners, the threshold and the delay the same way. They are the Z DAO (a token vote), the accounts behind z0r0z.eth and deployer.nani.eth, and two unnamed addresses. z0r0z.eth held 18% of the Z DAO's votes on 24 December 2026, enough to pass a proposal unless others outvote it. Whoever controls z0r0z.eth can then supply both signatures that the multisig needs.

The Tacit EOA holds {{HOUSE_STANDING_SEATS}} seats without a stake and can hand them on or give them up. A seat only decides who may submit a block first.

### Apps

The multisig can point the name tacit.wei at another page. It can also name one newer version as the page's successor and change the Ethereum endpoints that the page adds to its own. Tacit can change its second app, tacit.finance, at any time.
