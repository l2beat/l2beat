import { definePrivacyCompliance } from '../../common/privacyCompliance'

export const railgunCompliance = definePrivacyCompliance({
  description:
    "Screening happens only offchain. A [PPoI](https://docs.railgun.org/wiki/assurance/private-proofs-of-innocence) proves that a note descends only from shields a list provider accepted. The default list checks deposits against Chainalysis's sanctions API. A list provider judges each shield once, about an hour after it. Normal broadcasters and RailOxide require a PPoI for every spend. RailOxide can only refund a blocked shield, in public, to the address that made it.",
  disclosure: {
    tool: {
      name: 'RailOxide',
      url: 'https://github.com/triamazikamno/railoxide',
    },
    level: 4,
    source: {
      title: 'RailOxide key export',
      url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/bins/wallet/src/root/key_export.rs#L646-L665',
      checked: '2026-12-29',
    },
  },
  privacy: [
    {
      rung: 1,
      text: 'There is no viewing key for the pool.',
      source: {
        title: 'Open list node: a shield is allowed or blocked once',
        url: 'https://github.com/Railgun-Community/private-proof-of-innocence/blob/4b1eaf6ef19099dbfd6b43b1ca78d2ce0132a752/packages/node/src/local-list-provider.ts#L10-L61',
      },
    },
  ],
  funds: [
    {
      rung: 1,
      text: 'The contracts check no PPoI, so no one can block a spend or an unshield that carries a valid proof.',
      source: {
        contract: 'RailgunSmartWallet',
        title: 'Spends and unshields check the proof, not a PPoI',
      },
    },
    {
      rung: 2,
      layer: 'app',
      holders: [{ role: 'default list provider' }],
      text: 'RailOxide cannot spend a blocked shield privately, but refunds it in public to the address that shielded it.',
      source: {
        title: 'RailOxide refunds a blocked shield to its origin',
        url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/crates/wallet-ops/src/desktop/private_tx/plan.rs#L425-L470',
      },
    },
  ],
})
