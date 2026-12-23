import { UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect } from 'earl'
import { env } from '~/env'
import { optionToRange } from '~/utils/range/range'
import { getLiveness } from '../layer2s/liveness/getLiveness'
import { getTvsChartByProjects } from '../tvs/getTvsChartByProjects'

/**
 * Why: before/after screenshots come from two mock servers, so a difference in
 * mock data reads as part of the change.
 * How: read real mock features at both ends of the hour mock data stays the
 * same for, in different orders, as two servers would.
 */
describe('mock data', () => {
  const START = UnixTime.fromDate(new Date('2026-11-13T10:15:00Z'))
  const initialMock = env.MOCK
  let clock: InstalledClock

  beforeEach(() => {
    env.MOCK = true
    clock = install({ now: UnixTime.toDate(START), toFake: ['Date'] })
  })

  afterEach(() => {
    clock.uninstall()
    env.MOCK = initialMock
  })

  it('does not depend on when in the hour or in what order it is read', async () => {
    const liveness = await getLiveness()
    const chart = await readChart(['arbitrum', 'base'])

    clock.setSystemTime(UnixTime.toDate(START + UnixTime.HOUR - 1))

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
      range: optionToRange('7d'),
    })
  }
})
