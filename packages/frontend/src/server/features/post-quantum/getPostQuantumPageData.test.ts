import type {
  PostQuantumMechanismRef,
  PostQuantumPrimitive,
  ProjectPostQuantumContract,
} from '@l2beat/config'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { toPageData } from './getPostQuantumPageData'
import type {
  PostQuantumProject,
  PostQuantumProjects,
} from './getPostQuantumProjects'

describe(toPageData.name, () => {
  it('uses fail-closed tie-breaking when two projects share a contract', () => {
    const data = toPageData(
      projects([
        {
          ...project('a', [
            immutable(1, 'SharedVerifier', ['BN254']),
            safe(2, 'Safe A'),
          ]),
          tvsUsd: 100,
        },
        {
          ...project('b', [
            upgradeable(1, 'SharedVerifier', ['BN254']),
            upgradeable(3, 'Bridge'),
          ]),
          tvsUsd: 500,
        },
      ]),
    )

    expect(data.summary).toEqual({
      affectedProjects: 2,
      affectedProjectsWithTvs: 2,
      migratedProjects: 0,
      reviewedProjects: 2,
      trackedProjects: 10,
      contracts: {
        userMigration: 1,
        unknown: 0,
        protocolUpgrade: 1,
        signerMigration: 1,
      },
      projectsByTier: {
        userMigration: 1,
        unknown: 0,
        protocolUpgrade: 1,
        signerMigration: 0,
      },
      tvsByTier: {
        userMigration: 100,
        unknown: 0,
        protocolUpgrade: 500,
        signerMigration: 0,
      },
      staleTvsProjects: 0,
      projectsByPrimitive: { BN254: 2, ECDSA: 2 },
      projectsNeedingRedeploy: 1,
    })
  })

  it('counts the projects whose value in the sums stopped updating', () => {
    const stale: PostQuantumProject = {
      ...project('stale', [immutable(1, 'Bridge')]),
      tvsUsd: 100,
      statuses: { syncWarning: 'No Value Secured data since 1 Dec 2026.' },
    }
    // Stale too, but with no value there is nothing of it in the sums
    const untracked: PostQuantumProject = {
      ...project('untracked', [immutable(2, 'Vault')]),
      statuses: { syncWarning: 'No Value Secured data since 1 Dec 2026.' },
    }
    const fresh = { ...project('fresh', [immutable(3, 'Pool')]), tvsUsd: 5 }

    expect(
      toPageData(projects([stale, untracked, fresh])).summary.staleTvsProjects,
    ).toEqual(1)
  })

  it('groups multiple contracts behind one upgrade mechanism', () => {
    const router = address(9)
    const verifiers = [1, 2, 3, 4, 5].map((n) =>
      replaceable(n, `Verifier${n}`, [
        {
          parentAddress: router,
          parentName: 'Hinkal',
          field: 'verifiers',
          actors: ['Hinkal Multisig'],
        },
      ]),
    )
    const data = toPageData(projects([project('hinkal', verifiers)]))

    expect(data.entries[0]?.protocolUpgrade).toEqual({
      count: 5,
      mechanismCount: 1,
      names: ['Verifier1', 'Verifier2', 'Verifier3', 'Verifier4'],
      details: ['Hinkal.verifiers (5 contracts) via Hinkal Multisig'],
    })
  })

  it('preserves all replacement mechanisms when a contract has multiple paths', () => {
    const data = toPageData(
      projects([
        project('multi', [
          replaceable(1, 'SharedVerifier', [
            {
              parentAddress: address(10),
              parentName: 'RouterA',
              field: 'verifier',
              actors: ['AdminA'],
            },
            {
              parentAddress: address(11),
              parentName: 'RouterB',
              field: 'verifier',
              actors: ['AdminB'],
            },
          ]),
        ]),
      ]),
    )

    expect(data.entries[0]?.protocolUpgrade).toEqual({
      count: 1,
      mechanismCount: 2,
      names: ['SharedVerifier'],
      details: [
        'RouterA.verifier (SharedVerifier) via AdminA',
        'RouterB.verifier (SharedVerifier) via AdminB',
      ],
    })
  })

  it('names the first four contracts of a kind and counts all of them', () => {
    const contracts = [1, 2, 3, 4, 5, 6].map((n) =>
      immutable(n, `Verifier${n}`),
    )
    const data = toPageData(projects([project('a', contracts)]))

    expect(data.entries[0]?.userMigration).toEqual({
      count: 6,
      names: ['Verifier1', 'Verifier2', 'Verifier3', 'Verifier4'],
      details: ['Verifier1', 'Verifier2', 'Verifier3', 'Verifier4'],
    })
    expect(data.entries[0]?.signers).toEqual({
      count: 0,
      names: [],
      details: [],
    })
  })

  it('names what pins an immutable contract, why one is unreviewed and what kind of signer one is', () => {
    const data = toPageData(
      projects([
        project('a', [
          immutable(1, 'Verifier', ['ECDSA'], ['Pool', 'Router', 'Hub']),
          {
            address: address(2),
            name: 'Oracle',
            primitives: ['ECDSA'],
            kind: 'unknown',
            mutability: 'unknown',
            unknownReasons: ['no modeled caller path'],
          },
          safe(3, 'Council'),
          {
            address: address(4),
            name: 'Operator',
            primitives: ['ECDSA'],
            kind: 'signerMigration',
            actorType: 'eoa',
          },
        ]),
      ]),
    )

    const entry = data.entries[0]
    expect(entry?.tier).toEqual('userMigration')
    expect(entry?.userMigration.details).toEqual([
      'Verifier (pinned by Pool, Router +1)',
    ])
    expect(entry?.unknown.details).toEqual(['Oracle (no modeled caller path)'])
    expect(entry?.signers.details).toEqual(['Council (Safe)', 'Operator (EOA)'])
  })

  it('exposes project type and cryptography as table filters', () => {
    const data = toPageData(
      projects([
        {
          ...project('a', [immutable(1, 'Pool', ['BN254', 'ECDSA'])]),
          category: 'privacy',
        },
      ]),
    )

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
      reviewedProjects: 1,
      trackedProjects: 1,
    })

    expect(data.entries).toEqual([])
    expect(data.migrated.map((p) => [p.slug, p.migratedAt])).toEqual([
      ['a', 123],
    ])
    expect(data.summary.migratedProjects).toEqual(1)
  })
})

