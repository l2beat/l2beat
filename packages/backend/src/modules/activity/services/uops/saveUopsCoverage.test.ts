import type { BlockUnreadUops, Database } from '@l2beat/database'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { mockDatabase } from '../../../../test/database'
import { saveUopsCoverage } from './saveUopsCoverage'

const BASE = ProjectId('base')
const NOW = UnixTime.toStartOf(UnixTime.now(), 'day') + 3600
const TODAY = UnixTime.toStartOf(NOW, 'day')

describe(saveUopsCoverage.name, () => {
  // Why: a share compares a gap's calls with the user operations of the
  // same blocks. A block stored before its unread calls were looked for, or
  // on a chain where they are not, has user operations but no gaps to find.
  it('leaves out blocks that were not searched, and old ones', async () => {
    const { db, counted, unread } = mockCoverage()

    await saveUopsCoverage(
      db,
      BASE,
      [
        // A backfill, years behind
        block(1, NOW - 9 * UnixTime.DAY, 100, [call()]),
        block(2, NOW - UnixTime.DAY, 7, [call({ count: 2 })]),
        { ...block(3, NOW - 60, 100, []), unreadUops: undefined },
        block(4, NOW - 30, 5, [call(), call({ selector: '0xbbbbbbbb' })]),
        block(5, NOW - 10, 3, []),
      ],
      NOW,
    )

    expect(counted.calls[0]?.args[0]).toEqual([
      { projectId: BASE, timestamp: TODAY - UnixTime.DAY, count: 7 },
      { projectId: BASE, timestamp: TODAY, count: 8 },
    ])
    expect(
      unread.calls[0]?.args[0].map((r) => [r.timestamp, r.selector, r.count]),
    ).toEqual([
      [TODAY - UnixTime.DAY, '0xaaaaaaaa', 2],
      [TODAY, '0xaaaaaaaa', 1],
      [TODAY, '0xbbbbbbbb', 1],
    ])
  })

  // Why: whether a gap is fixed is read from its example, so it has to be
  // the last call seen, and one with calldata while any block has one.
  it('keeps the newest example of a gap that has calldata', async () => {
    const { db, gaps } = mockCoverage()

    await saveUopsCoverage(
      db,
      BASE,
      [
        block(1, NOW - UnixTime.DAY, 1, [call({ exampleTxHash: '0x1' })]),
        block(2, NOW - 30, 1, [call({ exampleTxHash: '0x2' })]),
        block(3, NOW - 20, 1, [
          call({ exampleTxHash: '0x3', exampleCalldata: null }),
        ]),
      ],
      NOW,
    )

    expect(gaps.calls[0]?.args[0]).toEqual([
      {
        projectId: BASE,
        kind: 'account',
        contract: '',
        selector: '0xaaaaaaaa',
        firstSeen: TODAY - UnixTime.DAY,
        lastSeen: TODAY,
        exampleTxHash: '0x2',
        exampleBlockNumber: 2,
        exampleAccount: null,
        exampleCalldata: '0xaaaaaaaa',
      },
    ])
  })
})

function mockCoverage() {
  const counted = mockFn<Database['countedUops']['addMany']>().resolvesTo(0)
  const unread = mockFn<Database['unreadUops']['addMany']>().resolvesTo(0)
  const gaps = mockFn<Database['uopsGaps']['upsertMany']>().resolvesTo(0)
  const db = mockDatabase({
    countedUops: mockObject<Database['countedUops']>({ addMany: counted }),
    unreadUops: mockObject<Database['unreadUops']>({ addMany: unread }),
    uopsGaps: mockObject<Database['uopsGaps']>({ upsertMany: gaps }),
  })
  return { db, counted, unread, gaps }
}

function block(
  number: number,
  timestamp: UnixTime,
  uopsCount: number,
  unreadUops: BlockUnreadUops[],
) {
  return { number, timestamp, txsCount: uopsCount, uopsCount, unreadUops }
}

function call(overrides: Partial<BlockUnreadUops> = {}): BlockUnreadUops {
  return {
    kind: 'account',
    contract: '',
    selector: '0xaaaaaaaa',
    count: 1,
    missed: 0,
    exampleTxHash: '0x1',
    exampleAccount: null,
    exampleCalldata: '0xaaaaaaaa',
    ...overrides,
  }
}
