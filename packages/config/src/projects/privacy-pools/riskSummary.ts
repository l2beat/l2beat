import {
  definePrivacyRisks,
  PRIVACY_RISK_SNIPPETS as R,
} from '../../common/privacyRisks'

export const privacyPoolsRiskSummary = definePrivacyRisks({
  stolen: [
    R.proofSystem('withdrawals'),
    R.trustedSetup,
    'the Entrypoint owner deploys a malicious [upgrade](#upgrades-and-governance) that steals new deposits or withdrawals relayed after it.',
  ],
  lost: ['a user loses the recovery phrase that their notes derive from.'],
  privacy: [
    {
      text: 'the ASP leaves deposits out of its latest list, which blocks their private exit, up to halting all private withdrawals.',
      see: ['privilegedInsider'],
    },
    {
      text: 'the ASP keeps only a few deposits in its latest list, so withdrawals proven against it point to one of them.',
      see: ['privilegedInsider'],
    },
    {
      text: '0xbow pairs the IP of a deposit session with the session waiting for a withdrawal across its ASP feed and relayer.',
      see: ['privilegedInsider'],
    },
    {
      text: 'both relayers Ambire lists refuse a withdrawal, which leaves its Kohaku paymaster route, marked onchain, or a public ragequit.',
      see: ['chainAnalyst'],
    },
    // One C core tests about 10,400 candidate keys a second, so one pass over
    // 2^53 costs about 27,000 core-years and finds about three quarters of the
    // accounts created with the 53-bit keys.
    'a user withdrew from an account created before the March 2026 key fix, whose 53-bit keys a large search can recover to link its withdrawals.',
    {
      text: "the private account opens in the depositing profile or before the ASP approves the deposit, so Ambire's RPC gets both sides.",
      see: ['privilegedInsider'],
    },
  ],
})
