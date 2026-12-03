import { assert, ChainSpecificAddress } from '@l2beat/shared-pure'
import type {
  ContractPermission,
  RawPermissionConfiguration,
} from '../config/PermissionConfig'
import type { ContractValue, StructureEntry } from '../output/types'
import {
  get$Admins,
  get$Implementations,
  get$PastUpgrades,
  toAddressArray,
} from '../utils/extractors'
import { interpolateString } from '../utils/interpolateString'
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
const zeroAddressTemplate: InlineTemplate = {
  content: 'zeroAddress(@self).',
  when: (c) => isZeroAddress(c.address),
}
const unverifiedTemplate: InlineTemplate = {
  content: 'unverified(@self).',
  when: (c) => c.type === 'Contract' && c.unverified === true,
}
const upgradeableTemplate: InlineTemplate = {
  content: 'upgradeable(@self).',
  when: (c) => isUpgradeableContract(c),
}
const canActIndependentlyTemplate: InlineTemplate = {
  content: 'explicitCanActIndependently(@self).',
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

const MAX_INDIVIDUAL_UNDISCOVERED_PER_GROUP = 5

const NON_UPGRADEABLE_PROXY_TYPES = new Set([
  'immutable',
  'EIP1167 proxy',
  'gnosis safe',
  'gnosis safe zodiac module',
])

const BUILTIN_DOLLAR_FIELDS = new Set([
  '$admin',
  '$implementation',
  '$pastUpgrades',
  '$beacon',
  '$libraries',
  '$members',
])

export function isZeroAddress(address: string): boolean {
  const hexAddr = address.split(':0x')[1]
  return hexAddr !== undefined && BigInt('0x' + hexAddr) === 0n
}

function isUpgradeableContract(entry: StructureEntry): boolean {
  if (entry.type !== 'Contract') return false
  if (entry.values?.$immutable === true) return false
  if (get$Admins(entry.values).length > 0) return true
  return (
    entry.proxyType !== undefined &&
    !NON_UPGRADEABLE_PROXY_TYPES.has(entry.proxyType)
  )
}

function escapeClingoString(value: string): string {
  return value.replaceAll('\\', '\\\\').replaceAll('"', '\\"')
}

function ensureTargetInAddressMap(
  rawTo: string,
  localAddressMap: Record<string, string>,
  relationsModel: string[],
): void {
  const lowerTo = rawTo.toLowerCase()
  if (localAddressMap[lowerTo] !== undefined) {
    return
  }
  const parsed = ChainSpecificAddress.tryParse(rawTo)
  assert(
    parsed !== undefined,
    `Permission target "${rawTo}" is not a valid ChainSpecificAddress`,
  )
  const targetId = normalizeId(lowerTo)
  const chain = ChainSpecificAddress.chain(parsed)
  localAddressMap[lowerTo] = targetId
  const addrFact = `address(${targetId},"${chain}","${parsed}").`
  if (!relationsModel.includes(addrFact)) {
    relationsModel.push(addrFact)
  }
  const kindFact = isZeroAddress(parsed)
    ? `zeroAddress(${targetId}).`
    : `undiscovered(${targetId}).`
  if (!relationsModel.includes(kindFact)) {
    relationsModel.push(kindFact)
  }
}

export function buildPermissionsModel(
  contractPermission: ContractPermission,
  structureEntry: StructureEntry,
  addressToNameMap: Record<string, string>,
  descriptions: DescriptionTable,
  modelLpFields?: ReadonlySet<string>,
): string | undefined {
  if (structureEntry.type === 'Reference') {
    return
  }

  const relationsModel: string[] = []
  const localAddressMap: Record<string, string> = { ...addressToNameMap }
  const contractValues = contractValuesForInterpolation(
    structureEntry,
    contractPermission,
  )

  for (const template of [
    addressTemplate,
    addressTypeContractTemplate,
    addressTypeEOATemplate,
    zeroAddressTemplate,
    unverifiedTemplate,
    upgradeableTemplate,
    canActIndependentlyTemplate,
    preventActingIndependentlyTemplate,
  ]) {
    if (template.when(structureEntry, contractPermission)) {
      relationsModel.push(
        interpolateModelTemplate(
          template.content,
          contractValues,
          localAddressMap,
        ),
      )
    }
  }

  const selfName = localAddressMap[structureEntry.address.toLowerCase()]
  if (structureEntry.type === 'Contract' && selfName !== undefined) {
    const selfId = normalizeId(selfName)
    for (const field of findUnaccountedAddressFields(
      structureEntry,
      contractPermission,
      modelLpFields,
    )) {
      relationsModel.push(
        `unaccountedField(${selfId},"${escapeClingoString(field)}").`,
      )
    }
  }

  const issuedPermissions = getPermissionsDefinedOnFields(
    contractPermission,
    structureEntry,
  )

  // Count undiscovered non-zero targets per (field, type) group so large
  // un-crawled role lists (e.g. 2,000+ exchange operators) collapse into one
  // unknown(Contract) fact instead of exceeding Clingo's program size limit.
  const undiscoveredCounts = new Map<string, Set<string>>()
  for (const permission of issuedPermissions) {
    const lowerTo = permission.to.toLowerCase()
    if (addressToNameMap[lowerTo] === undefined && !isZeroAddress(lowerTo)) {
      const groupKey = `${permission.field}:${permission.type}`
      const set = undiscoveredCounts.get(groupKey) ?? new Set<string>()
      set.add(lowerTo)
      undiscoveredCounts.set(groupKey, set)
    }
  }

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

    const rawTo = String(valuesWithPermission['permission.to'])
    const lowerTo = rawTo.toLowerCase()
    const groupKey = `${permission.field}:${permission.type}`
    const undiscoveredCount = undiscoveredCounts.get(groupKey)?.size ?? 0
    if (
      addressToNameMap[lowerTo] === undefined &&
      !isZeroAddress(lowerTo) &&
      undiscoveredCount > MAX_INDIVIDUAL_UNDISCOVERED_PER_GROUP
    ) {
      const collapsed = interpolateModelTemplate(
        'undiscoveredTargetPermission(@self,"&permission.type",&permission.delay,&permission.description|orNil,&permission.role|quote|orNil,&permission.condition|quote|orNil).',
        valuesWithPermission,
        localAddressMap,
      )
      if (!relationsModel.includes(collapsed)) {
        relationsModel.push(collapsed)
      }
      continue
    }

    ensureTargetInAddressMap(rawTo, localAddressMap, relationsModel)

    for (const template of [permissionTemplate, permissionConditionTemplate]) {
      if (template.when(structureEntry, contractPermission, permission)) {
        const interpolated = interpolateModelTemplate(
          template.content,
          valuesWithPermission,
          localAddressMap,
        )
        if (!relationsModel.includes(interpolated)) {
          relationsModel.push(interpolated)
        }
      }
    }
  }
  return relationsModel.join('\n')
}

