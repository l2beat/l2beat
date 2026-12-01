import type {
  ActivityRecord,
  UndecodedUopsFirstSeen,
  UndecodedUopsRecord,
} from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import type { ActivityConfigProject } from '../../../config/Config'
import { protectedProcedure } from '../../../trpc/procedures'
import {
  analyzeUndecodedCall,
  type UndecodedCallAnalysis,
} from './analyzeUndecodedCall'
import { SignatureDatabase } from './SignatureDatabase'

export const UNDECODED_UOPS_DAYS = 7

export interface UndecodedUopsRow {
  chain: string
  /** The project whose activity counts the chain */
  projectId: string | undefined
  selector: string
  /** User operations counted as one over the last days */
  count: number
  /** Of the project's user operations over the same days */
  share: number | undefined
  firstSeen: UnixTime
  lastSeen: UnixTime
  /** From the last day it was seen */
  example: {
    txHash: string
    blockNumber: number
    account: string | null
    calldata: string | null
  }
}

export interface UndecodedUopsAnalyzedRow extends UndecodedUopsRow {
  analysis: UndecodedCallAnalysis & {
    /** Why there is no analysis */
    missing?: 'no example calldata' | 'signature lookup failed'
  }
}

export function createUndecodedUopsProcedure(deps: {
  projects: ActivityConfigProject[]
}) {
  const signatures = new SignatureDatabase()

  return protectedProcedure.query(
    async ({ ctx }): Promise<UndecodedUopsAnalyzedRow[]> => {
      const today = UnixTime.toStartOf(UnixTime.now(), 'day')
      const from = today - (UNDECODED_UOPS_DAYS - 1) * UnixTime.DAY
      const [records, firstSeen, activity] = await Promise.all([
        ctx.db.undecodedUops.getSince(from),
        ctx.db.undecodedUops.getFirstSeen(),
        ctx.db.activity.getByProjectsAndTimeRange(
          deps.projects.map((project) => project.id),
          [from, today],
        ),
      ])
      const rows = getUndecodedUopsRows({
        projects: deps.projects,
        records,
        firstSeen,
        activity,
      })
      return await Promise.all(
        rows.map(async (row) => ({
          ...row,
          analysis: await analyze(row, signatures),
        })),
      )
    },
  )
}

async function analyze(
  row: UndecodedUopsRow,
  signatures: SignatureDatabase,
): Promise<UndecodedUopsAnalyzedRow['analysis']> {
  const calldata = row.example.calldata
  if (!calldata) {
    return { calls: [], missing: 'no example calldata' }
  }
  let candidates: string[]
  try {
    candidates = await signatures.lookup(row.selector)
  } catch {
    return { calls: [], missing: 'signature lookup failed' }
  }
  return analyzeUndecodedCall(candidates, calldata as `0x${string}`, {
    chain: row.chain,
    txHash: row.example.txHash,
  })
}

/** One row per chain and selector, the ones that change the most UOPS first */
export function getUndecodedUopsRows({
  projects,
  records,
  firstSeen,
  activity,
}: {
  projects: ActivityConfigProject[]
  records: UndecodedUopsRecord[]
  firstSeen: UndecodedUopsFirstSeen[]
  activity: ActivityRecord[]
}): UndecodedUopsRow[] {
  const projectByChain = new Map<string, string>()
  for (const project of projects) {
    if (!projectByChain.has(project.chainName)) {
      projectByChain.set(project.chainName, project.id.toString())
    }
  }
  const uopsByProject = new Map<string, number>()
  for (const record of activity) {
    const projectId = record.projectId.toString()
    const uops = record.uopsCount ?? record.count
    uopsByProject.set(projectId, (uopsByProject.get(projectId) ?? 0) + uops)
  }
  const firstSeenByKey = new Map(
    firstSeen.map((item) => [`${item.chain}:${item.selector}`, item.timestamp]),
  )

  const rows = new Map<string, UndecodedUopsRow>()
  for (const record of records) {
    const key = `${record.chain}:${record.selector}`
    const row = rows.get(key)
    if (row) {
      row.count += record.count
      if (record.timestamp >= row.lastSeen) {
        row.lastSeen = record.timestamp
        row.example = example(record)
      }
      continue
    }
    rows.set(key, {
      chain: record.chain,
      projectId: projectByChain.get(record.chain),
      selector: record.selector,
      count: record.count,
      share: undefined,
      firstSeen: firstSeenByKey.get(key) ?? record.timestamp,
      lastSeen: record.timestamp,
      example: example(record),
    })
  }

  for (const row of rows.values()) {
    const uops = row.projectId ? uopsByProject.get(row.projectId) : undefined
    row.share = uops ? row.count / uops : undefined
  }
  return [...rows.values()].sort(
    (a, b) => (b.share ?? 0) - (a.share ?? 0) || b.count - a.count,
  )
}

function example(record: UndecodedUopsRecord): UndecodedUopsRow['example'] {
  return {
    txHash: record.exampleTxHash,
    blockNumber: record.exampleBlockNumber,
    account: record.exampleAccount,
    calldata: record.exampleCalldata,
  }
}
