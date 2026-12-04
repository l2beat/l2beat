export interface UndecodedUopsRow {
  chain: string
  projectId: string | undefined
  selector: string
  count: number
  share: number | undefined
  firstSeen: number
  lastSeen: number
  example: {
    txHash: string
    blockNumber: number
    account: string | null
    calldata: string | null
  }
  analysis: {
    signature?: string
    unverifiedSignatures?: string[]
    shape?: 'single call' | 'list of calls' | 'lists of targets'
    calls: { to: string; selector: string }[]
    rule?: string
    testEntry?: string
    missing?: 'no example calldata' | 'signature lookup failed'
  }
}

/** What the agent fixing the row starts from */
export function getFixInput(row: UndecodedUopsRow): string {
  return row.analysis.rule ? 'generated rule' : 'account code'
}
