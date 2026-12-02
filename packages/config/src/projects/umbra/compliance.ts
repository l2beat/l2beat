import { definePrivacyCompliance } from '../../common/privacyCompliance'

// app.umbra.cash serves this commit and shows it in its footer.
const UMBRA =
  'https://github.com/ScopeLift/umbra-protocol/blob/53ed4af5e575919680a4e70c1a090feafe365275/'

const SCREENING_LISTS = {
  title: 'The hardcoded blocklists and the Chainalysis sanctions oracle',
  url: UMBRA + 'umbra-js/src/utils/utils.ts#L927-L1192',
}

export const umbraCompliance = definePrivacyCompliance({
  description:
    "Screening runs in the app only. It refuses wallets, recipients and withdrawal addresses on its blocklist or Chainalysis's sanctions oracle, and hides payments from or to listed addresses. Token withdrawals go only through ScopeLift's closed relayer. A refused user can copy the stealth key in advanced mode and withdraw with another wallet.",
  entryScreening: true,
  powers: [
    {
      ladder: 'funds',
      rung: 2,
      text: "ScopeLift's app and relayer can refuse a withdrawal, but the stealth key withdraws from any other wallet.",
      sources: [
        {
          contract: 'Umbra',
          title: 'withdrawToken: callable by the stealth address',
        },
        SCREENING_LISTS,
        {
          title: 'Withdrawing checks the destination',
          url: UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L788',
        },
        {
          title: 'Token withdrawals go through the relayer',
          url:
            UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L792-L822',
        },
        {
          title: 'Scanning drops payments from or to listed addresses',
          url: UMBRA + 'umbra-js/src/classes/Umbra.ts#L419-L430',
        },
      ],
    },
  ],
})
