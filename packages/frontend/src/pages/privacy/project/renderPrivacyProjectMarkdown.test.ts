// biome-ignore-all lint/plugin/dotSeparator: Markdown for agents, which is not wrapped by us
import { defineParties } from '@l2beat/config/build/common/parties'
import { definePrivacyCompliance } from '@l2beat/config/build/common/privacyCompliance'
import { assert, ProjectId } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getPartyRosetteValues } from '~/components/parties/partyDetails'
import { APPROVED_LIST_COPY } from '~/components/projects/sections/sectionCopy'
import type { ProjectDetailsSection } from '~/components/projects/sections/types'
import type { ProjectPrivacyEntry } from '~/server/features/privacy/project/getPrivacyProjectEntry'
import type { PrivacyAsset } from '~/server/features/privacy/types'
import type { PrivacyReferenceApp } from '~/server/features/privacy/utils/getPrivacyReferenceApp'
import { renderPrivacyProjectMarkdown } from './renderPrivacyProjectMarkdown'

// Method: render one hand-built privacy project entry (the same shape the
// HTML page receives) and read the markdown the way an agent would: split it
// into H2 sections and check each one for the values it must carry. Expected
// values are literals from the fixture, formatted as they appear on the HTML
// page; variants of the entry cover the stats block's "not tracked" states.
describe(renderPrivacyProjectMarkdown.name, () => {
  it('opens with the project name and a link to the HTML page', () => {
    const markdown = renderPrivacyProjectMarkdown(ENTRY)

    expect(markdown).toMatchRegex(
      /^# Tornado Cash\n\nMarkdown version of https:\/\/ethbeat\.org\/privacy\/projects\/tornado-cash\n\n/,
    )
  })

  it('gives value locked, deposits and relayers with their change', () => {
    const summary = getSection(renderPrivacyProjectMarkdown(ENTRY), 'Summary')

    expect(summary).toInclude(
      '- Value locked: $412.00 M (+1.50% compared to seven days ago)',
      '- Anonymity set: 652 (0.1 ETH)',
      '- Assets tracked: 1',
      '- Buckets tracked: 2',
      '- Deposits 7d: 120 (-3.00% compared to the previous seven days)',
      '- Deposits 30d: 540',
      '- Deposits total: 98.00 K',
      '- Active relayers 30d: 7',
      '- Tracked on: Ethereum, BNB Smart Chain',
      '- Attributes: ZK, Fixed amounts',
      '- Reference app: Classic app (verified build, most private of 2 checked)',
      'Tornado Cash is a non-custodial mixer.',
    )
  })

  it('names the scaling projects the protocol runs on', () => {
    const summary = getSection(
      renderPrivacyProjectMarkdown({
        ...ENTRY,
        scalingProjects: [
          {
            id: 'aztecnetwork',
            name: 'Aztec Network',
            iconUrl: '/icons/aztecnetwork.png',
          },
        ],
      }),
      'Summary',
    )

    expect(summary).toInclude(
      '- Tracked on: Ethereum, BNB Smart Chain',
      '- Runs on: Aztec Network',
    )
  })

  it('says the metrics are not tracked, like the HTML stats block', () => {
    const summary = getSection(
      renderPrivacyProjectMarkdown({
        ...ENTRY,
        hasTvl: false,
        bucketCount: 0,
        summary: {
          ...ENTRY.summary,
          anonymitySet: { status: 'unavailable' },
          relayerStat: undefined,
        },
      }),
      'Summary',
    )

    expect(summary).toInclude(
      '- Metrics: Not tracked. Data tracking is not available for this project.',
    )
    expect(summary).not.toInclude('Value locked')
    expect(summary).not.toInclude('Deposits')
  })

  it('says how many deposits the anonymity set could attribute', () => {
    const anonymitySet = ENTRY.summary.anonymitySet
    assert(anonymitySet?.status === 'available')
    const summary = getSection(
      renderPrivacyProjectMarkdown({
        ...ENTRY,
        summary: {
          ...ENTRY.summary,
          anonymitySet: {
            ...anonymitySet,
            coverage: { attributed: 90, total: 100 },
          },
        },
      }),
      'Summary',
    )

    expect(summary).toInclude(
      '- Anonymity set: 652 (0.1 ETH). Depositors were identified for 90 of 100 deposits (90%)',
    )
  })

  it('keeps an anonymity set explanation when nothing else is tracked', () => {
    const summary = getSection(
      renderPrivacyProjectMarkdown({
        ...ENTRY,
        hasTvl: false,
        bucketCount: 0,
        summary: {
          ...ENTRY.summary,
          anonymitySet: {
            status: 'not-applicable',
            description: 'Each payment goes to a fresh address.',
          },
          relayerStat: undefined,
        },
      }),
      'Summary',
    )

    expect(summary).toInclude('- Anonymity set:')
    expect(summary).toInclude('Each payment goes to a fresh address.')
    expect(summary).toInclude('- Live asset metrics: Not tracked.')
  })

  it('marks value locked as not applicable when only flows are tracked', () => {
    const summary = getSection(
      renderPrivacyProjectMarkdown({ ...ENTRY, hasTvl: false }),
      'Summary',
    )

    expect(summary).toInclude('- Value locked: N/A', '- Deposits 30d: 540')
  })

  it('leads the warnings with the under review banner', () => {
    const summary = getSection(
      renderPrivacyProjectMarkdown({
        ...ENTRY,
        isUnderReview: true,
        warnings: { ...ENTRY.warnings, yellow: 'The relayer list is curated.' },
      }),
      'Summary',
    )

    expect(summary).toMatchRegex(
      /^\n\*\*Warning:\*\* [^\n]*under review[^\n]*\n\n\*\*Warning:\*\* The relayer list is curated\./,
    )
  })

  it('summarizes the promise and the highest risk from each party', () => {
    const summary = getSection(renderPrivacyProjectMarkdown(ENTRY), 'Summary')
    expect(summary).toInclude(
      'Privacy promise: Hides which deposit funds which withdrawal.',
      'Public: Low risk',
      'App: Can take funds',
      'Codebreaker: Can expose you',
    )
  })

  it('surfaces project warnings before the facts', () => {
    const summary = getSection(
      renderPrivacyProjectMarkdown({
        ...ENTRY,
        warnings: {
          emergency: 'Funds are at risk.',
          red: { text: 'Contracts are unverified.' },
          yellow: 'The relayer list is curated.',
        },
      }),
      'Summary',
    )

    expect(summary).toInclude(
      '**Warning:** Funds are at risk.',
      '**Warning:** Contracts are unverified.',
      '**Warning:** The relayer list is curated.',
    )
    expect(summary.indexOf('**Warning:**')).toBeLessThan(
      summary.indexOf('- Value locked:'),
    )
  })

  it('follows the HTML page outline with one H2 per section', () => {
    const headings = renderPrivacyProjectMarkdown(ENTRY)
      .split('\n')
      .filter((line) => line.startsWith('## '))

    expect(headings).toEqual([
      '## Summary',
      '## Sovereignty',
      '## How to stay private',
      '## Compliance',
      '## Value Locked',
      '## Anonymity sets',
      '## Flows',
      '## Assets Breakdown',
    ])
  })

  it('points chart sections to the HTML page', () => {
    const markdown = renderPrivacyProjectMarkdown(ENTRY)

    expect(getSection(markdown, 'Anonymity sets')).toInclude(
      'https://ethbeat.org/privacy/projects/tornado-cash#privacy-anonymity-set',
    )
    expect(getSection(markdown, 'Flows')).toInclude(
      'https://ethbeat.org/privacy/projects/tornado-cash#privacy-flows',
    )
  })

  it('explains key registrations for stealth-address projects', () => {
    const markdown = renderPrivacyProjectMarkdown({
      ...ENTRY,
      sections: SECTIONS.map((section) =>
        section.type === 'PrivacyAnonymitySetSection'
          ? {
              ...section,
              props: {
                ...section.props,
                anonymitySetType: 'key-registrations',
              },
            }
          : section,
      ),
    })

    expect(getSection(markdown, 'Anonymity sets')).toInclude(
      '### Estimated anonymity set by waiting time',
    )
  })

  it('notes the elliptic-curve break curve when configured', () => {
    const markdown = renderPrivacyProjectMarkdown({
      ...ENTRY,
      sections: SECTIONS.map((section) =>
        section.type === 'PrivacyAnonymitySetSection'
          ? {
              ...section,
              props: {
                ...section.props,
                ellipticCurveBreakNote:
                  'If elliptic-curve cryptography breaks, sets shrink.',
              },
            }
          : section,
      ),
    })

    expect(getSection(markdown, 'Anonymity sets')).toInclude(
      'If elliptic-curve cryptography breaks',
    )
  })

  for (const extractor of [
    'privacyPoolsRootUpdated',
    'privacyPoolsV2AspRootUpdated',
  ] as const) {
    it(`explains the approved list of ${extractor} and points to its data`, () => {
      const markdown = renderPrivacyProjectMarkdown({
        ...ENTRY,
        sections: [
          ...SECTIONS,
          chartSection(
            'PrivacyApprovedListSection',
            'privacy-approved-list',
            'Approved list',
            { extractor },
          ),
        ],
      })
      const section = getSection(markdown, 'Approved list')
      const copy = APPROVED_LIST_COPY[extractor]

      for (const paragraph of copy.description) {
        expect(section).toInclude(paragraph)
      }
      expect(section).toInclude(
        `### ${copy.removalsTitle}\n\n${copy.removalsDescription}`,
      )
      expect(section).toInclude(
        'https://ethbeat.org/privacy/projects/tornado-cash#privacy-approved-list',
      )
    })
  }

  describe('Sovereignty', () => {
    const privacy = () =>
      getSection(renderPrivacyProjectMarkdown(ENTRY), 'Sovereignty')

    it('keeps verification details and describes recovery under Liveness', () => {
      expect(privacy()).toInclude(
        'We assume you follow the privacy steps with the reference app.',
        'The client can be built locally.',
        '**Liveness** Withdraw with a local node. (sentiment: good)',
      )
    })

    it('lists what the project can improve before the reference app', () => {
      expect(privacy()).toInclude(
        '**Improvements**\n\nA rating moves to the colour shown once the change is live and we have checked it. Discuss a plan or report a change on [the forum](https://forum.ethbeat.org/t/privacy-adversaries-framework/455).\n\n- **App:** This change turns the slice green.\n- **App** Safety (bad to good): Publish a pinned release.\n\n**Apps**',
      )
    })

    it('lists the reference app, then each checked app with its finding and fix', () => {
      expect(privacy()).toInclude(
        '**Apps**\n\n- **[Classic app](https://tornado.example)** (Reference): The ratings assume this app, since 2026-10-13 · Source [17c54da](https://github.com/tornado-dao/classic-ui/tree/17c54dae9ad91bb3c6d62a7860df6cd365ab76d4) · Verified build: Every user can get the build we reviewed and check its hash or contract address against ours. A rebuild of the public source gives the same app. · [Build recipe](https://recipe.example) · IPFS hash: bafybeigduniojgqrz7e4vntsgmovdli3oi7a2pnzzvz2gfxlvj3yqwk75a\n- **Mirror app** (Leaks more): Reads every note through a hosted indexer. Fix: Scan notes locally. · [Source (checked 2026-10-22)](https://mirror.example)\n\n[How we pick the reference](https://ethbeat.org/publications/privacy-methodology#reference-app)',
      )
    })

    it('pins a closed reference app by its build and the day it was traced', () => {
      const { source: _, ...closedApp } = REFERENCE_APP
      const markdown = renderPrivacyProjectMarkdown({
        ...ENTRY,
        sections: SECTIONS.map((section) =>
          section.type === 'PartiesSection'
            ? {
                ...section,
                props: {
                  ...section.props,
                  referenceApp: {
                    ...closedApp,
                    build: '99da543',
                    checked: '2026-10-22',
                    delivery: { type: 'hosted' },
                  },
                },
              }
            : section,
        ),
      })
      expect(getSection(markdown, 'Sovereignty')).toInclude(
        "(Reference): The ratings assume this app, since 2026-10-13 · Closed source, build 99da543, checked 2026-10-22 · Hosted: The website serves the code at each visit and can change it at any time, even for one user alone. · Closed: No public source matches this build. Our review rests on the app's observed behaviour.\n",
      )
    })

    it('keeps advice and the wait instruction together', () => {
      expect(
        getSection(renderPrivacyProjectMarkdown(ENTRY), 'How to stay private'),
      ).toInclude(
        '1. **Wait** Wait before withdrawing. The draw covers the next 30 days.',
      )
    })

    it('resolves sources pointing into the page against the HTML page', () => {
      expect(privacy()).toInclude(
        '**Sources**\n\n- [1 ETH pool](https://ethbeat.org/privacy/projects/tornado-cash#Pool_1_ETH)\n- [Withdrawal circuit](https://github.com/tornadocash/tornado-core/blob/master/circuits/withdraw.circom)',
      )
    })
  })

  it('gives each compliance ladder its rung by name, with each power and its link', () => {
    const compliance = getSection(
      renderPrivacyProjectMarkdown(ENTRY),
      'Compliance',
    )

    expect(compliance).toInclude(
      'This section covers powers meant for compliance.',
    )
    expect(compliance).toInclude(
      "**Privacy:** Nobody can see. No one can view users' activity without their consent.",
    )
    expect(compliance).toInclude(
      '**Funds, Protocol:** Nobody can stop an exit. No one can block or hold a withdrawal.\n\n- The pool screens no one. [Pool](https://example.com/pool)',
    )
    expect(compliance).toInclude(
      '**Funds, Reference app:** Refused at entry, or public exit only. Acme (relayers) can refuse a deposit or',
    )
    expect(compliance).toInclude(
      '- Relayers can refuse a withdrawal. [Relayer docs](https://example.com/relayers)',
    )
    expect(compliance).toInclude(
      '**User self-disclosure:** One payment. The user can reveal a single payment, or one withdrawal with its deposit, without the rest. Available in [The app](https://example.com/app).\n\n',
    )
  })

  it('tabulates assets with every bucket expanded and a total row', () => {
    const breakdown = getSection(
      renderPrivacyProjectMarkdown(ENTRY),
      'Assets Breakdown',
    )

    expect(breakdown).toInclude(
      [
        '| Asset | Buckets | Deposits 7d | Deposits 30d | Deposits total | Value locked |',
        '| --- | --- | --- | --- | --- | --- |',
        '| ETH | 2 | 120 ($300.00 K) | 540 ($1.35 M) | 98.00 K ($245.00 M) | $412.00 M |',
        '| ETH: 1 ETH bucket |  | 20 ($50.00 K) | 40 ($100.00 K) | 8.00 K ($20.00 M) | $12.00 M |',
        '| ETH: 10 ETH bucket |  | 100 ($250.00 K) | 500 ($1.25 M) | 90.00 K ($225.00 M) | $400.00 M |',
        '| Total |  | 120 ($300.00 K) | 540 ($1.35 M) | 98.00 K ($245.00 M) | $412.00 M |',
      ].join('\n'),
    )
  })
})

