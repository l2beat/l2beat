zk.money lets you deposit DAI, pay contacts by name and withdraw to Ethereum. Payments on Aztec hide who pays whom and how much. You can also move DAI into sUSDS savings and hold ETH. Names, deposits and withdrawals are public.

Portals on Ethereum hold the funds. Every withdrawal and refund needs a zk proof and the signature of a registered enclave, an isolated program on AWS Nitro. Aztec Labs controls names and the contract lists that the released wallet uses.

### Architecture

The portal releases funds only after Aztec proves the withdrawal message and one registered enclave signs it. Anyone can submit both to the portal. For a plain DAI withdrawal, the message fixes the recipient and the tip. The caller chooses who receives the tip.

### Flow

1. **Deposit.** You send DAI, USDC or USDT to a deposit address (SIPA). Anyone can sweep it into the portal as DAI. Sender and amount are public. Reusing the address links deposits. Aztec credits you with private notes.
2. **Pay.** The wallet reads your contact's Aztec address from the name registry and sends a private transfer. The public sees encrypted notes and nullifiers. Your contact sees who paid. The enclave reads each payment before it signs.
3. **Withdraw.** You burn private notes on Aztec. A relayer submits the proven withdrawal on Ethereum, which shows recipient and amount. A swap escrow can pay USDC, USDT or ETH instead.

### Keys

Accounts sign with a passkey. The released wallet creates it only in an admitted synced passkey manager, such as Apple's, Google's or 1Password's, in Windows Hello or on a security key. A deposit address can also add a passkey when it is swept, if the account's current keys signed for it. Losing the last passkey can lock you out of your account.

Passkeys are tied to auth.zk.money. Desktop serves that host's permission file itself, which keeps a passkey signing without a public server. We checked this in a [browser test](https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-a-registered-passkey).

### App

Desktop lets you replace the Ethereum endpoint, the Aztec nodes and the enclave. The account service stays with Aztec Labs. It receives your account's key ID when you sign up and every minute while the Accounts or Wallet screen is open. Each withdrawal recipient goes to Aztec Labs' screening proxy. The XMTP messaging network receives the same key ID.

PublicNode's Optimism endpoint receives each DAI withdrawal recipient and each address typed into a recipient search or new contact. The wallet checks there for ether.fi Cash accounts.

### Other routes

A separate unsigned list enables withdrawals through Across. Across receives the amount and route for a quote and the [transaction hash](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/wallet-features/src/flows/withdraw/bridgeOutQuote.ts#L278-L291). The wallet reads the payout through a public endpoint of the destination chain, which the settings cannot change.

Aztec Labs can change the hosted wallet at any visit, read your viewing keys and ask your passkey to sign a different payment.

### Savings

A second portal holds sUSDS and uses the same enclaves. SkyEscrow converts DAI through USDS into sUSDS shares and deposits them in that portal. Moving out reverses the process. Both amounts appear publicly under one escrow address. Withdrawing the entire position reveals the same share amount again. The wallet only moves savings to and from your own DAI balance.

A third portal holds steakUSDC, shares of Steakhouse's Prime USDC vault on Morpho, moved in from DAI through Maker's PSM in one transaction.

### ETH

ETH sent to a deposit address is wrapped and escrowed in a WETH portal with its own L2 token. The app only deposits and withdraws ETH, while payments use DAI. A withdrawal unwraps the WETH and pays ETH to the recipient in one transaction. By 24 December 2026 the portal had 25 deposits, which leaves a withdrawal few others to hide among.

### Names

Tags such as l2beat.zk.money publish Aztec addresses and keys on Ethereum.
- **L1 deposits:** ENS-compatible wallets resolve a tag to a deposit address through the recipient's chosen resolver operator. The default operator is Aztec Labs, which can link deposits to their tag.
- **L2 transfers:** the wallet reads the registered Aztec address when you add a contact and at each visit to the contact list. A changed record replaces the saved address.

Name claims need the domain owner's signature. XMTP, an encrypted offchain messaging network, powers QR-code or link contacts and carries payment requests.

### Resolver

For ENS lookups, the resolver operator derives each deposit address from a secret shared with the recipient. The assessed wallet derives its own deposit addresses privately. The onchain Resolver checks a zk proof on every lookup, which stops the operator from redirecting payments. You can choose another operator for payments to your name.

### Migration from v5

Balances of the frozen v5 deployment move here through refunds. The wallet directs refunds of v5 notes and unclaimed deposits to a migration contract. It deposits each refund into the v6 portal for the same account. You can instead withdraw v5 balances to Ethereum.

### Exits

**Delayed withdrawal.** For a plain DAI payout, Desktop offers manual submission after [an hour waiting for Ethereum settlement](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/front-core/src/core/services/bridge/withdrawalPhases.ts#L61-L121). You need ETH for gas and a registered enclave's signature.

**Refund.** If Aztec governance moves the network to a new version, anyone can freeze the portals, see [upgrades and governance](#upgrades-and-governance). Refunds then publish recipient and amount on Ethereum, and also need an enclave's signature.

### Fees

A DAI sweep pays {{depositFee}}, or {{registrationSweepFee}} when claiming a name, an sUSDS sweep {{susdsDepositFee}} and an ETH sweep {{wethDepositFee}}. A drawn name is free, and one the user picks costs {{registrationFee}}. Each ordinary DAI withdrawal pays {{withdrawalFee}} toward Aztec fees, an ETH one [0.00007 ETH](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/core/src/constants/index.ts#L708).

Gas sponsorship requires a registered name or a voucher from a registered account. Desktop stalls if the sponsor runs out of funds or fees exceed its allowance. A different client can [pay directly](https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-independent-fee-options) in Aztec's fee token, Fee Juice. Bridging Fee Juice from Ethereum publicly links the funding transaction to the Aztec account.

### Limits

DAI deposits share {{depositLimit}} of capacity, refilling over {{depositRefillTime}}. sUSDS deposits share {{susdsDepositLimit}}, refilling over {{susdsDepositRefillTime}}. ETH deposits share {{wethDepositLimit}}, refilling over {{wethDepositRefillTime}}.

DAI deposits, payments and withdrawals are capped at {{transactionAmountCap}} each. sUSDS deposits and withdrawals are capped at {{susdsTransactionAmountCap}} each, ETH ones at {{wethTransactionAmountCap}}.

### Anonymity set

The chart and the rating count differently. The rating [traces each deposit to its funder](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-anonymity.md) and leaves out migrations from v5, which name none.

Deposit addresses come from three generations of factories. The chart traces depositors through the first generation's addresses and counts each address of the later ones as one depositor. It also counts each migration as one depositor. Moves out of savings count none, because the mover already holds funds in zk.money.

### Source verification

The [token verification steps](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits. The [enclave build](https://github.com/aztec-labs-eng/zkmoney-public/blob/f90b3f24ad4dbe936070c6abc38bffea047006ba/README.md#reproduce-the-enclave-image) rebuilds the approved image, whose PCR0 hash the TeeRegistry holds. The Desktop release [rebuilds from its own workflow](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/.github/workflows/release-web-wallet-desktop.yml), the v5 recovery client included.
