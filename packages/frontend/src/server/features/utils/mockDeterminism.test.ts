import { UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect } from 'earl'
import { env } from '~/env'
import { getLiveness } from '../layer2s/liveness/getLiveness'
import { getTvsChartByProjects } from '../tvs/getTvsChartByProjects'

/**
 * Why: before/after screenshots come from two mock servers, so a difference in
 * mock data reads as part of the change.
 * How: read real mock features at two moments of one hour, in different orders,
 * as two servers would.
 */
describe('mock data', () => {
  const HOUR = UnixTime.fromDate(new Date('2026-11-13T10:00:00Z'))
  const initialMock = env.MOCK
  let clock: InstalledClock

  beforeEach(() => {
    env.MOCK = true
    clock = install({ now: UnixTime.toDate(HOUR), toFake: ['Date'] })
  })

  afterEach(() => {
    clock.uninstall()
    env.MOCK = initialMock
  })

  it('does not depend on when in the hour or in what order it is read', async () => {
    const liveness = await getLiveness()
    const chart = await readChart(['arbitrum', 'base'])

    clock.setSystemTime(UnixTime.toDate(HOUR + 59 * UnixTime.MINUTE))

    expect(await readChart(['base', 'arbitrum'])).toEqual(chart)
    expect(await getLiveness()).toEqual(liveness)
  })

  it('keeps projects different and rare states present', async () => {
    const liveness = Object.values(await getLiveness())
    const isOngoing = liveness.map((project) =>
      project?.anomalies.some((a) => a.status === 'ongoing'),
    )

    expect(new Set(liveness.map((p) => JSON.stringify(p))).size).toEqual(
      liveness.length,
    )
    expect(isOngoing).toInclude(true)
    expect(isOngoing).toInclude(false)
  })

  function readChart(projectIds: string[]) {
    return getTvsChartByProjects({
      projectIds,
      range: [HOUR - 7 * UnixTime.DAY, HOUR],
    })
  }
})
