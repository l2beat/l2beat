import { SLOT_SECONDS } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { createChainClock } from './chainClock'

describe(createChainClock.name, () => {
  it('follows the server when the device is far off, and not for a late read', () => {
    const device = createChainClock()
    const clock = createChainClock()

    clock.syncTo(Date.now() / 1000 - 3)
    expect(clock.progressNow() - device.progressNow()).toBeCloseTo(0, 2)

    clock.syncTo(Date.now() / 1000 + 5 * SLOT_SECONDS)
    expect(clock.progressNow() - device.progressNow()).toBeCloseTo(5, 2)
  })
})
