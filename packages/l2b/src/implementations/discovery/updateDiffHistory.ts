/*
  This file is a quick prototype and will be refactored if it's proven useful.

  Do not INCLUDE this file - it immediately runs `updateDiffHistoryFile()`
*/

import type { Logger } from '@l2beat/backend-tools'
import {
  type AllProviders,
  addReferencedDiscoveries,
  ConfigReader,
  clusterEntries,
  combinePermissionsIntoDiscovery,
  DiffHistoryParser,
  type DiscoveryDiff,
  type DiscoveryOutput,
  DiscoveryRegistry,
  diffDiscovery,
  discoveryDiffToMarkdown,
  entriesForDiffPair,
  getDiscoveryPaths,
  modelPermissions,
  TemplateService,
} from '@l2beat/discovery'
import { hashJson } from '@l2beat/shared'
import {
  assert,
  formatAsciiBorder,
  type UnixTime,
  withoutUndefinedKeys,
} from '@l2beat/shared-pure'
import chalk from 'chalk'
import { execSync } from 'child_process'
import { existsSync, readFileSync, statSync, writeFileSync } from 'fs'
import { rm } from 'fs/promises'
import path, { relative } from 'path'
import { getPlainLogger } from '../common/getPlainLogger'
import {
  getFileVersionOnMainBranch,
  getGitUser,
  shellQuote,
} from '../common/git'
import { updateDiffHistoryHash } from './hashing'
import { rediscoverStructureOnBlock } from './rediscoverStructureOnBlock'

const FIRST_SECTION_PREFIX = '# Diff at'

export function assertProjectCanUpdateDiffHistory(
  projectName: string,
  configReader: ConfigReader,
  logger: Logger = getPlainLogger(),
): void {
  const discoveryFolder =
    '.' +
    path.sep +
    relative(process.cwd(), configReader.getProjectPath(projectName))
  const diffHistoryPath = `${discoveryFolder}/diffHistory.md`
  if (!existsSync(diffHistoryPath) || !statSync(diffHistoryPath).isFile()) {
    return
  }
  const { content: historyFileFromMainBranch } = getFileVersionOnMainBranch(
    diffHistoryPath,
    logger,
  )
  const diskDiffHistory = readFileSync(diffHistoryPath, 'utf-8')
  assertNoUnmergedWatchEntry(
    diffHistoryPath,
    diskDiffHistory,
    historyFileFromMainBranch,
  )
}

/**
 * The discovery on the block of main's discovered.json, with the current
 * configs, that `updateDiffHistory` compares against. It reads other blocks
 * than the discovery it follows, so it can run while that one runs.
 */
export interface PreviousDiscovery {
  timestamp: UnixTime
  structure: Promise<DiscoveryOutput>
  /** Main's discovery as read when this one started, read only once. */
  mainBranch: MainBranchDiscovery
}

interface MainBranchDiscovery {
  discoveryFolder: string
  discoveryFromMainBranch: DiscoveryOutput | undefined
  mainBranchHash: string
}

/**
 * Runs `work`, and when it fails, waits for the previous discovery before
 * rethrowing. Nothing else owns it, and it would otherwise keep using the
 * RPC and writing into the project's folder while what comes next runs.
 */
export async function settlePreviousDiscoveryOnFailure<T>(
  previousDiscovery: PreviousDiscovery | undefined,
  work: () => Promise<T>,
): Promise<T> {
  try {
    return await work()
  } catch (error) {
    await previousDiscovery?.structure.catch(() => undefined)
    throw error
  }
}

/**
 * Starts the previous discovery that `updateDiffHistory` will need after a
 * discovery at `currentTimestamp`, or returns undefined when it will need
 * none.
 */
