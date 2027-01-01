import { definePrivacyCompliance } from '../../common/privacyCompliance'

export const privacyPoolsCompliance = definePrivacyCompliance({
  description:
    "The ASP screened each depositing address before approving its deposit, under 0xbow's own due diligence. New deposits ended on 31 December 2026. For funds withdrawn from Tornado Cash it asked for a Proof of Association, created by this [separate app](https://tornado.0xbow.io). Every withdrawal must prove against the ASP's latest [approved list](#privacy-approved-list), so a later list can revoke an earlier approval. A deposit without approval can leave only by ragequit.",
  privacy: [],
  funds: [
    {
      rung: 2,
      holders: [{ role: 'ASP', entity: '0xbow' }],
      text: "0xbow's ASP can block a private withdrawal. The depositing address can still ragequit in public, unless the issuer of a token like USDC freezes its pool.",
      source: {
        contract: 'PrivacyPoolETH',
        title: 'Only the depositing address can ragequit',
      },
    },
  ],
})
