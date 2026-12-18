You deposit ETH, USDC or USDT, then send, swap or withdraw without a visible link to your deposit. The funds earn yield on Aave. Depositors, recipients, amounts and timing at the pool’s edges stay public.

0xbow runs the website, the only relayer the app offers and the association set provider (ASP). The ASP decides which deposits you can spend privately and can revoke approval at any time. A multisig can upgrade every core contract without delay. Aave holds the assets behind the yield shares.

### Architecture

A note is a private record of value in one asset, owned by an Ethereum address and carrying the label of its deposit. The PoolVault holds all assets and a state tree of note commitments and spent nullifiers. For each account, the Keystore records a nullifying key hash, an authorization policy and an X25519 viewing public key. The ASPRegistry holds the latest root of the approved list. USDC, USDT and ETH enter as yield shares, ppUSDC, ppUSDT and ppETH, which wrap Aave v3 deposits.

### Labels

Each deposit gets a label, a private ID that every note created from those funds inherits. Notes from different deposits keep separate labels even when they fund the same payment. The [approved list](#privacy-approved-list), controlled by the ASP, contains hashes of approved labels and decoys. The depositor encrypts the data linking the label to the deposit for the ASP. A recipient can narrow the search if only one deposit fits the approval window.

### Flow

1. **Register.** Two transactions from your wallet add your account to the Keystore and publish your viewing public key.
2. **Shield.** A router supplies your ETH, USDC or USDT to Aave and deposits the shares through the Entrypoint. Your address, asset and amount are public.
3. **Approval.** The ASP screens the depositor, adds the label's hash to its list and posts the root onchain, with the list on IPFS.
4. **Send.** A proof spends your notes and creates change for you. The recipient gets an encrypted note per contributing label or a claim link if unregistered. The relayer takes its fee as a public withdrawal.
5. **Withdraw.** The relayer submits your proof. The router redeems the shares and pays your chosen address, minus the fee.

### Keys

All keys derive from one signature of the user's wallet. Contract wallets and signers that cannot sign the same way twice can use a passkey instead. The derived account key can be exported from the app. Sharing the private viewing key reveals every incoming note. A receipt reveals one payment. The revocable key can be rotated, and the old one stays valid for {{rootLiveness}}. Losing both the signing wallet and the exported account key leaves the notes unspendable.

### App

The rated app is the website's v1.9.0 release bundle, loaded by its CID. It reads the chain from public endpoints, PublicNode on Ethereum, unless the user sets an endpoint per chain. 0xbow also hosts the app at privacypools.com, which reads the chain from Alchemy under 0xbow's key. The app downloads the pool’s full event history and approved list from 0xbow.

ETHBEAT does not track the deployments on BNB Chain, Citrea, Optimism, Base, Arbitrum or Robinhood Chain.

### Network privacy

The app’s connection settings route requests through Tor, with a gateway the user runs. Three chain reads and the route's client code, served by jsDelivr, bypass the route. Its Nym option fails to connect, because the app pins an older Nym client than the onchain record names.

### Swaps and yield

As yield accrues, each share gains value while the number of shares stays fixed. A known deposit amount and share count reveal the exchange rate at deposit. Withdraw-and-swap sends the withdrawn asset through LI.FI to another token or chain, with the route bound into the proof. A reshield swaps into another pool asset and deposits it again in the same transaction. The new deposit needs its own approval. Losses in the underlying Aave reserve also affect the shares.

### Exits

**Ragequit.** The owner can withdraw a note’s full value in shares without approval, even during a pause. Ragequit reveals the owner, amount, label and the commitment that identifies the transaction that created the note. A full state tree blocks this exit.

**Claim link.** A payment to an unregistered address can only be claimed with the link the payer holds. Until then the funds can neither move nor exit.

**Direct withdrawal.** Anyone can submit a proof to the ETH router. The proof fixes the recipient. Submitting it yourself requires another client.

### Compliance

The ASP screens each depositor under 0xbow’s due diligence rules. Revoking a deposit’s approval blocks private spending of every note that inherits its label.

### Fees

Deposits pay no vetting fee, though the multisig can [set one](#upgrades-and-governance). The relayer quotes its fee per request and takes it from the sent or withdrawn asset. You accept the fee before sending, and the relayer cannot raise it. The yield shares keep {{yieldFee}} of the Aave yield for 0xbow.

### Anonymity set

A withdrawal reveals the asset and amount. Several notes can fund one withdrawal, so each deposit need only cover its share. Only approved labels qualify. The chart counts all depositors of that asset, including those whose deposits the ASP rejected.