function getSection(markdown: string, heading: string) {
  const [, afterHeading] = markdown.split(`\n## ${heading}\n`)
  expect(afterHeading).not.toEqual(undefined)
  return (afterHeading ?? '').split('\n## ')[0] ?? ''
}

// A privacy project entry shaped like the one the HTML page renders, with one
// section of every kind the page uses; chart sections carry only chart inputs.

const low = { sentiment: 'good', text: 'No access.' } as const
const PARTIES = defineParties({
  scope: 'Deposit and withdraw ETH on Ethereum.',
  public: {
    privacy: {
      ...low,
      sources: [
        { title: '1 ETH pool', url: '#Pool_1_ETH' },
        {
          title: 'Withdrawal circuit',
          url: 'https://github.com/tornadocash/tornado-core/blob/master/circuits/withdraw.circom',
        },
      ],
    },
  },
  app: {
    who: 'App',
    privacy: low,
    safety: {
      sentiment: 'bad',
      text: 'An update can steal notes.',
      improvement: { to: 'good', text: 'Publish a pinned release.' },
    },
  },
  servers: {
    who: 'Server',
    privacy: low,
    safety: low,
    liveness: { sentiment: 'good', text: 'Withdraw with a local node.' },
  },
  keyholders: { who: 'Multisig', privacy: low, safety: low, liveness: low },
  codebreaker: {
    privacy: { sentiment: 'bad', text: 'The archive exposes deposits.' },
    safety: { sentiment: 'good', text: 'No proof to forge.' },
  },
})

