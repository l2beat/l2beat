# Recipients of each request

On 24 December 2026 we recorded every request of the [v1.9.1 release bundle](https://github.com/0xbow-io/privacy-pools-website-v2/releases/tag/v1.9.1) with Nym turned on. We used a disposable account without funds and sent no withdrawal.

## Repeat the recording

1. Import `site.car` from the release into your own IPFS node. The root must be `bafybeieh6rzy7ey7yeh34dedcbeyisorgx2cpbqzcgbayllod36l53jbpa`.
2. Open the bundle in Chromium and log all network requests. Also wrap `MessagePort.prototype.postMessage` before the page loads, to log what it passes to the Nym worker.
3. Under Connection settings tick "Use anon-rpc", choose Nym and press Test. It reports "Connected." after about a minute. Save, which reloads the page.
4. Sign in with an account key. Open Withdraw and enter a recipient. The balance took about five minutes to load.

## Recorded requests

| Request | Direct | Through Nym |
| --- | --- | --- |
| 0xbow's data feeds, `api-v2.0xbow.io` | before saving | always after |
| 0xbow's relayer at `fastrelay.xyz` | before saving | after sign-in |
| RPC endpoints | before saving, then only a check of Nym's client version | all other reads |
| Nym's client from `cdn.jsdelivr.net` | once per load | never |
| Nym's node directory, `validator.nymtech.net` | once per load | never |
| Nym gateways | always | does not apply |

None of the 1,938 requests through Nym contained the account's address or the recipient. The recipient first leaves with the fee quote, which the form requests only for an account with funds. The [source](https://github.com/0xbow-io/privacy-pools-website-v2/blob/3a8dd5d548ff88b8ad2282d5f42bd8b29272ea34/services/egress-fetch.ts#L74-L82) sends feeds and relayer requests over Nym. It falls back to a direct request [only when the option is off](https://github.com/0xbow-io/privacy-pools-website-v2/blob/3a8dd5d548ff88b8ad2282d5f42bd8b29272ea34/services/tor-fetch.ts#L281-L282).

The release accepts one hash of Nym's client. The app compares it with the hash that Nym publishes [onchain](https://etherscan.io/address/0x3aCD9742c68f6D993066AE25533e09b9e1F60eD0) and refuses to connect when they differ.

## App markers in requests

A browser names the page that sends a request in the `Origin` header. For the release bundle it is `http://<CID>.ipfs.localhost:8080`, for the hosted app `https://privacypools.com`.

We read the headers of a deposit and a withdrawal that we made on 10 December 2026 with an earlier release behind NymVPN. Each of the 732 and 440 requests to `api-v2.0xbow.io` carried the bundle's identifier. NymVPN used a different exit in each session.

On 24 December 2026 GitHub counted five downloads of the v1.9.1 bundle, some of them ours. 0xbow can tell the few people who run it from everyone else and link their sessions. We did not check which header the built-in Nym client sends.
