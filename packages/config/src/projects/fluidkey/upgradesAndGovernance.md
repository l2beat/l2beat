Fluidkey can change its app, API, name gateway, indexer and relayer without notice.

The {{resolverStats}} Fluidkey Resolver Multisig owns the immutable OffchainResolver. It can immediately change where lookups go and which keys sign answers. A signer can return any address. The multisig also owns [fkey.eth](https://app.ens.domains/fkey.eth) and fkey.id and can redirect all names instantly. Existing Safes stay under their owners’ keys.

The Fluidkey Earn module is immutable on each chain. Its owner publishes vault sets and appoints relayers, who can add or remove other relayers. Only the Safe can switch its vault set. On Ethereum, two signers of the {{earnStats}} Earn Owner multisig also sit on the Resolver Multisig.
