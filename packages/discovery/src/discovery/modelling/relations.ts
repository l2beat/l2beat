import { ChainSpecificAddress } from '@l2beat/shared-pure'
import {
  type ContractPermission,
  normalizeFieldDependency,
  type RawPermissionConfiguration,
} from '../config/PermissionConfig'
import type { ContractValue, StructureEntry } from '../output/types'
import { getProxyAdminUpgradeAuthority } from '../proxies/proxyUpgradeAuthority'
import { get$Admins, toAddressArray } from '../utils/extractors'
import { interpolateString } from '../utils/interpolateString'
import { isAlias, isBurnAddress, isZeroAddress } from './addressClassification'
import type { DescriptionTable } from './DescriptionTable'
import { interpolateModelTemplate, normalizeId } from './interpolate'

interface InlineTemplate {
  content: string
  when: (
    c: StructureEntry,
    cp: ContractPermission,
    p?: RawPermissionConfiguration,
  ) => boolean
}

const addressTemplate: InlineTemplate = {
  content: 'address(@self,"&$.chain","&$.address:raw").',
  when: () => true,
}
const addressTypeContractTemplate: InlineTemplate = {
  content: 'addressType(@self,contract).',
  when: (c) => c.type === 'Contract' || c.targetType === 'Contract',
}
const addressTypeEOATemplate: InlineTemplate = {
  content: 'addressType(@self,eoa).',
  when: (c) => c.type === 'EOA' || c.targetType === 'EOA',
}
const canActIndependentlyTemplate: InlineTemplate = {
  content: 'canActIndependently(@self).',
  when: (_, cp) => cp.canActIndependently === true,
}
const preventActingIndependentlyTemplate: InlineTemplate = {
  content: 'preventActingIndependently(@self).',
  when: (_, cp) => cp.canActIndependently === false,
}
const permissionTemplate: InlineTemplate = {
  content:
    'permission(&permission.to,"&permission.type",&permission.from,&permission.delay,&permission.description|orNil,&permission.role|quote|orNil).',
  when: () => true,
}
const permissionConditionTemplate: InlineTemplate = {
  content:
    'permissionCondition(&permission.to,"&permission.type",&permission.from,&permission.delay,&permission.description|orNil,&permission.role|quote|orNil,"&permission.condition").',
  when: (_c, _cp, p) => p?.condition !== undefined,
}

export function contractValuesForInterpolation(
  structureEntry: StructureEntry,
  contractPermission: ContractPermission | undefined,
): Record<string, ContractValue | undefined> {
  const values = structureEntry.values
  return {
    '$.chain': ChainSpecificAddress.chain(structureEntry.address),
    '$.address': structureEntry.address.toLowerCase(),
    '$.canActIndependently': contractPermission?.canActIndependently,
    ...values,
  }
}

export function buildPermissionsModel(
  contractPermission: ContractPermission,
  structureEntry: StructureEntry,
  addressToNameMap: Record<string, string>,
  descriptions: DescriptionTable,
  allAddresses?: Set<string>,
): string | undefined {
  if (structureEntry.type === 'Reference') {
    return
  }

  const relationsModel: string[] = []
  const pushUnique = (fact: string) => {
    if (!relationsModel.includes(fact)) {
      relationsModel.push(fact)
    }
  }

  const contractValues = contractValuesForInterpolation(
    structureEntry,
    contractPermission,
  )

  for (const template of [
    addressTemplate,
    addressTypeContractTemplate,
    addressTypeEOATemplate,
    canActIndependentlyTemplate,
    preventActingIndependentlyTemplate,
  ]) {
    if (template.when(structureEntry, contractPermission)) {
      const interpolated = interpolateModelTemplate(
        template.content,
        contractValues,
        addressToNameMap,
      )
      pushUnique(interpolated)
    }
  }

  const issuedPermissions = getPermissionsDefinedOnFields(
    contractPermission,
    structureEntry,
  )

  for (const permission of issuedPermissions) {
    const valuesWithPermission: Record<string, ContractValue | undefined> = {
      ...contractValues,
      'permission.from': structureEntry.address,
      'permission.to': permission.to,
      'permission.type': permission.type,
      'permission.delay':
        typeof permission.delay === 'string'
          ? interpolateString(permission.delay, structureEntry)
          : permission.delay,
      'permission.description': internDescription(
        descriptions,
        interpolateString(permission.description, structureEntry),
      ),
      'permission.condition': interpolateString(
        permission.condition,
        structureEntry,
      ),
      'permission.role': permission.role ?? '.' + permission.field,
    }

    for (const template of [permissionTemplate, permissionConditionTemplate]) {
      const to = String(valuesWithPermission['permission.to']).toLowerCase()
      if (addressToNameMap[to] === undefined) {
        continue
      }
      if (template.when(structureEntry, contractPermission, permission)) {
        const interpolated = interpolateModelTemplate(
          template.content,
          valuesWithPermission,
          addressToNameMap,
        )
        pushUnique(interpolated)
      }
    }
  }

  appendInternalAuthorityFacts(
    structureEntry,
    contractPermission,
    addressToNameMap,
    allAddresses ?? new Set(Object.keys(addressToNameMap)),
    pushUnique,
  )

  return relationsModel.join('\n')
}