function chartSection(
  type:
    | 'TvsValueSection'
    | 'PrivacyAnonymitySetSection'
    | 'PrivacyApprovedListSection'
    | 'PrivacyFlowsSection',
  id:
    | 'privacy-tvl'
    | 'privacy-anonymity-set'
    | 'privacy-approved-list'
    | 'privacy-flows',
  title: string,
  props: object = {},
) {
  return { type, props: { id, title, ...props } } as ProjectDetailsSection
}

function deposits(last7d: number, last30d: number, total: number) {
  const usdPerDeposit = 2_500
  return {
    deposits: { last7d, last30d, total },
    depositedValueUsd: {
      last7d: last7d * usdPerDeposit,
      last30d: last30d * usdPerDeposit,
      total: total * usdPerDeposit,
    },
  }
}

const ETH: PrivacyAsset = {
  symbol: 'ETH',
  iconUrl: '/icons/ether.png',
  decimals: 18,
  bucketCount: 2,
  totalAmount: 164_800,
  totalValueUsd: 412_000_000,
  ...deposits(120, 540, 98_000),
  buckets: [
    {
      id: '1-eth',
      label: '1 ETH',
      type: 'denomination',
      denomination: '1',
      totalAmount: 4_800,
      totalValueUsd: 12_000_000,
      ...deposits(20, 40, 8_000),
    },
    {
      id: '10-eth',
      label: '10 ETH bucket',
      type: 'denomination',
      denomination: '10',
      totalAmount: 160_000,
      totalValueUsd: 400_000_000,
      ...deposits(100, 500, 90_000),
    },
  ],
}

