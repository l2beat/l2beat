import type { ProjectZkCatalogInfo, ZkCatalogTag } from '@l2beat/config'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { SevenDayTvsBreakdown } from '~/server/features/layer2s/tvs/get7dTvsBreakdown'
import {
  type Bn254LinkedProject,
  type Bn254ZkCatalogProject,
  buildBn254Exposure,
} from './buildBn254Exposure'

const NOW = UnixTime(1_800_000_000)

describe(buildBn254Exposure.name, () => {
  it('splits privacy protocols by their onchain exit window', () => {
    const result = build({
      provers: [
        prover('pool-a', { curves: [BN254], privacy: true }),
        prover('pool-b', { curves: [BN254], privacy: true }),
      ],
      projects: [
        privacy('pool-a', { value: 'Infinite', sentiment: 'good' }),
        // Infinite but yellow: an entrypoint can be upgraded instantly.
        privacy('pool-b', { value: 'Infinite', sentiment: 'warning' }),
      ],
      tvs: { 'pool-a': 100, 'pool-b': 50 },
    })

    expect(result.immutablePrivacy.map((e) => e.id)).toEqual([
      ProjectId('pool-a'),
    ])
    expect(result.upgradeablePrivacy.map((e) => e.id)).toEqual([
      ProjectId('pool-b'),
    ])
    expect(result.totals.immutablePrivacy).toEqual({ tvs: 100, projects: 1 })
    expect(result.totals.upgradeablePrivacy).toEqual({ tvs: 50, projects: 1 })
  })

  it('lists live scaling projects of BN254 provers and contrasts the rest', () => {
    const result = build({
      provers: [
        prover('snark', {
          curves: [BN254],
          links: [
            { id: 'rollup-a' },
            { id: 'rollup-ended', until: NOW - 1 },
            { id: 'rollup-later', since: NOW + 1 },
            { id: 'rollup-archived' },
          ],
        }),
        prover('stark', {
          curves: [],
          links: [{ id: 'rollup-a' }, { id: 'rollup-b' }],
        }),
      ],
      projects: [
        scaling('rollup-a'),
        scaling('rollup-b'),
        scaling('rollup-ended'),
        scaling('rollup-later'),
        scaling('rollup-archived', { archived: true }),
      ],
      tvs: { 'rollup-a': 30, 'rollup-b': 20 },
    })

    expect(result.scaling.map((e) => e.id)).toEqual([ProjectId('rollup-a')])
    expect(
      result.scaling[0]?.provers.map((p) => [p.name, p.usesBn254]),
    ).toEqual([
      ['snark', true],
      ['stark', false],
    ])
    expect(
      result.otherProvers.map((p) => [p.name, p.tvs, p.numberOfProjects]),
    ).toEqual([['stark', 50, 2]])
    expect(result.totals.all).toEqual({ tvs: 30, projects: 1 })
  })

  it('counts a DA bridge as the projects that use it, once each', () => {
    const result = build({
      provers: [
        prover('snark', {
          curves: [BN254],
          links: [{ id: 'bridge' }, { id: 'rollup-a' }],
        }),
      ],
      projects: [
        scaling('rollup-a'),
        scaling('rollup-b'),
        {
          ...scaling('bridge'),
          scalingInfo: undefined,
          daBridge: {
            usedIn: [
              { id: ProjectId('rollup-a') },
              { id: ProjectId('rollup-b') },
            ],
          },
        } as unknown as Bn254LinkedProject,
      ],
      tvs: { 'rollup-a': 30, 'rollup-b': 20 },
    })

    expect(result.scaling.map((e) => e.id)).toEqual([
      ProjectId('rollup-a'),
      ProjectId('rollup-b'),
    ])
    expect(result.totals.scaling).toEqual({ tvs: 50, projects: 2 })
  })

  it('adds a privacy protocol that names a BN254 proof system', () => {
    const result = build({
      provers: [prover('plonk', { curves: [BN254] })],
      projects: [
        {
          ...privacy('app', { value: '7d', sentiment: 'warning' }),
          privacyInfo: {
            ...privacy('app', { value: '7d', sentiment: 'warning' })
              .privacyInfo,
            zkCatalogId: ProjectId('plonk'),
          },
        } as Bn254LinkedProject,
      ],
      tvs: {},
    })

    expect(result.upgradeablePrivacy.map((e) => e.tvs)).toEqual([
      { value: undefined, syncWarning: undefined },
    ])
  })
})

const BN254: ZkCatalogTag = {
  id: 'BN254',
  type: 'curve',
  name: 'BN254',
  description: '',
}

function build({
  provers,
  projects,
  tvs,
}: {
  provers: Bn254ZkCatalogProject[]
  projects: Bn254LinkedProject[]
  tvs: Record<string, number>
}) {
  return buildBn254Exposure({
    zkCatalogProjects: provers,
    linkedProjects: projects,
    tvs: tvsBreakdown(tvs),
    at: NOW,
    getIcon: (slug) => `/icons/${slug}.png`,
  })
}

function prover(
  id: string,
  {
    curves,
    privacy,
    links = [],
  }: {
    curves: ZkCatalogTag[]
    privacy?: boolean
    links?: { id: string; since?: UnixTime; until?: UnixTime }[]
  },
): Bn254ZkCatalogProject {
  const zkCatalogInfo = {
    techStack: { finalWrap: curves },
    projectsForTvs: links.map((link) => ({
      projectId: ProjectId(link.id),
      sinceTimestamp: link.since ?? UnixTime(0),
      untilTimestamp: link.until,
    })),
  } as unknown as ProjectZkCatalogInfo
  return {
    id: ProjectId(id),
    slug: id,
    name: id,
    zkCatalogInfo,
    privacyInfo: privacy
      ? ({} as Bn254ZkCatalogProject['privacyInfo'])
      : undefined,
  } as Bn254ZkCatalogProject
}

function privacy(
  id: string,
  onchain: { value: string; sentiment: 'good' | 'warning' | 'bad' },
): Bn254LinkedProject {
  return {
    id: ProjectId(id),
    slug: id,
    name: id,
    statuses: {},
    privacyInfo: {
      exitWindow: { channels: { onchain: { ...onchain, description: '' } } },
      adversaries: {
        cells: {
          futureAdversary: {
            value: 'Link at risk',
            sentiment: 'warning',
            exposureShort: '',
          },
        },
      },
    },
  } as unknown as Bn254LinkedProject
}

function scaling(
  id: string,
  { archived }: { archived?: boolean } = {},
): Bn254LinkedProject {
  return {
    id: ProjectId(id),
    slug: id,
    name: id,
    statuses: {},
    archivedAt: archived ? UnixTime(1) : undefined,
    scalingInfo: { type: 'ZK Rollup', capability: 'universal' },
  } as unknown as Bn254LinkedProject
}

function tvsBreakdown(values: Record<string, number>): SevenDayTvsBreakdown {
  return {
    total: 0,
    projects: Object.fromEntries(
      Object.entries(values).map(([id, total]) => [
        id,
        {
          breakdown: { total },
          syncState: { isSynced: true, syncedUntil: NOW },
        },
      ]),
    ),
  } as unknown as SevenDayTvsBreakdown
}
