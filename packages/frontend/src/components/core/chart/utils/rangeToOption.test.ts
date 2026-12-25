import { UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect } from 'earl'
import { optionToRange } from '~/utils/range/range'
import { rangeToOption } from './rangeToOption'

describe(rangeToOption.name, () => {
  const MIDNIGHT = UnixTime.fromDate(new Date('2026-04-15T00:00:00Z'))
  const OPTIONS = ['30d', '1y', 'max'] as const
  const cached = { cached: true }
  let clock: InstalledClock

  beforeEach(() => {
    clock = install({ toFake: ['Date'] })
  })

  afterEach(() => {
    clock.uninstall()
  })

  it('keeps a preset from a page cached before 01:15 after it', () => {
    setTime(1, 14)
    const ranges = OPTIONS.map((option) => optionToRange(option))

    for (const [hour, minute] of [
      [1, 14],
      [1, 16],
      [2, 20],
    ] as const) {
      setTime(hour, minute)
      expect(
        ranges.map((range) => rangeToOption(range, OPTIONS, cached)),
      ).toEqual([...OPTIONS])
    }
  })

  it('reads the same range as custom where the page is not cached', () => {
    setTime(1, 14)
    const range = optionToRange('1y')

    setTime(1, 16)
    expect(rangeToOption(range, OPTIONS)).toEqual('custom')
  })

  it('does not take a calendar range that ended yesterday for a preset', () => {
    setTime(1, 16)
    const to = MIDNIGHT - 1

    expect(
      rangeToOption([MIDNIGHT - 31 * UnixTime.DAY, to], OPTIONS, cached),
    ).toEqual('custom')
  })

  it('does not keep a preset on a page left from the day before', () => {
    setTime(1, 14)
    const range = optionToRange('1y')

    setTime(10, 0)
    expect(rangeToOption(range, OPTIONS, cached)).toEqual('custom')
  })

  function setTime(hour: number, minute: number) {
    clock.setSystemTime(
      (MIDNIGHT + hour * UnixTime.HOUR + minute * UnixTime.MINUTE) * 1000,
    )
  }
})
