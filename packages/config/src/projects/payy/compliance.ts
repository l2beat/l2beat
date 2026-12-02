import { definePrivacyCompliance } from '../../common/privacyCompliance'

const PAYY =
  'https://github.com/polybase/payy/blob/2f95947f12981a838f6f0c9dddace825bf835502/'

export const payyCompliance = definePrivacyCompliance({
  description:
    "KYC is required for the Payy card and fiat ramps, not for transfers. Payy's backend can block a wallet or an IP address from its services, and its validator can refuse any transaction. The protocol has no view key, but Payy's backend ties each wallet to its KYC record and the notes the app reports.",
  entryScreening: true,
  powers: [
    {
      ladder: 'privacy',
      rung: 4,
      text: "Payy's backend ties each wallet to its KYC record and the notes the app reports, with no record the user can check.",
      sources: [
        {
          title:
            'Wallet table: deposit address, KYC, country, IP country, fraud block',
          url: PAYY + 'pkg/database/src/schema.rs#L464-L481',
        },
        {
          title: 'Session bound to a wallet address by signature',
          url: PAYY + 'pkg/guild-interface/src/auth.rs#L1-L16',
        },
      ],
    },
    {
      ladder: 'funds',
      rung: 3,
      text: "Payy's only validator can refuse any user's transactions, and no exit works without it.",
      sources: [
        {
          contract: 'RollupV1',
          title: 'verifyRollup: only the prover, with validator signatures',
        },
        { section: 'permissions' },
      ],
    },
  ],
  identityAtEntry: true,
})
