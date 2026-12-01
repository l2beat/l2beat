# UOPS counting rules

This folder decides how many user operations (UOPS) a transaction counts as. A user operation whose smart account method no rule can read counts as one, so a batch inside it is missed. The backend reports every such user operation while it counts activity. An agent adds the missing rules and a developer reviews the PR.

## Get the gaps

```sh
curl -s -H "Authorization: $BACKOFFICE_AUTH_TOKEN" \
  https://be-prod.l2beat.com/trpc/activity.undecodedUops | jq '.result.data'
```

Ask the developer for `BACKOFFICE_AUTH_TOKEN` when it is not set. The backoffice lists the same rows under Website, Status, UOPS coverage.

Each row is one account method on one chain over the last 7 days, the largest share of the chain's UOPS first:

- `selector`, `count` (user operations counted as one) and `share` (of the chain's UOPS, as a fraction)
- `example`: one transaction, its block, the smart account and the user operation's calldata. Other user operations of the row can come from other kinds of account.
- `analysis`: what the backend could tell from the example without the account's code

In a fresh worktree, run `pnpm install`, then `pnpm build:dependencies:l2b` and `pnpm --filter @l2beat/l2b build` before using `l2b`. RPCs are `<CHAIN>_RPC_URL` in `packages/config/.env`, such as `BASE_RPC_URL`.

## How the counter reads a selector

The counter tries every rule for a selector, in the order of the lists in `protocols`, and counts the first one that reads the calldata. It reports a user operation no rule reads even when its selector has rules. So a row whose selector already has a rule is an account that formats the method differently: add a rule for that format and leave the existing one alone. Within a selector, put a stricter rule before a looser one.

A rule must throw on calldata it cannot read, so the next rule gets its turn and the gap stays visible. `defineMethod` throws when the calldata does not fit its signature. A hand-written decoder has to check that what it decoded encodes back to the same bytes, as `defaultAbiCoder.decode` ignores bytes left over: `abi.encode(Call[], uint256)` decodes as a plain list of calls. Never return a fallback count. The ERC-7579 `execute(bytes32,bytes)` rule still returns a `FAILED_TO_DECODE` placeholder instead, so a rule added after it for that selector is never tried: make it throw first, and say in the PR that counts the EIP-7821 rule then reads can change.

## Fix a row

When `analysis.rule` is set, the backend found a signature that decodes the example and encodes it back to the same bytes, and the method passes its calls in a standard shape. Add it to `ERC4337_methods` in `protocols/erc-4337/methods.ts`, near the rules of the same shape, with the parameter names from the account's source when you read it. Add `analysis.testEntry` to `EXAMPLES` in `protocols/erc-4337/methods.test.ts`. A method that makes one call changes no count unless that call is itself a batch: fix it anyway and say so in the PR.

Otherwise read the account's code:

- If `example.account` is a proxy, its implementation is in the ERC-1967 slot: `cast storage <account> 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc --rpc-url $<CHAIN>_RPC_URL`.
- Flatten the code from `packages/config` with `l2b flatten <address> -c <chain> -o <file>` (in a worktree, `node ../l2b/cli.js flatten …`), and find the function with the row's selector and how it gets the calls it makes. On code that is not verified, `l2b flatten` fails with "Contract has no Solidity sources"; check Sourcify too (`https://sourcify.dev/server/v2/contract/<chain id>/<address>`).
- `analysis.unverifiedSignatures` lists what public databases name the selector when the example does not follow that layout: the account reads its calldata itself. With ERC-4337 v0.7 `executeUserOp`, the calldata is the selector followed by the account's own format (one call for some accounts, a list of calls for others), so no signature decodes it. Write a `Method` (see `types.ts`) by hand that reads the bytes after the selector.
- When the account's code is not verified anywhere, a call trace of the example can stand in for it: `cast rpc debug_traceTransaction <tx> '{"tracer":"callTracer"}' --rpc-url $<CHAIN>_RPC_URL`. The factory that deployed the account (the `CREATE2` in the trace of its first user operation) is often verified and declares the account's structs and interface. Write the rule so it reads only the format the trace shows, check that the calls it returns are the calls the trace shows the account making, and put the trace in the PR.

Add the example to `EXAMPLES` with the number of calls you counted in it.

- Count the calls the account makes for the user, including calls to itself, such as adding an owner. A fee the method pays on its own is a step of that method, not a call for the user.
- Every rule needs an onchain example. Mention in the PR the methods you saw in the code without one, and add no rule for them.
- Skip a row you cannot explain and say why in the PR.
- Run `pnpm --filter @l2beat/shared test`, which runs `EXAMPLES`, then `pnpm fix` and `pnpm --filter @l2beat/shared typecheck`. To replay a transaction through the backend counter, build the package first (`pnpm --filter @l2beat/shared build`), as the backend reads its build.

## Open the PR

One PR for the rows of a run. For each method give the chain, selector, signature, share, example transaction, how many user operations the example user operation counts as before and after, how the rule reads the calls, and the trace when you used one. List skipped rows with the reason. Counts change from the deploy on: past days are not counted again.