const REFERENCE_APP: PrivacyReferenceApp = {
  name: 'Classic app',
  url: 'https://tornado.example',
  since: '2026-10-13',
  iconUrl: '/icons/tornado-cash.png',
  source: {
    repository: 'https://github.com/tornado-dao/classic-ui',
    commit: '17c54dae9ad91bb3c6d62a7860df6cd365ab76d4',
  },
  delivery: {
    type: 'pinned',
    pin: {
      type: 'ipfs',
      cid: 'bafybeigduniojgqrz7e4vntsgmovdli3oi7a2pnzzvz2gfxlvj3yqwk75a',
    },
    rebuild: 'https://recipe.example',
  },
  checkedApps: [
    {
      name: 'Mirror app',
      iconUrl: '/images/token-placeholder.png',
      finding: 'Reads every note through a hosted indexer.',
      fix: 'Scan notes locally.',
      source: 'https://mirror.example',
      checked: '2026-10-22',
    },
  ],
}

const SECTIONS: ProjectDetailsSection[] = [
  {
    type: 'PartiesSection',
    props: {
      id: 'sovereignty',
      title: 'Sovereignty',
      hideChildrenIfUnderReview: true,
      parties: PARTIES,
      software: 'The client can be built locally.',
      hasAdvice: true,
      referenceApp: REFERENCE_APP,
    },
  },
  {
    type: 'PrivacyAdviceSection',
    props: {
      id: 'stay-private',
      title: 'How to stay private',
      steps: [
        { name: 'Wait', text: 'Wait before withdrawing.', randomWait: true },
      ],
      waitWindowDays: 30,
    },
  },
  {
    type: 'PrivacyComplianceSection',
    props: {
      id: 'compliance',
      title: 'Compliance',
      compliance: definePrivacyCompliance({
        description: 'Nothing screens deposits.',
        privacy: [],
        funds: [
          {
            rung: 1,
            text: 'The pool screens no one.',
            source: { title: 'Pool', url: 'https://example.com/pool' },
          },
          {
            rung: 2,
            layer: 'app',
            holders: [{ role: 'relayers', entity: 'Acme' }],
            text: 'Relayers can refuse a withdrawal.',
            source: {
              title: 'Relayer docs',
              url: 'https://example.com/relayers',
            },
          },
        ],
        disclosure: {
          level: 1,
          tool: { name: 'The app', url: 'https://example.com/app' },
          source: { title: 'Report', url: 'https://example.com/report' },
        },
      }),
    },
  },
  chartSection('TvsValueSection', 'privacy-tvl', 'Value Locked'),
  chartSection(
    'PrivacyAnonymitySetSection',
    'privacy-anonymity-set',
    'Anonymity sets',
    { anonymitySetType: 'deposits' },
  ),
  chartSection('PrivacyFlowsSection', 'privacy-flows', 'Flows'),
  {
    type: 'PrivacyAssetsBreakdownSection',
    props: {
      id: 'privacy-assets-breakdown',
      title: 'Assets Breakdown',
      assets: [ETH],
      showTvl: true,
    },
  },
]

