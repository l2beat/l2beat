import { definePrivacyCompliance } from '../../common/privacyCompliance'

export const moneroCakeWalletCompliance = definePrivacyCompliance({
  description:
    'Monero itself has no screening. Cake Labs says it [receives no keys](https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/PRIVACY.md?plain=1#L37), and we found no block list in its source. The swap services Cake Wallet uses to exchange XMR can freeze a deposit automatically and hold it for identity and compliance checks, as [ChangeNOW documents](https://changenow.io/faq). Its [terms](https://changenow.io/terms-of-use/changenow-terms) let it seize the funds of users from the countries it bars.',
  disclosure: {
    tool: { name: 'Cake Wallet', url: 'https://cakewallet.com' },
    level: 1,
    source: {
      title: 'Prove a Monero payment',
      url: 'https://docs.cakewallet.com/tutorials/prove-a-monero-payment',
      checked: '2026-12-31',
    },
  },
  privacy: [
    {
      rung: 1,
      text: 'Monero has no operator that could refuse or view a payment. Cake Labs says it receives no keys, and we found no block list in its source.',
      source: {
        title: 'Cake Labs on keys',
        url: 'https://github.com/cake-tech/cake_wallet/blob/4d7e5174139b25f47b0b2f2c86e8078b867e6c32/PRIVACY.md?plain=1#L37',
      },
    },
  ],
  funds: [
    {
      rung: 3,
      holders: [{ role: 'swap services', entity: 'ChangeNOW and others' }],
      text: "A swap service on Cake's path, such as ChangeNOW, can hold the funds in a swap, never XMR in the wallet.",
      source: {
        title: 'ChangeNOW: automated AML holds, KYC through SumSub',
        url: 'https://changenow.io/faq',
        checked: '2026-12-31',
      },
    },
  ],
})
