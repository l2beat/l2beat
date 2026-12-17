import { ChainSpecificAddress, unique } from '@l2beat/shared-pure'
import type {
  ContractPermission,
  RawPermissionConfiguration,
} from '../config/PermissionConfig'
import {
  isAlias,
  isBurnAddress,
  isZeroAddress,
} from '../modelling/addressClassification'
import type {
  AuthoritySummary,
  ContractAuthority,
  EntryParameters,
  ReceivedPermission,
} from '../output/types'
import { getProxyAdminUpgradeAuthority } from '../proxies/proxyUpgradeAuthority'
import { toAddressArray } from './extractors'
import { interpolateString } from './interpolateString'

interface IndexedReceivedPermission {
  receiver: ChainSpecificAddress
  perm: ReceivedPermission
}

const SAFE_PROXY_TYPE = 'gnosis safe'
const ZODIAC_MODULE_PROXY_TYPE = 'gnosis safe zodiac module'

/**
 * Derives 3-valued executable authority (`active` | `none` | `unverified`)
 * directly from the published `receivedPermissions` (`ultimatePermission`)
 * already stored in `discovered.json`, paired with a small liveness fixpoint.
 *
 * This avoids maintaining a second reachability model alongside Clingo's
 * published permissions model.
 */
export function deriveContractAuthority(
  entries: EntryParameters[],
  permissionsByAddress: Map<string, ContractPermission>,
): Record<ChainSpecificAddress, ContractAuthority> {
  const byLower = new Map<string, EntryParameters>()
  const allAddresses = new Set<string>()

  for (const entry of entries) {
    const lower = entry.address.toLowerCase()
    allAddresses.add(lower)
    if (entry.type === 'Reference') continue
    byLower.set(lower, entry)
  }

  // Inverted indexes of published final permissions (`receivedPermissions`)
  // and direct permissions (`directlyReceivedPermissions`, needed when a
  // `mutates` field is declared on an `act` permission, which Clingo never
  // emits into `receivedPermissions`).
  const receivedByFrom = new Map<string, IndexedReceivedPermission[]>()
  const directByFrom = new Map<string, IndexedReceivedPermission[]>()
  for (const entry of byLower.values()) {
    for (const perm of entry.receivedPermissions ?? []) {
      const fromKey = perm.from.toLowerCase()
      let list = receivedByFrom.get(fromKey)
      if (!list) {
        list = []
        receivedByFrom.set(fromKey, list)
      }
      list.push({ receiver: entry.address, perm })
    }
    for (const perm of entry.directlyReceivedPermissions ?? []) {
      const fromKey = perm.from.toLowerCase()
      let list = directByFrom.get(fromKey)
      if (!list) {
        list = []
        directByFrom.set(fromKey, list)
      }
      list.push({ receiver: entry.address, perm })
    }
  }

  const isSafeGuardNonBlocking = (entry: EntryParameters): boolean => {
    if (entry.proxyType !== SAFE_PROXY_TYPE) return true
    const rawGuard = entry.values?.['$safeGuard']
    if (typeof rawGuard !== 'string') return false
    let guardAddr: ChainSpecificAddress
    try {
      guardAddr = ChainSpecificAddress(rawGuard)
    } catch {
      return false
    }
    if (isZeroAddress(guardAddr)) return true

    const guardKey = guardAddr.toLowerCase()
    const guardEntry = byLower.get(guardKey)
    const guardPerm = permissionsByAddress.get(guardKey)
    const safeField = guardPerm?.nonBlockingSafeGuardFor
    if (!guardEntry || !safeField) return false

    return toAddressArray(guardEntry.values?.[safeField]).some(
      (a) => a.toLowerCase() === entry.address.toLowerCase(),
    )
  }

  const isZodiacModuleUnblocked = (entry: EntryParameters): boolean => {
    if (entry.proxyType !== ZODIAC_MODULE_PROXY_TYPE) return true
    const rawGuard = entry.values?.['ZodiacModule_guard']
    if (typeof rawGuard !== 'string') return false
    try {
      return isZeroAddress(ChainSpecificAddress(rawGuard))
    } catch {
      return false
    }
  }

  const zodiacModuleTargets = (
    moduleEntry: EntryParameters,
    targetAddress: ChainSpecificAddress,
  ): boolean => {
    if (moduleEntry.proxyType !== ZODIAC_MODULE_PROXY_TYPE) return true
    const rawTarget = moduleEntry.values?.['ZodiacModule_target']
    if (typeof rawTarget !== 'string') return false
    try {
      return (
        ChainSpecificAddress(rawTarget).toLowerCase() ===
        targetAddress.toLowerCase()
      )
    } catch {
      return false
    }
  }

  // Least fixpoint 1: proven-live actors and the final live origins that can
  // reach each contract via unconditional `act` chains.
  const live = new Set<string>()
  const liveOrigins = new Map<string, Set<ChainSpecificAddress>>()
  const addOrigin = (
    targetKey: string,
    origin: ChainSpecificAddress,
  ): boolean => {
    let set = liveOrigins.get(targetKey)
    if (!set) {
      set = new Set()
      liveOrigins.set(targetKey, set)
    }
    if (set.has(origin)) return false
    set.add(origin)
    return true
  }

  for (const [key, entry] of byLower) {
    if (
      entry.type === 'EOA' &&
      !isBurnAddress(entry.address) &&
      !isAlias(entry.address, allAddresses)
    ) {
      live.add(key)
      addOrigin(key, entry.address)
    }
    if (
      permissionsByAddress.get(key)?.canActIndependently === true &&
      isSafeGuardNonBlocking(entry) &&
      isZodiacModuleUnblocked(entry)
    ) {
      live.add(key)
      addOrigin(key, entry.address)
    }
  }

  let changed = true
  while (changed) {
    changed = false
    for (const [key, entry] of byLower) {
      if (entry.type !== 'Contract') continue
      if (
        entry.proxyType === SAFE_PROXY_TYPE &&
        !isSafeGuardNonBlocking(entry)
      ) {
        continue
      }

      // Check member liveness against threshold so an unguarded outer multisig
      // (e.g. a 2-of-2 Safe) cannot bypass an unverified guard on a member Safe.
      if (!live.has(key)) {
        const msig = readMultisig(entry)
        if (msig) {
          const liveMembers = msig.members.filter(
            (m) => (liveOrigins.get(m.toLowerCase())?.size ?? 0) > 0,
          ).length
          if (liveMembers >= msig.threshold) {
            live.add(key)
            addOrigin(key, entry.address)
            changed = true
          }
        }
      }

      for (const { receiver, perm } of directByFrom.get(key) ?? []) {
        if (perm.permission !== 'act') continue
        if (perm.condition !== undefined) continue
        const receiverEntry = byLower.get(receiver.toLowerCase())
        if (
          receiverEntry !== undefined &&
          (!isZodiacModuleUnblocked(receiverEntry) ||
            !zodiacModuleTargets(receiverEntry, entry.address))
        ) {
          continue
        }
        const origins = liveOrigins.get(receiver.toLowerCase())
        if (!origins) continue
        for (const origin of origins) {
          if (addOrigin(key, origin)) {
            changed = true
          }
        }
      }
    }
  }

  // Any non-burn address (including undiscovered addresses, aliases, and
  // non-independent contracts) could potentially act, so authority fails
  // closed to `unverified` rather than `none`.
  const canBeLive = (addr: ChainSpecificAddress): boolean =>
    !isBurnAddress(addr)

  const hasActiveViaPath = (item: IndexedReceivedPermission): boolean => {
    const receiverKey = item.receiver.toLowerCase()
    if (!live.has(receiverKey)) return false
    const via = item.perm.via ?? []
    const receiverEntry = byLower.get(receiverKey)
    if (receiverEntry !== undefined) {
      if (!isZodiacModuleUnblocked(receiverEntry)) return false
      const lastHop = via[via.length - 1]
      if (
        lastHop !== undefined &&
        !zodiacModuleTargets(receiverEntry, lastHop.address)
      ) {
        return false
      }
    }
    for (let i = 0; i < via.length; i++) {
      const hop = via[i]
      if (hop === undefined) continue
      if (hop.condition !== undefined) return false
      const hopEntry = byLower.get(hop.address.toLowerCase())
      if (
        hopEntry?.proxyType === SAFE_PROXY_TYPE &&
        !isSafeGuardNonBlocking(hopEntry)
      ) {
        return false
      }
      if (hopEntry !== undefined) {
        if (!isZodiacModuleUnblocked(hopEntry)) return false
        const targetHop = i > 0 ? via[i - 1] : undefined
        if (
          targetHop !== undefined &&
          !zodiacModuleTargets(hopEntry, targetHop.address)
        ) {
          return false
        }
      }
    }
    return true
  }

  const isPermissionUnconditionallyActive = (
    item: IndexedReceivedPermission,
  ): boolean => item.perm.condition === undefined && hasActiveViaPath(item)

  const summarizeAuthority = (
    matching: IndexedReceivedPermission[],
    rawHolders: ChainSpecificAddress[],
    hasUnresolved: boolean,
  ): AuthoritySummary => {
    const activeActors = unique(
      matching.filter(isPermissionUnconditionallyActive).map((m) => m.receiver),
    ).sort()
    if (activeActors.length > 0) {
      return { status: 'active', actors: activeActors }
    }

    if (hasUnresolved) {
      return { status: 'unverified' }
    }

    if (matching.some((m) => canBeLive(m.receiver))) {
      return { status: 'unverified' }
    }

    // Any non-burn raw holder that did not resolve into `matching` (either
    // undiscovered, or a non-independent contract with no final receiver)
    // must keep authority `unverified`, never `none`.
    const accountedHolders = new Set<string>()
    for (const m of matching) {
      accountedHolders.add(m.receiver.toLowerCase())
      for (const hop of m.perm.via ?? []) {
        accountedHolders.add(hop.address.toLowerCase())
      }
    }
    for (const holder of rawHolders) {
      if (isBurnAddress(holder)) continue
      const hKey = holder.toLowerCase()
      if (!byLower.has(hKey)) {
        return { status: 'unverified' }
      }
      if (!accountedHolders.has(hKey) && canBeLive(holder)) {
        return { status: 'unverified' }
      }
    }

    return { status: 'none' }
  }

  const result: Record<ChainSpecificAddress, ContractAuthority> = {}

  for (const [key, entry] of byLower) {
    if (entry.type !== 'Contract') continue
    const permConfig = permissionsByAddress.get(key)
    const fromPerms = receivedByFrom.get(key) ?? []

    // 1. General upgrade authority
    const explicitGeneralUpgradeFields: {
      field: string
      perm: RawPermissionConfiguration
    }[] = []
    const explicitNonAdminUpgradeRoles = new Set<string>()
    for (const [field, fieldCfg] of Object.entries(permConfig?.fields ?? {})) {
      for (const p of fieldCfg?.permissions ?? []) {
        if (p.type !== 'upgrade') continue
        explicitGeneralUpgradeFields.push({ field, perm: p })
        if (field !== '$admin') {
          explicitNonAdminUpgradeRoles.add(p.role ?? '.' + field)
        }
      }
    }

    const proxyAuth = getProxyAdminUpgradeAuthority(entry)
    // Unverified source code can never prove `none` (an undetected upgrade path may exist).
    let upgradeUnresolved = entry.unverified === true
    const rawUpgradeHolders: ChainSpecificAddress[] = []

    for (const { field } of explicitGeneralUpgradeFields) {
      if (entry.errors?.[field] !== undefined) {
        upgradeUnresolved = true
      }
      rawUpgradeHolders.push(...toAddressArray(entry.values?.[field]))
    }

    if (proxyAuth.kind === 'verified') {
      rawUpgradeHolders.push(...proxyAuth.admins)
    } else if (proxyAuth.kind === 'unverified') {
      // Unverified proxy admin (e.g. EIP-1967 ownerFallback / zero, Beacon, Diamond,
      // Safe self-upgrade) can never prove `none`. Active explicit grants still win
      // in `summarizeAuthority`.
      upgradeUnresolved = true
    }

    const matchingUpgradePerms = fromPerms.filter(({ perm }) => {
      if (perm.permission !== 'upgrade') return false
      // Do not trust `$admin`-backed upgrade permissions when proxy admin
      // provenance is unverified (e.g. `ownerFallback`, `zero`, `Beacon proxy`),
      // unless a non-`$admin` field explicitly declared that role.
      if (
        proxyAuth.kind !== 'verified' &&
        (perm.role === 'admin' || perm.role === '.$admin') &&
        !explicitNonAdminUpgradeRoles.has(perm.role)
      ) {
        return false
      }
      return true
    })

    const baseUpgrade = summarizeAuthority(
      matchingUpgradePerms,
      rawUpgradeHolders,
      upgradeUnresolved,
    )

    let generalUpgrade: AuthoritySummary = baseUpgrade
    if (
      explicitGeneralUpgradeFields.some((f) => f.perm.gatedBy !== undefined)
    ) {
      const upgradeRoleFields = new Map<string, Set<string>>()
      for (const { field, perm } of explicitGeneralUpgradeFields) {
        const expectedRole = perm.role ?? '.' + field
        let fields = upgradeRoleFields.get(expectedRole)
        if (!fields) {
          fields = new Set()
          upgradeRoleFields.set(expectedRole, fields)
        }
        fields.add(field)
      }

      const gatedActiveActors: ChainSpecificAddress[] = []
      for (const { field, perm } of explicitGeneralUpgradeFields) {
        if (perm.gatedBy === undefined) continue
        if (
          field === '$admin' &&
          proxyAuth.kind !== 'verified' &&
          !explicitNonAdminUpgradeRoles.has(perm.role ?? '.' + field)
        ) {
          continue
        }
        if (
          entry.errors?.[field] !== undefined ||
          entry.errors?.[perm.gatedBy] !== undefined
        ) {
          continue
        }
        const expectedRole = perm.role ?? '.' + field
        if ((upgradeRoleFields.get(expectedRole)?.size ?? 0) > 1) {
          continue
        }

        const gateAddrs = toAddressArray(entry.values?.[perm.gatedBy])
        if (gateAddrs.length === 0) continue
        const gateActors: ChainSpecificAddress[] = []
        let allGatesLive = true
        for (const gateAddr of gateAddrs) {
          const origins = liveOrigins.get(gateAddr.toLowerCase())
          if (!origins || origins.size === 0) {
            allGatesLive = false
            break
          }
          for (const origin of origins) {
            gateActors.push(origin)
          }
        }
        if (!allGatesLive || gateActors.length === 0) continue

        const expectedCondition = interpolateString(perm.condition, entry)
        const holderActors = matchingUpgradePerms
          .filter(
            (item) =>
              item.perm.role === expectedRole &&
              item.perm.condition === expectedCondition &&
              hasActiveViaPath(item),
          )
          .map((item) => item.receiver)

        if (holderActors.length > 0) {
          gatedActiveActors.push(...holderActors, ...gateActors)
        }
      }

      if (gatedActiveActors.length > 0) {
        generalUpgrade = {
          status: 'active',
          actors: unique([
            ...(baseUpgrade.status === 'active'
              ? (baseUpgrade.actors ?? [])
              : []),
            ...gatedActiveActors,
          ]).sort(),
        }
      }
    }

    // 2. Field mutation authority (from `permissions[].mutates` and `dependencies[f] === '$self'`)
    // and standalone retirement authority (from `permissions[].retires`).
    // Track distinct actor fields per `(type, role)` so a colliding permission
    // on another field can never be credited with mutating a dependency or
    // retiring the contract, while multiple permissions on the same actor field
    // (sharing the same holder) still work.
    const roleFields = new Map<string, Set<string>>()
    const mutatorsByField = new Map<
      string,
      { actorField: string; perm: RawPermissionConfiguration }[]
    >()
    const retireMutators: {
      actorField: string
      perm: RawPermissionConfiguration
    }[] = []
    for (const [actorField, fieldCfg] of Object.entries(
      permConfig?.fields ?? {},
    )) {
      for (const p of fieldCfg?.permissions ?? []) {
        const roleKey = `${p.type}|${p.role ?? '.' + actorField}`
        let fields = roleFields.get(roleKey)
        if (!fields) {
          fields = new Set()
          roleFields.set(roleKey, fields)
        }
        fields.add(actorField)
        for (const targetField of p.mutates ?? []) {
          let list = mutatorsByField.get(targetField)
          if (!list) {
            list = []
            mutatorsByField.set(targetField, list)
          }
          list.push({ actorField, perm: p })
        }
        if (p.retires === true) {
          retireMutators.push({ actorField, perm: p })
        }
      }
    }

    const summarizeMutators = (
      mutators: { actorField: string; perm: RawPermissionConfiguration }[],
    ): AuthoritySummary => {
      let unresolved = entry.unverified === true
      const rawHolders: ChainSpecificAddress[] = []
      const matched: IndexedReceivedPermission[] = []

      for (const { actorField, perm } of mutators) {
        if (entry.errors?.[actorField] !== undefined) {
          unresolved = true
          continue
        }
        if (
          actorField === '$admin' &&
          perm.type === 'upgrade' &&
          proxyAuth.kind !== 'verified'
        ) {
          unresolved = true
          continue
        }
        rawHolders.push(...toAddressArray(entry.values?.[actorField]))

        const expectedRole = perm.role ?? '.' + actorField
        if ((roleFields.get(`${perm.type}|${expectedRole}`)?.size ?? 0) > 1) {
          // Two different actor fields share the same `(type, role)`:
          // published permissions cannot distinguish which field fired,
          // so fail closed to `unverified` instead of crediting another field.
          unresolved = true
          continue
        }

        // A conditional permission can never become unconditionally active,
        // and must not match an unconditional sibling on the same field.
        if (perm.condition !== undefined) {
          continue
        }

        const candidates =
          perm.type === 'act' ? (directByFrom.get(key) ?? []) : fromPerms
        for (const item of candidates) {
          if (item.perm.permission !== perm.type) continue
          if (item.perm.role !== expectedRole) continue
          if (perm.type === 'act') {
            const origins =
              item.perm.condition === undefined
                ? liveOrigins.get(item.receiver.toLowerCase())
                : undefined
            if (origins && origins.size > 0) {
              for (const origin of origins) {
                matched.push({ receiver: origin, perm: item.perm })
              }
            } else {
              matched.push(item)
            }
          } else {
            matched.push(item)
          }
        }
      }

      return summarizeAuthority(matched, rawHolders, unresolved)
    }

    const fieldAuthorities: Record<string, AuthoritySummary> = {}
    for (const [targetField, mutators] of mutatorsByField) {
      fieldAuthorities[targetField] = summarizeMutators(mutators)
    }
    const retirementAuthority =
      retireMutators.length > 0 ? summarizeMutators(retireMutators) : undefined

    for (const [targetField, dep] of Object.entries(
      permConfig?.dependencies ?? {},
    )) {
      if (dep !== '$self') continue
      if (fieldAuthorities[targetField]?.status === 'active') continue
      if (live.has(key)) {
        fieldAuthorities[targetField] = {
          status: 'active',
          actors: [entry.address],
        }
      } else if (generalUpgrade.status === 'active') {
        fieldAuthorities[targetField] = generalUpgrade
      } else if (canBeLive(entry.address)) {
        fieldAuthorities[targetField] = { status: 'unverified' }
      } else if (!fieldAuthorities[targetField]) {
        fieldAuthorities[targetField] = { status: 'none' }
      }
    }

    result[entry.address] = {
      generalUpgrade,
      ...(Object.keys(fieldAuthorities).length > 0
        ? { fields: fieldAuthorities }
        : {}),
      ...(retirementAuthority !== undefined
        ? { retirement: retirementAuthority }
        : {}),
    }
  }

  return result
}

function readMultisig(
  entry: EntryParameters,
): { members: ChainSpecificAddress[]; threshold: number } | undefined {
  const rawThreshold = entry.values?.['$threshold']
  if (typeof rawThreshold !== 'number' || rawThreshold <= 0) return undefined
  const members = toAddressArray(entry.values?.['$members'])
  if (members.length === 0) return undefined
  return { members, threshold: rawThreshold }
}
