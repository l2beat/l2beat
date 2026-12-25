## Requests in the recommended setup

We recorded all traffic of RailOxide 0.3.0-rc.4 on Linux on 25 December 2026, from before the first start, with a wallet without funds.

1. Install the flatpak of [RailOxide 0.3.0-rc.4](https://github.com/triamazikamno/railoxide/releases/tag/v0.3.0-rc.4). Start [tcpdump](https://www.tcpdump.org/) on all interfaces, loopback included, then start RailOxide.
2. Keep Built-in Tor. Under Custom RPCs, enter `http://127.0.0.1:8545` for Ethereum with Direct (globe) on and Submit (paper plane) off. Keep one public endpoint with only Submit on and remove the others. We used a local endpoint that logs each call and forwards it to an RPC.
3. Import a recovery phrase, let the wallet sync, open Public and press Refresh.
4. Compare every outside IP address with the [list of Tor relays](https://onionoo.torproject.org/details?search=type:relay). The app also tries addresses from its built-in Tor list, which can include former relays. It reaches Tor through a port on this computer, where the capture shows each host name. Search the capture and the log of the local endpoint for your public address.

| Destination | Result |
| --- | --- |
| Outside IP addresses | 5, all Tor relays |
| DNS requests by the app | 0 |
| Local endpoint | 77 calls, 1 names the public account (the balance refresh) |
| Public Ethereum endpoint | 1 connection at the start through Tor, before the wallet exists |
| Public RPCs of other chains, file gateways, PPoI list | through Tor |

The number of calls to the local endpoint grows with time, since the app polls it about every 15 seconds. The wallet asked for the balance only after Refresh.

## Shield and unshield

We repeated the setup with funds and version 0.3.0-rc.3 on 10 December 2026: one shield, then one unshield through a broadcaster. The local endpoint got 13 calls that name the public account. The public endpoint got one connection per start and the shield transaction, both through Tor.

In both versions, [your own endpoints replace the public ones](https://github.com/triamazikamno/railoxide/blob/07e644780d065f32dc9fb8cd891f7941955379a6/crates/wallet-ops/src/settings/effective.rs#L295-L359).
