import type { Logger } from '@l2beat/backend-tools'
import { ProjectService } from '@l2beat/config'
import type { Database } from '@l2beat/database'
import type { ConfigReader, ConfigRegistry } from '@l2beat/discovery'
import type { ClassifiedWatch } from '../../watch-monitor/api/WatchMonitorController'
import {
  type DashboardProject,
  getDashboardProjects,
} from './props/getDashboardProjects'
import {
  renderDashboardMarkdown,
  renderProjectMarkdown,
} from './view/DashboardMarkdown'
import {
  type DashboardDeployment,
  renderDashboardPage,
} from './view/DashboardPage'
import type { GroupingProjectConfig } from './view/groupProjects'
import type { WatchSectionData } from './view/WatchSection'

export interface PublicWatchSource {
  getPublicWatchStatuses(): Promise<ClassifiedWatch[]>
}

export class UpdateMonitorController {
  private readonly onDiskConfigs: ConfigRegistry[] = []
  private projectConfigs: GroupingProjectConfig[] | undefined

  constructor(
    private readonly db: Database,
    private readonly configReader: ConfigReader,
    private readonly projectService: ProjectService,
    deployment: DashboardDeployment,
    // Undefined when the WatchMonitor module is disabled.
    private readonly watchSource: PublicWatchSource | undefined,
    private readonly logger: Logger,
  ) {
    this.deployment = deployment
    this.onDiskConfigs = this.configReader
      .readAllDiscoveredProjects()
      .map((project) => this.configReader.readConfig(project))
  }

  private readonly deployment: DashboardDeployment

  async getDiscoveryDashboard(selectedEmoji?: string): Promise<string> {
    const { projects, projectConfigs, projectsWithHighSeverityChanges } =
      await this.getDiscoveryDashboardData()
    const watches = await this.getWatchSectionData()
    return renderDashboardPage(
      projects,
      projectConfigs,
      projectsWithHighSeverityChanges,
      this.deployment,
      watches,
      selectedEmoji,
    )
  }

  // A watch failure must not take down the project groups the page exists for.
  private async getWatchSectionData(): Promise<WatchSectionData | undefined> {
    if (this.watchSource === undefined) {
      return undefined
    }
    try {
      return await this.watchSource.getPublicWatchStatuses()
    } catch (error) {
      this.logger.error('Failed to load watch statuses', error)
      return 'unavailable'
    }
  }

  async getDiscoveryDashboardMarkdown(selectedEmoji?: string): Promise<string> {
    const { projects, projectConfigs, projectsWithHighSeverityChanges } =
      await this.getDiscoveryDashboardData()
    return renderDashboardMarkdown(
      projects,
      projectConfigs,
      projectsWithHighSeverityChanges,
      selectedEmoji,
    )
  }

  async getProjectMarkdown(projectName: string): Promise<string | null> {
    const config = this.onDiskConfigs.find(
      (config) => config.name === projectName && !config.archived,
    )
    if (!config) {
      return null
    }
    const [project] = await getDashboardProjects(
      [config],
      this.configReader,
      this.db,
      this.projectService,
    )
    const highSeverityProjects = await this.getHighSeverityProjects()
    return renderProjectMarkdown(project, highSeverityProjects.has(projectName))
  }

  async getUpdates() {
    const entries = await this.db.updateMessage.getAll()

    return entries.map((entry) => ({
      ...entry,
      timestamp: entry.timestamp,
    }))
  }

  private async getProjectConfigs() {
    if (this.projectConfigs) return this.projectConfigs

    const ps = new ProjectService()
    this.projectConfigs = await ps.getProjects({
      optional: [
        'scalingInfo',
        'daLayer',
        'privacyInfo',
        'defiInfo',
        'interopConfig',
      ],
    })

    return this.projectConfigs
  }

  private async getDiscoveryDashboardData(): Promise<{
    projects: DashboardProject[]
    projectConfigs: GroupingProjectConfig[]
    projectsWithHighSeverityChanges: Set<string>
  }> {
    const projects: DashboardProject[] = await getDashboardProjects(
      this.onDiskConfigs.filter((config) => !config.archived),
      this.configReader,
      this.db,
      this.projectService,
    )

    const projectConfigs = await this.getProjectConfigs()
    const projectsWithHighSeverityChanges = await this.getHighSeverityProjects()

    return { projects, projectConfigs, projectsWithHighSeverityChanges }
  }

  private async getHighSeverityProjects(): Promise<Set<string>> {
    const diffs = await this.db.updateDiff.getAll()
    return new Set(diffs.map((diff) => diff.projectId))
  }
}
