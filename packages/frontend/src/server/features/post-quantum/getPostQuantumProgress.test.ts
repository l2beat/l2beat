import type { Milestone } from '@l2beat/config'
import { ChainSpecificAddress, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  getPostQuantumProgress,
  getPostQuantumStatus,
  type PostQuantumEvidence,
  type PostQuantumProgressSource,
} from './getPostQuantumProgress'
import type { PostQuantumProject } from './getPostQuantumProjects'

const MIGRATED_AT = UnixTime(1_796_000_000)

describe(getPostQuantumStatus.name, () => {
  it('is vulnerable while an affected contract is listed', () => {
    expect(getPostQuantumStatus(project('a', { affected: true }))).toEqual(
      'vulnerable',
    )
  })

  it('is migrated once nothing is listed and the scan was complete', () => {
    expect(
      getPostQuantumStatus(project('a', { migratedAt: MIGRATED_AT })),
    ).toEqual('migrated')
  })

  it('stays unconfirmed when the scan may have missed a contract', () => {
    expect(
      getPostQuantumStatus(
        project('a', {
          migratedAt: MIGRATED_AT,
          hasIncompletePrecompileScan: true,
        }),
      ),
    ).toEqual('unconfirmed')
  })
})

describe(getPostQuantumProgress.name, () => {
  it('lists every step newest first, with its project’s state today', () => {
    const progress = getPostQuantumProgress([
      source(project('a', { affected: true }), [
        milestone('Old', '2026-01-01T00:00:00Z'),
        milestone('New', '2026-12-10T00:00:00Z'),
      ]),
      source(project('b', { migratedAt: MIGRATED_AT }), [
        milestone('Middle', '2026-06-01T00:00:00Z'),
      ]),
    ])

    expect(
      progress.map(({ name, title, status }) => [name, title, status]),
    ).toEqual([
      ['a', 'New', 'vulnerable'],
      ['b', 'Middle', 'migrated'],
      ['a', 'Old', 'vulnerable'],
    ])
  })

  it('keeps the steps of a project whose migration is unconfirmed', () => {
    const [step] = getPostQuantumProgress([
      source(
        project('a', {
          migratedAt: MIGRATED_AT,
          hasIncompletePrecompileScan: true,
        }),
        [milestone('Step', '2026-12-10T00:00:00Z')],
      ),
    ])
    expect(step?.status).toEqual('unconfirmed')
  })

  it('links the update on the project’s page', () => {
    const [step] = getPostQuantumProgress([
      source(project('a'), [
        milestone('Step', '2026-12-10T00:00:00Z', { updateId: 'a b' }),
      ]),
    ])
    expect(step?.evidence).toEqual({
      type: 'update',
      href: '/layer2s/projects/a?update=a%20b',
    })
  })

  it('falls back to the milestone’s link where the update is not shown', () => {
    const named = milestone('Step', '2026-12-10T00:00:00Z', { updateId: 'u1' })
    const fallback: PostQuantumEvidence = {
      type: 'source',
      href: 'https://example.com/Step',
    }

    // The milestone names no update
    expect(
      getPostQuantumProgress([
        source(project('a'), [milestone('Step', '2026-12-10T00:00:00Z')]),
      ])[0]?.evidence,
    ).toEqual(fallback)
    // The project's page does not list updates
    expect(
      getPostQuantumProgress([source(project('a'), [named], false)])[0]
        ?.evidence,
    ).toEqual(fallback)
    // The project has no page
    expect(
      getPostQuantumProgress([
        source({ ...project('a'), href: undefined }, [named]),
      ])[0]?.evidence,
    ).toEqual(fallback)
  })
})

function source(
  project: PostQuantumProject,
  milestones: Milestone[],
  hasUpdates = true,
): PostQuantumProgressSource {
  return { project, milestones, hasUpdates }
}

function project(
  name: string,
  options: {
    affected?: boolean
    migratedAt?: UnixTime
    hasIncompletePrecompileScan?: boolean
  } = {},
): PostQuantumProject {
  return {
    id: name,
    slug: name,
    name,
    icon: `/icons/${name}.png`,
    href: `/layer2s/projects/${name}`,
    category: 'layer2s',
    backgroundColor: undefined,
    statuses: undefined,
    tvs: { status: 'untracked' },
    hasIncompletePrecompileScan: options.hasIncompletePrecompileScan ?? false,
    migratedAt: options.migratedAt,
    contracts: options.affected
      ? [
          {
            address: ChainSpecificAddress(
              'eth:0x0000000000000000000000000000000000000001',
            ),
            name: 'Safe',
            primitives: ['ECDSA'],
            kind: 'signerMigration',
            actorType: 'safe',
          },
        ]
      : [],
  }
}

function milestone(
  title: string,
  date: string,
  postQuantum: Milestone['postQuantum'] = true,
): Milestone {
  return {
    type: 'general',
    title,
    url: `https://example.com/${title}`,
    date,
    postQuantum,
  }
}
