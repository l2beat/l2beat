import { ProjectId } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { Milestone, ProjectDiscoveryUpdate } from '../types'
import { applyPostQuantumProgress } from './applyPostQuantumProgress'

type ProjectWithHistory = Parameters<typeof applyPostQuantumProgress>[0]

describe(applyPostQuantumProgress.name, () => {
  it('lists flagged milestones newest first and flags the updates they name', () => {
    const result = applyPostQuantumProgress(
      project([
        milestone('2026-01-01T00:00:00Z', { postQuantum: true }),
        milestone('2026-12-10T00:00:00Z', {
          postQuantum: true,
          updateId: 'u1',
        }),
        milestone('2026-12-11T00:00:00Z', { updateId: 'u2' }),
      ]),
    )

    expect(result.postQuantum?.progress).toEqual([
      {
        title: 'Milestone',
        date: '2026-12-10T00:00:00Z',
        url: 'https://example.com',
        updateId: 'u1',
      },
      {
        title: 'Milestone',
        date: '2026-01-01T00:00:00Z',
        url: 'https://example.com',
      },
    ])
    expect(
      result.discoveryUpdates?.filter((u) => u.postQuantum).map((u) => u.id),
    ).toEqual(['u1'])
  })

  it('leaves a project without flagged milestones as it is', () => {
    const input = project([milestone('2026-12-10T00:00:00Z')])
    expect(applyPostQuantumProgress(input)).toEqual(input)
  })

  it('fails on an update the project does not have', () => {
    const input = project([
      milestone('2026-12-10T00:00:00Z', { updateId: 'gone' }),
    ])
    expect(() => applyPostQuantumProgress(input)).toThrow('names update gone')
  })

  it('fails for a project that is not on the dashboard', () => {
    const input = project([
      milestone('2026-12-10T00:00:00Z', { postQuantum: true }),
    ])
    expect(() =>
      applyPostQuantumProgress({ ...input, postQuantum: undefined }),
    ).toThrow('no pq.json')
  })
})

function project(milestones: Milestone[]): ProjectWithHistory {
  return {
    id: ProjectId('p'),
    postQuantum: { contracts: [] },
    milestones,
    discoveryUpdates: [update('u2'), update('u1')],
  }
}

function milestone(
  date: string,
  extra: Pick<Milestone, 'postQuantum' | 'updateId'> = {},
): Milestone {
  return {
    type: 'general',
    title: 'Milestone',
    url: 'https://example.com',
    date,
    ...extra,
  }
}

function update(id: string): ProjectDiscoveryUpdate {
  return {
    id,
    date: '',
    timestamp: null,
    description: '',
    isHighSeverity: false,
    changeCount: 1,
    sections: [],
  }
}
