import type {
  ProjectAuditCoverage,
  ProjectAuditPerimeter,
} from '@l2beat/config'
import { selectContracts } from './coverage/coverageModel'
import type { AuditsPerimeter } from './types'

/**
 * The contract map's side of the page: what discovery says each selected
 * contract is and which of the others it refers to, and the ZK verifiers
 * that the numbers leave out but the perimeter still holds.
 */
export function getAuditsPerimeter(
  coverage: ProjectAuditCoverage,
  perimeter: ProjectAuditPerimeter | undefined,
): AuditsPerimeter {
  const { selection, addresses } = selectContracts(coverage)
  const isSelected = (address: string) => {
    if (selection === 'all') return true
    const value = coverage.contracts[address]?.critical
    return value === true || (value !== undefined && !value.untilTimestamp)
  }
  const verifiers = Object.entries(coverage.contracts)
    .filter(([address, contract]) => contract.verifier && isSelected(address))
    .map(([address, contract]) => ({ address, name: contract.name }))
  const shown = new Set([...addresses, ...verifiers.map((v) => v.address)])
  const contracts: AuditsPerimeter['contracts'] = {}
  for (const address of shown) {
    const entry = perimeter?.contracts[address]
    if (entry === undefined) continue
    contracts[address] = {
      ...(entry.description
        ? {
            description: entry.description,
            summary: getFirstSentence(entry.description),
          }
        : {}),
      references: entry.references.filter((target) => shown.has(target)),
    }
  }
  return { contracts, verifiers }
}

/**
 * The first sentence of a description, capitalised. A period inside a word,
 * as in a version or `vm()`, does not end a sentence.
 */
export function getFirstSentence(description: string): string {
  const text = description.trim()
  const end = text.search(/[.!?](\s|$)/)
  const sentence = end === -1 ? text : text.slice(0, end + 1)
  return sentence.charAt(0).toUpperCase() + sentence.slice(1)
}
