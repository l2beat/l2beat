import { ChainSpecificAddress, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { PostQuantumProgressEntry } from '~/server/features/post-quantum/getPostQuantumProgress'
import type { PostQuantumTvsChartData } from '~/server/features/post-quantum/getPostQuantumTvsChart'
import { getPostQuantumTvsStats } from './getPostQuantumTvsStats'
import {
  renderActivity,
  renderPostQuantumMarkdown,
} from './renderPostQuantumMarkdown'

const DAY = UnixTime.DAY
// 15 Dec 2026, 00:00 UTC
const NEWEST = UnixTime(1_797_292_800)

type Chart = PostQuantumTvsChartData['chart']

function render(chart: Chart, progress: PostQuantumProgressEntry[] = []) {
  return renderPostQuantumMarkdown({
    projects: {
      affected: [
        {
          id: 'a',
          name: 'A',
          slug: 'a',
          icon: '',
          category: 'interop',
          backgroundColor: undefined,
          statuses: undefined,
          tvs: { status: 'unavailable' },
          hasIncompletePrecompileScan: true,
          contracts: [
            {
              address: ChainSpecificAddress(
                'eth:0x0000000000000000000000000000000000000001',
              ),
              name: 'Safe',
              primitives: ['ECDSA'],
              kind: 'signerMigration',
              actorType: 'safe',
            },
          ],
        },
      ],
      migrated: [],
      progress,
      reviewedProjects: 1,
      trackedProjects: 1,
    },
    tvsChart: { chart, series: [], syncedUntil: chart.at(-1)?.[0] },
    activity: undefined,
    bn254Tracker: undefined,
  })
}

describe(renderPostQuantumMarkdown.name, () => {
  it('qualifies the signer tier and leaves the cause of an incomplete scan open', () => {
    const result = render([])
    expect(result).toInclude('Only signers identified: 1 project')
    expect(result).toInclude(
      'Migration path: Only signers identified (The precompile scan was incomplete',
    )
    expect(result).not.toInclude('dynamic jump')
    expect(result).not.toInclude('custom multisigs')
  })

  it('links the guides’ markdown before the figures', () => {
    const result = render([])
    const guides = result.indexOf('## Guides\n')
    expect(guides).toBeGreaterThan(-1)
    expect(result).toInclude(
      '- [Frame transactions](https://ethbeat.org/pqai/frame-transactions.md): ',
    )
    expect(result).toInclude(
      '- [leanSPHINCS](https://ethbeat.org/pqai/leansphincs.md): ',
    )
    expect(guides).toBeLessThan(result.indexOf('## Methodology\n'))
  })

  it('lists each step with its project’s state and its evidence', () => {
    const step: PostQuantumProgressEntry = {
      slug: 'a',
      name: 'A',
      icon: '',
      href: '/layer2s/projects/a',
      status: 'vulnerable',
      date: '2026-12-10T00:00:00Z',
      title: 'Proofs move to BLS12-381',
      description: 'Still a pairing curve.',
      evidence: { type: 'update', href: '/layer2s/projects/a?update=u1' },
    }
    const result = render(
      [],
      [
        step,
        {
          ...step,
          slug: 'b',
          name: 'B',
          href: undefined,
          status: 'unconfirmed',
          date: '2026-11-01T00:00:00Z',
          description: undefined,
          evidence: { type: 'source', href: 'https://example.com/post' },
        },
      ],
    )

    expect(result).toInclude('## Progress\n\n2 steps by 2 projects.')
    expect(result).toInclude(
      '- 2026-12-10, [A](https://ethbeat.org/layer2s/projects/a.md) (Still quantum-vulnerable): Proofs move to BLS12-381. Still a pairing curve. [Onchain update](https://ethbeat.org/layer2s/projects/a?update=u1)',
    )
    expect(result).toInclude(
      '- 2026-11-01, B (Migration unconfirmed): Proofs move to BLS12-381. [Source](https://example.com/post)',
    )
  })

  it('leaves the progress section out while there are no steps', () => {
    // The methodology keeps its own "### Progress"
    expect(render([])).not.toInclude('\n## Progress\n')
  })

  it('allows a sync delay when labelling a full year', () => {
    for (const days of [365, 364]) {
      const chart: Chart = [
        [NEWEST - days * DAY, { a: 10 }],
        [NEWEST, { a: 15 }],
      ]
      expect(getPostQuantumTvsStats(chart)?.change?.rangeLabel).toEqual('1y')
      expect(render(chart)).toInclude('+50.0% / 1y')
    }
  })

  it('uses the first and last observations, ignoring gaps at both ends', () => {
    const chart: Chart = [
      [NEWEST - 365 * DAY, null],
      [NEWEST - 30 * DAY, { a: 4, b: 6 }],
      [NEWEST, { a: 5, b: 0 }],
      [NEWEST + DAY, null],
    ]
    expect(getPostQuantumTvsStats(chart)?.change).toEqual({
      ratio: -0.5,
      rangeLabel: '30d',
      since: NEWEST - 30 * DAY,
    })
    expect(render(chart)).toInclude('-50.0% since 15 Nov 2026')
  })

  it('omits the change without two distinct times and a positive starting value', () => {
    const last: Chart[number] = [NEWEST, { a: 10 }]
    for (const chart of [
      [last],
      [[NEWEST - DAY, null], last],
      [last, last],
      [[NEWEST - DAY, { a: 0 }], last],
    ] satisfies Chart[]) {
      expect(getPostQuantumTvsStats(chart)?.change).toEqual(undefined)
      expect(render(chart)).toInclude('overlap counted once, synced')
    }
  })
})

describe(renderActivity.name, () => {
  it('labels the pooled share and excludes days without data', () => {
    const result = renderActivity({
      days: [
        [NEWEST - 2 * DAY, 10, 5],
        [NEWEST - DAY, null, null],
        [NEWEST, 90, 9],
      ],
      total: {
        transactions: 100,
        curveVerifyingTransactions: 14,
        completeDays: 2,
        lastCompleteDay: NEWEST,
      },
      daysWithoutData: 1,
    })
    expect(result).toInclude(
      'Transactions using selected cryptographic precompiles',
    )
    expect(result).toInclude('Share across 2 complete days')
    expect(result).toInclude('14.0% (14 of 100 transactions)')
    expect(result).toInclude('No data for 1 of 3 days')
  })
})
