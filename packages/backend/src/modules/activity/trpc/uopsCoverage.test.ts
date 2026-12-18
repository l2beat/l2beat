import type {
  CountedUopsRecord,
  Database,
  UopsGapKey,
  UopsGapTotals,
} from '@l2beat/database'
import { MULTICALL_V3 } from '@l2beat/shared/uops'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { encodeAbiParameters, encodeFunctionData, parseAbi } from 'viem'
import type { ActivityConfigProject } from '../../../config/Config'
import { mockDatabase } from '../../../test/database'
import type { SignatureDatabase } from './SignatureDatabase'
import {
  getUopsCoverage,
  getUopsCoverageRange,
  getUopsGap,
} from './uopsCoverage'

const NOW = UnixTime.toStartOf(UnixTime.now(), 'day') + 3600
const DAY = UnixTime.toStartOf(NOW, 'day') - UnixTime.DAY
const BASE = ProjectId('base')
const ADDRESS = '0x0000000000000000000000000000000000000011'
/** ERC-7579 execute, whose rule reads a batch but fails on call type 0x02 */
const EXECUTE = '0xe9ae5c53'

describe(getUopsCoverage.name, () => {
  // Why: the back office opens on the gaps that move a project's UOPS the
  // most, so the share has to come from the same blocks as the gap.
  it('gives each gap its share of what was counted for its project', async () => {
    const { db } = mockCoverage({
      gaps: [
        gap({ selector: '0xbbbbbbbb', count: 1, exampleTxHash: '0x3' }),
        gap({ count: 5, firstSeen: DAY - 30 * UnixTime.DAY }),
        gap({
          kind: 'contract',
          contract: ADDRESS,
          selector: '0x82ad56cb',
          count: 2,
          missed: 8,
        }),
        gap({ projectId: ProjectId('ink'), count: 9 }),
      ],
      counted: [counted(DAY, 60), counted(DAY - UnixTime.DAY, 40)],
    })

    const coverage = await getUopsCoverage(
      db,
      [project('base', 'https://basescan.org/'), project('ink')],
      NOW,
    )

    expect(
      coverage.rows.map((row) => [row.projectId, row.selector, row.share]),
    ).toEqual([
      ['base', '0x82ad56cb', 0.08],
      ['base', '0xaaaaaaaa', 0.05],
      ['base', '0xbbbbbbbb', 0.01],
      ['ink', '0xaaaaaaaa', undefined],
    ])
    expect(coverage.rows[0]?.signature).toEqual(
      'aggregate3((address,bool,bytes)[])',
    )
    expect(coverage.rows[1]?.firstSeen).toEqual(DAY - 30 * UnixTime.DAY)
    expect(coverage.rows[2]?.example.url).toEqual('https://basescan.org/tx/0x3')
    expect(coverage.rows[3]?.example.url).toEqual(undefined)
    expect(coverage.countedSince).toEqual(DAY - UnixTime.DAY)
  })

  // Why: a gap stays in the tables for a week after its fix, and the page
  // and the alerts are for what is still to do. A rule that reads only some
  // calls of its method must leave the gap open.
  it('leaves out a gap the counter reads today, judged by its newest example', async () => {
    const batch = execute('0x01', [
      { target: ADDRESS, value: 0n, callData: '0x' },
    ])
    const { db, getExamples } = mockCoverage({
      gaps: [
        gap({ kind: 'contract', contract: MULTICALL_V3, selector: '0x1' }),
        gap({ kind: 'contract', contract: ADDRESS, selector: '0x2' }),
        gap({ selector: EXECUTE, exampleTxHash: '0xread' }),
        gap({ projectId: ProjectId('ink'), selector: EXECUTE }),
        gap({ selector: '0xaaaaaaaa' }),
      ],
      examples: { '0xread': batch, '0x1': `${EXECUTE}00` },
    })

    const { rows } = await getUopsCoverage(db, [], NOW)

    expect(
      rows.map((row) => [row.projectId, row.selector, row.ruleExists]),
    ).toEqual([
      ['base', '0x2', false],
      ['ink', EXECUTE, true],
      ['base', '0xaaaaaaaa', false],
    ])
    // Only a method with a rule can have been fixed by one, read together
    expect(getExamples.calls.map((call) => call.args[0].length)).toEqual([2])
  })

  // Why: anyone can call a batching method on any number of contracts, and
  // the page once took every gap with its calldata.
  it('returns the gaps that change the most UOPS, and says how many there are', async () => {
    const { db } = mockCoverage({
      gaps: Array.from({ length: 600 }, (_, i) =>
        gap({ selector: `0x${i.toString(16).padStart(8, '0')}`, count: i }),
      ),
    })

    const coverage = await getUopsCoverage(db, [], NOW)

    expect(coverage.total).toEqual(600)
    expect(coverage.rows.length).toEqual(500)
    expect(coverage.rows[0]?.count).toEqual(599)
  })
})

