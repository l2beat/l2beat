# Fee after confirmation

Hinkal Wallet 0.0.65 charges gas plus 0.25% of the amount. If you pay gas in another token than you send, the wallet converts the 0.25% with prices from Hinkal's server. It asks for them after you confirm.

On 24 December 2026 we ran the wallet's own fee functions with changed prices.

| You send | Gas token | Prices | Fee shown | Fee signed |
| --- | --- | --- | ---: | ---: |
| 0.1 ETH | ETH | honest or false | 0.001 ETH | 0.00125 ETH |
| 0.1 ETH | USDC | honest | 0.5 USDC | 1.25 USDC |
| 0.1 ETH | USDC | false | 0.5 USDC | 250,000.5 USDC |
| 200 USDC | ETH | false | 0.001 ETH | 500.001 ETH |

The fee shown is the gas fee. With ETH as both tokens the wallet adds 0.25% without asking for a price.

## Repeat the test

1. Unpack version 0.0.65 from the [Chrome Web Store](https://chromewebstore.google.com/detail/hinkal-wallet/khfjgapjfcdoffmklchibpepboholpbe). The functions are in `assets/ProviderRpcError-7eUKNMMz.js`.
2. Copy the functions `sU`, `cU`, `lU`, `uU` and `KJ` into a script. They compute the fee and add it to the amounts that you sign. Write your own helpers for token data, decimals and address comparison. The rate divisor is 10,000.
3. Set `variableRate` to 25. Replace the price request `$p` with fixed answers:

   | Row | ETH | USDC |
   | --- | ---: | ---: |
   | honest | 3,000 | 1 |
   | third | 3,000 | 0.000003 |
   | fourth | 0.001 | 1 |

4. Compare the fee you pass in with the amounts that `KJ` returns.

We ran the functions alone and sent no payment.
