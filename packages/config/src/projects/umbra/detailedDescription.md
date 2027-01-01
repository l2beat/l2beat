With Umbra you register once and receive each payment at a fresh address. The payment does not name your registered address.

ETH lands directly at this fresh address, called a stealth address. Only a key derived from your wallet signature can spend it. ScopeLift hosts the app and indexes the payments.

### Flow

1. **Register**: The app derives spending and viewing keys from your wallet signature. The StealthKeyRegistry stores their public keys next to your address.
2. **Pay**: The payer looks up those keys, derives a fresh address and pays it through Umbra. An event announces the address and an encrypted secret.
3. **Scan**: Your app downloads the announcements since your registration and tests them locally with your viewing key.
4. **Withdraw**: Your app signs a transfer from the stealth address and sends it through your wallet's RPC. The gas comes out of the payment.

### App

Your wallet's RPC provider sees your address, your stealth addresses and the withdrawal. The connect dialog, made by Reown, sends your address there. Tor hides your IP from these services.

### Your own node

Your own node can replace your wallet's RPC provider. The requests to ScopeLift remain. The node's peers see your IP address, unless it runs behind an IP-hiding route.

### Recovery

Save the phrase of the wallet you registered with. Its signature gives the key of every payment. Advanced mode shows the private key of each payment, which any wallet can import. Without the app, [a script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/umbra/verificationSteps-recovery.md#withdraw-with-only-an-rpc) finds your payments through a public RPC and derives their keys in minutes.

You can also [build the reviewed source](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/umbra/verificationSteps-recovery.md#build-the-app-yourself) with your own RPC endpoints.

### Tokens

Tokens wait in the Umbra contract until the stealth key signs a withdrawal. The app sends that withdrawal only through ScopeLift's relayer, which learns the stealth address and takes a fee in the token. Without the relayer, export the key, add ETH from an address with no link to you and call `withdrawToken`. Avoid tokens that take a fee on transfer or change balances.

### Fees

Each payment through the Umbra contract pays the owner's toll, now {{toll}}.
