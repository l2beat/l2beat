The PayyMultisig ({{multisigStats}}) decides who holds every privileged role. It owns the ProxyAdmin, which can upgrade the RollupV1 escrow.

It also owns RollupV1 itself. It manages provers, validators, proof verifiers, supported tokens and the accounts that may advance withdrawals. With setRoot() it can overwrite the state root. No action has a timelock or an exit window.
