The route uses four governed systems on NEAR. Each can change without notice. Intents Technology's Ethereum accounts are EOAs. The multisig signers are unnamed NEAR accounts. Anyone can [read the role holders](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zcash-near-intents/verificationSteps-roles.md) from a NEAR RPC.

### Swap contract

`intents.sputnik-dao.near`, a 3/5 multisig, can upgrade `intents.near` at once and grant every role on it. Upgrades go through the controller `ctl-intents.near`. One single-key account can apply a release that the multisig added there. That account and a second one can each roll back to the previous release.

Seven single-key accounts can each halt all swaps and withdrawals. Four of them are signers of the multisig. Only the multisig can resume. Two single-key accounts can each lock any user account. A locked account keeps receiving deposits, while its intents and withdrawals stop until the multisig unlocks it.

### Private shard

Since 27 October 2026 1Click's swaps [settle on NEAR's private shard](https://docs.near-intents.org/changelog/entries/2026-10-27-1click-confidential), a fork of NEAR that [a small set of validators](https://docs.near-intents.org/integration/market-makers/confidential-intents) runs. Meanwhile the tokens sit in [its treasury](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zcash-near-intents/verificationSteps-roles.md#treasury-of-the-private-shard), an account without contract code. One key controls it, whose holder is not public.

### Ethereum bridge

Intents Technology [operates this bridge](https://docs.near-intents.org/security-compliance/terms-of-service), which the ratings count under Servers. NEAR verifies no Ethereum deposit. `bridge-mng.near`, a single key, can mint any amount of the wrapped Ethereum assets. So can `int-mnt-dao.sputnik-dao.near`, a 3/3 multisig, and the multisig of the swap contract, which can also replace the other two.

### Zcash connector

`rainbowbridge.sputnik-dao.near`, a 3/5 multisig, can at once replace the code of the connector `zcash-connector.bridge.near` and of its light client and set the bridge fees. The NEAR MPC network `v1.signer` (11/16, see the [MPC operators page](https://mpc.nearone.org)) signs every ZEC payout that a relayer requests. `bridge-ops.near` and `pm.bridge.near` can each pause the connector until this multisig resumes it.

If a deposit is never credited, anyone can request a refund and execute it two days later. During the wait the multisig or `omni-relayer.bridge.near` can reject it. Without a refund address in the deposit message the wait is 100 years, unless the multisig shortens it. Vizor gives Intents Technology [a refund address with each quote](https://github.com/chainapsis/vizor-wallet/blob/03a421f10eba0b2a4288ded9142af177d4c65452/lib/src/features/swap/domain/swap_address_plan.dart#L38-L58).
