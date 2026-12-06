import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { optionToRange } from '~/utils/range/range'
import { getAdvisoryWindowRange } from './getBn254EvacuationData'

describe(getAdvisoryWindowRange.name, () => {
  it('picks the shortest preset that still shows the day before the advisory', () => {
    const now = UnixTime.now()

    expect(getAdvisoryWindowRange(now - 2 * UnixTime.DAY)).toEqual(
      optionToRange('7d'),
    )
    // 7D starts at midnight seven days back, so the day before an advisory
    // eight days ago falls outside it.
    expect(getAdvisoryWindowRange(now - 8 * UnixTime.DAY)).toEqual(
      optionToRange('30d'),
    )
    expect(getAdvisoryWindowRange(now - 200 * UnixTime.DAY)).toEqual(
      optionToRange('1y'),
    )
  })
})
