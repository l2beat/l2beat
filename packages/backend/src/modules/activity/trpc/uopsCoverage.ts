import type {
  CountedUopsRecord,
  Database,
  UnreadUopsFirstSeen,
  UnreadUopsKind,
  UnreadUopsRecord,
} from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import chunk from 'lodash/chunk'
import type { ActivityConfigProject } from '../../../config/Config'
import {
  getBatchingSignature,
  isListedContract,
} from '../services/uops/batchingMethods'
import { hasRule, readsNow } from '../services/uops/RpcUopsAnalyzer'
import { analyzeUnreadCall, type UnreadCallAnalysis } from './analyzeUnreadCall'
import type { SignatureDatabase } from './SignatureDatabase'

/** Complete UTC days, so a day still being counted does not skew shares */
export const UOPS_COVERAGE_DAYS = 7

const LOOKUPS_AT_ONCE = 10

export interface UopsCoverageRow {
  chain: string
  /** The project whose activity counts the chain */
  projectId: string | undefined
  kind: UnreadUopsKind
  /** The contract called, for kind "contract" */
  contract: string
  /**
   * For kind "account": a rule reads the selector but failed on these calls,
   * so it is that rule that needs fixing, as the counter uses only the first
   */
  ruleExists: boolean
  selector: string
  /** Calls counted as one over the days: user operations or transactions */
  count: number
  /**
   * For kind "contract": the user operations the counter would add, as each
   * batch counted as one although it held more. 0 for kind "account"
   */
  missed: number
  /**
   * Of the user operations counted on the chain over the same days: the user
   * operations sent to the method (account), or those missed (contract)
   */
  share: number | undefined
  /** See isWorthFixing */
  worthFixing: boolean
  firstSeen: UnixTime
  lastSeen: UnixTime
  /** From the last day it was seen with calldata, or the last day */
  example: {
    txHash: string
    blockNumber: number
    /** The smart account the user operation called, for kind "account" */
    account: string | null
    calldata: string | null
    /** On the chain's block explorer */
    url: string | undefined
  }
}

export interface UopsCoverageAnalyzedRow extends UopsCoverageRow {
  analysis: UnreadCallAnalysis & {
    /** Why there is no analysis */
    missing?:
      | 'no example calldata'
      | 'signature lookup failed'
      | 'too rare to analyse'
      | 'a rule reads it'
  }
}

export interface UopsCoverage {
  from: UnixTime
  to: UnixTime
  /**
   * The first day in the range with blocks counted, as no rows says only
   * that the blocks counted since had no gaps
   */
  countedSince: UnixTime | undefined
  rows: UopsCoverageAnalyzedRow[]
}

/** The last complete days, `to` exclusive */
export function getUopsCoverageRange(now: UnixTime): {
  from: UnixTime
  to: UnixTime
} {
  const to = UnixTime.toStartOf(now, 'day')
  return { from: to - UOPS_COVERAGE_DAYS * UnixTime.DAY, to }
}

export async function getUopsCoverage(
  db: Database,
  projects: ActivityConfigProject[],
  signatures: SignatureDatabase,
  now: UnixTime = UnixTime.now(),
): Promise<UopsCoverage> {
  const { rows, ...coverage } = await readUopsCoverage(db, projects, now)
  const analyzed: UopsCoverageAnalyzedRow[] = []
  // A few signature lookups at a time, so a cold cache does not trip the
  // lookup service's rate limit, and only cached ones after one fails, so an
  // outage does not hold the page up
  let lookupFailed = false
  for (const batch of chunk(rows, LOOKUPS_AT_ONCE)) {
    const results = await Promise.all(
      batch.map(async (row) => ({
        ...row,
        analysis: await analyze(row, signatures, !lookupFailed),
      })),
    )
    lookupFailed ||= results.some(
      (row) => row.analysis.missing === 'signature lookup failed',
    )
    analyzed.push(...results)
  }
  return { ...coverage, rows: analyzed }
}

/**
 * Reads both tables in one snapshot, so a flush between the reads does not
 * count calls the shares have no denominator for
 */
export async function readUopsCoverage(
  db: Database,
  projects: ActivityConfigProject[],
  now: UnixTime = UnixTime.now(),
): Promise<Omit<UopsCoverage, 'rows'> & { rows: UopsCoverageRow[] }> {
  const { from, to } = getUopsCoverageRange(now)
  const { records, firstSeen, counted } = await db.transaction(
    async () => ({
      records: await db.unreadUops.getInRange(from, to),
      firstSeen: await db.unreadUops.getFirstSeen(),
      counted: await db.countedUops.getInRange(from, to),
    }),
    'repeatable read',
  )
  return {
    from,
    to,
    countedSince: counted.length
      ? Math.min(...counted.map((record) => record.timestamp))
      : undefined,
    rows: getUopsCoverageRows({ projects, records, firstSeen, counted }),
  }
}

