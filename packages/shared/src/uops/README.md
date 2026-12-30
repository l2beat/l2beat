# User operations

A transaction counts as one user operation (UOPS), unless it goes through a contract the rules in `protocols` can read: ERC-4337 EntryPoints and smart accounts, Safe, Multicall3, EIP-7821 and others. Then each call inside it counts. For a selector, the counter uses the first rule listed for it.

The work to read a call is limited by its length. Each ABI decode has a budget of bytes equal to the length of its input, which is enough for anything an encoder writes. A call that needs more counts as one. So does a call more than `MAX_CALL_DEPTH` calls deep. When an EntryPoint sent such a call, it is reported like any other the counter cannot read, see below. `defineMethod` applies the limit. A rule that decodes a part of the calldata itself has to use `decodeParameters`, not ethers' `defaultAbiCoder`.

## Coverage gaps

While counting activity, the backend records two kinds of call it counts as one only because it does not read them:

- **account**: an ERC-4337 EntryPoint sent a user operation to a smart account method no rule reads, so a batch in it counts as one.
- **contract**: a transaction called a batching method of a standard the counter recognises by the contract's address (an EntryPoint's `handleOps` or `handleAggregatedOps`, Multicall3's `aggregate` methods, Safe's `multiSend`), but the contract is not on the counter's list (a new EntryPoint release, a chain's own Multicall3). Each of these methods has a rule, so only the address is missing. The counter reads the batch with that rule to see what listing the contract would add. A standard with a new signature is not found this way.

It also records how many user operations it counted from the same blocks, for each gap's share of its project's UOPS: the user operations sent to the method for an account gap, and those the counter would add for a contract gap if the contract were listed. Both are saved in the transaction that saves the blocks' activity, and deleted with the days that activity counts again after a restart. So a block is in the totals once, however many times it was fetched or analysed, and a block whose activity was not saved is not in them. Only blocks of the last eight days are recorded, and days older than 90 are deleted.

The back office lists the gaps of the last seven complete days under Website, Status, UOPS coverage: the 500 that change the most UOPS, with the example calldata and a draft rule for the one opened. With the `uops` notifications flag on and `NOTIFICATIONS_UOPS_DISCORD_WEBHOOK_URL` set, the backend checks every hour and posts new gaps to Discord: a gap at 1% or more of its project's UOPS and 1,000 user operations. A backend claims a gap in the database before posting it, so several backends post it once between them, in as many messages as it takes. A gap whose message failed is posted on a later check. A gap whose newest example the counter reads today, as after a fix, leaves the page and the messages.

The page reads the same list as:

```sh
curl -s -H "Authorization: $BACKOFFICE_AUTH_TOKEN" \
  https://be-prod.l2beat.com/trpc/activity.uopsCoverage | jq '.result.data'
```

## Fixing a gap

- **contract**: check the contract is what its method says, from its verified code or its deployer (a release of eth-infinitism/account-abstraction, a Multicall3 deployment). Then add its address to the standard's address list in `protocols` (`ENTRY_POINT_ADDRESSES`, `MULTICALL_V3_ADDRESSES`, `SAFE_MULTI_SEND_ADDRESSES`), which the counter and this report both read.
  Being able to decode the batch is not enough: anyone can deploy a contract with the same method that does nothing with the batch, so counting it unchecked would let one contract inflate a chain's UOPS.
- **account**, with a rule: a rule reads the method but failed on these calls (an unknown call type, say). The counter uses only the first rule for a method, so fix that rule rather than adding another.
- **account**: fix one whose share is 1% of its project's UOPS or more. Below that, a rule is not worth its complexity.
  - When the page shows a draft rule, a public signature for the selector encodes the example back to the same bytes, its name is one used for making calls (`execute`, `batch` and similar), and its calls sit in a standard shape. It is still a draft: read the account's code to check the method makes those calls. Then add the rule to `ERC4337_methods` and the drafted test entry to `EXAMPLES` in `protocols/erc-4337/methods.test.ts`.
  - Otherwise read the account's code (its implementation if it is a proxy, its factory when the account is not verified) and write the rule. When the code is not verified anywhere, a call trace of the example stands in: the rule reads only the format the trace shows, returns the calls the trace shows, and the trace goes in the PR.
