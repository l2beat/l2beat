Generated with discovered.json: 0x5850077e7566d2c3b8616b3c7ca8014c679857f7

# Diff at Fri, 18 Dec 2026 18:30:43 GMT:

- id: 5b5a4479
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@5898246caa8a70a5bff619959941d15a0ca33de7 block: 1767796662
- current timestamp: 1797618578

## Description

On December 16, 2026, Metis announced a "chain reorganization" and said it had suspended its bridge with no loss of user funds ([report](https://www.tokenpost.com/news/technology/76561)). On Ethereum, the canonical messenger kept relaying withdrawals until December 17 at 12:11 UTC. As of December 19, Metis has not published an engineering post-mortem or the source code for its emergency L1 upgrades, though it pushed an unmerged `l2geth` patch branch (`fix-enqueue-check`) on December 16 that confirms the underlying bug. This note summarizes the root cause and timeline in plain English, outlines the remaining third-party interpretations, and lists the exact onchain evidence below.

### How the exploit worked

Normally, L1-to-L2 transactions on Metis originate in Ethereum's deposit queue (`CanonicalTransactionChain`). Between December 12 and 16, an external actor built competing Metis blocks outside Metis's sequencers containing forged L1-to-L2 transactions and forced honest nodes to accept them over P2P. Three design gaps in pre-fix `l2geth` made this possible without compromising a single sequencer operator:

- **Public block-sealing key.** Every Metis Andromeda block is Clique-sealed at difficulty 2 by a single address whose private key Metis published in its own deployment repositories, with documentation describing it as an internal signing key that did not need to be kept secret.
- **First-transaction-only validation.** Pre-fix `l2geth` verified only the *first* transaction (`tx[0]`) of an incoming P2P block, accepted single-deposit blocks without any sequencer check, and checked deposits only by transaction hash, which omits the `l1TxOrigin` field that execution uses as `msg.sender`.
- **Longest-chain fork choice.** At equal difficulty per block, `l2geth` follows the highest total difficulty, so a longer valid branch reorganizes honest nodes onto it.

To forge a block, the actor copied a legitimately signed `tx[0]` from an honest block, appended forged L1-origin transactions behind it (spoofing Metis's bridge or MPC multisig as `l1TxOrigin`), sealed the block with the public Clique key, and padded the chain behind it with single-deposit filler blocks replaying a harmless old deposit. Because single-deposit blocks skipped sequencer checks, the attacker's branch outpaced the honest chain and reorged Metis's nodes onto it. Metis's unmerged December 16 `fix-enqueue-check` branch patches these exact checks from block 23,530,029 onward (validating every deposit on P2P import, verifying every sequencer signature, checking each deposit's `l1TxOrigin` against the DTL indexer, and checking MPC signatures on emergency rotations), though no public commit rotates the sealing key.

### What happened

- **December 7 and 12 (contract probing and first forged block).** On December 7, the address that later ran the December 16 drain probed Metis's bridge contracts with reverting calls. On December 12, that same address executed the earliest confirmed forged block, appending an empty L1-origin test transaction after an honest `tx[0]` and incrementing its own L2 nonce. Immediately afterward, six old May 2024 deposits that had never reached L2 were delivered by what appears to be stock `l2geth` re-syncing its deposit queue.
- **December 15 (six forged mints and filler-block reorgs).** Six externally built blocks minted 25,975 unbacked METIS in escalating steps (from 100 up to 10,000 METIS) across three recipients. Behind each mint, the attacker appended single-deposit filler blocks replaying a reverting December 8 deposit to win fork choice. In the first three mints, the attacker appended 90 filler blocks each time, leaving the chain idle until Metis's consensus layer timed out after three minutes without head growth and forced an emergency sequencer rotation. Starting at the fourth mint, the attacker padded all the way to the end of the current sequencer turn (over a thousand filler blocks each) and included a forged schedule update (spoofing the MPC multisig) to assign the next sequencer turn in advance so block production resumed without triggering a rotation. All filler blocks carried the mint block's timestamp, so the 4-to-53-minute timestamp freezes were idle gaps waiting for the next honest block rather than a sequencer stuck in a loop. Most of the forged METIS moved before anything halted: roughly 5,600 went to an address resembling an exchange deposit collector, 5,000 moved down a wallet chain, ~13,900 stayed in first-hop wallets, and 1,459 was later sold on Metis DEXes for 1.424 WETH and bridged out through Relay. Real assets left Metis DEX liquidity providers for unbacked METIS, contradicting Metis's "no loss" statement.
- **December 16 (full-scale drain attempt and L1 halt).** At 02:00 UTC, the attacker used the same forged-block method to try to empty ~99% of Ethereum's canonical bridge escrow (~407 ETH, $3.89M USDC, $1.32M USDT, $196k DAI, 0.48 WBTC, and 6.46M METIS). They ran two waves five minutes apart: first minting and immediately withdrawing through the standard bridge (keeping L2 token supplies flat), then bypassing the bridge altogether to write withdrawal records straight into the L2 message passer (emitting zero events) followed by 12 filler blocks replaying their own earlier deposit with a spoofed sender. Four hours later, Metis stopped posting transaction blobs and state roots to Ethereum before any December 16 blocks reached L1, so none of the drain withdrawals can be relayed.
- **December 17 to 18 (Security Council upgrades).** Metis's L1 messenger had no working pause button because its owner was the zero address, so withdrawals kept relaying until December 17 at 12:11 UTC. Over two days, the Security Council pushed three unverified messenger upgrades: pausing deposits and relays, adding a recipient blocklist and blocking the 14 affected withdrawal messages, and blocking the four divergent December 15 state-root batches.

### Four views of Metis

- **Preconfirmed (Metis RPC and explorer):** contains the December 12 probe, all six December 15 mints, three forged schedule updates, 6,568 attacker-built filler blocks, both December 16 drain waves, 12 spoofed-sender filler blocks, and three small follow-up withdrawals.
- **Sequenced (L1 EIP-4844 blobs):** matches preconfirmed blocks across the full December 15 window (though Metis's blob format zeroes deposit calldata), then halts before any December 16 blocks reach Ethereum.
- **Proposed (L1 `StateCommitmentChain`):** four December 15 batches diverge onto a competing branch at the first and last mint, while surrounding batches match preconfirmed blocks. Halts at the same pre-December-16 block as the sequenced chain.
- **Settled (past the 7-day challenge window):** none of the December 15 batches have settled yet. The four divergent batches are blocked, while the matching batches clear 7 days on December 22 to 23 unblocked (nothing can be relayed while the messenger stays paused). December 16 blocks were never proposed and cannot settle.

### Plausible interpretations

While the `l2geth` exploit mechanism is verified in code and onchain block fingerprints, Metis has not released an official post-mortem. The three points below remain third-party interpretations grounded in `MetisProtocol/mvm` and onchain evidence.

- **Why the proposed state roots disagreed and switched branches.** State is cumulative, so a node deriving purely from Ethereum would diverge at the first forged mint and stay diverged. Instead, the proposed roots diverged at the first mint, jumped back to the preconfirmed chain on the very next batch, matched for several batches (including the first 620 blocks of batch 49589), and diverged again at the sixth mint before jumping back once more. This matches competing branches circulating across L2 nodes while the attacker's filler blocks reorged the network: honest nodes briefly extended a branch without the forged mints before adopting the longer attacker branch. Because `StateCommitmentChain.appendStateBatchByChainId` never verifies batch-to-batch `lastBatchBlockHash` continuity, it silently accepted alternating branches from Metis's single MPC proposer. This branch conflict is the clearest onchain match for the "chain reorganization" Metis reported.
- **Why the December 16 actor targeted the canonical bridge instead of fast bridges or DEXes.** Almost all real L1 backing sits in `L1StandardBridge` (~$6M+ of ETH and stablecoins plus 6.46M METIS). Metis's onchain DEX and checked bridge pools are orders of magnitude smaller: tens of thousands of dollars per pool, and roughly 1.15 WETH in `RelayDepository` with zero stablecoins. Selling just 1,459 METIS (1.424 WETH) via Relay took five multi-hop DEX trades. Centralized exchanges offered an alternative exit for smaller amounts (consistent with ~5,600 forged METIS sent to an exchange-like collector before the halt), but large unbacked deposits risk freezes. Targeting the canonical bridge was the only path to the full escrow, and Metis's L1 defenses had visible gaps: fraud proofs are permissioned, the messenger had no working pause without a Security Council upgrade, and December 15 state roots had been proposed uninterrupted for ~11.5 hours before the drain.
- **Why the attacker switched to forged schedule updates at the fourth mint.** In mint 1, calling `commitEpoch` was impossible because the next turn (epoch 4305) was already scheduled. In mints 2 and 3, padding with 90 filler blocks left the chain stalled until Themis timed out after three minutes and issued a `RecommitEpoch` rotation. Starting at mint 4, padding all the way to the end of the current turn without scheduling the next sequencer would leave the next block with no assigned signer and halt block production. Including a forged `commitEpoch` let the newly scheduled sequencer pick up smoothly at the epoch boundary with no rotation triggered.

### Onchain evidence reference

- **Early probing and earliest forged block (2026-12-07 and 2026-12-12):** On December 7 (block 23,499,832), `eth:0x52425e1d32eF1e2282e2DC9cdfa5f6EAaA733fB0` sent one reverting `m.USDC.mint()` call and six reverting `L2StandardBridge.withdrawTo()` calls (0.5 METIS each). On December 12 at 01:39:03 UTC (block 23,512,238), `tx[0]` was a real transaction signed by `0x36f1…`, and `tx[1]` was a forged L1-origin transaction (`queueIndex = 0`, `l1TxOrigin = 0x52425e1d…`, `to = 0x0000…cafe`, empty data, `l1BlockNumber = 26,607,616`, `l1Timestamp = 1`), incrementing `0x52425e1d…`'s L2 nonce from 8 to 9. Blocks 23,512,239-23,512,244 then delivered six previously undelivered May 2024 deposits (queue indices 37017, 37541, 37542, 37604, 37882, and 38081, including 9.99 WETH and 0.035 WETH), followed by a `RecommitEpoch` at block 23,512,245.
- **Block fingerprints and `l2geth` patch commits:** Across all 9,901 blocks from 23,520,400 to 23,530,300, 3,313 normal blocks carry the stock `geth 1.9.10 / go1.15.13 / linux` header vanity and match each tx's `l1Timestamp` to block time. All six December 15 mint blocks and all 6,568 `41899` filler blocks carry 32 zero bytes in header vanity (which stock `l2geth` cannot emit), and the filler blocks retain the December 8 `l1Timestamp`. December 16 forged blocks (`23,529,878`, `23,529,900`, and 12 `0x…c0de` filler blocks) carry normal vanity but unnormalized metadata (invented `index`, round `l1BlockNumber = 26,640,000` and `l1Timestamp = 1797385000`, and copied `tx[0]` timestamps in `23,529,900` later than the block's own timestamp). Pre-fix `MetisProtocol/mvm` (`develop` at `aec14aec`) validates only `tx[0]` on P2P import (`l2geth/eth/handler.go`), accepts single-deposit blocks without signer checks (`l2geth/core/seq_set.go`), excludes `l1TxOrigin` from transaction hashes (`core/types/transaction.go`), and selects the longest branch by total difficulty (`core/blockchain.go`). Every block is Clique-sealed at difficulty 2 by `0x00000398232E2064F896018496b4b44b3D62751F`. Metis's unmerged `fix-enqueue-check` branch (`699c3558`, `0da521c7`, `ca02f097`, Dec 16) enforces full deposit and sequencer checks, `l1TxOrigin` matching against DTL, and MPC-signed recommits from Andromeda block 23,530,029 (Dec 16 03:28:36 UTC).
- **December 15 forged mints (08:04-15:27 UTC):** Preconfirmed blocks [23,520,500](https://andromeda-explorer.metis.io/block/23520500), 23,520,659, 23,520,772, 23,521,309, 23,525,285, and 23,526,703 each carried `tx[0]` copied from an honest block (signed by the scheduled epoch signer: `0xaff6…`, `0x36f1…`, `0x6520…`, `0xa233…`, `0xec05…`, and `0xeca7…`) followed by a forged `queueIndex = 1` tx with `l1TxOrigin = 0x4200…0010` (`L2StandardBridge`), minting 100, 100, 2,775, 3,000, 10,000, and 10,000 METIS (25,975 total) to `metis-andromeda:0x13a752671ede4e85164d9935641644c24cf5d802`, `metis-andromeda:0xe4caecc10a3a1f0c5526570ef05463624b61f8d0`, and `metis-andromeda:0x8e7c1e1f2e9e3dde473034d4cb0480987d3954da`. Blocks 23,521,309, 23,525,285, and 23,526,703 also carried forged `queueIndex = 2` `commitEpoch` calls (origin `0x1A9d…2914`, scheduling epochs 4317-4319 and incrementing the MPC's L2 nonce 4686->4689).
- **December 15 filler blocks, epoch churn, and Dec 15/16 link:** Behind each mint, the attacker appended single-tx filler blocks replaying the reverting December 8 deposit `queueIndex = 41899` (30,643 gas each): 23,520,501-23,520,590 (90), 23,520,660-23,520,749 (90), 23,520,773-23,520,862 (90, followed by two normal `0x6520…` blocks 23,520,863-23,520,864 before recommit 23,520,865), 23,521,310-23,525,031 (3,722), 23,525,286-23,526,531 (1,246), and 23,526,704-23,528,033 (1,330), totaling 6,568 blocks with idle gaps of 4.5, 15, 17, 39, 4, and 53 minutes before the next normal block, alongside 12 `RecommitEpoch` rotations (08:08-11:56 UTC). In addition to the December 12 forged block, `0x52425e1d…` sent 20 self-transfers of `0.001 METIS` in block 23,520,767 (five blocks before mint 3) and 102 more leading into the December 16 drain.
- **Forged METIS flows:** ~13.9k METIS remains in first-hop EOAs (2,775 untouched in `0xe4ca…f8d0`). From `0x13a7…` and `0x8e7c…`, 99 and 5,496 METIS went to `metis-andromeda:0xc519c75c…db1d5` (nonce 36,881, collecting sweeps from single-use addresses). Another 5,000 METIS moved to `0xdb3ded77…` (4,200 forwarded Dec 16 07:38 UTC). Between 13:37 and 13:41 UTC on Dec 16, `0x8e7c…` sold 1,459 METIS for 1.424 WETH across Metis DEXes into `RelayDepository` (`metis-andromeda:0x59916DA825D2D2eC1BF878D71c88826F6633ecca`) in five transactions ([tx 1](https://andromeda-explorer.metis.io/tx/0xed889db0d45a0318d669cf1c8774965b45933212b6c8e930a91da68c087bddb5), [tx 2](https://andromeda-explorer.metis.io/tx/0xda569a0650fed0b2e7b356e06fc554421b24f523fd65a0160cfcb90e1a3afd19), [tx 3](https://andromeda-explorer.metis.io/tx/0x158e9b29da097de6589db99379bbb5e3ffe9ac35d521e59a46a5594a04b392b7), [tx 4](https://andromeda-explorer.metis.io/tx/0x2b842756ded3eaf422f0a372fbb044dfd947cad98c61868b1688935ba9f502cf), [tx 5](https://andromeda-explorer.metis.io/tx/0xf97dede2afff6924f3418b8cfdf8773b40c505c3984bdcc22d727f23be6d2cb1), plus one revert).
- **Sequenced chain (batches 69081-69108):** Blobs from `eth:0xaE4d46bD9117Cb017C5185844699c51107cB28a9` to `eth:0xFf00000000000000000000000000000000001088` with commitments from `eth:0x1A9da0aedA630dDf2748a453BF6d92560762D914` (e.g. batch 69081: [commitment](https://etherscan.io/tx/0x44564bf0eeec5176c2801c8b7ad064ecdb3481cec6d569340ea4852cfb946dc5), [blobs](https://etherscan.io/tx/0x48f2c669930f05963737920203d8db5471acd7f85693f0abb4b628f60bd463ba)). All 8,070 blocks (23,520,399-23,528,468) match preconfirmed blocks on tx count, order, `to`, nonce, gas, timestamps, `parentCheck`, sequencer signatures, and `l1TxOrigin`. `SpanBatchLegacyTxData.enqueue()` zeroes `enqueue` data, value, and gasPrice. Public DTL code maps `txNonces` (0-5 for mints, 4686-4688 for epoch commits) to old 2021 CTC entries, though public DTL also has an index offset so live nodes may differ.
- **Proposed chain (SCC `eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6`, MPC sender `eth:0xf3ceb4c2…9040`):** Four batches diverge from preconfirmed roots at blocks 23,520,500 (700 roots, `lastBatchBlockHash` `0x8eac02d2…` vs. `0xb057149b…`) and 23,526,703 (148, 177, and 160 roots):
  - Batch 49581 ([tx](https://etherscan.io/tx/0xf98e1b3dc639145d79a6cb47df7759fdecb4af672d0089c2a99f551bea918d6d)): posted `0xa597c45b…`, preconfirmed `0xd85cdb9c…`
  - Batch 49589 ([tx](https://etherscan.io/tx/0xae3a1d1e3bb4ef66399f920ddf0958b454b18c04a2e74f3fdb8b0e635adb633b)): posted `0x66c6a39b…`, preconfirmed `0x8e0c8f4d…`
  - Batch 49590 ([tx](https://etherscan.io/tx/0x95a5783446689b6420ec1744918531618804ca35fb7769b9e99da315996938aa)): posted `0x476e5755…`, preconfirmed `0x6218f175…`
  - Batch 49591 ([tx](https://etherscan.io/tx/0x27589e606668e39093eefc6e7cc303f4d3b0d3f675d78c15f520044e056498ee)): posted `0x1d0c44d8…`, preconfirmed `0xffa7ec86…`
  Batches 49582-49588 (containing mints 4-5, roots reflecting mints 1-5) and 49592-49608 (containing no mint blocks, roots reflecting all 6) match preconfirmed blocks completely and clear the 7-day `FRAUD_PROOF_WINDOW` between 2026-12-22 14:32 UTC and 2026-12-23 06:24 UTC.
- **December 16 drain waves and L1 halt:** At 01:46 UTC, `eth:0x52425e1d…` made a real 0.0001 ETH deposit (`queueIndex = 41906`, [tx](https://etherscan.io/tx/0xe42818f2aab562edb684e4d4b99734e975acfa79bef5c923f37cc66538811830)). Block [23,529,878](https://andromeda-explorer.metis.io/block/23529878) (02:00 UTC) ran 12 forged queue txs with `queueIndex` 41907-41918 while L1's queue still ended at 41906 (real deposits 41907-41910 arrived from 03:25 UTC): six minted 405.1 ETH, 3,857,966 USDC, 1,305,048 USDT, 194,703 DAI, 3,037.86 BUSD, and 0.4786 WBTC to `0x52425e1d…`, and six immediately withdrew all of it. Block 23,529,900 (02:05 UTC) ran 5 forged `OVM_L2ToL1MessagePasser.passMessageToL1()` calls (`queueIndex = 1`, origin `0x4200…0007`) recording withdrawals of 6,391,382 METIS, 3,838,874 USDC, 1,304,430 USDT, 193,725 DAI, and 403.07 ETH to `eth:0xFc3b99420f503B6BEeABc0BC33A37F6083f6C6E4`, followed by 12 filler blocks (23,529,901-23,529,912) replaying deposit 41906 with `l1TxOrigin` swapped to `0x…c0de`. At 05:38 UTC, `0x52425e1d…` swept 2.88 METIS to `eth:0xA6f18e1A384787E6Af44988031bdB26E256671CB`, which made 5 reverting attempts (15.03-16.34 METIS) before 3 successful 0.45 METIS withdrawals in blocks 23,530,214-23,530,215. Both L1 chains halted at block 23,528,468 (timestamped 2026-12-15 18:11 UTC): last sequenced batch at 06:17 UTC ([tx](https://etherscan.io/tx/0xa0768540396d15f88e45e4dd2d7670a3144d71f803a5b35d5ad143160f625c05)), last proposed batch at 06:24 UTC ([tx](https://etherscan.io/tx/0x815427022f5ad8ebcc26dbbaa65233c127b8afaf69de7c496825399ce6bcce48)).
- **Metis pools vs. L1 escrow:** `L1StandardBridge` holds ~407.1 ETH, 3.89M USDC, 1.32M USDT, 196k DAI, 0.48 WBTC, and 6.46M METIS. Checked Metis pools: Netswap `WETH/m.USDC` (`0xF598…`) holds 20.68 WETH and 32.5k `m.USDC`, `m.USDT/m.USDC` (`0x1caD…`) holds 44.5k each, Stargate `m.USDT` (`0x2b60…`) holds 36.2k `m.USDT`, and `RelayDepository` holds 1.15 WETH and zero stables or METIS. Even the largest single holder contracts hold only 36.38 WETH, 131k `m.USDC`, and 415k `m.USDT` (the last two are Gnosis Safes).

### Security Council response and reconstructed source

The Security Council upgraded `L1CrossDomainMessenger` three times through `Lib_AddressManager`. Metis has not published the source code. The source verified on Etherscan ([0x1726…6F86](https://etherscan.io/address/0x1726ddeB41a42E771E716c92a99849d25E156F86#code), [0x891f…75aF](https://etherscan.io/address/0x891f3a15e880f757385575c4703890b04eB475aF#code), [0x7339…3D6D](https://etherscan.io/address/0x73391Ec13027A2694fa0f25576BAEE3fEc243D6D#code)) and as a partial match on Sourcify ([0x1726…6F86](https://repo.sourcify.dev/1/0x1726ddeB41a42E771E716c92a99849d25E156F86), [0x891f…75aF](https://repo.sourcify.dev/1/0x891f3a15e880f757385575c4703890b04eB475aF), [0x7339…3D6D](https://repo.sourcify.dev/1/0x73391Ec13027A2694fa0f25576BAEE3fEc243D6D)) is a third-party reconstruction built from the previous implementation plus the changes below, recompiling to the exact deployed runtime and creation bytecode aside from the metadata hash.

- **2026-12-17 12:11 UTC (`eth:0x1726ddeB41a42E771E716c92a99849d25E156F86`):** Sets `paused()` to true from the upgrade until `unpause()` is called. While paused, `L1StandardBridge` deposits revert with `"Messenger: deposits paused"` and relays revert with `"Pausable: paused"`. Moves `pause()` and `unpause()` from `owner()` (the zero address) to the `Lib_AddressManager` owner, the Metis Security Council (`pauseAuthority`).
- **2026-12-17 16:37 UTC (`eth:0x891f3a15e880f757385575c4703890b04eB475aF`):** Grants the `Lib_AddressManager` owner power to block or unblock withdrawal recipients on `L1StandardBridge` (`recipientBlockAuthority`, `blockedWithdrawalRecipients`). The upgrade transaction ([tx](https://etherscan.io/tx/0x4aa3e1d74262fa4bd7a5590c7837da83025163cd062968d54f6e635bad20aea0)) blocks `eth:0x52425e1d…` as a recipient and, through a single-purpose function accepting only this exact list, blocks 14 messages (`blockedMessages`): the 11 Dec 16 drain withdrawals plus the 3 later withdrawals by `eth:0xA6f18e1A…`. Because `owner()` remains the zero address, only another upgrade can unblock those messages.
- **2026-12-18 10:12 UTC (`eth:0x73391Ec13027A2694fa0f25576BAEE3fEc243D6D`):** Rejects withdrawals proven against the four divergent SCC batches (49581 and 49589-49591) with `"Messenger: blocked SCC batch"`.

Simulated calls confirm that deposits now revert with `"Messenger: deposits paused"` and replaying the last relay (2026-12-17 09:33 UTC) reverts with `"Pausable: paused"`. The upgrades add no mechanism to move escrowed funds, though the Security Council can still replace the messenger implementation at any time through `Lib_AddressManager`.

## Watched changes

```diff
    contract L1CrossDomainMessenger (eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff) [N/A] {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1.
      template:
-        "metis/L1CrossDomainMessenger"
      sourceHashes.1:
-        "0x6279aa3caf7d747212980426ebaf59b7d4ea2e7897c8f89a1651d18ff669c845"
+        "0xdbd7addc44afdd81a7e86072d6266f066c6d9ea7d38d0babc87064e0cfa7183b"
      values.$bytecodeAddresses.0:
+        "eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
      values.$bytecodeAddresses.1:
+        "eth:0x10739F09f6e62689c0aA8A1878816de9e166d6f9"
      values.$bytecodeAddresses.3:
+        "eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
      values.$bytecodeAddresses.5:
+        "eth:0x4200000000000000000000000000000000000010"
      values.$bytecodeAddresses.6:
+        "eth:0x52425e1d32eF1e2282e2DC9cdfa5f6EAaA733fB0"
      values.$bytecodeAddresses.7:
+        "eth:0x891f3a15e880f757385575c4703890b04eB475aF"
      values.$bytecodeAddresses.8:
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      values.$bytecodeAddresses.9:
+        "eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      values.$bytecodeAddresses.10:
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
      values.$implementation:
-        "eth:0xc1Ce5240B42AB158027095f658d530F9989b414F"
+        "eth:0x73391Ec13027A2694fa0f25576BAEE3fEc243D6D"
      values.$pastUpgrades.2:
+        ["2026-12-17T12:11:59.000Z","0xd00319e529b21db8fecf88ff1b3f56b27f2530dec977ea4e800658862e27b7cc",["eth:0x1726ddeB41a42E771E716c92a99849d25E156F86"]]
      values.$pastUpgrades.3:
+        ["2026-12-17T16:37:47.000Z","0x4aa3e1d74262fa4bd7a5590c7837da83025163cd062968d54f6e635bad20aea0",["eth:0x891f3a15e880f757385575c4703890b04eB475aF"]]
      values.$pastUpgrades.4:
+        ["2026-12-18T10:12:47.000Z","0x6e7692753d2a2ad15fa2d6bebc84f96d535303143c57fbb53cc0d7810fc89897",["eth:0x73391Ec13027A2694fa0f25576BAEE3fEc243D6D"]]
      values.$upgradeCount:
-        2
+        5
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.0:
+        "0x3deacf636d58fc245bb495b43e969c074a7aa6148ddd3e3cfe1a1c72b35fc5a9"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.1:
+        "0xb07d7d934d65efc4d69b56f5a64ede2f076183c6682eb7ed46111ef1d258ecf0"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.2:
+        "0x8f85618c1335919ca47d76303c1e896cc4a0ee8e8e90d41fbbd312db34015a6d"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.3:
+        "0x0e99d478fc2322bd7424d71c046a24174877a24e6c0fb12a029dbfea85638dee"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.4:
+        "0x68988cd8629f1b604d1db60b6135d36e2b027e255c54477346fe708103902b09"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.5:
+        "0xe28a056298613bd3e4b8f874ea03c0a88ae4779322bd98d62f3e50f84cc00038"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.6:
+        "0x967d51561629a592517a454d79d3f69da9fa9e7a4c4ac35c27863d1bdcdf0b8e"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.7:
+        "0x495d6e4ebd84b2d1ae51796e4fcaae424acce990b8e898d2b1cafcc8e77b5e91"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.8:
+        "0xa74cddd0f2e6218367eb738b1a2b3a459aed145a64cc2fc032482da0116ef2f8"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.9:
+        "0x8580db8d20d7e2f4f70af4609704ab8c054ac49462ecf5a8c14a928acb045075"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.10:
+        "0x4fd92defb4ff405767684e4b70721a1fa01794b74ae1673fa12588800ec70052"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.11:
+        "0x51c9c950871dc7fbc536964bfdce85bd53ac028dafbca5e2fba03067e56f6e2d"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.12:
+        "0xf3f9cb6c3739b652d07a1da4331fcee9ebb347ffa0c99df611c5b239509859cb"
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages.13:
+        "0x0176e6997294fd283f8aebdc1b5c834c6195dad2dff40e5470fc707fa259a158"
+++ description: Recipients that withdrawals through the L1StandardBridge can no longer be sent to.
      values.blockedWithdrawalRecipients.0:
+        "eth:0x52425e1d32eF1e2282e2DC9cdfa5f6EAaA733fB0"
      values.pauseAuthority:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
+++ description: True from the upgrade on until the pause authority calls unpause(), and again whenever it calls pause().
      values.paused:
-        false
+        true
      values.recipientBlockAuthority:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
      implementationNames.eth:0xc1Ce5240B42AB158027095f658d530F9989b414F:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x73391Ec13027A2694fa0f25576BAEE3fEc243D6D:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract Metis Security Council (eth:0xbf1752DE62d825aF0634F514226F881a449874b6) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff","description":"block (censor) or unblock withdrawals through the L1StandardBridge to any recipient.","role":".recipientBlockAuthority"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff","description":"pause and unpause the contract, which stops deposits through the L1StandardBridge and all withdrawals.","role":".pauseAuthority"}
    }
```

## Source code changes

```diff
.../L1CrossDomainMessenger.sol                     | 1175 ++++++++++++--------
 1 file changed, 711 insertions(+), 464 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff) [metis/L1CrossDomainMessenger] {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1.
      description:
-        "The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function."
+        "The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1."
+++ description: Hashes of L2 to L1 messages that can no longer be relayed.
      values.blockedMessages:
+        []
+++ description: Recipients that withdrawals through the L1StandardBridge can no longer be sent to.
      values.blockedWithdrawalRecipients:
+        []
      values.pauseAuthority:
+        "eth:0x0000000000000000000000000000000000000000"
      values.recipientBlockAuthority:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta:
+        {"blockedWithdrawalRecipients":{"description":"Recipients that withdrawals through the L1StandardBridge can no longer be sent to."},"paused":{"description":"True from the upgrade on until the pause authority calls unpause(), and again whenever it calls pause()."},"blockedMessages":{"description":"Hashes of L2 to L1 messages that can no longer be relayed."}}
    }
```

Generated with discovered.json: 0xe9136f04c9ebd9d5b4bec535dd7fd9156052dc1a

# Diff at Mon, 14 Dec 2026 17:53:05 GMT:

- id: 23897a6c
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1767796662
- current timestamp: 1767796662

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff) [metis/L1CrossDomainMessenger] {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract LockingInfo (eth:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) [metis/LockingInfo] {
    +++ description: Contract acting as an escrow for METIS tokens managed by LockingPool.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ChainStorageContainer-SCC-batches (eth:0x10739F09f6e62689c0aA8A1878816de9e166d6f9) [metis/ChainStorageContainer-SCC-batches] {
    +++ description: Storage container for SCC batches.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DisputeGameFactory (eth:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) [metis/DisputeGameFactory_Metis] {
    +++ description: Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x918778e825747a892b17C66fe7D24C618262867d","eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"]
    }
```

```diff
    contract MetisConfig (eth:0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff) [metis/MetisConfig] {
    +++ description: Contract used to manage configuration of global Metis values.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract FaultProofLockingPool (eth:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb) [metis/FaultProofLockingPool] {
    +++ description: The FaultProofLockingPool is a contract that allows sequencers to lock their funds for a certain period of time. The contract is used in the Metis protocol to ensure that sequencers have enough funds to cover the potential losses from disputes. It currently has a balance of 0 METIS.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ChainStorageContainer-CTC-batches (eth:0x38473Feb3A6366757A249dB2cA4fBB2C663416B7) [metis/ChainStorageContainer-CTC-batches] {
    +++ description: Storage container for CTC batches.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract FaultDisputeGame (eth:0x388DEfE576077257074F77c727aA5F2e3B815E21) [metis/FaultDisputeGame] {
    +++ description: Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain.
      values.$bytecodeAddresses:
+        ["eth:0x918778e825747a892b17C66fe7D24C618262867d","eth:0xAFD640204D73B02C3521eA8ea3771182527Ff057","eth:0xfA947f70c3509d5b70A606e871aE0C85397D0738"]
    }
```

```diff
    contract L1StandardBridge (eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) [metis/L1StandardBridge] {
    +++ description: Main entry point for users depositing ERC20 tokens and ETH that do not require custom gateway.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x420000000000000000000000000000000000000A","eth:0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000"]
    }
```

```diff
    contract Metis Multisig (eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) [GnosisSafe] {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract MVM_ProposerRegistry (eth:0x5669d0C8C28B7E2c3d10eD246bEb042bDdd12E18) [metis/MVM_ProposerRegistry] {
    +++ description: The Proposer Registry contains the addresses of the current active proposers for the chain.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract CanonicalTransactionChain (eth:0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9) [metis/CanonicalTransactionChain] {
    +++ description: The Canonical Transaction Chain (CTC) contract is an append-only log of transactions which must be applied to the OVM state. Given that transactions batch hashes are sent to an EOA address, it allows any account to enqueue() a transaction, which the Sequencer must eventually append to the rollup state.
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract BondManager (eth:0x595801b85628ec6979C420988b8843A40F850528) [metis/BondManager] {
    +++ description: The Bond Manager contract will handle deposits in the form of an ERC20 token from bonded Proposers. It will also handle the accounting of gas costs spent by a Verifier during the course of a challenge. In the event of a successful challenge, the faulty Proposer's bond will be slashed, and the Verifier's gas costs will be refunded. Current mock implementation allows only OVM_Proposer to propose new state roots. No slashing is implemented.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RewardEscrowerMultisig (eth:0x62478E4eeb4070fE399866aB05e821AB97200947) [GnosisSafe] {
    +++ description: Escrows staking rewards for Sequencers.
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract PreimageOracle (eth:0x789a64284e29d2225430606D3D89a9336870BBbC) [metis/PreimageOracle] {
    +++ description: Oracle for providing preimages.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MVM_DiscountOracle (eth:0x7f6B0b7589febc40419a8646EFf9801b87397063) [metis/MVM_DiscountOracle] {
    +++ description: Oracle specifying user fees for sending L1 -> Metis messages and other parameters for cross-chain communication.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MVM_InboxSenderManager (eth:0x8b0d1D3557aF524351FCd09eE8E7a48adcB712e0) [metis/MVM_InboxSenderManager] {
    +++ description: Container contract for designated sequencer addresses.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Lib_AddressManager (eth:0x918778e825747a892b17C66fe7D24C618262867d) [metis/Lib_AddressManager] {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Metis Token (eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e) [metis/METISToken] {
    +++ description: Metis token contract.
      values.$bytecodeAddresses:
+        ["eth:0x20616c6C6f77616e6365526F6c65733A20616363","eth:0x45524332303a207472616E7366657220616d6F75","eth:0x656420616C6C6F77616E63652062656c6F77207A"]
    }
```

```diff
    contract StateCommitmentChain (eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) [metis/MVM_StateCommitmentChain] {
    +++ description: The State Commitment Chain (SCC) stores a list of proposed state roots in a linked ChainStorageContainer contract. Only a permissioned state root proposer (MVM_Proposer) can submit new state roots.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ChainStorageContainer-CTC-queue (eth:0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57) [metis/ChainStorageContainer-CTC-queue] {
    +++ description: Storage container for CTC queue.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Metis Security Council Minority (eth:0xAd07701EE9348d2B9e7De061883C10574c543279) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract MIPS (eth:0xAFD640204D73B02C3521eA8ea3771182527Ff057) [metis/MIPS] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0x789a64284e29d2225430606D3D89a9336870BBbC"]
    }
```

```diff
    contract Metis Security Council (eth:0xbf1752DE62d825aF0634F514226F881a449874b6) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract LockingPool (eth:0xD54c868362C2098E0E46F12E7D924C6A332952Dd) [metis/LockingPool] {
    +++ description: Contract allowing users to lock tokens to apply to become a sequencer, receive rewards, unlock tokens to exit the sequencer, reward distribution.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DelayedWMetis (eth:0xfA947f70c3509d5b70A606e871aE0C85397D0738) [metis/DelayedWMetis] {
    +++ description: Delayed wrapped Metis token contract.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"]
    }
```

Generated with discovered.json: 0x0488b0a9f41c5cfb337a53b4f02bc0ec2338b9b9

# Diff at Mon, 07 Dec 2026 10:11:17 GMT:

- id: 460e43ac
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1767796662
- current timestamp: 1767796662

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract Metis Multisig (eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) [GnosisSafe] {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract RewardEscrowerMultisig (eth:0x62478E4eeb4070fE399866aB05e821AB97200947) [GnosisSafe] {
    +++ description: Escrows staking rewards for Sequencers.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract PreimageOracle (eth:0x789a64284e29d2225430606D3D89a9336870BBbC) [metis/PreimageOracle] {
    +++ description: Oracle for providing preimages.
      values.$precompiles:
+        ["kzgPointEvaluation"]
    }
```

```diff
    contract Metis Security Council Minority (eth:0xAd07701EE9348d2B9e7De061883C10574c543279) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Metis Security Council (eth:0xbf1752DE62d825aF0634F514226F881a449874b6) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x49dc691de717846d4a0cb8da1049beb0adbb8256

# Diff at Tue, 20 Oct 2026 07:51:36 GMT:

- id: 2d7fe59b
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8c721560f0ca14f66f76a097eef3c5dac22be9d6 block: 1767796662
- current timestamp: 1767796662

## Description

Format cross-chain counterpart addresses with the chain they live on

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract L1StandardBridge (eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) [metis/L1StandardBridge] {
    +++ description: Main entry point for users depositing ERC20 tokens and ETH that do not require custom gateway.
      values.l2TokenBridge:
-        "eth:0x4200000000000000000000000000000000000010"
+        "metis-andromeda:0x4200000000000000000000000000000000000010"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"metis-andromeda"}}]
    }
```

Generated with discovered.json: 0xd138db192b3e405ee2267dd19d54606d91a06f75

# Diff at Fri, 16 Oct 2026 05:36:51 GMT:

- id: b49ca55a
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1767796662
- current timestamp: 1767796662

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xf7e796b0fd44ba9c462fb06edba8391159d47e2e

# Diff at Wed, 07 Oct 2026 14:48:13 GMT:

- id: aba9af87
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5edde6f8ac69ac3c111b5c401ecf044f7c546310 block: 1767796662
- current timestamp: 1767796662

## Description

The L1 counterpart fields of the L2CrossDomainMessenger and L2StandardBridge are formatted as Ethereum addresses (opstack/Layer2 template change).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract L2CrossDomainMessenger (metis-andromeda:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      values.l1CrossDomainMessenger:
-        "metis-andromeda:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
+        "eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract L2StandardBridge (metis-andromeda:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      values.l1TokenBridge:
-        "metis-andromeda:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
+        "eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

Generated with discovered.json: 0xdd72fa908f97c7600a102ab18eb58120ba83f855

# Diff at Wed, 23 Sep 2026 05:47:53 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1767796662
- current timestamp: 1767796662

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L2CrossDomainMessenger (metis-andromeda:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      fieldMeta.l1CrossDomainMessenger:
-        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L2StandardBridge (metis-andromeda:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      fieldMeta.l1TokenBridge:
-        {"severity":"HIGH"}
      fieldMeta.otherBridge:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
-        {"severity":"HIGH"}
      fieldMeta.messenger:
-        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x599f035726f9303ef860a10fb68cd2837f7ed105

# Diff at Mon, 21 Sep 2026 11:24:03 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1767796662
- current timestamp: 1767796662

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L2CrossDomainMessenger (metis-andromeda:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      fieldMeta.l1CrossDomainMessenger:
+        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract L2StandardBridge (metis-andromeda:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      fieldMeta.l1TokenBridge:
+        {"severity":"HIGH"}
      fieldMeta.otherBridge:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0xa4c09652a0d81df52a67f6638674428d71d85b43

# Diff at Fri, 18 Sep 2026 10:24:51 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1767796662
- current timestamp: 1767796662

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L2CrossDomainMessenger (metis-andromeda:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L2StandardBridge (metis-andromeda:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x2c477f30b0eedd858fee5d41b6fc086a75ab2e45

# Diff at Tue, 09 Jun 2026 12:43:36 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1767796662
- current timestamp: 1767796662

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract Metis Multisig (eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) [GnosisSafe] {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.0.description:
+        "Can create new dispute games."
      receivedPermissions.0.permission:
-        "metisGameCreator"
+        "interact"
    }
```

```diff
    EOA  (eth:0xAaaAA9A2e72753cE09915fee7c0AFa6f34745799) {
    +++ description: None
      receivedPermissions.0.description:
+        "Can create new dispute games."
      receivedPermissions.0.permission:
-        "metisGameCreator"
+        "interact"
    }
```

```diff
    contract Metis Security Council Minority (eth:0xAd07701EE9348d2B9e7De061883C10574c543279) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.permission:
-        "stateDeleterMetis"
+        "interact"
    }
```

```diff
    EOA  (eth:0xaE4d46bD9117Cb017C5185844699c51107cB28a9) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xf3CEB4C2ef996CdBc95C4E18c6D0CA988CC09040) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.0.permission:
-        "propose"
+        "interact"
      receivedPermissions.1.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.1.permission:
-        "propose"
+        "interact"
    }
```

Generated with discovered.json: 0x9285451ba98d6a70f3fcce76ac0169c9af00bb8a

# Diff at Fri, 08 May 2026 07:51:39 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1767796662
- current timestamp: 1767796662

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff) [metis/L1CrossDomainMessenger] {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x27041f5f59b6e2efc5f1041e1ffb068e899b3da3761cafa4259df6c44b760893"
+        "0x6279aa3caf7d747212980426ebaf59b7d4ea2e7897c8f89a1651d18ff669c845"
    }
```

```diff
    contract LockingInfo (eth:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) [metis/LockingInfo] {
    +++ description: Contract acting as an escrow for METIS tokens managed by LockingPool.
      sourceHashes.1:
-        "0x3052e020792c1a42febb86916d737ca4d3962b80b97fe18c7a778bf270acf023"
+        "0x8b6e10cca8888556fcd3263162d736e6fc9167bfd16d4dc1e5d024873d47888f"
    }
```

```diff
    contract ChainStorageContainer-SCC-batches (eth:0x10739F09f6e62689c0aA8A1878816de9e166d6f9) [metis/ChainStorageContainer-SCC-batches] {
    +++ description: Storage container for SCC batches.
      sourceHashes.0:
-        "0x94ea4eb57654b23e5ce34a8f4571a446786efb3080044f3ecfc2f3870e601ee0"
+        "0x33d3957975d43389fae704a6f37f7797908fa69ded4f1f8941a0cbaa6589e9f4"
    }
```

```diff
    contract DisputeGameFactory (eth:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) [metis/DisputeGameFactory_Metis] {
    +++ description: Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise.
      sourceHashes.1:
-        "0xd86d5b68e9916386254080e646f5f34295ee3dcc904ba1b186df6cdc65ea4268"
+        "0xffee8a37ba5a1fa224f6b067f185a793a8b6b4758f5dec4043141da3689656ed"
    }
```

```diff
    contract MetisConfig (eth:0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff) [metis/MetisConfig] {
    +++ description: Contract used to manage configuration of global Metis values.
      sourceHashes.0:
-        "0x558909a2a0c5a264fed5f222b7ceecf453fa3ef587de764b74ae5f8290dde15c"
+        "0x95c8e8522a9997aadfa6dfa2db8f99b4c5544f5b4587f36b44061ee3f82905ac"
    }
```

```diff
    contract FaultProofLockingPool (eth:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb) [metis/FaultProofLockingPool] {
    +++ description: The FaultProofLockingPool is a contract that allows sequencers to lock their funds for a certain period of time. The contract is used in the Metis protocol to ensure that sequencers have enough funds to cover the potential losses from disputes. It currently has a balance of 0 METIS.
      sourceHashes.1:
-        "0x4e82791368b36a60ae6fc09aeb4023ce27c20f273f81bd9d6822056101d268ec"
+        "0xcabb2cd13c685a5b53321cd5f7811a6b9ca84e1546108391c1f197c778cc0c7d"
    }
```

```diff
    contract ChainStorageContainer-CTC-batches (eth:0x38473Feb3A6366757A249dB2cA4fBB2C663416B7) [metis/ChainStorageContainer-CTC-batches] {
    +++ description: Storage container for CTC batches.
      sourceHashes.0:
-        "0x94ea4eb57654b23e5ce34a8f4571a446786efb3080044f3ecfc2f3870e601ee0"
+        "0x33d3957975d43389fae704a6f37f7797908fa69ded4f1f8941a0cbaa6589e9f4"
    }
```

```diff
    contract FaultDisputeGame (eth:0x388DEfE576077257074F77c727aA5F2e3B815E21) [metis/FaultDisputeGame] {
    +++ description: Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain.
      sourceHashes.0:
-        "0xcab2446b5b05f3af5fbdda3c99e19228203a34e88d64e1c3a1f0d011e8465100"
+        "0xd66a2ab4ce893d9a0b2ef0770691a41e2e28fc0667216aead21c9535b71aad8f"
    }
```

```diff
    contract L1StandardBridge (eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) [metis/L1StandardBridge] {
    +++ description: Main entry point for users depositing ERC20 tokens and ETH that do not require custom gateway.
      sourceHashes.1:
-        "0x6e30dabe85a54d5753ec304088b4cc9f1fc2ba202fb3982bf202b0cc4a922c99"
+        "0xaf3e0e998ff09c491e0d63d7934433be66e3ed9239617e9c6233a2a312a41b4f"
    }
```

```diff
    contract Metis Multisig (eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) [GnosisSafe] {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract MVM_ProposerRegistry (eth:0x5669d0C8C28B7E2c3d10eD246bEb042bDdd12E18) [metis/MVM_ProposerRegistry] {
    +++ description: The Proposer Registry contains the addresses of the current active proposers for the chain.
      sourceHashes.0:
-        "0xc58642aa4edb52c5ea78d99855c51ada1ea92e84164a38a359fb184b2cfe74be"
+        "0x98657b0366b4fc9380a3fe0d3e10ae17931b207bfe0b1cdabcc4dd0df6001dc1"
    }
```

```diff
    contract CanonicalTransactionChain (eth:0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9) [metis/CanonicalTransactionChain] {
    +++ description: The Canonical Transaction Chain (CTC) contract is an append-only log of transactions which must be applied to the OVM state. Given that transactions batch hashes are sent to an EOA address, it allows any account to enqueue() a transaction, which the Sequencer must eventually append to the rollup state.
      sourceHashes.0:
-        "0x70010b1d5bb98964174a28e3c3a229763fb65df55575104adbec0bc0552cd31d"
+        "0xce6ea24317e3f1b1e309b01b59491424c471d0de57e3de565ab69eb835035c3d"
    }
```

```diff
    contract BondManager (eth:0x595801b85628ec6979C420988b8843A40F850528) [metis/BondManager] {
    +++ description: The Bond Manager contract will handle deposits in the form of an ERC20 token from bonded Proposers. It will also handle the accounting of gas costs spent by a Verifier during the course of a challenge. In the event of a successful challenge, the faulty Proposer's bond will be slashed, and the Verifier's gas costs will be refunded. Current mock implementation allows only OVM_Proposer to propose new state roots. No slashing is implemented.
      sourceHashes.0:
-        "0xe429226928e3766e14dbbf6391a4caa68cf9e4c12cb9e81ef04b84a38747449a"
+        "0x69d25fefbc3df04e83cd14bb3af11dfe92674b893c8e28b3102e462139aae657"
    }
```

```diff
    contract RewardEscrowerMultisig (eth:0x62478E4eeb4070fE399866aB05e821AB97200947) [GnosisSafe] {
    +++ description: Escrows staking rewards for Sequencers.
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract PreimageOracle (eth:0x789a64284e29d2225430606D3D89a9336870BBbC) [metis/PreimageOracle] {
    +++ description: Oracle for providing preimages.
      sourceHashes.0:
-        "0x715f5c63ded74faed65181ca2796a35f260a2a074d16724707812a58ded43498"
+        "0x7497f0f2a943d43940f515c5b59529c031ceeb8ed438396feecdea44e47a8b51"
    }
```

```diff
    contract MVM_DiscountOracle (eth:0x7f6B0b7589febc40419a8646EFf9801b87397063) [metis/MVM_DiscountOracle] {
    +++ description: Oracle specifying user fees for sending L1 -> Metis messages and other parameters for cross-chain communication.
      sourceHashes.0:
-        "0x8406419ac446023c37b27d0154da77b664a20b7da231802e32193c8883d32d06"
+        "0x9f3a0cb1624862a8490be03926cbf64b09f6fe5554f593ccd7aaa7932fa897fe"
    }
```

```diff
    contract MVM_InboxSenderManager (eth:0x8b0d1D3557aF524351FCd09eE8E7a48adcB712e0) [metis/MVM_InboxSenderManager] {
    +++ description: Container contract for designated sequencer addresses.
      sourceHashes.1:
-        "0xa8f518a9021354b3e0862b048e3cdaf5d91341dcedcabfa42a9fb04966c9a059"
+        "0x79452cc3322d6f8ccc9b1ccb8a13178914f55339222f8ef9de96a2214578dc09"
    }
```

```diff
    contract Metis Token (eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e) [metis/METISToken] {
    +++ description: Metis token contract.
      sourceHashes.0:
-        "0xd0f9d9680beb2766f32df8f35302771cde6d0ccb5c3e7f32fdacd13bf5c58203"
+        "0xb98f254cbb3ea775e9843398a18aa1da4f60db2313b546ca71f83469c054e469"
    }
```

```diff
    contract StateCommitmentChain (eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) [metis/MVM_StateCommitmentChain] {
    +++ description: The State Commitment Chain (SCC) stores a list of proposed state roots in a linked ChainStorageContainer contract. Only a permissioned state root proposer (MVM_Proposer) can submit new state roots.
      sourceHashes.1:
-        "0xa42c85a235f67f88b193b516224025a8c54c8fc5a0204c0f7b4fc0202b70eed0"
+        "0xb102626c305df383f61573b3fc371edfd4dc22ffbc8f0c448b08292f1e305b7d"
    }
```

```diff
    contract ChainStorageContainer-CTC-queue (eth:0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57) [metis/ChainStorageContainer-CTC-queue] {
    +++ description: Storage container for CTC queue.
      sourceHashes.0:
-        "0x94ea4eb57654b23e5ce34a8f4571a446786efb3080044f3ecfc2f3870e601ee0"
+        "0x33d3957975d43389fae704a6f37f7797908fa69ded4f1f8941a0cbaa6589e9f4"
    }
```

```diff
    contract Metis Security Council Minority (eth:0xAd07701EE9348d2B9e7De061883C10574c543279) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract MIPS (eth:0xAFD640204D73B02C3521eA8ea3771182527Ff057) [metis/MIPS] {
    +++ description: None
      sourceHashes.0:
-        "0x3a10a9204d3b7ad786308b5b5f2ca78af017388be046c0d3abe7d4193bbf2a0e"
+        "0x9715b18e3b615dac53e2eb749c6256c10b53e861705665f588c760ff420d3bc8"
    }
```

```diff
    contract Metis Security Council (eth:0xbf1752DE62d825aF0634F514226F881a449874b6) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract LockingPool (eth:0xD54c868362C2098E0E46F12E7D924C6A332952Dd) [metis/LockingPool] {
    +++ description: Contract allowing users to lock tokens to apply to become a sequencer, receive rewards, unlock tokens to exit the sequencer, reward distribution.
      sourceHashes.1:
-        "0xff86f55c7d91dbdd408e8b44c6aa3647e5d7cef144de8a65bc84e13e3bf3524f"
+        "0x915496b47fde4721f0192e6b05a119b0f4c37c0e007183d2af90c9af98f40ff6"
    }
```

```diff
    contract DelayedWMetis (eth:0xfA947f70c3509d5b70A606e871aE0C85397D0738) [metis/DelayedWMetis] {
    +++ description: Delayed wrapped Metis token contract.
      sourceHashes.1:
-        "0x9d2c1c322c99db1beff551176a6a67aed49220a4307f3d9b797ac7dcc975ecab"
+        "0x1db98dc3a896bf878e24545f18d77f1c81f3b7af20e149eaa800ca13b94920f1"
    }
```

```diff
    contract L2CrossDomainMessenger (metis-andromeda:0x4200000000000000000000000000000000000007) [opstack/Layer2/L2CrossDomainMessenger] {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      sourceHashes.0:
-        "0xb0aa46ed830058877d2309a8dbc2d6fcaedcebb1a787e272e4b9548df740d186"
+        "0xfa22fdbd3110142a813b224a89d371bb62a79a6907e822265020c1c69a8c546d"
    }
```

```diff
    contract Ether Token (metis-andromeda:0x420000000000000000000000000000000000000A) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0xa5e752396ada54e4ef677a75158eedfcdd27ccd505175eff67f842949aa160d3"
+        "0xe9d5783ae530b548fa4a12cdebb92e5e90b6cc1cfbd2b13abbb2168ee3464ba3"
    }
```

```diff
    contract L2StandardBridge (metis-andromeda:0x4200000000000000000000000000000000000010) [opstack/Layer2/L2StandardBridge] {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      sourceHashes.0:
-        "0xec15e64d5345789159e9fb658ab69ff8946319ab8a657844e6e64be92a01f0d5"
+        "0x731600bf38cc3dd74c898ee76a2e45bae78a2cc1bfdb0d591915c5b2e15ca8e2"
    }
```

```diff
    contract OVM_SequencerFeeVault (metis-andromeda:0x4200000000000000000000000000000000000011) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x335d9a3a877ce1dfbf2e2ab43e5ee8140d95b15445c22ecb519bc530409414ac"
+        "0xef42a583becf158998496bcf8ffc3a39de7fa1502db98ad98ff4fcf84da796e7"
    }
```

```diff
    contract L2StandardTokenFactory (metis-andromeda:0x4200000000000000000000000000000000000012) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0xdce4d1fb2aa271f0d0875f181c6f3383131a6ba5f9bd12ec87e2c61fb66524ae"
+        "0x8cffd5c087b71820ad840859a7e98b0f89aff66f2b01d927aecc0b561103fc1f"
    }
```

```diff
    contract MVM_Coinbase (metis-andromeda:0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x1d32bbfe4b390c802bab23f78c1521754a9fffbd23468d5fec2787e332597d3e"
+        "0x3963abfea4637691b69bcd5f721f4970a0540c09d64b4f19a3d2e5d7c1a0595b"
    }
```

Generated with discovered.json: 0x8da46002a7c4d84de9a028969efd6085fdbe2d91

# Diff at Tue, 05 May 2026 10:22:27 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1767796662
- current timestamp: 1767796662

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767796662 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
    }
```

```diff
    contract LockingInfo (eth:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: Contract acting as an escrow for METIS tokens managed by LockingPool.
      deployerAddress:
+        "eth:0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
    }
```

```diff
    contract ChainStorageContainer-SCC-batches (eth:0x10739F09f6e62689c0aA8A1878816de9e166d6f9) {
    +++ description: Storage container for SCC batches.
      deployerAddress:
+        "eth:0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
    }
```

```diff
    contract DisputeGameFactory (eth:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) {
    +++ description: Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise.
      deployerAddress:
+        "eth:0x5345fCDCF5449a40df030798C195603d27691502"
    }
```

```diff
    contract MetisConfig (eth:0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff) {
    +++ description: Contract used to manage configuration of global Metis values.
      deployerAddress:
+        "eth:0x5345fCDCF5449a40df030798C195603d27691502"
    }
```

```diff
    contract FaultProofLockingPool (eth:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb) {
    +++ description: The FaultProofLockingPool is a contract that allows sequencers to lock their funds for a certain period of time. The contract is used in the Metis protocol to ensure that sequencers have enough funds to cover the potential losses from disputes. It currently has a balance of 0 METIS.
      deployerAddress:
+        "eth:0x5345fCDCF5449a40df030798C195603d27691502"
    }
```

```diff
    contract ChainStorageContainer-CTC-batches (eth:0x38473Feb3A6366757A249dB2cA4fBB2C663416B7) {
    +++ description: Storage container for CTC batches.
      deployerAddress:
+        "eth:0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
    }
```

```diff
    contract FaultDisputeGame (eth:0x388DEfE576077257074F77c727aA5F2e3B815E21) {
    +++ description: Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain.
      deployerAddress:
+        "eth:0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
    }
```

```diff
    contract L1StandardBridge (eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) {
    +++ description: Main entry point for users depositing ERC20 tokens and ETH that do not require custom gateway.
      deployerAddress:
+        "eth:0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
    }
```

```diff
    contract Metis Multisig (eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      deployerAddress:
+        "eth:0xB961047013F974C5b6B6F8dA4402379525316550"
    }
```

```diff
    contract MVM_ProposerRegistry (eth:0x5669d0C8C28B7E2c3d10eD246bEb042bDdd12E18) {
    +++ description: The Proposer Registry contains the addresses of the current active proposers for the chain.
      deployerAddress:
+        "eth:0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
    }
```

```diff
    contract CanonicalTransactionChain (eth:0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9) {
    +++ description: The Canonical Transaction Chain (CTC) contract is an append-only log of transactions which must be applied to the OVM state. Given that transactions batch hashes are sent to an EOA address, it allows any account to enqueue() a transaction, which the Sequencer must eventually append to the rollup state.
      deployerAddress:
+        "eth:0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
    }
```

```diff
    contract BondManager (eth:0x595801b85628ec6979C420988b8843A40F850528) {
    +++ description: The Bond Manager contract will handle deposits in the form of an ERC20 token from bonded Proposers. It will also handle the accounting of gas costs spent by a Verifier during the course of a challenge. In the event of a successful challenge, the faulty Proposer's bond will be slashed, and the Verifier's gas costs will be refunded. Current mock implementation allows only OVM_Proposer to propose new state roots. No slashing is implemented.
      deployerAddress:
+        "eth:0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
    }
```

```diff
    contract RewardEscrowerMultisig (eth:0x62478E4eeb4070fE399866aB05e821AB97200947) {
    +++ description: Escrows staking rewards for Sequencers.
      deployerAddress:
+        "eth:0xa6D8941F935932a531A856C2e48046DA73a1098E"
    }
```

```diff
    contract PreimageOracle (eth:0x789a64284e29d2225430606D3D89a9336870BBbC) {
    +++ description: Oracle for providing preimages.
      deployerAddress:
+        "eth:0x5345fCDCF5449a40df030798C195603d27691502"
    }
```

```diff
    contract MVM_DiscountOracle (eth:0x7f6B0b7589febc40419a8646EFf9801b87397063) {
    +++ description: Oracle specifying user fees for sending L1 -> Metis messages and other parameters for cross-chain communication.
      deployerAddress:
+        "eth:0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
    }
```

```diff
    contract MVM_InboxSenderManager (eth:0x8b0d1D3557aF524351FCd09eE8E7a48adcB712e0) {
    +++ description: Container contract for designated sequencer addresses.
      deployerAddress:
+        "eth:0x5345fCDCF5449a40df030798C195603d27691502"
    }
```

```diff
    contract ProxyAdmin (eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      deployerAddress:
+        "eth:0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
    }
```

```diff
    contract Lib_AddressManager (eth:0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
    }
```

```diff
    contract Metis Token (eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e) {
    +++ description: Metis token contract.
      deployerAddress:
+        "eth:0x7532C59C69828D4e756832BaE27b79FB28145C44"
    }
```

```diff
    contract StateCommitmentChain (eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: The State Commitment Chain (SCC) stores a list of proposed state roots in a linked ChainStorageContainer contract. Only a permissioned state root proposer (MVM_Proposer) can submit new state roots.
      deployerAddress:
+        "eth:0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
    }
```

```diff
    contract ChainStorageContainer-CTC-queue (eth:0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57) {
    +++ description: Storage container for CTC queue.
      deployerAddress:
+        "eth:0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
    }
```

```diff
    contract Metis Security Council Minority (eth:0xAd07701EE9348d2B9e7De061883C10574c543279) {
    +++ description: None
      deployerAddress:
+        "eth:0xc27896E7b4172D6B1C21177D91fd64A935EEc4EA"
    }
```

```diff
    contract MIPS (eth:0xAFD640204D73B02C3521eA8ea3771182527Ff057) {
    +++ description: None
      deployerAddress:
+        "eth:0x5345fCDCF5449a40df030798C195603d27691502"
    }
```

```diff
    contract Metis Security Council (eth:0xbf1752DE62d825aF0634F514226F881a449874b6) {
    +++ description: None
      deployerAddress:
+        "eth:0xc27896E7b4172D6B1C21177D91fd64A935EEc4EA"
    }
```

```diff
    contract LockingPool (eth:0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: Contract allowing users to lock tokens to apply to become a sequencer, receive rewards, unlock tokens to exit the sequencer, reward distribution.
      deployerAddress:
+        "eth:0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
    }
```

```diff
    contract DelayedWMetis (eth:0xfA947f70c3509d5b70A606e871aE0C85397D0738) {
    +++ description: Delayed wrapped Metis token contract.
      deployerAddress:
+        "eth:0x5345fCDCF5449a40df030798C195603d27691502"
    }
```

```diff
    contract OVM_L2ToL1MessagePasser (metis-andromeda:0x4200000000000000000000000000000000000000) {
    +++ description: None
      deployerAddress:
+        "metis-andromeda:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OVM_DeployerWhitelist (metis-andromeda:0x4200000000000000000000000000000000000002) {
    +++ description: None
      deployerAddress:
+        "metis-andromeda:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract MVM_ChainConfig (metis-andromeda:0x4200000000000000000000000000000000000005) {
    +++ description: None
      deployerAddress:
+        "metis-andromeda:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L2CrossDomainMessenger (metis-andromeda:0x4200000000000000000000000000000000000007) {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      deployerAddress:
+        "metis-andromeda:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Ether Token (metis-andromeda:0x420000000000000000000000000000000000000A) {
    +++ description: None
      deployerAddress:
+        "metis-andromeda:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OVM_GasPriceOracle (metis-andromeda:0x420000000000000000000000000000000000000F) {
    +++ description: None
      deployerAddress:
+        "metis-andromeda:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L2StandardBridge (metis-andromeda:0x4200000000000000000000000000000000000010) {
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
      deployerAddress:
+        "metis-andromeda:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OVM_SequencerFeeVault (metis-andromeda:0x4200000000000000000000000000000000000011) {
    +++ description: None
      deployerAddress:
+        "metis-andromeda:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L2StandardTokenFactory (metis-andromeda:0x4200000000000000000000000000000000000012) {
    +++ description: None
      deployerAddress:
+        "metis-andromeda:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract MVM_Coinbase (metis-andromeda:0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000) {
    +++ description: None
      deployerAddress:
+        "metis-andromeda:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x2b9a70122f56c68ede7ae17282779707269a48b1

# Diff at Wed, 07 Jan 2026 14:38:57 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3e74ab9b13ecd61cbe4ef6104ebbb10b35ae037e block: 1759830990
- current timestamp: 1767796662

## Description

l1cdm reference changed in L2CrossDomainMessenger predeploy.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759830990 (main branch discovery), not current.

```diff
    contract L2CrossDomainMessenger (metis-andromeda:0x4200000000000000000000000000000000000007) {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      values.l1CrossDomainMessenger:
-        "metis-andromeda:0xEeeeffFfFffFFFfFFFFFFFffffffFffFFfFfEEeF"
+        "metis-andromeda:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
    }
```

Generated with discovered.json: 0xa8b55e6620fca504e40109c36556c5f5203f6c2f

# Diff at Mon, 05 Jan 2026 17:44:41 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c679543996c33dd4145a38ea0d7fccd3b24d8951 block: 1759830990
- current timestamp: 1759830990

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759830990 (main branch discovery), not current.

```diff
    contract L2CrossDomainMessenger (metis-andromeda:0x4200000000000000000000000000000000000007) {
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
      values.l1CrossDomainMessenger:
-        "metis-andromeda:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
+        "metis-andromeda:0xEeeeffFfFffFFFfFFFFFFFffffffFffFFfFfEEeF"
    }
```

Generated with discovered.json: 0x73a4596b4417b4f00363d69946a2f1e6c29d8681

# Diff at Tue, 04 Nov 2025 11:33:35 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1759830990
- current timestamp: 1759830990

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759830990 (main branch discovery), not current.

```diff
    contract FaultDisputeGame (eth:0x388DEfE576077257074F77c727aA5F2e3B815E21) {
    +++ description: Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain.
      sourceHashes.0:
-        "0xdb0bc4b729d8cc8e76dd61589bf15ae77b281c791ca8a7c9c615f855d0e1be37"
+        "0xcab2446b5b05f3af5fbdda3c99e19228203a34e88d64e1c3a1f0d011e8465100"
    }
```

Generated with discovered.json: 0x23f4d2c2a8858416750d594735b77b6fbb0f9db7

# Diff at Tue, 30 Sep 2025 17:10:58 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@c66a02d28b2467edd595f8a8468988549dd6d3cf block: 1757939071
- current timestamp: 1759252030

## Description

Introduced MVM_ProposerRegistry.
https://disco.l2beat.com/diff/eth:0x9334EE2D4CEAe693D4D6aAc8371043bcCEECDCe1/eth:0xA738573Ec0FD7959BfA60Aaa8a23Fe7BEC6c4Bd7

## Watched changes

```diff
    contract L1CrossDomainMessenger (eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
      values.owner:
-        "eth:0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Lib_AddressManager (eth:0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.MVM_ProposerRegistry:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x5669d0C8C28B7E2c3d10eD246bEb042bDdd12E18"
    }
```

```diff
    contract StateCommitmentChain (eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: The State Commitment Chain (SCC) stores a list of proposed state roots in a linked ChainStorageContainer contract. Only a permissioned state root proposer (MVM_Proposer) can submit new state roots.
      sourceHashes.1:
-        "0x0e8553402b55057406811a803b14c4778f42fcf02523b10e695ec073a98202a9"
+        "0xa42c85a235f67f88b193b516224025a8c54c8fc5a0204c0f7b4fc0202b70eed0"
      values.$implementation:
-        "eth:0x9334EE2D4CEAe693D4D6aAc8371043bcCEECDCe1"
+        "eth:0xA738573Ec0FD7959BfA60Aaa8a23Fe7BEC6c4Bd7"
      values.MVM_PROPOSER_REGISTRY_NAME:
+        "MVM_ProposerRegistry"
      implementationNames.eth:0x9334EE2D4CEAe693D4D6aAc8371043bcCEECDCe1:
-        "MVM_StateCommitmentChain"
      implementationNames.eth:0xA738573Ec0FD7959BfA60Aaa8a23Fe7BEC6c4Bd7:
+        "MVM_StateCommitmentChain"
    }
```

```diff
    EOA  (eth:0xf3CEB4C2ef996CdBc95C4E18c6D0CA988CC09040) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"propose","from":"eth:0x5669d0C8C28B7E2c3d10eD246bEb042bDdd12E18","role":".proposer"}
    }
```

```diff
    contract Ether Token (metis-andromeda:0x420000000000000000000000000000000000000A) {
    +++ description: None
      values.totalSupply:
-        "4804391152042712516897"
+        "4803274560845429809151"
    }
```

```diff
    contract MVM_Coinbase (metis-andromeda:0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000) {
    +++ description: None
      values.totalSupply:
-        "6914444516037876739233851"
+        "6915210796933756685181355"
    }
```

```diff
+   Status: CREATED
    contract MVM_ProposerRegistry (eth:0x5669d0C8C28B7E2c3d10eD246bEb042bDdd12E18)
    +++ description: The Proposer Registry contains the addresses of the current active proposers for the chain.
```

## Source code changes

```diff
.../projects/metis/.flat/MVM_ProposerRegistry.sol  | 105 ++++++++++++
 .../MVM_StateCommitmentChain.sol                   | 187 +++++++++++----------
 2 files changed, 206 insertions(+), 86 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1757939071 (main branch discovery), not current.

```diff
    contract Lib_AddressManager (eth:0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.blobBatcher:
-        "eth:0xaE4d46bD9117Cb017C5185844699c51107cB28a9"
      values.MVM_ProposerRegistry:
+        "eth:0x0000000000000000000000000000000000000000"
      values.OVM_Sequencer:
+        "eth:0x0000000000000000000000000000000000000000"
      values.Proxy__MVM_InboxSenderManager:
+        "eth:0x8b0d1D3557aF524351FCd09eE8E7a48adcB712e0"
    }
```

```diff
    EOA  (eth:0xaE4d46bD9117Cb017C5185844699c51107cB28a9) {
    +++ description: None
      receivedPermissions.0.from:
-        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x8b0d1D3557aF524351FCd09eE8E7a48adcB712e0"
    }
```

```diff
    contract Metis Security Council (eth:0xbf1752DE62d825aF0634F514226F881a449874b6) {
    +++ description: None
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x8b0d1D3557aF524351FCd09eE8E7a48adcB712e0","role":"admin"}
    }
```

```diff
+   Status: CREATED
    contract MVM_InboxSenderManager (eth:0x8b0d1D3557aF524351FCd09eE8E7a48adcB712e0)
    +++ description: Container contract for designated sequencer addresses.
```

```diff
+   Status: CREATED
    contract OVM_L2ToL1MessagePasser (metis-andromeda:0x4200000000000000000000000000000000000000)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MVM_ChainConfig (metis-andromeda:0x4200000000000000000000000000000000000005)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Ether Token (metis-andromeda:0x420000000000000000000000000000000000000A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MVM_Coinbase (metis-andromeda:0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000)
    +++ description: None
```

Generated with discovered.json: 0xcc9ddcff41f36f31ec30ba9721e08d861988c4cf

# Diff at Mon, 15 Sep 2025 12:26:22 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@823103e23195ea5382f353da97a0232ffda42a10 block: 1757680168
- current timestamp: 1757939071

## Description

Ignore gas price value.

## Watched changes

```diff
    contract OVM_GasPriceOracle (metis-andromeda:0x420000000000000000000000000000000000000F) {
    +++ description: None
      values.gasPrice:
-        3239968571
+        3102269267
    }
```

Generated with discovered.json: 0xa2715bae71823eb812feb92dc66e76433eb0aa36

# Diff at Fri, 12 Sep 2025 12:30:41 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@665b233e3787b7a0fd24453d6e587ffdc2c1541d block: 1756462910
- current timestamp: 1757680168

## Description

-  StateCommitmentChain implementation change:
https://disco.l2beat.com/diff/eth:0x49A4D7ae835eA21c919B363fa88614b61d7985E7/eth:0x9334EE2D4CEAe693D4D6aAc8371043bcCEECDCe1
explicit require makes deletion only possible for batches that are already marked disputed

-

## Watched changes

```diff
    contract Lib_AddressManager (eth:0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values._1088_MVM_FraudVerifier:
-        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
+        "eth:0xAd07701EE9348d2B9e7De061883C10574c543279"
      values.1088_MVM_FraudVerifier:
-        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
+        "eth:0xAd07701EE9348d2B9e7De061883C10574c543279"
    }
```

```diff
    contract StateCommitmentChain (eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: The State Commitment Chain (SCC) stores a list of proposed state roots in a linked ChainStorageContainer contract. Only a permissioned state root proposer (MVM_Proposer) can submit new state roots.
      sourceHashes.1:
-        "0xc9988c7d5840913f9a08b776cd81c6474c41bcb476822f537b3763d33f8e30e3"
+        "0x0e8553402b55057406811a803b14c4778f42fcf02523b10e695ec073a98202a9"
      values.$implementation:
-        "eth:0x49A4D7ae835eA21c919B363fa88614b61d7985E7"
+        "eth:0x9334EE2D4CEAe693D4D6aAc8371043bcCEECDCe1"
      implementationNames.eth:0x49A4D7ae835eA21c919B363fa88614b61d7985E7:
-        "MVM_StateCommitmentChain"
      implementationNames.eth:0x9334EE2D4CEAe693D4D6aAc8371043bcCEECDCe1:
+        "MVM_StateCommitmentChain"
    }
```

```diff
    contract Metis Security Council (eth:0xbf1752DE62d825aF0634F514226F881a449874b6) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"stateDeleterMetis","from":"eth:0x918778e825747a892b17C66fe7D24C618262867d","description":"Can delete batches from the StateCommitmentChain.","role":".1088_MVM_FraudVerifier"}
    }
```

```diff
    contract OVM_GasPriceOracle (metis-andromeda:0x420000000000000000000000000000000000000F) {
    +++ description: None
      values.gasPrice:
-        3148134044
+        3239968571
    }
```

```diff
+   Status: CREATED
    contract Metis Security Council Minority (eth:0xAd07701EE9348d2B9e7De061883C10574c543279)
    +++ description: None
```

## Source code changes

```diff
.../.flat/Metis Security Council Minority/Safe.sol | 1088 ++++++++++++++++++++
 .../SafeProxy.p.sol                                |   37 +
 .../MVM_StateCommitmentChain.sol                   |    5 +
 3 files changed, 1130 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756462910 (main branch discovery), not current.

```diff
+   Status: CREATED
    contract OVM_DeployerWhitelist (metis-andromeda:0x4200000000000000000000000000000000000002)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2CrossDomainMessenger (metis-andromeda:0x4200000000000000000000000000000000000007)
    +++ description: The L2CrossDomainMessenger (L2xDM) contract sends messages from L2 to L1, and relays messages from L1 onto L2 with a system tx. In the event that a message sent from L2 to L1 is rejected for exceeding the L1 gas limit, it can be resubmitted via this contract’s replay function.
```

```diff
+   Status: CREATED
    contract OVM_GasPriceOracle (metis-andromeda:0x420000000000000000000000000000000000000F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2StandardBridge (metis-andromeda:0x4200000000000000000000000000000000000010)
    +++ description: The L2StandardBridge contract is the main entry point to deposit or withdraw ERC20 tokens from L2 to L1. This contract can store any token.
```

```diff
+   Status: CREATED
    contract OVM_SequencerFeeVault (metis-andromeda:0x4200000000000000000000000000000000000011)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2StandardTokenFactory (metis-andromeda:0x4200000000000000000000000000000000000012)
    +++ description: None
```

Generated with discovered.json: 0x462559aeffb7505251dbc4b88d42769c3cd5037e

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xa4c848b7cfabdba891636dc81c8679d93fdd889b

# Diff at Fri, 29 Aug 2025 10:23:03 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@fa46b79ac63155d3cd74d5df516768acc9aa80d1 block: 1755157627
- current timestamp: 1756462910

## Description

Removing MVM_Verifier as it is unused, MVM_Fraud_Verifier is used in the proof system.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755157627 (main branch discovery), not current.

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.1:
-        {"permission":"upgrade","from":"eth:0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a","role":"admin"}
      receivedPermissions.2:
-        {"permission":"upgrade","from":"eth:0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb","role":"admin"}
      receivedPermissions.3:
-        {"permission":"upgrade","from":"eth:0xf3d58D1794f2634d6649a978f2dc093898FEEBc0","role":"admin"}
    }
```

```diff
-   Status: DELETED
    contract MVM_CanonicalTransaction (0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a)
    +++ description: MVM CanonicalTransaction is a wrapper of Canonical Transaction Chain that implements optimistic data availability scheme L1. If Sequencer is not malicious, it simply forwards appendSequencerBatch() calls to CanonicalTransactionChain.
```

```diff
-   Status: DELETED
    contract MVM_Verifier (0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb)
    +++ description: The MVM Verifier contract is responsible for verifying the state of the MVM.
```

```diff
-   Status: DELETED
    contract MVM_L2ChainManagerOnL1 (0xf3d58D1794f2634d6649a978f2dc093898FEEBc0)
    +++ description: Contract that allows METIS_MANAGER to switch Sequencer.
```

Generated with discovered.json: 0x547e26e9d455beae32256f4de4c390661c10aa15

# Diff at Thu, 14 Aug 2025 13:18:25 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@200c2747a4a049cdea3746f37927303721bc165b block: 1754472899
- current timestamp: 1755157627

## Description

Most admins and owners moved to new Multisig ('Metis Multisig 2'). Metis has not published signers of this new 6/8 but they plan to make it a Security Council.

Compare disco for the ~5 critical roles still held by the old multisig ('Metis Multisig').
- [MVM_CanonicalTransaction](https://etherscan.io/address/0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a) admin
- [DisputeGameFactory](https://etherscan.io/address/0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) gamecreator
- [MVM_L2ChainManagerOnL1](https://etherscan.io/address/0xf3d58D1794f2634d6649a978f2dc093898FEEBc0) admin
- [Lib_AddressManager](https://etherscan.io/address/0x918778e825747a892b17C66fe7D24C618262867d) manager
- [MVM_Verifier](https://etherscan.io/address/0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb) admin

security council reference: https://docs.metis.io/andromeda/network/council

## Watched changes

```diff
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
    }
```

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: Contract acting as an escrow for METIS tokens managed by LockingPool.
      values.owner:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
    }
```

```diff
    contract DisputeGameFactory (0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) {
    +++ description: Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise.
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
    }
```

```diff
    contract FaultProofLockingPool (0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb) {
    +++ description: The FaultProofLockingPool is a contract that allows sequencers to lock their funds for a certain period of time. The contract is used in the Metis protocol to ensure that sequencers have enough funds to cover the potential losses from disputes. It currently has a balance of 0 METIS.
      values.owner:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
    }
```

```diff
    contract L1StandardBridge (0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) {
    +++ description: Main entry point for users depositing ERC20 tokens and ETH that do not require custom gateway.
      values.$admin:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.1:
-        {"permission":"stateDeleterMetis","from":"eth:0x918778e825747a892b17C66fe7D24C618262867d","description":"Can delete batches from the StateCommitmentChain.","role":".1088_MVM_FraudVerifier"}
      receivedPermissions.2:
-        {"permission":"upgrade","from":"eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff","role":"admin"}
      receivedPermissions.3:
-        {"permission":"upgrade","from":"eth:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48","role":"admin","via":[{"address":"eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]}
      receivedPermissions.4:
-        {"permission":"upgrade","from":"eth:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3","role":"admin","via":[{"address":"eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]}
      receivedPermissions.5:
-        {"permission":"upgrade","from":"eth:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb","role":"admin","via":[{"address":"eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]}
      receivedPermissions.6:
-        {"permission":"upgrade","from":"eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b","role":"admin"}
      receivedPermissions.8:
-        {"permission":"upgrade","from":"eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6","role":"admin"}
      receivedPermissions.9:
-        {"permission":"upgrade","from":"eth:0xD54c868362C2098E0E46F12E7D924C6A332952Dd","role":"admin","via":[{"address":"eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]}
      receivedPermissions.12:
-        {"permission":"upgrade","from":"eth:0xfA947f70c3509d5b70A606e871aE0C85397D0738","role":"admin","via":[{"address":"eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]}
      directlyReceivedPermissions:
-        [{"permission":"act","from":"eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8","role":".owner"}]
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      values.owner:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values._1088_MVM_FraudVerifier:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
      values.1088_MVM_FraudVerifier:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
      values.owner:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: The State Commitment Chain (SCC) stores a list of proposed state roots in a linked ChainStorageContainer contract. Only a permissioned state root proposer (MVM_Proposer) can submit new state roots.
      values.$admin:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: Contract allowing users to lock tokens to apply to become a sequencer, receive rewards, unlock tokens to exit the sequencer, reward distribution.
      values.owner:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0xbf1752DE62d825aF0634F514226F881a449874b6"
    }
```

```diff
+   Status: CREATED
    contract Metis Security Council (0xbf1752DE62d825aF0634F514226F881a449874b6)
    +++ description: None
```

## Source code changes

```diff
.../ethereum/.flat/Metis Security Council/Safe.sol | 1088 ++++++++++++++++++++
 .../.flat/Metis Security Council/SafeProxy.p.sol   |   37 +
 2 files changed, 1125 insertions(+)
```

Generated with discovered.json: 0x5fe4d0fbab344c2ff817fe1f4943eefbc7e1020c

# Diff at Wed, 06 Aug 2025 09:35:05 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1702d91eebfba5d614c3470bbe1babe10fbe4c2b block: 1753724531
- current timestamp: 1754472899

## Description

New dispute game, no diff: https://disco.l2beat.com/diff/eth:0xD362F83945118dC953924Da1E30D7029b9Cf113d/eth:0x388DEfE576077257074F77c727aA5F2e3B815E21

the state that we can see also did not change.

all other changes are config related (i checked manually).

## Watched changes

```diff
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.1:
+        ["2025-07-23T04:50:23.000Z","0xcbea695d784f8a5c4a51baebf910f7c3f449b48d690b52c937ec1dc1d5458e2b",["eth:0xc1Ce5240B42AB158027095f658d530F9989b414F"]]
      values.$upgradeCount:
-        1
+        2
    }
```

```diff
    contract DisputeGameFactory (0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) {
    +++ description: Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise.
      values.$pastUpgrades.2:
+        ["2025-07-23T04:50:23.000Z","0xcbea695d784f8a5c4a51baebf910f7c3f449b48d690b52c937ec1dc1d5458e2b",["eth:0x61B220bbfeF9A94163764928B039d85e94A509d9"]]
      values.$upgradeCount:
-        2
+        3
      values.accessControl.GAME_CREATOR_ROLE.members.1:
+        "eth:0xAaaAA9A2e72753cE09915fee7c0AFa6f34745799"
      values.gameCreator.1:
+        "eth:0xAaaAA9A2e72753cE09915fee7c0AFa6f34745799"
      values.gameImpls.0:
-        "eth:0xD362F83945118dC953924Da1E30D7029b9Cf113d"
+        "eth:0x388DEfE576077257074F77c727aA5F2e3B815E21"
    }
```

```diff
    contract FaultProofLockingPool (0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb) {
    +++ description: The FaultProofLockingPool is a contract that allows sequencers to lock their funds for a certain period of time. The contract is used in the Metis protocol to ensure that sequencers have enough funds to cover the potential losses from disputes. It currently has a balance of 0 METIS.
      values.$pastUpgrades.2:
+        ["2025-07-23T04:50:23.000Z","0xcbea695d784f8a5c4a51baebf910f7c3f449b48d690b52c937ec1dc1d5458e2b",["eth:0x1061528C33b8034952fb7355cC481e193b29FCa6"]]
      values.$upgradeCount:
-        2
+        3
    }
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (0xD362F83945118dC953924Da1E30D7029b9Cf113d)
    +++ description: Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0x388DEfE576077257074F77c727aA5F2e3B815E21)
    +++ description: Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain.
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753724531 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.1:
-        ["2025-07-23T04:50:23.000Z","0xcbea695d784f8a5c4a51baebf910f7c3f449b48d690b52c937ec1dc1d5458e2b",["eth:0xc1Ce5240B42AB158027095f658d530F9989b414F"]]
      values.$upgradeCount:
-        2
+        1
    }
```

```diff
    contract DisputeGameFactory (0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) {
    +++ description: Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise.
      values.$pastUpgrades.2:
-        ["2025-07-23T04:50:23.000Z","0xcbea695d784f8a5c4a51baebf910f7c3f449b48d690b52c937ec1dc1d5458e2b",["eth:0x61B220bbfeF9A94163764928B039d85e94A509d9"]]
      values.$upgradeCount:
-        3
+        2
      values.accessControl.GAME_CREATOR_ROLE.members.1:
-        "eth:0xAaaAA9A2e72753cE09915fee7c0AFa6f34745799"
      values.gameCreator.1:
-        "eth:0xAaaAA9A2e72753cE09915fee7c0AFa6f34745799"
    }
```

```diff
    contract FaultProofLockingPool (0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb) {
    +++ description: The FaultProofLockingPool is a contract that allows sequencers to lock their funds for a certain period of time. The contract is used in the Metis protocol to ensure that sequencers have enough funds to cover the potential losses from disputes. It currently has a balance of 0 METIS.
      values.$pastUpgrades.2:
-        ["2025-07-23T04:50:23.000Z","0xcbea695d784f8a5c4a51baebf910f7c3f449b48d690b52c937ec1dc1d5458e2b",["eth:0x1061528C33b8034952fb7355cC481e193b29FCa6"]]
      values.$upgradeCount:
-        3
+        2
    }
```

Generated with discovered.json: 0xed1558c85ada56f0d1f361c1786fe90edc0f3cbe

# Diff at Mon, 28 Jul 2025 17:42:23 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@2c26a3acc54ed5596db035d8504bd1cec71d3bfb block: 22774371
- current block number: 23019202

## Description

Upgraded the proof system, new flow:
1. A watcher requests a dispute by bonding METIS (unchanged).
2. The request waits for a game to be deployed (by a whitelisted gameCreator) (unchanged)
3. If the deadline arrives and no game exists, anyone can call disputeTimeout. The difference here is that disputeTimeout is not just a flagging function, but it now calls saveDisputedBatchTimeout on the StateCommitmentChain, which marks the batch root as disputed with disputedBatches[root]=true.
4. Because the batch is now disputed, all later safety checks treat it as not final until MVM_Verifier deletes it. In particular, L2->L1 messaging/withdrawal is blocked for the batch root since the relayMessage() function in the L1CrossDomainMessanger eventually (in _verifyStateRootProofByChainId()) calls the ovmStateCommitmentChain to check the earliestDisputedBlockNumber, and any withdrawal whose L2 block ≥ earliestDisputedBlockNumber reverts until the dispute batch is deleted.

## Watched changes

```diff
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xda7b05d88be95072ae926d6f2b176d60c2d568f45ef6c67071b28159388c81e7"
+        "0x27041f5f59b6e2efc5f1041e1ffb068e899b3da3761cafa4259df6c44b760893"
      values.$implementation:
-        "eth:0x8bF439ef7167023F009E24b21719Ca5f768Ecb36"
+        "eth:0xc1Ce5240B42AB158027095f658d530F9989b414F"
      values.$pastUpgrades.1:
+        ["2025-07-23T04:50:23.000Z","0xcbea695d784f8a5c4a51baebf910f7c3f449b48d690b52c937ec1dc1d5458e2b",["eth:0xc1Ce5240B42AB158027095f658d530F9989b414F"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.eth:0x8bF439ef7167023F009E24b21719Ca5f768Ecb36:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xc1Ce5240B42AB158027095f658d530F9989b414F:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract DisputeGameFactory (0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) {
    +++ description: Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise.
      sourceHashes.1:
-        "0x45c38e69c9d8bca18eef505efeea8dfbe4deec90b00e915cedc1a2bb22743119"
+        "0xd86d5b68e9916386254080e646f5f34295ee3dcc904ba1b186df6cdc65ea4268"
      values.$admin:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
      values.$implementation:
-        "eth:0xEc2EB7E045EB9D835a93113DABaa6Ae7a6776E45"
+        "eth:0x61B220bbfeF9A94163764928B039d85e94A509d9"
      values.$pastUpgrades.2:
+        ["2025-07-23T04:50:23.000Z","0xcbea695d784f8a5c4a51baebf910f7c3f449b48d690b52c937ec1dc1d5458e2b",["eth:0x61B220bbfeF9A94163764928B039d85e94A509d9"]]
      values.$upgradeCount:
-        2
+        3
      values.accessControl.GAME_CREATOR_ROLE.members.1:
+        "eth:0xAaaAA9A2e72753cE09915fee7c0AFa6f34745799"
      values.gameCreator.1:
+        "eth:0xAaaAA9A2e72753cE09915fee7c0AFa6f34745799"
      values.gameImpls.0:
-        "eth:0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235"
+        "eth:0xD362F83945118dC953924Da1E30D7029b9Cf113d"
      values.DEFAULT_CHAIN_ID:
+        1088
      implementationNames.eth:0xEc2EB7E045EB9D835a93113DABaa6Ae7a6776E45:
-        "DisputeGameFactory"
      implementationNames.eth:0x61B220bbfeF9A94163764928B039d85e94A509d9:
+        "DisputeGameFactory"
    }
```

```diff
    contract FaultProofLockingPool (0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb) {
    +++ description: The FaultProofLockingPool is a contract that allows sequencers to lock their funds for a certain period of time. The contract is used in the Metis protocol to ensure that sequencers have enough funds to cover the potential losses from disputes. It currently has a balance of 0 METIS.
      sourceHashes.1:
-        "0x02c0d23b76bc8c0494b55f759d5d258315ed65ca85f13a0741bce12941ab0bb5"
+        "0x4e82791368b36a60ae6fc09aeb4023ce27c20f273f81bd9d6822056101d268ec"
      values.$admin:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
      values.$implementation:
-        "eth:0xE141db3Ed25A58BB8BBd331AE373605108aaAAe4"
+        "eth:0x1061528C33b8034952fb7355cC481e193b29FCa6"
      values.$pastUpgrades.2:
+        ["2025-07-23T04:50:23.000Z","0xcbea695d784f8a5c4a51baebf910f7c3f449b48d690b52c937ec1dc1d5458e2b",["eth:0x1061528C33b8034952fb7355cC481e193b29FCa6"]]
      values.$upgradeCount:
-        2
+        3
      implementationNames.eth:0xE141db3Ed25A58BB8BBd331AE373605108aaAAe4:
-        "LockingPool"
      implementationNames.eth:0x1061528C33b8034952fb7355cC481e193b29FCa6:
+        "LockingPool"
    }
```

```diff
-   Status: DELETED
    contract FaultDisputeGame (0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235)
    +++ description: Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain.
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.4.via:
+        [{"address":"eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
      receivedPermissions.5.via:
+        [{"address":"eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
      receivedPermissions.12.via:
+        [{"address":"eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      directlyReceivedPermissions.1:
+        {"permission":"upgrade","from":"eth:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3","role":"admin"}
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb","role":"admin"}
      directlyReceivedPermissions.4:
+        {"permission":"upgrade","from":"eth:0xfA947f70c3509d5b70A606e871aE0C85397D0738","role":"admin"}
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: The State Commitment Chain (SCC) stores a list of proposed state roots in a linked ChainStorageContainer contract. Only a permissioned state root proposer (MVM_Proposer) can submit new state roots.
      sourceHashes.1:
-        "0x97bafeecd79eafa0a2d331c68498ce2ccecf89112ed12cb22b90aac48f1d0aa5"
+        "0xc9988c7d5840913f9a08b776cd81c6474c41bcb476822f537b3763d33f8e30e3"
      values.$implementation:
-        "eth:0xe6E2DFf51b039C8EFf0b21880E2Fb008AF10B365"
+        "eth:0x49A4D7ae835eA21c919B363fa88614b61d7985E7"
      values.earliestDisputedBlockNumber:
+        0
      implementationNames.eth:0xe6E2DFf51b039C8EFf0b21880E2Fb008AF10B365:
-        "MVM_StateCommitmentChain"
      implementationNames.eth:0x49A4D7ae835eA21c919B363fa88614b61d7985E7:
+        "MVM_StateCommitmentChain"
    }
```

```diff
    contract DelayedWMetis (0xfA947f70c3509d5b70A606e871aE0C85397D0738) {
    +++ description: Delayed wrapped Metis token contract.
      values.$admin:
-        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
    }
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0xD362F83945118dC953924Da1E30D7029b9Cf113d)
    +++ description: Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain.
```

## Source code changes

```diff
.../DisputeGameFactory/DisputeGameFactory.sol      |  83 ++-
 .../{.flat@22774371 => .flat}/FaultDisputeGame.sol |   2 +-
 .../FaultProofLockingPool/LockingPool.sol          |   3 +
 .../L1CrossDomainMessenger.sol                     | 632 ++++++++++++++-------
 .../MVM_StateCommitmentChain.sol                   | 131 ++++-
 5 files changed, 616 insertions(+), 235 deletions(-)
```

Generated with discovered.json: 0xfcc176a86d8568b55e1c49cb21e02bc24b16b86b

# Diff at Mon, 14 Jul 2025 12:45:25 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22774371
- current block number: 22774371

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22774371 (main branch discovery), not current.

```diff
    EOA  (0x001088E383A00ff4ab36F37f7021Cb6d7B415751) {
    +++ description: None
      address:
-        "0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
+        "eth:0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
    }
```

```diff
    EOA  (0x02058Bb1d98D88087008F2ac1273584591380e3F) {
    +++ description: None
      address:
-        "0x02058Bb1d98D88087008F2ac1273584591380e3F"
+        "eth:0x02058Bb1d98D88087008F2ac1273584591380e3F"
    }
```

```diff
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x081D1101855bD523bA69A9794e0217F0DB6323ff"
+        "eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
      values.$admin:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0x8bF439ef7167023F009E24b21719Ca5f768Ecb36"
+        "eth:0x8bF439ef7167023F009E24b21719Ca5f768Ecb36"
      values.$pastUpgrades.0.2.0:
-        "0x8bF439ef7167023F009E24b21719Ca5f768Ecb36"
+        "eth:0x8bF439ef7167023F009E24b21719Ca5f768Ecb36"
      values.libAddressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      values.owner:
-        "0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
+        "eth:0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
      values.ResolvedDelegateProxy_addressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      implementationNames.0x081D1101855bD523bA69A9794e0217F0DB6323ff:
-        "Lib_ResolvedDelegateProxy"
      implementationNames.0x8bF439ef7167023F009E24b21719Ca5f768Ecb36:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff:
+        "Lib_ResolvedDelegateProxy"
      implementationNames.eth:0x8bF439ef7167023F009E24b21719Ca5f768Ecb36:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: Contract acting as an escrow for METIS tokens managed by LockingPool.
      address:
-        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
+        "eth:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
      values.$admin:
-        "0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
+        "eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
      values.$implementation:
-        "0x0D30F0d7934f53aaF6a1630A4c109AF4513a65cC"
+        "eth:0x0D30F0d7934f53aaF6a1630A4c109AF4513a65cC"
      values.$pastUpgrades.0.2.0:
-        "0x8db636418F10d514c4c68235ee3d640dDBCC7a8a"
+        "eth:0x8db636418F10d514c4c68235ee3d640dDBCC7a8a"
      values.$pastUpgrades.1.2.0:
-        "0x0D30F0d7934f53aaF6a1630A4c109AF4513a65cC"
+        "eth:0x0D30F0d7934f53aaF6a1630A4c109AF4513a65cC"
      values.bridge:
-        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
+        "eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
      values.l1Token:
-        "0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
+        "eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
      values.l2Token:
-        "0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000"
+        "eth:0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000"
      values.manager:
-        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
+        "eth:0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      values.owner:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.rewardPayer:
-        "0x62478E4eeb4070fE399866aB05e821AB97200947"
+        "eth:0x62478E4eeb4070fE399866aB05e821AB97200947"
      implementationNames.0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48:
-        "TransparentUpgradeableProxy"
      implementationNames.0x0D30F0d7934f53aaF6a1630A4c109AF4513a65cC:
-        "LockingInfo"
      implementationNames.eth:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x0D30F0d7934f53aaF6a1630A4c109AF4513a65cC:
+        "LockingInfo"
    }
```

```diff
    contract ChainStorageContainer-SCC-batches (0x10739F09f6e62689c0aA8A1878816de9e166d6f9) {
    +++ description: Storage container for SCC batches.
      address:
-        "0x10739F09f6e62689c0aA8A1878816de9e166d6f9"
+        "eth:0x10739F09f6e62689c0aA8A1878816de9e166d6f9"
      values.libAddressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      implementationNames.0x10739F09f6e62689c0aA8A1878816de9e166d6f9:
-        "ChainStorageContainer"
      implementationNames.eth:0x10739F09f6e62689c0aA8A1878816de9e166d6f9:
+        "ChainStorageContainer"
    }
```

```diff
    EOA  (0x1577D2b835f561BD021E3219Cd786181D0e17ff5) {
    +++ description: None
      address:
-        "0x1577D2b835f561BD021E3219Cd786181D0e17ff5"
+        "eth:0x1577D2b835f561BD021E3219Cd786181D0e17ff5"
    }
```

```diff
    EOA  (0x1A9da0aedA630dDf2748a453BF6d92560762D914) {
    +++ description: None
      address:
-        "0x1A9da0aedA630dDf2748a453BF6d92560762D914"
+        "eth:0x1A9da0aedA630dDf2748a453BF6d92560762D914"
    }
```

```diff
    contract DisputeGameFactory (0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) {
    +++ description: Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise.
      address:
-        "0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3"
+        "eth:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3"
      values.$admin:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0xEc2EB7E045EB9D835a93113DABaa6Ae7a6776E45"
+        "eth:0xEc2EB7E045EB9D835a93113DABaa6Ae7a6776E45"
      values.$pastUpgrades.0.2.0:
-        "0xb864eEca2a047058Eb1e28e43FEAEBE8F38843B3"
+        "eth:0xb864eEca2a047058Eb1e28e43FEAEBE8F38843B3"
      values.$pastUpgrades.1.2.0:
-        "0xEc2EB7E045EB9D835a93113DABaa6Ae7a6776E45"
+        "eth:0xEc2EB7E045EB9D835a93113DABaa6Ae7a6776E45"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.accessControl.GAME_CREATOR_ROLE.members.0:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.gameCreator.0:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.gameImpls.0:
-        "0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235"
+        "eth:0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235"
      values.gameImpls.1:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.2:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.3:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.4:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.METIS:
-        "0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
+        "eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
      implementationNames.0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3:
-        "TransparentUpgradeableProxy"
      implementationNames.0xEc2EB7E045EB9D835a93113DABaa6Ae7a6776E45:
-        "DisputeGameFactory"
      implementationNames.eth:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xEc2EB7E045EB9D835a93113DABaa6Ae7a6776E45:
+        "DisputeGameFactory"
    }
```

```diff
    EOA  (0x217fD54d336f710F8aee19572dBfBf0B2297ed69) {
    +++ description: None
      address:
-        "0x217fD54d336f710F8aee19572dBfBf0B2297ed69"
+        "eth:0x217fD54d336f710F8aee19572dBfBf0B2297ed69"
    }
```

```diff
    EOA  (0x26eC4FF77DF305d5a9A7660E046dd1c06ce517f6) {
    +++ description: None
      address:
-        "0x26eC4FF77DF305d5a9A7660E046dd1c06ce517f6"
+        "eth:0x26eC4FF77DF305d5a9A7660E046dd1c06ce517f6"
    }
```

```diff
    contract MetisConfig (0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff) {
    +++ description: Contract used to manage configuration of global Metis values.
      address:
-        "0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff"
+        "eth:0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff"
      values.guardian:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff:
-        "MetisConfig"
      implementationNames.eth:0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff:
+        "MetisConfig"
    }
```

```diff
    contract FaultProofLockingPool (0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb) {
    +++ description: The FaultProofLockingPool is a contract that allows sequencers to lock their funds for a certain period of time. The contract is used in the Metis protocol to ensure that sequencers have enough funds to cover the potential losses from disputes. It currently has a balance of 0 METIS.
      address:
-        "0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb"
+        "eth:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb"
      values.$admin:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0xE141db3Ed25A58BB8BBd331AE373605108aaAAe4"
+        "eth:0xE141db3Ed25A58BB8BBd331AE373605108aaAAe4"
      values.$pastUpgrades.0.2.0:
-        "0x6d554097D5784a7184650B95ba7EA359d162Dbb7"
+        "eth:0x6d554097D5784a7184650B95ba7EA359d162Dbb7"
      values.$pastUpgrades.1.2.0:
-        "0xE141db3Ed25A58BB8BBd331AE373605108aaAAe4"
+        "eth:0xE141db3Ed25A58BB8BBd331AE373605108aaAAe4"
      values.addressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      values.config:
-        "0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff"
+        "eth:0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff"
      values.owner:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.token:
-        "0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
+        "eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
      implementationNames.0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb:
-        "TransparentUpgradeableProxy"
      implementationNames.0xE141db3Ed25A58BB8BBd331AE373605108aaAAe4:
-        "LockingPool"
      implementationNames.eth:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xE141db3Ed25A58BB8BBd331AE373605108aaAAe4:
+        "LockingPool"
    }
```

```diff
    EOA  (0x36B892a31b311E5e9960739A69D2dF0aa0F81A01) {
    +++ description: None
      address:
-        "0x36B892a31b311E5e9960739A69D2dF0aa0F81A01"
+        "eth:0x36B892a31b311E5e9960739A69D2dF0aa0F81A01"
    }
```

```diff
    contract ChainStorageContainer-CTC-batches (0x38473Feb3A6366757A249dB2cA4fBB2C663416B7) {
    +++ description: Storage container for CTC batches.
      address:
-        "0x38473Feb3A6366757A249dB2cA4fBB2C663416B7"
+        "eth:0x38473Feb3A6366757A249dB2cA4fBB2C663416B7"
      values.libAddressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      implementationNames.0x38473Feb3A6366757A249dB2cA4fBB2C663416B7:
-        "ChainStorageContainer"
      implementationNames.eth:0x38473Feb3A6366757A249dB2cA4fBB2C663416B7:
+        "ChainStorageContainer"
    }
```

```diff
    contract L1StandardBridge (0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) {
    +++ description: Main entry point for users depositing ERC20 tokens and ETH that do not require custom gateway.
      address:
-        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
+        "eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
      values.$admin:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0xa0cfE8Af2AB5C9232714647702DbACf862EA4798"
+        "eth:0xa0cfE8Af2AB5C9232714647702DbACf862EA4798"
      values.addressmgr:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x081D1101855bD523bA69A9794e0217F0DB6323ff"
+        "eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
      values.metis:
-        "0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
+        "eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
      implementationNames.0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b:
-        "L1ChugSplashProxy"
      implementationNames.0xa0cfE8Af2AB5C9232714647702DbACf862EA4798:
-        "L1StandardBridge"
      implementationNames.eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xa0cfE8Af2AB5C9232714647702DbACf862EA4798:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0x4200000000000000000000000000000000000007) {
    +++ description: None
      address:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
    }
```

```diff
    EOA  (0x4200000000000000000000000000000000000010) {
    +++ description: None
      address:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
    }
```

```diff
    contract FaultDisputeGame (0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235) {
    +++ description: Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain.
      address:
-        "0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235"
+        "eth:0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235"
      values.disputeCreator:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameCreator:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.l2BlockNumberChallenger:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.scc:
-        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
+        "eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      values.vm:
-        "0xAFD640204D73B02C3521eA8ea3771182527Ff057"
+        "eth:0xAFD640204D73B02C3521eA8ea3771182527Ff057"
      values.wmetis:
-        "0xfA947f70c3509d5b70A606e871aE0C85397D0738"
+        "eth:0xfA947f70c3509d5b70A606e871aE0C85397D0738"
      implementationNames.0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235:
-        "FaultDisputeGame"
      implementationNames.eth:0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235:
+        "FaultDisputeGame"
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      address:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x1577D2b835f561BD021E3219Cd786181D0e17ff5"
+        "eth:0x1577D2b835f561BD021E3219Cd786181D0e17ff5"
      values.$members.1:
-        "0x36B892a31b311E5e9960739A69D2dF0aa0F81A01"
+        "eth:0x36B892a31b311E5e9960739A69D2dF0aa0F81A01"
      values.$members.2:
-        "0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
+        "eth:0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
      values.$members.3:
-        "0x217fD54d336f710F8aee19572dBfBf0B2297ed69"
+        "eth:0x217fD54d336f710F8aee19572dBfBf0B2297ed69"
      values.$members.4:
-        "0xB383E1331dEE29864b68f7D84b0dC289F770d846"
+        "eth:0xB383E1331dEE29864b68f7D84b0dC289F770d846"
      values.$members.5:
-        "0x7a9059F4A6e50090e4f55994d465918200AB4454"
+        "eth:0x7a9059F4A6e50090e4f55994d465918200AB4454"
      values.$members.6:
-        "0x02058Bb1d98D88087008F2ac1273584591380e3F"
+        "eth:0x02058Bb1d98D88087008F2ac1273584591380e3F"
      values.$members.7:
-        "0xB961047013F974C5b6B6F8dA4402379525316550"
+        "eth:0xB961047013F974C5b6B6F8dA4402379525316550"
      values.$members.8:
-        "0xa6D8941F935932a531A856C2e48046DA73a1098E"
+        "eth:0xa6D8941F935932a531A856C2e48046DA73a1098E"
      implementationNames.0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract CanonicalTransactionChain (0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9) {
    +++ description: The Canonical Transaction Chain (CTC) contract is an append-only log of transactions which must be applied to the OVM state. Given that transactions batch hashes are sent to an EOA address, it allows any account to enqueue() a transaction, which the Sequencer must eventually append to the rollup state.
      address:
-        "0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9"
+        "eth:0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9"
      values.batches:
-        "0x38473Feb3A6366757A249dB2cA4fBB2C663416B7"
+        "eth:0x38473Feb3A6366757A249dB2cA4fBB2C663416B7"
      values.libAddressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      values.queue:
-        "0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57"
+        "eth:0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57"
      implementationNames.0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9:
-        "CanonicalTransactionChain"
      implementationNames.eth:0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9:
+        "CanonicalTransactionChain"
    }
```

```diff
    contract BondManager (0x595801b85628ec6979C420988b8843A40F850528) {
    +++ description: The Bond Manager contract will handle deposits in the form of an ERC20 token from bonded Proposers. It will also handle the accounting of gas costs spent by a Verifier during the course of a challenge. In the event of a successful challenge, the faulty Proposer's bond will be slashed, and the Verifier's gas costs will be refunded. Current mock implementation allows only OVM_Proposer to propose new state roots. No slashing is implemented.
      address:
-        "0x595801b85628ec6979C420988b8843A40F850528"
+        "eth:0x595801b85628ec6979C420988b8843A40F850528"
      values.libAddressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      implementationNames.0x595801b85628ec6979C420988b8843A40F850528:
-        "BondManager"
      implementationNames.eth:0x595801b85628ec6979C420988b8843A40F850528:
+        "BondManager"
    }
```

```diff
    contract RewardEscrowerMultisig (0x62478E4eeb4070fE399866aB05e821AB97200947) {
    +++ description: Escrows staking rewards for Sequencers.
      address:
-        "0x62478E4eeb4070fE399866aB05e821AB97200947"
+        "eth:0x62478E4eeb4070fE399866aB05e821AB97200947"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x36B892a31b311E5e9960739A69D2dF0aa0F81A01"
+        "eth:0x36B892a31b311E5e9960739A69D2dF0aa0F81A01"
      values.$members.1:
-        "0x1577D2b835f561BD021E3219Cd786181D0e17ff5"
+        "eth:0x1577D2b835f561BD021E3219Cd786181D0e17ff5"
      values.$members.2:
-        "0xa6D8941F935932a531A856C2e48046DA73a1098E"
+        "eth:0xa6D8941F935932a531A856C2e48046DA73a1098E"
      values.$members.3:
-        "0x26eC4FF77DF305d5a9A7660E046dd1c06ce517f6"
+        "eth:0x26eC4FF77DF305d5a9A7660E046dd1c06ce517f6"
      implementationNames.0x62478E4eeb4070fE399866aB05e821AB97200947:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x62478E4eeb4070fE399866aB05e821AB97200947:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract MVM_CanonicalTransaction (0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a) {
    +++ description: MVM CanonicalTransaction is a wrapper of Canonical Transaction Chain that implements optimistic data availability scheme L1. If Sequencer is not malicious, it simply forwards appendSequencerBatch() calls to CanonicalTransactionChain.
      address:
-        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
+        "eth:0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
      values.$admin:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0xC878771A4ff7466B7be8b59FB8766719AEa8d562"
+        "eth:0xC878771A4ff7466B7be8b59FB8766719AEa8d562"
      values.libAddressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      implementationNames.0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a:
-        "L1ChugSplashProxy"
      implementationNames.0xC878771A4ff7466B7be8b59FB8766719AEa8d562:
-        "MVM_CanonicalTransaction"
      implementationNames.eth:0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xC878771A4ff7466B7be8b59FB8766719AEa8d562:
+        "MVM_CanonicalTransaction"
    }
```

```diff
    contract PreimageOracle (0x789a64284e29d2225430606D3D89a9336870BBbC) {
    +++ description: Oracle for providing preimages.
      address:
-        "0x789a64284e29d2225430606D3D89a9336870BBbC"
+        "eth:0x789a64284e29d2225430606D3D89a9336870BBbC"
      implementationNames.0x789a64284e29d2225430606D3D89a9336870BBbC:
-        "PreimageOracle"
      implementationNames.eth:0x789a64284e29d2225430606D3D89a9336870BBbC:
+        "PreimageOracle"
    }
```

```diff
    EOA  (0x7a9059F4A6e50090e4f55994d465918200AB4454) {
    +++ description: None
      address:
-        "0x7a9059F4A6e50090e4f55994d465918200AB4454"
+        "eth:0x7a9059F4A6e50090e4f55994d465918200AB4454"
    }
```

```diff
    contract MVM_DiscountOracle (0x7f6B0b7589febc40419a8646EFf9801b87397063) {
    +++ description: Oracle specifying user fees for sending L1 -> Metis messages and other parameters for cross-chain communication.
      address:
-        "0x7f6B0b7589febc40419a8646EFf9801b87397063"
+        "eth:0x7f6B0b7589febc40419a8646EFf9801b87397063"
      values.libAddressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      implementationNames.0x7f6B0b7589febc40419a8646EFf9801b87397063:
-        "MVM_DiscountOracle"
      implementationNames.eth:0x7f6B0b7589febc40419a8646EFf9801b87397063:
+        "MVM_DiscountOracle"
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      address:
-        "0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
+        "eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
      values.owner:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      implementationNames.0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8:
-        "ProxyAdmin"
      implementationNames.eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8:
+        "ProxyAdmin"
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      values._1088_MVM_FraudVerifier:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values._1088_MVM_Proposer:
-        "0xf3CEB4C2ef996CdBc95C4E18c6D0CA988CC09040"
+        "eth:0xf3CEB4C2ef996CdBc95C4E18c6D0CA988CC09040"
      values._1088_MVM_Sequencer:
-        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
+        "eth:0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
      values._1088_MVM_Sequencer_Wrapper:
-        "0xcDf02971871B7736874E20B8487c019D28090019"
+        "eth:0xcDf02971871B7736874E20B8487c019D28090019"
      values.1088_MVM_FraudVerifier:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.blobBatcher:
-        "0xae4d46bd9117cb017c5185844699c51107cb28a9"
+        "eth:0xaE4d46bD9117Cb017C5185844699c51107cB28a9"
      values.BondManager:
-        "0x595801b85628ec6979C420988b8843A40F850528"
+        "eth:0x595801b85628ec6979C420988b8843A40F850528"
      values.CanonicalTransactionChain:
-        "0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9"
+        "eth:0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9"
      values.ChainStorageContainer_CTC_queue:
-        "0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57"
+        "eth:0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57"
      values.DisputeGameFactory:
-        "0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3"
+        "eth:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3"
      values.FaultProofLockingPool:
-        "0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb"
+        "eth:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb"
      values.inboxAddress:
-        "0xFf00000000000000000000000000000000001088"
+        "eth:0xFf00000000000000000000000000000000001088"
      values.L2CrossDomainMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.METIS_MANAGER:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.MVM_DiscountOracle:
-        "0x7f6B0b7589febc40419a8646EFf9801b87397063"
+        "eth:0x7f6B0b7589febc40419a8646EFf9801b87397063"
      values.owner:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.Proxy__MVM_CanonicalTransaction:
-        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
+        "eth:0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
      values.Proxy__MVM_ChainManager:
-        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
+        "eth:0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
      values.Proxy__MVM_Verifier:
-        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "eth:0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      values.Proxy__OVM_L1StandardBridge:
-        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
+        "eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
+++ description: Manages the L2 state on Ethereum. L2 state batches can be appended here by proposers.
+++ severity: HIGH
      values.StateCommitmentChain:
-        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
+        "eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      values.undefined_MVM_FraudVerifier:
-        "0x5fF5316CD1C015970eEC83D34a69E504B577a5bb"
+        "eth:0x5fF5316CD1C015970eEC83D34a69E504B577a5bb"
      implementationNames.0x918778e825747a892b17C66fe7D24C618262867d:
-        "Lib_AddressManager"
      implementationNames.eth:0x918778e825747a892b17C66fe7D24C618262867d:
+        "Lib_AddressManager"
    }
```

```diff
    contract Metis Token (0x9E32b13ce7f2E80A01932B42553652E053D6ed8e) {
    +++ description: Metis token contract.
      address:
-        "0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
+        "eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
      values.owner:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0x9E32b13ce7f2E80A01932B42553652E053D6ed8e:
-        "MToken"
      implementationNames.eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e:
+        "MToken"
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: The State Commitment Chain (SCC) stores a list of proposed state roots in a linked ChainStorageContainer contract. Only a permissioned state root proposer (MVM_Proposer) can submit new state roots.
      address:
-        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
+        "eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      values.$admin:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0xe6E2DFf51b039C8EFf0b21880E2Fb008AF10B365"
+        "eth:0xe6E2DFf51b039C8EFf0b21880E2Fb008AF10B365"
      values.batches:
-        "0x10739F09f6e62689c0aA8A1878816de9e166d6f9"
+        "eth:0x10739F09f6e62689c0aA8A1878816de9e166d6f9"
      values.libAddressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      implementationNames.0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6:
-        "L1ChugSplashProxy"
      implementationNames.0xe6E2DFf51b039C8EFf0b21880E2Fb008AF10B365:
-        "MVM_StateCommitmentChain"
      implementationNames.eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xe6E2DFf51b039C8EFf0b21880E2Fb008AF10B365:
+        "MVM_StateCommitmentChain"
    }
```

```diff
    EOA  (0xa6D8941F935932a531A856C2e48046DA73a1098E) {
    +++ description: None
      address:
-        "0xa6D8941F935932a531A856C2e48046DA73a1098E"
+        "eth:0xa6D8941F935932a531A856C2e48046DA73a1098E"
    }
```

```diff
    contract ChainStorageContainer-CTC-queue (0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57) {
    +++ description: Storage container for CTC queue.
      address:
-        "0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57"
+        "eth:0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57"
      values.libAddressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      implementationNames.0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57:
-        "ChainStorageContainer"
      implementationNames.eth:0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57:
+        "ChainStorageContainer"
    }
```

```diff
    EOA  (0xaE4d46bD9117Cb017C5185844699c51107cB28a9) {
    +++ description: None
      address:
-        "0xaE4d46bD9117Cb017C5185844699c51107cB28a9"
+        "eth:0xaE4d46bD9117Cb017C5185844699c51107cB28a9"
    }
```

```diff
    contract MIPS (0xAFD640204D73B02C3521eA8ea3771182527Ff057) {
    +++ description: None
      address:
-        "0xAFD640204D73B02C3521eA8ea3771182527Ff057"
+        "eth:0xAFD640204D73B02C3521eA8ea3771182527Ff057"
      values.oracle:
-        "0x789a64284e29d2225430606D3D89a9336870BBbC"
+        "eth:0x789a64284e29d2225430606D3D89a9336870BBbC"
      implementationNames.0xAFD640204D73B02C3521eA8ea3771182527Ff057:
-        "MIPS"
      implementationNames.eth:0xAFD640204D73B02C3521eA8ea3771182527Ff057:
+        "MIPS"
    }
```

```diff
    EOA  (0xB383E1331dEE29864b68f7D84b0dC289F770d846) {
    +++ description: None
      address:
-        "0xB383E1331dEE29864b68f7D84b0dC289F770d846"
+        "eth:0xB383E1331dEE29864b68f7D84b0dC289F770d846"
    }
```

```diff
    EOA  (0xB961047013F974C5b6B6F8dA4402379525316550) {
    +++ description: None
      address:
-        "0xB961047013F974C5b6B6F8dA4402379525316550"
+        "eth:0xB961047013F974C5b6B6F8dA4402379525316550"
    }
```

```diff
    EOA  (0xcDf02971871B7736874E20B8487c019D28090019) {
    +++ description: None
      address:
-        "0xcDf02971871B7736874E20B8487c019D28090019"
+        "eth:0xcDf02971871B7736874E20B8487c019D28090019"
    }
```

```diff
    EOA  (0xD294A6f4287edbFeBF9d57B79ce657BD33bB8b3b) {
    +++ description: None
      address:
-        "0xD294A6f4287edbFeBF9d57B79ce657BD33bB8b3b"
+        "eth:0xD294A6f4287edbFeBF9d57B79ce657BD33bB8b3b"
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: Contract allowing users to lock tokens to apply to become a sequencer, receive rewards, unlock tokens to exit the sequencer, reward distribution.
      address:
-        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
+        "eth:0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      values.$admin:
-        "0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
+        "eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
      values.$implementation:
-        "0xD8f38c831E5032d23065Eaaee8c0620e17c04D60"
+        "eth:0xD8f38c831E5032d23065Eaaee8c0620e17c04D60"
      values.$pastUpgrades.0.2.0:
-        "0xd87Da73F82abe83915d61342199A4690cfdf4718"
+        "eth:0xd87Da73F82abe83915d61342199A4690cfdf4718"
      values.$pastUpgrades.1.2.0:
-        "0xD8f38c831E5032d23065Eaaee8c0620e17c04D60"
+        "eth:0xD8f38c831E5032d23065Eaaee8c0620e17c04D60"
      values.escrow:
-        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
+        "eth:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
      values.mpcAddress:
-        "0xD294A6f4287edbFeBF9d57B79ce657BD33bB8b3b"
+        "eth:0xD294A6f4287edbFeBF9d57B79ce657BD33bB8b3b"
      values.owner:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      implementationNames.0xD54c868362C2098E0E46F12E7D924C6A332952Dd:
-        "TransparentUpgradeableProxy"
      implementationNames.0xD8f38c831E5032d23065Eaaee8c0620e17c04D60:
-        "LockingPool"
      implementationNames.eth:0xD54c868362C2098E0E46F12E7D924C6A332952Dd:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xD8f38c831E5032d23065Eaaee8c0620e17c04D60:
+        "LockingPool"
    }
```

```diff
    EOA  (0xDD6FFC7D9a4Fb420b637747edc6456340d12d377) {
    +++ description: None
      address:
-        "0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
+        "eth:0xDD6FFC7D9a4Fb420b637747edc6456340d12d377"
    }
```

```diff
    EOA  (0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000) {
    +++ description: None
      address:
-        "0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000"
+        "eth:0xDeadDeAddeAddEAddeadDEaDDEAdDeaDDeAD0000"
    }
```

```diff
    contract MVM_Verifier (0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb) {
    +++ description: The MVM Verifier contract is responsible for verifying the state of the MVM.
      address:
-        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "eth:0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      values.$admin:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0x47b5A78E127Dfd521532Fdca89651c832Acb7e0E"
+        "eth:0x47b5A78E127Dfd521532Fdca89651c832Acb7e0E"
      values.libAddressManager:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      values.metis:
-        "0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
+        "eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
      implementationNames.0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb:
-        "L1ChugSplashProxy"
      implementationNames.0x47b5A78E127Dfd521532Fdca89651c832Acb7e0E:
-        "MVM_Verifier"
      implementationNames.eth:0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x47b5A78E127Dfd521532Fdca89651c832Acb7e0E:
+        "MVM_Verifier"
    }
```

```diff
    EOA  (0xf3CEB4C2ef996CdBc95C4E18c6D0CA988CC09040) {
    +++ description: None
      address:
-        "0xf3CEB4C2ef996CdBc95C4E18c6D0CA988CC09040"
+        "eth:0xf3CEB4C2ef996CdBc95C4E18c6D0CA988CC09040"
    }
```

```diff
    contract MVM_L2ChainManagerOnL1 (0xf3d58D1794f2634d6649a978f2dc093898FEEBc0) {
    +++ description: Contract that allows METIS_MANAGER to switch Sequencer.
      address:
-        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
+        "eth:0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
      values.$admin:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0x7b5AFdA01ef32d95858A22E5fc0a6821A12CDAe5"
+        "eth:0x7b5AFdA01ef32d95858A22E5fc0a6821A12CDAe5"
      values.addressmgr:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      values.messenger:
-        "0x081D1101855bD523bA69A9794e0217F0DB6323ff"
+        "eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
      implementationNames.0xf3d58D1794f2634d6649a978f2dc093898FEEBc0:
-        "L1ChugSplashProxy"
      implementationNames.0x7b5AFdA01ef32d95858A22E5fc0a6821A12CDAe5:
-        "MVM_L2ChainManagerOnL1"
      implementationNames.eth:0xf3d58D1794f2634d6649a978f2dc093898FEEBc0:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x7b5AFdA01ef32d95858A22E5fc0a6821A12CDAe5:
+        "MVM_L2ChainManagerOnL1"
    }
```

```diff
    contract DelayedWMetis (0xfA947f70c3509d5b70A606e871aE0C85397D0738) {
    +++ description: Delayed wrapped Metis token contract.
      address:
-        "0xfA947f70c3509d5b70A606e871aE0C85397D0738"
+        "eth:0xfA947f70c3509d5b70A606e871aE0C85397D0738"
      values.$admin:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0xa2033fbb6213B2233a6998391ccc8E070BcC1B51"
+        "eth:0xa2033fbb6213B2233a6998391ccc8E070BcC1B51"
      values.$pastUpgrades.0.2.0:
-        "0xa2033fbb6213B2233a6998391ccc8E070BcC1B51"
+        "eth:0xa2033fbb6213B2233a6998391ccc8E070BcC1B51"
      values.config:
-        "0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff"
+        "eth:0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff"
      values.metisToken:
-        "0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
+        "eth:0x9E32b13ce7f2E80A01932B42553652E053D6ed8e"
      values.owner:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
+        "eth:0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      implementationNames.0xfA947f70c3509d5b70A606e871aE0C85397D0738:
-        "TransparentUpgradeableProxy"
      implementationNames.0xa2033fbb6213B2233a6998391ccc8E070BcC1B51:
-        "DelayedWMetis"
      implementationNames.eth:0xfA947f70c3509d5b70A606e871aE0C85397D0738:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xa2033fbb6213B2233a6998391ccc8E070BcC1B51:
+        "DelayedWMetis"
    }
```

```diff
    EOA  (0xFf00000000000000000000000000000000001088) {
    +++ description: None
      address:
-        "0xFf00000000000000000000000000000000001088"
+        "eth:0xFf00000000000000000000000000000000001088"
    }
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff)
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48)
    +++ description: Contract acting as an escrow for METIS tokens managed by LockingPool.
```

```diff
+   Status: CREATED
    contract ChainStorageContainer-SCC-batches (0x10739F09f6e62689c0aA8A1878816de9e166d6f9)
    +++ description: Storage container for SCC batches.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3)
    +++ description: Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise.
```

```diff
+   Status: CREATED
    contract MetisConfig (0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff)
    +++ description: Contract used to manage configuration of global Metis values.
```

```diff
+   Status: CREATED
    contract FaultProofLockingPool (0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb)
    +++ description: The FaultProofLockingPool is a contract that allows sequencers to lock their funds for a certain period of time. The contract is used in the Metis protocol to ensure that sequencers have enough funds to cover the potential losses from disputes. It currently has a balance of 0 METIS.
```

```diff
+   Status: CREATED
    contract ChainStorageContainer-CTC-batches (0x38473Feb3A6366757A249dB2cA4fBB2C663416B7)
    +++ description: Storage container for CTC batches.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b)
    +++ description: Main entry point for users depositing ERC20 tokens and ETH that do not require custom gateway.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235)
    +++ description: Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain.
```

```diff
+   Status: CREATED
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21)
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
```

```diff
+   Status: CREATED
    contract CanonicalTransactionChain (0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9)
    +++ description: The Canonical Transaction Chain (CTC) contract is an append-only log of transactions which must be applied to the OVM state. Given that transactions batch hashes are sent to an EOA address, it allows any account to enqueue() a transaction, which the Sequencer must eventually append to the rollup state.
```

```diff
+   Status: CREATED
    contract BondManager (0x595801b85628ec6979C420988b8843A40F850528)
    +++ description: The Bond Manager contract will handle deposits in the form of an ERC20 token from bonded Proposers. It will also handle the accounting of gas costs spent by a Verifier during the course of a challenge. In the event of a successful challenge, the faulty Proposer's bond will be slashed, and the Verifier's gas costs will be refunded. Current mock implementation allows only OVM_Proposer to propose new state roots. No slashing is implemented.
```

```diff
+   Status: CREATED
    contract RewardEscrowerMultisig (0x62478E4eeb4070fE399866aB05e821AB97200947)
    +++ description: Escrows staking rewards for Sequencers.
```

```diff
+   Status: CREATED
    contract MVM_CanonicalTransaction (0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a)
    +++ description: MVM CanonicalTransaction is a wrapper of Canonical Transaction Chain that implements optimistic data availability scheme L1. If Sequencer is not malicious, it simply forwards appendSequencerBatch() calls to CanonicalTransactionChain.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x789a64284e29d2225430606D3D89a9336870BBbC)
    +++ description: Oracle for providing preimages.
```

```diff
+   Status: CREATED
    contract MVM_DiscountOracle (0x7f6B0b7589febc40419a8646EFf9801b87397063)
    +++ description: Oracle specifying user fees for sending L1 -> Metis messages and other parameters for cross-chain communication.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d)
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract Metis Token (0x9E32b13ce7f2E80A01932B42553652E053D6ed8e)
    +++ description: Metis token contract.
```

```diff
+   Status: CREATED
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6)
    +++ description: The State Commitment Chain (SCC) stores a list of proposed state roots in a linked ChainStorageContainer contract. Only a permissioned state root proposer (MVM_Proposer) can submit new state roots.
```

```diff
+   Status: CREATED
    contract ChainStorageContainer-CTC-queue (0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57)
    +++ description: Storage container for CTC queue.
```

```diff
+   Status: CREATED
    contract MIPS (0xAFD640204D73B02C3521eA8ea3771182527Ff057)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd)
    +++ description: Contract allowing users to lock tokens to apply to become a sequencer, receive rewards, unlock tokens to exit the sequencer, reward distribution.
```

```diff
+   Status: CREATED
    contract MVM_Verifier (0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb)
    +++ description: The MVM Verifier contract is responsible for verifying the state of the MVM.
```

```diff
+   Status: CREATED
    contract MVM_L2ChainManagerOnL1 (0xf3d58D1794f2634d6649a978f2dc093898FEEBc0)
    +++ description: Contract that allows METIS_MANAGER to switch Sequencer.
```

```diff
+   Status: CREATED
    contract DelayedWMetis (0xfA947f70c3509d5b70A606e871aE0C85397D0738)
    +++ description: Delayed wrapped Metis token contract.
```

Generated with discovered.json: 0x582819c46777f619913faed86222a47108cbd7da

# Diff at Fri, 04 Jul 2025 12:19:09 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22774371
- current block number: 22774371

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22774371 (main branch discovery), not current.

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.0.from:
-        "ethereum:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3"
+        "eth:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3"
      receivedPermissions.1.from:
-        "ethereum:0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
      receivedPermissions.2.from:
-        "ethereum:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
+        "eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
+        "eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
      receivedPermissions.3.from:
-        "ethereum:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
+        "eth:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
      receivedPermissions.4.from:
-        "ethereum:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3"
+        "eth:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3"
      receivedPermissions.5.from:
-        "ethereum:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb"
+        "eth:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb"
      receivedPermissions.6.from:
-        "ethereum:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
+        "eth:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
      receivedPermissions.7.from:
-        "ethereum:0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
+        "eth:0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
      receivedPermissions.8.from:
-        "ethereum:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
+        "eth:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
+        "eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
      receivedPermissions.9.from:
-        "ethereum:0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
+        "eth:0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      receivedPermissions.10.from:
-        "ethereum:0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "eth:0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      receivedPermissions.11.from:
-        "ethereum:0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
+        "eth:0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
      receivedPermissions.12.from:
-        "ethereum:0xfA947f70c3509d5b70A606e871aE0C85397D0738"
+        "eth:0xfA947f70c3509d5b70A606e871aE0C85397D0738"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
+        "eth:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
+        "eth:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
      directlyReceivedPermissions.1.from:
-        "ethereum:0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
+        "eth:0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
    }
```

```diff
    EOA  (0xaE4d46bD9117Cb017C5185844699c51107cB28a9) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
    }
```

```diff
    EOA  (0xDD6FFC7D9a4Fb420b637747edc6456340d12d377) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
+        "eth:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
    }
```

```diff
    EOA  (0xf3CEB4C2ef996CdBc95C4E18c6D0CA988CC09040) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x918778e825747a892b17C66fe7D24C618262867d"
+        "eth:0x918778e825747a892b17C66fe7D24C618262867d"
    }
```

Generated with discovered.json: 0x4e028964bfbdf05a633872f5c0bd914532d79de2

# Diff at Tue, 24 Jun 2025 12:44:56 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@165a3574e7a5112b92cf5b6d87a202235001fcdf block: 22739723
- current block number: 22774371

## Description

Adds missing hardcoded values.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22739723 (main branch discovery), not current.

```diff
    EOA  (0x1A9da0aedA630dDf2748a453BF6d92560762D914) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"sequence","from":"ethereum:0x918778e825747a892b17C66fe7D24C618262867d","role":".txChainBatcher"}]
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.txChainBatcher:
-        "0x1A9da0aedA630dDf2748a453BF6d92560762D914"
      values.inboxAddress:
+        "0xFf00000000000000000000000000000000001088"
    }
```

Generated with discovered.json: 0x1e232db2a1106231a47c3641020ffaf90c56ce7c

# Diff at Fri, 20 Jun 2025 09:04:23 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@d5c484ae81a750a81728eec4c46d10685ad38407 block: 22610669
- current block number: 22739723

## Description

The game creator role is still permissioned. The DisputeGameFactory is updated to contain a disputeTimeout function. The function allows to transfer a bond from the new FaultProofLockingPool contract (through timeoutSlashs()) to the dispute creator (which created the dispute with dispute() on the DisputeGameFactory), should a game not be created within the DISPUTE_TIMEOUT_PERIOD (2 days from the dispute creation). Sequencers are supposed to deposit METIS tokens to this pool so that it can be slashed in case of successful dispute.
In practice should a malicious state root be proposed and unchallenged by the Metis multisig, the user disputing gets partly compensated with a bond from the pool (currently an unknown amount as it depends on deposits), while the potential loss amounts to the full value in the bridge (~130m).

## Watched changes

```diff
    contract DisputeGameFactory (0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) {
    +++ description: Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise.
      sourceHashes.1:
-        "0x39144681962383da8221186c19e95a5cbb0d397751dceaab7cf7237aa369a892"
+        "0x45c38e69c9d8bca18eef505efeea8dfbe4deec90b00e915cedc1a2bb22743119"
      values.$admin:
-        "0x280f9c9DF12431Aed70731D5CD3d192456606a21"
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0xb864eEca2a047058Eb1e28e43FEAEBE8F38843B3"
+        "0xEc2EB7E045EB9D835a93113DABaa6Ae7a6776E45"
      values.$pastUpgrades.1:
+        ["2025-06-19T02:52:35.000Z","0xfca0728fa948cf329424111232b2c80521c66bf13f49e9fff118a8de282f1cd5",["0xEc2EB7E045EB9D835a93113DABaa6Ae7a6776E45"]]
      values.$upgradeCount:
-        1
+        2
      values.DISPUTE_TIMEOUT_PERIOD:
+        172800
      implementationNames.0xb864eEca2a047058Eb1e28e43FEAEBE8F38843B3:
-        "DisputeGameFactory"
      implementationNames.0xEc2EB7E045EB9D835a93113DABaa6Ae7a6776E45:
+        "DisputeGameFactory"
    }
```

```diff
-   Status: DELETED
    contract ProxyAdmin (0x280f9c9DF12431Aed70731D5CD3d192456606a21)
    +++ description: None
```

```diff
    contract FaultProofLockingPool (0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb) {
    +++ description: The FaultProofLockingPool is a contract that allows sequencers to lock their funds for a certain period of time. The contract is used in the Metis protocol to ensure that sequencers have enough funds to cover the potential losses from disputes. It currently has a balance of 0 METIS.
      name:
-        "LockingPool"
+        "FaultProofLockingPool"
      sourceHashes.1:
-        "0x2daed4f8b60d2e56f9557c3fb4a471cdc6259d6be64746b08106a3fedf37f18a"
+        "0x02c0d23b76bc8c0494b55f759d5d258315ed65ca85f13a0741bce12941ab0bb5"
      values.$admin:
-        "0x280f9c9DF12431Aed70731D5CD3d192456606a21"
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.$implementation:
-        "0x6d554097D5784a7184650B95ba7EA359d162Dbb7"
+        "0xE141db3Ed25A58BB8BBd331AE373605108aaAAe4"
      values.$pastUpgrades.1:
+        ["2025-06-19T02:52:59.000Z","0x6e859980e53cbf8c232b3c491787274de2ec78c2af68069d0d910cd452fd99a5",["0xE141db3Ed25A58BB8BBd331AE373605108aaAAe4"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.0x6d554097D5784a7184650B95ba7EA359d162Dbb7:
-        "LockingPool"
      implementationNames.0xE141db3Ed25A58BB8BBd331AE373605108aaAAe4:
+        "LockingPool"
      template:
+        "metis/FaultProofLockingPool"
      description:
+        "The FaultProofLockingPool is a contract that allows sequencers to lock their funds for a certain period of time. The contract is used in the Metis protocol to ensure that sequencers have enough funds to cover the potential losses from disputes. It currently has a balance of 0 METIS."
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.12:
+        {"permission":"upgrade","from":"ethereum:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48","role":"admin","via":[{"address":"ethereum:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]}
      receivedPermissions.11:
+        {"permission":"upgrade","from":"ethereum:0xfA947f70c3509d5b70A606e871aE0C85397D0738","role":"admin"}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"ethereum:0xD54c868362C2098E0E46F12E7D924C6A332952Dd","role":"admin","via":[{"address":"ethereum:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]}
      receivedPermissions.9.from:
-        "ethereum:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
+        "ethereum:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
      receivedPermissions.9.via:
-        [{"address":"ethereum:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
      receivedPermissions.8.from:
-        "ethereum:0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
+        "ethereum:0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      receivedPermissions.8.via:
-        [{"address":"ethereum:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
      receivedPermissions.7.from:
-        "ethereum:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
+        "ethereum:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
      receivedPermissions.6.from:
-        "ethereum:0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "ethereum:0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
      receivedPermissions.5.from:
-        "ethereum:0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
+        "ethereum:0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
      receivedPermissions.4.from:
-        "ethereum:0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
+        "ethereum:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb"
      receivedPermissions.3.from:
-        "ethereum:0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
+        "ethereum:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      receivedPermissions.2.from:
-        "ethereum:0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
+        "ethereum:0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3"
    }
```

```diff
    contract DelayedWMetis (0xfA947f70c3509d5b70A606e871aE0C85397D0738) {
    +++ description: Delayed wrapped Metis token contract.
      values.$admin:
-        "0x280f9c9DF12431Aed70731D5CD3d192456606a21"
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

## Source code changes

```diff
.../DisputeGameFactory/DisputeGameFactory.sol      |  57 +++++++-
 .../FaultProofLockingPool}/LockingPool.sol         |  76 +++++++++--
 .../TransparentUpgradeableProxy.p.sol              |   0
 .../LockingPool}/LockingPool.sol                   |   0
 .../LockingPool}/TransparentUpgradeableProxy.p.sol |   0
 .../dev/null                                       | 147 ---------------------
 .../ProxyAdmin.sol}                                |   0
 7 files changed, 119 insertions(+), 161 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22610669 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x280f9c9DF12431Aed70731D5CD3d192456606a21) {
    +++ description: None
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"ethereum:0xfA947f70c3509d5b70A606e871aE0C85397D0738","role":"admin"}
      directlyReceivedPermissions.1.from:
-        "ethereum:0xfA947f70c3509d5b70A606e871aE0C85397D0738"
+        "ethereum:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb"
    }
```

```diff
    EOA  (0x5345fCDCF5449a40df030798C195603d27691502) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"upgrade","from":"ethereum:0xfA947f70c3509d5b70A606e871aE0C85397D0738","role":"admin","via":[{"address":"ethereum:0x280f9c9DF12431Aed70731D5CD3d192456606a21"}]}
      receivedPermissions.1.from:
-        "ethereum:0xfA947f70c3509d5b70A606e871aE0C85397D0738"
+        "ethereum:0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb"
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.FaultProofLockingPool:
+        "0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb"
    }
```

```diff
+   Status: CREATED
    contract LockingPool (0x2CA48fF3bBC59Bff859543E63233116ecdA3DCBb)
    +++ description: None
```

Generated with discovered.json: 0x03c87f9692339be57e9e0d17b4d449d3642ecc25

# Diff at Mon, 16 Jun 2025 08:42:19 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22610669
- current block number: 22610669

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22610669 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.9:
+        {"permission":"upgrade","from":"ethereum:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48","role":"admin","via":[{"address":"ethereum:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]}
      receivedPermissions.8.from:
-        "ethereum:0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
+        "ethereum:0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      receivedPermissions.7.from:
-        "ethereum:0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
+        "ethereum:0x081D1101855bD523bA69A9794e0217F0DB6323ff"
      receivedPermissions.7.via:
-        [{"address":"ethereum:0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
    }
```

Generated with discovered.json: 0xb13163a69b9e656ea98b6cb2ca6ad0c0e5a9cac0

# Diff at Sun, 01 Jun 2025 16:06:11 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9b0628e2bcceefdad3711656588a7d18b4de026c block: 22567898
- current block number: 22610669

## Description

Added the state delete permission which is the only way to propagate a successful state challenge to the bridge's source of truth (ChainStorageContainer-SCC-batches VIA StateCommitmentChain).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22567898 (main branch discovery), not current.

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.8:
+        {"permission":"upgrade","from":"0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b","role":"admin"}
      receivedPermissions.7.from:
-        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
+        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      receivedPermissions.6.from:
-        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
      receivedPermissions.5.permission:
-        "upgrade"
+        "stateDeleterMetis"
      receivedPermissions.5.from:
-        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
+        "0x918778e825747a892b17C66fe7D24C618262867d"
      receivedPermissions.5.role:
-        "admin"
+        ".1088_MVM_FraudVerifier"
      receivedPermissions.5.description:
+        "Can delete batches from the StateCommitmentChain."
    }
```

```diff
    EOA  (0xDD6FFC7D9a4Fb420b637747edc6456340d12d377) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"0x081D1101855bD523bA69A9794e0217F0DB6323ff","description":"block (censor) specific L2->L1 messages (e.g. withdrawals), so that they cannot be relayed, pause the contract.","role":".owner"}]
    }
```

Generated with discovered.json: 0xc98c9d24d53925a7cb95cd03abb47e59ae234d5f

# Diff at Mon, 26 May 2025 15:48:31 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@d675d0bd208eadc685b2cb489512b83f62c0890e block: 22545767
- current block number: 22567898

## Description

Added access control to DisputeGameFactory.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22545767 (main branch discovery), not current.

```diff
    EOA  (0x1A9da0aedA630dDf2748a453BF6d92560762D914) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"sequence","from":"0x918778e825747a892b17C66fe7D24C618262867d","role":".txChainBatcher"}]
    }
```

```diff
    contract DisputeGameFactory (0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) {
    +++ description: Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise.
      description:
-        "Factory contract for creating dispute games. Currently not used, no games are created."
+        "Factory contract for creating dispute games. Unlike in standard OP Stack chains, games are not created to propose state roots. Instead, games are created on demand by the permissioned `GameCreator` only should a dispute arise."
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"]},"GAME_CREATOR_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"]}}
      values.gameCreator:
+        ["0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"]
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.7:
+        {"permission":"upgrade","from":"0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b","role":"admin"}
      receivedPermissions.6.from:
-        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
+        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      receivedPermissions.5.from:
-        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
      receivedPermissions.4.from:
-        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
+        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
      receivedPermissions.3.from:
-        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
+        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      receivedPermissions.2.from:
-        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
+        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      receivedPermissions.2.via:
+        [{"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
      receivedPermissions.1.from:
-        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
+        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
      receivedPermissions.0.permission:
-        "upgrade"
+        "metisGameCreator"
      receivedPermissions.0.from:
-        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
+        "0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3"
      receivedPermissions.0.role:
-        "admin"
+        ".gameCreator"
      receivedPermissions.0.via:
-        [{"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.blobBatcher:
+        "0xae4d46bd9117cb017c5185844699c51107cb28a9"
      values.txChainBatcher:
+        "0x1A9da0aedA630dDf2748a453BF6d92560762D914"
    }
```

```diff
    EOA  (0xaE4d46bD9117Cb017C5185844699c51107cB28a9) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"sequence","from":"0x918778e825747a892b17C66fe7D24C618262867d","role":".blobBatcher"}]
    }
```

```diff
    EOA  (0xf3CEB4C2ef996CdBc95C4E18c6D0CA988CC09040) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"propose","from":"0x918778e825747a892b17C66fe7D24C618262867d","role":"._1088_MVM_Proposer"}]
    }
```

Generated with discovered.json: 0xac83b4b3d25472fc55c1908686ca00de7665f81b

# Diff at Fri, 23 May 2025 13:41:14 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0981ad29dde2407ba3849802ee6a490d2d0799a5 block: 22494955
- current block number: 22545767

## Description

Templatized contracts.

Batcher is posting blobs to the inbox, the authorized batcher is in L2 node config (https://github.com/MetisProtocol/mvm/blob/e816c6c461a8e91db3a9ccaa33d2d0f6a60633d5/go/op-program/chainconfig/rollupcfg.go#L85)

However, DisputeGameFactory is not used, meaning that no games a created. 
In theory, games could be played and disputed state batches can be marked as such in the StateCommitmentChain. Then, these flagged batches could be deleted (within the fraud proof window). However, batches can only be deleted from the MVM_Verifier contract, which currently is set to a Multisig. So proof system could be operational if a) games are created b) Multisig acts as permissioned challenger.

## Watched changes

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values._1088_MVM_FraudVerifier:
-        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      values.1088_MVM_FraudVerifier:
-        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22494955 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function.
      template:
+        "metis/L1CrossDomainMessenger"
      description:
+        "The L1 Cross Domain Messenger (L1xDM) contract sends messages from L1 to Metis, and relays messages from Metis onto L1. In the event that a message sent from L1 to Metis is rejected for exceeding the Metis epoch gas limit, it can be resubmitted via this contract's replay function."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: Contract acting as an escrow for METIS tokens managed by LockingPool.
      values.proxiableUUID:
+        "EXPECT_REVERT"
      template:
+        "metis/LockingInfo"
      description:
+        "Contract acting as an escrow for METIS tokens managed by LockingPool."
    }
```

```diff
    contract ChainStorageContainer-SCC-batches (0x10739F09f6e62689c0aA8A1878816de9e166d6f9) {
    +++ description: Storage container for SCC batches.
      template:
+        "metis/ChainStorageContainer-SCC-batches"
      description:
+        "Storage container for SCC batches."
    }
```

```diff
    contract DisputeGameFactory (0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3) {
    +++ description: Factory contract for creating dispute games. Currently not used, no games are created.
      template:
+        "metis/DisputeGameFactory_Metis"
      description:
+        "Factory contract for creating dispute games. Currently not used, no games are created."
    }
```

```diff
    contract MetisConfig (0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff) {
    +++ description: Contract used to manage configuration of global Metis values.
      template:
+        "metis/MetisConfig"
      description:
+        "Contract used to manage configuration of global Metis values."
    }
```

```diff
    contract ChainStorageContainer-CTC-batches (0x38473Feb3A6366757A249dB2cA4fBB2C663416B7) {
    +++ description: Storage container for CTC batches.
      template:
+        "metis/ChainStorageContainer-CTC-batches"
      description:
+        "Storage container for CTC batches."
    }
```

```diff
    contract L1StandardBridge (0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) {
    +++ description: Main entry point for users depositing ERC20 tokens and ETH that do not require custom gateway.
      values.proxiableUUID:
+        "EXPECT_REVERT"
      template:
+        "metis/L1StandardBridge"
      description:
+        "Main entry point for users depositing ERC20 tokens and ETH that do not require custom gateway."
    }
```

```diff
    contract FaultDisputeGame (0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235) {
    +++ description: Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain.
      template:
+        "metis/FaultDisputeGame"
      description:
+        "Contract for handling fault disputes (should games be created). Successfully disputed batches are marked as disputed to the StateCommitmentChain."
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.7:
-        {"permission":"upgrade","from":"0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b","role":"admin"}
      receivedPermissions.6.from:
-        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
      receivedPermissions.5.from:
-        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
+        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      receivedPermissions.4.from:
-        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
+        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
      receivedPermissions.3.from:
-        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
+        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
      receivedPermissions.2.from:
-        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
+        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      receivedPermissions.2.via:
-        [{"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
      receivedPermissions.1.from:
-        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
+        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      receivedPermissions.0.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.0.from:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
      receivedPermissions.0.description:
-        "set and change address mappings."
      receivedPermissions.0.role:
-        ".owner"
+        "admin"
      receivedPermissions.0.via:
+        [{"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
    }
```

```diff
    contract CanonicalTransactionChain (0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9) {
    +++ description: The Canonical Transaction Chain (CTC) contract is an append-only log of transactions which must be applied to the OVM state. Given that transactions batch hashes are sent to an EOA address, it allows any account to enqueue() a transaction, which the Sequencer must eventually append to the rollup state.
      template:
+        "metis/CanonicalTransactionChain"
      description:
+        "The Canonical Transaction Chain (CTC) contract is an append-only log of transactions which must be applied to the OVM state. Given that transactions batch hashes are sent to an EOA address, it allows any account to enqueue() a transaction, which the Sequencer must eventually append to the rollup state."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract BondManager (0x595801b85628ec6979C420988b8843A40F850528) {
    +++ description: The Bond Manager contract will handle deposits in the form of an ERC20 token from bonded Proposers. It will also handle the accounting of gas costs spent by a Verifier during the course of a challenge. In the event of a successful challenge, the faulty Proposer's bond will be slashed, and the Verifier's gas costs will be refunded. Current mock implementation allows only OVM_Proposer to propose new state roots. No slashing is implemented.
      values.proxiableUUID:
+        "EXPECT_REVERT"
      template:
+        "metis/BondManager"
      description:
+        "The Bond Manager contract will handle deposits in the form of an ERC20 token from bonded Proposers. It will also handle the accounting of gas costs spent by a Verifier during the course of a challenge. In the event of a successful challenge, the faulty Proposer's bond will be slashed, and the Verifier's gas costs will be refunded. Current mock implementation allows only OVM_Proposer to propose new state roots. No slashing is implemented."
    }
```

```diff
-   Status: DELETED
    contract  (0x5fF5316CD1C015970eEC83D34a69E504B577a5bb)
    +++ description: None
```

```diff
    contract MVM_CanonicalTransaction (0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a) {
    +++ description: MVM CanonicalTransaction is a wrapper of Canonical Transaction Chain that implements optimistic data availability scheme L1. If Sequencer is not malicious, it simply forwards appendSequencerBatch() calls to CanonicalTransactionChain.
      values.proxiableUUID:
+        "EXPECT_REVERT"
      template:
+        "metis/MVM_CanonicalTransaction"
      description:
+        "MVM CanonicalTransaction is a wrapper of Canonical Transaction Chain that implements optimistic data availability scheme L1. If Sequencer is not malicious, it simply forwards appendSequencerBatch() calls to CanonicalTransactionChain."
    }
```

```diff
    contract PreimageOracle (0x789a64284e29d2225430606D3D89a9336870BBbC) {
    +++ description: Oracle for providing preimages.
      template:
+        "metis/PreimageOracle"
      description:
+        "Oracle for providing preimages."
    }
```

```diff
    contract MVM_DiscountOracle (0x7f6B0b7589febc40419a8646EFf9801b87397063) {
    +++ description: Oracle specifying user fees for sending L1 -> Metis messages and other parameters for cross-chain communication.
      values.proxiableUUID:
+        "EXPECT_REVERT"
      template:
+        "metis/MVM_DiscountOracle"
      description:
+        "Oracle specifying user fees for sending L1 -> Metis messages and other parameters for cross-chain communication."
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      template:
-        "opstack/AddressManager"
+        "metis/Lib_AddressManager"
      description:
-        "Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
+        "Contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
      values.1088_MVM_FraudVerifier:
+        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      category:
-        {"name":"Spam","priority":-1}
    }
```

```diff
    contract Metis Token (0x9E32b13ce7f2E80A01932B42553652E053D6ed8e) {
    +++ description: Metis token contract.
      name:
-        "MToken"
+        "Metis Token"
      template:
+        "metis/METISToken"
      description:
+        "Metis token contract."
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: The State Commitment Chain (SCC) stores a list of proposed state roots in a linked ChainStorageContainer contract. Only a permissioned state root proposer (MVM_Proposer) can submit new state roots.
      template:
+        "metis/MVM_StateCommitmentChain"
      description:
+        "The State Commitment Chain (SCC) stores a list of proposed state roots in a linked ChainStorageContainer contract. Only a permissioned state root proposer (MVM_Proposer) can submit new state roots."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ChainStorageContainer-CTC-queue (0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57) {
    +++ description: Storage container for CTC queue.
      template:
+        "metis/ChainStorageContainer-CTC-queue"
      description:
+        "Storage container for CTC queue."
    }
```

```diff
    contract MIPS (0xAFD640204D73B02C3521eA8ea3771182527Ff057) {
    +++ description: None
      template:
+        "metis/MIPS"
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: Contract allowing users to lock tokens to apply to become a sequencer, receive rewards, unlock tokens to exit the sequencer, reward distribution.
      template:
+        "metis/LockingPool"
      description:
+        "Contract allowing users to lock tokens to apply to become a sequencer, receive rewards, unlock tokens to exit the sequencer, reward distribution."
    }
```

```diff
    contract MVM_Verifier (0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb) {
    +++ description: The MVM Verifier contract is responsible for verifying the state of the MVM.
      values.proxiableUUID:
+        "EXPECT_REVERT"
      template:
+        "metis/MVM_Verifier"
      description:
+        "The MVM Verifier contract is responsible for verifying the state of the MVM."
    }
```

```diff
    contract MVM_L2ChainManagerOnL1 (0xf3d58D1794f2634d6649a978f2dc093898FEEBc0) {
    +++ description: Contract that allows METIS_MANAGER to switch Sequencer.
      values.proxiableUUID:
+        "EXPECT_REVERT"
      template:
+        "metis/MVM_L2ChainManagerOnL1"
      description:
+        "Contract that allows METIS_MANAGER to switch Sequencer."
    }
```

```diff
    contract DelayedWMetis (0xfA947f70c3509d5b70A606e871aE0C85397D0738) {
    +++ description: Delayed wrapped Metis token contract.
      template:
+        "metis/DelayedWMetis"
      description:
+        "Delayed wrapped Metis token contract."
    }
```

Generated with discovered.json: 0xee316cd9d06ba620002ce4a912220373f42eb647

# Diff at Fri, 23 May 2025 09:40:59 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22494955
- current block number: 22494955

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22494955 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x280f9c9DF12431Aed70731D5CD3d192456606a21) {
    +++ description: None
      directlyReceivedPermissions.1.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.3.from:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
+        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      receivedPermissions.3.description:
-        "set and change address mappings."
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.from:
-        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
+        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.2.via:
+        [{"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
      receivedPermissions.1.from:
-        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
+        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
+        "0x918778e825747a892b17C66fe7D24C618262867d"
      receivedPermissions.0.via:
-        [{"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
      receivedPermissions.0.description:
+        "set and change address mappings."
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x5345fCDCF5449a40df030798C195603d27691502) {
    +++ description: None
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      directlyReceivedPermissions.1.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0xe76af737833e2ba17ce79291ef9499bc8dfac9fb

# Diff at Fri, 16 May 2025 12:25:09 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9912083f7b773804513e08ee765f8ba71a92980b block: 21242106
- current block number: 22494955

## Description

StateCommitmentChain. A heavily modified DisputeGameFactory/FaultDisputeGame is referenced but apparently not used as proof system yet. Also upgradeable by EOA.

## Watched changes

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.DisputeGameFactory:
-        "0x0000000000000000000000000000000000000000"
+        "0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3"
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: None
      sourceHashes.1:
-        "0xc6bcfffdfe15d4c259332b8f62b29950aecdec253e8eeed2ebfa9e78ca1cea2b"
+        "0x18e98a64fbfe011a7514d7a547900c02a3e0f9a49ab3413d517fd7e0e3c539dd"
      sourceHashes.0:
-        "0x18e98a64fbfe011a7514d7a547900c02a3e0f9a49ab3413d517fd7e0e3c539dd"
+        "0x97bafeecd79eafa0a2d331c68498ce2ccecf89112ed12cb22b90aac48f1d0aa5"
      values.$implementation:
-        "0x6b1Cd90796Dc97C859734dDA4fF7816f703DDb48"
+        "0xe6E2DFf51b039C8EFf0b21880E2Fb008AF10B365"
      values.DISPUTE_GAME_FACTORY_NAME:
+        "DisputeGameFactory"
      values.findEarliestDisputableBatch:
+        []
      implementationNames.0x6b1Cd90796Dc97C859734dDA4fF7816f703DDb48:
-        "MVM_StateCommitmentChain"
      implementationNames.0xe6E2DFf51b039C8EFf0b21880E2Fb008AF10B365:
+        "MVM_StateCommitmentChain"
    }
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0x1C2f0A08762f0aD4598fB5de8f9D6626a4e4aeE3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x280f9c9DF12431Aed70731D5CD3d192456606a21)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MetisConfig (0x2aA4E192994757c5fAB87Ba13812B89564EA57Ff)
    +++ description: None
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0x477f9d1CC62Ea2c8ff0963B11C5D782Cef536235)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x789a64284e29d2225430606D3D89a9336870BBbC)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MIPS (0xAFD640204D73B02C3521eA8ea3771182527Ff057)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DelayedWMetis (0xfA947f70c3509d5b70A606e871aE0C85397D0738)
    +++ description: None
```

## Source code changes

```diff
.../ethereum/.flat/DelayedWMetis/DelayedWMetis.sol |  966 +++++
 .../TransparentUpgradeableProxy.p.sol              |  695 ++++
 .../DisputeGameFactory/DisputeGameFactory.sol      | 1944 ++++++++++
 .../TransparentUpgradeableProxy.p.sol              |  695 ++++
 .../metis/ethereum/.flat/FaultDisputeGame.sol      | 4083 ++++++++++++++++++++
 .../src/projects/metis/ethereum/.flat/MIPS.sol     | 1528 ++++++++
 .../projects/metis/ethereum/.flat/MetisConfig.sol  |  477 +++
 .../metis/ethereum/.flat/PreimageOracle.sol        | 1353 +++++++
 ...-0x280f9c9DF12431Aed70731D5CD3d192456606a21.sol |  147 +
 ...0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8.sol} |    0
 .../MVM_StateCommitmentChain.sol                   |  268 +-
 11 files changed, 12127 insertions(+), 29 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242106 (main branch discovery), not current.

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.DisputeGameFactory:
+        "0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x90ecc89fe6949f63992ec7b1d2e42ae4684b7ff9

# Diff at Tue, 29 Apr 2025 08:19:06 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21242106
- current block number: 21242106

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242106 (main branch discovery), not current.

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[{"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]}]
    }
```

```diff
    contract L1StandardBridge (0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[]}]
    }
```

```diff
    contract MVM_CanonicalTransaction (0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[]}]
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","description":"set and change address mappings.","via":[]}]
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[]}]
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[{"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]}]
    }
```

```diff
    contract MVM_Verifier (0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[]}]
    }
```

```diff
    contract MVM_L2ChainManagerOnL1 (0xf3d58D1794f2634d6649a978f2dc093898FEEBc0) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[]}]
    }
```

Generated with discovered.json: 0x29434752bd18560c7eab8450475962ebc1b66a04

# Diff at Thu, 10 Apr 2025 14:42:44 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 21242106
- current block number: 21242106

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242106 (main branch discovery), not current.

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      displayName:
-        "AddressManager"
    }
```

Generated with discovered.json: 0xf7f50a04d1d35a796525334d58176e1e4a621155

# Diff at Thu, 27 Mar 2025 11:14:40 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21242106
- current block number: 21242106

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242106 (main branch discovery), not current.

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0xbaf0938aed711a89d28c7323b65672ff86fca5b0

# Diff at Mon, 17 Mar 2025 15:28:48 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@83c6f5a675a7a6512e7a8af5c777ef32d60dc946 block: 21242106
- current block number: 21242106

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242106 (main branch discovery), not current.

```diff
    contract RewardEscrowerMultisig (0x62478E4eeb4070fE399866aB05e821AB97200947) {
    +++ description: Escrows staking rewards for Sequencers.
      description:
+        "Escrows staking rewards for Sequencers."
    }
```

Generated with discovered.json: 0x658b2df4853dee3fe7249bc00711864742231a05

# Diff at Tue, 04 Mar 2025 10:39:26 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21242106
- current block number: 21242106

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242106 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: None
      sinceBlock:
+        13627370
    }
```

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      sinceBlock:
+        19424659
    }
```

```diff
    contract ChainStorageContainer-SCC-batches (0x10739F09f6e62689c0aA8A1878816de9e166d6f9) {
    +++ description: None
      sinceBlock:
+        13626929
    }
```

```diff
    contract ChainStorageContainer-CTC-batches (0x38473Feb3A6366757A249dB2cA4fBB2C663416B7) {
    +++ description: None
      sinceBlock:
+        13625270
    }
```

```diff
    contract L1StandardBridge (0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) {
    +++ description: None
      sinceBlock:
+        13627429
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      sinceBlock:
+        13616534
    }
```

```diff
    contract CanonicalTransactionChain (0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9) {
    +++ description: None
      sinceBlock:
+        13626959
    }
```

```diff
    contract BondManager (0x595801b85628ec6979C420988b8843A40F850528) {
    +++ description: None
      sinceBlock:
+        19717907
    }
```

```diff
    contract  (0x5fF5316CD1C015970eEC83D34a69E504B577a5bb) {
    +++ description: None
      sinceBlock:
+        13627861
    }
```

```diff
    contract RewardEscrowerMultisig (0x62478E4eeb4070fE399866aB05e821AB97200947) {
    +++ description: None
      sinceBlock:
+        19697815
    }
```

```diff
    contract MVM_CanonicalTransaction (0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a) {
    +++ description: None
      sinceBlock:
+        14561258
    }
```

```diff
    contract MVM_DiscountOracle (0x7f6B0b7589febc40419a8646EFf9801b87397063) {
    +++ description: None
      sinceBlock:
+        14577582
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      sinceBlock:
+        19424653
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        13625248
    }
```

```diff
    contract MToken (0x9E32b13ce7f2E80A01932B42553652E053D6ed8e) {
    +++ description: None
      sinceBlock:
+        11434969
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: None
      sinceBlock:
+        19438866
    }
```

```diff
    contract ChainStorageContainer-CTC-queue (0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57) {
    +++ description: None
      sinceBlock:
+        13625297
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      sinceBlock:
+        19424665
    }
```

```diff
    contract MVM_Verifier (0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb) {
    +++ description: None
      sinceBlock:
+        14567320
    }
```

```diff
    contract MVM_L2ChainManagerOnL1 (0xf3d58D1794f2634d6649a978f2dc093898FEEBc0) {
    +++ description: None
      sinceBlock:
+        13628326
    }
```

Generated with discovered.json: 0xa45d280158816c143fa16d7daff05fae2222eee7

# Diff at Tue, 04 Feb 2025 12:31:42 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21242106
- current block number: 21242106

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242106 (main branch discovery), not current.

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x4d30d420200d002030af6165bb9417e5d8376268

# Diff at Mon, 20 Jan 2025 11:09:45 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21242106
- current block number: 21242106

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242106 (main branch discovery), not current.

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

```diff
    contract L1StandardBridge (0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      issuedPermissions.0.to:
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.7.target:
-        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
      receivedPermissions.7.from:
+        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
      receivedPermissions.6.target:
-        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      receivedPermissions.6.from:
+        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      receivedPermissions.5.target:
-        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      receivedPermissions.5.from:
+        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      receivedPermissions.4.target:
-        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      receivedPermissions.4.from:
+        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      receivedPermissions.3.target:
-        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
      receivedPermissions.3.from:
+        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
      receivedPermissions.2.target:
-        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
      receivedPermissions.2.from:
+        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
      receivedPermissions.1.target:
-        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
      receivedPermissions.1.from:
+        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
      receivedPermissions.0.target:
-        "0x918778e825747a892b17C66fe7D24C618262867d"
      receivedPermissions.0.from:
+        "0x918778e825747a892b17C66fe7D24C618262867d"
      directlyReceivedPermissions.0.target:
-        "0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
      directlyReceivedPermissions.0.from:
+        "0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
    }
```

```diff
    contract MVM_CanonicalTransaction (0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      issuedPermissions.0.to:
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      directlyReceivedPermissions.1.target:
-        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      directlyReceivedPermissions.1.from:
+        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      directlyReceivedPermissions.0.target:
-        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
      directlyReceivedPermissions.0.from:
+        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      issuedPermissions.0.to:
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      issuedPermissions.0.to:
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

```diff
    contract MVM_Verifier (0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      issuedPermissions.0.to:
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

```diff
    contract MVM_L2ChainManagerOnL1 (0xf3d58D1794f2634d6649a978f2dc093898FEEBc0) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      issuedPermissions.0.to:
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

Generated with discovered.json: 0x6a10bd6445b4572b3e0aa53692b4db70a921cca7

# Diff at Mon, 20 Jan 2025 09:25:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@82d3b5c180381f7d2d0e30406b2ac10025d0614f block: 21242106
- current block number: 21242106

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242106 (main branch discovery), not current.

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      fieldMeta.getOwners.type:
+        "PERMISSION"
      fieldMeta.getThreshold.type:
+        "PERMISSION"
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta.StateCommitmentChain.type:
+        "CODE_CHANGE"
    }
```

Generated with discovered.json: 0x5e91894fac1cc33d8a28a8c428389bbff89ad8e9

# Diff at Wed, 04 Dec 2024 14:21:32 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@5ce1f4558272638b4ce9e4501463a3fa3ee115cb block: 21242106
- current block number: 21242106

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242106 (main branch discovery), not current.

```diff
    contract ChainStorageContainer-SCC-batches (0x10739F09f6e62689c0aA8A1878816de9e166d6f9) {
    +++ description: None
      name:
-        "ChainStorageContainer"
+        "ChainStorageContainer-SCC-batches"
    }
```

```diff
    contract ChainStorageContainer-CTC-batches (0x38473Feb3A6366757A249dB2cA4fBB2C663416B7) {
    +++ description: None
      name:
-        "ChainStorageContainer"
+        "ChainStorageContainer-CTC-batches"
    }
```

```diff
    contract ChainStorageContainer-CTC-queue (0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57) {
    +++ description: None
      name:
-        "ChainStorageContainer"
+        "ChainStorageContainer-CTC-queue"
    }
```

Generated with discovered.json: 0xc18eb8ea91524ae0c35320c5d45eeacf4a7106d7

# Diff at Fri, 22 Nov 2024 08:34:18 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@292f23170122adf00047246ebc612907f3cba48f block: 20211335
- current block number: 21242106

## Description

Config related (ProxyAdmin template match).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20211335 (main branch discovery), not current.

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      issuedPermissions.0.via.0:
+        {"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8","delay":0}
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"}
      receivedPermissions.5.target:
-        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
+        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      receivedPermissions.5.via:
+        [{"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
      receivedPermissions.4.target:
-        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      receivedPermissions.3.target:
-        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
+        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
      receivedPermissions.2.target:
-        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
+        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
      receivedPermissions.1.target:
-        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
+        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
      receivedPermissions.1.via:
+        [{"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"}]
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"},{"permission":"upgrade","target":"0xD54c868362C2098E0E46F12E7D924C6A332952Dd"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"},{"permission":"upgrade","target":"0xD54c868362C2098E0E46F12E7D924C6A332952Dd"}]
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8"
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
      issuedPermissions.0.via.0:
+        {"address":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8","delay":0}
    }
```

Generated with discovered.json: 0x9d98c92aed2ee7c458049d4a169109e311e347cc

# Diff at Mon, 21 Oct 2024 12:46:03 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20211335
- current block number: 20211335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20211335 (main branch discovery), not current.

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      descriptions:
-        ["Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system."]
      description:
+        "Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system."
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      descriptions:
-        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      description:
+        "Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
    }
```

Generated with discovered.json: 0x3aecf356f21722538eccbb22982470f6d770547f

# Diff at Mon, 21 Oct 2024 11:07:46 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20211335
- current block number: 20211335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20211335 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x8bF439ef7167023F009E24b21719Ca5f768Ecb36"]
      values.$pastUpgrades.0.1:
-        ["0x8bF439ef7167023F009E24b21719Ca5f768Ecb36"]
+        "0xa752a872bee0f5d9be41b00f85e4d0b5e958f5644f5609dd0907dd74263ff7f4"
    }
```

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x0D30F0d7934f53aaF6a1630A4c109AF4513a65cC"]
      values.$pastUpgrades.1.1:
-        ["0x0D30F0d7934f53aaF6a1630A4c109AF4513a65cC"]
+        "0x356768c4abdb1df76773881dc3c4d8ad7af36ac2154baaec83c3f878aedb6b57"
      values.$pastUpgrades.0.2:
+        ["0x8db636418F10d514c4c68235ee3d640dDBCC7a8a"]
      values.$pastUpgrades.0.1:
-        ["0x8db636418F10d514c4c68235ee3d640dDBCC7a8a"]
+        "0x37356e30602c7e4e6b05129e3a0375c3fbeb08856eb198ef7ec2a6c75fd3ee78"
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xD8f38c831E5032d23065Eaaee8c0620e17c04D60"]
      values.$pastUpgrades.1.1:
-        ["0xD8f38c831E5032d23065Eaaee8c0620e17c04D60"]
+        "0x356768c4abdb1df76773881dc3c4d8ad7af36ac2154baaec83c3f878aedb6b57"
      values.$pastUpgrades.0.2:
+        ["0xd87Da73F82abe83915d61342199A4690cfdf4718"]
      values.$pastUpgrades.0.1:
-        ["0xd87Da73F82abe83915d61342199A4690cfdf4718"]
+        "0x5a9766b27606f1c41f132a4a900131f39ab49a27607d27db667ecc1de2f9f0d1"
    }
```

Generated with discovered.json: 0xc823b4ffab0465686326f926227fda7a063de0b5

# Diff at Mon, 14 Oct 2024 10:53:01 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20211335
- current block number: 20211335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20211335 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: None
      sourceHashes:
+        ["0x6e4b297b822bdda2bb8bbf4dde360ee51379af5a0de55c0d726a2d7b68791bf7","0xda7b05d88be95072ae926d6f2b176d60c2d568f45ef6c67071b28159388c81e7"]
    }
```

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      sourceHashes:
+        ["0xccb5b222f823953e2082d6174b99d09cb9046c862bb91c6fe6cb57e5289a9738","0x3052e020792c1a42febb86916d737ca4d3962b80b97fe18c7a778bf270acf023"]
    }
```

```diff
    contract ChainStorageContainer (0x10739F09f6e62689c0aA8A1878816de9e166d6f9) {
    +++ description: None
      sourceHashes:
+        ["0x94ea4eb57654b23e5ce34a8f4571a446786efb3080044f3ecfc2f3870e601ee0"]
    }
```

```diff
    contract ChainStorageContainer (0x38473Feb3A6366757A249dB2cA4fBB2C663416B7) {
    +++ description: None
      sourceHashes:
+        ["0x94ea4eb57654b23e5ce34a8f4571a446786efb3080044f3ecfc2f3870e601ee0"]
    }
```

```diff
    contract L1StandardBridge (0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) {
    +++ description: None
      sourceHashes:
+        ["0x18e98a64fbfe011a7514d7a547900c02a3e0f9a49ab3413d517fd7e0e3c539dd","0x6e30dabe85a54d5753ec304088b4cc9f1fc2ba202fb3982bf202b0cc4a922c99"]
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"}
      receivedPermissions.4.target:
-        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
+        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      receivedPermissions.3.target:
-        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      receivedPermissions.2.target:
-        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
+        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
      receivedPermissions.1.target:
-        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
+        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
      receivedPermissions.0.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.0.target:
-        "0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"
+        "0x918778e825747a892b17C66fe7D24C618262867d"
      receivedPermissions.0.description:
+        "set and change address mappings."
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract CanonicalTransactionChain (0x56a76bcC92361f6DF8D75476feD8843EdC70e1C9) {
    +++ description: None
      sourceHashes:
+        ["0x70010b1d5bb98964174a28e3c3a229763fb65df55575104adbec0bc0552cd31d"]
    }
```

```diff
    contract BondManager (0x595801b85628ec6979C420988b8843A40F850528) {
    +++ description: None
      sourceHashes:
+        ["0xe429226928e3766e14dbbf6391a4caa68cf9e4c12cb9e81ef04b84a38747449a"]
    }
```

```diff
    contract RewardEscrowerMultisig (0x62478E4eeb4070fE399866aB05e821AB97200947) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract MVM_CanonicalTransaction (0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a) {
    +++ description: None
      sourceHashes:
+        ["0x18e98a64fbfe011a7514d7a547900c02a3e0f9a49ab3413d517fd7e0e3c539dd","0xc5bc8dddf764177767a3613d96c31c0fcc86db07c909c72cbf2f6a2443942109"]
    }
```

```diff
    contract MVM_DiscountOracle (0x7f6B0b7589febc40419a8646EFf9801b87397063) {
    +++ description: None
      sourceHashes:
+        ["0x8406419ac446023c37b27d0154da77b664a20b7da231802e32193c8883d32d06"]
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      sourceHashes:
+        ["0x1c9416031605fbda74b5da95a290e00995eaed2f6f6ba85ff2681131efe940a0"]
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      template:
+        "opstack/AddressManager"
      sourceHashes:
+        ["0x763c5728a19538783edf38c17731f9cf79ff6f38bfa4bce61333cef0aac5452e"]
      displayName:
+        "AddressManager"
      descriptions:
+        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      issuedPermissions:
+        [{"permission":"configure","target":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[]}]
    }
```

```diff
    contract MToken (0x9E32b13ce7f2E80A01932B42553652E053D6ed8e) {
    +++ description: None
      sourceHashes:
+        ["0xd0f9d9680beb2766f32df8f35302771cde6d0ccb5c3e7f32fdacd13bf5c58203"]
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: None
      sourceHashes:
+        ["0x18e98a64fbfe011a7514d7a547900c02a3e0f9a49ab3413d517fd7e0e3c539dd","0xc6bcfffdfe15d4c259332b8f62b29950aecdec253e8eeed2ebfa9e78ca1cea2b"]
    }
```

```diff
    contract ChainStorageContainer (0xA91Ea6F5d1EDA8e6686639d6C88b309cF35D2E57) {
    +++ description: None
      sourceHashes:
+        ["0x94ea4eb57654b23e5ce34a8f4571a446786efb3080044f3ecfc2f3870e601ee0"]
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      sourceHashes:
+        ["0xccb5b222f823953e2082d6174b99d09cb9046c862bb91c6fe6cb57e5289a9738","0xff86f55c7d91dbdd408e8b44c6aa3647e5d7cef144de8a65bc84e13e3bf3524f"]
    }
```

```diff
    contract MVM_Verifier (0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb) {
    +++ description: None
      sourceHashes:
+        ["0x18e98a64fbfe011a7514d7a547900c02a3e0f9a49ab3413d517fd7e0e3c539dd","0x85cae352a6b900f9d20a913095da6267900b8e10f04d7277743dcdd0ce8c809e"]
    }
```

```diff
    contract MVM_L2ChainManagerOnL1 (0xf3d58D1794f2634d6649a978f2dc093898FEEBc0) {
    +++ description: None
      sourceHashes:
+        ["0x18e98a64fbfe011a7514d7a547900c02a3e0f9a49ab3413d517fd7e0e3c539dd","0x8be6c2abbd355799e149ebae677a3814685c6b43ebad0b7853fe236af7a84fe7"]
    }
```

Generated with discovered.json: 0xb81d3b00e3bf20bbf472f7ce4bf1ae1c9a9021bd

# Diff at Tue, 01 Oct 2024 10:53:04 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20211335
- current block number: 20211335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20211335 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x081D1101855bD523bA69A9794e0217F0DB6323ff) {
    +++ description: None
      values.$pastUpgrades:
+        [["2021-11-16T15:26:15.000Z",["0x8bF439ef7167023F009E24b21719Ca5f768Ecb36"]]]
      values.$upgradeCount:
+        1
    }
```

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-13T07:27:47.000Z",["0x8db636418F10d514c4c68235ee3d640dDBCC7a8a"]],["2024-06-29T01:46:35.000Z",["0x0D30F0d7934f53aaF6a1630A4c109AF4513a65cC"]]]
    }
```

```diff
    contract L1StandardBridge (0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract MVM_CanonicalTransaction (0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-13T07:28:59.000Z",["0xd87Da73F82abe83915d61342199A4690cfdf4718"]],["2024-06-29T01:46:35.000Z",["0xD8f38c831E5032d23065Eaaee8c0620e17c04D60"]]]
    }
```

```diff
    contract MVM_Verifier (0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract MVM_L2ChainManagerOnL1 (0xf3d58D1794f2634d6649a978f2dc093898FEEBc0) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

Generated with discovered.json: 0x8063b8a835380221625fb5e93e5b60a87eba1e12

# Diff at Fri, 30 Aug 2024 07:53:44 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20211335
- current block number: 20211335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20211335 (main branch discovery), not current.

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      receivedPermissions.4.via:
-        []
      receivedPermissions.3.via:
-        []
      receivedPermissions.2.via:
-        []
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x5fbf6a2b5d9a2a0956c6939ffdbce796e6a1638d

# Diff at Fri, 23 Aug 2024 09:53:22 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20211335
- current block number: 20211335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20211335 (main branch discovery), not current.

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract L1StandardBridge (0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract MVM_CanonicalTransaction (0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract MVM_Verifier (0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract MVM_L2ChainManagerOnL1 (0xf3d58D1794f2634d6649a978f2dc093898FEEBc0) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

Generated with discovered.json: 0xb23695bb53308f9952d1308824fe405e1d092e00

# Diff at Wed, 21 Aug 2024 10:04:08 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20211335
- current block number: 20211335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20211335 (main branch discovery), not current.

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[]}]
    }
```

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      assignedPermissions:
-        {"upgrade":["0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b","0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a","0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6","0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb","0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b","via":[]},{"permission":"upgrade","target":"0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a","via":[]},{"permission":"upgrade","target":"0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6","via":[]},{"permission":"upgrade","target":"0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb","via":[]},{"permission":"upgrade","target":"0xf3d58D1794f2634d6649a978f2dc093898FEEBc0","via":[]}]
    }
```

```diff
    contract MVM_CanonicalTransaction (0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48","0xD54c868362C2098E0E46F12E7D924C6A332952Dd"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48","via":[]},{"permission":"upgrade","target":"0xD54c868362C2098E0E46F12E7D924C6A332952Dd","via":[]}]
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[]}]
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8","via":[]}]
    }
```

```diff
    contract MVM_Verifier (0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[]}]
    }
```

```diff
    contract MVM_L2ChainManagerOnL1 (0xf3d58D1794f2634d6649a978f2dc093898FEEBc0) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21","via":[]}]
    }
```

Generated with discovered.json: 0xfd7a32c80d4acddc2de88f062b543c857fcaf921

# Diff at Fri, 09 Aug 2024 12:00:31 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 20211335
- current block number: 20211335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20211335 (main branch discovery), not current.

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      assignedPermissions.upgrade.4:
-        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
+        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
      assignedPermissions.upgrade.3:
-        "0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"
+        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
      assignedPermissions.upgrade.2:
-        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
+        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
      assignedPermissions.upgrade.1:
-        "0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb"
+        "0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a"
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      assignedPermissions.upgrade.1:
-        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
+        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
      assignedPermissions.upgrade.0:
-        "0xD54c868362C2098E0E46F12E7D924C6A332952Dd"
+        "0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"
    }
```

Generated with discovered.json: 0xe0e1aa09f815df21c7c4ef140cde5cbfb26bbb3e

# Diff at Fri, 09 Aug 2024 10:10:36 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20211335
- current block number: 20211335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20211335 (main branch discovery), not current.

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      assignedPermissions.admin:
-        ["0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b","0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a","0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6","0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb","0xf3d58D1794f2634d6649a978f2dc093898FEEBc0"]
      assignedPermissions.upgrade:
+        ["0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b","0xe70DD4dE81D282B3fa92A6700FEE8339d2d9b5cb","0x6A1DB7d799FBA381F2a518cA859ED30cB8E1d41a","0xf3d58D1794f2634d6649a978f2dc093898FEEBc0","0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"]
      values.$multisigThreshold:
-        "4 of 9 (44%)"
+++ severity: LOW
      values.getOwners:
-        ["0x1577D2b835f561BD021E3219Cd786181D0e17ff5","0x36B892a31b311E5e9960739A69D2dF0aa0F81A01","0x001088E383A00ff4ab36F37f7021Cb6d7B415751","0x217fD54d336f710F8aee19572dBfBf0B2297ed69","0xB383E1331dEE29864b68f7D84b0dC289F770d846","0x7a9059F4A6e50090e4f55994d465918200AB4454","0x02058Bb1d98D88087008F2ac1273584591380e3F","0xB961047013F974C5b6B6F8dA4402379525316550","0xa6D8941F935932a531A856C2e48046DA73a1098E"]
+++ severity: HIGH
      values.getThreshold:
-        4
      values.$members:
+        ["0x1577D2b835f561BD021E3219Cd786181D0e17ff5","0x36B892a31b311E5e9960739A69D2dF0aa0F81A01","0x001088E383A00ff4ab36F37f7021Cb6d7B415751","0x217fD54d336f710F8aee19572dBfBf0B2297ed69","0xB383E1331dEE29864b68f7D84b0dC289F770d846","0x7a9059F4A6e50090e4f55994d465918200AB4454","0x02058Bb1d98D88087008F2ac1273584591380e3F","0xB961047013F974C5b6B6F8dA4402379525316550","0xa6D8941F935932a531A856C2e48046DA73a1098E"]
      values.$threshold:
+        4
      values.multisigThreshold:
+        "4 of 9 (44%)"
    }
```

```diff
    contract RewardEscrowerMultisig (0x62478E4eeb4070fE399866aB05e821AB97200947) {
    +++ description: None
      values.$multisigThreshold:
-        "2 of 4 (50%)"
      values.getOwners:
-        ["0x36B892a31b311E5e9960739A69D2dF0aa0F81A01","0x1577D2b835f561BD021E3219Cd786181D0e17ff5","0xa6D8941F935932a531A856C2e48046DA73a1098E","0x26eC4FF77DF305d5a9A7660E046dd1c06ce517f6"]
      values.getThreshold:
-        2
      values.$members:
+        ["0x36B892a31b311E5e9960739A69D2dF0aa0F81A01","0x1577D2b835f561BD021E3219Cd786181D0e17ff5","0xa6D8941F935932a531A856C2e48046DA73a1098E","0x26eC4FF77DF305d5a9A7660E046dd1c06ce517f6"]
      values.$threshold:
+        2
      values.multisigThreshold:
+        "2 of 4 (50%)"
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48","0xD54c868362C2098E0E46F12E7D924C6A332952Dd"]
      assignedPermissions.upgrade:
+        ["0xD54c868362C2098E0E46F12E7D924C6A332952Dd","0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48"]
    }
```

Generated with discovered.json: 0x875c4da9f3fbdd0fee44fd890a860a348e3914cc

# Diff at Tue, 30 Jul 2024 11:12:48 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b2b6471ff62871f4956541f42ec025c356c08f7e block: 20211335
- current block number: 20211335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20211335 (main branch discovery), not current.

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      fieldMeta:
+        {"getOwners":{"severity":"LOW"},"getThreshold":{"severity":"HIGH"}}
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: None
      fieldMeta:
+        {"StateCommitmentChain":{"severity":"HIGH","description":"Manages the L2 state on Ethereum. L2 state batches can be appended here by proposers."}}
    }
```

Generated with discovered.json: 0xc2b133e2d28061b2f2999510d44b3619992bd7a1

# Diff at Mon, 01 Jul 2024 11:22:03 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b5540be6f0b9cb1f69a05dba32413b0eae0acbf4 block: 19926649
- current block number: 20211335

## Description

Small upgrade of LockingInfo and LockingPool to add a `withdraw()` function that allows whitelisted sequencers to withdraw their collateral.
No other changes.

## Watched changes

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      upgradeability.implementation:
-        "0x8db636418F10d514c4c68235ee3d640dDBCC7a8a"
+        "0x0D30F0d7934f53aaF6a1630A4c109AF4513a65cC"
      implementations.0:
-        "0x8db636418F10d514c4c68235ee3d640dDBCC7a8a"
+        "0x0D30F0d7934f53aaF6a1630A4c109AF4513a65cC"
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      upgradeability.implementation:
-        "0xd87Da73F82abe83915d61342199A4690cfdf4718"
+        "0xD8f38c831E5032d23065Eaaee8c0620e17c04D60"
      implementations.0:
-        "0xd87Da73F82abe83915d61342199A4690cfdf4718"
+        "0xD8f38c831E5032d23065Eaaee8c0620e17c04D60"
    }
```

## Source code changes

```diff
.../LockingInfo/LockingInfo.sol                    | 41 +++++++++++++++++++++-
 .../LockingPool/LockingPool.sol                    | 31 ++++++++++++++++
 2 files changed, 71 insertions(+), 1 deletion(-)
```

Generated with discovered.json: 0xa6118ecf8ee031edb689b088ecd67c6ab3dce64a

# Diff at Wed, 22 May 2024 16:35:57 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@7eae7b47a410c2b8cc7e6a7d7a0bc841a31c6e83 block: 19866806
- current block number: 19926649

## Description

One new signer (`0x1577D2b835f561BD021E3219Cd786181D0e17ff5`) is added to Metis Multisig and RewardEscrowerMultisig, which also gains another signer from Metis Multisig.

## Watched changes

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      upgradeability.threshold:
-        "4 of 8 (50%)"
+        "4 of 9 (44%)"
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.8:
+        "0xa6D8941F935932a531A856C2e48046DA73a1098E"
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.7:
-        "0xa6D8941F935932a531A856C2e48046DA73a1098E"
+        "0xB961047013F974C5b6B6F8dA4402379525316550"
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.6:
-        "0xB961047013F974C5b6B6F8dA4402379525316550"
+        "0x02058Bb1d98D88087008F2ac1273584591380e3F"
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.5:
-        "0x02058Bb1d98D88087008F2ac1273584591380e3F"
+        "0x7a9059F4A6e50090e4f55994d465918200AB4454"
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.4:
-        "0x7a9059F4A6e50090e4f55994d465918200AB4454"
+        "0xB383E1331dEE29864b68f7D84b0dC289F770d846"
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.3:
-        "0xB383E1331dEE29864b68f7D84b0dC289F770d846"
+        "0x217fD54d336f710F8aee19572dBfBf0B2297ed69"
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.2:
-        "0x217fD54d336f710F8aee19572dBfBf0B2297ed69"
+        "0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.1:
-        "0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
+        "0x36B892a31b311E5e9960739A69D2dF0aa0F81A01"
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.0:
-        "0x36B892a31b311E5e9960739A69D2dF0aa0F81A01"
+        "0x1577D2b835f561BD021E3219Cd786181D0e17ff5"
    }
```

```diff
    contract RewardEscrowerMultisig (0x62478E4eeb4070fE399866aB05e821AB97200947) {
    +++ description: Escrows staking rewards for Sequencers.
      upgradeability.threshold:
-        "2 of 2 (100%)"
+        "2 of 4 (50%)"
      values.getOwners.3:
+        "0x26eC4FF77DF305d5a9A7660E046dd1c06ce517f6"
      values.getOwners.2:
+        "0xa6D8941F935932a531A856C2e48046DA73a1098E"
      values.getOwners.1:
-        "0x26eC4FF77DF305d5a9A7660E046dd1c06ce517f6"
+        "0x1577D2b835f561BD021E3219Cd786181D0e17ff5"
      values.getOwners.0:
-        "0xa6D8941F935932a531A856C2e48046DA73a1098E"
+        "0x36B892a31b311E5e9960739A69D2dF0aa0F81A01"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19866806 (main branch discovery), not current.

```diff
    contract GnosisSafe (0x62478E4eeb4070fE399866aB05e821AB97200947) {
    +++ description: None
      name:
-        "GnosisSafe"
+        "RewardEscrowerMultisig"
    }
```

Generated with discovered.json: 0xe1b1004c8e1e55d7df21acfdc86aae2a9e021b38

# Diff at Tue, 14 May 2024 07:37:14 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@0dcad16d442c9306c666eb55cc246f5202105346 block: 19810457
- current block number: 19866806

## Description

Sequencer relatives and sequencing rewards are now ignored in watch mode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19810457 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract EqbToken (0x0Cf6ab3c169B0169E35aD58D350CbACdaF80E139)
    +++ description: None
```

```diff
-   Status: DELETED
    contract BeaconProxy (0x66c7674732357b01B3E9a8F94A05C411BeA1767A)
    +++ description: None
```

Generated with discovered.json: 0x759b0a0e3864e323491cdd0f35fd5e8153894b95

# Diff at Mon, 06 May 2024 10:30:49 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@db9818837028c52979d74016bb4f011aa0545e1f block: 19761802
- current block number: 19810457

## Description

### Enki liquid Metis staking

A sequencer is added to the LockingPool at index 4. It seems to belong to [Enki](https://enkixyz.com/), a new liquid staking protocol on Metis L2.
Enki deployed multiple contracts on L1 (Dealer, SequencerAgent) and L2 (eMetisMinter) to support their liquid staking protocol.
The METIS gets bridged natively from L2 (eMetisMinter) to the Dealer contract on L1 and then deposited by SequencerAgent contracts through the Dealer to the standard LockingInfo contract. Rewards accrue to eMetisMinter on L2.

### Rewards change

METIS rewards for sequencers have been increased by ~50% to 0.001504744 METIS (~10 cents, or 25% APY for 20k METIS per sequencer) per L1 block (L1 block because L2 block times are dynamic).

## Watched changes

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      values.BLOCK_REWARD:
-        1504744000000000
+        2245402873000000
      values.rewardPerBlock:
-        1504744000000000
+        2245402873000000
    }
```

```diff
+   Status: CREATED
    contract BeaconProxy (0x66c7674732357b01B3E9a8F94A05C411BeA1767A)
    +++ description: None
```

## Source code changes

```diff
.../contracts/interfaces/IERC1967.sol              |  26 +++
 .../contracts/interfaces/draft-IERC1822.sol        |  20 ++
 .../contracts/proxy/ERC1967/ERC1967Upgrade.sol     | 157 +++++++++++++
 .../@openzeppelin/contracts/proxy/Proxy.sol        |  86 ++++++++
 .../contracts/proxy/beacon/BeaconProxy.sol         |  61 ++++++
 .../contracts/proxy/beacon/IBeacon.sol             |  16 ++
 .../@openzeppelin/contracts/utils/Address.sol      | 244 +++++++++++++++++++++
 .../@openzeppelin/contracts/utils/StorageSlot.sol  | 138 ++++++++++++
 .../metis/ethereum/.code/BeaconProxy/meta.txt      |   2 +
 9 files changed, 750 insertions(+)
```

Generated with discovered.json: 0x32cd4835f42450c41cf18b3710f155a0ea983391

# Diff at Sat, 27 Apr 2024 06:12:10 GMT:

- chain: ethereum
- author: Bartek Kiepuszewski (<bkiepuszewski@gmail.com>)
- comparing to: main@137703a8d89fb4befd7908b97b5e85939d7d2e88 block: 19726038
- current block number: 19744803

## Description

Owners of StateCommitment Chains and ProxyAdmin that upgrades LockingPool and LockingInfo contracts changed from EOA to Metis MultiSig

## Watched changes

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      values.owner:
-        "0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

```diff
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8) {
    +++ description: None
      values.owner:
-        "0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

```diff
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6) {
    +++ description: None
      upgradeability.admin:
-        "0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      values.owner:
-        "0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
+        "0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21"
    }
```

Generated with discovered.json: 0x94a766214a80c0a94393fcb2824015d182ebffe2

# Diff at Wed, 24 Apr 2024 15:11:42 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.githum.com>)
- comparing to: main@c8ed50df909cddbb2e3d9ea318326016eb2de775 block: 19531985
- current block number: 19726038

## Description

Discovery now includes the addresses related to the Metis sequencer decentralization efforts.
The current discovered.json in ProtocolBeat shows a good overview.
Batches still get posted to `0xFf00000000000000000000000000000000001088`.
The logic for the Sequencer Pool MPC that results in posted hash batches on Ethereum is off-chain and does not get verified on ethereum.
LockinPool, LockingInfo (via ProxyAdmin) and SCC have an EOA as Admin.

### LockingInfo

Escrow for METIS locked by bonded Sequencers.

### LockingPool

Registry for Sequencers and the MPC address. Four sequencers are currently bonded of which 3 are funded by Metis and 1 is funded by Equilibria Finance.

### rewardPayer Multisig

2/2 Multisig that funds sequencing rewards.

### StakingPool and StakingPoolManager

Deployed by Equilibria Finance. StakingPool is registered as a Sequencer owner (manages a Sequencer).
Currently not included in discovery as it seems to be external to Metis.

## Watched changes

```diff
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48) {
    +++ description: None
      values.rewardPayer:
-        "0x0000000000000000000000000000000000000000"
+        "0x62478E4eeb4070fE399866aB05e821AB97200947"
    }
```

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: None
      values.BondManager:
-        "0xf51B9C9a1c12e7E48BEC15DC358D0C1f0d7Eb3be"
+        "0x595801b85628ec6979C420988b8843A40F850528"
    }
```

```diff
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd) {
    +++ description: None
      values.BLOCK_REWARD:
-        761000000000000
+        1504744000000000
      values.mpcAddress:
-        "0x0000000000000000000000000000000000000000"
+        "0xD294A6f4287edbFeBF9d57B79ce657BD33bB8b3b"
      values.rewardPerBlock:
-        761000000000000
+        1504744000000000
      values.sequencers.3:
+        ["58634578080235465000000",0,2,2,0,0,0,1,"0x735Aad08c5eF7620b6422E85613f8335Ec07b573","0x31e623DCb8B43aD4d05aAA6209574cf336980590","0xa3f2635f4d555f68f7be80fcf7b13ec9ecdf09365e6a57f6c5f513aa1d1af4565e53a0612e4e4a97124aa95cc17a3e56b5da1afb21c41d9cdb7e5264380a0790","0x0Cf6ab3c169B0169E35aD58D350CbACdaF80E139",2]
      values.sequencers.2:
+        ["20000000000000000000000","341195111000000000000",1,1,0,0,0,1,"0x24194DFB135B33507a8F05C3F9Ada922F40CE3Ff","0xAfF606251d8540f97Ca2Db12774C0147A170aB9e","0x713de5a736a196d0d65fc7e5d8cd716086d099fbaee929774752f2e8e370105e2d90e846d64167ea59a95160277abddf004660c6dac47f5c92a0f00234fe7000","0x0000000000000000000000000000000000000000",2]
      values.sequencers.1:
+        ["20000000000000000000000","386890878000000000000",1,1,0,0,0,1,"0xe8D97563Cfd919F1B9F7cE0049346e8796148CD5","0xa233Cc81fC6C12e3318eA71EC5D7bBA78C706b04","0x1674b9842e300ab236bf6cedfea92e80a04cc7f12bbff2ff35b01295380d9211a9861a40867a4a04c6a89ee0a022f7afccbb5dddb87d622e1ddff9bd2069c7e8","0x0000000000000000000000000000000000000000",2]
      values.sequencers.0:
+        ["20000000000000000000000","431750306000000000000",1,1,0,0,0,1,"0x05B755a8B2fEc50391B5C38B2afB206Ba0e8e50E","0xEcA7Ae7dE0d1978DF299a547Ee66c4503fBa474D","0x4d5e02936a222d68b5d423e566828d8c67ca2290cf428254c44c7be458b33decec1fe85d900756811366e2d19baeb2fe81b46ce10c1863e00d811e68a4e76c9f","0x0000000000000000000000000000000000000000",2]
    }
```

```diff
-   Status: DELETED
    contract BondManager (0xf51B9C9a1c12e7E48BEC15DC358D0C1f0d7Eb3be)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EqbToken (0x0Cf6ab3c169B0169E35aD58D350CbACdaF80E139)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BondManager (0x595801b85628ec6979C420988b8843A40F850528)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x62478E4eeb4070fE399866aB05e821AB97200947)
    +++ description: None
```

## Source code changes

```diff
.../contracts/L1/verification/BondManager.sol      |  26 +-
 .../contracts/L1/verification/IBondManager.sol     |   1 +
 .../contracts/libraries/utils/Lib_Uint.sol         |  39 ++
 .../{.code@19531985 => .code}/BondManager/meta.txt |   2 +-
 .../access/OwnableUpgradeable.sol                  |  95 +++++
 .../proxy/utils/Initializable.sol                  | 138 +++++++
 .../token/ERC20/ERC20Upgradeable.sol               | 395 +++++++++++++++++++
 .../token/ERC20/IERC20Upgradeable.sol              |  82 ++++
 .../ERC20/extensions/IERC20MetadataUpgradeable.sol |  28 ++
 .../utils/AddressUpgradeable.sol                   | 195 ++++++++++
 .../utils/ContextUpgradeable.sol                   |  37 ++
 .../ethereum/.code/EqbToken/contracts/EqbToken.sol |  24 ++
 .../metis/ethereum/.code/EqbToken/meta.txt         |   2 +
 .../implementation/contracts/GnosisSafe.sol        | 422 +++++++++++++++++++++
 .../implementation/contracts/base/Executor.sol     |  27 ++
 .../contracts/base/FallbackManager.sol             |  53 +++
 .../implementation/contracts/base/GuardManager.sol |  50 +++
 .../contracts/base/ModuleManager.sol               | 133 +++++++
 .../implementation/contracts/base/OwnerManager.sol | 149 ++++++++
 .../implementation/contracts/common/Enum.sol       |   8 +
 .../contracts/common/EtherPaymentFallback.sol      |  13 +
 .../contracts/common/SecuredTokenTransfer.sol      |  35 ++
 .../contracts/common/SelfAuthorized.sol            |  16 +
 .../contracts/common/SignatureDecoder.sol          |  36 ++
 .../implementation/contracts/common/Singleton.sol  |  11 +
 .../contracts/common/StorageAccessible.sol         |  47 +++
 .../contracts/external/GnosisSafeMath.sol          |  54 +++
 .../contracts/interfaces/ISignatureValidator.sol   |  20 +
 .../.code/GnosisSafe/implementation/meta.txt       |   2 +
 .../.code/GnosisSafe/proxy/GnosisSafeProxy.sol     | 155 ++++++++
 .../metis/ethereum/.code/GnosisSafe/proxy/meta.txt |   2 +
 31 files changed, 2286 insertions(+), 11 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19531985 (main branch discovery), not current.

```diff
+   Status: CREATED
    contract LockingInfo (0x0fe382b74C3894B65c10E5C12ae60Bbd8FAf5b48)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x8FbB8D00f7621B68F219B0B18738F07aF513D5C8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LockingPool (0xD54c868362C2098E0E46F12E7D924C6A332952Dd)
    +++ description: None
```

Generated with discovered.json: 0x61dd6c8c90be3d312520dbd91d547e88fa6b5daf

# Diff at Thu, 28 Mar 2024 10:22:25 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@dd32bb06b292cc8459fb09925454ee3a90f5c27e block: 19489325
- current block number: 19531985

## Description

Update discovery to include the multisig threshold.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19489325 (main branch discovery), not current.

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: Can pause, censor, instantly upgrade the bridge and upgrade other critical contracts in the system.
      upgradeability.threshold:
+        "4 of 8 (50%)"
    }
```

Generated with discovered.json: 0x32ada392a2476f61c6a679a370ed6032290b3273

# Diff at Fri, 22 Mar 2024 09:39:12 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@0bfaf274e094a51da737f99f9979af9d44884387 block: 19432288
- current block number: 19489325

## Description

The State Commitment Chain (SCC) is upgraded to a new implementation behind a proxy and the default proposer is changed.

### Decentralized proposer changes in the SCC

The SCC now disregards the Canonical Transaction Chain (CTC).
The logic for accepting state batches from permissionless proposers in the SCC is now present in appendStateBatch(), but the BondManager still disqualifies any non-default proposer and thus in practice the sequencer is still centralized until the BondManager code gets updated to actually verify collateralization when called.

The old SCC rejected any third party state batches during a 'SEQUENCER_PUBLISH_WINDOW' of half a year, which effectively made the default sequencer the only one. This has now been deprecated in the new SCC implementation.

## Watched changes

```diff
    contract Lib_AddressManager (0x918778e825747a892b17C66fe7D24C618262867d) {
    +++ description: None
      values._1088_MVM_Proposer:
-        "0x9cB01d516D930EF49591a05B09e0D33E6286689D"
+        "0xf3CEB4C2ef996CdBc95C4E18c6D0CA988CC09040"
+++ description: Manages the L2 state on Ethereum. L2 state batches can be appended here by proposers.
+++ type: CODE_CHANGE
+++ severity: HIGH
      values.StateCommitmentChain:
-        "0xf209815E595Cdf3ed0aAF9665b1772e608AB9380"
+        "0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6"
    }
```

```diff
-   Status: DELETED
    contract StateCommitmentChain (0xf209815E595Cdf3ed0aAF9665b1772e608AB9380)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StateCommitmentChain (0xA2FaAAC9120c1Ff75814F0c6DdB119496a12eEA6)
    +++ description: None
```

## Source code changes

```diff
.../ICanonicalTransactionChain.sol => /dev/null    | 441 ---------------------
 .../libraries/rlp/Lib_RLPWriter.sol => /dev/null   | 208 ----------
 .../utils/Lib_Bytes32Utils.sol => /dev/null        |  47 ---
 .../utils/Lib_BytesUtils.sol => /dev/null          | 127 ------
 .../@openzeppelin/contracts/access/Ownable.sol     |   0
 .../@openzeppelin/contracts/utils/Context.sol      |   0
 .../contracts/L1/rollup/IChainStorageContainer.sol |  62 +--
 .../contracts/L1/rollup/IStateCommitmentChain.sol  |  55 +--
 .../contracts/L1/verification/IBondManager.sol     |   1 +
 .../contracts/MVM/MVM_StateCommitmentChain.sol}    | 330 +++++----------
 .../contracts/libraries/codec/Lib_OVMCodec.sol     |   3 -
 .../libraries/resolver/Lib_AddressManager.sol      |   0
 .../libraries/resolver/Lib_AddressResolver.sol     |   0
 .../contracts/libraries/rlp/Lib_RLPReader.sol      |   0
 .../contracts/libraries/utils/Lib_MerkleTree.sol   |   0
 .../contracts/libraries/utils/Lib_Uint.sol         |  39 ++
 .../StateCommitmentChain/implementation/meta.txt   |   2 +
 .../StateCommitmentChain/meta.txt => /dev/null     |   2 -
 .../contracts/chugsplash/L1ChugSplashProxy.sol     | 278 +++++++++++++
 .../interfaces/iL1ChugSplashDeployer.sol           |   9 +
 .../.code/StateCommitmentChain/proxy/meta.txt      |   2 +
 21 files changed, 459 insertions(+), 1147 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19432288 (main branch discovery), not current.

```diff
    contract StateCommitmentChain (0xf209815E595Cdf3ed0aAF9665b1772e608AB9380) {
    +++ description: None
      values.getLastSequencerTimestampByChainId:
-        1710389927
+        [0,0,0,0,0]
      values.getTotalBatchesByChainId:
-        22918
+        [0,0,0,0,0]
      values.getTotalElementsByChainId:
-        15213630
+        [0,0,0,0,0]
      errors:
+        {"getLastSequencerTimestampByChainId":"Too many values. Update configuration to explore fully","getTotalBatchesByChainId":"Too many values. Update configuration to explore fully","getTotalElementsByChainId":"Too many values. Update configuration to explore fully"}
    }
```

Generated with discovered.json: 0xb4944b31e0a3f27a1a1f785c95fb0e29a6338e7a

# Diff at Thu, 14 Mar 2024 09:14:30 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@af87effd99a7b745cb97368cfbb16dc82443174a block: 18833503
- current block number: 19432288

## Description

Two signers are added to the multisig.

## Watched changes

```diff
    contract Metis Multisig (0x48fE1f85ff8Ad9D088863A42Af54d06a1328cF21) {
    +++ description: None
      values.getOwners[7]:
+        "0xa6D8941F935932a531A856C2e48046DA73a1098E"
      values.getOwners[6]:
+        "0xB961047013F974C5b6B6F8dA4402379525316550"
+++ description: Array of the multisig signers
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.5:
-        "0xa6D8941F935932a531A856C2e48046DA73a1098E"
+        "0x02058Bb1d98D88087008F2ac1273584591380e3F"
+++ description: Array of the multisig signers
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.4:
-        "0xB961047013F974C5b6B6F8dA4402379525316550"
+        "0x7a9059F4A6e50090e4f55994d465918200AB4454"
+++ description: Array of the multisig signers
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.3:
-        "0x02058Bb1d98D88087008F2ac1273584591380e3F"
+        "0xB383E1331dEE29864b68f7D84b0dC289F770d846"
+++ description: Array of the multisig signers
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.2:
-        "0x7a9059F4A6e50090e4f55994d465918200AB4454"
+        "0x217fD54d336f710F8aee19572dBfBf0B2297ed69"
+++ description: Array of the multisig signers
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.1:
-        "0xB383E1331dEE29864b68f7D84b0dC289F770d846"
+        "0x001088E383A00ff4ab36F37f7021Cb6d7B415751"
+++ description: Array of the multisig signers
+++ type: PERMISSION
+++ severity: LOW
      values.getOwners.0:
-        "0x217fD54d336f710F8aee19572dBfBf0B2297ed69"
+        "0x36B892a31b311E5e9960739A69D2dF0aa0F81A01"
    }
```

Generated with discovered.json: 0xd3b550ff7c80b542babb88f19ab684dbc8a006b9

# Diff at Thu, 21 Dec 2023 10:01:06 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@e3ed8c1fec052d9121fe4f20c32a54980307e76e

## Description

The total supply of the Metis Token has been increased to 10000000.

## Watched changes

```diff
    contract MToken (0x9E32b13ce7f2E80A01932B42553652E053D6ed8e) {
      values.totalSupply:
-        "5410000510000000000000000"
+        "10000000000000000000000000"
    }
```

