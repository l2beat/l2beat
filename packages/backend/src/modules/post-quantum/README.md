# Ethereum precompile activity

## Rollout

Choose `POST_QUANTUM_FIRST_DAY` before the first backfill. Each UTC day runs
one billed Dune query. Changing the first day or the stored data version
replays the configured range. Version 2 changes MODEXP classification and
checks the transaction indices of traces.

Enable `POST_QUANTUM_NODE_CHECKS` before backfilling if the Ethereum endpoint
supports historical `debug_traceBlockByNumber` with the call tracer and
returns a transaction hash on every trace. Test a recent day first. An RPC
failure causes another billed Dune read on retry.

With checks enabled, up to 100 incomplete blocks per day can be filled from
RPC. The indexer compares the transaction count and qualifying hashes of one
complete Dune block with RPC. It searches forward from the preferred sample
and wraps to the start of the day. The remaining blocks have aggregate checks
only. A missing trace replaced by another from the same transaction can pass.

## Recover a missing day

A day still incomplete three days after it ends is stored as `missing` and
the indexer advances. Switching on node checks later leaves the saved height
unchanged. Deleting the missing row alone does not schedule another read.

1. Find the affected UTC dates in `CurveVerifyingTxsDaily` where `status = 'missing'`.
   Confirm Dune has caught up or the RPC can fill the gap.
2. Estimate the cost before replaying. Every day from the earliest gap through
   the latest finished day will be billed again, including complete days.
   If a long replay is too expensive, leave the gaps visible until a targeted
   repair is available.
3. Stop the indexer and record its current `IndexerState` row. For
   `curve_verifying_txs_indexer` only, move `safeHeight` back to the Unix
   timestamp in seconds of midnight UTC **at the start of the earliest
   missing day**. Keep the config hash and first day unchanged.
4. Restart and check that the affected dates now have status `complete` and
   the indexer catches up. The indexer upserts each day as it goes.

## Check the query

Run the backend tests with `POST_QUANTUM_DUNE_TEST_KEY` set to opt into one
billed query against synthetic traces. The default tests make no Dune calls.
Before Glamsterdam activates on mainnet, verify Dune's gas columns against
post-fork headers and receipts. Their gas totals can differ under
[EIP-8037](https://eips.ethereum.org/EIPS/eip-8037#receipt-semantics).
