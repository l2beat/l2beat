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
import { isZeroAddress } from './combinePermissionsIntoDiscovery'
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
const upgradeableTemplate: InlineTemplate = {
  content: 'upgradeable(@self).',
  when: (c) => isUpgradeableContract(c),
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

const NON_UPGRADEABLE_PROXY_TYPES = new Set([
  'immutable',
  'EIP1167 proxy',
  'gnosis safe',
  'gnosis safe zodiac module',
])

// Fields discovery itself understands. Upgrades through them are modelled
// without any annotation, so they never belong on the to-do list.
const BUILTIN_DOLLAR_FIELDS = new Set([
  '$admin',
  '$implementation',
  '$pastUpgrades',
  '$beacon',
  '$libraries',
  '$members',
])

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

  const contractValues = contractValuesForInterpolation(
    structureEntry,
    contractPermission,
  )

  for (const template of [
    addressTemplate,
    addressTypeContractTemplate,
    addressTypeEOATemplate,
    upgradeableTemplate,
    canActIndependentlyTemplate,
    preventActingIndependentlyTemplate,
  ]) {
    if (template.when(structureEntry, contractPermission)) {
      const interpolated = interpolateModelTemplate(
        template.content,
        contractValues,
        addressToNameMap,
      )
      relationsModel.push(interpolated)
    }
  }

  relationsModel.push(
    ...unaccountedFieldFacts(
      structureEntry,
      contractPermission,
      addressToNameMap,
      modelLpFields,
    ),
  )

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
        if (!relationsModel.includes(interpolated)) {
          relationsModel.push(interpolated)
        }
      }
    }
  }
  return relationsModel.join('\n')
}

function unaccountedFieldFacts(
  structureEntry: StructureEntry,
  contractPermission: ContractPermission,
  addressToNameMap: Record<string, string>,
  modelLpFields: ReadonlySet<string> | undefined,
): string[] {
  const fields = findUnaccountedAddressFields(
    structureEntry,
    contractPermission,
    modelLpFields,
  )
  if (fields.length === 0) {
    return []
  }
  const selfName = addressToNameMap[structureEntry.address.toLowerCase()]
  assert(selfName !== undefined, `No model id for ${structureEntry.address}`)
  const selfId = normalizeId(selfName)
  return fields.map(
    (field) => `unaccountedField(${selfId},"${escapeClingoString(field)}").`,
  )
}

// An address field that neither a permission annotation nor the template's
// model.lp reads. Whatever that address can do to this contract is not
// modelled, so the field goes on the researchers' to-do list.
export function findUnaccountedAddressFields(
  structureEntry: StructureEntry,
  contractPermission: ContractPermission,
  modelLpFields: ReadonlySet<string> | undefined,
): string[] {
  if (structureEntry.type !== 'Contract') {
    return []
  }
  const self = structureEntry.address.toLowerCase()
  const builtinAddresses = builtinAddressesOf(structureEntry)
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
    const addresses = toAddressArray(value)
      .map((address) => address.toLowerCase())
      .filter((address) => address !== self)
      .filter((address) => !isZeroAddress(address))
    if (addresses.length === 0) {
      continue
    }
    // A getter that only repeats the implementation or the admin, like
    // `implementation()` on a proxy, adds nothing discovery has not modelled.
    if (addresses.every((address) => builtinAddresses.has(address))) {
      continue
    }
    result.push(field)
  }
  return result.sort()
}

function builtinAddressesOf(structureEntry: StructureEntry): Set<string> {
  const values = structureEntry.values
  const pastImplementations = get$PastUpgrades(values).flatMap(
    ([, , implementations]) => implementations,
  )
  return new Set(
    [
      ...get$Implementations(values),
      ...get$Admins(values),
      ...pastImplementations,
    ].map((address) => address.toLowerCase()),
  )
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
