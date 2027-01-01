Either ZamaGovMultisigA ({{multisigAStats}}) or ZamaGovMultisigB ({{multisigBStats}}) can act through the contract ZamaGovCore without delay. Either multisig can upgrade the tokens and the core contracts, replace the signers of decryption results and start key generation. It can also change compliance rules, pause or reconfigure the contracts that batch vault deposits and appoint observers who read all amounts.

[Zama states](https://docs.zama.org/protocol/protocol-contracts/governance) that the protocol's operators govern with equal votes, which describes ZamaGovMultisigA. ZamaGovMultisigB is the [setup multisig](https://github.com/zama-ai/protocol-registry/blob/da90807b2f2e28809de00f3175f44b47f750430c/mainnet.md#governance). Zama does not name its signers.

The same signers who control ZamaGovMultisigB control the DeFi multisig ({{defiMultisigStats}}). Through ZamaDeFiGovCore they can upgrade ConfidentialSwap immediately and appoint market makers and pausers.

SafeL2 ({{gatewaySafeStats}}) owns the Gateway contracts. ZamaGovCore can also act through SafeL2. Either can change coprocessors and KMS settings there or disconnect Ethereum. {{pauserCount}} accounts can each halt all tokens, on Ethereum or on the Gateway, until the respective owner resumes service.
