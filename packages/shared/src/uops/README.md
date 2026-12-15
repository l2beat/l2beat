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

- Use a unique, permanent ID and fixed, inclusive UTC dates. Cover at most 30 days per entry. Split longer ranges into entries, newest first. Include the deployment day if it may contain old counts. Entries run in order per project, waiting for the day to close and its last block to fall below the activity indexer's persisted safe height.
- The backend saves a copy of the published counts and reads the original blocks one at a time. It yields to live traffic, targets a quarter of the effective RPC rate and cools down for five minutes after a rate cut. Progress survives restarts.
- Each day must match the stored daily and retained hourly transaction totals. Invalid block ranges, timestamps, parent hashes, missing daily UOPS or UOPS below transaction counts skip the day. A decrease in daily or retained hourly UOPS also skips the day unless the declaration explicitly sets `allowDecrease: true`. Explain any expected decrease in the PR.
- The backend automatically publishes passing days and retained hours in one transaction. If the safe height regresses past a requested end or the published values changed, the whole update stops. Pruned hours stay pruned. Only UOPS change. The public chart remains available and reflects corrections as caches expire.

### If a recount stops

The backend logs problems and uses the existing UOPS Discord webhook when enabled. Check the job by ID in `UopsBackfill` and its days in `UopsBackfillDay`. Failed and stale jobs never retry under the same ID. A changed rule or project adjustment leaves unfinished work waiting. Investigate skipped days before declaring another attempt.

The protected activity tRPC procedures `cancelUopsBackfill` and `revertUopsBackfill` both take `{ id }`. Cancel stops unfinished work. Revert restores saved UOPS only while the published data still matches. Neither operation triggers a new run. To restart under new rules, cancel any active job for the project and declare the range under a new ID. Keep entries until every target deployment has finished them. Removing an entry alone does not cancel a running job on an older deployment.
