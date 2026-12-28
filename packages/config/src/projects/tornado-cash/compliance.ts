import { definePrivacyCompliance } from '../../common/privacyCompliance'

export const tornadoCashCompliance = definePrivacyCompliance({
  description:
    "Tornado Cash has no screening or approval list. The app's [compliance page](https://github.com/TornadoRefresh/classic-ui/blob/1d258f8ecdbe0c5240207233086a1a81c1cd499b/pages/compliance.vue) builds a report that links one of the user's withdrawals to its deposit, for the user to share.",
  disclosure: {
    tool: {
      name: 'Tornado Cash classic app',
      url: 'https://explorer.ens.domains/tornadocash.eth/records',
    },
    level: 1,
    source: {
      title: 'Compliance page',
      url: 'https://github.com/TornadoRefresh/classic-ui/blob/1d258f8ecdbe0c5240207233086a1a81c1cd499b/pages/compliance.vue',
    },
  },
  privacy: [
    {
      rung: 1,
      text: 'No one holds a screening or approval list, and no one can pause, upgrade or make the pools reveal anything.',
      source: { contract: 'Pool_0.1_ETH', title: '0.1 ETH pool (no operator)' },
    },
  ],
  funds: [
    {
      rung: 1,
      text: 'No one can block a withdrawal, since anyone can prove one directly to an immutable pool without a relayer.',
      source: {
        contract: 'Pool_1_ETH',
        title: 'Withdrawing is permissionless',
      },
    },
  ],
})
