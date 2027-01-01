InterfoldSafeA ({{safeAStats}}) and InterfoldSafeB ({{safeBStats}}) have the same signers, whom Interfold does not name. Each can change Interfold without a vote or delay. InterfoldSafeA belongs to the [Interfold Foundation](https://github.com/theinterfold/interfold/blob/a2d7e854570e45655111a879179e3813c0202ba5/docs/pages/governance.mdx?plain=1#L155).

Through the governance contract InterfoldGovCore the multisigs can upgrade the Interfold contract and the registries of ciphernodes and their bonds. They can also pause new votes, change the committee size of future votes and replace the OpenVM program that sums their ballots.

Interfold Protocol Proposals on the [Interfold governance portal](https://governance.theinterfold.com) pass a CRISP vote of {{voteDuration}}, then need InterfoldSafeB's approval within {{approvalWindow}}.

InterfoldGovCore also controls VotingEscrow, which holds locked FOLD, through VotingEscrowGovCore. It can upgrade the escrow or stop withdrawals by pausing it. An exit request pays the exit fee that applied when it entered the queue.
