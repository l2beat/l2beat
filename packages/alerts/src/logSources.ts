import { existsSync, readdirSync, readFileSync } from 'fs'
import { join } from 'path'
import { REPO_ROOT } from './ruleFiles'

/**
 * The package whose service writes the logs of an index. The test looks for
 * a rule's log messages in that package and in the packages it depends on,
 * and nowhere else: the website's `Request processed` is no proof that the
 * public API still logs one.
 *
 * `null` marks logs written outside this repo (l2beat/rpc, the prices
 * service, the devops daemon's provider usage collector), which the test
 * cannot check.
 */
export const LOG_SOURCES: Record<string, string | null> = {
  'l2beat-production-*': 'backend',
  'l2beat-tvs-production-*': 'backend',
  'l2beat-tvs-production*': 'backend',
  'l2beat-staging*': 'backend',
  'l2beat-tvs-staging-*': 'backend',
  'l2beat-update-monitor-prod-*': 'backend',
  'l2beat-website-prod*': 'frontend',
  'public-api-*': 'public-api',
  'tokens-backend-*': 'token-backend',
  'l2beat-new-rpc*': null,
  'l2beat-rpc-prod*': null,
  'l2beat-rpc-prod-*': null,
  'l2beat-prices-prod-*': null,
  'provider-usage*': null,
}

/**
 * The packages whose code can write to the given indices: each index's
 * service and, through `dependencies`, every workspace package it runs.
 * Folder names under `packages/`.
 */
export function getSourcePackages(indices: string[]): string[] {
  const found = new Set<string>()
  const visit = (folder: string) => {
    if (!found.has(folder)) {
      found.add(folder)
      getWorkspaceDependencies(folder).forEach(visit)
    }
  }
  for (const index of indices) {
    const service = LOG_SOURCES[index]
    if (service != null) {
      visit(service)
    }
  }
  return [...found].sort()
}

function getWorkspaceDependencies(folder: string): string[] {
  const { dependencies = {} } = readPackageJson(folder)
  return Object.keys(dependencies).flatMap((name) => {
    const dependency = getFolders().get(name)
    return dependency === undefined ? [] : [dependency]
  })
}

/** Package name to its folder, as `@l2beat/shared` to `shared`. */
let folders: Map<string, string> | undefined
function getFolders(): Map<string, string> {
  folders ??= new Map(
    readdirSync(join(REPO_ROOT, 'packages'), { withFileTypes: true })
      .filter((x) => x.isDirectory())
      // A package removed from the repo can leave its ignored files behind
      .filter((x) => existsSync(packageJsonPath(x.name)))
      .map((x) => [readPackageJson(x.name).name ?? x.name, x.name]),
  )
  return folders
}

function readPackageJson(folder: string): {
  name?: string
  dependencies?: Record<string, string>
} {
  return JSON.parse(readFileSync(packageJsonPath(folder), 'utf8'))
}

function packageJsonPath(folder: string): string {
  return join(REPO_ROOT, 'packages', folder, 'package.json')
}
