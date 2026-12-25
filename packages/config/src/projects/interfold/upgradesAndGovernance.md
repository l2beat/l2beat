InterfoldSafeA ({{safeAStats}}) and InterfoldSafeB ({{safeBStats}}) have the same signers, whom Interfold does not name. Each can change Interfold without a vote or delay. InterfoldSafeA belongs to the Interfold Foundation.

Through InterfoldGovCore the multisigs can upgrade the coordinator, the ciphernode registry and the bonding registry. They can also pause new votes, change the committee size of future votes and replace the OpenVM program that sums their ballots. No one can upgrade CRISPProgram, the contract that checks the ballots.

Interfold Protocol Proposals on the [Interfold governance portal](https://governance.theinterfold.com) pass a CRISP vote of {{voteDuration}}, then need InterfoldSafeB's approval within {{approvalWindow}}.

InterfoldGovCore also controls VotingEscrow, which holds locked FOLD, through VotingEscrowGovCore. It can upgrade the escrow or pause it, which blocks withdrawals. It can set the exit fee in VotingEscrowExitQueue as high as the entire locked amount. Leaving takes {{exitWait}}. An exit request keeps the fee in effect when it entered the queue.