export function startPreviousDiscovery(
  projectName: string,
  currentTimestamp: UnixTime,
  overwriteCache: boolean,
  configReader: ConfigReader,
  logger: Logger,
  sharedProviders: AllProviders,
): PreviousDiscovery | undefined {
  const mainBranch = readDiscoveryFromMainBranch(
    configReader,
    projectName,
    logger,
  )
  const { discoveryFromMainBranch } = mainBranch
  if (discoveryFromMainBranch === undefined) {
    return undefined
  }
  if (discoveryFromMainBranch.timestamp >= currentTimestamp) {
    return undefined
  }
  const timestamp = discoveryFromMainBranch.timestamp
  const structure = rediscoverStructureOnBlock(
    projectName,
    { timestamp },
    saveSourcesRequested(),
    overwriteCache,
    logger,
    sharedProviders,
  )
  // A failure surfaces where `updateDiffHistory` awaits it. Until then it
  // must not end the process as an unhandled rejection.
  structure.catch(() => undefined)
  return { timestamp, structure, mainBranch }
}

export async function updateDiffHistory(
  projectName: string,
  description?: string,
  overwriteCache = false,
  logger: Logger = getPlainLogger(),
  previousDiscovery?: PreviousDiscovery,
) {
  const paths = getDiscoveryPaths()
  const configReader = new ConfigReader(paths.discovery)
  await updateDiffHistoryForChain(
    configReader,
    projectName,
    description,
    overwriteCache,
    logger,
    previousDiscovery,
  )
}

function readDiscoveryFromMainBranch(
  configReader: ConfigReader,
  projectName: string,
  logger: Logger,
): MainBranchDiscovery {
  const discoveryFolder =
    '.' +
    path.sep +
    relative(process.cwd(), configReader.getProjectPath(projectName))

  const { content: discoveryJsonFromMainBranch, mainBranchHash } =
    getFileVersionOnMainBranch(`${discoveryFolder}/discovered.json`, logger)
  const discoveryFromMainBranch =
    discoveryJsonFromMainBranch === ''
      ? undefined
      : (JSON.parse(discoveryJsonFromMainBranch) as DiscoveryOutput)
  return { discoveryFolder, discoveryFromMainBranch, mainBranchHash }
}

function saveSourcesRequested(): boolean {
  return process.argv.some((a) => a === '--save-sources')
}

export async function updateDiffHistoryForChain(
  configReader: ConfigReader,
  projectName: string,
  description?: string,
  overwriteCache = false,
  logger: Logger = getPlainLogger(),
  previousDiscovery?: PreviousDiscovery,
) {
  // Get discovered.json from main branch and compare to current
  logger.info(`Updating diffHistory for: ${projectName}`)
  const curDiscovery = configReader.readDiscovery(projectName)
  const { discoveryFolder, discoveryFromMainBranch, mainBranchHash } =
    previousDiscovery?.mainBranch ??
    readDiscoveryFromMainBranch(configReader, projectName, logger)

  const saveSources = saveSourcesRequested()

  let diff: DiscoveryDiff[] = []
  let codeDiff
  let configRelatedDiff

  // TODO(radomski): Use timestamp after the merge
  if ((discoveryFromMainBranch?.timestamp ?? 0) > curDiscovery.timestamp) {
    throw new Error(
      `Main branch discovery timestamp (${discoveryFromMainBranch?.timestamp}) is higher than current discovery timestamp (${curDiscovery.timestamp})`,
    )
  }

  // TODO(radomski): Use timestamp after the merge
  if ((discoveryFromMainBranch?.timestamp ?? 0) < curDiscovery.timestamp) {
    const rerun = await performDiscoveryOnPreviousBlockButWithCurrentConfigs(
      discoveryFolder,
      discoveryFromMainBranch,
      projectName,
      saveSources,
      overwriteCache,
      configReader,
      logger,
      previousDiscovery,
    )
    codeDiff = rerun.codeDiff

    diff = diffDiscovery(
      ...entriesForDiffPair(rerun.prevDiscovery, curDiscovery),
    )
    configRelatedDiff = diffDiscovery(
      ...entriesForDiffPair(discoveryFromMainBranch, rerun.prevDiscovery),
    )
  } else {
    assert(
      previousDiscovery === undefined,
      'A previous discovery was started for a diff that needs none',
    )
    logger.info(
      'Discovery was run on the same block as main branch, skipping rerun.',
    )
    configRelatedDiff = diffDiscovery(
      ...entriesForDiffPair(discoveryFromMainBranch, curDiscovery),
    )
  }

  removeIgnoredFields(configRelatedDiff)
  configRelatedDiff = filterOutEmptyDiffs(configRelatedDiff)

  const diffHistoryPath = `${discoveryFolder}/diffHistory.md`
  const { content: historyFileFromMainBranch } = getFileVersionOnMainBranch(
    diffHistoryPath,
    logger,
  )

  let previousDescription = undefined
  let previousId = undefined
  const diffHistoryExists =
    existsSync(diffHistoryPath) && statSync(diffHistoryPath).isFile()
  if (diffHistoryExists) {
    const diskDiffHistory = readFileSync(diffHistoryPath, 'utf-8')
    assertNoUnmergedWatchEntry(
      diffHistoryPath,
      diskDiffHistory,
      historyFileFromMainBranch,
    )
    const unmerged = findUnmergedEntry(
      diffHistoryPath,
      diskDiffHistory,
      historyFileFromMainBranch,
      logger,
    )
    previousDescription = unmerged.description
    previousId = unmerged.id
  }

  const anyDiffs = diff.length > 0 || configRelatedDiff.length > 0
  if (!diffHistoryExists || anyDiffs) {
    const newHistoryEntry = generateDiffHistoryMarkdown(
      discoveryFromMainBranch?.timestamp,
      curDiscovery.timestamp,
      diff,
      configRelatedDiff,
      mainBranchHash,
      logger,
      codeDiff,
      description ?? previousDescription,
      previousId,
    )

    const diffHistory =
      historyFileFromMainBranch === ''
        ? newHistoryEntry
        : newHistoryEntry.concat('\n' + historyFileFromMainBranch)

    writeFileSync(diffHistoryPath, diffHistory)
  } else {
    logger.info('No changes found.')
    await revertDiffHistory(diffHistoryPath, historyFileFromMainBranch)
  }

  const diffHistoryExistsAfterRevert =
    existsSync(diffHistoryPath) && statSync(diffHistoryPath).isFile()
  if (diffHistoryExistsAfterRevert) {
    updateDiffHistoryHash(configReader, diffHistoryPath, projectName)
  }
}

