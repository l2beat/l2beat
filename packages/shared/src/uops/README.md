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

A rule change only fixes new blocks. To correct earlier counts, include the affected projects and dates in the **same PR**. The rule, its example transaction and the scope of the correction get one review. The coverage page only samples recent activity, so use contract deployment or account launch dates to establish the affected period.

Add an entry to `packages/backend/src/modules/activity/backfill/uopsBackfills.ts` for each EVM block project. For example, a hypothetical fix for three days on Base would look like this, with `ProjectId` and `UnixTime` imported from `@l2beat/shared-pure`.

```ts
{
  id: 'base-batch-fix-december-2026',
  projectId: ProjectId('base'),
  firstDay: UnixTime.fromDate(new Date('2026-12-07')),
  lastDay: UnixTime.fromDate(new Date('2026-12-09')),
}
```

Use a unique ID and fixed, inclusive UTC dates. Each entry covers at most 30 days. Include the deployment day if it may contain old counts. Explain any expected decrease in the PR and set `allowDecrease: true` for that entry.

### How publication works

Each project with requests runs a `ManagedMultiIndexer` in chronological order. A height is the UTC day number at the **end** of the day being recounted. Overlapping requests share one recount and must all allow a decrease for it to pass.

The indexer waits for the day to close and its last block to fall below the live activity indexer's safe height. It reads one block at a time, yields to live traffic, targets a quarter of the effective RPC rate and pauses for five minutes after a rate cut.

Invalid block ranges, timestamps, parent hashes, missing daily UOPS, mismatched transaction totals, UOPS below transaction counts and unexpected decreases cause a skip. The backend logs the skip and alerts the UOPS Discord webhook when enabled. Skipped days advance the cursor without changing activity.

For a passing day, the indexer locks and rechecks the safe height, daily row and remaining hourly rows. It updates only UOPS and commits the day's progress in the same transaction. Pruned hours stay pruned. Earlier days can appear on the chart while later days are still running.

### Recovery

Check `IndexerConfiguration` for `indexerId = 'uops_backfill::<projectId>'`. The declaration ID is in `properties`. A null `currentHeight` means no day has finished. When it reaches `maxHeight`, check the logs for skipped dates before treating the range as corrected.

A restart retries the unfinished day from its first block. A changed rule, project adjustment or declaration can prevent an unfinished entry from continuing. Replace it with a new ID and review the affected dates again. Keep declarations until all deployments have processed them. Removing a declaration leaves published counts intact and does not stop older deployments. To correct a published mistake, fix the rule and declare another recount. There is no saved copy of the old counts.
