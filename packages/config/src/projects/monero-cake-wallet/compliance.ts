import { definePrivacyCompliance } from '../../common/privacyCompliance'

export const moneroCakeWalletCompliance = definePrivacyCompliance({
  description:
    'Monero itself has no screening, and Cake Wallet holds no keys or lists. The swap services Cake Wallet uses to exchange XMR can freeze a deposit automatically and hold it for identity and compliance checks, as [ChangeNOW documents](https://changenow.io/faq/kyc-aml).',
  disclosure: {
    tool: { name: 'Cake Wallet', url: 'https://cakewallet.com' },
    level: 1,
    text: 'Cake Wallet shows a transaction key that proves one payment to one address on any Monero explorer.',
    verifiableWithoutOperator: true,
    singleVerifier: true,
    sources: [
      {
        title: 'Prove a Monero payment',
        url: 'https://docs.cakewallet.com/tutorials/prove-a-monero-payment',
        checked: '2026-11-27',
      },
    ],
  },
  powers: [
    {
      ladder: 'privacy',
      rung: 1,
      text: "Monero has no operator, and Cake holds no keys or lists, so neither can refuse or view a user's XMR.",
      sources: [{ section: 'upgrades-and-governance' }],
    },
    {
      ladder: 'funds',
      rung: 3,
      holders: [{ role: 'swap services', entity: 'ChangeNOW and others' }],
      text: "A swap service on Cake's path, such as ChangeNOW, can hold the funds in a swap, never XMR in the wallet.",
      sources: [
        {
          title: 'ChangeNOW: automated AML holds, KYC through SumSub',
          url: 'https://changenow.io/faq/kyc-aml',
          checked: '2026-11-27',
        },
      ],
    },
  ],
})
