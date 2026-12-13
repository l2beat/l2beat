import type { ProjectPostQuantumContract } from '@l2beat/config'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { toPageData } from './getPostQuantumPageData'
import type { PostQuantumProject } from './getPostQuantumProjects'

describe(toPageData.name, () => {
  it('counts a contract two projects share once', () => {
    const shared = contract(1, 'SharedVerifier', 'notUpgradeable')
    const data = toPageData({
      affected: [
        project('a', [shared, contract(2, 'Safe A', 'safe')]),
        project('b', [shared, contract(3, 'Bridge', 'upgradeable')]),
      ],
      migrated: [],
      trackedProjects: 10,
    })

    expect(data.summary).toEqual({
      affectedProjects: 2,
      affectedProjectsWithTvs: 2,
      migratedProjects: 0,
      reviewedProjects: 2,
      trackedProjects: 10,
      contracts: { notUpgradeable: 1, upgradeable: 1, safe: 1 },
      projectsByPrimitive: { ECDSA: 2 },
      projectsNeedingRedeploy: 2,
    })
  })

  it('counts a project under every cryptography it relies on', () => {
    const data = toPageData({
      affected: [
        project('a', [
          contract(1, 'Verifier', 'upgradeable', ['BN254']),
          contract(2, 'Bridge', 'upgradeable', ['ECDSA', 'BN254']),
        ]),
        project('b', [contract(3, 'Permit', 'notUpgradeable')]),
      ],
      migrated: [],
      trackedProjects: 2,
    })

    expect(data.summary.projectsByPrimitive).toEqual({ BN254: 1, ECDSA: 2 })
    expect(data.summary.projectsNeedingRedeploy).toEqual(1)
  })

  it('names the first four contracts of a kind and counts all of them', () => {
    const contracts = [1, 2, 3, 4, 5, 6].map((n) =>
      contract(n, `Verifier${n}`, 'notUpgradeable'),
    )
    const data = toPageData({
      affected: [project('a', contracts)],
      migrated: [],
      trackedProjects: 1,
    })

    expect(data.entries[0]?.notUpgradeable).toEqual({
      count: 6,
      names: ['Verifier1', 'Verifier2', 'Verifier3', 'Verifier4'],
    })
    expect(data.entries[0]?.safes).toEqual({ count: 0, names: [] })
  })

  it('exposes project type and cryptography as table filters', () => {
    const data = toPageData({
      affected: [
        {
          ...project('a', [
            contract(1, 'Pool', 'notUpgradeable', ['BN254', 'ECDSA']),
          ]),
          category: 'privacy',
        },
      ],
      migrated: [],
      trackedProjects: 1,
    })

    expect(data.entries[0]?.filterable).toEqual([
      { id: 'type', value: 'Privacy' },
      { id: 'cryptography', value: 'BN254' },
      { id: 'cryptography', value: 'ECDSA' },
    ])
  })

  it('lists migrated projects apart from affected entries', () => {
    const data = toPageData({
      affected: [],
      migrated: [{ ...project('a', []), migratedAt: 123 }],
      trackedProjects: 1,
    })

    expect(data.entries).toEqual([])
    expect(data.migrated.map((p) => [p.slug, p.migratedAt])).toEqual([
      ['a', 123],
    ])
    expect(data.summary.migratedProjects).toEqual(1)
  })
})

function project(
  id: string,
  contracts: ProjectPostQuantumContract[],
): PostQuantumProject {
  return {
    id,
    slug: id,
    name: id,
    icon: `/icons/${id}.png`,
    backgroundColor: undefined,
    statuses: undefined,
    category: 'layer2s',
    contracts,
    hasTvs: true,
  }
}

function contract(
  n: number,
  name: string,
  kind: ProjectPostQuantumContract['kind'],
  primitives: ProjectPostQuantumContract['primitives'] = ['ECDSA'],
): ProjectPostQuantumContract {
  return {
    address: ChainSpecificAddress(`eth:0x${n.toString().padStart(40, '0')}`),
    name,
    primitives,
    kind,
  }
}
