A {{adminMultisigStats}} admin multisig can upgrade the pool, the registries and the AuditGateway, which lists auditors, without delay. It can raise the fees on forced withdrawals and portal deposits to 10% each.

A {{operatorMultisigStats}} operator multisig chooses which relays can submit payments. Two of its signers also sit on the admin multisig.

DeFi calls go through a gateway contract. The operator multisig chooses the gateways of the pool and can pause the current one. The admin multisig sets which contracts and functions a gateway can call. The operator multisig can remove them.
