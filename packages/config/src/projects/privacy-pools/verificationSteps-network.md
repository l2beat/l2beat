## Two browser profiles

We recorded every request of Ambire 7.3.2 in Chromium on 25 December 2026, with `ambire-extension-v7.3.2-webkit.zip` and accounts without funds. The requests come from the extension's service worker. To record them, unpack the zip, run mitmproxy and start Chromium with `--load-extension=<folder> --proxy-server=http://127.0.0.1:8080 --ignore-certificate-errors`. A funded trip with version 7.0.2 on 2 December 2026 gave the same picture and added the relayers and the deposit transaction. A second person repeated both profiles on 1 January 2027 with the same result.

1. In a first profile, import a wallet. Under Accounts choose Add account, "Add a Privacy Pools account", then "Create new recovery phrase for it". The app loads the pool only after you confirm a backup of that phrase. Every request that named an account named the wallet. None named an account of the new phrase.
2. In a second profile, open "Set up privacy first" on the start screen and turn on Max privacy. Import only the private account's phrase, which also adds its first public account. Add a Privacy Pools account from it. The requests named the first account of that phrase and the recipient you type. None named the wallet, except the check of all approved depositors, which is the same for every user.

| Server | First profile | Second profile |
| --- | --- | --- |
| Ambire's RPC, `invictus.ambire.com` | wallet address, deposit transaction | first account of the private phrase, recipient |
| Ambire's other services and RPCs of other chains | wallet address | nothing |
| LI.FI, Socket, DefiLlama | requests for public lists, no address | nothing |
| fatlabs' file server, `saga.fatsolutions.xyz` | request for the pool history | request for the pool history |
| 0xbow's list, `api.0xbow.io` | request for the whole list | request for the whole list |
| Fast Relay, Cloaked Relay | nothing | recipient and amount, then the proof at the one that relays |

If fatlabs' copy fails the wallet's signature check, the app reads the whole history from Ambire's RPC. That happened once on 1 January 2027.

Both profiles still show the same IP address. The second one needs an IP-hiding route for that reason.

## Tor for the second profile

Privacy Pools is switched off in Ambire's Firefox version. A proxy extension can send a Chromium profile to Tor Browser, but the servers refuse too many Tor exits. We asked each one over three circuits on 25 December 2026. On 1 January 2027 fatlabs and Fast Relay refused all three, the others answered as before:

| Server | Answers |
| --- | --- |
| Ambire's RPC | 2 of 3 |
| fatlabs' file server | 1 of 3 |
| 0xbow's list | 3 of 3 |
| Fast Relay | 1 of 3 |
| Cloaked Relay | 3 of 3 |
