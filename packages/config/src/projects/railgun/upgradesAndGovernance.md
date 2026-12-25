RAIL voters hold every admin right, except over two contracts that stage new verification keys. No guardian or multisig can act faster than a vote. On 24 December 2026, [nine addresses](https://etherscan.io/address/0xEE6A649Aa3766bD117e12C161726b693A1B2Ee20#readContract) each held more votes than the quorum. The six largest held 52% of all votes.

A vote takes effect {{executionDelay}} after it is called. It can upgrade the pool, replace its verification keys and pause every shield, transfer and unshield. It can raise the fees to 50%, block new shields of a token, mint RAIL and spend the treasury.

Verification keys decide which proofs the pool accepts. The two contracts that stage new ones belong to two different single-key accounts. After a vote authorizes a contract, its owner installs the keys. Until the vote takes effect the owner can swap the staged keys without an event. A lock would prevent that. Neither past vote used it.
