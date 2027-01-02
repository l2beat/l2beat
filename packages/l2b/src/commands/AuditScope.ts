import type { ProjectAuditCoverage, ProjectAuditScope } from '@l2beat/config'
import { getDiscoveryPaths } from '@l2beat/discovery'
import { toPrettyJson } from '@l2beat/shared-pure'
import chalk from 'chalk'
import { execFileSync } from 'child_process'
import {
  boolean,
  command,
  flag,
  option,
  optional,
  positional,
  string,
} from 'cmd-ts'
import { existsSync, readFileSync, writeFileSync } from 'fs'
import path from 'path'
import { parseAuditIndex } from '../implementations/audit-coverage/AuditIndex'
import { parseAuditObjects } from '../implementations/audit-coverage/AuditObjects'
import { readAuditDataset } from '../implementations/audit-coverage/auditDataset'
import { deployedSourceFromDiscovery } from '../implementations/audit-coverage/deployedSource'
import {
  type AuditScopeHistoryOptions,
  auditScopeOfProject,
  coveredLines,
} from '../implementations/audit-coverage/scope/auditScopeOfProject'
import {
  DEFAULT_GIT_CACHE,
  GitRepos,
} from '../implementations/audit-coverage/scope/GitRepos'
import { unitsNotUpstream } from '../implementations/audit-coverage/upstreamLibraries'
import { getVerifierAddresses } from '../implementations/audit-coverage/verifiers'
import { createCliLogger } from '../implementations/common/CliLogger'
import { getLaunch } from './AuditCoverage'

const DEFAULT_DATASET = 'https://github.com/sergeyshemyakov/audit-dataset'

export const AuditScope = command({
  name: 'audit-scope',
  description:
    'Builds the scope graph of each audit report of a project and covers its deployed code under the strict and the relaxed reading. See docs/superpowers/specs/2026-11-17-audit-scope-explicitness-design.md.',
  args: {
    project: positional({ type: string, displayName: 'project' }),
    dataset: option({
      type: string,
      long: 'dataset',
      description: 'path to a checkout of the audit dataset',
    }),
    github: option({
      type: optional(string),
      long: 'github',
      description: `repository the checkout is of, defaults to ${DEFAULT_DATASET}`,
    }),
    cache: option({
      type: optional(string),
      long: 'cache',
      description:
        'where audited repositories are cloned, defaults to ~/.cache/l2b-audit-scope',
    }),
    output: option({
      type: optional(string),
      long: 'output',
      short: 'o',
      description: 'defaults to audit-scope.json in the project directory',
    }),
    history: flag({
      type: boolean,
      long: 'history',
      description:
        "also cover the perimeter at every point of its history under both readings, without library code, and warn about library code its own repository does not have; needs the project's audit-coverage.json and the built packages/config",
    }),
  },
  handler: async (args) => {
    const cli = createCliLogger({ output: process.stdout, quiet: false })
    const loading = cli.status()
    loading.update('Reading audit index and objects')
    const commit = execFileSync(
      'git',
      ['-C', args.dataset, 'rev-parse', 'HEAD'],
      { encoding: 'utf8' },
    ).trim()
    const files = readAuditDataset(
      args.github ?? DEFAULT_DATASET,
      path.join(args.dataset, 'audit-index.json'),
      path.join(args.dataset, 'audit-objects.json.zst'),
      commit,
    )
    const index = parseAuditIndex(JSON.parse(files.index))
    const objects = parseAuditObjects(files.objects, index)
    const warnings: string[] = []
    const projectDir = path.join(getDiscoveryPaths().discovery, args.project)
    let historyOptions: AuditScopeHistoryOptions | undefined
    if (args.history) {
      const coveragePath = path.join(projectDir, 'audit-coverage.json')
      if (!existsSync(coveragePath)) {
        throw new Error(
          `--history needs ${coveragePath}: run l2b audit-coverage first`,
        )
      }
      const coverage = JSON.parse(
        readFileSync(coveragePath, 'utf8'),
      ) as ProjectAuditCoverage
      // The last point of a history is the scope's units over this coverage.
      // From another dataset commit, the two would not describe the same
      // audited code.
      if (coverage.dataset.commit !== commit) {
        throw new Error(
          `audit-coverage.json is of dataset commit ${coverage.dataset.commit}, the checkout is at ${commit}: regenerate the coverage first`,
        )
      }
      if (coverage.libraryUnits === undefined) {
        throw new Error(
          'audit-coverage.json has no libraryUnits: regenerate the coverage first',
        )
      }
      const libraryRepos = new GitRepos(
        path.join(args.cache ?? DEFAULT_GIT_CACHE, 'libraries'),
      )
      historyOptions = {
        coverage,
        notUpstream: (units) => {
          try {
            return unitsNotUpstream(units, libraryRepos)
          } catch (error) {
            // The check only warns, so it never costs a finished run.
            warnings.push(`Library code was not checked: ${error}`)
            return []
          }
        },
        launch: (await getLaunch(args.project))?.timestamp,
        verifiers: await getVerifierAddresses(),
        log: {
          progress: (point, count, status) =>
            loading.update(`[${point + 1}/${count}] ${status}`),
          warn: (message) => warnings.push(message),
        },
      }
    }
    const scope = await auditScopeOfProject(
      args.project,
      {
        index,
        objects,
        dataset: { repository: files.repository, commit },
        datasetDir: args.dataset,
        repos: new GitRepos(args.cache),
      },
      deployedSourceFromDiscovery(),
      {
        status: (message) => loading.update(message),
        warn: (message) => warnings.push(message),
      },
      historyOptions,
    )
    loading.done(`Scoped ${Object.keys(scope.reports).length} reports`)
    for (const warning of warnings) {
      cli.log(chalk.yellow(`Warning: ${warning}`))
    }
    for (const line of describe(scope)) {
      cli.log(line)
    }
    const output = args.output ?? path.join(projectDir, 'audit-scope.json')
    writeFileSync(output, toPrettyJson(scope))
    cli.log(`Wrote ${output}`)
  },
})

function describe(scope: ProjectAuditScope): string[] {
  const lines: string[] = []
  for (const [id, report] of Object.entries(scope.reports)) {
    if (report.status !== 'graph') {
      lines.push(`${id}: no graph (${report.status})`)
      continue
    }
    for (const snapshot of report.snapshots) {
      const { own, external } = snapshot.explicitness
      const unavailable = snapshot.nodes.filter(
        (node) => node.state === 'unavailable',
      ).length
      lines.push(
        `${id} ${snapshot.repository}@${snapshot.commit.slice(0, 8)}: own ${own.named}/${own.total}, external ${external.named}/${external.total} named; ${snapshot.edges.length} edges, ${snapshot.interfaces} interfaces, ${unavailable} unavailable (unlisted: ${report.unlisted})`,
      )
    }
  }
  for (const reading of ['strict', 'relaxed'] as const) {
    const { total, covered } = coveredLines(scope, reading)
    const percent = total === 0 ? 0 : (100 * covered) / total
    lines.push(
      `${reading}: ${percent.toFixed(1)}% of ${total} lines in distinct units match audited code`,
    )
  }
  if (scope.history !== undefined) {
    for (const mode of ['protocolOnly', 'relaxed', 'withLibs'] as const) {
      const points = scope.history[mode].points
      const last = points.at(-1)
      lines.push(
        `${mode} history: ${points.length} points, ${last ? last.lines.total - last.lines.covered : 0} of ${last?.lines.total ?? 0} lines uncovered at the present`,
      )
    }
  }
  return lines
}
