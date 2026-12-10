import { Logger } from '@l2beat/backend-tools'
import type { ProjectService } from '@l2beat/config'
import type { Database } from '@l2beat/database'
import type { ConfigReader } from '@l2beat/discovery'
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
})