async function analyze(
  row: UopsCoverageRow,
  signatures: SignatureDatabase,
  /** False once a lookup failed, to read only the cache */
  online: boolean,
): Promise<UopsCoverageAnalyzedRow['analysis']> {
  if (row.kind === 'contract') {
    // A batching method we know, whose signature is in batchingMethods
    return { signature: getBatchingSignature(row.selector), calls: [] }
  }
  // The rule to fix is there, so a draft of another would only mislead
  if (row.ruleExists) {
    return { calls: [], missing: 'a rule reads it' }
  }
  if (!isWorthAnalysing(row)) {
    return { calls: [], missing: 'too rare to analyse' }
  }
  const calldata = row.example.calldata
  if (!calldata) {
    return { calls: [], missing: 'no example calldata' }
  }
  const lookup = online
    ? signatures.lookup(row.selector)
    : signatures.cached(row.selector)
  if (!lookup) {
    return { calls: [], missing: 'signature lookup failed' }
  }
  let candidates: string[]
  try {
    candidates = await lookup
  } catch {
    return { calls: [], missing: 'signature lookup failed' }
  }
  return analyzeUnreadCall(candidates, calldata as `0x${string}`, {
    chain: row.chain,
    txHash: row.example.txHash,
  })
}

/** One row per chain and method, the ones that change the most UOPS first */
export function getUopsCoverageRows({
  projects,
  records,
  firstSeen,
  counted,
}: {
  projects: ActivityConfigProject[]
  records: UnreadUopsRecord[]
  firstSeen: UnreadUopsFirstSeen[]
  counted: CountedUopsRecord[]
}): UopsCoverageRow[] {
  const projectByChain = new Map<string, ActivityConfigProject>()
  for (const project of projects) {
    if (!projectByChain.has(project.chainName)) {
      projectByChain.set(project.chainName, project)
    }
  }
  const countedByChain = new Map<string, number>()
  for (const record of counted) {
    countedByChain.set(
      record.chain,
      (countedByChain.get(record.chain) ?? 0) + record.count,
    )
  }
  const firstSeenByKey = new Map(
    firstSeen.map((item) => [toKey(item), item.timestamp]),
  )

  const rows = new Map<string, UopsCoverageRow>()
  // A day whose example the counter reads today was fixed since; others
  // still count, so a partial fix leaves the row with the days it missed.
  // Newest first, so a row keeps the newest example, unless only an older
  // one has calldata
  const newestFirst = records
    .filter((record) => !isFixed(record))
    .sort((a, b) => b.timestamp - a.timestamp)
  for (const record of newestFirst) {
    const key = toKey(record)
    const explorerUrl = projectByChain.get(record.chain)?.explorerUrl
    const row = rows.get(key)
    if (row) {
      row.count += record.count
      row.missed += missed(record)
      if (!row.example.calldata && record.exampleCalldata) {
        row.example = toExample(record, explorerUrl)
      }
      continue
    }
    rows.set(key, {
      chain: record.chain,
      projectId: projectByChain.get(record.chain)?.id.toString(),
      kind: record.kind,
      contract: record.contract,
      ruleExists: record.kind === 'account' && hasRule(record.selector),
      selector: record.selector,
      count: record.count,
      missed: missed(record),
      share: undefined,
      worthFixing: false,
      firstSeen: firstSeenByKey.get(key) ?? record.timestamp,
      lastSeen: record.timestamp,
      example: toExample(record, explorerUrl),
    })
  }

  for (const row of rows.values()) {
    const total = countedByChain.get(row.chain)
    row.share = total ? affected(row) / total : undefined
    row.worthFixing = isWorthFixing(row)
  }
  return [...rows.values()].sort(
    (a, b) => (b.share ?? 0) - (a.share ?? 0) || b.count - a.count,
  )
}

/** Each batch counted as one, so what it held beyond that was missed */
function missed(record: UnreadUopsRecord): number {
  return Math.max(0, record.entries - record.count)
}

/** The user operations the share is of */
function affected(row: UopsCoverageRow): number {
  return row.kind === 'contract' ? row.missed : row.count
}

/** The counter reads the day's example today, so it was fixed since */
function isFixed(record: UnreadUopsRecord): boolean {
  if (!record.exampleCalldata) {
    // Too long to keep: every batching method has a rule, so a contract
    // added to the list since is read
    return record.kind === 'contract' && isListedContract(record.contract)
  }
  return readsNow({
    kind: record.kind,
    to:
      record.kind === 'contract'
        ? record.contract
        : (record.exampleAccount ?? undefined),
    selector: record.selector,
    calldata: record.exampleCalldata,
  })
}

/**
 * A tenth of the share that makes a method worth a rule, so a method on its
 * way there has a draft ready, while the long tail of rare methods costs no
 * signature lookups
 */
function isWorthAnalysing(row: UopsCoverageRow): boolean {
  return row.worthFixing || (row.share ?? 0) >= 0.001
}

/**
 * 1% of its chain's UOPS, the bar the README sets for a fix, with enough user
 * operations not to be noise
 */
export function isWorthFixing(row: UopsCoverageRow): boolean {
  return (row.share ?? 0) >= 0.01 && affected(row) >= 1_000
}

function toKey(item: {
  chain: string
  kind: string
  contract: string
  selector: string
}): string {
  return `${item.chain}:${item.kind}:${item.contract}:${item.selector}`
}

function toExample(
  record: UnreadUopsRecord,
  explorerUrl: string | undefined,
): UopsCoverageRow['example'] {
  return {
    txHash: record.exampleTxHash,
    blockNumber: record.exampleBlockNumber,
    account: record.exampleAccount,
    calldata: record.exampleCalldata,
    url: explorerUrl
      ? `${explorerUrl.replace(/\/$/, '')}/tx/${record.exampleTxHash}`
      : undefined,
  }
}
