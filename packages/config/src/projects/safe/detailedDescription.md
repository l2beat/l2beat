With Safe several owners share one account. You set the owners and the number of signatures a transaction needs. Anyone can create an account through a version's factory.

Each account is a proxy of an immutable implementation with no owner. It keeps its own owners, threshold and settings.

### Transactions

A transaction executes once enough owners have signed it. Anyone can submit it. Signatures cover the account's nonce, which prevents a replay. A signature can come from a key, from a contract owner through EIP-1271, or from an onchain approval.

A transaction can also be a delegatecall, which runs another contract's code inside the account. Safe's libraries use this to batch transactions, deploy contracts and sign messages. A delegatecall can also rewrite the account's settings.

### Modules, guards and the fallback handler

- **Modules** can execute transactions without owner signatures. From v{{v150}}, a module guard can check and reject them.
- **A guard** checks owner transactions and can reject them, including the one that would remove it. From v{{v141}} it must declare the guard interface. v{{v130}} accepts any address, and a wrong one locks the account.
- **The fallback handler** answers calls the account does not implement. The default one lets the account receive ERC-721, ERC-1155 and ERC-777 tokens and answer EIP-1271 signature checks.

### Upgrades

No upgrade applies to all accounts. Only an account's owners, or a module they enabled, can move it to another implementation, through a delegatecall.

### Apps and services

Safe Labs runs the Safe{Wallet} app, its Client Gateway and the transaction service that stores proposals and signatures. The contracts need none of them.

Two open apps work with only an Ethereum RPC and pass signatures by link. [Eternal Safe](https://github.com/eternalsafe/wallet) handles v{{v130}} and v{{v141}}. [localsafe.eth](https://github.com/Cyfrin/localsafe.eth) handles v{{v150}}. Its developers call it a project in early development.

### L2 variants

Each version's L2 variant also emits an event for every executed transaction. Apps can then index Safe activity on chains without transaction tracing.
