import type {
  CountedUopsRecord,
  Database,
  UnreadUopsKind,
  UopsGapKey,
  UopsGapTotals,
} from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import type { ActivityConfigProject } from '../../../config/Config'
import {
  findRule,
  isListedContract,
  readsCall,
} from '../services/uops/RpcUopsAnalyzer'
import { analyzeUnreadCall, type UnreadCallAnalysis } from './analyzeUnreadCall'
import type { SignatureDatabase } from './SignatureDatabase'

/** Complete UTC days, so a day still being counted does not skew shares */
export const UOPS_COVERAGE_DAYS = 7

/**
 * The most rows the page gets, the ones that change the most UOPS, as
 * anyone can call a batching method on any number of contracts
 */
const MAX_ROWS = 500

export interface UopsCoverageRow {
  /** The project whose activity counted the calls */
  projectId: string
  kind: UnreadUopsKind
  /** The contract called, for kind "contract" */
  contract: string
  selector: string
  /** The method, for kind "contract", whose methods all have a rule */
  signature: string | undefined
  /**
   * For kind "account": a rule reads the selector but failed on these calls,
   * so it is that rule that needs fixing, as the counter uses only the first
   */
  ruleExists: boolean
  /** Calls counted as one over the days: user operations or transactions */
  count: number
  /**
   * For kind "contract": the user operations the counter would add if the
   * contract were on its list. 0 for kind "account"
   */
  missed: number
  /**
   * Of the user operations counted for the project over the same days: the
   * user operations sent to the method (account), or those missed (contract)
   */
  share: number | undefined
  /** See isWorthFixing */
  worthFixing: boolean
  firstSeen: UnixTime
  lastSeen: UnixTime
  /** The newest call seen, without its calldata, which getUopsGap reads */
  example: {
    txHash: string
    blockNumber: number
    /** The smart account the user operation called, for kind "account" */
    account: string | null
    /** On the chain's block explorer */
    url: string | undefined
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
  /** The gaps found, of which `rows` holds those that change the most UOPS */
  total: number
  rows: UopsCoverageRow[]
}

export interface UopsGap {
  /** The example's calldata, unless it was too long to keep */
  calldata: string | null
  analysis: UnreadCallAnalysis & {
    /** Why there is no analysis */
    missing?:
      | 'no example calldata'
      | 'signature lookup failed'
      | 'a rule reads it'
  }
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
  now: UnixTime = UnixTime.now(),
): Promise<UopsCoverage> {
  const coverage = await readUopsCoverage(db, projects, now)
  return {
    ...coverage,
    total: coverage.rows.length,
    rows: coverage.rows.slice(0, MAX_ROWS),
  }
}

/**
 * Every gap of the last complete days that the counter still does not read.
 * Reads the tables in one snapshot, so a block saved between the reads does
 * not count calls the shares have no denominator for
 */
export async function readUopsCoverage(
  db: Database,
  projects: ActivityConfigProject[],
  now: UnixTime = UnixTime.now(),
): Promise<Omit<UopsCoverage, 'total'>> {
  const { from, to } = getUopsCoverageRange(now)
  const { gaps, counted } = await db.transaction(async () => {
    const open: UopsGapTotals[] = []
    for (const gap of await db.uopsGaps.getSeenInRange(from, to)) {
      if (!(await isFixed(db, gap))) open.push(gap)
    }
    return { gaps: open, counted: await db.countedUops.getInRange(from, to) }
  }, 'repeatable read')
  return {
    from,
    to,
    countedSince: counted.length
      ? Math.min(...counted.map((record) => record.timestamp))
      : undefined,
    rows: getUopsCoverageRows({ projects, gaps, counted }),
  }
}

/** The gap's example with its calldata, and a rule drafted from it */
export async function getUopsGap(
  db: Database,
  projects: ActivityConfigProject[],
  signatures: SignatureDatabase,
  key: UopsGapKey,
): Promise<UopsGap> {
  const example = await db.uopsGaps.findExample(key)
  const calldata = example?.calldata ?? null
  // A batching method has a rule, so only the contract is left to check
  if (key.kind === 'contract') {
    return { calldata, analysis: { calls: [] } }
  }
  // The rule to fix is there, so a draft of another would only mislead
  if (findRule(key.selector)) {
    return { calldata, analysis: { calls: [], missing: 'a rule reads it' } }
  }
  if (!example || !calldata) {
    return { calldata, analysis: { calls: [], missing: 'no example calldata' } }
  }
  let candidates: string[]
  try {
    candidates = await signatures.lookup(key.selector)
  } catch {
    return {
      calldata,
      analysis: { calls: [], missing: 'signature lookup failed' },
    }
  }
  const project = projects.find((project) => project.id === key.projectId)
  return {
    calldata,
    analysis: analyzeUnreadCall(candidates, calldata as `0x${string}`, {
      chain: project?.chainName ?? key.projectId,
      txHash: example.txHash,
    }),
  }
}

/** One row per gap, the ones that change the most UOPS first */
export function getUopsCoverageRows({
  projects,
  gaps,
  counted,
}: {
  projects: ActivityConfigProject[]
  gaps: UopsGapTotals[]
  counted: CountedUopsRecord[]
}): UopsCoverageRow[] {
  const countedByProject = new Map<string, number>()
  for (const record of counted) {
    countedByProject.set(
      record.projectId,
      (countedByProject.get(record.projectId) ?? 0) + record.count,
    )
  }

  const rows = gaps.map((gap) => {
    const explorerUrl = projects.find(
      (project) => project.id === gap.projectId,
    )?.explorerUrl
    const rule = findRule(gap.selector)
    const total = countedByProject.get(gap.projectId)
    const row: UopsCoverageRow = {
      projectId: gap.projectId,
      kind: gap.kind,
      contract: gap.contract,
      selector: gap.selector,
      signature: gap.kind === 'contract' ? rule?.signature : undefined,
      ruleExists: gap.kind === 'account' && rule !== undefined,
      count: gap.count,
      missed: gap.missed,
      share: undefined,
      worthFixing: false,
      firstSeen: gap.firstSeen,
      lastSeen: gap.lastSeen,
      example: {
        txHash: gap.exampleTxHash,
        blockNumber: gap.exampleBlockNumber,
        account: gap.exampleAccount,
        url: explorerUrl
          ? `${explorerUrl.replace(/\/$/, '')}/tx/${gap.exampleTxHash}`
          : undefined,
      },
    }
    row.share = total ? affected(row) / total : undefined
    row.worthFixing = isWorthFixing(row)
    return row
  })
  return rows.sort(
    (a, b) => (b.share ?? 0) - (a.share ?? 0) || b.count - a.count,
  )
}

/**
 * Whether the counter reads the gap today, so a fixed gap stops being
 * reported for the days before the fix. Its example is the newest call
 * seen, which a fix that reads only some of its calls leaves unread
 */
async function isFixed(db: Database, gap: UopsGapTotals): Promise<boolean> {
  if (gap.kind === 'contract') {
    return isListedContract(gap.contract)
  }
  // Only a method with a rule can be read, so only its example is fetched
  if (!findRule(gap.selector)) {
    return false
  }
  const example = await db.uopsGaps.findExample(gap)
  return !!example?.calldata && readsCall(example.calldata)
}

/** The user operations the share is of */
function affected(row: UopsCoverageRow): number {
  return row.kind === 'contract' ? row.missed : row.count
}

/**
 * 1% of its project's UOPS, the bar the README sets for a fix, with enough
 * user operations not to be noise
 */
export function isWorthFixing(row: UopsCoverageRow): boolean {
  return (row.share ?? 0) >= 0.01 && affected(row) >= 1_000
}
