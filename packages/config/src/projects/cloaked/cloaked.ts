import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { PRIVACY_ATTRIBUTES } from '../../common/privacyAttributes'
import { PRIVACY_CATEGORIES } from '../../common/privacyCategories'

import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import { generateDiscoveryDrivenContracts } from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import { cloakedCompliance } from './compliance'
import { cloakedAdvice, cloakedParties } from './parties'

const discovery = new ProjectDiscovery('cloaked')

export const cloaked: BaseProject = {
  id: ProjectId('cloaked'),
  slug: 'cloaked',
  name: 'Cloaked',
  shortName: undefined,
  addedAt: UnixTime.fromDate(new Date('2026-08-21')),
  discoveryInfo: getDiscoveryInfo([discovery]),
  statuses: {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      'A wallet that receives every payment at a fresh Ethereum address, with passkey login and an Incognito balance in Privacy Pools.',
    detailedDescription: readProjectMarkdown('cloaked', 'detailedDescription'),
    links: {
      websites: ['https://app.clkd.xyz'],
      documentation: [
        'https://clkd.xyz/docs',
        'https://clkd.xyz/docs/ens-names',
        'https://clkd.xyz/openapi.json',
      ],
      repositories: [
        'https://github.com/cloakedxyz/clkd-stealth',
        'https://github.com/cloakedxyz/clkd-recovery',
        'https://github.com/cloakedxyz/account',
        'https://github.com/cloakedxyz/clkd-privacy-pools',
      ],
      socialMedia: ['https://x.com/staycloakedxyz'],
    },
    badges: [],
  },
  parties: cloakedParties,
  privacyInfo: {
    category: PRIVACY_CATEGORIES.stealthAddress,
    referenceApp: {
      name: 'Cloaked web app',
      url: 'https://app.clkd.xyz',
      since: '2026-09-16',
      delivery: { type: 'hosted' },
      // Vercel deployment id of the served app (app.clkd.xyz/api/version),
      // signing vault auth.clkd.xyz/v24.
      build: 'dpl_AkDBJN2tL447ZjUHTpYu4o4TsNqc',
      checked: '2026-12-24',
      checkedApps: [
        {
          name: 'Cloaked browser extension',
          icon: 'cloaked',
          finding:
            "Sends each address you connect to an app to Alchemy, with your IP address and under Cloaked's key.",
          fix: "Check the address only through Cloaked's own RPC proxy, which gets the same call anyway.",
          source:
            'https://chromewebstore.google.com/detail/cloaked-wallet/fkmajmlmeapjaocpldkbnpigplgpelpo',
          checked: '2026-12-21',
        },
      ],
    },
    trackedOn: ['ethereum'],
    // Chains the app serves (api.clkd.xyz/v1/supported-chains).
    runsOn: [
      ProjectId('arbitrum'),
      ProjectId('base'),
      ProjectId('optimism'),
      ProjectId('robinhood'),
    ],
    // Cloaked balances live in arbitrary one-time EOAs and cannot be
    // attributed using public chain data. Its Privacy Pools integration uses
    // pools that ETHBEAT tracks on the separate Privacy Pools project page.
    tokens: [],
    anonymitySet: {
      type: 'not-applicable',
      description:
        'Cloaked sends funds to one-time stealth addresses instead of mixing deposits in a shared pool.',
    },
    software:
      'The web app and the browser extension are closed source. The stealth library and the recovery tool are open source.',
    attributes: [
      PRIVACY_ATTRIBUTES.stealthAddresses,
      PRIVACY_ATTRIBUTES.anyAmount,
    ],
    promise: {
      protects: 'recipient',
      text: 'Hides from everyone except the payer and Cloaked which account a receiving address belongs to. Sender, asset, amount and next destination stay public.',
    },
    advice: cloakedAdvice,
    compliance: cloakedCompliance,
    upgradesAndGovernance: {
      content: readProjectMarkdown('cloaked', 'upgradesAndGovernance'),
    },
  },
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
  },
}
