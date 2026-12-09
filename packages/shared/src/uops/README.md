# User operations

A transaction counts as one user operation (UOPS), unless it goes through a contract the rules in `protocols` can read: ERC-4337 EntryPoints and smart accounts, Safe, Multicall3, EIP-7821 and others. Then each call inside it counts. For a selector, the counter tries its rules in order and counts with the first one that reads the calldata.

## Coverage gaps

While counting activity, the backend records every user operation an ERC-4337 EntryPoint sends to an account method no rule reads, as that user operation counts as one even if it is a batch. The backoffice lists them under Website, Status, UOPS coverage, from the same data as:

```sh
curl -s -H "Authorization: $BACKOFFICE_AUTH_TOKEN" \
  https://be-prod.l2beat.com/trpc/activity.undecodedUops | jq '.result.data'
```

To fix a row:

- Fix a row whose `share` is above 1% of the chain's UOPS (`share` is a fraction, so above 0.01). Below that, only add a rule the backend generated: a hand-written rule is not worth its complexity for less.
- When `analysis.rule` is set, the backend found a signature that encodes the example back to the same bytes, in a standard shape. Add the rule to `ERC4337_methods` and `analysis.testEntry` to `EXAMPLES` in `protocols/erc-4337/methods.test.ts`.
- Otherwise read the account's code (its implementation if it is a proxy, its factory when the account is not verified) and write the rule. When the code is not verified anywhere, a call trace of the example stands in: the rule reads only the format the trace shows, returns the calls the trace shows, and the trace goes in the PR.
- Count the calls the account makes for the user, including calls to itself, but not a fee the method pays on its own.
- Every rule needs an onchain example in `EXAMPLES`. In the PR, give each method's example transaction, its count before and after, and how the rule reads the calls. Counts change from the deploy on.
