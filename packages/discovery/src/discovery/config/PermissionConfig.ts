import { v } from '@l2beat/validate'
import { AddressKey } from './AddressKey'
import { resolveConfig, resolveContract } from './resolveUtils'

export const BasePermissionEntries = [
  'member',
  'act',
  'interact',
  'upgrade',
] as const

export type Permission = v.infer<typeof Permission>
export const Permission = v.enum(BasePermissionEntries)

export type UpgradeScope = v.infer<typeof UpgradeScope>
export const UpgradeScope = v.enum(['general', 'scoped'])

export type DependencyOperation = v.infer<typeof DependencyOperation>
export const DependencyOperation = v.enum(['overwrite', 'removeOrFreeze'])

export type NormalizedFieldDependency =
  | false
  | {
      kind: 'fixed'
      selectorPinned?: boolean
    }
  | {
      kind: 'mutable'
      operation: DependencyOperation
      controlledBy: string[]
      selectorPinned?: boolean
    }

export type FieldDependency = v.infer<typeof FieldDependency>
export const FieldDependency = v.union([
  v.literal(false),
  v.string(),
  v.strictObject({
    kind: v.literal('fixed'),
    selectorPinned: v.boolean().optional(),
  }),
  v.strictObject({
    kind: v.literal('mutable'),
    operation: DependencyOperation.default('overwrite'),
    controlledBy: v.array(v.string()),
    selectorPinned: v.boolean().optional(),
  }),
])

export function normalizeFieldDependency(
  dep: FieldDependency | undefined,
): NormalizedFieldDependency | undefined {
  if (dep === undefined) return undefined
  if (dep === false) return false
  if (typeof dep === 'string') {
    if (dep === 'fixed') return { kind: 'fixed' }
    return { kind: 'mutable', operation: 'overwrite', controlledBy: [dep] }
  }
  return dep
}

export type RawPermissionConfiguration = v.infer<
  typeof RawPermissionConfiguration
>
export const RawPermissionConfiguration = v.object({
  type: Permission,
  delay: v.union([v.number(), v.string()]).default(0),
  description: v.string().optional(),
  condition: v.string().optional(),
  role: v.string().optional(),
  scope: UpgradeScope.optional(),
})

export type ContractPermissionField = v.infer<typeof ContractPermissionField>
export const _ContractPermissionField = {
  permissions: v.array(RawPermissionConfiguration).optional(),
}
export const ContractPermissionField = v.object(_ContractPermissionField)

export const _ContractPermission = {
  canActIndependently: v.boolean().optional(),
  canOriginate: v.boolean().optional(),
  dependencies: v.record(v.string(), FieldDependency).optional(),
  fields: v.record(v.string(), ContractPermissionField).optional(),
}
export type ContractPermissionLayer = v.infer<typeof ContractPermissionLayer>
export const ContractPermissionLayer = v.object(_ContractPermission)

export type ContractPermission = ReturnType<typeof resolveContractPermission>
export const ContractPermission = ContractPermissionLayer.transform(
  resolveContractPermission,
)

export function resolveContractPermission(layer: ContractPermissionLayer) {
  return resolveContract(_ContractPermission, _ContractPermissionField, layer, {
    fields: {},
  })
}

export const _PermissionsConfig = {
  overrides: v.record(AddressKey, ContractPermissionLayer).optional(),
}
export type PermissionsConfigLayer = v.infer<typeof PermissionsConfigLayer>
export const PermissionsConfigLayer = v.object(_PermissionsConfig)

export type PermissionsConfig = ReturnType<typeof resolvePermissionsConfig>
export const PermissionsConfig = PermissionsConfigLayer.transform(
  resolvePermissionsConfig,
)

export function resolvePermissionsConfig(layer: PermissionsConfigLayer) {
  return resolveConfig(_PermissionsConfig, layer, {}, resolveContractPermission)
}
