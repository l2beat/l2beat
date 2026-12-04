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
      text: '0xbow pairs the IP of a deposit session with the session waiting for a withdrawal across its website, ASP feeds and relayer.',
      see: ['privilegedInsider'],
    },
    {
      text: 'both relayers the website lists refuse a withdrawal, so the user must self-relay or find a relayer elsewhere.',
      see: ['chainAnalyst'],
    },
    {
      // Draft 2026-12-04 for basti's review. SDK up to 1.1.1 cast each master
      // key through a JS number (53 bits). One plain C core tests ~10,400
      // candidates/s, so one pass over 2^53 costs ~27,000 core-years and finds
      // about 3/4 of legacy accounts at once. Evidence in the research ledger.
      text: 'a user withdrew from an account created before 2026-03-19, whose 53-bit keys a large search can recover to link its withdrawals.',
      see: ['chainAnalyst'],
    },
    {
      text: 'a user withdraws signed in with a wallet on the default RPC, so Alchemy ties the wallet to the withdrawal by timing.',
      see: ['networkObserver'],
    },
  ],
})
