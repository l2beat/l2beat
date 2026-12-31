# Wallet servers

The [Privacy Boost wallet](https://app.privacyboost.io/personal) fixes its servers in the page. We read the scripts it served on 31 December 2026. To repeat this, open the page, search the loaded scripts for the strings below and compare the SHA-256.

| Script | SHA-256 | Search for |
| --- | --- | --- |
| `1643-200e9ef84ff490d8.js` | `dca428623e77c053258988df313700e58b91237b6373085eca1d1065db24ca18` | `base-mainnet.g.alchemy.com`, `base.privacyboost.io` |
| `4198-01ea8aed37826868.js` | `77b982b4401680ac3478c107d8a2079db2757c049721cea70172816531842b45` | `/api/v1/users` |

The app has no setting for another RPC or another server.

We recorded the requests of the wallet on 11 November 2026. After each connection it asks Alchemy for the balances of the login wallet on about 40 tokens. It also reads the account ID of that wallet from the registry contract. Both requests go to one Alchemy account, whose key is part of the page.

## Forced withdrawal

On 31 December 2026 version 1.3.8 was the newest stable release of the published [SDK](https://www.npmjs.com/package/@sunnyside-io/privacy-boost/v/1.3.8). For a forced withdrawal it prepares [the approval that a Safe signs](https://app.unpkg.com/@sunnyside-io/privacy-boost@1.3.8/files/dist/resources/Vault.js#L1960-L1968). We found no code that builds the proof and no call to `requestForcedWithdrawal`. The beta 2.0.0-rc.2 can also export the public terms of the withdrawal. It has no proof code and no such call either.

The command line tool of [release 1.3.8](https://github.com/sunnyside-io/privacy-boost-sdk/releases/tag/v1.3.8) lists no command for a forced withdrawal (`privacy-boost-linux-x64.tar.gz`, SHA-256 `e4097ace7ae84daa85832cd2919767cc69e1997a3944a4677cf22f8bdb95005a`). The one of [2.0.0-rc.2](https://github.com/sunnyside-io/privacy-boost-sdk/releases/tag/v2.0.0-rc.2) only exports the public terms.
