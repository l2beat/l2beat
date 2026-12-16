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
        stillOff: 1,
      },
    ])
  })

  it('assigns a returned entry to the update that removed it', () => {
    const updates = [
      update(0, 9, { removed: ['a'] }),
      update(HOUR, 8, { removed: ['b'] }),
      update(3 * HOUR, 9, { returned: ['b'] }),
    ]

    expect(
      getApprovedListRemovals(updates).map((removal) => removal.stillOff),
    ).toEqual([1, 0])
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
  it('measures each deposit to the next update', () => {
    const updates = [update(HOUR, 1), update(4 * HOUR, 2)]
    const deposits = [deposit(0), deposit(HOUR + 60), deposit(3 * HOUR, 2)]

    expect(getDepositToUpdateSeconds(updates, deposits)).toEqual([
      HOUR,
      3 * HOUR - 60,
      HOUR,
      HOUR,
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
  const UPDATES = [
    update(0, 10),
    update(HOUR, 20),
    update(3 * HOUR, 18, { removed: ['a', 'b'] }),
    update(4 * HOUR, null, { status: 'unavailable' }),
    update(8 * HOUR, 29, { returned: ['a'] }),
    update(9 * HOUR, null, { status: 'mismatch' }),
  ]
  const DEPOSITS = [
    deposit(-HOUR),
    deposit(HOUR / 2),
    deposit(2 * HOUR, 2),
    deposit(8 * HOUR),
  ]
  const UNTIL = START + DAY

  it('has no stats before a list is posted', () => {
    expect(getApprovedListStats([], [deposit(0)], UNTIL)).toEqual(undefined)
  })

  it('summarises the updates', () => {
    expect(getApprovedListStats(UPDATES, DEPOSITS, UNTIL)).toEqual({
      updates: 6,
      removed: 2,
      removalUpdates: 1,
      stillOff: 1,
      lastUpdate: START + 9 * HOUR,
      unavailable: 1,
      mismatch: 1,
      compared: {
        entries: 29,
        // The deposit in the block of the latest verified list is not on it.
        deposits: 4,
        decoyShare: 1 - 4 / 29,
        notApproved: 0,
        // The first and second update follow one deposit each, and the last.
        singleDepositShare: 3 / 6,
        // The deposits wait 1, 0.5, 1, 1 and 1 hours for the next update.
        medianDepositToUpdateSeconds: HOUR,
      },
    })
  })

  it('compares only the updates the deposits are indexed up to', () => {
    // The deposits are read up to the third update: the later ones would
    // seem to follow no deposit, and the latest list to hold more decoys.
    const until = START + 3 * HOUR
    const stats = getApprovedListStats(
      UPDATES,
      DEPOSITS.filter((d) => d.timestamp <= until),
      until,
    )

    expect(stats?.compared).toEqual({
      entries: 18,
      deposits: 4,
      decoyShare: 1 - 4 / 18,
      notApproved: 0,
      singleDepositShare: 2 / 3,
      medianDepositToUpdateSeconds: HOUR,
    })
    expect(stats?.removed).toEqual(2)
    expect(stats?.updates).toEqual(6)
  })

  it('reports lists it could not verify before any it could', () => {
    const stats = getApprovedListStats(
      [
        update(0, null, { status: 'unavailable' }),
        update(HOUR, null, { status: 'mismatch' }),
      ],
      [deposit(0)],
      UNTIL,
    )

    expect(stats?.unavailable).toEqual(1)
    expect(stats?.mismatch).toEqual(1)
    expect(stats?.compared).toEqual(undefined)
  })

  it('compares nothing while the deposits are not indexed', () => {
    expect(getApprovedListStats(UPDATES, [], undefined)?.compared).toEqual(
      undefined,
    )
  })

  it('never reports a negative share of decoys', () => {
    const stats = getApprovedListStats(
      [update(HOUR, 2)],
      [deposit(0, 5)],
      UNTIL,
    )

    expect(stats?.compared?.decoyShare).toEqual(0)
  })

  it('counts the deposits that no list approved, leaving out removed entries', () => {
    const stats = getApprovedListStats(
      [
        update(HOUR, 3),
        // One of the three is removed: its deposit was approved once.
        update(2 * HOUR, 2, { removed: ['0x01'] }),
      ],
      [deposit(0, 5)],
      UNTIL,
    )

    expect(stats?.compared?.notApproved).toEqual(2)
  })

  it('takes the mean of the two middle waits', () => {
    const stats = getApprovedListStats(
      [update(HOUR, 1)],
      [deposit(0), deposit(HOUR - 60)],
      UNTIL,
    )

    expect(stats?.compared?.medianDepositToUpdateSeconds).toEqual(
      (HOUR + 60) / 2,
    )
  })

  it('has no time to the next update while no deposit was followed by one', () => {
    const stats = getApprovedListStats([update(0, 1)], [deposit(HOUR)], UNTIL)

    expect(stats?.compared?.medianDepositToUpdateSeconds).toEqual(undefined)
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
      [START, 20, 3, 0, 0],
      [START + DAY, 18, 3, 2, 0],
      [START + 2 * DAY, 18, 6, 0, 0],
      [START + 3 * DAY, 30, 6, 0, 0],
    ])
  })

  it('shows the smallest list of a period that removed entries', () => {
    const updates = [
      update(HOUR, 10),
      update(DAY + HOUR, 0, { removed: Array(10).fill('a') }),
      update(DAY + 2 * HOUR, 20, { returned: Array(10).fill('a') }),
    ]

    expect(
      getApprovedListChart(
        updates,
        [],
        { from: null, to: START + 2 * DAY },
        'day',
      ),
    ).toEqual([
      [START, 10, 0, 0, 0],
      [START + DAY, 0, 0, 10, 0],
      [START + 2 * DAY, 20, 0, 0, 0],
    ])
  })

  it('leaves out the lists a period posted before it removed entries', () => {
    const updates = [
      update(HOUR, 30),
      update(2 * HOUR, 40),
      update(3 * HOUR, 38, { removed: ['a', 'b'] }),
      update(4 * HOUR, 45),
    ]

    expect(
      getApprovedListChart(updates, [], { from: null, to: START }, 'day'),
    ).toEqual([[START, 38, 0, 2, 0]])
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
      [START + 2 * DAY, 9, 1, 0, 0],
      [START + 3 * DAY, 9, 1, 0, 0],
    ])
  })

  it('counts a list it could not read as empty until the next list', () => {
    const updates = [
      update(HOUR, 10),
      update(DAY + HOUR, null, { status: 'unavailable' }),
      update(3 * DAY + HOUR, 12),
    ]

    expect(
      getApprovedListChart(
        updates,
        [],
        { from: null, to: START + 3 * DAY },
        'day',
      ),
    ).toEqual([
      [START, 10, 0, 0, 0],
      [START + DAY, 0, 0, 0, 1],
      [START + 2 * DAY, 0, 0, 0, 0],
      [START + 3 * DAY, 12, 0, 0, 0],
    ])
  })

  it('shows a list it could not read that was replaced within the period', () => {
    const updates = [
      update(HOUR, 10),
      update(DAY + HOUR, null, { status: 'mismatch' }),
      update(DAY + 2 * HOUR, 12),
    ]

    expect(
      getApprovedListChart(updates, [], { from: null, to: START + DAY }, 'day'),
    ).toEqual([
      [START, 10, 0, 0, 0],
      [START + DAY, 0, 0, 0, 1],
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
      [START, 10, 0, 0, 0],
      [START + 6 * HOUR, 12, 0, 0, 0],
      [START + 12 * HOUR, 12, 0, 0, 0],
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
