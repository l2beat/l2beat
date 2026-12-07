import { expect } from 'earl'
import { isNewLink } from './isNewLink'

describe(isNewLink.name, () => {
  const link = { launchedOn: '2026-12-01' } as const

  it('is new for 30 days from launch, then stops', () => {
    expect(isNewLink(link, Date.parse('2026-12-01T00:00:00Z'))).toEqual(true)
    expect(isNewLink(link, Date.parse('2026-12-30T23:59:59Z'))).toEqual(true)
    expect(isNewLink(link, Date.parse('2026-12-31T00:00:00Z'))).toEqual(false)
  })

  it('is not new without a launch date', () => {
    expect(isNewLink({}, Date.parse('2026-12-01T00:00:00Z'))).toEqual(false)
  })
})
