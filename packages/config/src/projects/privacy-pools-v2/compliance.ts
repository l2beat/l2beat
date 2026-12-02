import { definePrivacyCompliance } from '../../common/privacyCompliance'

export const privacyPoolsV2Compliance = definePrivacyCompliance({
  description:
    "The ASP screens each depositor before approving the deposit, under 0xbow's own due diligence, and may reject it. The ASP can also drop an approval later. Notes from a rejected or dropped deposit can leave only by ragequit, a public withdrawal to their owner.",
  disclosure: {
    level: 1,
    text: "The app exports a receipt for one note, which the verifier checks against the pool's events.",
    verifiableWithoutOperator: true,
    singleVerifier: true,
    sources: [
      {
        title: 'Audit receipt',
        url: 'https://github.com/0xbow-io/privacy-pools-website-v2/blob/c7e5470e0e96ba750d6ce2e7fcf19cca9eb56f28/services/audit-receipt.ts',
      },
    ],
  },
  entryScreening: true,
  powers: [
    {
      ladder: 'privacy',
      rung: 2,
      text: "0xbow's ASP can drop an approved label from its latest list, which every private spend must prove against.",
      sources: [
        {
          contract: 'ASPRegistry',
          title: 'updateASPRoot: the postman sets a new root with no delay',
        },
        {
          contract: 'PoolVault',
          title: 'transact: only the latest ASP root is accepted',
        },
      ],
    },
    {
      ladder: 'funds',
      rung: 2,
      text: "0xbow's ASP can block a private spend, but a note's owner can always ragequit it from the vault in public.",
      sources: [
        {
          contract: 'PoolVault',
          title: 'ragequit: pays out a note without ASP approval',
        },
      ],
    },
  ],
})
