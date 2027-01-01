# Withdrawal without StarkWare's sequencers

The pool lives on Starknet. A withdrawal needs a Starknet block, and Ethereum accepts new Starknet blocks from two operators only. We tried every other path on a local fork of Ethereum at [block 26,752,290](https://etherscan.io/block/26752290), 31 December 2026. None released funds.

## Paths on Ethereum

1. Start `anvil --fork-url https://mainnet.gateway.tenderly.co --fork-block-number 26752290`.
2. Send each call below with `cast` from an account without a role. `Starknet` is the [core contract](https://etherscan.io/address/0xc662c410C0ECf747543f5bA90660f6ABeBD9C8c4#code). `STRKBridge` is the [escrow](https://etherscan.io/address/0xcE5485Cfb26914C5dcE00B9BAF0580364daFC7a4#code) that holds the STRK of Starknet. `STRK` is `0xCa14007Eff0dB1f8135f4C25B34De49AB0d42766`, `pool` the Starknet address [below](#paths-in-the-pool) and `apply_actions` its selector `0x246333a752c1ac637ff1591c5c885e27d56060d241a29aad8475072da0777db`.

| Call | Result |
| --- | --- |
| `Starknet.updateState([0], 0, 0)` | reverts with `ONLY_OPERATOR` |
| `Starknet.updateStateKzgDA([0], [])` | reverts with `ONLY_OPERATOR` |
| `STRKBridge.withdraw(STRK, 1e18, you)` | reverts with `INVALID_MESSAGE_TO_CONSUME` |
| `STRKBridge.depositReclaim(STRK, 1e18, 1, 0)` | reverts with `NO_MESSAGE_TO_CANCEL` |
| `Starknet.sendMessageToL2(pool, apply_actions, [1])` with 0.01 ETH | succeeds, only records the message |

- The bridge pays out only after a Starknet block has sent it a message. The operators post that block to Ethereum.
- To cancel a deposit from Ethereum to Starknet, call `depositCancelRequest`, wait 432,100 seconds (five days) and call `depositReclaim`. That returns a deposit Starknet never processed. It does not reach funds in the pool.
- No function takes a storage proof against `stateRoot()`. The root proves your balance on Starknet, yet no contract pays out on it.

`isOperator` returns true for [one account](https://etherscan.io/address/0x2C169DFe5fBbA12957Bdd0Ba47d9CEDbFE260CA7) and a [3/12 multisig](https://etherscan.io/address/0xF6b0B3e8f57396CecFD788D60499DB49Ee6AbC6B) of Starknet's security council. If StarkWare's sequencers stop, that multisig has to post a proven block with your withdrawal. Otherwise governance has to appoint a new operator or upgrade the contracts.

## Paths in the pool

We read the class of the [pool](https://voyager.online/contract/0x040337b1af3c663e86e333bab5a4b28da8d4652a15a69beee2b677776ffe812a) at Starknet block 20,380,965, through `https://starknet-rpc.publicnode.com`. The class hash is `0x6d163f2b27df0f53c5b0d019366261ba8034af1bef949dee920a60fe58bcf83`.

1. `starknet_getClassAt` lists no `L1_HANDLER` entry point. A message from Ethereum cannot trigger the pool.
2. Users move funds only through [apply_actions](https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/packages/privacy/src/privacy.cairo#L784-L843). It takes withdrawals and private payments alike. `starknet_call` on it with the calldata `[0, 1]` fails with `EMPTY_PROOF_FACTS`.
3. The pool has no public way out without a proof. Any Starknet account can submit a withdrawal with a fresh proof. The pool then asks for neither the screener's signature nor a paymaster.

While the sequencers run, you can prove a withdrawal with [your own prover](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-prover.md) and submit it yourself. We have not run a whole withdrawal this way.
