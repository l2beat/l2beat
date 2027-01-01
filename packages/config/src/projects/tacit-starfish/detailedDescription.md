Tacit Starfish lets you deposit ETH, TAC, DAI or wstETH into a private balance, pay other users and withdraw to any Ethereum address. Payer, payee and amount stay hidden inside the chain. No withdrawal shows which deposit paid it.

Ethereum accepts a block only with two validity proofs and all data needed to rebuild the chain.

### Architecture

A note is a private record of shares in one asset's pool. Only a hash of it is published. Spending a note publishes its nullifier. It marks the note as spent without naming it.

A leader collects payments into a block and proves it twice, with the Ziren and the SP1 proof system.

Whoever locks TAC gets a seat. Seat holders take turns as leader.

### Flow

1. **Open an account**: The app makes 24 random words, which are your account. Nothing goes onchain.
2. **Deposit**: Your wallet sends the asset to the chain contract. The sender, the token and the amount are public.
3. **Receive**: You give the payer your Tacit V2 address, a long text from the Receive tab.
4. **Send**: The app proves the payment on your device and hands it to the leader. The block publishes note hashes, nullifiers, encrypted memos and the new pool totals.
5. **Withdraw**: A payment names an Ethereum address and an amount. Recipient, token and amount are public. The withdrawal hides only among depositors of that token.

### Keys

Whoever has the words controls the funds.

An account can also come from a wallet signature over a fixed message. Any site can request the same signature and control the account with it.

### App

The reference app, tacit.wei, is one HTML file stored as code of the TacitV2Page8244 contract. Your own Ethereum node can [return the same bytes](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-starfish/verificationSteps-network.md#two-copies-of-one-file).

### Network

Payments, fee quotes and address lookups go to the leaders you switch on, by default only Tacit's. Tacit's forwarders pass these requests on in sealed form. A forwarder sees your IP address and the leader sees the request. Tacit runs both.

### Recovery

Save the 24 words. The page is stored on Ethereum.

Without a leader, post the payment to Ethereum yourself. Someone with a large server must then build the block that includes it. The app offers this under "Skip leaders". It costs 0.001 to 0.01 ETH plus gas. It shows the sending wallet and a withdrawal's recipient and amount. After an hour the next block has to include it in queue order. If blocks stood still for 7 days, the next one may skip it. You then post it again.

### Closing the chain

If a posted payment waits 30 days, or up to a year behind a full queue, anyone can close the chain for good. You then withdraw each note from the contract, in the page under Emergency exit. This takes a day and an Ethereum node that serves old logs. This exit publishes two keys that link all your payments. [Both ways out ran](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-starfish/verificationSteps-recovery.md) on a fork without Tacit's servers, the posted payment without real block proofs.

### Fees

Each payment leaves a base fee in the asset's pool and pays the leader a tip that follows the gas price. A withdrawal also leaves 0.1% in the pool.
