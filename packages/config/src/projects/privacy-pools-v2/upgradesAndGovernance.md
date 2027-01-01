A {{adminThreshold}} multisig holds every admin role without a delay. Its signers are not publicly named. Two of them also sign for the multisig of [v1](/privacy/projects/privacy-pools#upgrades-and-governance). It can upgrade the PoolVault, the Keystore, the ASPRegistry and the Entrypoint, which takes the deposits. It can also replace the verifiers. It can pause deposits and spends, which leaves ragequit open. An upgrade of the PoolVault can close ragequit. A lower size limit for the state tree closes it too once the tree is full.

It can also set a vetting fee of up to 99.99% on deposits and a yield fee of up to {{maxYieldFee}}. One key of 0xbow posts the approved list.

[Aave governance](https://app.aave.com/governance/) can upgrade the contracts behind the shares after a public vote and delay of at least 5 days. Aave's 4/7 guardian can instantly stop deposits into a reserve (freeze) or deposits and withdrawals (pause).
