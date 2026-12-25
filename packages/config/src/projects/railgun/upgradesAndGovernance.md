RAIL voters control every contract except two that stage new verification keys. No guardian or multisig can act faster than a vote. On 24 December 2026, [nine addresses](https://etherscan.io/address/0xEE6A649Aa3766bD117e12C161726b693A1B2Ee20#readContract) each held more votes than the quorum. The six largest held 52% of all votes.

A vote takes effect {{executionDelay}} after it is called. It can upgrade the pool, replace its verification keys and pause every shield, transfer and unshield. It can raise the fees to 50%, block new shields of a token, mint RAIL and spend the treasury.

Each of the two contracts that stage verification keys belongs to one single-key account. After a vote authorizes the contract, this account installs the keys. Until the vote takes effect it can swap the staged keys without an event. A lock would prevent that. Neither past vote used it.
