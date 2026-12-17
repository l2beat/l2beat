import { ChainSpecificAddress } from '@l2beat/shared-pure'
import type {
  ContractPermission,
  RawPermissionConfiguration,
} from '../config/PermissionConfig'
import type { ContractValue, StructureEntry } from '../output/types'
import { get$Admins, toAddressArray } from '../utils/extractors'
import { interpolateString } from '../utils/interpolateString'
import type { DescriptionTable } from './DescriptionTable'
import { interpolateModelTemplate } from './interpolate'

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
const permissionGatedByTemplate: InlineTemplate = {
  content:
    'permissionGatedBy(&permission.from,"&permission.type",&permission.delay,&permission.description|orNil,&permission.role|quote|orNil,"&permission.condition",&permission.gate).',
  when: (_c, _cp, p) => p?.gatedBy !== undefined,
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

    if (permission.gatedBy !== undefined) {
      for (const gateAddr of toAddressArray(
        structureEntry.values?.[permission.gatedBy],
      )) {
        if (addressToNameMap[gateAddr.toLowerCase()] === undefined) {
          continue
        }
        const interpolated = interpolateModelTemplate(
          permissionGatedByTemplate.content,
          { ...valuesWithPermission, 'permission.gate': gateAddr },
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
