# Withdrawal without Tacit

On 31 December 2026 two ways out ran on a local fork of Ethereum from block 26,752,316, Starfish block 601. The [reviewed page](https://etherscan.io/address/0x000000007B0abD51C00a2f8ECfC625d983FD1eCA#readContract#F20) ran in Chromium. Every host except our own computer was blocked, with the Chromium option `--host-resolver-rules="MAP * ~NOTFOUND , EXCLUDE 127.0.0.1"`. A block of HTTP alone is not enough, since the page also reaches Tacit's leader through Nostr relays. All keys were fresh.

| Way | Who has to act | What we did not run |
| --- | --- | --- |
| [A new leader](#a-new-leader) | anyone with a large server | the two block proofs |
| [Closing the chain](#closing-the-chain) | you, after 30 days | nothing |

## Prepare an account

1. Check out [Tacit's repository](https://github.com/z0r0z/tacit/tree/14a7d928a515a985a41998ef601b5827820ed89b). In `contracts/starfish/node` run `cargo build --release --locked --bin tacit-node-v2` in the image `rust:1.95`.
2. Fork Ethereum with Anvil 1.8.6 and `--chain-id 1`. The RPC has to serve old state and logs back to block 26,645,808. Replace the code of both [verifiers](https://etherscan.io/address/0x000000000000001a8f86d612db457d7c0252a282#code) (`verifierAt`) with a contract that accepts any proof: `cast rpc anvil_setCode <verifier> 0x600160005260206000f3`.
3. Start [`starfish-leader/leader.mjs`](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/starfish-leader/leader.mjs#L1-L30) with a new key that holds no seat. Set `PROVER_ZIREN` to `tacit-node-v2 native {input} {out}` and `PROVER_SP1` to `stub`. Also set `RPC_URL`, `BLOCKS` (the chain contract), `FROM_BLOCK=26645808`, `LEADER_KEY`, `NODE_BIN` and `NODE_ADDR`. Give the key's address ETH. It reads all blocks from Ethereum in a few minutes.
4. [Save the page](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-starfish/verificationSteps-network.md#two-copies-of-one-file) and serve it from `127.0.0.1`. In its settings enter the fork, tick "Trust only my own node", switch the house leader off and add your own.
5. Make an account from 24 words and deposit 0.1 ETH. Move the clock 20 minutes past the last block. Run `cast rpc anvil_mine 3` after each transaction and each change of the clock, since the leader reads two blocks behind. The leader lands block 602 with the deposit.

## Post a withdrawal

Stop the leader and switch all leaders off in the page. Enter 0.03 ETH and a fresh address. Choose "Skip leaders: post it to Ethereum yourself". The wallet calls `force`. It uses 4.96 million gas and holds an escrow of 0.0013 ETH for the leader that lands it.

## A new leader

A second leader with another new key and no seat found the posted withdrawal in Ethereum's logs. It waited until 20 minutes had passed since block 602. Then it landed block 603. The recipient got 0.02996999 ETH. On 1 January 2027 a posted withdrawal of 30 DAI paid out 29.96999999 DAI the same way.

On Ethereum this block also needs a Ziren proof and an SP1 proof. The [provers](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/docs/REPRODUCE-BETA.md) are public. We made no proof, since our computer has 23 GB of memory. Tacit published these figures:

| Machine | Ziren proof | Memory in use |
| --- | --- | --- |
| [Tacit's server](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/dapp/starfish/leaders/index.html#L464-L468), 96 cores (EPYC 9655) | 216 seconds | 62 GB |
| [Test server](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/contracts/starfish/programs/ziren-beta-proof/README.md?plain=1#L24-L25), 64 cores (EPYC 7D12) | 84 minutes | 53 GB |

Tacit's server makes the SP1 proof on a GPU with 96 GB in 30 seconds. The second machine is too slow for the released leader. A block has to land [within one hour](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/contracts/starfish/src/TacitBlocksV2.sol#L1244) of the time it names. The leader [names the time](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/starfish-leader/leader.mjs#L824) before it starts to prove.

## Closing the chain

We went back to the posted withdrawal, restored the real verifiers and landed no more blocks.

1. Move the clock 30 days past the posting. `freeze` still reverts with `NotStuck`. After one more hour it is open to anyone.
2. In the page open "Emergency exit" under the account and then "Freeze a stopped chain". Tick "Ask no leader" and freeze. The page rebuilds the chain's state from the logs of all 602 blocks.
3. Start the exit and confirm the warning. The page sends `commit`. After one hour press "Start the emergency exit" and confirm again. The page then sends `bind`, which publishes two keys that link all your payments. The payout goes to the connected wallet. The first address committed stays fixed.
4. After one day enter the 24 words again, tick "Ask no leader" and press "Pay out to 0x…". The page sends one `exit` for all assets and one `withdraw` for each.

| Transaction | Gas |
| --- | --- |
| `freeze` | 277,699 |
| `commit` | 46,971 |
| `bind` | 178,554 |
| `exit` | 2,908,904 |
| `withdraw` | 35,448 |

The contract paid 0.1001 ETH to the connected wallet, the full balance without the 0.1% withdrawal fee. Your node has to serve logs back to block 26,645,808.

The 30 days start with a posted payment. A chain where no one posts [never closes](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/contracts/starfish/src/TacitBlocksV2.sol#L1343-L1358). We did not reclaim the escrow, which `refundForced` returns after the freeze.
