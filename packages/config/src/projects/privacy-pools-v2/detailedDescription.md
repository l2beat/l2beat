You deposit ETH, USDC or USDT and earn yield on Aave. When you send, swap or withdraw, the proof hides which deposit you spent. Deposit and withdrawal addresses, amounts and timing stay public.

0xbow runs the website, the only relayer the app offers and the association set provider (ASP). The ASP decides which deposits you can spend privately and can revoke approval at any time. A multisig can upgrade every core contract without delay. Aave holds the assets behind the yield shares.

### Architecture

A note is a private record of value in one asset, owned by an Ethereum address and carrying the label of its deposit. The PoolVault holds all assets and a state tree of note commitments and spent nullifiers. For each account, the Keystore records a nullifying key hash, an authorization policy and an X25519 viewing public key. The ASPRegistry holds the latest root of the approved list. USDC, USDT and ETH enter as yield shares, ppUSDC, ppUSDT and ppETH, which wrap Aave v3 deposits.

### Labels

Each deposit gets a label, a private ID that every note created from those funds inherits. Notes from different deposits keep separate labels even when they fund the same payment. The [approved list](#privacy-approved-list), controlled by the ASP, contains hashes of approved labels and decoys. The depositor encrypts the data linking the label to the deposit for the ASP. A recipient can narrow the search if only one deposit fits the approval window.

### Flow

1. **Register.** Two transactions add your account and your public viewing key to the Keystore.
2. **Shield.** The router supplies your assets to Aave and deposits shares through the Entrypoint.
3. **Approval.** The ASP adds your label’s hash to its list on IPFS and posts the root onchain.
4. **Send.** Your proof spends notes and returns change. Registered recipients get one encrypted note per label. Unregistered recipients need a claim link. The relayer takes its fee publicly.
5. **Withdraw.** The relayer submits your proof. The router redeems the shares and pays your chosen address, minus the fee.

### Keys

You can recover direct payments with the same wallet signature or your exported account key. [Passkey accounts](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/components/sdk-provider.tsx#L4009-L4041) cannot export that key. Sharing your private viewing key reveals payments sent to your registered address. A receipt reveals one payment. After you rotate the revocable key, the old one stays valid for {{rootLiveness}}.

Save the [request backup](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md#check-which-payments-need-a-backup) if you request payment without registering a viewing key or leave “Include my wallet address” unchecked. The account key and shared link alone cannot restore those payments.

### App

The rated app is the website's v1.9.0 release bundle, loaded by its CID. It reads the chain from public endpoints, PublicNode on Ethereum, unless the user sets an endpoint per chain. 0xbow also hosts the app at privacypools.com, which reads the chain from Alchemy under 0xbow's key. The app downloads the pool’s full event history and approved list from 0xbow.

ETHBEAT does not track the deployments on BNB Chain, Citrea, Optimism, Base, Arbitrum or Robinhood Chain.

### Network privacy

Version 1.9.0 can route requests through Tor if you run a gateway. Three chain reads and the download of the Tor client from jsDelivr bypass that route.

The built-in Nym option in [1.9.0](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/config/tor.ts#L130-L138) rejects the worker named in the [onchain registry](https://etherscan.io/tx/0x3ba4ca2d45d433c5da70893d75e1280530da435427db8472c0ada5008fe19291#eventlog). [Version 1.9.1](https://github.com/0xbow-io/privacy-pools-website-v2/blob/3a8dd5d548ff88b8ad2282d5f42bd8b29272ea34/config/tor.ts#L130-L140) pins the matching worker. The recommended setup uses NymVPN to route the whole computer’s traffic.

### Swaps and yield

As yield accrues, each share gains value while the number of shares stays fixed. A known deposit amount and share count reveal the exchange rate at deposit. Withdraw-and-swap sends the withdrawn asset through LI.FI to another token or chain, with the route bound into the proof. A reshield swaps into another pool asset and deposits it again in the same transaction. The new deposit needs its own approval. Losses in the underlying Aave reserve also affect the shares.

### Exits

**Ragequit.** The owner can withdraw a note’s full value in shares without approval, even during a pause. Ragequit reveals the owner, amount, label and the commitment that identifies the transaction that created the note. A full state tree blocks this exit.

**Claim link.** A payment to an unregistered address can only be claimed with the link the payer holds. Until then the funds can neither move nor exit.

**Direct withdrawal.** Anyone can submit a proof to the ETH or USDC router. The proof fixes the recipient. Submitting it yourself requires another client.

### Compliance

The ASP screens each depositor under 0xbow’s due diligence rules. Revoking a deposit’s approval blocks private spending of every note that inherits its label.

### Fees

Deposits pay no vetting fee, though the multisig can [set one](#upgrades-and-governance). The relayer quotes its fee per request and takes it from the sent or withdrawn asset. You accept the fee before sending, and the relayer cannot raise it. The yield shares keep {{yieldFee}} of the Aave yield for 0xbow.

### Anonymity set

A withdrawal reveals the asset and amount. Several notes can fund one withdrawal, so each deposit need only cover its share. Only approved labels qualify. The chart counts all depositors of that asset, including those whose deposits the ASP rejected.
