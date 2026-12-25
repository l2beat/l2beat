The pool holds all shielded funds and cannot be upgraded. Hinkal's {{multisigStats}} multisig acts through a timelock of {{timelockDelay}}. It can replace the verifiers, the HinkalHelper, the swap contracts and the relayer list. A malicious verifier or HinkalHelper can take the pooled funds, reject every withdrawal or demand the deposit behind it. The same timelock upgrades the Emporium.

One signer of the multisig controls four more contracts alone and without delay:

- **ReceiveVaultFactory**: An upgrade can take funds that wait at deposit addresses.
- **HinkalWrapper**: The signer can redirect deposits made through it. The wallet deposits without it.
- **DepositOnChainUtxos**: The signer can spend the token approvals that scheduled sends leave.
- **LI.FI action**: The signer can cut a swap's output to the minimum you signed.
