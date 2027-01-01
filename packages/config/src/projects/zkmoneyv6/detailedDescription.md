zk.money lets you deposit DAI, pay contacts by name and withdraw to Ethereum. Payments on Aztec, a privacy rollup on Ethereum, hide who pays whom and how much.

Every payment, withdrawal and refund needs a zk proof and the signature of a registered enclave, an isolated program on AWS Nitro.

### Flow

1. **Deposit**: You send DAI, USDC or USDT to a deposit address. Anyone can then move (sweep) the funds into the portal, the contract that holds the pooled DAI. Sender and amount are public. Reusing the address links deposits. Aztec credits you with private notes.
2. **Pay**: The wallet reads your contact's Aztec address from the name registry and sends a private transfer. The public sees encrypted notes and the hashes that mark notes as spent. Your contact sees who paid.
3. **Withdraw**: You burn private notes on Aztec. A relayer submits the proven withdrawal on Ethereum, where recipient and amount are public. The same transaction can [pay USDC, USDT or ETH](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L758-L793) instead and add ETH for gas.

### Keys

Accounts sign with a passkey. The wallet creates it in Windows Hello, on a security key or in a syncing manager on its list, such as Apple's, Google's or 1Password's. Without a passkey you lose the account.

### Savings

A second portal holds sUSDS, Sky's savings token. A contract converts DAI into sUSDS shares and deposits them in that portal. Moving out reverses the process. Both amounts are public. Withdrawing the entire position reveals the same share amount again.

A third portal holds steakUSDC, shares of Steakhouse's Prime USDC vault on the lending protocol Morpho.

### ETH

The app only deposits and withdraws ETH, while payments use DAI. By 31 December 2026 the portal for ETH had taken only 33 deposits for a withdrawal to hide among.

### Names

A registered name publishes your Aztec address and keys on Ethereum. ENS-compatible wallets resolve it to a deposit address through a resolver operator. The only operator today is Aztec Labs. It can link deposits to your name.

### Recovery

If Aztec Labs disappears, the desktop app (Desktop) [no longer shows or sends your balance](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#app-without-the-contract-list). Your passkey [can still sign](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-a-registered-passkey). You then need your own Aztec and Ethereum nodes, a saved copy of the [contract list](https://cdn.zk.money/manifest/v6/v6-prod/releases.json), an enclave on an AWS account and your own client. That client can [pay the gas on Aztec](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-independent-fee-options) in Aztec's fee token, Fee Juice. Bridging Fee Juice from Ethereum publicly links the funding transaction to the Aztec account. Save the list now, while the server runs. We started no enclave and [ran no whole withdrawal](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#withdraw-without-aztec-labs).

After a [freeze of the portals](#upgrades-and-governance) you need your own client and an archive node of the old network or [a snapshot](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#refund-v6-notes-after-a-freeze) of it. A refund publishes recipient and amount on Ethereum.

### Fees

A DAI sweep pays {{depositFee}}, an sUSDS sweep {{susdsDepositFee}} and an ETH sweep {{wethDepositFee}}. A sweep that claims a name pays {{registrationSweepFee}}. A name you pick costs [3.75 DAI](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/docs/content/fees.md?plain=1#L8-L13) on top.

A DAI withdrawal pays [0.1 DAI](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/core/src/constants/index.ts#L542) to its relayer and [0.1 DAI](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/core/src/constants/index.ts#L712-L715) toward Aztec fees. Conversions, added ETH, bridging and faster payouts [cost extra](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/docs/content/withdraw.md?plain=1#L57-L66).

### Limits

DAI deposits share {{depositLimit}} of capacity, refilling over {{depositRefillTime}}. sUSDS deposits share {{susdsDepositLimit}}, refilling over {{susdsDepositRefillTime}}. ETH deposits share {{wethDepositLimit}}, refilling over {{wethDepositRefillTime}}.

The contracts cap DAI deposits, payments and withdrawals at {{transactionAmountCap}} each. Desktop stops at [5,000 dollars](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/docs/content/limits.md?plain=1#L20-L23). sUSDS deposits and withdrawals are capped at {{susdsTransactionAmountCap}} each, ETH ones at {{wethTransactionAmountCap}}.