function removeIgnoredFields(diffs: DiscoveryDiff[]) {
  const ignoredFields = [
    'derivedName',
    'implementationNames', // we don't want changes to derivedName or implementationNames to trigger diff
  ]
  for (const diff of diffs) {
    diff.diff = diff.diff?.filter(
      (d) => d.key === undefined || !ignoredFields.includes(d.key),
    )
  }
}

function filterOutEmptyDiffs(diffs: DiscoveryDiff[]): DiscoveryDiff[] {
  return diffs.filter(
    (d) => d.type !== undefined || (d.diff !== undefined && d.diff.length > 0),
  )
}

export async function revertDiffHistory(
  diffHistoryPath: string,
  historyFileFromMainBranch: string,
) {
  if (historyFileFromMainBranch.trim() !== '') {
    writeFileSync(diffHistoryPath, historyFileFromMainBranch)
  } else {
    await rm(diffHistoryPath, { force: true })
  }
}

async function performDiscoveryOnPreviousBlockButWithCurrentConfigs(
  discoveryFolder: string,
  discoveryFromMainBranch: DiscoveryOutput | undefined,
  projectName: string,
  saveSources: boolean,
  overwriteCache: boolean,
  configReader: ConfigReader,
  logger: Logger,
  previousDiscovery: PreviousDiscovery | undefined,
) {
  if (discoveryFromMainBranch === undefined) {
    assert(
      previousDiscovery === undefined,
      'A previous discovery was started without one on main',
    )
    logger.info(`No previous discovery found for ${projectName}`)
    return { prevDiscovery: undefined, codeDiff: undefined }
  }

  const discoveries = new DiscoveryRegistry()
  // We rediscover on the past block number, but with current configs and dependencies
  const prevStructure = await previousStructure(
    projectName,
    discoveryFromMainBranch.timestamp,
    saveSources,
    overwriteCache,
    logger,
    previousDiscovery,
  )
  discoveries.set(prevStructure.name, prevStructure)
  // Without this the previous model spans one project while the current one
  // spans the whole cluster, and every cross-project permission reads as newly
  // added on the next timestamped discovery.
  addReferencedDiscoveries(discoveries, projectName, configReader, logger)

  const discoveryPaths = getDiscoveryPaths()
  const templateService = new TemplateService(discoveryPaths.discovery)
  const permissionsOutput = await modelPermissions(
    projectName,
    discoveries,
    configReader,
    templateService,
    discoveryPaths,
    { debug: false },
  )

  const targetDiscovery = discoveries.get(projectName)
  combinePermissionsIntoDiscovery(
    targetDiscovery.discoveryOutput,
    permissionsOutput,
    clusterEntries(discoveries),
  )
  const prevDiscovery = withoutUndefinedKeys(targetDiscovery.discoveryOutput)

  // get code diff with main branch
  // (we only diff code for target discovery, not dependencies)
  const flatDiff = compareFolders(
    `${discoveryFolder}/.flat@${discoveryFromMainBranch.timestamp}`,
    `${discoveryFolder}/.flat`,
    logger,
  )

  return { prevDiscovery, codeDiff: flatDiff === '' ? undefined : flatDiff }
}

