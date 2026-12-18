# User operations

A transaction counts as one user operation (UOPS), unless it goes through a contract the rules in `protocols` can read: ERC-4337 EntryPoints and smart accounts, Safe, Multicall3, EIP-7821 and others. Then each call inside it counts. For a selector, the counter uses the first rule listed for it.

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
- Every rule needs an onchain example in `EXAMPLES`. In the PR, give each method's example transaction, its count before and after, and how the rule reads the calls. Published counts change from the deploy on, without a backfill.