function appendInternalAuthorityFacts(
  entry: StructureEntry,
  contractPermission: ContractPermission,
  addressToNameMap: Record<string, string>,
  allAddresses: Set<string>,
  pushUnique: (fact: string) => void,
): void {
  const rawSelfId = addressToNameMap[entry.address.toLowerCase()]
  if (rawSelfId === undefined) return
  const selfId = normalizeId(rawSelfId)

  const resolveId = (addr: ChainSpecificAddress): string | undefined => {
    const raw = addressToNameMap[addr.toLowerCase()]
    return raw !== undefined ? normalizeId(raw) : undefined
  }

  if (isBurnAddress(entry.address)) {
    pushUnique(`burnAddress(${selfId}).`)
  }

  const isEoa = entry.type === 'EOA' || entry.targetType === 'EOA'
  if (isEoa && !isBurnAddress(entry.address)) {
    if (isAlias(entry.address, allAddresses)) {
      pushUnique(`l2Alias(${selfId}).`)
    } else {
      pushUnique(`eoaProvenLive(${selfId}).`)
    }
  }

  if (contractPermission.canOriginate === true) {
    pushUnique(`canOriginate(${selfId}).`)
  } else if (contractPermission.canOriginate === false) {
    pushUnique(`cannotOriginate(${selfId}).`)
  }

  if (entry.proxyType === 'gnosis safe') {
    const safeGuard = entry.values?.['$safeGuard']
    if (typeof safeGuard !== 'string') {
      pushUnique(`safeGuardUnverified(${selfId}).`)
    } else if (!isZeroAddress(ChainSpecificAddress(safeGuard))) {
      const guardId = resolveId(ChainSpecificAddress(safeGuard))
      if (guardId !== undefined) {
        pushUnique(`safeGuard(${selfId},${guardId}).`)
      } else {
        pushUnique(`safeGuardUnverified(${selfId}).`)
      }
    }
    const safeModuleGuard = entry.values?.['$safeModuleGuard']
    if (
      typeof safeModuleGuard !== 'string' ||
      !isZeroAddress(ChainSpecificAddress(safeModuleGuard))
    ) {
      pushUnique(`safeModuleGuardUnverified(${selfId}).`)
    }
    const modules = toAddressArray(entry.values?.['GnosisSafe_modules'])
    for (const mod of modules) {
      if (!isBurnAddress(mod) && resolveId(mod) === undefined) {
        pushUnique(`safeHasUnmodeledModule(${selfId}).`)
      }
    }
  }

  const isContract =
    entry.type === 'Contract' || entry.targetType === 'Contract'
  if (!isContract) return

  if (
    entry.proxyType === 'EIP1967 proxy' &&
    entry.values?.['$immutable'] !== true
  ) {
    pushUnique(`eip1967Proxy(${selfId}).`)
  }

  const formatCond = (cond: string | undefined): string => {
    const resolved = interpolateString(cond, entry)
    return resolved === undefined ? 'nil' : JSON.stringify(resolved)
  }

  // Single source of truth for general upgrade authority:
  // 1. Explicit `upgrade` permissions in template/config (defaulting to general unless `scope: 'scoped'`).
  // 2. Proxy detector admin provenance via `getProxyAdminUpgradeAuthority`.
  let hasExplicitUpgrade = false
  const adminManualPermissions: RawPermissionConfiguration[] = []

  for (const [field, fieldConfig] of Object.entries(
    contractPermission.fields ?? {},
  )) {
    for (const perm of fieldConfig?.permissions ?? []) {
      if (perm.type !== 'upgrade') continue
      if (field === '$admin') {
        adminManualPermissions.push(perm)
        continue
      }
      if (perm.scope === 'scoped') continue
      hasExplicitUpgrade = true
      const cond = formatCond(perm.condition)
      const rawValue = entry.values?.[field]
      if (rawValue === undefined) {
        pushUnique(`unverifiedGeneralUpgrade(${selfId}).`)
        continue
      }
      const targets = toAddressArray(rawValue)
      for (const to of targets) {
        const toId = resolveId(to)
        if (toId !== undefined) {
          pushUnique(`proxyGeneralUpgrade(${toId},${selfId},${cond}).`)
        } else if (!isBurnAddress(to)) {
          pushUnique(`unverifiedGeneralUpgrade(${selfId}).`)
        }
      }
    }
  }

  const nonScopedAdminPerms = adminManualPermissions.filter(
    (p) => p.scope !== 'scoped',
  )
  const adminScopeIsScoped =
    adminManualPermissions.length > 0 && nonScopedAdminPerms.length === 0
  const adminScopeIsGeneral = nonScopedAdminPerms.some(
    (p) => p.scope === 'general',
  )
  const adminUnconditional = nonScopedAdminPerms.some(
    (p) => p.condition === undefined,
  )
  const adminCond =
    nonScopedAdminPerms.length === 0 || adminUnconditional
      ? 'nil'
      : formatCond(nonScopedAdminPerms[0]?.condition)

  const emitAdminGeneral = (targets: ChainSpecificAddress[]) => {
    for (const to of targets) {
      const toId = resolveId(to)
      if (toId !== undefined) {
        pushUnique(`proxyGeneralUpgrade(${toId},${selfId},${adminCond}).`)
      } else if (!isBurnAddress(to)) {
        pushUnique(`unverifiedGeneralUpgrade(${selfId}).`)
      }
    }
  }

  if (!adminScopeIsScoped) {
    const proxyAuth = getProxyAdminUpgradeAuthority(entry)
    const admins = get$Admins(entry.values)
    if (nonScopedAdminPerms.length > 0 && admins.length === 0) {
      pushUnique(`unverifiedGeneralUpgrade(${selfId}).`)
    } else if (proxyAuth.kind === 'verified') {
      emitAdminGeneral(proxyAuth.admins)
    } else if (adminScopeIsGeneral) {
      if (admins.length > 0) {
        emitAdminGeneral(admins)
      } else {
        pushUnique(`unverifiedGeneralUpgrade(${selfId}).`)
      }
    } else if (
      proxyAuth.kind === 'unverified' &&
      (!hasExplicitUpgrade || nonScopedAdminPerms.length > 0)
    ) {
      pushUnique(`unverifiedGeneralUpgrade(${selfId}).`)
    }
  }

  // Internal field replacement control facts
  for (const [field, rawDep] of Object.entries(
    contractPermission.dependencies ?? {},
  )) {
    const dep = normalizeFieldDependency(rawDep)
    if (!dep || dep.kind !== 'mutable') continue

    const op = dep.operation
    pushUnique(
      `declaredFieldControl(${selfId},${JSON.stringify(field)},${JSON.stringify(op)}).`,
    )
    let anyResolvedOrBurn = false
    for (const ctrlField of dep.controlledBy) {
      if (ctrlField === '$self') {
        pushUnique(
          `fieldControl(${selfId},${selfId},${JSON.stringify(field)},${JSON.stringify(op)},nil).`,
        )
        anyResolvedOrBurn = true
        continue
      }
      const ctrlPerms =
        contractPermission.fields?.[ctrlField]?.permissions ?? []
      const allConditional =
        ctrlPerms.length > 0 &&
        ctrlPerms.every((p) => p.condition !== undefined)
      const cond = allConditional ? formatCond(ctrlPerms[0]?.condition) : 'nil'
      const rawVal = entry.values?.[ctrlField]
      if (rawVal === undefined) {
        pushUnique(
          `fieldControlUnresolved(${selfId},${JSON.stringify(field)},${JSON.stringify(op)}).`,
        )
        continue
      }
      const holders = toAddressArray(rawVal)
      for (const holder of holders) {
        const holderId = resolveId(holder)
        if (holderId !== undefined) {
          pushUnique(
            `fieldControl(${holderId},${selfId},${JSON.stringify(field)},${JSON.stringify(op)},${cond}).`,
          )
          anyResolvedOrBurn = true
        } else if (isBurnAddress(holder)) {
          anyResolvedOrBurn = true
        } else {
          pushUnique(
            `fieldControlUnresolved(${selfId},${JSON.stringify(field)},${JSON.stringify(op)}).`,
          )
        }
      }
    }
    if (!anyResolvedOrBurn && dep.controlledBy.length > 0) {
      pushUnique(
        `fieldControlUnresolved(${selfId},${JSON.stringify(field)},${JSON.stringify(op)}).`,
      )
    }
  }
}

