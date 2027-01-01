# Recipients of each request

On 31 December 2026 we recorded every request of the [v1.11.0 release bundle](https://github.com/0xbow-io/privacy-pools-website-v2/releases/tag/v1.11.0) with Nym turned on. We used a disposable account without funds and sent no withdrawal. A recording of v1.10.0 on the same day gave the same picture.

## Repeat the recording

1. Import `site.car` from the release into your own IPFS node with `ipfs dag import site.car`, then run `ipfs daemon`. The file and its copy take 2.7 GB. The root must be `bafybeieot4wunpfp3zsw4ph3x3h3mjwk67ngtxciqq52chuprbvtc3peii`.
2. Open `http://<root>.ipfs.localhost:8080` in Chromium and log all network requests with their headers. Also wrap `MessagePort.prototype.postMessage` before the page loads. Each request to the Nym worker is a message with the address in `value.url`.
3. Under Connection settings tick "Use anon-rpc", choose Nym and press Test. It reports "Connected." after about half a minute. Save, which reloads the page.
4. Sign in with an [account key](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/account-key.ts). It is the base64 form of `{"kind":"ppv2-account-key","v":1,"address":"0x…","signature":"0x…"}`. For a test, a new wallet's address and any message it signed will do. The app gives up after two minutes, and a second try can help. Open Withdraw and enter a recipient.

## Recorded requests

| Request | Direct | Through Nym |
| --- | --- | --- |
| 0xbow's data feeds, `api-v2.0xbow.io` | before saving | always after |
| 0xbow's relayer | before saving, at `v2.fastrelay.xyz` | after saving, at `v2-tor.fastrelay.xyz` |
| RPC endpoints | before saving, then only a check of Nym's client version | all other reads |
| Nym's client from `cdn.jsdelivr.net` | first load, then from the browser's cache | never |
| Nym's node directory, `validator.nymtech.net` | at each load and for each new Nym connection | never |
| Nym gateways | always | does not apply |

None of the 2,105 requests through Nym contained the account's address or the recipient. A second person repeated the recording on 1 January 2027 with the same result for 1,364 requests. Nym's directory and gateways see your IP address and the time of each connection. The recipient first leaves with the fee quote, which the form requests only for an account with funds. The [source](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/egress-fetch.ts#L133-L141) sends feeds and relayer requests over Nym. It falls back to a direct request [only when the option is off](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/tor-fetch.ts#L281-L282).

The release accepts one hash of Nym's client. The app compares it with the hash that Nym publishes [onchain](https://etherscan.io/address/0x3aCD9742c68F6D993066AE25533e09b9e1F60eD0) and refuses to connect when they differ.

## App markers in requests

A browser names the page that sends a request in the `Origin` header. For the release bundle it is `http://<CID>.ipfs.localhost:8080`, for the hosted app `https://privacypools.com`.

- **Direct requests**: Each one to 0xbow, the RPC endpoints and `cdn.jsdelivr.net` carried the bundle's identifier. After saving, the version check still did.
- **Requests through Nym**: We pointed one request at a server that returns the headers it receives. It carried no `Origin` and an empty `User-Agent`. The app hands Nym's client no other header except a `Content-Type` for RPC calls. After a failure the app sends a filtered [error report](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/docs/static-releases.md?plain=1#L59-L61) to 0xbow's account at Sentry, unless you turn that off in the menu.

The steps use NymVPN, which hides the IP address and leaves the headers as they are. The relayer address that the app uses by default refuses most Tor exits. On 10 December 2026 we made a deposit and a withdrawal that way with an earlier release. Each of the 732 and 440 requests to `api-v2.0xbow.io` carried the bundle's identifier. NymVPN used a different exit in each session.

On 31 December 2026 GitHub counted no download of `site.car` or `bundle.tar` of v1.11.0 and two each of v1.10.0, some of them ours. On 1 January 2027 at 05:24 UTC its 12 releases with files, the first of 17 November 2026, had 49 such downloads together, some of them ours. 0xbow can tell the few people who run the bundle from everyone else and link their sessions.
