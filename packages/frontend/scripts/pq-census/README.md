# pq-census

Builds `src/pages/pqai/census/census.json`: how many Ethereum mainnet transactions per day verify pre-quantum cryptography through precompiles. It feeds the activity chart on `/pqai`.

## 1. Scan

```sh
PQ_CENSUS_RPC_URL=<archive node with debug_traceBlockByNumber> \
  tsx scripts/pq-census/scan.ts --days 365 [--concurrency 12]
```

Re-executes every block with the node's native `callTracer` and stores the precompile calls in `.cache/blocks/<first block>.jsonl.gz`, one file per 1,000 blocks. Chunks are scanned newest first and skipped once they exist, so the scan can be stopped and restarted at any time, and a longer `--days` only adds older blocks. `--to <block>` pins the newest block.

On an Erigon archive node on the local network it scans about 50 blocks/s, so a year takes about 15 hours. The traces run to about 1.5 MB per block, so keep the traffic local: if the node sits behind a public hostname, set `PQ_CENSUS_RPC_IP` to its local address. The scan waits whenever the node falls more than a minute behind the chain.

Parity-style `trace_*` methods omit precompile calls. A JS tracer can filter on the node but is about ten times slower.

## 2. Aggregate

```sh
PQ_CENSUS_RPC_URL=<any mainnet RPC> tsx scripts/pq-census/aggregate.ts --days 365
```

Reads the newest contiguous run of chunks, up to the `--days` window (older chunks a refresh leaves behind stay out), and counts transactions per UTC day for the days the run covers in full (day boundaries come from block timestamps and are cached in `.cache/day-starts.json`). A transaction counts when at least one of its recorded precompile calls did not revert; a `modexp` call counts only over a known curve field or an RSA-sized modulus. Writes `census.json` with the window it covers and whether that window is complete.

Frame transactions (EIP-8141) need not be signed with secp256k1, so the scan must tell how they are signed before the census counts them. The chunks don't keep transaction types, so the aggregate stops if the window reaches a mainnet fork missing from `CHECKED_FORKS` in `aggregate.ts` (blob-parameter-only forks pass), and if the newest block holds a transaction type other than 0 to 4.

Rerun it whenever the scan has added chunks, and commit the result.

## Keeping the daily trend current

A running scan works through the block range it saw at start, so it never reaches newer blocks. Restart it: it scans the new blocks first, then carries on with the backfill. Then rerun the aggregate. The trend gains a point per full UTC day.
