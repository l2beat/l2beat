import {
  definePrivacyRisks,
  PRIVACY_RISK_SNIPPETS as R,
} from '../../common/privacyRisks'

export function railgunRiskSummary({
  executionDelay,
}: {
  executionDelay: string
}) {
  return definePrivacyRisks({
    stolen: [
      R.proofSystem('spends or withdrawals'),
      R.trustedSetup,
      `the DAO passes a malicious [upgrade](#upgrades-and-governance) and users stay in the pool past its ${executionDelay} execution delay.`,
      'the DAO authorizes an unlocked key setter and its owner installs malicious verification keys, which users could not inspect during the vote.',
    ],
    lost: ['a user loses the keys of their private balance.'],
    privacy: [
      {
        text: 'a user sends transactions from their own public address.',
        see: ['publicObserver'],
      },
      {
        text: "a user keeps RailOxide's public RPCs, which can pair their public addresses with their private transactions by timing.",
        see: ['networkObserver'],
      },
      {
        text: "elliptic-curve cryptography is broken, which recovers each account's viewing key from its shields and decrypts its notes.",
        see: ['futureAdversary'],
      },
    ],
  })
}
