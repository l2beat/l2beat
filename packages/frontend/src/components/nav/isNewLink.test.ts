import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { isNewLink } from './isNewLink'

describe(isNewLink.name, () => {
  const day = (date: string) => UnixTime.fromDate(new Date(date))
  const link = { launchedOn: '2026-12-01' } as const

  it('is new for 14 days from launch, then stops', () => {
    expect(isNewLink(link, day('2026-12-01'))).toEqual(true)
    expect(isNewLink(link, day('2026-12-14'))).toEqual(true)
    expect(isNewLink(link, day('2026-12-15'))).toEqual(false)
  })

  it('is not new without a launch date', () => {
    expect(isNewLink({}, day('2026-12-01'))).toEqual(false)
  })
})
