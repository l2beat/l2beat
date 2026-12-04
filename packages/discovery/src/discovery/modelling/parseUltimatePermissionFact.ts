import { assert, type ChainSpecificAddress } from '@l2beat/shared-pure'
import type { Permission } from '../config/PermissionConfig'
import type { UnknownControlReason } from '../output/types'
import type { ClingoFact, ClingoValue } from './clingoparser'
import type { DescriptionTable } from './DescriptionTable'
import type { ModelIdRegistry } from './ModelIdRegistry'

function isUnknownTerm(value: ClingoValue): value is ClingoFact {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    value.atom === 'unknown'
  )
}

function resolveActor(
  value: ClingoValue,
  modelIdRegistry: ModelIdRegistry,
): { address: ChainSpecificAddress; isUnknown: boolean } {
  if (isUnknownTerm(value)) {
    return {
      address: modelIdRegistry.idToChainSpecificAddress(
        String(value.params[0]),
      ),
      isUnknown: true,
    }
  }
  return {
    address: modelIdRegistry.idToChainSpecificAddress(String(value)),
    isUnknown: false,
  }
}

export function parseUltimatePermissionFact(
  fact: ClingoFact,
  modelIdRegistry: ModelIdRegistry,
  descriptions: DescriptionTable,
) {
  const delay = Number(fact.params[3])
  const actor = resolveActor(fact.params[0], modelIdRegistry)
  return {
    receiver: actor.address,
    ...(actor.isUnknown ? { isUnknown: true } : {}),
    permission: String(fact.params[1]) as Permission,
    from: modelIdRegistry.idToChainSpecificAddress(String(fact.params[2])),
    delay: delay === 0 ? undefined : delay,
    description: orUndefined(
      (id) => descriptions.resolve(String(id)),
      fact.params[4],
    ),
    role: orUndefined(String, fact.params[5]),
    condition: orUndefined(String, fact.params[6]),
    via:
      fact.params[8] === undefined
        ? undefined
        : ((fact.params[8] as ClingoFact[]).map((x) =>
            parseUltimatePermissionVia(x, modelIdRegistry),
          ) ?? undefined),
    isFinal: fact.params[9] === 'isFinal',
  }
}

export function parseUltimatePermissionVia(
  via: ClingoFact,
  modelIdRegistry: ModelIdRegistry,
) {
  const delay = Number(via.params[2])
  return {
    address: modelIdRegistry.idToChainSpecificAddress(String(via.params[0])),
    // permission: String(via.params[1]),
    delay: delay === 0 ? undefined : delay,
    condition: orUndefined(String, via.params[3]),
  }
}

export function parseEoaWithUpgradePermissionsFacts(
  facts: ClingoFact[],
  modelIdRegistry: ModelIdRegistry,
): ChainSpecificAddress[] | undefined {
  const result = facts.map((f) => {
    assert(f.atom === 'eoaWithUpgradePermissions')
    return modelIdRegistry.idToChainSpecificAddress(String(f.params[0]))
  })
  return result.length === 0 ? undefined : result
}

export function parseUnknownWithUpgradePermissionsFacts(
  facts: ClingoFact[],
  modelIdRegistry: ModelIdRegistry,
): ChainSpecificAddress[] | undefined {
  const seen = new Set<ChainSpecificAddress>()
  for (const f of facts) {
    assert(f.atom === 'unknownWithUpgradePermissions')
    seen.add(resolveActor(f.params[0], modelIdRegistry).address)
  }
  const result = [...seen].sort()
  return result.length === 0 ? undefined : result
}

const VALID_UNKNOWN_REASONS = new Set<string>([
  'unmodelled',
  'restricted_router',
  'unverified',
  'no_upgrade_permission',
  'undiscovered',
  'undiscovered_member',
  'incomplete_multisig',
  'depth_exceeded',
])

export function parseUnknownReasonsFacts(
  facts: ClingoFact[],
  modelIdRegistry: ModelIdRegistry,
): Record<ChainSpecificAddress, UnknownControlReason[]> | undefined {
  const reasonsByAddress = new Map<
    ChainSpecificAddress,
    Set<UnknownControlReason>
  >()
  for (const f of facts) {
    assert(f.atom === 'activeUnknownReason')
    const address = modelIdRegistry.idToChainSpecificAddress(
      String(f.params[0]),
    )
    const reason = String(f.params[1])
    assert(
      VALID_UNKNOWN_REASONS.has(reason),
      `Unexpected unknown control reason: "${reason}"`,
    )
    const typedReason = reason as UnknownControlReason
    const existing = reasonsByAddress.get(address)
    if (existing !== undefined) {
      existing.add(typedReason)
    } else {
      reasonsByAddress.set(address, new Set([typedReason]))
    }
  }

  if (reasonsByAddress.size === 0) {
    return undefined
  }

  const result: Record<ChainSpecificAddress, UnknownControlReason[]> = {}
  for (const address of [...reasonsByAddress.keys()].sort()) {
    const reasons = reasonsByAddress.get(address)
    assert(reasons !== undefined)
    result[address] = [...reasons].sort()
  }
  return result
}

export function parseUnaccountedFieldsFacts(
  facts: ClingoFact[],
  modelIdRegistry: ModelIdRegistry,
): Record<ChainSpecificAddress, string[]> | undefined {
  const fieldsByAddress = new Map<ChainSpecificAddress, Set<string>>()
  for (const f of facts) {
    assert(f.atom === 'activeUnaccountedField')
    const address = modelIdRegistry.idToChainSpecificAddress(
      String(f.params[0]),
    )
    const field = String(f.params[1])
    const existing = fieldsByAddress.get(address)
    if (existing !== undefined) {
      existing.add(field)
    } else {
      fieldsByAddress.set(address, new Set([field]))
    }
  }

  if (fieldsByAddress.size === 0) {
    return undefined
  }

  const result: Record<ChainSpecificAddress, string[]> = {}
  for (const address of [...fieldsByAddress.keys()].sort()) {
    const fields = fieldsByAddress.get(address)
    assert(fields !== undefined)
    result[address] = [...fields].sort()
  }
  return result
}

export function orUndefined<V, C>(
  caster: (value: V) => C,
  value: V | undefined,
): C | undefined {
  return value === undefined ? undefined : caster(value)
}
