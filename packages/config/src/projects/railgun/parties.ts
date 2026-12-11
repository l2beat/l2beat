// Prototype of the rosette proposal. Rated by the draft framework from this
// project's powers table of 2026-11-30.

import { defineParties } from '../../common/parties'

export function railgunParties(v: { upgradeDelay: string }) {
  return defineParties({
    public: {
      see: {
        sentiment: 'good',
        text: 'An unshield hides among the shields of the same token.',
      },
    },
    app: {
      see: {
        sentiment: 'good',
        text: 'RailOxide rebuilds from public source, and masking its updates keeps the reviewed release.',
      },
      take: {
        sentiment: 'good',
        text: "The release-key holder's next update reaches you only when you install it.",
      },
    },
    servers: {
      see: {
        sentiment: 'good',
        text: 'With a local node for reads, no server ties shield to unshield. Tor carries the rest.',
      },
      stop: {
        sentiment: 'warning',
        text: "The holder of RailOxide's fixed PPoI list key can refuse a shield at once, which goes back to its sender.",
      },
      take: {
        sentiment: 'warning',
        text: '1Click names the deposit address of a NEAR Intents swap and holds those funds until delivery. Other swap routes avoid it.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'warning',
        text: `Nobody holds a viewing key. RAIL voters can change the pool ${v.upgradeDelay} after a vote call.`,
      },
      stop: {
        sentiment: 'warning',
        text: `RAIL voters can blocklist a token's shields ${v.upgradeDelay} after a vote call.`,
      },
      take: {
        sentiment: 'warning',
        text: `RAIL voters can upgrade, pause, replace verification keys or raise the unshield fee ${v.upgradeDelay} after a vote call.`,
      },
    },
    codebreaker: {
      see: {
        sentiment: 'warning',
        text: 'Whoever breaks elliptic curves decrypts every archived note sent to a 0zk address they know.',
      },
      take: {
        sentiment: 'warning',
        text: 'Whoever holds every secret of the trusted setup can forge proofs. The setup is rated yellow.',
      },
    },
  })
}
