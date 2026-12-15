# User operations

A transaction counts as one user operation (UOPS), unless it goes through a contract the rules in `protocols` can read: ERC-4337 EntryPoints and smart accounts, Safe, Multicall3, EIP-7821 and others. Then each call inside it counts. For a selector, the counter uses the first rule listed for it.

## Coverage gaps

While counting activity, the backend records two kinds of call it counts as one only because it does not read them:

- **account**: an ERC-4337 EntryPoint sent a user operation to a smart account method no rule reads, so a batch in it counts as one.
- **contract**: a transaction called a batching method of a standard the counter recognises by the contract's address (an EntryPoint's `handleOps` or `handleAggregatedOps`, Multicall3's `aggregate` methods, Safe's `multiSend`), but the contract is not on the counter's list (a new EntryPoint release, a chain's own Multicall3). Each of these methods has a rule, so only the address is missing. The report decodes the batch to see what it held. A standard with a new signature is not found this way.

It also records how many user operations it counted from the same blocks, for each gap's share of its chain's UOPS: the user operations sent to the method for an account gap, and those its batches held beyond the one each counted as for a contract gap. Only the last eight days are recorded, and days older than 90 are deleted. Within one run a block analysed twice, by the head follower and the indexer, counts once. A restart can count a few blocks twice, in both tables alike, so shares hold.

The back office lists the gaps of the last seven complete days under Website, Status, UOPS coverage. With the `uops` notifications flag on, the backend checks every hour and posts new gaps to Discord: a gap at 1% or more of its chain's UOPS and 1,000 user operations. Each gap is posted once, in as many messages as it takes. A day whose example the counter reads today, as after a fix, leaves the page and the messages; days it still misses stay.

The page reads the same data as:

```sh
curl -s -H "Authorization: $BACKOFFICE_AUTH_TOKEN" \
  https://be-prod.l2beat.com/trpc/activity.uopsCoverage | jq '.result.data'
```

## Fixing a gap

- **contract**: check the contract is what its method says, from its verified code or its deployer (a release of eth-infinitism/account-abstraction, a Multicall3 deployment). Then add its address to the standard's address list in `protocols` (`ENTRY_POINT_ADDRESSES`, `MULTICALL_V3_ADDRESSES`, `SAFE_MULTI_SEND_ADDRESSES`), which the counter and this report both read.
  Being able to decode the batch is not enough: anyone can deploy a contract with the same method that does nothing with the batch, so counting it unchecked would let one contract inflate a chain's UOPS.
- **account**, with a rule: a rule reads the method but failed on these calls (an unknown call type, say). The counter uses only the first rule for a method, so fix that rule rather than adding another.
- **account**: fix one whose share is 1% of its chain's UOPS or more. Below that, a rule is not worth its complexity, and under 0.1% the page does not analyse the method.
  - When the page shows a draft rule, a public signature for the selector encodes the example back to the same bytes, its name is one used for making calls (`execute`, `batch` and similar), and its calls sit in a standard shape. It is still a draft: read the account's code to check the method makes those calls. Then add the rule to `ERC4337_methods` and the drafted test entry to `EXAMPLES` in `protocols/erc-4337/methods.test.ts`.
  - Otherwise read the account's code (its implementation if it is a proxy, its factory when the account is not verified) and write the rule. When the code is not verified anywhere, a call trace of the example stands in: the rule reads only the format the trace shows, returns the calls the trace shows, and the trace goes in the PR.
- Count the calls the account makes for the user, including calls to itself, but not a fee the method pays on its own.
- Every rule needs an onchain example in `EXAMPLES`. In the PR, give each method's example transaction, its count before and after, and how the rule reads the calls.

## Correcting published UOPS

When changing counting code, run the following from `packages/backend` and copy the new SHA-256 digest from the failing assertion into `src/modules/activity/services/uops/uopsRulesHash.ts`. Run the test again. It includes comments in the shared rule sources and `RpcUopsAnalyzer.ts`, and excludes test files.

```sh
pnpm exec mocha --no-config --node-option import=tsx src/modules/activity/services/uops/uopsRulesHash.test.ts
```

A deploy changes counts going forward. To correct history, open Website → Status → UOPS backfills in the back office.

1. Choose an EVM block project and up to 30 closed UTC days. Include the deploy day once the activity indexer has safely passed it. The head follower may still have blocks counted under the previous rules. Use the contract deployment or account launch for the start of the gap. Coverage only records recent examples. A one-day recount that you cancel after review can test an older date.
2. Work newest first, including the last two complete days together so the correction alone does not appear as daily growth. For one publication window, compute disjoint jobs and apply them back to back. Only one job per project can run or pause at a time.
3. Check the estimate. One full block is fetched at a time, at up to a quarter of the effective rate. Queueing, retries and response times add to that minimum. The runner yields to the shared queue and the live indexer. A rate step-down pauses the job. Check live lag, RPC metrics and retry warnings before resuming. Other clients can use the same provider quota. Retries also consume it, and throttling can occur without a step-down. Cancel if live traffic suffers.
4. Review the daily comparison. Check decreases and counts below the transaction count. Missing UOPS, non-contiguous ranges, bad timestamps or parent hashes, and daily or hourly transaction mismatches skip a day. Investigate transaction history separately. No public number changes until Apply.
5. Apply replaces UOPS on passing days and retained hours in one transaction. Revert restores the previous counts if the published rows still match. Pruned hours stay pruned. Charts, maxima, totals and comparisons reflect corrections as caches expire. The shared back-office token records `dev@l2beat.com` for creation and publication.
6. A changed snapshot or unsafe height stops publication. Restart a stale or failed job after investigating. If the counting rules or project adjustment changed, cancel or restart under the current rules. Restart creates a new job and recounts the full range.
