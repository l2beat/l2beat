You deposit ETH, USDC or USDT and earn yield on Aave. When you send, swap or withdraw, the proof hides which deposit you spent. Deposit and withdrawal addresses, amounts and timing stay public.

0xbow runs the website, the only relayer in the app and the list of deposits that can move privately, the approval list (ASP). It can leave a deposit out or remove it later. A multisig can upgrade every core contract without delay. Aave holds the assets behind the yield shares.

### Architecture

A note is a private record of value in one asset, owned by an Ethereum address. The PoolVault holds all assets, the tree of note hashes and the spent nullifiers. The Keystore records a nullifying key hash, an authorization policy and an X25519 viewing key for each account. The ASPRegistry holds the root of the approval list. Assets enter as yield shares, ppETH, ppUSDC and ppUSDT, which wrap Aave v3 deposits.

### Labels

Each deposit gets a label, a private ID that every note made from those funds inherits. The [approval list](#privacy-approved-list) contains hashes of approved labels and decoys. Your app encrypts the data that links label and deposit to 0xbow's key. A payee also sees the label. The payee can find the first list with its hash and narrow the search to deposits of that time.

### Flow

1. **Register.** Two transactions add your account and your public viewing key to the Keystore.
2. **Deposit.** The router supplies your assets to Aave and deposits the shares. Your address and the amount are public.
3. **Approval.** 0xbow adds the hash of your label to its list on IPFS and posts the root onchain.
4. **Send.** Your proof spends notes and returns change. The payee gets one encrypted note per label. The relayer's fee is public and shows the asset.
5. **Withdraw.** The relayer submits your proof. The router redeems the shares and pays your chosen address, minus the fee.

### Payments

The app takes a payee's viewing key from 0xbow's feed [without checking it](https://github.com/0xbow-io/privacy-pools-website-v2/blob/3a8dd5d548ff88b8ad2282d5f42bd8b29272ea34/services/viewing-key-cache.ts#L276-L312) against the Keystore. With a false key 0xbow could read the payment. Swapping into another asset first gives your funds a new label, which the payee cannot tie to your first deposit.

Payees without an account need a claim link, which the payer holds. Until they use it the funds can neither move nor exit.

### Keys

All keys come from one wallet signature. The app can export it as your account key and sign in with it without a wallet. [Passkey accounts](https://github.com/0xbow-io/privacy-pools-website-v2/blob/3a8dd5d548ff88b8ad2282d5f42bd8b29272ea34/components/sdk-provider.tsx#L4009-L4041) cannot export it. Whoever has your private viewing key can read payments sent to your registered address. After you rotate the revocable key, the old one stays valid for {{rootLiveness}}.

Save the [request backup](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md#check-which-payments-need-a-backup) if you request payment without a registered viewing key or leave “Include my wallet address” unchecked. The account key alone cannot restore those payments.

### App

The rated app is the website's release bundle v1.9.1, loaded by its CID. It contains 0xbow's SDK 1.2.0, which rebuilds byte for byte from its [public source](https://github.com/0xbow-io/privacy-pools-v2-monorepo/tree/c06c4b984da848cf517ee4a3e9b933d3188c06e0).

A notice in the app says that deposits into Aave pools are paused. They have worked again since 30 October 2026.

ETHBEAT does not track the deployments on BNB Chain, Citrea, Optimism, Base, Arbitrum or Robinhood Chain.

### Network

The app reads the chain from public endpoints, PublicNode on Ethereum. You can set your own. It downloads the pool's full event history and the approval list from 0xbow.

With [Nym](https://github.com/0xbow-io/privacy-pools-website-v2/blob/3a8dd5d548ff88b8ad2282d5f42bd8b29272ea34/config/tor.ts#L130-L140) turned on, these requests leave through a mixnet. Only a version check at PublicNode and the download of Nym's client from jsDelivr go out directly. Each release accepts one version of that client. When Nym updates it, the option stops until the next release. Each new browser profile starts without the option and contacts 0xbow directly. NymVPN hides all traffic of the computer from the first request.

### Swaps and yield

A swap into another pool asset withdraws, trades and deposits again in one transaction. LI.FI supplies the trade. The app checks that it contains your deposit data, but [LI.FI can redirect the output](https://github.com/0xbow-io/privacy-pools-v2-monorepo/blob/61fac03acd1fc306164ddc234f7fac4147d04493/packages/core-sdk/src/services/poolSessions/PoolSessionReshield.ts#L1120-L1144). The new deposit needs its own approval.

Each share gains value as yield accrues. A known deposit amount and share count reveal the exchange rate at deposit. Losses in the Aave reserve also affect the shares. The vault also accepts plain ETH, which the app no longer offers for deposits.

### Exits

**Ragequit.** You can withdraw a note's full value in shares without approval, even during a pause. This reveals owner, amount, label and the commitment that identifies the transaction that made the note. A full state tree blocks this exit.

**Direct withdrawal.** Anyone can submit a proof to the vault's routers. The proof fixes the recipient. Submitting it yourself requires another client.

### Fees

Deposits pay no vetting fee today. The relayer quotes a fee per request and takes it from the sent or withdrawn asset. It cannot raise a fee you accepted. The yield shares keep {{yieldFee}} of the Aave yield for 0xbow.

### Anonymity set

A withdrawal reveals asset and amount. Several notes can fund one withdrawal, which means each deposit need only cover its share. Only approved labels qualify. The chart counts all depositors of that asset, including those whose deposits 0xbow rejected.
