# pq-census

Builds `src/pages/pqai/census/census.json`: which contracts and accounts verify pre-quantum cryptography through precompiles on Ethereum mainnet.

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
PQ_CENSUS_RPC_URL=<any mainnet RPC> ETHERSCAN_API_KEY=<key> \
  tsx scripts/pq-census/aggregate.ts --days 365
```

Reads the newest contiguous run of chunks, up to the `--days` window (older chunks a refresh leaves behind stay out), counts transactions per UTC day for the days the run covers in full (day boundaries come from block timestamps and are cached in `.cache/day-starts.json`), classifies every caller from its code at the window's last block (EIP-7702, Safe-style multisig, ERC-4337 account, other contract; paymasters count as other contracts, and an address with no code but a nonce above zero as an EIP-7702 account that removed its delegation), and for the most active contracts adds the verified name and whether its code can change. Writes `census.json` with the window it covers and whether that window is complete. Classifying callers takes most of the time, about 45 minutes for 80 days of chunks.

The Trusts column comes from `keys.ts`, one entry per contract: our name for it, whose signature or proof its checks accept (user, operator, committee or proof), one sentence on what it checks, the ETHBEAT project it belongs to if any, and an example transaction when the code is unverified. The aggregate prints every top contract without an entry, and the page shows it as not assessed: read its verified source (or trace one of its transactions), then add one.

The Upgradeable column comes from `upgradeability.ts`. Since EIP-6780 code changes only through delegation, so a set proxy slot (EIP-1967, EIP-1822, ZeppelinOS) means yes and code with no DELEGATECALL or CALLCODE means no. The scan skips the trailing Solidity metadata only when it parses as solc's CBOR map; any other trailer is scanned as code. Code that delegates any other way gets an `upgrade` entry in `keys.ts`, with the reason, after reading its source or, if unverified, tracing where its delegatecalls go and whether that target is in its code or its storage. The aggregate prints every top contract it can't decide.

Frame transactions (EIP-8141) need not be signed with secp256k1, so the scan must tell how they are signed before the census counts them. The chunks don't keep transaction types, so the aggregate stops if the window reaches a mainnet fork missing from `CHECKED_FORKS` in `aggregate.ts` (blob-parameter-only forks pass), and if the newest block holds a transaction type other than 0 to 4.

Rerun it whenever the scan has added chunks, and commit the result.

## 3. Exposure

```sh
PQ_CENSUS_RPC_URL=<Erigon archive node> tsx scripts/pq-census/exposure.ts [--streams 4]
```

Walks every account at one finalized block and writes `exposure.json`: how many accounts, holding how much ETH, have a public key onchain. A key goes onchain with the first signature the chain records, a transaction or an EIP-7702 authorization, so it counts accounts without code and a nonce above zero, and delegated accounts. Delegations are told from contracts by the first code bytes (`0xef0100`), checked once per code hash with an `eth_call` that injects a small contract. The beacon deposit contract is left out: its balance counts every deposit ever made (94M ETH in December 2026), which no one can withdraw. About 450M accounts, under an hour with four streams. Ranges are saved under `.cache/exposure/`, so a stopped run resumes on the same block; delete that folder for a new snapshot. Run it once a month, not alongside a scan.

The count misses keys that leaked through messages signed offchain, so it is a lower bound.

## Keeping the daily trend current

A running scan works through the block range it saw at start, so it never reaches newer blocks. Restart it: it scans the new blocks first, then carries on with the backfill. Then rerun the aggregate. The trend gains a point per full UTC day.
