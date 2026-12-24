The route uses three governed systems on NEAR. Each can change without notice. The operator’s Ethereum accounts are EOAs. The multisig signers are unnamed NEAR accounts.

### NEAR Intents Verifier (`intents.near`)

`intents.sputnik-dao.near`, a 3/5 multisig, holds the `DAO` role and is super admin, so it can grant every other role. Upgrades go through `ctl-intents.near`, a controller whose only admin is the same multisig, and deploy at once. Two EOAs there can apply a release the multisig added or roll back to the previous one. Seven single-key accounts hold `PauseManager` and can each halt all swaps and withdrawals. Four of them are signers of the multisig. Only the multisig can resume. Two EOAs hold `UnrestrictedAccountLocker` and can each lock any user account. A locked account keeps receiving deposits, while its intents and withdrawals stop until the multisig unlocks it.

### Custodial "PoA" bridge (`omft.near`, `eth.omft.near`)

The `poa-factory` contract `omft.near` deploys one token per bridged asset. Two holders of `TokenDepositer` can mint: `bridge-mng.near`, an EOA, and `int-mnt-dao.sputnik-dao.near`, a 3/3 multisig. NEAR verifies no Ethereum deposit. The NEAR Intents multisig is super admin.

### Zcash connector (`zcash-connector.bridge.near`, `zec.omft.near`, `zcash-client.bridge.near`)

`rainbowbridge.sputnik-dao.near`, a 3/5 multisig, governs the connector, the token's controller and the light client, and sets the bridge fees. `bridge-ops.near` can stage code and pause the connector, and `pm.bridge.near` can pause it. `omni-relayer.bridge.near`, `intents-relayer.near` and `bridge-ops.near` prove deposits against the light client, whose headers `zcash-relayer.near` relays. Withdrawals are signed by the NEAR MPC network `v1.signer` (11/16, see the [MPC operators page](https://mpc.nearone.org)) on request of a relayer. These four hold roles that make them relayers, and the multisig can reject anyone else who applies. Anyone can refund a deposit the connector never credited, once the light client holds its block. The refund waits two days. Without a refund address in the deposit message, it waits 100 years unless the multisig shortens that. The multisig or `omni-relayer.bridge.near` can reject the refund until then.
