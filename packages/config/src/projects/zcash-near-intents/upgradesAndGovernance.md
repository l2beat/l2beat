The route uses three governed systems on NEAR. Each can change without notice. Intents Technology’s Ethereum accounts are EOAs. The multisig signers are unnamed NEAR accounts.

### NEAR Intents Verifier (`intents.near`)

`intents.sputnik-dao.near`, a 3/5 multisig, holds the `DAO` role. As super admin it can grant every other role. Upgrades go through `ctl-intents.near`, a controller whose only admin is the same multisig, and deploy at once. One single-key account there can apply a release the multisig added. That account and a second one can each roll back to the previous release. Seven single-key accounts hold `PauseManager` and can each halt all swaps and withdrawals. Four of them are signers of the multisig. Only the multisig can resume. Two single-key accounts hold `UnrestrictedAccountLocker` and can each lock any user account. A locked account keeps receiving deposits, while its intents and withdrawals stop until the multisig unlocks it.

### Custodial "PoA" bridge (`omft.near`, `eth.omft.near`)

Intents Technology [operates this bridge](https://docs.near-intents.org/security-compliance/terms-of-service), which the ratings count under Servers. NEAR verifies no Ethereum deposit. `bridge-mng.near`, a single key, can mint any amount of the wrapped Ethereum assets. So can `int-mnt-dao.sputnik-dao.near`, a 3/3 multisig, and the NEAR Intents multisig, which can also replace the other two.

### Zcash connector (`zcash-connector.bridge.near`, `zec.omft.near`, `zcash-client.bridge.near`)

`rainbowbridge.sputnik-dao.near`, a 3/5 multisig, can replace the code of the connector and the light client at once and set the bridge fees. The NEAR MPC network `v1.signer` (11/16, see the [MPC operators page](https://mpc.nearone.org)) signs every ZEC payout that a relayer requests. `bridge-ops.near` and `pm.bridge.near` can each pause the connector until this multisig resumes it.

If a deposit is never credited, anyone can request a refund and execute it two days later. During the wait the multisig or `omni-relayer.bridge.near` can reject it. Without a refund address in the deposit message the wait is 100 years, unless the multisig shortens it. Vizor [names a refund address in each quote](https://github.com/chainapsis/vizor-wallet/blob/47c382a86b2cddc2c477e7f412b41a81984ff298/lib/src/features/swap/domain/swap_address_plan.dart#L38-L58).
