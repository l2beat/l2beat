import type {
  PostQuantumMechanismRef,
  PostQuantumPrimitive,
  ProjectPostQuantumContract,
} from '@l2beat/config'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { PostQuantumTvs } from '~/pages/pqai/dashboard/postQuantumTvs'
import { toPageData } from './getPostQuantumPageData'
import {
  type PostQuantumProject,
  type PostQuantumProjects,
  toTvs,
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
          tvs: synced(100),
        },
        {
          ...project('b', [
            upgradeable(1, 'SharedVerifier', ['BN254']),
            upgradeable(3, 'Bridge'),
          ]),
          tvs: synced(500),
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
      unavailableTvsProjects: 0,
      projectsByPrimitive: { BN254: 2, ECDSA: 2 },
      projectsNeedingRedeploy: 1,
    })
  })

  it('tells a value that is missing or stale from one that is not tracked', () => {
    const { summary } = toPageData(
      projects([
        { ...project('fresh', [immutable(1, 'Pool')]), tvs: synced(5) },
        {
          ...project('stale', [immutable(2, 'Bridge')]),
          tvs: {
            status: 'stale',
            usd: 100,
            change7d: 0,
            warning: 'No Value Secured data since 1 Dec 2026.',
          },
        },
        // Tracked, but the reader has no value of it
        {
          ...project('unavailable', [immutable(3, 'Vault')]),
          tvs: { status: 'unavailable' },
        },
        {
          ...project('untracked', [immutable(4, 'Safe')]),
          tvs: { status: 'untracked' },
        },
      ]),
    )

    expect(summary.tvsByTier.userMigration).toEqual(105)
    expect(summary.affectedProjectsWithTvs).toEqual(3)
    expect(summary.staleTvsProjects).toEqual(1)
    expect(summary.unavailableTvsProjects).toEqual(1)
  })

  it('counts contracts behind one upgrade mechanism by address, as several share a name', () => {
    const rollup = address(9)
    const via = [{ parentAddress: rollup, parentName: 'Rollup', actors: [] }]
    const data = toPageData(
      projects([
        project('a', [
          replaceable(1, 'Verifier', via),
          replaceable(2, 'Verifier', via),
          replaceable(3, 'Verifier', via),
          replaceable(4, 'Bridge', via),
        ]),
        project('b', [
          replaceable(5, 'Verifier', via),
          replaceable(6, 'Verifier', via),
        ]),
      ]),
    )

    expect(data.entries.map((e) => e.protocolUpgrade)).toEqual([
      { count: 4, items: ['Rollup upgrade (4 contracts)'], itemsTotal: 1 },
      // Two that share a name are counted, not named twice
      { count: 2, items: ['Rollup upgrade (2 contracts)'], itemsTotal: 1 },
    ])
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
      items: ['Hinkal.verifiers (5 contracts) via Hinkal Multisig'],
      itemsTotal: 1,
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
              actors: ['AdminA', 'AdminB', 'AdminC', 'AdminD'],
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
      items: [
        'RouterA.verifier (SharedVerifier) via AdminA, AdminB +2 more',
        'RouterB.verifier (SharedVerifier) via AdminB',
      ],
      itemsTotal: 2,
    })
  })

  it('names the first four contracts of a kind and counts all of them', () => {
    const contracts = [1, 2, 3, 4, 5, 6].map((n) =>
      immutable(n, `Verifier${n}`),
    )
    const data = toPageData(projects([project('a', contracts)]))

    expect(data.entries[0]?.userMigration).toEqual({
      count: 6,
      items: ['Verifier1', 'Verifier2', 'Verifier3', 'Verifier4'],
      itemsTotal: 6,
    })
    expect(data.entries[0]?.signers).toEqual({
      count: 0,
      items: [],
      itemsTotal: 0,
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
    expect(entry?.userMigration.items).toEqual([
      'Verifier (pinned by Pool, Router +1)',
    ])
    expect(entry?.unknown.items).toEqual(['Oracle (no modeled caller path)'])
    expect(entry?.signers.items).toEqual(['Council (Safe)', 'Operator (EOA)'])
  })

  it('exposes project type, cryptography and migration path as table filters', () => {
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
      { id: 'migrationPath', value: 'User migration' },
    ])
  })

  it('lists migrated projects apart from affected entries', () => {
    const data = toPageData({
      affected: [],
      migrated: [{ ...project('a', []), migratedAt: 123 }],
      progress: [],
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

describe(toTvs.name, () => {
  const TARGET = 1_790_000_000
  const breakdown = (syncedUntil: number) =>
    ({
      breakdown: { total: 120 },
      change: { total: 0.2 },
      syncState: {
        isSynced: syncedUntil >= TARGET,
        syncedUntil,
        target: TARGET,
      },
    }) as Parameters<typeof toTvs>[1]

  it('keeps apart a value we do not track, one we lack, and one that is old', () => {
    expect(toTvs(false, breakdown(TARGET))).toEqual({ status: 'untracked' })
    expect(toTvs(true, undefined)).toEqual({ status: 'unavailable' })
    expect(toTvs(true, breakdown(TARGET))).toEqual({
      status: 'synced',
      usd: 120,
      change7d: 0.2,
    })
    expect(toTvs(true, breakdown(TARGET - 86_400))).toEqual({
      status: 'stale',
      usd: 120,
      change7d: 0.2,
      warning: expect.includes('No Value Secured data since'),
    })
  })
})

function projects(affected: PostQuantumProject[]): PostQuantumProjects {
  return {
    affected,
    migrated: [],
    progress: [],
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
    tvs: { status: 'unavailable' },
  }
}

function synced(usd: number): PostQuantumTvs {
  return { status: 'synced', usd, change7d: 0 }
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
