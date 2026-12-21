zk.money lets users send DAI privately on Aztec, move it into sUSDS savings and hold ETH. Funds are escrowed on Ethereum. Names, deposits and withdrawals are public.

Every withdrawal and refund needs a zk proof and a signature from a live AWS Nitro enclave (TEE). The enclave decrypts and reads the operations it handles. Aztec Labs controls names, the code of future deposit addresses and the contract lists the released wallets use.

### Architecture

The portal releases funds only after Aztec proves the withdrawal message and one registered enclave signer co-signs it. Stealing escrowed funds requires both layers to fail, while a failure of either breaks privacy.

### Flow

1. **Deposit.** You fund an L1 deposit address called a SIPA, and anyone can sweep it into the portal. USDC is swapped to DAI through Maker's PSM, USDT through Curve. After fees, an Inbox message credits private notes on Aztec. Reusing a SIPA links its deposits.
2. **Pay.** You add a name as a contact, and the wallet reads its Aztec address from the onchain registry and sends a private transfer.
3. **Withdraw.** Aztec proves the withdrawal message, an enclave co-signs it and the portal pays out DAI on Ethereum. A relayer submits it, or the user's own wallet after an hour. A swap escrow can instead pay out USDC, USDT or ETH, and give a fresh recipient ETH for gas.

### Keys

Accounts sign with a passkey. The released wallet creates it only in an admitted synced passkey manager, such as Apple's, Google's or 1Password's, in Windows Hello or on a security key. A deposit address can also carry an operation, signed by the account's current keys, that adds a passkey when the address is swept.

### App

The ratings cover DAI payments, sUSDS savings and ETH holdings in Desktop, which runs local code. Its endpoint settings replace the Aztec node, the frozen v5 network's node, the Ethereum endpoint and the enclave. Outside them, the wallet asks PublicNode's Optimism endpoint whether an Ethereum address is an ether.fi Cash account. It asks for each DAI withdrawal recipient and each address typed into the recipient search or a new contact. Aztec Labs always serves the two unsigned contract lists, and replacing them can redirect future deposits and payments. Another unsigned list turns on withdrawals to other chains through Across. Such a withdrawal's quote sends Across the amount and route, and its status check the [transaction hash](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/wallet-features/src/flows/withdraw/bridgeOutQuote.ts#L278-L291). The wallet reads the payout from that chain's public endpoint, outside the settings. Its account service learns which account is open on every launch.

The hosted wallet reloads code on every visit. Its owner can read viewing keys and request harmful passkey signatures through misleading prompts.

### Savings

Savings hold sUSDS in a second portal with its own L2 token and the same enclaves. A move in withdraws DAI to a deterministic SkyEscrow, which converts it through USDS into sUSDS shares and deposits them into the sUSDS portal. A move out reverses both legs into the DAI portal. Each move publishes its DAI and share amounts, tied by the escrow. Moving a whole position out republishes the share amount it went in with. The wallet moves sUSDS only to and from the user's own DAI balance.

A third portal holds steakUSDC, shares of Steakhouse's Prime USDC vault on Morpho, moved in from DAI through Maker's PSM in one transaction.

### ETH

ETH sent to a deposit address is wrapped and escrowed in a WETH portal with its own L2 token. The app only deposits and withdraws ETH, while payments use DAI. A withdrawal unwraps the WETH and pays ETH to the recipient in one transaction.

### Names

Tags such as l2beat.zk.money publish Aztec addresses and keys on Ethereum.
- **L1 deposits:** ENS-compatible wallets resolve a tag to a deposit address through the recipient's chosen resolver operator. The default is a centralized resolver who can link deposits to their tag.
- **L2 transfers:** wallets read the registered Aztec address when a tag is added as a contact.

Name claims need the domain owner's signature. XMTP, an encrypted offchain messaging network, powers QR-code or link contacts and carries payment requests.

### Resolver

For ENS lookups, the resolver operator derives each deposit address from a secret shared with the recipient. The assessed wallet derives its own deposit addresses privately. The onchain Resolver checks a zk proof on every lookup, which stops the operator from redirecting payments. Users can choose a custom operator for name payments.

### Migration from v5

Balances of the frozen v5 deployment move here through refunds. The wallet refunds v5 notes and deposits not yet claimed on Aztec v5 to a migration contract, which deposits each refund into the v6 portal for the same account. Users can instead withdraw v5 balances to Ethereum.

### Exits

**Refund.** If Aztec Network governance changes its canonical rollup, anyone can freeze the portals, see [upgrades and governance](#upgrades-and-governance). Refunds then publish note or deposit amounts on Ethereum.

### Compliance

The assessed wallet screens withdrawal recipients through Predicate, via zk.money, and stops when screening fails. The relayer screens token movements against OFAC and optionally Predicate, and self-submitted sweeps and withdrawals skip it. Screening happens only in these offchain services.

### Fees and limits

A DAI sweep pays {{depositFee}}, or {{registrationSweepFee}} when claiming a name, an sUSDS sweep {{susdsDepositFee}} and an ETH sweep {{wethDepositFee}}. A drawn name is free, and one the user picks costs {{registrationFee}}. Each ordinary DAI withdrawal pays {{withdrawalFee}} toward Aztec fees, an ETH one [0.00007 ETH](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/core/src/constants/index.ts#L708).

Gas sponsorship needs a registered name or a voucher from a registered account. An empty fee-paying contract, or fees above its allowance, stall the assessed wallet. Modified code can pay with the account's own Fee Juice.

DAI deposits share {{depositLimit}} of capacity, refilling over {{depositRefillTime}}. sUSDS deposits share {{susdsDepositLimit}}, refilling over {{susdsDepositRefillTime}}. ETH deposits share {{wethDepositLimit}}, refilling over {{wethDepositRefillTime}}.

DAI deposits, payments and withdrawals are capped at {{transactionAmountCap}} each. sUSDS deposits and withdrawals are capped at {{susdsTransactionAmountCap}} each, ETH ones at {{wethTransactionAmountCap}}.

### Anonymity set

Deposit addresses come from three generations of factories. The chart traces depositors through the first generation's addresses and counts each address of the later ones as one depositor. Each migration counts as one depositor, since its v5 refund names no funder. Moves out of savings count no depositor, since the mover already holds funds in zk.money.

### Source verification

The [token verification steps](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits. The [enclave build](https://github.com/aztec-labs-eng/zkmoney-public/blob/f90b3f24ad4dbe936070c6abc38bffea047006ba/README.md#reproduce-the-enclave-image) rebuilds the approved image, whose PCR0 hash the TeeRegistry holds.
