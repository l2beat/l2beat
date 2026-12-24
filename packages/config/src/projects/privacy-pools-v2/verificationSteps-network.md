# Who sees your requests in Privacy Pools v2?

On 24 December 2026 we recorded every request of the [v1.9.1 release bundle](https://github.com/0xbow-io/privacy-pools-website-v2/releases/tag/v1.9.1) with Nym turned on. We used a disposable account without funds and sent no withdrawal.

## Repeat the recording

1. Import `site.car` from the release into your own IPFS node. The root must be `bafybeieh6rzy7ey7yeh34dedcbeyisorgx2cpbqzcgbayllod36l53jbpa`.
2. Open the bundle in Chromium and log all network requests. Also log what the page passes to the Nym worker.
3. Under Connection settings tick "Use anon-rpc", choose Nym and press Test. It reports "Connected." after about a minute. Save, which reloads the page.
4. Sign in with an account key. Open Withdraw and enter a recipient. The balance took about five minutes to load.

## What left the browser

| Request | Direct | Through Nym |
| --- | --- | --- |
| 0xbow's data feeds, `api-v2.0xbow.io` | before saving | always after |
| 0xbow's relayer at `fastrelay.xyz` | before saving | after sign-in |
| RPC endpoints | before saving, then only a check of Nym's client version | all other reads |
| Nym's client from `cdn.jsdelivr.net` | once per load | never |
| Nym gateways | always | does not apply |

None of the 1,938 requests through Nym contained the account's address or the recipient. The recipient first leaves with the fee quote, which the form requests only for an account with funds. The [source](https://github.com/0xbow-io/privacy-pools-website-v2/blob/3a8dd5d548ff88b8ad2282d5f42bd8b29272ea34/services/egress-fetch.ts#L74-L82) sends feeds and relayer requests over Nym without a direct fallback.

The release accepts one hash of Nym's client. The app compares it with the hash that Nym publishes [onchain](https://etherscan.io/address/0x3aCD9742c68f6D993066AE25533e09b9e1F60eD0) and refuses to connect when they differ.
