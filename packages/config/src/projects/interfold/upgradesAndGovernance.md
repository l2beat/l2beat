InterfoldSafeA ({{safeAStats}}) and InterfoldSafeB ({{safeBStats}}) have the same signers, whom Interfold does not name. Each can change Interfold without a vote or delay. InterfoldSafeA belongs to the [Interfold Foundation](https://github.com/theinterfold/interfold/blob/a2d7e854570e45655111a879179e3813c0202ba5/docs/pages/governance.mdx?plain=1#L155).

Through the governance contract InterfoldGovCore the multisigs can upgrade the Interfold contract and the registries of ciphernodes and their bonds. They can also pause new votes, change the committee size of future votes and replace the OpenVM program that sums their ballots. No one can upgrade CRISPProgramV4, the contract that checks the ballots.

Interfold Protocol Proposals on the [Interfold governance portal](https://governance.theinterfold.com) pass a CRISP vote of {{voteDuration}}, then need InterfoldSafeB's approval within {{approvalWindow}}.

InterfoldGovCore also controls VotingEscrow, which holds locked FOLD, through VotingEscrowGovCore. It can upgrade the escrow or block withdrawals by pausing it. A pause of EscrowVotesAdapter blocks new withdrawal requests. InterfoldGovCore can set the exit fee in VotingEscrowExitQueue as high as the entire locked amount. An exit request pays the fee that applied when it entered the queue.
