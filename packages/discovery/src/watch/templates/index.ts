import type { WatchTemplate } from '../WatchTemplate'
import { chromeWebStore } from './chromeWebStore'
import { githubDirectory } from './githubDirectory'
import { githubOrgRepos } from './githubOrgRepos'
import { githubReleases } from './githubReleases'
import { httpResource } from './httpResource'
import { npmPackage } from './npmPackage'

// Keyed by the name watch.jsonc refers to, which must equal the template's own.
export const WATCH_TEMPLATES: Record<string, WatchTemplate> = {
  chromeWebStore,
  githubDirectory,
  githubOrgRepos,
  githubReleases,
  httpResource,
  npmPackage,
}
