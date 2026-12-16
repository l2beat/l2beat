import type { Milestone } from '@l2beat/config'
import { expect } from 'earl'
import {
  getProtocolMilestones,
  getShownMilestones,
} from './liquidStakingMilestones'

const HACK: Milestone = {
  title: 'Oracle key compromised, rate inflated',
  url: 'https://example.com/hack',
  date: '2026-10-21T00:00:00Z',
  type: 'incident',
}

describe(getProtocolMilestones.name, () => {
  it("marks each protocol's milestones with its icon and short name", () => {
    const milestones = getProtocolMilestones([
      {
        id: 'sweth',
        name: 'Swell swETH',
        shortName: 'swETH',
        icon: '/icons/sweth.png',
        milestones: [HACK],
      },
      { id: 'lido', name: 'Lido', icon: '/icons/lido.png' },
    ])

    expect(milestones).toEqual([
      {
        ...HACK,
        type: 'project',
        project: { id: 'sweth', name: 'swETH', icon: '/icons/sweth.png' },
      },
    ])
  })
})

describe(getShownMilestones.name, () => {
  it("shows a protocol's milestones only while its line is shown", () => {
    const [swell] = getProtocolMilestones([
      { id: 'sweth', name: 'swETH', icon: '', milestones: [HACK] },
    ])
    if (!swell) throw new Error('Missing milestone')

    expect(getShownMilestones([swell, HACK], ['lido'])).toEqual([HACK])
    expect(getShownMilestones([swell, HACK], ['lido', 'sweth'])).toEqual([
      swell,
      HACK,
    ])
  })
})
