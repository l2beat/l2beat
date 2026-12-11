import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeReturned } from './PrivacyApprovedListRemovals'

describe(describeReturned.name, () => {
  it('shows a dash while no entry came back', () => {
    expect(describeReturned([])).toEqual('—')
  })

  it('lists how many entries came back after how long', () => {
    expect(
      describeReturned([
        { count: 2, afterSeconds: 11 * UnixTime.MINUTE },
        { count: 1, afterSeconds: 17 * UnixTime.HOUR + 24 * UnixTime.MINUTE },
      ]),
    ).toEqual('2 after 11m, 1 after 17h 24m')
  })
})