function internDescription(
  descriptions: DescriptionTable,
  text: string | undefined,
): string | undefined {
  return text === undefined ? undefined : descriptions.intern(text)
}

export function getPermissionsDefinedOnFields(
  contractPermission: ContractPermission,
  structureEntry: StructureEntry,
): (RawPermissionConfiguration & {
  to: ChainSpecificAddress
  field: string
})[] {
  const issuedPermissions = Object.entries(
    contractPermission.fields ?? {},
  ).flatMap(([field, values]) => {
    return (
      values?.permissions?.flatMap((permission) => {
        return toAddressArray(structureEntry.values?.[field]).map((to) => {
          return {
            ...permission,
            to,
            field,
          }
        })
      }) ?? []
    )
  })
  const adminPermissions = getPermissionsForAdmins(structureEntry)
  adminPermissions.forEach((ap) => {
    // add admin permission only if there's no existing upgrade permission for that address
    if (
      issuedPermissions.find((p) => p.type === 'upgrade' && p.to === ap.to) ===
      undefined
    ) {
      issuedPermissions.push(ap)
    }
  })
  return issuedPermissions
}

export function getPermissionsForAdmins(
  structureEntry: StructureEntry,
): (RawPermissionConfiguration & {
  to: ChainSpecificAddress
  field: string
})[] {
  const admins = get$Admins(structureEntry.values)
  return admins.map((admin) => {
    return {
      to: admin,
      type: 'upgrade',
      delay: 0,
      role: 'admin',
      field: '$admin',
    }
  })
}
