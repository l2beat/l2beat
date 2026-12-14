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

interface IndexedReceivedPermission {
  receiver: ChainSpecificAddress
  perm: ReceivedPermission
}

const SAFE_PROXY_TYPE = 'gnosis safe'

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
    if (permissionsByAddress.get(key)?.canActIndependently === true) {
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
        if (perm.role === 'member') continue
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

  // Least fixpoint 2: actors that could potentially execute (used to distinguish
  // `none` from `unverified`, failing safe to `unverified` on anything unproven).
  const potential = new Set<string>(live)
  for (const [key, entry] of byLower) {
    if (isBurnAddress(entry.address)) continue
    if (entry.type === 'EOA') {
      // Non-burn EOAs including L1->L2 aliases can potentially act.
      potential.add(key)
      continue
    }
    if (entry.type !== 'Contract') continue
    const msig = readMultisig(entry)
    if (!msig) {
      // Any non-burn, non-multisig contract might have an execution path.
      potential.add(key)
      continue
    }
    if (entry.proxyType === SAFE_PROXY_TYPE) {
      if (!isSafeGuardNonBlocking(entry)) {
        potential.add(key)
        continue
      }
      const modules = toAddressArray(entry.values?.['GnosisSafe_modules'])
      if (modules.some((m) => !isBurnAddress(m))) {
        potential.add(key)
        continue
      }
    }
  }

  let potChanged = true
  while (potChanged) {
    potChanged = false
    for (const [key, entry] of byLower) {
      if (potential.has(key) || entry.type !== 'Contract') continue
      if (isBurnAddress(entry.address)) continue
      const msig = readMultisig(entry)
      if (!msig) continue
      const potMembers = msig.members.filter((m) => {
        if (isBurnAddress(m)) return false
        const mKey = m.toLowerCase()
        // Undiscovered non-burn member could be live.
        return !byLower.has(mKey) || potential.has(mKey)
      }).length
      if (potMembers >= msig.threshold) {
        potential.add(key)
        potChanged = true
      }
    }
  }

  const canBeLive = (addr: ChainSpecificAddress): boolean => {
    if (isBurnAddress(addr)) return false
    const key = addr.toLowerCase()
    // Undiscovered non-burn holder must resolve to unverified, never none.
    if (!byLower.has(key)) return true
    return potential.has(key)
  }

  const isPermissionUnconditionallyActive = (
    item: IndexedReceivedPermission,
  ): boolean => {
    if (!live.has(item.receiver.toLowerCase())) return false
    if (item.perm.condition !== undefined) return false
    for (const hop of item.perm.via ?? []) {
      if (hop.condition !== undefined) return false
      const hopEntry = byLower.get(hop.address.toLowerCase())
      if (
        hopEntry?.proxyType === SAFE_PROXY_TYPE &&
        !isSafeGuardNonBlocking(hopEntry)
      ) {
        return false
      }
    }
    return true
  }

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
      // Unverified proxy admin (e.g. EIP-1967 ownerFallback / zero, Beacon, Diamond)
      // cannot prove `none` unless overridden by a verified non-$admin upgrade declaration.
      if (
        explicitGeneralUpgradeFields.length === 0 ||
        explicitGeneralUpgradeFields.some((f) => f.field === '$admin')
      ) {
        upgradeUnresolved = true
      }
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

    const generalUpgrade = summarizeAuthority(
      matchingUpgradePerms,
      rawUpgradeHolders,
      upgradeUnresolved,
    )

    // 2. Field mutation authority (from `permissions[].mutates` and `dependencies[f] === '$self'`)
    // Count `(type, role)` declarations across ALL fields on this contract so a
    // colliding permission on another field can never be credited with mutating a dependency.
    const roleCounts = new Map<string, number>()
    const mutatorsByField = new Map<
      string,
      { actorField: string; perm: RawPermissionConfiguration }[]
    >()
    for (const [actorField, fieldCfg] of Object.entries(
      permConfig?.fields ?? {},
    )) {
      for (const p of fieldCfg?.permissions ?? []) {
        const roleKey = `${p.type}|${p.role ?? '.' + actorField}`
        roleCounts.set(roleKey, (roleCounts.get(roleKey) ?? 0) + 1)
        for (const targetField of p.mutates ?? []) {
          let list = mutatorsByField.get(targetField)
          if (!list) {
            list = []
            mutatorsByField.set(targetField, list)
          }
          list.push({ actorField, perm: p })
        }
      }
    }

    const fieldAuthorities: Record<string, AuthoritySummary> = {}
    for (const [targetField, mutators] of mutatorsByField) {
      let fieldUnresolved = entry.unverified === true
      const rawFieldHolders: ChainSpecificAddress[] = []
      const matched: IndexedReceivedPermission[] = []

      for (const { actorField, perm } of mutators) {
        if (entry.errors?.[actorField] !== undefined) {
          fieldUnresolved = true
        }
        rawFieldHolders.push(...toAddressArray(entry.values?.[actorField]))

        const expectedRole = perm.role ?? '.' + actorField
        if ((roleCounts.get(`${perm.type}|${expectedRole}`) ?? 0) > 1) {
          // Two permissions on this contract share the same `(type, role)`:
          // published permissions cannot distinguish which declaration fired,
          // so fail closed to `unverified` instead of crediting another field.
          fieldUnresolved = true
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

      fieldAuthorities[targetField] = summarizeAuthority(
        matched,
        rawFieldHolders,
        fieldUnresolved,
      )
    }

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