function projects(affected: PostQuantumProject[]): PostQuantumProjects {
  return {
    affected,
    migrated: [],
    reviewedProjects: affected.length,
    trackedProjects: 10,
  }
}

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
    hasIncompletePrecompileScan: false,
    hasTvs: true,
  }
}

function address(n: number) {
  return ChainSpecificAddress(`eth:0x${n.toString(16).padStart(40, '0')}`)
}

function immutable(
  n: number,
  name: string,
  primitives: PostQuantumPrimitive[] = ['ECDSA'],
  blockedBy: string[] = [],
): ProjectPostQuantumContract {
  return {
    address: address(n),
    name,
    primitives,
    kind: 'userMigration',
    mutability: 'immutable',
    blockedBy,
  }
}

function upgradeable(
  n: number,
  name: string,
  primitives: PostQuantumPrimitive[] = ['ECDSA'],
): ProjectPostQuantumContract {
  return {
    address: address(n),
    name,
    primitives,
    kind: 'protocolUpgrade',
    mutability: 'upgradeable',
    replacedVia: [
      { parentAddress: address(n), parentName: name, actors: ['Admin'] },
    ],
  }
}

function replaceable(
  n: number,
  name: string,
  replacedVia: PostQuantumMechanismRef[],
): ProjectPostQuantumContract {
  return {
    address: address(n),
    name,
    primitives: ['BN254'],
    kind: 'protocolUpgrade',
    mutability: 'replaceable',
    replacedVia,
  }
}

function safe(n: number, name: string): ProjectPostQuantumContract {
  return {
    address: address(n),
    name,
    primitives: ['ECDSA'],
    kind: 'signerMigration',
    actorType: 'safe',
  }
}
