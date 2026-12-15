import type { ProjectPostQuantumContract } from '@l2beat/config'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { toPageData } from './getPostQuantumPageData'
import {
  isMigratedPostQuantumProject,
  type PostQuantumProject,
} from './getPostQuantumProjects'

describe(toPageData.name, () => {
  it('uses fail-closed tie-breaking when two projects share a contract', () => {
    const sharedAddress = ChainSpecificAddress(`eth:0x${'1'.padStart(40, '0')}`)
    const data = toPageData({
      affected: [
        {
          ...project('a', [
            {
              address: sharedAddress,
              name: 'SharedVerifier',
              primitives: ['BN254'],
              kind: 'userMigration',
              mutability: 'immutable',
              blockedBy: [],
            },
            contract(2, 'Safe A', 'signerMigration'),
          ]),
          tvsUsd: 100,
        },
        {
          ...project('b', [
            {
              address: sharedAddress,
              name: 'SharedVerifier',
              primitives: ['BN254'],
              kind: 'protocolUpgrade',
              mutability: 'upgradeable',
              replacedVia: [],
            },
            contract(3, 'Bridge', 'protocolUpgrade'),
          ]),
          tvsUsd: 500,
        },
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
      projectsByPrimitive: { BN254: 2, ECDSA: 2 },
      projectsNeedingRedeploy: 1,
    })
  })

  it('groups multiple contracts behind one upgrade mechanism', () => {
    const router = ChainSpecificAddress(`eth:0x${'9'.padStart(40, '0')}`)
    const verifiers = [1, 2, 3, 4, 5].map((n) =>
      protocolUpgradeContract(
        n,
        `Verifier${n}`,
        [
          {
            parentAddress: router,
            parentName: 'Hinkal',
            field: 'verifiers',
            actors: ['Hinkal Multisig'],
          },
        ],
        ['BN254'],
      ),
    )
    const data = toPageData({
      affected: [project('hinkal', verifiers)],
      migrated: [],
      trackedProjects: 1,
    })

    expect(data.entries[0]?.protocolUpgrade).toEqual({
      count: 5,
      mechanismCount: 1,
      names: ['Verifier1', 'Verifier2', 'Verifier3', 'Verifier4'],
      details: ['Hinkal.verifiers (5 contracts) via Hinkal Multisig'],
    })
  })

  it('preserves all replacement mechanisms when a contract has multiple paths', () => {
    const routerA = ChainSpecificAddress(`eth:0x${'a'.padStart(40, '0')}`)
    const routerB = ChainSpecificAddress(`eth:0x${'b'.padStart(40, '0')}`)
    const data = toPageData({
      affected: [
        project('multi', [
          protocolUpgradeContract(
            1,
            'SharedVerifier',
            [
              {
                parentAddress: routerA,
                parentName: 'RouterA',
                field: 'verifier',
                actors: ['AdminA'],
              },
              {
                parentAddress: routerB,
                parentName: 'RouterB',
                field: 'verifier',
                actors: ['AdminB'],
              },
            ],
            ['BN254'],
          ),
        ]),
      ],
      migrated: [],
      trackedProjects: 1,
    })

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
      contract(n, `Verifier${n}`, 'userMigration'),
    )
    const data = toPageData({
      affected: [project('a', contracts)],
      migrated: [],
      trackedProjects: 1,
    })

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

  it('exposes project type and cryptography as table filters', () => {
    const data = toPageData({
      affected: [
        {
          ...project('a', [
            contract(1, 'Pool', 'userMigration', ['BN254', 'ECDSA']),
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

  it('counts distinct addresses with matching names separately inside one upgrade mechanism', () => {
    const router = ChainSpecificAddress(
      'eth:0x00000000000000000000000000000000000000aa',
    )
    const via = [
      {
        parentAddress: router,
        parentName: 'SP1Gateway',
        field: 'routes',
        actors: ['Multisig'],
      },
    ]
    const data = toPageData({
      affected: [
        project('a', [
          protocolUpgradeContract(1, 'SP1Verifier', via),
          protocolUpgradeContract(2, 'SP1Verifier', via),
          protocolUpgradeContract(3, 'SP1Verifier', via),
        ]),
      ],
      migrated: [],
      trackedProjects: 1,
    })

    expect(data.entries[0]?.protocolUpgrade.count).toEqual(3)
    expect(data.entries[0]?.protocolUpgrade.details).toEqual([
      'SP1Gateway.routes (3 contracts) via Multisig',
    ])
  })

  it('ranks unknown above protocolUpgrade above signerMigration on entry tier, summary, and shared contracts', () => {
    const data = toPageData({
      affected: [
        {
          ...project('mixed-unknown', [
            contract(1, 'Router', 'protocolUpgrade'),
            contract(2, 'OpaqueBridge', 'unknown'),
            contract(3, 'Safe', 'signerMigration'),
          ]),
          tvsUsd: 100,
        },
        {
          ...project('upgrade-only', [
            contract(1, 'Router', 'unknown'),
            contract(4, 'Proxy', 'protocolUpgrade'),
            contract(5, 'Admin', 'signerMigration'),
          ]),
          tvsUsd: 200,
        },
        {
          ...project('signers-only', [contract(6, 'EOA', 'signerMigration')]),
          tvsUsd: 50,
        },
        {
          ...project('protocol-only', [
            contract(7, 'UpProxy', 'protocolUpgrade'),
            contract(8, 'Safe2', 'signerMigration'),
          ]),
          tvsUsd: 75,
        },
      ],
      migrated: [],
      trackedProjects: 4,
    })

    expect(data.entries.map((e) => [e.slug, e.tier])).toEqual([
      ['mixed-unknown', 'unknown'],
      ['upgrade-only', 'unknown'],
      ['signers-only', 'signerMigration'],
      ['protocol-only', 'protocolUpgrade'],
    ])
    expect(data.summary.projectsByTier).toEqual({
      userMigration: 0,
      unknown: 2,
      protocolUpgrade: 1,
      signerMigration: 1,
    })
    expect(data.summary.tvsByTier).toEqual({
      userMigration: 0,
      unknown: 300,
      protocolUpgrade: 75,
      signerMigration: 50,
    })
    // Contract 1 appears as protocolUpgrade in project 1 and unknown in project 2 -> counted once as unknown.
    expect(data.summary.contracts).toEqual({
      userMigration: 0,
      unknown: 2,
      protocolUpgrade: 2,
      signerMigration: 4,
    })
  })

  it('does not treat a project with an incomplete precompile scan as migrated', () => {
    expect(
      isMigratedPostQuantumProject({
        contracts: [],
        migratedAt: 123,
        hasIncompletePrecompileScan: true,
      }),
    ).toEqual(false)
    expect(
      isMigratedPostQuantumProject({
        contracts: [],
        migratedAt: 123,
        hasIncompletePrecompileScan: false,
      }),
    ).toEqual(true)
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

function protocolUpgradeContract(
  n: number,
  name: string,
  replacedVia: Extract<
    ProjectPostQuantumContract,
    { kind: 'protocolUpgrade' }
  >['replacedVia'],
  primitives: ProjectPostQuantumContract['primitives'] = ['ECDSA'],
): Extract<ProjectPostQuantumContract, { kind: 'protocolUpgrade' }> {
  return {
    address: ChainSpecificAddress(`eth:0x${n.toString().padStart(40, '0')}`),
    name,
    primitives,
    kind: 'protocolUpgrade',
    mutability: 'replaceable',
    replacedVia,
  }
}

function contract(
  n: number,
  name: string,
  kind: ProjectPostQuantumContract['kind'],
  primitives: ProjectPostQuantumContract['primitives'] = ['ECDSA'],
): ProjectPostQuantumContract {
  const address = ChainSpecificAddress(
    `eth:0x${n.toString().padStart(40, '0')}`,
  )
  switch (kind) {
    case 'userMigration':
      return {
        address,
        name,
        primitives,
        kind,
        mutability: 'immutable',
        blockedBy: [],
      }
    case 'protocolUpgrade':
      return {
        address,
        name,
        primitives,
        kind,
        mutability: 'upgradeable',
        replacedVia: [],
      }
    case 'signerMigration':
      return {
        address,
        name,
        primitives,
        kind,
        actorType: 'safe',
      }
    case 'unknown':
      return {
        address,
        name,
        primitives,
        kind,
        mutability: 'unknown',
        unknownReasons: [],
      }
  }
}
