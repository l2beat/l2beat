# pq-costs

Builds `src/pages/pqai/costs/costs.json`: what a post-quantum signature costs, computed by us rather than quoted.

## Costs

```sh
PQ_CENSUS_RPC_URL=<any mainnet RPC> tsx scripts/pq-costs/costs.ts
```

`PQ_CENSUS_RPC_IP` works as in `scripts/pq-census`.

- **secp256k1:** the most common gas used by plain ETH transfers at the latest finalized block. It is 21,000, and stays 21,000 after Glamsterdam (EIP-2780).
- **Post-quantum:** computed from the drafts pinned at the top of `costs.ts`:
  - the signature size from the leanSPHINCS parameters;
  - the gas of a plain transfer from a minimal account, from the gas formulas of EIP-8141 at the commit `src/pages/pqai/content/eip8141.ts` pins: the larger of its standard gas and its calldata floor, the floor term by term, and the most it can cost under the public mempool's cap on validation;
  - how many such transfers fit in a block at the gas target: half the limit (`GAS_LIMIT`), since the base fee rises while blocks run above it. The limit is the 200M Sepolia schedules for Glamsterdam, as mainnet schedules none yet.

The script stops if the signature size it derives differs from the one EIP-8141 states, or if the standard gas, not the floor, sets the charge (the page explains the floor).

The script stops once mainnet's config schedules a gas limit that differs from `GAS_LIMIT`: set `GAS_LIMIT` to the schedule's latest limit, rerun and commit the result. When a draft changes its parameters or gas formulas, update the constants and pins in `costs.ts`, then rerun it.

## Signature

```sh
scripts/pq-costs/measure-signature.sh
```

This fetches `scripts/scheme.py` and `evm/gas.json` from the pinned `ethereum/lean-sphincs` commit to print the spec's signature size and cost model, then runs the repo's TypeScript leanSPHINCS test suite (which checks the official `formal/Tests/Spec.lean` KAT byte for byte, bit-flip rejection, and wrong-message rejection). Run it whenever the pinned commit changes.