function previousStructure(
  projectName: string,
  timestamp: UnixTime,
  saveSources: boolean,
  overwriteCache: boolean,
  logger: Logger,
  previousDiscovery: PreviousDiscovery | undefined,
): Promise<DiscoveryOutput> {
  if (previousDiscovery === undefined) {
    return rediscoverStructureOnBlock(
      projectName,
      { timestamp },
      saveSources,
      overwriteCache,
      logger,
    )
  }
  assert(
    previousDiscovery.timestamp === timestamp,
    `The previous discovery started at ${previousDiscovery.timestamp}, main's is at ${timestamp}`,
  )
  return previousDiscovery.structure
}

function compareFolders(path1: string, path2: string, logger: Logger): string {
  try {
    const quoted1 = shellQuote(path1)
    const quoted2 = shellQuote(path2)
    return execSync(
      `git diff --no-index --stat ${quoted1} ${quoted2}`,
    ).toString()
  } catch (error) {
    // When difference is found, git diff returns non-zero exit code
    // so execSync throws and error, which we handle here
    const execSyncError = error as {
      code?: number
      stdout?: Buffer
      stderr?: Buffer
    }
    if (execSyncError.stderr && execSyncError.stderr.toString().trim() !== '') {
      const errorMessage = `Error with git diff: ${execSyncError.stderr.toString()}`
      logger.info(errorMessage)
      return errorMessage
    }
    if (execSyncError.stdout) {
      return execSyncError.stdout.toString().trim()
    }
    return 'Error with git diff: no stderr or stdout found'
  }
}

function generateDiffHistoryMarkdown(
  timestampFromMainBranchDiscovery: number | undefined,
  timestamp: number,
  diffs: DiscoveryDiff[],
  configRelatedDiff: DiscoveryDiff[],
  mainBranchHash: string,
  logger: Logger,
  codeDiff?: string,
  description?: string,
  previousId?: string,
): string {
  const result = []

  const now = new Date().toUTCString()
  result.push(`${FIRST_SECTION_PREFIX} ${now}:`)
  result.push('')
  const id = previousId ?? hashJson([now, 'timestamp', timestamp]).slice(2, 10)
  result.push(`- id: ${id}`)
  const { name, email } = getGitUser(logger)
  result.push(`- author: ${name} (<${email}>)`)
  if (timestampFromMainBranchDiscovery !== undefined) {
    result.push(
      `- comparing to: main@${mainBranchHash} block: ${timestampFromMainBranchDiscovery}`,
    )
  }
  result.push(`- current timestamp: ${timestamp}`)
  result.push('')
  result.push('## Description')
  if (description) {
    result.push('')
    result.push(description.trim())
    result.push('')
  } else {
    result.push('')
    if ((timestampFromMainBranchDiscovery ?? timestamp) !== timestamp) {
      result.push(
        'Provide description of changes. This section will be preserved.',
      )
    } else {
      result.push(
        'Discovery rerun on the same block number with only config-related changes.',
      )
    }
    result.push('')
  }

  if (diffs.length > 0) {
    if (timestampFromMainBranchDiscovery === undefined) {
      result.push('## Initial discovery')
    } else {
      result.push('## Watched changes')
    }
    result.push('')
    result.push(discoveryDiffToMarkdown(diffs))
    result.push('')
  }

  if (codeDiff !== undefined) {
    result.push('## Source code changes')
    result.push('')
    result.push('```diff')
    result.push(codeDiff)
    result.push('```')
    result.push('')
  }

  if (configRelatedDiff.length > 0) {
    assert(timestampFromMainBranchDiscovery !== undefined)
    result.push('## Config/verification related changes')
    result.push('')
    result.push(
      `Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block ${timestampFromMainBranchDiscovery} (main branch discovery), not current.`,
    )
    result.push('')
    result.push(discoveryDiffToMarkdown(configRelatedDiff))
    result.push('')
  }

  return result.join('\n')
}

