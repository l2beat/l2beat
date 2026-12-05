Generated with discovered.json: 0x036062fec37095f5e156e5051427595bfd952bb5

# Diff at Thu, 03 Dec 2026 10:51:32 GMT:

- id: acc380b7
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1796295028

## Description

Initial discovery of Fynd: the TychoRouterV3 swap router, its FeeCalculator, and the multisigs and keys that hold their roles.

## Initial discovery

```diff
+   Status: CREATED
    contract Permit2 (eth:0x000000000022D473030F116dDEE9F6B43aC78BA3) [uniswapv3/Permit2]
    +++ description: Signature-based token approval hub. Users grant it one ERC20 approval per token, then authorize spenders via time- and amount-bounded signed permits, revocable via lockdown. Immutable and ownerless; any spender with a valid permit can pull the permitted amount.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x0e27D232A79dd76FBcB17830F45374c6d45bc1Cf) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Safe (eth:0x109ff346BbfD47fDf7CD0dDCa207e19bA5fd601D) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Safe (eth:0x613112ACD43d95d4bE257Dae562Fb8Ea4d7ED455) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract FeeCalculator (eth:0x9F014dE1937FDF4929D803C66F89cd0F61c80EBA) [fynd/FeeCalculator]
    +++ description: Computes the fees the router takes from a swap's output, the router's share of a client's fee and its share of output above the expected amount.
```

```diff
+   Status: CREATED
    contract Safe (eth:0xA5503D92EE16a78E602996AD362674Dc49034A14) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract TychoRouterV3 (eth:0xe41c726421007e133a59365432fE886a73B45126) [fynd/TychoRouterV3]
    +++ description: Swap router with no upgrade path. It pulls the input token, runs one approved executor per hop by delegatecall, takes fees from the output and reverts below the minimum output set in the call.
```

```diff
+   Status: CREATED
    EOA (eth:0xED9a30737747Ce4aBef78F592780bc499A428855)
    +++ description: None
```
