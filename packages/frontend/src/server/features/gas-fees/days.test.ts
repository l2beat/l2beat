import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { utcDay } from '~/utils/dates'
import { toDayRange } from './days'

describe(toDayRange.name, () => {
  const today = utcDay('2026-06-10')
  const days = (n: number) => n * UnixTime.DAY

  it('holds the same days just after midnight as later that day', () => {
    // 7D as optionToRange makes it at 00:30 and at 10:30
    const afterMidnight = toDayRange(
      [today - days(8), today - UnixTime.HOUR],
      UnixTime(today + 30 * UnixTime.MINUTE),
    )
    const later = toDayRange(
      [today - days(7), today + 9 * UnixTime.HOUR],
      UnixTime(today + 10 * UnixTime.HOUR + 30 * UnixTime.MINUTE),
    )
    expect(afterMidnight).toEqual([UnixTime(today - days(7)), today])
    expect(later).toEqual(afterMidnight)
  })

  it('takes a range that ended earlier as it is', () => {
    expect(
      toDayRange([today - days(20), today - days(10)], UnixTime(today + 60)),
    ).toEqual([UnixTime(today - days(20)), UnixTime(today - days(10))])
  })
})