// `l2b discover` rebuilds diffHistory.md from main, which would drop an
// unmerged offchain watch entry on the same branch. Refuse instead.
export function assertNoUnmergedWatchEntry(
  diffHistoryPath: string,
  diskDiffHistory: string,
  masterDiffHistory: string,
): void {
  const parser = new DiffHistoryParser()
  const mainIds = new Set(parser.parse(masterDiffHistory).map((e) => e.id))
  for (const entry of parser.parse(diskDiffHistory)) {
    if (mainIds.has(entry.id)) {
      continue
    }
    if (entry.sections.some((section) => section.kind === 'offchain-changes')) {
      throw new Error('Unmerged watch entry in diffHistory.md', {
        cause: { diffHistoryPath, id: entry.id },
      })
    }
  }
}

export function findUnmergedEntry(
  diskDiffHistoryPath: string,
  diskDiffHistory: string,
  masterDiffHistory: string,
  logger: Logger,
): { description: string | undefined; id: string | undefined } {
  const lines = findUnmergedLines(
    diskDiffHistoryPath,
    diskDiffHistory,
    masterDiffHistory,
    logger,
  )
  return {
    description: findDescription(lines),
    id: new DiffHistoryParser().parse(lines.join('\n'))[0]?.id,
  }
}

function findUnmergedLines(
  diskDiffHistoryPath: string,
  diskDiffHistory: string,
  masterDiffHistory: string,
  logger: Logger,
): string[] {
  const masterDiffLines = masterDiffHistory.split('\n')
  const latestSectionIndex = masterDiffLines.findIndex((l) =>
    l.startsWith(FIRST_SECTION_PREFIX),
  )
  if (latestSectionIndex >= 0) {
    const lastCommitted = masterDiffLines[latestSectionIndex]
    const diskLines = diskDiffHistory.split('\n')
    const lastCommittedIndex = diskLines.findIndex((l) => l === lastCommitted)
    if (lastCommittedIndex === -1) {
      const errorMessage = formatAsciiBorder([
        'A mismatch has been detected between your local diffHistory.md and the main branch version.',
        '',
        'WHAT HAPPENED?',
        '• Your local diffHistory.md file is outdated or conflicts with the latest version on main.',
        '• This typically occurs when working with an old branch or after merge/rebase conflicts.',
        '',
        'HOW TO FIX IT:',
        '1. Back up any unsaved changes (this action will overwrite your current file).',
        '2. Run this command to synchronize with the main branch:',
        `    [${chalk.green(`git checkout origin/main ${diskDiffHistoryPath}`)}]`,
        '',
        chalk.redBright('CRUCIAL WARNING:'),
        chalk.redBright('• This action will ') +
          chalk.bold.redBright('PERMANENTLY REMOVE') +
          chalk.redBright(' any uncommitted changes in diffHistory.md.'),
        chalk.redBright(
          "• Make sure you've saved or stashed important work before proceeding.",
        ),
      ])

      logger.info(errorMessage)
      throw new Error()
    }
    return diskLines.slice(0, lastCommittedIndex)
  }
  return diskDiffHistory.split('\n')
}

function findDescription(lines: string[]): string | undefined {
  const index = lines.findIndex((l) => l === '## Description')
  if (index < 0) {
    return undefined
  }

  const followingLines = lines.slice(index + 1)
  const lastIndex = followingLines.findIndex((l) => l.startsWith('## '))
  if (lastIndex < 0) {
    return followingLines.join('\n')
  }

  return followingLines.slice(0, lastIndex).join('\n')
}
