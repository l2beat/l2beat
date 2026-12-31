The pool holds all shielded funds and cannot be upgraded. Hinkal's {{multisigStats}} multisig acts through a timelock of {{timelockDelay}}. It can replace the verifiers, the HinkalHelper, the swap contracts, the relayer list and the code of the Emporium. A malicious verifier or HinkalHelper can take the pooled funds, reject every withdrawal or force it to reveal its deposit.

One multisig signer alone controls four more contracts without delay:

- **ReceiveVaultFactory**: An upgrade can take funds that wait at deposit addresses, which receive public transfers for a private account.
- **HinkalWrapper**: The signer can redirect deposits made through it. The wallet deposits without it.
- **DepositOnChainUtxos**: The signer can spend the token approvals that scheduled sends leave.
- **LI.FI action**: The signer can cut a swap's output to the minimum you signed.
