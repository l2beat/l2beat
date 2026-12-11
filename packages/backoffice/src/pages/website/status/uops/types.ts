import type { BackendRouterOutputs } from '@l2beat/backend/trpc'

export type UopsCoverage = BackendRouterOutputs['activity']['uopsCoverage']
export type UopsCoverageRow = UopsCoverage['rows'][number]

/** What fixing the row starts from */
export function getNextStep(row: UopsCoverageRow): string {
  if (row.kind === 'contract') return 'check the contract'
  if (row.ruleExists) return 'fix the rule'
  if (row.analysis.missing === 'too rare to analyse') return 'too rare'
  return row.analysis.rule ? 'draft rule' : 'account code'
}

export function getRowId(row: UopsCoverageRow): string {
  return `${row.chain}:${row.kind}:${row.contract}:${row.selector}`
}

export function formatShare(share: number | undefined): string {
  if (share === undefined) {
    return '-'
  }
  const percentage = share * 100
  return percentage < 0.01 ? '< 0.01%' : `${percentage.toFixed(2)}%`
}

export function formatDay(timestamp: number): string {
  return new Date(timestamp * 1000).toISOString().slice(0, 10)
}
