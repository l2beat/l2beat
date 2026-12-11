import type { CountedUopsRecord, UnreadUopsRecord } from '@l2beat/database'
import { ERC4337_methods, MULTICALL_V3 } from '@l2beat/shared/uops'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { type AbiFunction, encodeFunctionData, parseAbiItem } from 'viem'
import type { ActivityConfigProject } from '../../../config/Config'
import { getUopsCoverageRange, getUopsCoverageRows } from './uopsCoverage'

const TODAY = UnixTime.toStartOf(UnixTime.now(), 'day')
const DAY_1 = TODAY - 2 * UnixTime.DAY
const DAY_2 = TODAY - UnixTime.DAY

describe(getUopsCoverageRows.name, () => {
  // Why: the back office opens on the gaps that move a chain's UOPS the
  // most, so the share has to come from the same blocks as the gap.
  it('sums each method over the days, as a share of what was counted', () => {
    const rows = getUopsCoverageRows({
      projects: [project('base', 'https://basescan.org'), project('ink')],
      records: [
        record({ timestamp: DAY_1, count: 3, exampleTxHash: '0x1' }),
        record({ timestamp: DAY_2, count: 2, exampleTxHash: '0x2' }),
        record({ chain: 'ink', selector: '0xbbbbbbbb', exampleTxHash: '0x3' }),
      ],
      firstSeen: [
        {
          chain: 'base',
          kind: 'account',
          contract: '',
          selector: '0xaaaaaaaa',
          timestamp: DAY_1 - 30 * UnixTime.DAY,
        },
      ],
      counted: [counted('base', DAY_1, 60), counted('base', DAY_2, 40)],
    })

    expect(rows.map((row) => [row.chain, row.count, row.share])).toEqual([
      ['base', 5, 0.05],
      ['ink', 1, undefined],
    ])
    expect(rows[0]?.firstSeen).toEqual(DAY_1 - 30 * UnixTime.DAY)
    expect(rows[0]?.lastSeen).toEqual(DAY_2)
    expect(rows[0]?.example.txHash).toEqual('0x2')
    expect(rows[0]?.example.url).toEqual('https://basescan.org/tx/0x2')
    expect(rows[1]?.example.url).toEqual(undefined)
  })

  // Why: the generator and the copy blocks need calldata, which a day's
  // example can lack when its call was too long to keep.
  it('prefers an older example with calldata to a newer one without', () => {
    const rows = getUopsCoverageRows({
      projects: [project('base')],
      records: [
        record({ timestamp: DAY_1, exampleTxHash: '0x1' }),
        record({
          timestamp: DAY_2,
          exampleTxHash: '0x2',
          exampleCalldata: null,
        }),
      ],
      firstSeen: [],
      counted: [],
    })

    expect(rows[0]?.lastSeen).toEqual(DAY_2)
    expect(rows[0]?.example.txHash).toEqual('0x1')
  })

  // Why: an unlisted contract is worth checking for what listing it would
  // add, and one listed since must leave the page.
  it('shares a contract gap by what its batches held, unless listed since', () => {
    const aggregate3Value = multicall(
      'function aggregate3Value((address,bool,uint256,bytes)[])',
      [[[ADDRESS, false, 0n, '0x']]],
    )
    const rows = getUopsCoverageRows({
      projects: [project('base')],
      records: [
        {
          ...contractRecord(MULTICALL_V3, aggregate3Value),
          exampleCalldata: null,
        },
        { ...contractRecord(ADDRESS, aggregate3Value), count: 2, entries: 10 },
      ],
      firstSeen: [],
      counted: [counted('base', DAY_2, 100)],
    })

    expect(
      rows.map((row) => [row.contract, row.count, row.missed, row.share]),
    ).toEqual([[ADDRESS, 2, 8, 0.08]])
  })

  // Why: a fix that reads some calls of a method but not others must leave
  // the gap with the days it still misses.
  it('leaves out only the days a fix reads', () => {
    const execute = multicall('function execute(address,uint256,bytes)', [
      ADDRESS,
      0n,
      '0x',
    ])
    const selector = execute.slice(0, 10)
    const rows = getUopsCoverageRows({
      projects: [project('base')],
      records: [
        record({ timestamp: DAY_2, selector, exampleCalldata: execute }),
        record({
          timestamp: DAY_1,
          selector,
          count: 1_200,
          exampleCalldata: `${selector}00`,
        }),
      ],
      firstSeen: [],
      counted: [],
    })

    expect(rows.map((row) => [row.count, row.lastSeen])).toEqual([
      [1_200, DAY_1],
    ])
  })

  // Why: the counter uses only the first rule for a selector, so a gap in a
  // method that has one needs that rule fixed, not a new one.
  it('marks account methods a rule already reads', () => {
    const selector = ERC4337_methods[0]?.selector ?? ''
    const rows = getUopsCoverageRows({
      projects: [project('base')],
      records: [record({ selector }), record({ selector: '0xaaaaaaaa' })],
      firstSeen: [],
      counted: [],
    })

    expect(rows.map((row) => [row.selector, row.ruleExists])).toEqual([
      [selector, true],
      ['0xaaaaaaaa', false],
    ])
  })
})

describe(getUopsCoverageRange.name, () => {
  it('covers the last seven complete days', () => {
    const range = getUopsCoverageRange(TODAY + 3600)
    expect(range).toEqual({ from: TODAY - 7 * UnixTime.DAY, to: TODAY })
  })
})

function project(chain: string, explorerUrl?: string): ActivityConfigProject {
  return {
    id: ProjectId(chain),
    chainName: chain,
    activityConfig: { type: 'block' },
    followHead: false,
    explorerUrl,
  } as ActivityConfigProject
}

function record(overrides: Partial<UnreadUopsRecord>): UnreadUopsRecord {
  return {
    chain: 'base',
    timestamp: DAY_2,
    kind: 'account',
    contract: '',
    selector: '0xaaaaaaaa',
    count: 1,
    entries: 0,
    exampleTxHash: '0x1',
    exampleBlockNumber: 1,
    exampleAccount: '0xaccount',
    exampleCalldata: '0xaaaaaaaa',
    ...overrides,
  }
}

const ADDRESS = '0x00000000000000000000000000000000000000aa'

function multicall(signature: string, args: unknown[]): string {
  return encodeFunctionData({
    abi: [parseAbiItem(signature) as AbiFunction],
    args,
  })
}

function contractRecord(contract: string, calldata: string): UnreadUopsRecord {
  return record({
    kind: 'contract',
    contract,
    selector: calldata.slice(0, 10),
    exampleAccount: null,
    exampleCalldata: calldata,
  })
}

function counted(
  chain: string,
  timestamp: UnixTime,
  count: number,
): CountedUopsRecord {
  return { chain, timestamp, count }
}
