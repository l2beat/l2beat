import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { formatChangePeriod } from './renderPostQuantumMarkdown'

const DAY = UnixTime.DAY
// 15 Dec 2026, 00:00 UTC
const NEWEST = UnixTime(1_797_292_800)

describe(formatChangePeriod.name, () => {
  it('names the range when the chart reaches back that far', () => {
    expect(formatChangePeriod(NEWEST - 365 * DAY, NEWEST)).toEqual('/ 1y')
  })

  it('still names the range when the last point trails it by a sync delay', () => {
    expect(formatChangePeriod(NEWEST - 364 * DAY, NEWEST)).toEqual('/ 1y')
  })

  it('names the day the chart starts when it has less history', () => {
    expect(formatChangePeriod(NEWEST - 30 * DAY, NEWEST)).toEqual(
      'since 15 Nov 2026',
    )
    expect(formatChangePeriod(NEWEST, NEWEST)).toEqual('since 15 Dec 2026')
  })
})
