import { Logger } from '@l2beat/backend-tools'
import type { ProjectService } from '@l2beat/config'
import type { Database } from '@l2beat/database'
import type {
  ConfigReader,
  ConfigRegistry,
  DiscoveryOutput,
} from '@l2beat/discovery'
import { ChainSpecificAddress, ProjectId } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { UpdateMonitorController } from './UpdateMonitorController'

describe(UpdateMonitorController.name, () => {
  describe(UpdateMonitorController.prototype.getDiscoveryDashboard.name, () => {
    // Methodology: no discovered projects, so the page holds only the watch
    // section; the failing source stands in for a broken watch file or query.
    it('still renders the dashboard when loading watches throws', async () => {
      const controller = new UpdateMonitorController(
        mockObject<Database>({
          updateDiff: mockObject<Database['updateDiff']>({
            getAll: mockFn().resolvesTo([]),
          }),
        }),
        mockObject<ConfigReader>({
          readAllDiscoveredProjects: mockFn().returns([]),
        }),
        mockObject<ProjectService>(),
        { startedAt: '2026-12-02T00:00:00.000Z' },
        {
          getPublicWatchStatuses: mockFn().rejectsWith(
            new Error('Invalid watch.jsonc'),
          ),
        },
        Logger.SILENT,
      )

      const html = await controller.getDiscoveryDashboard()

      expect(html.includes('Watch status unavailable')).toEqual(true)
    })
  })

  describe(UpdateMonitorController.prototype.getProjectMarkdown.name, () => {
    it('reads the stored discovery of the requested project only', async () => {
      const { controller, readDiscovery, findLatest } = setup({
        projects: ['aave', 'base', 'celo'],
      })

      const markdown = await controller.getProjectMarkdown('base')

      expect(markdown?.startsWith('# base\n')).toEqual(true)
      expect(readDiscovery.calls.map((c) => c.args)).toEqual([['base']])
      expect(findLatest.calls.map((c) => c.args)).toEqual([['base']])
    })

    it('marks high severity only for the project that has it', async () => {
      const { controller } = setup({
        projects: ['aave', 'base'],
        highSeverity: ['base'],
      })

      const base = await controller.getProjectMarkdown('base')
      const aave = await controller.getProjectMarkdown('aave')

      expect(base?.includes('- **High severity**: Yes')).toEqual(true)
      expect(aave?.includes('- **High severity**: No')).toEqual(true)
    })

    // Methodology: every project has one contract that its stored discovery
    // lacks, so each has a change and could trigger a tracked txs lookup.
    it('looks up tracked txs of the requested project only', async () => {
      const { controller, getProject } = setup({
        projects: ['aave', 'base'],
        newContract: ChainSpecificAddress.random(),
      })

      const markdown = await controller.getProjectMarkdown('base')

      expect(markdown?.includes('- **Status**: Changes detected')).toEqual(true)
      expect(getProject).toHaveBeenOnlyCalledWith({
        id: ProjectId('base'),
        select: ['trackedTxsConfig'],
      })
    })

    it('returns null for unknown and archived projects without database reads', async () => {
      const { controller, findLatest, getAll } = setup({
        projects: ['aave', 'base'],
        archived: ['base'],
      })

      expect(await controller.getProjectMarkdown('unknown')).toEqual(null)
      expect(await controller.getProjectMarkdown('base')).toEqual(null)
      expect(findLatest).not.toHaveBeenCalled()
      expect(getAll).not.toHaveBeenCalled()
    })
  })
})

function setup(options: {
  projects: string[]
  archived?: string[]
  highSeverity?: string[]
  newContract?: ChainSpecificAddress
}) {
  const { newContract } = options
  const readDiscovery = mockFn((name: string) =>
    mockObject<DiscoveryOutput>({
      name,
      entries: newContract ? [{ type: 'Contract', address: newContract }] : [],
      permissions: undefined,
    }),
  )
  const findLatest = mockFn().resolvesTo(
    newContract ? { discovery: { entries: [] } } : undefined,
  )
  const getProject = mockFn().resolvesTo(undefined)
  const getAll = mockFn().resolvesTo(
    (options.highSeverity ?? []).map((projectId) => ({ projectId })),
  )
  const controller = new UpdateMonitorController(
    mockObject<Database>({
      updateMonitor: mockObject<Database['updateMonitor']>({ findLatest }),
      updateDiff: mockObject<Database['updateDiff']>({ getAll }),
    }),
    mockObject<ConfigReader>({
      readAllDiscoveredProjects: mockFn().returns(options.projects),
      readConfig: (name: string) =>
        mockObject<ConfigRegistry>({
          name,
          archived: options.archived?.includes(name) ?? false,
        }),
      readDiscovery,
    }),
    mockObject<ProjectService>({ getProject }),
    { startedAt: '2026-12-02T00:00:00.000Z' },
    undefined,
    Logger.SILENT,
  )
  return { controller, readDiscovery, findLatest, getAll, getProject }
}
