You shield ERC-20 tokens on Starknet, send them privately to other users, use them in DeFi and withdraw to any address. Senders, amounts and which deposit funds which withdrawal stay hidden. Deposits, withdrawals and DeFi calls are public.

Every deposit from a Starknet address needs a signature from the screener, a service that checks the address. A multisig can upgrade the [pool](https://voyager.online/contract/0x040337b1af3c663e86e333bab5a4b28da8d4652a15a69beee2b677776ffe812a) at once.

### Architecture

Your balance is a set of encrypted notes in one pool for all tokens. Spending a note publishes its nullifier, a mark that prevents a second spend. A zero-knowledge proof shows that you own the note without revealing which one it is.

Payments travel over channels. The first payment to a contact opens one and names the recipient. Later payments only add encrypted notes. A recipient must register first, from their own Starknet account.

### Flow

1. **Register**: Your wallet publishes your viewing key, which opens your notes, encrypted to the auditor key. Whoever holds the auditor key can read every user's history.
2. **Deposit**: The screener checks your address for links to crime, sanctions and services that hide the origin of funds. If it refuses, the tokens stay with you. Otherwise the pool creates a note. Address, token and amount are public.
3. **Transfer**: A prover shows that you can spend your notes. By default it is a server behind the gateway of Starknet Holdings, which publishes the wallet Bramble. A paymaster submits the transaction and takes its fee from your notes.
4. **Withdraw**: The pool pays any address. Recipient, token and amount are public. Your own address is published encrypted to the auditor key.

### Shadow accounts

DeFi apps can act for you through a shadow account, a contract that StarkWare's anonymizer contract deploys for one user and one app. The pool sends tokens to it. The anonymizer [runs the app's calls](https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/packages/shadow_account_anonymizer/src/shadow_account_anonymizer.cairo#L323-L346) and returns the results as notes. Anyone with your viewing key can find your shadow accounts.

The [anonymizer](https://voyager.online/contract/0x04f33230dc57855c6e7eabe66dfa0fde82c5458fd0e54827cdb7cb4c474888a7) contract owns every shadow account. Whoever upgrades it can take what the accounts hold.

### Keys

Your Starknet account signs every action. Your viewing key decrypts your notes. The app derives it on the device from a signature of the account key. A spend needs both keys.

You cannot replace a registered viewing key. A leaked one exposes your past and future payments for good.

### App

Bramble is an open-source browser extension from Starknet Holdings. Each GitHub release includes the Chrome Web Store build as a zip. Chrome updates the store version automatically.

### Network

By default Bramble sends your viewing key to Starknet Holdings' gateway. We infer that StarkWare, the developer of Starknet, runs the discovery service that [gets it from there](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-prover.md#the-discovery-service-behind-the-gateway) to find your notes. Each request also carries the same [random ID](https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/docs/OPERATIONS.md?plain=1#L97-L110) , unless you turn off Product analytics. The gateway submits private transactions through the paymaster of the exchange AVNU. Starknet Holdings' explorer Starkscan supplies activity, NFTs and staking.

The settings accept your own Starknet node, discovery service, [prover](https://github.com/starkware-libs/sequencer/tree/2601eb9e4b122e9263332a0bdc236e83cd2df91d/crates/starknet_transaction_prover) and paymaster. StarkWare [recommends](https://github.com/starkware-libs/sequencer/blob/2601eb9e4b122e9263332a0bdc236e83cd2df91d/crates/starknet_transaction_prover/README.md?plain=1#L498-L508) 96 GB of memory for the prover. Ours proved a public transaction on [a PC with 24 GB](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-prover.md). A proof took about 20 seconds. Bramble waits 30. It still uses the gateway when your node fails. It also asks the gateway to sponsor each deposit to your own balance.

### Recovery

Save the recovery phrase. If Starknet Holdings stops, a withdrawal takes your own prover, a discovery service and your own wallet software. We [ran the prover and the discovery service](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-prover.md), and no whole withdrawal this way.

If StarkWare's sequencers stop or leave you out, [no call of yours on Ethereum](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-recovery.md#paths-on-ethereum) gets your funds out.

### Fees

Every pool transaction pays a fixed STRK fee plus gas.
