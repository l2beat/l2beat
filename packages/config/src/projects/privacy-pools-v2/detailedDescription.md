You deposit ETH, USDC or USDT and earn yield on Aave. When you send, swap or withdraw, the proof hides which deposit you spent.

0xbow runs the website and the only relayer in the app. As the association set provider (ASP) it also keeps a list of deposits that can move privately, the approved list. It can leave a deposit out or remove it later. A multisig can upgrade every core contract without delay. Your deposit goes into Aave and the pool holds yield shares for it.

### BN254 risk

Because of the BN254 warning 0xbow ended deposits into [Privacy Pools v1](/privacy/projects/privacy-pools) on 31 December 2026 and offered to move them here. 0xbow plans a second verifier, an enclave that checks each transaction on its own. "It isn't live yet, and until it is the same risk applies to funds in v2", [0xbow writes](https://0xbow.io/blog/pqai-update-privacy-pools-v1-deposits-frozen-v2-migration-live). It tells users who want to avoid this risk to withdraw to their own wallet until then.

### Architecture

A note is a private record of value in one asset, owned by an Ethereum address. The PoolVault holds all assets, the tree of note hashes (state tree) and the marks of spent notes (nullifiers). For each account the Keystore records a public viewing key, a hash of the key behind its nullifiers and the rule for who may spend. The ASPRegistry holds the root of the approved list. Assets enter as yield shares, ppETH, ppUSDC and ppUSDT, which wrap Aave v3 deposits.

### Labels

Each deposit gets a label, a private ID that every note made from those funds inherits. The [approved list](#privacy-approved-list) contains hashes of approved labels and decoys. 0xbow can decrypt which deposit a label belongs to. A payee sees the label and can often infer the deposit from past lists.

### Flow

1. **Register**: Two transactions add your account and your public viewing key to the Keystore.
2. **Deposit**: A router contract supplies your assets to Aave and deposits the shares. Your address and the amount are public.
3. **Approval**: 0xbow adds the hash of your label to its list on IPFS and posts the root onchain. 0xbow [says](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/config/landing-content.tsx#L45) this often takes an hour. The longest wait we measured was [nine days](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md#approval-times).
4. **Send**: Your proof spends notes and returns change. The payee gets one encrypted note per label. The relayer's fee is public and shows the asset.
5. **Withdraw**: The relayer submits your proof. The router redeems the shares and pays your chosen address, minus the fee.

### Payments

The app takes a payee's viewing key from 0xbow's feed [without checking it](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/viewing-key-cache.ts#L288-L324) against the Keystore. With a false key 0xbow could read the payment. Swapping into another asset first gives your funds a new label, which the payee cannot tie to your first deposit.

To pay someone without an account, you send them a claim link. Until they use it, neither of you can move the funds.

### Keys

All keys come from one wallet signature or a passkey. The app exports the signature as your account key, which signs in without a wallet. [Passkey accounts](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/components/sdk-provider.tsx#L4187-L4218) have no such key. A [view-only key](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/view-only-key.ts#L8-L20) shows your balances and all past and future activity but cannot spend. Whoever has your private viewing key can read payments sent to your registered address. If you replace the key that authorizes your spends, the old one stays valid for {{rootLiveness}}.

Save the [request backup](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md#payments-that-need-a-backup) if you request payment without a registered viewing key or leave "Include my wallet address" unchecked. The account key alone cannot restore those payments.

### App

The rated app is the website's release bundle v1.11.0, loaded by its IPFS hash. On privacypools.com you blend in with more visitors, but 0xbow can change the page and take your account key and funds. The bundle contains 0xbow's SDK 1.2.0, built from [public source](https://github.com/0xbow-io/privacy-pools-v2-monorepo/tree/c06c4b984da848cf517ee4a3e9b933d3188c06e0) with a [public patch](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/patches/@privacy-pools-v2%252Fsdk@.%252Fvendor%252Fprivacy-pools-v2-sdk-1.2.0.tgz.patch) that shows swap fees.

The app still shows a notice that deposits into Aave pools are paused. They have worked [since 30 October 2026](https://etherscan.io/tx/0x716f5348bb484a80a407d202bf5dc86e2d9f6d08dc9661120265052db3cd45b5#eventlog).

### Network

The app reads the chain from public endpoints, on Ethereum from PublicNode. You can set your own. It downloads the pool's full event history and the approved list from 0xbow. After a failure it sends a filtered [error report](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/docs/static-releases.md?plain=1#L59-L61) to 0xbow's account at Sentry, unless you turn that off in the menu.

With [Nym](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/config/tor.ts#L130-L140) turned on, these requests leave through a mixnet and no longer show that they come from the downloaded app. How many others use that option is not known. At each load the app still contacts PublicNode directly for a version check and Nym's node directory for a lookup. The first load also downloads Nym's client from the file host jsDelivr. When Nym updates its client, the option stops until the next release. Each new browser profile starts without the option and contacts 0xbow directly. NymVPN hides your IP address from the first request.

### Swaps and yield

A swap into another pool asset withdraws, trades and deposits again in one transaction. The exchange aggregator LI.FI supplies the trade. The app [checks](https://github.com/0xbow-io/privacy-pools-v2-monorepo/blob/c06c4b984da848cf517ee4a3e9b933d3188c06e0/packages/core-sdk/src/utils/SwapExecutorCall.ts#L346-L409) that the new deposit has your target, data and amount and that the trade runs through LI.FI's own contracts. The contract RelaySwaps enforces no minimum output for these swaps. The new deposit needs its own approval.

Each share gains value as yield accrues. Losses in the Aave reserve also affect the shares. The vault also accepts plain ETH, which the app no longer offers for deposits.

### Recovery

Keep the downloaded release, your account key and the phrase of the wallet you deposited from. Save your notes again after each deposit.

Without 0xbow's servers a new browser needs your notes backup and an RPC endpoint that serves old logs. Both free endpoints we tried refused requests. [A script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md#public-exit-without-0xbow) does the same with the wallet's private key in place of the backup.

For a **direct withdrawal** without the relayer, anyone can submit your proof, which fixes the recipient. This takes [0xbow's SDK](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md#private-withdrawal-without-0xbow) and the last approved list.

### Ragequit

The public exit (**ragequit**) pays out a note's full value in shares without approval, even during a pause. The app then turns the shares into ETH. Everyone sees your address, the amount, the label and the transaction that made the note. A full state tree or an upgrade of the vault can close this exit.

### Fees

Deposits pay no vetting fee today. The relayer quotes a fee per request and takes it from the sent or withdrawn asset. It cannot raise a fee you accepted. The yield shares keep {{yieldFee}} of the Aave yield for the multisig.

### Anonymity set

A withdrawal reveals asset and amount. Several notes can fund one withdrawal. Each deposit then covers only part of the amount. Only approved labels qualify. The chart counts all depositors of that asset, including those whose deposits 0xbow rejected.
