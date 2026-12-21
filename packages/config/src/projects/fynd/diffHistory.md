Generated with discovered.json: 0x61454f1a1319c917ba3f641b0159c222a2ffa235

# Diff at Mon, 21 Dec 2026 08:21:41 GMT:

- id: acc380b7
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1797354405

## Description

TychoRouterV3 runs approved executors by delegatecall. New approvals take one day to activate. Removals take effect immediately.

## Initial discovery

```diff
+   Status: CREATED
    contract Permit2 (eth:0x000000000022D473030F116dDEE9F6B43aC78BA3) [uniswapv3/Permit2]
    +++ description: Users approve Permit2 once per token and sign permits for individual spenders. For allowance permits, lockdown clears current allowances. Advancing the nonce invalidates outstanding signatures for earlier nonces. Permit2 is immutable and has no owner.
```

```diff
+   Status: CREATED
    contract UniswapV2Executor (eth:0x0017c84f2B3414514B67Bfc9a63830c8E0E690d0) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract SkyExecutor (eth:0x03AD6010948Ac034c0BbF7E449217798B4504E1D) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract RingSwapV2Executor (eth:0x08BA9E85c8944098DEAacE0E164b7EC379A7e810) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract MetricFallbackRouter (eth:0x0B0c68870bE09E6849263a7925de6D87B59126b5) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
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
    contract BebopFallbackExecutor (eth:0x17D76E5EDbf549CE2AE7e106285b847f77dc1A6b) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract DollarStoreExecutor (eth:0x18e71F60393CC77DC7C418E1C8072ecEB877BBd5) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract NativeFallbackRouter (eth:0x23e5EF68CF1B6d4a19d7840ad729c8DA42FA012e) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
```

```diff
+   Status: CREATED
    contract HashflowFallbackRouter (eth:0x29D7A3cd3485710585d4f3bee5E43fE28633915F) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
```

```diff
+   Status: CREATED
    contract NativeFallbackExecutor (eth:0x2A0E54de4f120b6596a036B37646332E4DDce7C9) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract MetricFallbackExecutor (eth:0x3067880b419209FC6e961F08E0cDFfC1F21d2873) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract CurveExecutor (eth:0x315C10bB1456D2f437d6fAFD67bcA7B5ceA6B3B7) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract FallbackExecutor (eth:0x355d1D7bd40330c235e1132de8D2314b956584c9) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract BalancerV2Executor (eth:0x38e6Dca40C5c96Ca4F5e3F7583571E723F11836f) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract TychoSubsidizingExecutor (eth:0x38eD3945e574Ff7C390fa03F16d0dF554a37D789) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract NativeFallbackExecutor (eth:0x3F66A8010b33823796b6c7dd331455B821d65F9E) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract NativeFallbackExecutor (eth:0x48890890D73f8213f986EDf67E3c05b09E18CADA) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract NativeExecutor (eth:0x4bC907e3e487F1C7b5C5414D1ac828bc0eCdA522) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract BebopFallbackExecutor (eth:0x4dC7b66A563cEB85D3cD5998294c72ce7026894a) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract NativeFallbackRouter (eth:0x5D4FA48eA95dca88E94549bf006B71B4fc956310) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
```

```diff
+   Status: CREATED
    contract LiquoriceFallbackRouter (eth:0x60C0050d60Ca4ce90EB3E52CaE63F1d547b05d5A) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
```

```diff
+   Status: CREATED
    contract Safe (eth:0x613112ACD43d95d4bE257Dae562Fb8Ea4d7ED455) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract PropAMMFallbackRouter (eth:0x614c3e943dD8D3B907F99506d1c28a63117d4D11) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
```

```diff
+   Status: CREATED
    contract HashflowFallbackExecutor (eth:0x61d575bE001Aa88A0C5F5D2DD0Ac3bD087969892) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract BopAMMExecutor (eth:0x63A1ffF3A4b6e93D5687f7B340Ff51bA3a88901C) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract UniswapV3Executor (eth:0x667cB014F2b3C470b53089d984c3CCA840d23052) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract HashflowExecutor (eth:0x67336209a32e14F52Ea3466A2064C49885CD5A0b) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract BebopExecutor (eth:0x69eae6eb2C924567912fBC435b915663c9D3D11e) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract PropAMMFallbackExecutor (eth:0x71990c2e2124e6A50283A2F906B3D2E7B9141804) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract LiquoriceFallbackExecutor (eth:0x8c54853D51BB615db48FCeA9A8cc8257847f1458) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract LiquoriceExecutor (eth:0x8FD1749a1AB8d3b1Faa44902F89feB4caEb1df50) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract NativeWrapExecutor (eth:0x8FD892DD5F8E153fe15cc3A7567E18ed6f7b1E0A) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract BebopFallbackRouter (eth:0x9597748b778910B7DEBd229bbf07Ddb9AD19F3b5) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
```

