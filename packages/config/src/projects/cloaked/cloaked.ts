import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { PRIVACY_ATTRIBUTES } from '../../common/privacyAttributes'
import { PRIVACY_CATEGORIES } from '../../common/privacyCategories'
import {
  definePrivacyExitWindow,
  PRIVACY_EXIT_WINDOW,
  PRIVACY_REPRODUCIBILITY,
} from '../../common/privacySummaryValues'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import { generateDiscoveryDrivenContracts } from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import { cloakedAdversaries } from './adversaries'
import { cloakedCompliance } from './compliance'
import { cloakedRiskSummary } from './riskSummary'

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
      'A stealth-address wallet that receives every payment on a fresh address, with passkey login and an Incognito balance in Privacy Pools.',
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
      checked: '2026-12-21',
      checkedApps: [
        {
          name: 'Cloaked browser extension',
          icon: 'cloaked',
          finding:
            "Sends each address it connects to an app to Alchemy, under Cloaked's key and from the user's IP.",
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
    // pools that L2BEAT tracks on the separate Privacy Pools project page.
    tokens: [],
    anonymitySet: {
      type: 'not-applicable',
      description:
        'Cloaked sends funds to one-time stealth addresses instead of mixing deposits in a shared pool.',
    },
    exitWindow: definePrivacyExitWindow({
      channels: {
        onchain: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description:
            "Balances sit in the user's own addresses, delegated to an account contract nobody can upgrade.",
        },
        app: {
          ...PRIVACY_EXIT_WINDOW.none,
          description:
            "Cloaked serves the vault that derives the user's keys anew at each visit, also inside its extension.",
        },
        servers: {
          ...PRIVACY_EXIT_WINDOW.noneOnAction,
          description:
            "For a typed ENS name, Cloaked's server picks the address, and the vault checks only the name.",
        },
      },
      walkawayTest: {
        passed: false,
        reason:
          'New payment-address generation, ENS resolution, address indexing, transaction construction, and relaying depend on the hosted Cloaked service.',
      },
    }),
    reproducibility: {
      ...PRIVACY_REPRODUCIBILITY.partial,
      description:
        'The web app and the browser extension are closed source. The open stealth library and recovery tool derive keys and recover funds without Cloaked.',
    },
    attributes: [
      PRIVACY_ATTRIBUTES.stealthAddresses,
      PRIVACY_ATTRIBUTES.anyAmount,
    ],
    adversaries: cloakedAdversaries,
    riskSummary: cloakedRiskSummary,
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
