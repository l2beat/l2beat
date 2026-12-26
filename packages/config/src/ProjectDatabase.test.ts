import {
  AssetId,
  ChainId,
  CoingeckoId,
  type LegacyToken,
  ProjectId,
} from '@l2beat/shared-pure'
import { expect } from 'earl'
import { rmSync, unlinkSync } from 'fs'
import { ProjectDatabase } from './ProjectDatabase'
import type { BaseProject, ProjectScalingInfo } from './types'

describe(ProjectDatabase.name, () => {
  let db: ProjectDatabase
  const TEMP_PATH = '/tmp/projectdb.sqlite'
  before(() => {
    try {
      unlinkSync(TEMP_PATH)
    } catch {}

    db = new ProjectDatabase(TEMP_PATH)
    db.init()
  })
  after(() => {
    unlinkSync(TEMP_PATH)
  })

  it('can add and query a project', () => {
    const project: BaseProject = {
      id: ProjectId('example'),
      slug: 'xmpl',
      name: 'Example',
      shortName: undefined,
      addedAt: 0,
    }

    db.saveProject(project)

    const result = db.getProject({
      id: 'example',
      select: [],
      whereNotNull: [],
      whereNull: [],
    })

    expect(result).toEqual(project)
  })

  it('complex query', () => {
    const projectA: BaseProject = {
      id: ProjectId('a'),
      slug: 'a',
      name: 'a',
      shortName: undefined,
      addedAt: 0,
    }
    const projectB: BaseProject = {
      id: ProjectId('b'),
      slug: 'b',
      name: 'b',
      shortName: undefined,
      addedAt: 0,
      scalingInfo: {} as ProjectScalingInfo,
    }
    const projectC: BaseProject = {
      id: ProjectId('c'),
      slug: 'c',
      name: 'c',
      shortName: undefined,
      addedAt: 0,
    }

    db.saveProject(projectA)
    db.saveProject(projectB)
    db.saveProject(projectC)

    const result = db.getProjects({
      select: ['scalingInfo'],
      whereNotNull: ['scalingInfo'],
      whereNull: [],
    })

    expect(result).toEqual([projectB])
  })

  it('can add and retrieve a token', () => {
    const token: LegacyToken = {
      id: AssetId('foo'),
      name: 'Foo',
      coingeckoId: CoingeckoId('foo'),
      symbol: 'FOO',
      decimals: 18,
      sinceTimestamp: 0,
      category: 'ether',
      chainId: ChainId(1),
      chainName: 'ethereum',
      source: 'canonical',
      supply: 'totalSupply',
    }

    db.saveToken(token)
    expect(db.getToken(token.id)).toEqual(token)
    expect(db.getTokens()).toEqual([token])
  })

  it('rolls back a failed transaction', () => {
    const project: BaseProject = {
      id: ProjectId('rolled-back'),
      slug: 'rolled-back',
      name: 'Rolled back',
      shortName: undefined,
      addedAt: 0,
    }

    expect(() =>
      db.transaction(() => {
        db.saveProject(project)
        throw new Error('test error')
      }),
    ).toThrow('test error')

    const result = db.getProject({
      id: project.id,
      select: [],
      whereNotNull: [],
      whereNull: [],
    })
    expect(result).toEqual(undefined)
  })

  // The website keeps one database open and reads megabytes of config per page.
  // Object identity shows whether a value was parsed again.
  describe('shareParsedValues', () => {
    const SHARED_PATH = '/tmp/projectdb-shared.sqlite'
    const projects: BaseProject[] = ['z', 'a', 'm'].map((id) => ({
      id: ProjectId(id),
      slug: `${id}-slug`,
      name: id,
      shortName: undefined,
      addedAt: 0,
      colors: { primary: { light: `#${id}` }, secondary: { light: '#000' } },
      milestones: [
        { title: id, url: '', date: '2024-01-01', type: 'general' as const },
      ],
      hasTestnet: id === 'a' ? true : undefined,
    }))
    const everything = {
      select: ['colors', 'milestones', 'archivedAt', 'hasTestnet'] as const,
      whereNull: [],
      whereNotNull: [],
    }
    let plain: ProjectDatabase
    let shared: ProjectDatabase

    beforeEach(() => {
      rmSync(SHARED_PATH, { force: true })
      plain = new ProjectDatabase(SHARED_PATH)
      plain.init()
      projects.forEach((project) => plain.saveProject(project))
      shared = new ProjectDatabase(SHARED_PATH, { shareParsedValues: true })
    })
    after(() => rmSync(SHARED_PATH, { force: true }))

    it('parses each value once, whichever query asks for it', () => {
      const select = [...everything.select]
      const all = shared.getProjects({ ...everything, select })
      const one = shared.getProject({ ...everything, slug: 'a-slug', select })
      const listed = all.find((project) => project.id === 'a')

      expect(one?.colors ?? {}).toExactlyEqual(listed?.colors ?? {})
      expect(one?.milestones ?? []).toExactlyEqual(listed?.milestones ?? [])
      // The project itself is new each time, so callers can still extend it.
      expect(one === listed).toEqual(false)
    })

    // Pages list projects in the order they come back, so filters and order
    // must not depend on the mode. Ids are saved in non-alphabetical order.
    it('returns the same projects in the same order as without sharing', () => {
      const select = [...everything.select]
      const queries = [
        {},
        { ids: ['z', 'm', 'a', 'missing'] },
        { whereNotNull: ['hasTestnet' as const] },
        { whereNull: ['hasTestnet' as const] },
      ]
      for (const query of queries) {
        const full = { ...everything, select, ...query }
        expect(shared.getProjects(full)).toEqual(plain.getProjects(full))
      }
    })

    // One caller sorting a shared list in place would reorder it on every page
    // until a restart. Writing at each depth has to throw instead.
    it('refuses changes to shared values, and allows them without sharing', () => {
      const query = { ...everything, id: 'a', select: [...everything.select] }
      const milestones = shared.getProject(query)?.milestones ?? []

      expect(() => milestones.pop()).toThrow(TypeError)
      expect(Object.isFrozen(milestones[0])).toEqual(true)
      expect(Object.isFrozen(plain.getProject(query)?.milestones)).toEqual(
        false,
      )
    })
  })
})
