import { definePrivacyCompliance } from '../../common/privacyCompliance'

const PAYY =
  'https://github.com/polybase/payy/blob/2f95947f12981a838f6f0c9dddace825bf835502/'

export const payyCompliance = definePrivacyCompliance({
  description:
    "KYC is required for the Payy card and fiat ramps, not for transfers. Payy's backend can block a wallet or an IP address from its services, and its validator can refuse any transaction. The protocol has no view key, but Payy's backend ties each wallet to its KYC record and the notes the app reports.",
  privacy: [
    {
      rung: 3,
      holders: [{ role: 'backend', entity: 'Payy' }],
      text: "Payy's backend ties each wallet to its KYC record and the notes the app reports, with no record the user can check.",
      source: {
        title:
          'Wallet table: deposit address, KYC, country, IP country, fraud block',
        url: PAYY + 'pkg/database/src/schema.rs#L464-L481',
      },
    },
  ],
  funds: [
    {
      rung: 3,
      holders: [{ role: 'validator', entity: 'Payy' }],
      text: "Payy's only validator can refuse any user's transactions, and no exit works without it.",
      source: {
        contract: 'RollupV1',
        title: 'Only the prover can submit a block, with validator signatures',
      },
    },
  ],
})
