You deposit ETH, USDC or USDT and earn yield on Aave. When you send, swap or withdraw, the proof hides which deposit you spent.

0xbow runs the website and the only relayer in the app. As the association set provider (ASP) it also keeps a list of deposits that can move privately, the approved list. Your deposit goes into Aave and the pool holds yield shares for it.

### BN254 risk

0xbow plans a second verifier, an enclave that checks each transaction on its own. It [tells users](https://0xbow.io/blog/pqai-update-privacy-pools-v1-deposits-frozen-v2-migration-live) who want to avoid the risk from BN254 to withdraw to their own wallet until then.

### Architecture

A note is a private record of value in one asset, owned by an Ethereum address. The PoolVault holds all assets and the tree of note hashes (state tree).

### Labels

Each deposit gets a label, a private ID that every note made from those funds inherits. The [approved list](#privacy-approved-list) contains hashes of approved labels and decoys. 0xbow can decrypt which deposit a label belongs to. A payee sees the label and can often infer the deposit from past lists.

### Flow

1. **Register**: Two transactions add your account and your public viewing key to the Keystore.
2. **Deposit**: A router contract supplies your assets to Aave and deposits the shares. Your address and the amount are public.
3. **Approval**: 0xbow [says](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/config/landing-content.tsx#L45) this often takes an hour. The longest wait we measured was [nine days](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md#approval-times).
4. **Send**: Your proof spends notes and returns change. The payee gets one encrypted note per label. The relayer's fee is public and shows the asset.
5. **Withdraw**: The relayer submits your proof. The router redeems the shares and pays your chosen address, minus the fee. A withdrawal reveals asset and amount.

### Payments

The app takes a payee's viewing key from 0xbow's feed [without checking it](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/viewing-key-cache.ts#L288-L324) against the Keystore. With a false key 0xbow could read the payment. Swapping into another asset first gives your funds a new label, which the payee cannot tie to your first deposit.

To pay someone without an account, you send them a claim link. Until they use it, neither of you can move the funds.

### Keys

All keys come from one wallet signature or a passkey. The app exports the signature as your account key, which signs in without a wallet. If you replace the key that authorizes your spends, the old one stays valid for {{rootLiveness}}.

Save the [request backup](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md#payments-that-need-a-backup) if you request payment without a registered viewing key or leave "Include my wallet address" unchecked.

### App

The rated app is the website's release bundle v1.11.0, loaded by its IPFS hash. On privacypools.com you blend in with more visitors, but 0xbow can change the page and take your account key and funds.

The app reads the chain from public endpoints, on Ethereum from PublicNode. You can set your own.

### Swaps and yield

A swap into another pool asset withdraws, trades and deposits again in one transaction. The new deposit needs its own approval.

Losses in the Aave reserve affect the shares.

### Recovery

Keep the downloaded release, your account key and the phrase of the wallet you deposited from. Save your notes again after each deposit.

Without 0xbow's servers a new browser needs your notes backup and an RPC endpoint that serves old logs. Free endpoints often refuse such requests. [A script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md#public-exit-without-0xbow) does the same with the wallet's private key in place of the backup.

For a **direct withdrawal** without the relayer, anyone can submit your proof, which fixes the recipient. This takes [0xbow's SDK](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md#private-withdrawal-without-0xbow) and the last approved list.

### Ragequit

The public exit (**ragequit**) pays out a note's full value in shares without approval, even during a pause. The app then turns the shares into ETH. Everyone sees your address, the amount, the label and the transaction that made the note.

### Fees

Deposits pay no vetting fee today. The yield shares keep {{yieldFee}} of the Aave yield for the multisig.
