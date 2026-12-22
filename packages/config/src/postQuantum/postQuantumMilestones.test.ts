import { ProjectId } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { Milestone, ProjectDiscoveryUpdate } from '../types'
import {
  getPostQuantumMilestones,
  getPostQuantumUpdateId,
  markPostQuantumUpdates,
} from './postQuantumMilestones'

describe(getPostQuantumMilestones.name, () => {
  it('lists the marked milestones of the project and of its interop protocol', () => {
    const marked = milestone('Marked', true)
    const interop = milestone('Interop', { updateId: 'u1' })
    expect(
      getPostQuantumMilestones({
        milestones: [milestone('Plain'), marked],
        interopConfig: { milestones: [interop] },
      }),
    ).toEqual([marked, interop])
  })
})

describe(getPostQuantumUpdateId.name, () => {
  it('is set only for a milestone that names an update', () => {
    expect(getPostQuantumUpdateId(milestone('A', { updateId: 'u1' }))).toEqual(
      'u1',
    )
    expect(getPostQuantumUpdateId(milestone('B', true))).toEqual(undefined)
    expect(getPostQuantumUpdateId(milestone('C'))).toEqual(undefined)
  })
})

describe(markPostQuantumUpdates.name, () => {
  it('marks the updates that marked milestones name, and no other', () => {
    const result = markPostQuantumUpdates(
      project([milestone('A', { updateId: 'u1' }), milestone('B', true)]),
    )
    expect(result.discoveryUpdates).toEqual([
      update('u2'),
      { ...update('u1'), postQuantum: true },
    ])
  })

  it('leaves a project without marked milestones as it is', () => {
    const input = { ...project([milestone('A')]), postQuantum: undefined }
    expect(markPostQuantumUpdates(input)).toEqual(input)
  })

  it('fails on an update the project does not publish', () => {
    expect(() =>
      markPostQuantumUpdates(project([milestone('A', { updateId: 'gone' })])),
    ).toThrow('names update gone')
  })

  it('fails for a project that /pqai does not list', () => {
    expect(() =>
      markPostQuantumUpdates({
        ...project([milestone('A', true)]),
        postQuantum: undefined,
      }),
    ).toThrow('has no pq.json')
  })
})

function project(milestones: Milestone[]) {
  return {
    id: ProjectId('p'),
    postQuantum: { contracts: [] },
    milestones,
    discoveryUpdates: [update('u2'), update('u1')],
  }
}

function milestone(
  title: string,
  postQuantum?: Milestone['postQuantum'],
): Milestone {
  return {
    type: 'general',
    title,
    url: 'https://example.com',
    date: '2026-12-10T00:00:00Z',
    ...(postQuantum !== undefined && { postQuantum }),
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
