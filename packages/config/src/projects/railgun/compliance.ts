import { definePrivacyCompliance } from '../../common/privacyCompliance'

const PPOI_DOCS = {
  title: 'Private Proofs of Innocence',
  url: 'https://docs.railgun.org/wiki/assurance/private-proofs-of-innocence',
  checked: '2026-11-27',
}

export const railgunCompliance = definePrivacyCompliance({
  description:
    "Screening happens offchain. A [PPoI](https://docs.railgun.org/wiki/assurance/private-proofs-of-innocence) proves that a note descends only from shields a list provider accepted. The default list screens shields with Chainalysis's sanctions API. A list provider judges each shield once, about an hour after it. Broadcasters and RailOxide require a PPoI for every spend, and the contracts check none. RailOxide can only refund a blocked shield, in public, to the address that made it.",
  disclosure: {
    level: 4,
    text: 'RailOxide exports a view-only key that shows the whole history and all future activity, and cannot be revoked.',
    verifiableWithoutOperator: true,
    singleVerifier: true,
    sources: [
      {
        title: 'RailOxide key export',
        url: 'https://github.com/triamazikamno/railoxide/blob/v0.3.0-rc.2/bins/wallet/src/root/key_export.rs#L540-L548',
        checked: '2026-11-27',
      },
    ],
  },
  entryScreening: true,
  powers: [
    {
      ladder: 'privacy',
      rung: 1,
      text: 'No one holds a key into the pool, and the open list node cannot exclude a shield it has accepted.',
      sources: [
        PPOI_DOCS,
        {
          title: 'Open list node: a shield is allowed or blocked once',
          url: 'https://github.com/Railgun-Community/private-proof-of-innocence/blob/4b1eaf6ef19099dbfd6b43b1ca78d2ce0132a752/packages/node/src/local-list-provider.ts#L10-L61',
        },
      ],
    },
    {
      ladder: 'funds',
      rung: 2,
      text: 'RailOxide cannot spend a blocked shield privately, but refunds it in public to the address that shielded it.',
      sources: [
        {
          title: 'RailOxide refunds a blocked shield to its origin',
          url: 'https://github.com/triamazikamno/railoxide/blob/d9e244c059d01fb52c21b878cb596971f8c1208c/crates/wallet-ops/src/desktop/private_tx.rs#L427-L470',
        },
        { contract: 'RailgunSmartWallet', title: 'Unshield' },
      ],
    },
  ],
})
