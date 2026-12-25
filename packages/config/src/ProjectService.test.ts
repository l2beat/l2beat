import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { unlinkSync } from 'fs'
import { ProjectDatabase } from './ProjectDatabase'
import { type Project, ProjectService } from './ProjectService'
import type { BaseProject, Milestone, ProjectScalingInfo } from './types'

describe(ProjectService.name, () => {
  const projects: BaseProject[] = [
    {
      id: ProjectId('foo'),
      slug: 'foochain',
      name: 'Foo Chain',
      shortName: undefined,
      addedAt: 0,
      scalingInfo: {} as ProjectScalingInfo,
      archivedAt: UnixTime(1112470620),
    },
    {
      id: ProjectId('bar'),
      slug: 'barnetwork',
      name: 'Bar Network',
      shortName: 'Bar',
      addedAt: 0,
      scalingInfo: {} as ProjectScalingInfo,
    },
  ]

  let db: ProjectDatabase
  const TEMP_PATH = '/tmp/projectdb.sqlite'
  before(() => {
    try {
      unlinkSync(TEMP_PATH)
    } catch {}

    db = new ProjectDatabase(TEMP_PATH)
    db.init()
    for (const project of projects) {
      db.saveProject(project)
    }
  })
  after(() => {
    unlinkSync(TEMP_PATH)
  })

  it('selects a single project by id', async () => {
    const ps = new ProjectService(TEMP_PATH)
    const result = await ps.getProject({
      id: ProjectId('foo'),
    })
    expect(result).toEqual({
      id: ProjectId('foo'),
      slug: 'foochain',
      name: 'Foo Chain',
      shortName: undefined,
      addedAt: 0,
    })
  })

  it('returns undefined for non-existent project', async () => {
    const ps = new ProjectService(TEMP_PATH)
    const result = await ps.getProject({
      id: ProjectId('baz'),
    })
    expect(result).toEqual(undefined)
  })

  it('rejects instead of throwing for an invalid query', async () => {
    const ps = new ProjectService(TEMP_PATH)
    await expect(ps.getProject({})).toBeRejectedWith(
      'Please provide id or slug',
    )
  })

  it('returns selected items', async () => {
    const ps = new ProjectService(TEMP_PATH)
    const result = await ps.getProject({
      id: ProjectId('foo'),
      select: ['scalingInfo'],
      optional: ['archivedAt'],
    })
    expect(result).toEqual({
      id: ProjectId('foo'),
      slug: 'foochain',
      name: 'Foo Chain',
      shortName: undefined,
      addedAt: 0,
      scalingInfo: {} as ProjectScalingInfo,
      archivedAt: UnixTime(1112470620),
    })
  })

  it('returns multiple projects', async () => {
    const ps = new ProjectService(TEMP_PATH)
    const result = await ps.getProjects({
      select: ['scalingInfo'],
      optional: ['archivedAt'],
    })
    expect(result).toEqual([
      {
        id: ProjectId('foo'),
        slug: 'foochain',
        name: 'Foo Chain',
        shortName: undefined,
        addedAt: 0,
        scalingInfo: {} as ProjectScalingInfo,
        archivedAt: UnixTime(1112470620),
      },
      {
        id: ProjectId('bar'),
        slug: 'barnetwork',
        name: 'Bar Network',
        shortName: 'Bar',
        addedAt: 0,
        scalingInfo: {} as ProjectScalingInfo,
        archivedAt: undefined,
      },
    ])
  })

  // The website shares frozen config between requests, so a write fails the
  // request. `pnpm typecheck` fails here if one of these writes ever compiles.
  it('does not let projects be changed, at compile time', () => {
    const change = (project: Project<'display', 'milestones'>) => {
      // @ts-expect-error sorts the shared list
      project.milestones?.sort()
      // @ts-expect-error adds to the shared list
      project.display.badges.push(...project.display.badges)
      // @ts-expect-error replaces a shared item
      project.display.badges[0] = project.display.badges[1]
      // @ts-expect-error writes to a shared object
      project.display.description = ''

      const plain: Milestone[] = project.milestones ?? []
      return [...plain].sort()
    }
    expect(change).toBeA(Function)
  })
})