describe(getUopsGap.name, () => {
  // Why: calldata and the signature lookup are only needed for the gap
  // someone opens, so the list does not carry or wait for them.
  it('drafts a rule from the calldata of the gap that was opened', async () => {
    const calldata = encodeFunctionData({
      abi: parseAbi([
        'function executeMany((address to, uint256 value, bytes data)[] calls)',
      ]),
      args: [[{ to: ADDRESS, value: 0n, data: '0x12345678' }]],
    })
    const key = { projectId: BASE, kind: 'account' as const, contract: '' }
    const { db } = mockCoverage({ gaps: [], examples: { '0x1': calldata } })
    const signatures = mockObject<SignatureDatabase>({
      lookup: mockFn().resolvesTo(['executeMany((address,uint256,bytes)[])']),
    })

    const result = await getUopsGap(db, [project('base')], signatures, {
      ...key,
      selector: calldata.slice(0, 10),
    })

    expect(result.calldata).toEqual(calldata)
    // Why: the list is read earlier and its example may have been replaced
    // since, so the sheet shows the call this calldata is of.
    expect(result.example).toEqual({
      txHash: '0x1',
      blockNumber: 1,
      account: null,
      url: undefined,
    })
    expect(result.analysis.calls).toEqual([
      { to: ADDRESS, selector: '0x12345678' },
    ])
    expect(result.analysis.testEntry ?? '').toInclude('// base 0x1')
  })
})

describe(getUopsCoverageRange.name, () => {
  it('covers the last seven complete days', () => {
    const today = UnixTime.toStartOf(NOW, 'day')
    expect(getUopsCoverageRange(NOW)).toEqual({
      from: today - 7 * UnixTime.DAY,
      to: today,
    })
  })
})

/** With each example's calldata by its transaction hash */
function mockCoverage(stored: {
  gaps: UopsGapTotals[]
  counted?: CountedUopsRecord[]
  examples?: Record<string, string>
}) {
  const getExamples = mockFn(async (keys: UopsGapKey[]) =>
    keys.map((key) => {
      const found = stored.gaps.find(
        (g) => g.projectId === key.projectId && g.selector === key.selector,
      )
      const txHash = found?.exampleTxHash ?? '0x1'
      return {
        projectId: key.projectId,
        kind: key.kind,
        contract: key.contract,
        selector: key.selector,
        txHash,
        blockNumber: 1,
        account: null,
        calldata: stored.examples?.[txHash] ?? null,
      }
    }),
  )
  const db = mockDatabase({
    uopsGaps: mockObject<Database['uopsGaps']>({
      getSeenInRange: async () => stored.gaps,
      getExamples,
    }),
    countedUops: mockObject<Database['countedUops']>({
      getInRange: async () => stored.counted ?? [],
    }),
  })
  return { db, getExamples }
}

function project(chain: string, explorerUrl?: string): ActivityConfigProject {
  return {
    id: ProjectId(chain),
    chainName: chain,
    activityConfig: { type: 'block' },
    followHead: false,
    explorerUrl,
  } as ActivityConfigProject
}

function gap(overrides: Partial<UopsGapTotals>): UopsGapTotals {
  return {
    projectId: BASE,
    kind: 'account',
    contract: '',
    selector: '0xaaaaaaaa',
    count: 1,
    missed: 0,
    firstSeen: DAY,
    lastSeen: DAY,
    exampleTxHash: '0x1',
    exampleBlockNumber: 1,
    exampleAccount: null,
    ...overrides,
  }
}

function counted(timestamp: UnixTime, count: number): CountedUopsRecord {
  return { projectId: BASE, timestamp, count }
}

/** An ERC-7579 execute call of the call type, with a batch of executions */
function execute(
  callType: '0x01' | '0x02',
  executions: { target: string; value: bigint; callData: string }[],
): string {
  return encodeFunctionData({
    abi: parseAbi(['function execute(bytes32 execMode, bytes calldata)']),
    args: [
      `${callType}${'0'.repeat(62)}` as `0x${string}`,
      encodeAbiParameters(
        [
          {
            type: 'tuple[]',
            components: [
              { name: 'target', type: 'address' },
              { name: 'value', type: 'uint256' },
              { name: 'callData', type: 'bytes' },
            ],
          },
        ],
        [executions as never],
      ),
    ],
  })
}
