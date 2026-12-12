import census from './census.json'
import type { CensusSnapshot } from './types'

export function getCensus(): CensusSnapshot {
  return census as CensusSnapshot
}
