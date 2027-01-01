# Safes with the same setup

Fluidkey deploys a Safe when it first sends funds. The setup call in that transaction shows whether auto-earn was on when the address was made. With auto-earn it calls [Safe's contract MultiSend](https://etherscan.io/address/0xa238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761#code), which enables Fluidkey's Earn module. Without it, the field `to` of the setup call is zero.

| Setup | Safes on Ethereum up to [block 26,754,000](https://etherscan.io/block/26754000) |
| --- | --- |
| Without auto-earn | 3,303 |
| With auto-earn | 11,940 |

The steps on the project page leave auto-earn off. We count ten Safes as one user, which gives about 330 users without auto-earn.

## Repeat the count

1. List the transactions of Fluidkey's two relayers, `0x35a31744530Bf5963C83998344567965969b8f11` and `0x7997e87480F17AADbBB5FDB02546261dA4D982dA`. We read 34,327 from block 19,474,876 on and dropped the failed ones.
2. Find each call of `createProxyWithNonce` (`0x1688f0b9`) with the Safe singleton `0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552`.
3. Decode the field `to` of its `setup` call.
4. Count each pair of setup call and salt once.

## Limits of the count

Safes that have not sent funds have no code yet and are missing. So are Safes on other networks. Safes that spend together belong to one user.
