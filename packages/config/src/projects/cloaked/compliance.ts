import { definePrivacyCompliance } from '../../common/privacyCompliance'

const STEALTH =
  'https://github.com/cloakedxyz/clkd-stealth/blob/9eb359efdd4ea31f5504bf81e57dcfe6f966dc14/src/'
const PRIVACY = 'https://clkd.xyz/docs/privacy'

export const cloakedCompliance = definePrivacyCompliance({
  description:
    "Cloaked uses the user's IP address for sanctions and geographic checks and can refuse quotes or relays, for example for tokenized stocks. Its [terms](https://clkd.xyz/docs/terms) let it refuse to relay any transaction and suspend an account. Incoming payments land at addresses that check nothing. A refused user moves their funds with the open recovery tool, outside the app. Its server also refuses users from restricted regions by IP address.",
  entryScreening: true,
  locationBlocking: true,
  powers: [
    {
      ladder: 'privacy',
      rung: 4,
      text: "Cloaked holds every user's viewing key, so it can tie all their addresses and activity to their account.",
      sources: [
        {
          title: 'Viewing key and public spending key shared with the server',
          url: STEALTH + 'client/deriveServerBoundKeys.ts#L16-L53',
        },
        {
          title: 'Privacy policy: retained account data',
          url: PRIVACY,
          checked: '2026-11-27',
        },
      ],
    },
    {
      ladder: 'funds',
      rung: 2,
      text: 'Cloaked can refuse to relay a send, but the open recovery tool exports the keys that move the funds.',
      sources: [
        {
          title: 'Terms: Cloaked may refuse to relay any transaction',
          url: 'https://clkd.xyz/docs/terms',
          checked: '2026-12-01',
        },
        {
          title:
            'Stealth signing keys mix the spending key with a hashed secret',
          url: STEALTH + 'client/genStealthPrivateKey.ts#L17-L34',
        },
        {
          title: 'Open recovery tool',
          url: 'https://github.com/cloakedxyz/clkd-recovery',
          checked: '2026-11-27',
        },
      ],
    },
  ],
})