const ENTRY: ProjectPrivacyEntry = {
  id: ProjectId('tornado-cash'),
  slug: 'tornado-cash',
  href: '/privacy/projects/tornado-cash',
  name: 'Tornado Cash',
  icon: '/icons/tornado-cash.png',
  description: 'Tornado Cash is a non-custodial mixer.',
  badges: [],
  projectLinks: [],
  discoUi: {
    href: 'https://disco.ethbeat.org/ui/p/tornado-cash',
    images: { desktop: '/desktop.png', mobile: '/mobile.png' },
  },
  bucketCount: 2,
  assetsCount: 1,
  hasTvl: true,
  attributes: [
    { id: 'zk', label: 'ZK', description: 'Uses zero-knowledge proofs.' },
    {
      id: 'fixedAmounts',
      label: 'Fixed amounts',
      description: 'Deposits come in fixed denominations.',
    },
  ],
  trackedOn: [
    { id: 'ethereum', name: 'Ethereum', iconUrl: '/icons/ethereum.png' },
    { id: 'bsc', name: 'BNB Smart Chain', iconUrl: '/icons/bsc.png' },
  ],
  scalingProjects: [],
  promise: 'Hides which deposit funds which withdrawal.',
  sovereignty: getPartyRosetteValues(PARTIES),
  referenceApp: REFERENCE_APP,
  summary: {
    totalValueLockedUsd: 412_000_000,
    totalValueLockedChange7d: 0.015,
    deposits: { total: 98_000, last7d: 120, change7d: -0.03, last30d: 540 },
    anonymitySet: {
      status: 'available',
      value: 652,
      syncingLabels: [],
      series: {
        id: '0.1-eth:100000000000000000',
        projectId: 'tornado-cash',
        bucketId: '0.1-eth',
        label: '0.1 ETH',
        compactLabel: '0.1 ETH',
        headlineLabel: '0.1 ETH',
        description: 'Unique depositors in the 0.1 ETH bucket.',
        steps: ['Deposit 0.1 ETH.'],
        minimumAmount: '100000000000000000',
        sinceTimestamp: 0,
      },
    },
    anonymitySetType: 'deposits',
    relayerStat: { kind: 'activeRelayers', value: 7 },
  },
  isUnderReview: false,
  recentUpdatesCount: 0,
  warnings: {},
  sections: SECTIONS,
}
