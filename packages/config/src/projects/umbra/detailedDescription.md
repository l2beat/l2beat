With Umbra you register once and receive each payment at a fresh address. The payment does not name your registered address.

ETH lands directly at this fresh address, called a stealth address. Only a key derived from your wallet signature can spend it. ScopeLift hosts the app and indexes the payments.

### Flow

1. **Register**: The app derives spending and viewing keys from your wallet signature. The StealthKeyRegistry stores their public keys next to your address.
2. **Pay**: The payer looks up those keys, derives a fresh address and pays it through Umbra. An event announces the address and an encrypted secret.
3. **Scan**: Your app downloads the announcements since your registration and tests them locally with your viewing key.
4. **Withdraw**: Your app signs a transfer from the stealth address and sends it through your wallet's RPC. The gas comes out of the payment.

### App

ScopeLift's endpoint at the RPC provider Alchemy receives your registered address and the address you withdraw to. It also looks up each payer's ENS name. Your wallet's RPC provider sees your address, your stealth addresses and the withdrawal. If it refuses to broadcast, the app retries through Alchemy. The connect dialog, made by Reown, sends your address there. Tor hides your IP from these services.

The app reports errors to ScopeLift until you turn that off in the footer. The [privacy policy](https://app.umbra.cash/privacy) allows server logs with IP addresses for up to 90 days, for registered users up to 5 years.

### Your own node

Your own node can replace your wallet's RPC provider, which could otherwise quote a false gas price. The requests to ScopeLift and Alchemy remain. The node's peers see your IP address, unless it runs behind an IP-hiding route.

### Recovery

Save the phrase of the wallet you registered with. Its signature gives the key of every payment. The app reads payments from your wallet's RPC when the indexer fails. Advanced mode shows the private key of each payment, which any wallet can import. Without the app, [a script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/umbra/verificationSteps-recovery.md#withdraw-with-only-an-rpc) finds your payments through a public RPC and derives their keys in minutes.

You can also build the reviewed source with your own RPC endpoints, a WalletConnect project ID and L2 subgraph URLs. Leave the indexer URL empty. Stop walletconnect.org and web3modal.org with a content blocker and use an [IP-hiding route](/publications/privacy-methodology#routes). The ratings cover the hosted app.

### Tokens

Tokens wait in the Umbra contract until the stealth key signs a withdrawal. The app sends that withdrawal only through ScopeLift's relayer, which learns the stealth address and takes a fee in the token. Without the relayer, export the key, add ETH from an address with no link to you and call `withdrawToken`. Avoid tokens that take a fee on transfer or change balances. The contract can end up holding less than it owes.

### Fees

Each payment through the Umbra contract pays the owner's toll, now {{toll}}.
