import census from './census.json'
import type { CensusSnapshot } from './types'

export function getCensus(): CensusSnapshot {
  return census as CensusSnapshot
}

export function getFullDayTotals(snapshot: CensusSnapshot) {
  let transactions = 0
  let withPreQuantum = 0
  for (const day of snapshot.daily) {
    transactions += day.transactions
    withPreQuantum += day.withPreQuantum
  }
  return {
    days: snapshot.daily.length,
    firstDay: snapshot.daily.at(0)?.date,
    lastDay: snapshot.daily.at(-1)?.date,
    transactions,
    withPreQuantum,
  }
}
