## Two browser profiles

We recorded every request of Ambire 7.3.2 in Chromium on 25 December 2026, with the release zip and accounts without funds. A funded trip with version 7.0.2 on 2 December 2026 gave the same picture and added the relayers.

1. In a first profile, import a wallet and create a private account with its own recovery phrase. All 17 account lookups named the wallet. None named an account of the new phrase.
2. In a second profile, choose Max privacy and import only the private account's phrase. The requests named the first account of that phrase and the recipient you type. None named the wallet, except the check of all approved depositors, which is the same for every user.

| Server | First profile | Second profile |
| --- | --- | --- |
| Ambire's RPC | wallet address, deposit transaction | first account of the private phrase, recipient |
| fatlabs' file server | request for the pool history | request for the pool history |
| 0xbow's list | request for the whole list | request for the whole list |
| Fast Relay, Cloaked Relay | nothing | recipient and amount, then the proof at the one that relays |

Both profiles still show the same IP address. The second one needs an IP-hiding route for that reason.

## Tor for the second profile

Ambire's Firefox version has no Privacy Pools. A proxy extension can send a Chromium profile to Tor Browser, but the servers refuse too many Tor exits. We asked each one over three circuits on 25 December 2026:

| Server | Answers |
| --- | --- |
| Ambire's RPC | 2 of 3 |
| fatlabs' file server | 1 of 3 |
| 0xbow's list | 3 of 3 |
| Fast Relay | 1 of 3 |
| Cloaked Relay | 3 of 3 |
