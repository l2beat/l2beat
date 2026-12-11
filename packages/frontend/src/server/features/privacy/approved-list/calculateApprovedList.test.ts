import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  type ApprovedListUpdate,
  countDepositsPerUpdate,
  getApprovedListChart,
  getApprovedListRemovals,
  getApprovedListStats,
  getDepositToUpdateSeconds,
} from './calculateApprovedList'

const DAY = UnixTime.DAY
const HOUR = UnixTime.HOUR
const START = UnixTime.toStartOf(UnixTime(1_800_000_000), 'day')

describe(getApprovedListRemovals.name, () => {
  it('returns nothing when no update removed an entry', () => {
    expect(getApprovedListRemovals([update(0, 10), update(HOUR, 20)])).toEqual(
      [],
    )
  })

  it('follows each removed entry until it comes back', () => {
    const updates = [
      update(0, 10),
      update(HOUR, 7, { removed: ['a', 'b', 'c'] }),
      update(2 * HOUR, 8, { returned: ['a'] }),
      update(5 * HOUR, 9, { returned: ['b'] }),
    ]

    expect(getApprovedListRemovals(updates)).toEqual([
      {
        timestamp: START + HOUR,
        txHash: tx(HOUR),
        removed: 3,
        returned: [
          { count: 1, afterSeconds: HOUR },
          { count: 1, afterSeconds: 4 * HOUR },
        ],
        stillOff: 1,
      },
    ])
  })

  it('groups the entries one update lists again', () => {
    const updates = [
      update(0, 8, { removed: ['a', 'b'] }),
      update(HOUR, 10, { returned: ['a', 'b'] }),
    ]

    expect(getApprovedListRemovals(updates)[0]?.returned).toEqual([
      { count: 2, afterSeconds: HOUR },
    ])
  })

  it('assigns a returned entry to the update that removed it', () => {
    const updates = [
      update(0, 9, { removed: ['a'] }),
      update(HOUR, 8, { removed: ['b'] }),
      update(3 * HOUR, 9, { returned: ['b'] }),
    ]

    expect(
      getApprovedListRemovals(updates).map(({ returned, stillOff }) => ({
        returned,
        stillOff,
      })),
    ).toEqual([
      { returned: [], stillOff: 1 },
      { returned: [{ count: 1, afterSeconds: 2 * HOUR }], stillOff: 0 },
    ])
  })

  it('counts an entry removed again as a new removal', () => {
    const updates = [
      update(0, 9, { removed: ['a'] }),
      update(HOUR, 10, { returned: ['a'] }),
      update(2 * HOUR, 9, { removed: ['a'] }),
    ]

    expect(
      getApprovedListRemovals(updates).map((removal) => removal.stillOff),
    ).toEqual([0, 1])
  })
})

describe(countDepositsPerUpdate.name, () => {
  it('counts the deposits made since the update before', () => {
    const updates = [update(HOUR, 1), update(2 * HOUR, 2), update(3 * HOUR, 3)]
    const deposits = [
      deposit(0),
      deposit(HOUR - 1, 2),
      deposit(HOUR + 1),
      deposit(4 * HOUR),
    ]

    expect(countDepositsPerUpdate(updates, deposits)).toEqual([3, 1, 0])
  })

  it('leaves a deposit in the block of an update to the next update', () => {
    const updates = [update(HOUR, 1), update(2 * HOUR, 2)]

    expect(countDepositsPerUpdate(updates, [deposit(HOUR)])).toEqual([0, 1])
  })
})

describe(getDepositToUpdateSeconds.name, () => {
  it('measures each deposit to the next update, shortest first', () => {
    const updates = [update(HOUR, 1), update(4 * HOUR, 2)]
    const deposits = [deposit(0), deposit(HOUR + 60), deposit(3 * HOUR, 2)]

    expect(getDepositToUpdateSeconds(updates, deposits)).toEqual([
      HOUR,
      HOUR,
      HOUR,
      3 * HOUR - 60,
    ])
  })

  it('leaves a deposit in the block of an update to the next update', () => {
    const updates = [update(HOUR, 1), update(3 * HOUR, 2)]

    expect(getDepositToUpdateSeconds(updates, [deposit(HOUR)])).toEqual([
      2 * HOUR,
    ])
  })

  it('leaves out the deposits after the last update', () => {
    expect(
      getDepositToUpdateSeconds([update(HOUR, 1)], [deposit(2 * HOUR)]),
    ).toEqual([])
  })
})

