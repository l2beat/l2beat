With Safe several owners share one account. You set the owners and the number of signatures a transaction needs. Anyone can create an account through the factory contract of a version.

Each account is a small proxy contract that runs the code of its version, v{{v130}}, v{{v141}} or v{{v150}}. It has its own owners, threshold and settings.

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

Safe Labs runs the Safe{Wallet} app, the Client Gateway that feeds it data and the transaction service that stores proposals and signatures. The contracts need none of them.

To sign without Safe Labs' page and gateway, create the payment in [Eternal Safe](https://github.com/eternalsafe/wallet) or [localsafe.eth](https://github.com/Cyfrin/localsafe.eth). Both read the chain through an Ethereum RPC. localsafe.eth also contacts WalletConnect. Its developers call it a project in early development.
