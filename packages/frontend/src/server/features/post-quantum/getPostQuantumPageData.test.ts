import type { ProjectPostQuantumContract } from '@l2beat/config'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getPostQuantumTab } from '~/pages/post-quantum/postQuantumConstants'
import { toPageData } from './getPostQuantumPageData'
import type { PostQuantumProject } from './getPostQuantumProjects'

describe(getPostQuantumTab.name, () => {
  it('puts any project above the cap on Major', () => {
    expect(getPostQuantumTab('layer2s', 100_000_001)).toEqual('major')
    expect(getPostQuantumTab('privacy', 2_000_000_000)).toEqual('major')
  })

  it('splits the rest by category', () => {
    expect(getPostQuantumTab('privacy', 100_000_000)).toEqual('privacyDefi')
    expect(getPostQuantumTab('defi', undefined)).toEqual('privacyDefi')
    expect(getPostQuantumTab('layer2s', 99_000_000)).toEqual('others')
    expect(getPostQuantumTab('interop', undefined)).toEqual('others')
  })
})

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
      migratedProjects: 0,
      trackedProjects: 10,
      contracts: { notUpgradeable: 1, upgradeable: 1, safe: 1 },
    })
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

    expect(data.entries.major[0]?.notUpgradeable).toEqual({
      count: 6,
      names: ['Verifier1', 'Verifier2', 'Verifier3', 'Verifier4'],
    })
    expect(data.entries.major[0]?.safes).toEqual({ count: 0, names: [] })
  })

  it('lists migrated projects apart from the tabs', () => {
    const data = toPageData({
      affected: [],
      migrated: [{ ...project('a', []), migratedAt: 123 }],
      trackedProjects: 1,
    })

    expect(data.entries.major).toEqual([])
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
    tab: 'major',
    contracts,
    hasTvs: true,
  }
}

function contract(
  n: number,
  name: string,
  kind: ProjectPostQuantumContract['kind'],
): ProjectPostQuantumContract {
  return {
    address: ChainSpecificAddress(`eth:0x${n.toString().padStart(40, '0')}`),
    name,
    primitives: ['ECDSA'],
    kind,
  }
}
