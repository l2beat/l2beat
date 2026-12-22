import { definePrivacyRisks } from '../../common/privacyRisks'

export const payyRiskSummary = definePrivacyRisks({
  stolen: ['the verifier or the circuits accept an invalid withdrawal.'],
  lost: [
    'a user loses the note data or the keys required to spend their notes.',
    'the operators permanently stop proving state updates and users cannot withdraw independently.',
  ],
  privacy: [
    {
      text: "anyone with Payy's block data follows which notes fund which, from a deposit address to a withdrawal address.",
      see: ['publicObserver', 'futureAdversary'],
    },
    {
      text: 'a path without splits or merges reveals every amount between a deposit and a withdrawal.',
      see: ['chainAnalyst'],
    },
    {
      text: 'a payment link is opened in a browser, which hands its redeem secret to PostHog and Framer.',
      see: ['networkObserver'],
    },
    {
      text: "Payy's backend, which ties each wallet to its KYC record, deposit address and notes, leaks or uses this data.",
      see: ['privilegedInsider'],
    },
  ],
})