- Count the calls the account makes for the user, including calls to itself, but not a fee the method pays on its own.
- Every rule needs an onchain example in `EXAMPLES`. In the PR, give each method's example transaction, its count before and after, and how the rule reads the calls.

## Correcting published UOPS

When changing counting code, run the following from `packages/backend` and copy the new SHA-256 digest from the failing assertion into `src/modules/activity/services/uops/uopsRulesHash.ts`. Run the test again. The digest covers the shared rule sources, `RpcUopsAnalyzer.ts`, `tools/BinaryReader.ts` and the count adjustment code (`assessCount.ts`, `BlockTxsCountService.ts`) without their comments, types and formatting, and leaves out test files. A rule that imports another file from outside this folder has to add it to the test.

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

A new digest stops every entry that has not finished in production, because its earlier days used the old rules. In the same PR, add `cancelled: true` to each of them and declare their remaining days under new IDs.

Never edit an entry once it is deployed. To stop one that has not finished, add `cancelled: true` to it. Deleting it does not cancel it: its saved request stays, and other entries wait for it on the days they share. Delete entries only after they have finished in production.

### How publication works

Each project with requests runs a `ManagedMultiIndexer` in chronological order. A height is the UTC day number at the **end** of the day being recounted. The saved configurations of `uops_backfill::<projectId>` are every request any deployment has declared for the project. A deployment adds its own and never edits or deletes one.

A day is recounted once the live activity indexer's safe height is past the day's last block. A day before that point with no activity row is skipped.

Overlapping requests share one recount and must all allow a decrease for it to pass. A deployment publishes a day only if it runs every unfinished request that covers it. While a request it does not declare, or declares with other rules, waits for the same day, it publishes nothing for that day and posts one notice. An older deployment is in this state during a rollout. So is a deployment that changed the counting rules, until the entries that began under the old rules are cancelled: otherwise the older deployment could recount their days again, over the new counts.

The indexer reads one block per RPC request at a quarter of the effective RPC rate. It reads only while live indexing is caught up and has no calls queued, and pauses for five minutes after a rate cut. A day of 43,200 blocks takes at least 9.6 hours at 300 calls per minute. Every 100 blocks the indexer saves how far the day has got in `UopsBackfillCheckpoint`, one row per project, and a restart goes on from there. Nothing is published before the whole day is counted. A checkpoint is used only for the same block range, published counts, counting rules and project adjustment, and only if the next block links to it. Otherwise the day starts over.

A missing activity row, invalid block ranges, timestamps, parent hashes, missing daily UOPS, mismatched transaction totals, UOPS below transaction counts and unexpected decreases cause a skip. Skipped days advance the cursor without changing activity. The backend logs the skip before it saves it, so a logged skip can belong to an attempt that was retried. Once the skip is saved, it alerts the UOPS Discord webhook when enabled. A webhook that fails is logged and changes nothing else.

For a passing day, the indexer locks the project's requests and checks that the same ones still wait for the day. It then locks and rechecks the safe height, daily row and remaining hourly rows. It updates only UOPS and commits the day's progress in the same transaction. Pruned hours stay pruned. Earlier days can appear on the chart while later days are still running.

### Recovery

Check `IndexerConfiguration` for `indexerId = 'uops_backfill::<projectId>'`. The declaration ID is in `properties`. A null `currentHeight` means no day has finished. When it reaches `maxHeight`, the entry has finished or was cancelled, which `properties` shows. Check the logs for skipped dates before treating the range as corrected.

A restart goes on with the unfinished day from its last checkpoint, at most 100 blocks back. An entry cannot continue after its counting rules, project adjustment or declaration change, because the days it already published used the old ones. The backend reports this once at startup. Set `cancelled: true` on the entry and declare the remaining days under a new ID, reviewed again. Until then the days the entry covers are not published by any other entry. To correct a published mistake, fix the rule and declare another recount. There is no saved copy of the old counts.