export function findUnaccountedAddressFields(
  structureEntry: StructureEntry,
  contractPermission: ContractPermission,
  modelLpFields?: ReadonlySet<string>,
): string[] {
  if (structureEntry.type !== 'Contract') {
    return []
  }
  const selfLower = structureEntry.address.toLowerCase()
  const knownBuiltinAddresses = new Set<string>([
    ...get$Implementations(structureEntry.values).map((a) => a.toLowerCase()),
    ...get$Admins(structureEntry.values).map((a) => a.toLowerCase()),
    ...get$PastUpgrades(structureEntry.values)
      .flatMap(([, , impls]) => impls)
      .map((a) => a.toLowerCase()),
  ])
  const result: string[] = []
  for (const [field, value] of Object.entries(structureEntry.values ?? {})) {
    if (BUILTIN_DOLLAR_FIELDS.has(field)) {
      continue
    }
    if (contractPermission.fields?.[field]?.permissions !== undefined) {
      continue
    }
    if (modelLpFields?.has(field)) {
      continue
    }
    const addresses = toAddressArray(value).filter(
      (addr) => !isZeroAddress(addr) && addr.toLowerCase() !== selfLower,
    )
    if (
      addresses.length > 0 &&
      !addresses.every((addr) => knownBuiltinAddresses.has(addr.toLowerCase()))
    ) {
      result.push(field)
    }
  }
  return result.sort()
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