describe(getApprovedListStats.name, () => {
  it('has no stats before a list is verified', () => {
    expect(getApprovedListStats([], [])).toEqual(undefined)
    expect(
      getApprovedListStats(
        [update(0, null, { status: 'unavailable' })],
        [deposit(0)],
      ),
    ).toEqual(undefined)
  })

  it('summarises the updates', () => {
    const updates = [
      update(0, 10),
      update(HOUR, 20),
      update(3 * HOUR, 18, { removed: ['a', 'b'] }),
      update(4 * HOUR, null, { status: 'unavailable' }),
      update(8 * HOUR, 29, { returned: ['a'] }),
      update(9 * HOUR, null, { status: 'mismatch' }),
    ]
    const deposits = [
      deposit(-HOUR),
      deposit(HOUR / 2),
      deposit(2 * HOUR, 2),
      deposit(8 * HOUR),
    ]

    expect(getApprovedListStats(updates, deposits)).toEqual({
      updates: 6,
      entries: 29,
      // The deposit in the block of the latest verified list is not on it.
      deposits: 4,
      removed: 2,
      removalUpdates: 1,
      stillOff: 1,
      longestOffSeconds: 5 * HOUR,
      decoyShare: 1 - 4 / 29,
      // The first and second update follow one deposit each, and the last.
      singleDepositShare: 3 / 6,
      // The deposits wait 1, 0.5, 1, 1 and 1 hours for the next update.
      medianDepositToUpdateSeconds: HOUR,
      lastUpdate: START + 9 * HOUR,
      unavailable: 1,
      mismatch: 1,
    })
  })

  it('has no time off the list while nothing came back', () => {
    const stats = getApprovedListStats(
      [update(0, 10), update(HOUR, 9, { removed: ['a'] })],
      [],
    )

    expect(stats?.longestOffSeconds).toEqual(undefined)
    expect(stats?.stillOff).toEqual(1)
  })

  it('never reports a negative share of decoys', () => {
    const stats = getApprovedListStats([update(HOUR, 2)], [deposit(0, 5)])

    expect(stats?.decoyShare).toEqual(0)
  })

  it('has no time to the next update while no deposit was followed by one', () => {
    expect(
      getApprovedListStats([update(0, 1)], [deposit(HOUR)])
        ?.medianDepositToUpdateSeconds,
    ).toEqual(undefined)
  })
})

describe(getApprovedListChart.name, () => {
  it('is empty without updates', () => {
    expect(
      getApprovedListChart([], [deposit(0)], { from: null, to: START }, 'day'),
    ).toEqual([])
  })

  it('carries the list forward and adds up the deposits', () => {
    const updates = [
      update(HOUR, 10),
      update(2 * HOUR, 20),
      update(DAY + HOUR, 18, { removed: ['a', 'b'] }),
      update(3 * DAY + HOUR, 30),
    ]
    const deposits = [deposit(-DAY, 2), deposit(HOUR), deposit(2 * DAY + 5, 3)]

    expect(
      getApprovedListChart(
        updates,
        deposits,
        { from: null, to: START + 3 * DAY + 2 * HOUR },
        'day',
      ),
    ).toEqual([
      [START, 20, 3, 0],
      [START + DAY, 18, 3, 2],
      [START + 2 * DAY, 18, 6, 0],
      [START + 3 * DAY, 30, 6, 0],
    ])
  })

  it('starts at the range and still knows the list from before it', () => {
    const updates = [
      update(HOUR, 10),
      update(DAY + HOUR, 9, { removed: ['a'] }),
    ]

    expect(
      getApprovedListChart(
        updates,
        [deposit(0)],
        { from: START + 2 * DAY + HOUR, to: START + 3 * DAY },
        'day',
      ),
    ).toEqual([
      [START + 2 * DAY, 9, 1, 0],
      [START + 3 * DAY, 9, 1, 0],
    ])
  })

  it('keeps the size of the last verified list through lists it could not read', () => {
    const updates = [
      update(HOUR, 10),
      update(DAY + HOUR, null, { status: 'unavailable' }),
    ]

    expect(
      getApprovedListChart(updates, [], { from: null, to: START + DAY }, 'day'),
    ).toEqual([
      [START, 10, 0, 0],
      [START + DAY, 10, 0, 0],
    ])
  })

  it('has no size before the first verified list', () => {
    const updates = [
      update(HOUR, null, { status: 'mismatch' }),
      update(DAY + HOUR, 5),
    ]

    expect(
      getApprovedListChart(updates, [], { from: null, to: START + DAY }, 'day'),
    ).toEqual([
      [START, null, 0, 0],
      [START + DAY, 5, 0, 0],
    ])
  })

  it('follows the resolution', () => {
    const updates = [update(HOUR, 10), update(7 * HOUR, 12)]

    expect(
      getApprovedListChart(
        updates,
        [],
        { from: null, to: START + 12 * HOUR },
        'six hours',
      ),
    ).toEqual([
      [START, 10, 0, 0],
      [START + 6 * HOUR, 12, 0, 0],
      [START + 12 * HOUR, 12, 0, 0],
    ])
  })
})

function tx(offset: number) {
  return `0x${(START + offset).toString(16).padStart(64, '0')}`
}

function update(
  offset: number,
  entries: number | null,
  overrides: Partial<ApprovedListUpdate> = {},
): ApprovedListUpdate {
  return {
    timestamp: UnixTime(START + offset),
    txHash: tx(offset),
    status: 'verified',
    entries,
    removed: [],
    returned: [],
    ...overrides,
  }
}

function deposit(offset: number, count = 1) {
  return { timestamp: START + offset, count }
}
