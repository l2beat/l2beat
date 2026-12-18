import { assert } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { onyx } from '../projects/onyx/onyx'

describe('Orbit force inclusion', () => {
  it('uses the block delay when the batch timestamp limit differs', () => {
    // Onyx has a one-day timestamp limit but counts 34,560 two-second Base blocks.
    const technology = onyx.technology
    assert(technology?.sequencing)
    assert(technology.forceTransactions)
    expect(technology.sequencing.description).toInclude(
      '34,560 blocks (about 19h 12m)',
    )
    expect(technology.forceTransactions.description).toInclude('19h 12m')
    expect(onyx.riskView.sequencerFailure.secondLine).toEqual('19h 12m delay')
  })
})
