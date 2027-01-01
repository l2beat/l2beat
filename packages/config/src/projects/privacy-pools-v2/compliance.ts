import { definePrivacyCompliance } from '../../common/privacyCompliance'
import { REFERENCE_APP } from './parties'

export const privacyPoolsV2Compliance = definePrivacyCompliance({
  description:
    "The ASP screens each depositor before approving the deposit, under 0xbow's own due diligence, and may reject it. The ASP can also drop an approval later. 0xbow's [terms](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/config/legal/terms-of-use.ts#L268) say that dropping an approval reveals the user's transaction data to the public, analytics firms and authorities. Notes from a rejected or dropped deposit can leave only by ragequit, a public withdrawal to their owner.",
  disclosure: {
    tool: { name: REFERENCE_APP.name, url: REFERENCE_APP.url },
    level: 1,
    source: {
      title: 'Audit receipt',
      url: `${REFERENCE_APP.source.repository}/blob/${REFERENCE_APP.source.commit}/services/audit-receipt.ts`,
    },
  },
  privacy: [],
  funds: [
    {
      rung: 2,
      holders: [{ role: 'ASP', entity: '0xbow' }],
      text: "0xbow's ASP can block a private spend, but a note's owner can always ragequit it from the vault in public.",
      source: {
        contract: 'PoolVault',
        title: 'A ragequit needs no ASP approval',
      },
    },
  ],
})
