Either ZamaGovMultisigA ({{multisigAStats}}) or ZamaGovMultisigB ({{multisigBStats}}) can act through ZamaGovCore without delay. This Aragon contract owns the core contracts and vault batchers. Either group can upgrade contracts, change compliance rules, replace KMS signers, start key generation and pause or reconfigure the batchers.

The same signers who control ZamaGovMultisigB control the DeFi multisig ({{defiMultisigStats}}). Through ZamaDeFiGovCore they can upgrade ConfidentialSwap immediately and appoint market makers and pausers. ZamaDeFiGovCore also holds one seat on ZamaGovMultisigA.

SafeL2 ({{gatewaySafeStats}}) owns the Gateway contracts. It can change coprocessors and KMS settings there or disconnect Ethereum. Any of {{aclPauserCount}} ACL pausers or {{gatewayPauserCount}} Gateway pausers can halt all tokens until the respective owner resumes service.
