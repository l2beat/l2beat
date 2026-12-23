import type { ProjectDiscoveryUpdate } from '@l2beat/config'
import { install } from '@sinonjs/fake-timers'
import { expect } from 'earl'
import { env } from '~/env'
import { countRecentDiscoveryUpdates } from './discoveryUpdates'

const DAY = 24 * 60 * 60
const NOW = 1700000000

function update(timestamp: number | null): ProjectDiscoveryUpdate {
  return {
    id: `${timestamp ?? 'unknown'}`,
    date: 'Tue, 21 Jan 2026 09:00:00 GMT',
    timestamp,
    description: '',
    isHighSeverity: false,
    changeCount: 1,
    sections: [],
  }
}

describe(countRecentDiscoveryUpdates.name, () => {
  it('counts only updates from the past 7 days', () => {
    const count = countRecentDiscoveryUpdates(
      [
        update(NOW - 1 * DAY),
        update(NOW - 7 * DAY),
        update(NOW - 8 * DAY),
        update(NOW - 30 * DAY),
      ],
      NOW,
    )

    expect(count).toEqual(2)
  })

  it('expires mock updates at the next mock hour after the seven-day cutoff', () => {
    const initialMock = env.MOCK
    const clock = install({
      now: new Date('2026-12-21T23:07:09Z'),
      toFake: ['Date'],
    })
    try {
      env.MOCK = true
      const updates = [update(clock.now / 1000 - 7 * DAY)]
      expect(countRecentDiscoveryUpdates(updates)).toEqual(1)
      clock.tick(1000)
      expect(countRecentDiscoveryUpdates(updates)).toEqual(1)
      clock.setSystemTime(new Date('2026-12-22T00:15:00Z'))
      expect(countRecentDiscoveryUpdates(updates)).toEqual(0)
    } finally {
      clock.uninstall()
      env.MOCK = initialMock
    }
  })

  it('ignores updates without a timestamp', () => {
    expect(countRecentDiscoveryUpdates([update(null)], NOW)).toEqual(0)
  })

  it('returns zero for no updates', () => {
    expect(countRecentDiscoveryUpdates([], NOW)).toEqual(0)
  })
})
