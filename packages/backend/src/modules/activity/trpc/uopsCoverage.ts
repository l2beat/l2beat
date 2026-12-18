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
const EXAMPLES_PER_READ = 50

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
  /**
   * The call the calldata is of, as the list's example may be an older one.
   * Undefined when the gap is gone
   */
  example: UopsCoverageRow['example'] | undefined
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
    const seen = await db.uopsGaps.getSeenInRange(from, to)
    const fixed = await getFixedAccountGaps(db, seen)
    return {
      gaps: seen.filter((gap) =>
        gap.kind === 'contract'
          ? !isListedContract(gap.contract)
          : !fixed.has(toId(gap)),
      ),
      counted: await db.countedUops.getInRange(from, to),
    }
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
  const [stored] = await db.uopsGaps.getExamples([key])
  const project = projects.find((project) => project.id === key.projectId)
  const calldata = stored?.calldata ?? null
  const gap = {
    example: stored && toExample(stored, project?.explorerUrl),
    calldata,
  }
  // A batching method has a rule, so only the contract is left to check
  if (key.kind === 'contract') {
    return { ...gap, analysis: { calls: [] } }
  }
  // The rule to fix is there, so a draft of another would only mislead
  if (findRule(key.selector)) {
    return { ...gap, analysis: { calls: [], missing: 'a rule reads it' } }
  }
  if (!stored || !calldata) {
    return { ...gap, analysis: { calls: [], missing: 'no example calldata' } }
  }
  let candidates: string[]
  try {
    candidates = await signatures.lookup(key.selector)
  } catch {
    return {
      ...gap,
      analysis: { calls: [], missing: 'signature lookup failed' },
    }
  }
  return {
    ...gap,
    analysis: analyzeUnreadCall(candidates, calldata as `0x${string}`, {
      chain: project?.chainName ?? key.projectId,
      txHash: stored.txHash,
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
      example: toExample(
        {
          txHash: gap.exampleTxHash,
          blockNumber: gap.exampleBlockNumber,
          account: gap.exampleAccount,
        },
        explorerUrl,
      ),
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
 * The account gaps the counter reads today, so a fixed gap stops being
 * reported for the days before the fix. A gap's example is the newest call
 * seen, which a fix that reads only some of its calls leaves unread
 */
async function getFixedAccountGaps(
  db: Database,
  gaps: UopsGapTotals[],
): Promise<Set<string>> {
  // Only a method with a rule can be read, so only its examples are fetched
  const candidates = gaps.filter(
    (gap) => gap.kind === 'account' && findRule(gap.selector),
  )
  const fixed = new Set<string>()
  // In steps, as each example can hold calldata of tens of kilobytes
  for (let i = 0; i < candidates.length; i += EXAMPLES_PER_READ) {
    const examples = await db.uopsGaps.getExamples(
      candidates.slice(i, i + EXAMPLES_PER_READ),
    )
    for (const example of examples) {
      if (example.calldata && readsCall(example.calldata)) {
        fixed.add(toId(example))
      }
    }
  }
  return fixed
}

function toId(key: UopsGapKey): string {
  return `${key.projectId}:${key.kind}:${key.contract}:${key.selector}`
}

function toExample(
  call: { txHash: string; blockNumber: number; account: string | null },
  explorerUrl: string | undefined,
): UopsCoverageRow['example'] {
  return {
    txHash: call.txHash,
    blockNumber: call.blockNumber,
    account: call.account,
    url: explorerUrl
      ? `${explorerUrl.replace(/\/$/, '')}/tx/${call.txHash}`
      : undefined,
  }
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
