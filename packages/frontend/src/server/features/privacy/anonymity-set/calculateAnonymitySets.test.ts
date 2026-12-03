import type { PrivacyAnonymitySetSenderDayRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  calculateAnonymitySetHistory,
  calculateAnonymitySetHoldingDuration,
} from './calculateAnonymitySets'
import type { PrivacyAnonymitySetSeries } from './getPrivacyAnonymitySetSeries'

const ENDPOINT = UnixTime.fromDate(new Date('2026-08-21T00:00:00Z'))

describe(calculateAnonymitySetHistory.name, () => {
  it('uses inclusive threshold, distinct senders, and exact window boundaries', () => {
    const rows = [
      senderDay('alice', ENDPOINT - 30 * UnixTime.DAY, 10n),
      senderDay('alice', ENDPOINT - 1 * UnixTime.DAY, 100n),
      senderDay('bob', ENDPOINT - 1 * UnixTime.DAY, 9n),
      senderDay('carol', ENDPOINT, 100n),
    ]

    const result = calculateAnonymitySetHistory(
      rows,
      [series({ minimumAmount: '10' })],
      [ENDPOINT],
    )

    expect(result).toEqual([[ENDPOINT, 1]])
  })

  it('does not merge buckets or tokens', () => {
    const rows = [
      senderDay('alice', ENDPOINT - UnixTime.DAY, 10n, 'bucket-a'),
      senderDay('bob', ENDPOINT - UnixTime.DAY, 10n, 'bucket-b'),
    ]

    const result = calculateAnonymitySetHistory(
      rows,
      [series({ bucketId: 'bucket-a' }), series({ bucketId: 'bucket-b' })],
      [ENDPOINT],
    )

    expect(result).toEqual([[ENDPOINT, 1, 1]])
  })

  it('keeps a sender until their last qualifying day leaves the window', () => {
    const rows = [
      senderDay('alice', ENDPOINT - 31 * UnixTime.DAY, 10n),
      senderDay('alice', ENDPOINT - 2 * UnixTime.DAY, 10n),
    ]

    const result = calculateAnonymitySetHistory(
      rows,
      [series()],
      [ENDPOINT - UnixTime.DAY, ENDPOINT],
    )

    expect(result).toEqual([
      [ENDPOINT - UnixTime.DAY, 1],
      [ENDPOINT, 1],
    ])
  })

  it('weights each depositor by 1 - (1 - p)^k plus the withdrawer term and updates on window exit', () => {
    const passRate = 0.2
    // At ENDPOINT - 1d: alice has 2 (day -31) + 1 (day -2) = 3, bob has 10, carol has 1 (D=14)
    //   unrelated = (1 - 0.8^3) + (1 - 0.8^10) + (1 - 0.8^1) = 1.5806
    //   withdrawer = (3*0.8^3 + 10*0.8^10 + 1*0.8^1) / 14 = 0.2435
    //   total = 1.824 -> rounds to 2
    // At ENDPOINT: both day -31 rows leave the window, so alice has 1 and carol has 1 (D=2)
    //   unrelated = 0.2 + 0.2 = 0.4
    //   withdrawer = (1*0.8 + 1*0.8) / 2 = 0.8
    //   total = 1.2 -> rounds to 1 (0 without the withdrawer term)
    const rows = [
      senderDay('alice', ENDPOINT - 31 * UnixTime.DAY, 10n, 'bucket', 2),
      senderDay('bob', ENDPOINT - 31 * UnixTime.DAY, 10n, 'bucket', 10),
      senderDay('alice', ENDPOINT - 2 * UnixTime.DAY, 10n, 'bucket', 1),
      senderDay('carol', ENDPOINT - 2 * UnixTime.DAY, 10n, 'bucket', 1),
    ]

    const result = calculateAnonymitySetHistory(
      rows,
      [series()],
      [ENDPOINT - UnixTime.DAY, ENDPOINT],
      passRate,
    )

    expect(result).toEqual([
      [ENDPOINT - UnixTime.DAY, 2],
      [ENDPOINT, 1],
    ])
  })

  it('weights the withdrawer term by deposits, not by depositors', () => {
    // alice(8), bob(1), p = 0.2 (D=9)
    //   unrelated = (1 - 0.8^8) + 0.2 = 1.0322
    //   withdrawer = (8*0.8^8 + 1*0.8) / 9 = 0.2380
    //   total = 1.270 -> rounds to 1; per-depositor weighting would give
    //   (0.8^8 + 0.8) / 2 = 0.4839 -> 1.516 -> rounds to 2
    const rows = [
      senderDay('alice', ENDPOINT - 3 * UnixTime.DAY, 10n, 'bucket', 8),
      senderDay('bob', ENDPOINT - 2 * UnixTime.DAY, 10n, 'bucket', 1),
    ]

    expect(
      calculateAnonymitySetHistory(rows, [series()], [ENDPOINT], 0.2),
    ).toEqual([[ENDPOINT, 1]])
    expect(
      calculateAnonymitySetHoldingDuration(
        rows,
        [series()],
        ENDPOINT,
        [2, 30],
        0.2,
      ),
    ).toEqual([
      [2, 1],
      [30, 1],
    ])
  })

  it('keeps a single depositor at 1 under a pass rate', () => {
    const rows = [senderDay('alice', ENDPOINT - UnixTime.DAY, 10n, 'bucket', 1)]

    const result = calculateAnonymitySetHistory(
      rows,
      [series()],
      [ENDPOINT],
      0.1653,
    )

    expect(result).toEqual([[ENDPOINT, 1]])
  })
})

