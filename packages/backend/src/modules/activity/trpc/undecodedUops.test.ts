import type { ActivityRecord, UndecodedUopsRecord } from '@l2beat/database'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { ActivityConfigProject } from '../../../config/Config'
import { getUndecodedUopsRows } from './undecodedUops'

const DAY = UnixTime.toStartOf(UnixTime.now(), 'day')
const YESTERDAY = DAY - UnixTime.DAY

describe(getUndecodedUopsRows.name, () => {
  // Why: the backoffice page is the only place anyone looks at UOPS
  // coverage, so it has to open on the gaps that move a chain's numbers the
  // most, with an example from the last day seen.
  it('sums each selector over the days and sorts by share of the chain UOPS', () => {
    const rows = getUndecodedUopsRows({
      projects: [project('base'), project('ink')],
      records: [
        record('base', YESTERDAY, '0xaaaaaaaa', 3, '0x1'),
        record('base', DAY, '0xaaaaaaaa', 2, '0x2'),
        record('ink', DAY, '0xbbbbbbbb', 1, '0x3'),
      ],
      firstSeen: [
        {
          chain: 'base',
          selector: '0xaaaaaaaa',
          timestamp: DAY - 30 * UnixTime.DAY,
        },
      ],
      activity: [activity('base', YESTERDAY, 60), activity('base', DAY, 40)],
    })

    expect(rows).toEqual([
      {
        chain: 'base',
        projectId: 'base',
        selector: '0xaaaaaaaa',
        count: 5,
        share: 0.05,
        firstSeen: DAY - 30 * UnixTime.DAY,
        lastSeen: DAY,
        example: example('0x2'),
      },
      {
        chain: 'ink',
        projectId: 'ink',
        selector: '0xbbbbbbbb',
        count: 1,
        share: undefined,
        firstSeen: DAY,
        lastSeen: DAY,
        example: example('0x3'),
      },
    ])
  })
})

function project(chain: string): ActivityConfigProject {
  return {
    id: ProjectId(chain),
    chainName: chain,
    activityConfig: { type: 'block' },
    followHead: false,
  }
}

function record(
  chain: string,
  timestamp: UnixTime,
  selector: string,
  count: number,
  exampleTxHash: string,
): UndecodedUopsRecord {
  return {
    chain,
    timestamp,
    selector,
    count,
    exampleTxHash,
    exampleBlockNumber: 1,
    exampleAccount: '0xaccount',
    exampleCalldata: '0x12345678',
  }
}

function activity(
  chain: string,
  timestamp: UnixTime,
  uopsCount: number,
): ActivityRecord {
  return {
    projectId: ProjectId(chain),
    timestamp,
    count: uopsCount,
    uopsCount,
    start: 0,
    end: 0,
  }
}

function example(txHash: string) {
  return {
    txHash,
    blockNumber: 1,
    account: '0xaccount',
    calldata: '0x12345678',
  }
}