```diff
+   Status: CREATED
    contract LiquidityPartyExecutor (eth:0x95cA663A10736A748981139F3071cdb21BAAC954) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract LiquoriceFallbackRouter (eth:0x97ae425fa0416B9F7910424b52B934eC7b126000) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
```

```diff
+   Status: CREATED
    contract AeroBasicExecutor (eth:0x9929EE6e01C0d599C4b791c6D6093293b05Ea91C) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract FeeCalculator (eth:0x9F014dE1937FDF4929D803C66F89cd0F61c80EBA) [fynd/FeeCalculator]
    +++ description: Computes the fees the router takes from a swap's output, the router's share of a client's fee and its share of output above the expected amount.
```

```diff
+   Status: CREATED
    contract TychoFallbackRouter (eth:0xA4bC389e87011fED8e902166bF421A29Fa6ef633) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
```

```diff
+   Status: CREATED
    contract Safe (eth:0xA5503D92EE16a78E602996AD362674Dc49034A14) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract EtherfiExecutor (eth:0xA96354Bb15c3914d33332C6b898f801BabE7B814) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract FluidV1Executor (eth:0xAB081CBB3c88219A030928Ece277feAd99cAB742) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract MetricFallbackExecutor (eth:0xB4a03a16BB9489c89F3F51bB5Ca5602485Ad7436) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract MetricFallbackRouter (eth:0xB5c9a380DC501440F26420CD8015a1586Fd6E9e1) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
```

```diff
+   Status: CREATED
    contract HashflowFallbackRouter (eth:0xbB80e65C66775a6B0c35dd3A48916DB7d93eBd47) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
```

```diff
+   Status: CREATED
    contract LidoV4Executor (eth:0xbf33aa159aF2d96f4A10937B83Da8409264A760f) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract EkuboV3Executor (eth:0xC03CC4ec87B999f28172840fc402b3216906Cc5f) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract PropAMMExecutor (eth:0xc196f22d69d41A2B1DbF6ef8d28C09bc2CA4E4fa) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract UniswapV4Executor (eth:0xD2798b649E965E5d33FD7D36C87b1fD6709d0B04) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract HashflowFallbackExecutor (eth:0xd2D7794bF5b6266Ba6C753BD3dc392a90a8b6a28) [fynd/FallbackExecutor]
    +++ description: Runs a swap step in the Tycho router’s context and can route it through a fallback router.
```

```diff
+   Status: CREATED
    contract RocketpoolExecutor (eth:0xDa551e2AA856101ea172F0F6eFE25bF27DfdF9e0) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract EuclidExecutor (eth:0xdF9317B0b37Ac12C5B7e6cbA0189b5A26bD971b0) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract FermiSwapExecutor (eth:0xe2c352232127AfC9803e7eD79F129E458B20925e) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract TychoRouterV3 (eth:0xe41c726421007e133a59365432fE886a73B45126) [fynd/TychoRouterV3]
    +++ description: Swap router with no upgrade path. It pulls the input token, runs one approved executor per hop by delegatecall, takes fees from the output and reverts below the minimum output set in the call.
```

```diff
+   Status: CREATED
    contract BebopFallbackRouter (eth:0xE51A1f575671364f295f61F121992788631553a1) [fynd/FallbackRouter]
    +++ description: Uses a fallback route if the primary route fails. Routers that compare quotes can also choose the fallback for a better price. NativeFallbackRouter always tries the primary route first.
```

```diff
+   Status: CREATED
    contract MaverickV2Executor (eth:0xeCD7D651C0D5E477018c0949a01a46350461c8ED) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    EOA (eth:0xED9a30737747Ce4aBef78F592780bc499A428855)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC4626Executor (eth:0xeE2452ce461EA71e15F06aF8055FFAAd4B7B90ae) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract CurveExecutor (eth:0xF7561795536Ede0f4122BeD2Cc9328511E1f7135) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract BalancerV3Executor (eth:0xf9AE8127E35612DA9d750058fCf61f326E00cA10) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract UniswapV2Executor (eth:0xFb89Ca30E5Ff1863237dD24aAF2189bD1cA6CC0D) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```

```diff
+   Status: CREATED
    contract EkuboExecutor (eth:0xfee95e97db5FdFcde672B9A06F4be87032Dd7689) [fynd/Executor]
    +++ description: Runs a swap step in the Tycho router’s context by delegatecall.
```
