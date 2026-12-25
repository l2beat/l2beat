import { expect } from 'earl'

import { UnixTime } from './UnixTime.js'

describe(UnixTime.name, () => {

  it('cannot be constructed from milliseconds', () => {
    expect(() => UnixTime(Date.now())).toThrow(
      TypeError,
      'timestamp too large!',
    )
  })

  it('cannot be constructed from non-integers', () => {
    expect(() => UnixTime(6.9)).toThrow(
      TypeError,
      'timestamp must be an integer',
    )
  })

  describe(UnixTime.periodToSeconds.name, () => {
    it('returns period durations in seconds', () => {
      expect(UnixTime.periodToSeconds('minute')).toEqual(UnixTime.MINUTE)
      expect(UnixTime.periodToSeconds('hour')).toEqual(UnixTime.HOUR)
      expect(UnixTime.periodToSeconds('six hours')).toEqual(UnixTime.SIX_HOURS)
      expect(UnixTime.periodToSeconds('day')).toEqual(UnixTime.DAY)
    })
  })

  describe(UnixTime.toStartOf.name, () => {
    it('day', () => {
      const time = UnixTime.fromDate(new Date('2021-09-07T12:34:56Z'))
      const start = UnixTime.toStartOf(time, 'day')
      expect(UnixTime.toDate(start)).toEqual(new Date('2021-09-07T00:00:00Z'))
    })

    it('beginning of a day', () => {
      const time = UnixTime.fromDate(new Date('2021-09-07T00:00:00Z'))
      const start = UnixTime.toStartOf(time, 'day')
      expect(UnixTime.toDate(start)).toEqual(new Date('2021-09-07T00:00:00Z'))
    })
  })

  describe(UnixTime.toNext.name, () => {
    it('day', () => {
      const time = UnixTime.fromDate(new Date('2021-09-07T12:34:56Z'))
      const end = UnixTime.toNext(time, 'day')
      expect(UnixTime.toDate(end)).toEqual(new Date('2021-09-08T00:00:00Z'))
    })

    it('beginning of a day', () => {
      const time = UnixTime.fromDate(new Date('2021-09-08T00:00:00Z'))
      const end = UnixTime.toNext(time, 'day')
      expect(UnixTime.toDate(end)).toEqual(new Date('2021-09-09T00:00:00Z'))
    })

    it('hour', () => {
      const time = UnixTime.fromDate(new Date('2021-09-07T12:34:56Z'))
      const end = UnixTime.toNext(time, 'hour')
      expect(UnixTime.toDate(end)).toEqual(new Date('2021-09-07T13:00:00Z'))
    })

    it('minute', () => {
      const time = UnixTime.fromDate(new Date('2021-09-07T12:34:56Z'))
      const end = UnixTime.toNext(time, 'minute')
      expect(UnixTime.toDate(end)).toEqual(new Date('2021-09-07T12:35:00Z'))
    })
  })

  describe(UnixTime.isFull.name, () => {
    it('full day', () => {
      const time = UnixTime.fromDate(new Date('2021-09-08T00:00:00Z'))
      expect(UnixTime.isFull(time, 'day')).toEqual(true)
    })

    it('not full day', () => {
      const time = UnixTime.fromDate(new Date('2021-09-08T10:13:51Z'))
      expect(UnixTime.isFull(time, 'day')).toEqual(false)
    })

    it('full six hours', () => {
      const time = UnixTime.fromDate(new Date('2021-09-07T06:00:00Z'))
      expect(UnixTime.isFull(time, 'six hours')).toEqual(true)
    })
  })

  describe(UnixTime.toEndOf.name, () => {
    it('adjusts to the end of day', () => {
      const time = UnixTime.fromDate(new Date('2021-09-07T12:34:56Z'))
      const end = UnixTime.toEndOf(time, 'day')
      expect(UnixTime.toDate(end)).toEqual(new Date('2021-09-08T00:00:00Z'))
    })

    it('does not adjust if already at the end of day', () => {
      const time = UnixTime.fromDate(new Date('2021-09-07T00:00:00Z'))
      const end = UnixTime.toEndOf(time, 'day')
      expect(UnixTime.toDate(end)).toEqual(new Date('2021-09-07T00:00:00Z'))
    })
  })

  describe('inExclusiveRange', () => {
    const testCases = [
      { value: 2, from: 1, to: 3, result: true },

      { value: 2, from: 2, to: 3, result: false },
      { value: 3, from: 1, to: 3, result: false },

      { value: 2, from: 3, to: 6, result: false },
      { value: 8, from: 3, to: 6, result: false },
    ]

    for (const { value, from, to, result } of testCases) {
      it(`${value}.inExclusiveRange(${from}, ${to}) = ${result.toString()}`, () => {
        expect(UnixTime.inExclusiveRange(value, from, to)).toEqual(result)
      })
    }
  })

  describe(UnixTime.toYYYYMMDDHHMM.name, () => {
    it('formats timestamp as YYYY-MM-DDTHH:MM', () => {
      const time = UnixTime.fromDate(new Date('2021-09-07T12:34:56Z'))
      const formatted = UnixTime.toYYYYMMDDHHMM(time)
      expect(formatted).toEqual('2021-09-07T12:34')
    })
  })
})
