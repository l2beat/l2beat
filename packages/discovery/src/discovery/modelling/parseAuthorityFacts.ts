import type { ChainSpecificAddress } from '@l2beat/shared-pure'
import type { DependencyOperation } from '../config/PermissionConfig'
import type {
  AuthorityStatus,
  AuthoritySummary,
  ContractAuthority,
} from '../output/types'
import type { KnowledgeBase } from './KnowledgeBase'
import type { ModelIdRegistry } from './ModelIdRegistry'

export function parseAuthorityFacts(
  kb: KnowledgeBase,
  modelIdRegistry: ModelIdRegistry,
): Record<ChainSpecificAddress, ContractAuthority> | undefined {
  const byTarget = new Map<ChainSpecificAddress, ContractAuthority>()
  const ensure = (target: ChainSpecificAddress): ContractAuthority => {
    let existing = byTarget.get(target)
    if (!existing) {
      existing = {}
      byTarget.set(target, existing)
    }
    return existing
  }

  const genActors = new Map<string, Set<ChainSpecificAddress>>()
  for (const fact of kb.getFacts('generalUpgradeActor')) {
    const targetId = String(fact.params[0])
    const actor = modelIdRegistry.idToChainSpecificAddress(
      String(fact.params[1]),
    )
    let set = genActors.get(targetId)
    if (!set) {
      set = new Set()
      genActors.set(targetId, set)
    }
    set.add(actor)
  }

  for (const fact of kb.getFacts('generalUpgradeStatus')) {
    const targetId = String(fact.params[0])
    const status = String(fact.params[1]) as AuthorityStatus
    const target = modelIdRegistry.idToChainSpecificAddress(targetId)
    const actors = genActors.get(targetId)
    const summary: AuthoritySummary = { status }
    if (actors && actors.size > 0) {
      summary.actors = [...actors].sort()
    }
    ensure(target).generalUpgrade = summary
  }

  const fieldActors = new Map<string, Set<ChainSpecificAddress>>()
  for (const fact of kb.getFacts('fieldAuthorityActor')) {
    const key = `${String(fact.params[0])}|${String(fact.params[1])}|${String(fact.params[2])}`
    const actor = modelIdRegistry.idToChainSpecificAddress(
      String(fact.params[3]),
    )
    let set = fieldActors.get(key)
    if (!set) {
      set = new Set()
      fieldActors.set(key, set)
    }
    set.add(actor)
  }

  for (const fact of kb.getFacts('fieldAuthorityStatus')) {
    const targetId = String(fact.params[0])
    const field = String(fact.params[1])
    const operation = String(fact.params[2]) as DependencyOperation
    const status = String(fact.params[3]) as AuthorityStatus
    const target = modelIdRegistry.idToChainSpecificAddress(targetId)
    const key = `${targetId}|${field}|${operation}`
    const actors = fieldActors.get(key)

    const contractAuth = ensure(target)
    contractAuth.fields ??= {}
    const summary: AuthoritySummary = { status, operation }
    if (actors && actors.size > 0) {
      summary.actors = [...actors].sort()
    }
    contractAuth.fields[field] = summary
  }

  if (byTarget.size === 0) return undefined
  const sorted: Record<ChainSpecificAddress, ContractAuthority> = {}
  for (const address of [...byTarget.keys()].sort()) {
    const entry = byTarget.get(address)
    if (!entry) continue
    if (entry.fields !== undefined) {
      const sortedFields: Record<string, AuthoritySummary> = {}
      for (const f of Object.keys(entry.fields).sort()) {
        const summary = entry.fields[f]
        if (summary !== undefined) {
          sortedFields[f] = summary
        }
      }
      entry.fields = sortedFields
    }
    sorted[address] = entry
  }
  return sorted
}
