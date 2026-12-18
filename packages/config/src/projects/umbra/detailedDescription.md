With Umbra you register once and receive each payment at a fresh address. The chain shows the payer, token, amount and next destination. The payment omits your registered address.

ScopeLift hosts the app, indexes payments and relays token withdrawals. ETH lands directly at the stealth address. For tokens, any account can submit a withdrawal signed with the stealth key.

### Flow

1. **Register.** The app derives spending and viewing keys from your wallet signature. The StealthKeyRegistry stores their public keys.
2. **Pay.** The payer derives a fresh address from those keys and pays through Umbra. An event announces the address and an encrypted secret.
3. **Scan.** Your app downloads announcements since registration and checks them locally with your viewing key.
4. **Withdraw.** For ETH, you can pay gas from the stealth address. For tokens, a relayer pays gas and charges a fee.

### App

The hosted app uses ScopeLift’s indexer to find payments and its relayer to withdraw tokens. Alchemy receives address checks. A wallet connection also sends your address to Reown. Tor hides your IP from these services. They still see the addresses you send. The [privacy policy](https://app.umbra.cash/privacy) allows IP logs for up to 90 days.

### Running a local copy

You can build the reviewed source with a WalletConnect project ID and L2 subgraph URLs. Leave the indexer URL empty and point the app and wallet at your own node. Block walletconnect.org and web3modal.org and route traffic through an [IP-hiding route](/publications/privacy-methodology#routes). The ratings cover the hosted app.

### Compliance

Screening runs in the app only. It refuses wallets, recipients and withdrawal addresses on its blocklist or Chainalysis's sanctions oracle, and hides payments from or to listed addresses.

### Fees

Each payment through the Umbra contract pays the owner's ETH toll, {{toll}}. Token withdrawals through the relayer pay its fee in the withdrawn token, and ETH withdrawals pay only gas. The owner can raise the toll without a cap. Fee-on-transfer and rebasing tokens can leave the contract holding less than it owes.
