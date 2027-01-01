Fluidkey can change its app, API, name gateway, indexer and relayer without notice.

The {{resolverStats}} Fluidkey Resolver Multisig owns the immutable OffchainResolver, which resolves Fluidkey names. The multisig can change at once where lookups go and which keys sign answers. The multisig owns [fkey.eth](https://app.ens.domains/fkey.eth) and fkey.id and can move all names to another resolver at once. Whoever controls the DNS domain fkey.id [can also move that name](https://docs.ens.domains/learn/dns/).

The Fluidkey Earn module is immutable on each chain. Its owner is the {{earnStats}} Earn Owner multisig, which publishes vault sets and appoints relayers. Only the Safe can switch its vault set. On Ethereum two signers sit on both multisigs. The Earn Owner multisig also owns the [score token](https://basescan.org/token/0x894c663757f6953544548EFA1aebc0846AC08bEa) on Base and can upgrade it.
