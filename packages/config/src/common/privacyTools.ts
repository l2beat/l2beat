/**
 * One entry of the privacy methodology's tool lists: an outside app or system
 * our advice steps tell the user to get.
 */
export interface PrivacyTool {
  /**
   * `route` entries pass the IP-hiding route checks and list under Routes, the
   * others under Tools.
   */
  kind: 'route' | 'tool'
  /** Id of the entry on the methodology page, which steps link. */
  anchor: string
  /**
   * The names steps use for it. A step that prints one links the entry, which
   * a config test checks.
   */
  names: string[]
  /** Markdown head of the entry, with the official download of each app. */
  head: string
  /**
   * Markdown after the head: the effort first, then what it does, why we
   * chose it over the alternatives, and what the user must know.
   */
  text: string
}

/**
 * Every outside app our advice names, in the order the methodology lists
 * them: routes by the effort they take, then the other tools. An app joins
 * with the reason we chose it, and a step links its entry, never the vendor.
 */
export const PRIVACY_TOOLS = {
  torBrowser: {
    kind: 'route',
    anchor: 'tool-tor-browser',
    names: ['Tor Browser'],
    head: '[Tor Browser](https://www.torproject.org/download/)',
    text: 'a free install. Loads websites through Tor and keeps sessions with different sites apart.',
  },
  nymVpn: {
    kind: 'route',
    anchor: 'tool-nymvpn',
    names: ['NymVPN'],
    head: '[NymVPN](https://nym.com/download) with the Random profile',
    text: "a paid install. Routes all traffic on desktop and mobile, including UDP. It blocks some ports. The other profiles pick gateways near you and fail our second check in some regions. Under Settings, Data, privacy & logs, turn off 'Your connection quality', which reports statistics under a persistent id, and 'Your app errors & crashes', which sends reports to Sentry. Then restart the computer.",
  },
  orbot: {
    kind: 'route',
    anchor: 'tool-orbot',
    names: ['Orbot'],
    head: "[Orbot](https://orbot.app/en/download/)'s VPN mode",
    text: 'a free install on Android. Routes all traffic through Tor, which carries no UDP.',
  },
  torSystems: {
    kind: 'route',
    anchor: 'tool-tor-systems',
    names: ['Tails', 'Whonix', 'Qubes OS'],
    head: '[Tails](https://tails.net/install/) or [Whonix](https://www.whonix.org/wiki/Download)',
    text: 'an alternative operating system. Routes all traffic through Tor. Your node must be reachable from inside it. [Qubes OS](https://www.qubes-os.org/downloads/) also ships Whonix.',
  },
  ipfsDesktop: {
    kind: 'tool',
    anchor: 'tool-ipfs-desktop',
    names: ['IPFS Desktop'],
    head: '[IPFS Desktop](https://docs.ipfs.tech/install/ipfs-desktop/)',
    text: 'a free install. Loads an app by its hash without a public gateway. Its [repository](https://github.com/ipfs/ipfs-desktop#maintainer-info) says it has no dedicated maintainer at the moment. By default it tells the network which files you add or pin and serves all it holds to peers. It also announces itself on the local network and can open a router port. Under Settings, Kubo Config, add `"Enabled": false` to `Provide` and `"ServerEnabled": false` to `Bitswap`. Set `Discovery.MDNS.Enabled` to `false` and `Swarm.DisableNatPortMap` to `true`, then save and restart it. Imported files need the [CID profile](https://github.com/ipfs/ipfs-desktop/releases/tag/v0.50.0) Modern CIDv1. New installs use it. In older ones pick it in the tray menu under Settings, on macOS Preferences. [Kubo](https://github.com/ipfs/kubo/releases/latest) does the same from the command line after `ipfs config profile apply unixfs-v1-2025`. It [has none either](https://github.com/ipfs/kubo#maintainer-info).',
  },
  ublockOrigin: {
    kind: 'tool',
    anchor: 'tool-ublock-origin',
    names: ['uBlock Origin'],
    head: '[uBlock Origin](https://addons.mozilla.org/firefox/addon/ublock-origin/)',
    text: 'a free browser add-on with public source. Blocks trackers and any host you name, such as one an app contacts.',
  },
  ethereumNode: {
    kind: 'tool',
    anchor: 'tool-ethereum-node',
    names: ['Ethereum node'],
    head: '[Ethereum node](https://ethereum.org/developers/docs/nodes-and-clients/run-a-node/#automatized-setup)',
    text: "a computer with 16 GB of memory and a 4 TB SSD. A guided setup like EthPillar or the BuidlGuidl Client starts it with one command. It answers an app's reads from its own verified copy of the chain. An app that runs in the browser also needs the node to accept requests from its address, in Geth with `--http.corsdomain`. For zk.money Desktop that address is `https://wallet.zk.money`. A light client like Helios verifies answers but fetches them from a provider, which sees every address you look up.",
  },
  aztecNode: {
    kind: 'tool',
    anchor: 'tool-aztec-node',
    names: ['Aztec node'],
    head: '[Aztec node](https://docs.aztec.network/operate/operators/full-node/overview)',
    text: "command-line work. Aztec's guide sets it up with Docker Compose on 8 cores, 8 GB of memory and a 1 TB SSD, next to an Ethereum node it reads from. It answers the wallet's reads and takes its transactions in place of the operator's node. Its peers see the IP address that sends each transaction.",
  },
} as const satisfies Record<string, PrivacyTool>

export type PrivacyToolId = keyof typeof PRIVACY_TOOLS