describe(calculateAnonymitySetHoldingDuration.name, () => {
  it('counts a sender from the first duration containing their latest deposit', () => {
    const rows = [
      senderDay('alice', ENDPOINT - 7 * UnixTime.DAY, 10n),
      senderDay('bob', ENDPOINT - 30 * UnixTime.DAY, 10n),
    ]

    const result = calculateAnonymitySetHoldingDuration(
      rows,
      [series()],
      ENDPOINT,
      [7, 30],
    )

    expect(result[0]).toEqual([7, 1])
    expect(result.at(-1)).toEqual([30, 2])
  })

  it('accumulates repeat deposits and includes the withdrawer across holding durations', () => {
    const passRate = 0.2
    // At 5d: alice(1) alone -> exactly 1
    // At 7d: alice(1), bob(1) -> unrelated 0.4 + withdrawer 0.8 = 1.2 -> rounds to 1
    // At 30d: alice(5), bob(5), carol(4) (D=14)
    //   unrelated = 2*(1 - 0.8^5) + (1 - 0.8^4) = 1.9350
    //   withdrawer = (10*0.8^5 + 4*0.8^4) / 14 = 0.3511
    //   total = 2.286 -> rounds to 2; ignoring repeat deposits (k = 1 each)
    //   would give 0.6 + 0.8 = 1.4 -> rounds to 1
    const rows = [
      senderDay('alice', ENDPOINT - 5 * UnixTime.DAY, 10n, 'bucket', 1),
      senderDay('alice', ENDPOINT - 20 * UnixTime.DAY, 10n, 'bucket', 4),
      senderDay('bob', ENDPOINT - 6 * UnixTime.DAY, 10n, 'bucket', 1),
      senderDay('bob', ENDPOINT - 25 * UnixTime.DAY, 10n, 'bucket', 4),
      senderDay('carol', ENDPOINT - 29 * UnixTime.DAY, 10n, 'bucket', 4),
    ]

    const result = calculateAnonymitySetHoldingDuration(
      rows,
      [series()],
      ENDPOINT,
      [5, 7, 30],
      passRate,
    )

    expect(result).toEqual([
      [5, 1],
      [7, 1],
      [30, 2],
    ])
  })
})

function series(
  overrides?: Partial<PrivacyAnonymitySetSeries>,
): PrivacyAnonymitySetSeries {
  return {
    id: 'series',
    configurationId: 'configuration',
    projectId: 'project',
    bucketId: 'bucket',
    label: '≥10 ETH',
    compactLabel: '≥10 ETH',
    description: '',
    steps: [],
    minimumAmount: '10',
    sinceTimestamp: ENDPOINT - 100 * UnixTime.DAY,
    ...overrides,
  }
}

function senderDay(
  sender: string,
  timestamp: number,
  maximumAmount: bigint,
  bucketId = 'bucket',
  depositCount = 1,
): PrivacyAnonymitySetSenderDayRecord {
  return {
    projectId: 'project',
    bucketId,
    sender,
    timestamp: UnixTime(timestamp),
    maximumAmount,
    depositCount,
  }
}
