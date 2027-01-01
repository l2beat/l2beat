## Requests in the recommended setup

We recorded all traffic of RailOxide 0.3.0-rc.5 on Linux on 31 December 2026, from before the first start, with a wallet without funds.

1. Install `RailOxide-v0.3.0-rc.5-x86_64.flatpak` from the [release](https://github.com/triamazikamno/railoxide/releases/tag/v0.3.0-rc.5). Run `sudo tcpdump -i any -w railoxide.pcap` with [tcpdump](https://www.tcpdump.org/), then start RailOxide.
2. Keep Built-in Tor. Choose Edit in Settings, switch on Mimic Railway by default under General and save. On the page Chains, select Connect your own node, then Ethereum. Enter `http://127.0.0.1:8545` and select Done. The five public endpoints keep only Submit (paper plane). We used a local endpoint that logs each call and forwards it to an RPC.
3. Set a vault password, skip "Build cache in background", import a recovery phrase and let the wallet sync. Open Pool, Governance and Public, then press Refresh.
4. Compare every outside IP address with the [list of Tor relays](https://onionoo.torproject.org/details?type=relay&fields=or_addresses). The app also tries addresses from its built-in Tor list, which can include former relays. It reaches Tor through a port on this computer, where the capture shows each host name. Search the capture and the log of the local endpoint for the 0x address of your public account. Messages to broadcasters do not pass this port, they show only as traffic to relays.

| Destination | Result |
| --- | --- |
| Before the last Continue of the setup | no outside packet |
| Outside IP addresses | 6: five Tor relays and one from the app's built-in Tor list |
| DNS requests by the app | 0 |
| Local endpoint | 114 calls, 1 names the public account (the balance refresh) |
| Five public Ethereum endpoints | 9 to 16 connections through Tor in the two minutes after the last Continue |
| Public RPCs of other chains, file gateways, PPoI list, Railgun indexer (`rail-squid.squids.live`), Cloudflare's DNS service | through Tor |

On 1 January 2027 a second person traced the same release on another computer. The outside addresses were five Tor relays, and one call named the public account. The capture holds the public address only in traffic to the local endpoint. Before the app uses a public endpoint it [asks for its chain ID](https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/docs/privacy-model.md?plain=1#L74). The number of calls to the local endpoint grows with time, since the app polls it about every 15 seconds. The wallet asked for the balance only after Refresh.

## Shield and unshield

We used the same kind of endpoints with funds and version 0.3.0-rc.3 on 10 December 2026: one shield, then one unshield through a broadcaster. The local endpoint got 13 calls that name the public account. The public endpoint got one connection per start and the shield transaction, both through Tor.

In both versions, [your own endpoints replace the public ones](https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/crates/wallet-ops/src/settings/effective.rs#L295-L359).
