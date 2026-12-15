import { formatSeconds } from '@l2beat/shared-pure'
import { defineParties, setupPower } from '../../common/parties'
import { PRIVACY_EXIT_WINDOW } from '../../common/privacySummaryValues'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

export function railgunParties(v: {
  keySetterAuthorized: boolean
  upgradeDelay: number
}) {
  const notice = formatSeconds(v.upgradeDelay, { fullUnit: true })
  const sentiment = PRIVACY_EXIT_WINDOW.delay(v.upgradeDelay).sentiment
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
        sentiment,
        text: `A vote can change what the pool requires users to reveal after ${notice}. Existing notes stay encrypted.`,
      },
      stop: {
        sentiment: 'warning',
        text: `RAIL voters can blocklist a token's shields ${notice} after a vote call.`,
      },
      take: v.keySetterAuthorized
        ? {
            sentiment: 'bad',
            text: 'A vote has already authorized a key setter. Its owner can install the staged verification keys immediately.',
          }
        : {
            sentiment,
            text: `RAIL stakers can upgrade or pause the pool, replace verification keys or raise exit fees ${notice} after calling a vote.`,
          },
    },
    codebreaker: {
      see: {
        sentiment: 'bad',
        text: 'An elliptic-curve break recovers viewing keys from shields and transfers, exposing every user’s notes.',
      },
      take: setupPower(
        TRUSTED_SETUPS.Railgun,
        'A compromised phase of the Groth16 setup could let someone forge withdrawal proofs.',
      ),
    },
  })
}
