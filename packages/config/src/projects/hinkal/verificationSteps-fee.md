# Fee after confirmation

Hinkal Wallet 0.0.66 charges gas plus 0.25% of the amount. If you pay gas in another token than you send, the wallet converts the 0.25% with prices from Hinkal's server. It asks for them after you confirm.

On 31 December 2026 we ran the wallet's own fee functions with changed prices.

| You send | Gas token | Prices | Fee shown | Fee signed |
| --- | --- | --- | ---: | ---: |
| 0.1 ETH | ETH | honest or false | 0.001 ETH | 0.00125 ETH |
| 0.1 ETH | USDC | honest | 0.5 USDC | 1.25 USDC |
| 0.1 ETH | USDC | false | 0.5 USDC | 250,000.5 USDC |
| 200 USDC | ETH | false | 0.001 ETH | 500.001 ETH |

The fee shown is the gas fee. The wallet also names the Hinkal fee as 0.25%, without an amount. With ETH as both tokens the wallet adds 0.25% without asking for a price.

## Repeat the test

1. Unpack version 0.0.66 from the [Chrome Web Store](https://chromewebstore.google.com/detail/hinkal-wallet/khfjgapjfcdoffmklchibpepboholpbe). The functions are in `assets/ProviderRpcError-ULzm1NCT.js`.
2. Copy the functions `S$`, `C$`, `w$`, `T$` and `S6` into a script. They compute the fee and add it to the amounts that you sign. Write your own helpers: `Dt` for token data, `Xt` and `et` to and from decimals, `Ge` for address comparison, `Bt` for an empty logger and `Yn` as `10000n`. Pass the fee shown as `flatFee`.
3. Set `variableRate` to 25. Replace the price request `im` with fixed answers:

   | Row | ETH | USDC |
   | --- | ---: | ---: |
   | honest | 3,000 | 1 |
   | third | 3,000 | 0.000003 |
   | fourth | 0.001 | 1 |

4. Compare the fee you pass in with the amounts that `S6` returns.

We ran the functions alone and sent no payment.
