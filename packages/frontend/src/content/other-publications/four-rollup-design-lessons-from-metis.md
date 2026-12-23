---
title: "Four rollup design lessons from the Metis incident"
description: "In December 2026, an attacker forged blocks on Metis without stealing any operator key. We use the incident to unpack four core principles for building and integrating with rollups."
publishedOn: "2026-12-22"
authorId: l2beat_research
tag: Research
---

In mid-December 2026, an attacker minted fake tokens on [Metis Andromeda](https://ethbeat.org/scaling/projects/metis) without stealing any operator key. On December 15, six forged blocks minted 25,975 unbacked METIS, nearly half of which was deposited to centralized exchanges or bridged out through a fast bridge. The next morning, the attacker tried to drain roughly 99% of the ETH, stablecoins, and METIS locked in Metis' Ethereum bridge.

Metis halted L2 posting to Ethereum for nearly four days while its Security Council upgraded the bridge contracts to pause withdrawals and block the fraudulent messages. On December 20, Metis ran a network upgrade that wiped the attacker's remaining unmoved balances while keeping the rest of the chain's history. It resumed posting to Ethereum that day and reopened the bridge on December 21.

For the full timeline, see [Metis' incident report](https://www.metis.io/blog/metis-andromeda-security-incident-update) and our [independent forensic breakdown](https://github.com/l2beat/l2beat/pull/14488). Below, we use the incident as a case study for four core lessons in rollup design.

---

## 1. L1 data defines the rollup, and batcher input must never break derivation

A rollup is a deterministic function of data published on Ethereum. Applying the derivation rules to posted sequencer batches and bridge deposit events produces one canonical L2 chain and state root:

- **Data availability by definition:** only data published on Ethereum belongs to the canonical chain. Anything withheld or served only over RPC is not part of it.
- **Valid transitions for any input:** derivation must map any byte stream posted by the batcher to a valid, deterministic state transition, even if a batch is malformed or contains invalid data.

Because Ethereum defines the data and derivation handles any posted batch, a rollup sequencer is never trusted for safety, and in most designs not even for liveness, since users can force transactions through Ethereum if it stops posting. Users rely on it only for fast confirmations and short-term censorship resistance.

Metis forked Optimism's earlier OVM codebase and later the OP Stack's fault-proof system, making OP Stack a direct baseline. In [OP Stack derivation](https://github.com/ethereum-optimism/specs/blob/a372bef1a8be0bfd3a4c7c73ae956a2288696f07/specs/protocol/derivation.md?plain=1#L209-L210), deposits come strictly from [Ethereum's bridge logs](https://github.com/ethereum-optimism/specs/blob/a372bef1a8be0bfd3a4c7c73ae956a2288696f07/specs/protocol/deposits.md?plain=1#L178-L181), and sequencers [cannot embed deposits in batches](https://github.com/ethereum-optimism/optimism/blob/107f14f685e73365880828d383bc8918b7d004ce/op-node/rollup/derive/batches.go#L193-L195). Rollup nodes [discard invalid batches](https://github.com/ethereum-optimism/specs/blob/a372bef1a8be0bfd3a4c7c73ae956a2288696f07/specs/protocol/derivation.md?plain=1#L672-L687) and fall back to deposit-only blocks once the batch submission deadline passes, or [immediately](https://github.com/ethereum-optimism/specs/blob/a372bef1a8be0bfd3a4c7c73ae956a2288696f07/specs/protocol/holocene/derivation.md?plain=1#L206-L208) when a valid batch produces an invalid block. Invalid batches posted by the batcher become a no-op, leaving one defendable state root.

### How forged blobs broke Metis' derivation and fault proofs

Metis' [batch submitter](https://github.com/MetisProtocol/mvm/blob/aec14aec8a8d08a19ce731ee273cb55fd9975547/packages/batch-submitter/src/batch-submitter/tx-batch-submitter-inbox.ts#L528) reads built L2 blocks and posts every transaction, including deposits, into Ethereum blobs. To avoid duplicating L1 data, it [drops each deposit's payload](https://github.com/MetisProtocol/mvm/blob/aec14aec8a8d08a19ce731ee273cb55fd9975547/packages/batch-submitter/src/da/span-batch-tx.ts#L55-L61) and stores only a sequence number so the proof program can fetch the real deposit from Ethereum.

Referencing Ethereum deposits by sequence number is fine as long as a missing deposit is treated as a no-op and forced inclusion prevents censorship. Metis' [derivation code](https://github.com/MetisProtocol/mvm/blob/2224b0935829ac0648f118349feb044da4128fdc/go/op-program/client/program.go#L582-L591) instead requires every deposit index to increment by 1 and match an Ethereum log. Running that deposit-derivation step inside Metis' [fault-proof program](https://github.com/MetisProtocol/mvm/blob/2224b0935829ac0648f118349feb044da4128fdc/go/op-program/client/program.go#L49-L58) on [batch 69,081](https://etherscan.io/tx/0x44564bf0eeec5176c2801c8b7ad064ecdb3481cec6d569340ea4852cfb946dc5) (first mint) or [batch 69,110](https://etherscan.io/tx/0x192fc2156e066f4735889202c9a4a826c81b5e7a788eb42dad9169b4ade350ce) (December 16 drains) fails on the nonexistent deposit before executing any L2 block and exits with the code the dispute game treats as a panic.

In Metis' [dispute game](https://github.com/MetisProtocol/mvm/blob/aec14aec8a8d08a19ce731ee273cb55fd9975547/packages/contracts/contracts/L1/dispute/FaultDisputeGame.sol#L1069-L1081), a panic refutes the disputed root whether right or wrong, so a root survives a challenge only if the program finishes cleanly. With a nonexistent deposit in the blob, the program panics for every state root covering those blocks: once Metis' permissioned game creator opened a game, any challenger could win and no replacement root could be defended.

With a no-op fallback, the chain derived from Ethereum would never have contained the forged mints, whose payloads existed only on Metis' L2 nodes. When the preconfirmed chain includes deposits that L1 derivation rejects, the proper rollup response is to reorganize it back to the L1-derived history. Instead, Metis kept the forged blocks, wiped 13,920.86 METIS directly in client software during its December 20 upgrade with no L1 transaction, and [deleted the fault-proof client](https://github.com/MetisProtocol/mvm/commit/23545532fae0a6e75cf63d4ae572061656ffacbc) from its main branch.

---

## 2. State-root proposers must derive from L1, never from preconfirmations

Every rollup exposes four views of its history:

| View | Source | Definition |
| --- | --- | --- |
| **Preconfirmed** | Sequencer and L2 RPC | Blocks produced by the sequencer before their transaction data is posted to Ethereum |
| **Sequenced** | Ethereum blobs or calldata | L2 blocks derived from transaction batches posted to Ethereum |
| **Proposed** | L1 state-root contract | L2 state roots submitted to Ethereum, still awaiting proof verification or the challenge window |
| **Settled** | Finalized L1 state | L2 state roots finalized on Ethereum after passing proof verification or the challenge window |

A proposer's job is to post the canonical chain's state root on Ethereum. Because **sequenced** L1 batches define that chain, proposers must derive state from confirmed L1 batches. OP Stack's [proposer](https://github.com/ethereum-optimism/optimism/blob/107f14f685e73365880828d383bc8918b7d004ce/op-proposer/proposer/driver.go#L211-L222) uses only L1-derived confirmed or finalized roots, and Arbitrum's [validators](https://github.com/OffchainLabs/nitro/blob/b72783f5a8cccaf59884d78a1b1c1c0a073fa631/staker/block_validator.go#L667-L672) validate batches read from Ethereum's inbox and bind each claim to [that L1 inbox history](https://github.com/OffchainLabs/nitro-contracts/blob/efa8ce397d5c843c6fcf874a759613025a01e96e/src/rollup/RollupCore.sol#L535). Copying roots from a preconfirmed RPC turns L2 forks into corrupted L1 commitments.

### How Metis' proposer jumped between competing L2 forks

Metis' [state-root submitter](https://github.com/MetisProtocol/mvm/blob/aec14aec8a8d08a19ce731ee273cb55fd9975547/packages/batch-submitter/src/batch-submitter/state-batch-submitter.ts#L425-L451) checks which L2 block number the latest L1 batch ends at, then copies roots up to that block number from a live L2 RPC instead of deriving them from the blobs. Metis' validator committee (Themis) co-signs each submission, yet its [validation function](https://github.com/MetisProtocol/themis/blob/b9972a87ef1cb401c9e16a65de3be3ac6cbd9966/mpc/transaction.go#L138-L140) is empty and approves every root without checking it. As in other optimistic rollups, Metis' [state-root contract](https://github.com/MetisProtocol/mvm/blob/aec14aec8a8d08a19ce731ee273cb55fd9975547/packages/contracts/contracts/MVM/MVM_StateCommitmentChain.sol#L450-L480) checks only who submits a batch and where it starts, leaving transition and continuity checks to the fault-proof system.

On December 15, replayed-deposit blocks broadcast over the public peer-to-peer (P2P) network reorganized honest L2 nodes onto the forged-mint chain, while active sequencers ignored peer blocks during their turns and extended private honest forks. Because Metis' batcher and proposer both read live L2 nodes instead of L1 data, they tracked different branches:

- **Mint 1:** minutes after the batcher posted blobs for the forged chain, state-root [batch 49,581](https://etherscan.io/tx/0xf98e1b3dc639145d79a6cb47df7759fdecb4af672d0089c2a99f551bea918d6d) jumped at the first mint's block number onto the honest branch, flipping back in [batch 49,582](https://etherscan.io/tx/0xd64832abef215dcfc3ba5c9ce842e733a3e666886f29402a23657c566c2d3148).
- **Mint 6:** [batches 49,589](https://etherscan.io/tx/0xae3a1d1e3bb4ef66399f920ddf0958b454b18c04a2e74f3fdb8b0e635adb633b) to [49,591](https://etherscan.io/tx/0x27589e606668e39093eefc6e7cc303f4d3b0d3f675d78c15f520044e056498ee) jumped onto another honest branch at the sixth mint, flipping back in [batch 49,592](https://etherscan.io/tx/0x92e62f558215f881e8fdbcc85c25eb0adce8f4706961b133a7b3007a59c0d241).

Because Metis kept the forged-mint chain as canonical, the four "divergent" batches blocked in its [December 18 bridge upgrade](https://etherscan.io/tx/0x6e7692753d2a2ad15fa2d6bebc84f96d535303143c57fbb53cc0d7810fc89897) were actually the **honest-branch** batches without the mints, while the unblocked batches settling a week later include them.

---

## 3. Sequencers are hot keys, so critical integrations should wait for L1

Unlike Security Councils behind cold hardware signers, a sequencer runs on public servers, signs blocks every few seconds with hot keys, and ingests untrusted P2P traffic. A key leak, bad operator, or validation bug can put transactions on the preconfirmed RPC that never reach Ethereum or get reorganized away. On Metis, an attacker abused P2P block import to inject forged deposits without stealing any key. Exchanges, solvers, and fast bridges releasing external value against L2 deposits take direct losses when preconfirmations diverge from L1. Waiting for L1 batch confirmation adds minutes rather than days and removes pure preconfirmation risk.

### What happened to exchanges and bridges that trusted Metis' RPC

Before Metis halted L1 posting on December 16 at 06:17 UTC, its [last posted batch](https://etherscan.io/tx/0xa0768540396d15f88e45e4dd2d7670a3144d71f803a5b35d5ad143160f625c05) ended at December 15 at 18:11 UTC. Comparing attacker exits against that cutoff shows how much value moved purely on preconfirmations:

| Events | L2 time (UTC) | Sweep or payout | Posted to L1 | Delay |
| --- | --- | --- | --- | --- |
| 99 METIS to KuCoin | Dec 15 08:25 | Swept in 15 min | Dec 15 13:57 | 5h 32m |
| 5,000 METIS to XT.com | Dec 15 14:55 | Swept in 10 min | Dec 15 18:53 | 3h 58m |
| 5,496 METIS to KuCoin | Dec 16 03:43 | Swept in 19 min | Dec 20 02:01 | 3d 22h |
| 1,459 METIS to Relay | Dec 16 13:37 | 1.416 ETH in ~11s | Dec 20 03:42 | 3d 14h |

KuCoin's 5,496 METIS deposit landed **1,601 blocks past anything posted to Ethereum** and was swept in 19 minutes. Seven hours after the L1 halt, the attacker swapped 1,459 METIS for WETH on Metis DEXes and bridged it through Relay, which paid out 1.416 ETH on Ethereum within 11 seconds of each swap. Together, **6,955 METIS**, over half the 12,054 METIS that exited, moved on unposted blocks that did not reach Ethereum for nearly four days.

The two December 16 bridge-drain blocks at 02:00 and 02:05 UTC also looked confirmed on Metis' RPC immediately. Because L1 posting halted before they reached Ethereum, Metis had time to [blocklist](https://etherscan.io/tx/0x4aa3e1d74262fa4bd7a5590c7837da83025163cd062968d54f6e635bad20aea0) their 11 withdrawal hashes, plus three later ones, on December 17. Metis posted those drain blocks only on December 20, in [state-root batch 49,610](https://etherscan.io/tx/0x7b42074750155c7828f5ec2273ccbea7087c7fb4c507eea848140463b03305ab), which clears its 7-day challenge window on December 27.

Waiting for L1 confirmation alone would have stopped or delayed those 6,955 METIS in post-cutoff exits by nearly four days, though not the earlier 5,099 METIS whose mints Metis' batcher posted in blobs. Pairing L1 confirmation with Lesson 1's independent L1 derivation handles both cases: waiting pauses intake when posting stalls, and deriving deposits strictly from Ethereum logs rejects forged mints even if a batcher posts them.

---

## 4. Understand a system's silent invariants before changing it

Any complex system rests on **silent invariants**, security assumptions enforced by one layer rather than checked locally in another. When a team modifies one part of the stack without mapping those dependencies, existing tests keep passing while a security boundary quietly breaks. The risk is sharpest when forking an existing codebase like `go-ethereum`, Optimism, or Arbitrum, where the original authors' threat model is rarely written down in the code.

### How 2021 OVM choices became a 2026 Metis exploit

Git history across Metis' repositories and upstream Optimism OVM shows how deliberate choices from Optimism's 2021 single-sequencer model broke as Metis evolved the stack between 2021 and 2025:

| Layer | Original OVM assumption (2021) | What changed in Metis | Resulting exploit primitive |
| --- | --- | --- | --- |
| **Block sealing** | One [public block-signing key](https://github.com/ethereum-optimism/optimism/pull/1032) so locally rebuilt blocks had identical L2 block hashes, safe because P2P block import was off. | Kept the key, [enabled peer discovery](https://github.com/MetisProtocol/mvm/blob/fb43eeffca1b91458ad5f0abb896c03253295df0/ops/envs/geth.env#L34), and opened P2P ports to the internet. | Anyone could seal valid Metis blocks. |
| **Transaction checks** | One transaction per block, so checking the first covered the whole block. | Enabled multi-transaction blocks, yet checked only the first transaction's sequencer signature and accepted [sequencers from the last 15 epochs](https://github.com/MetisProtocol/mvm/blob/0cbf3036eb1534f20de5435d75c5ad3fd9312cfb/l2geth/core/seq_set.go#L110). | Anyone could copy one recent sequencer-signed transaction and append forged transactions behind it. |
| **Deposit checks** | Deposit metadata never crossed P2P, so transaction hashes omitted the L1 sender. | Sent deposit metadata over P2P without including it in the transaction hash, skipped sequencer checks on single-deposit blocks, and [stopped checking whether a deposit index was already used](https://github.com/MetisProtocol/mvm/blob/7834b8ee41463b64e36cb13391c47b999a4aa165/l2geth/eth/handler.go#L213). | Anyone could spoof a deposit's L1 sender or replay old deposits in single-deposit blocks. |
| **Fork choice** | Standard longest-chain rule: whichever valid branch has more blocks wins. | [Reverted](https://github.com/MetisProtocol/mvm/commit/e4ae31fa10f6db6ed1d8fc75ef004b9eeaef6e45) a one-week attempt to block peer reorgs. | Appending replayed-deposit blocks made the attacker's branch longer than the honest chain and forced L2 nodes to reorganize onto it. |

In Optimism's 2021 model, L2 nodes never imported blocks from peers: each rebuilt L2 blocks locally and signed headers with the same public key so explorers saw identical L2 block hashes. Optimism's note *"this key does not have to be kept secret in order to be secure"* ([upstream](https://github.com/ethereum-optimism/optimism/blob/f1631a5f7ddb6eb4a342bfbd7d46233a43412f9b/ops/scripts/geth.sh#L32-L34)) held then, yet stayed verbatim in [Metis' scripts](https://github.com/MetisProtocol/mvm/blob/2446714a20f73ee77e5133626b29b27b07d8c483/ops/scripts/geth.sh#L42-L44) and was paraphrased in its [docs](https://github.com/MetisProtocol/metis-charts/blob/da204e1306368cded745974c14a5881ba12d07c6/docs/config.md#L34) after public P2P opened. Similarly, two days after Metis enabled multi-transaction blocks in April 2024, its [sequencer checks](https://github.com/MetisProtocol/mvm/blob/2a63c8b6714c370620537e102b98d78991d30ed9/l2geth/core/seq_set.go#L75-L130) wrote single-transaction shortcuts into the new code: skipping sequencer checks on single-deposit blocks and verifying only the first transaction (*"check first tx is enough"*).

Combining those four gaps let an attacker copy one sequencer-signed transaction from the last 15 epochs, append forged deposits impersonating Metis' bridge or admin behind it, seal the block with the public key, and pad it with replayed-deposit blocks to win longest-chain fork choice over P2P.

Metis' December patches ([first](https://github.com/MetisProtocol/mvm/commit/699c355823dc46b5e5018441903062de1b51f2a1), [second](https://github.com/MetisProtocol/mvm/commit/0da521c7b56055288c90671357ae531b726f5431), [third](https://github.com/MetisProtocol/mvm/commit/ca02f097c849ae21f6786aa3a19b7c0c66134913)) confirm these gaps: *"Checking only the first transaction left later transactions unchecked"* and *"Transaction hashes omit the L1 sender used to execute deposits."* As of December 22, live blocks still use the same public key, the [15-epoch signer window](https://github.com/MetisProtocol/mvm/blob/2446714a20f73ee77e5133626b29b27b07d8c483/l2geth/core/seq_set.go#L180) remains, and replaying a genuine deposit in a single-deposit block still passes [block validation](https://github.com/MetisProtocol/mvm/blob/2446714a20f73ee77e5133626b29b27b07d8c483/l2geth/rollup/client.go#L406-L435). A peer allowlist is opt-in in the client, though Metis' [deployment templates](https://github.com/MetisProtocol/metis-ansible/commit/e99016e68ce64bf8e098f2f09228cdb2bd65d8d9) enable it since December 20.
