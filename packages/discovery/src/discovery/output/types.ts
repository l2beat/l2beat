import type { ChainSpecificAddress, Hash256 } from '@l2beat/shared-pure'
import type { Analysis } from '../analysis/AddressAnalyzer'
import type { ContractValueType, CriticalFlag } from '../config/ColorConfig'
import type { Permission } from '../config/PermissionConfig'
import type { ContractFieldSeverity } from '../config/StructureConfig'

export type ContractValue =
  | string
  | number
  | boolean
  | ContractValue[]
  | { [key: string]: ContractValue | undefined }

export interface StructureOutput {
  name: string
  blockNumber?: number
  timestamp: number
  entries: StructureEntry[]
  abis: Record<string, string[]>
  configHash: Hash256
  usedTemplates: Record<string, Hash256>
  usedBlockNumbers: Record<string, number>
}

export interface DiscoveryOutput {
  name: string
  blockNumber?: number
  timestamp: number
  entries: EntryParameters[]
  abis: Record<string, string[]>
  configHash: Hash256
  usedTemplates: Record<string, Hash256>
  usedBlockNumbers: Record<string, number>
  permissionsConfigHash?: Hash256
  modelledAgainst: Record<string, Hash256>
  permissions?: Record<ChainSpecificAddress, PermissionEntry>
}

export interface DiscoveryCustomType {
  typeCaster?: string
  arg?: Record<string, string | number>
}

export interface FieldMeta {
  description?: string
  severity?: ContractFieldSeverity
  type?: ContractValueType[] | ContractValueType
}

export interface ResolvedPermissionPath {
  address: ChainSpecificAddress
  delay?: number
  condition?: string
}

export interface ResolvedPermissionDetails {
  permission: Permission
  delay?: number
  description?: string
  role?: string
  condition?: string
  via?: ResolvedPermissionPath[]
}

export type ReceivedPermission = ResolvedPermissionDetails & {
  from: ChainSpecificAddress
}

export type ExternalReference = {
  text: string
  href: string
}

export interface ContractCategory {
  name: string
  priority: number
}

export type StructureEntry = {
  type: Analysis['type']
  address: ChainSpecificAddress
  name?: string
  implementationNames?: Record<ChainSpecificAddress, string>
  template?: string
  sourceHashes?: (string | undefined)[]
  unverified?: true
  deployerAddress?: ChainSpecificAddress
  sinceTimestamp?: number
  sinceBlock?: number
  proxyType?: string
  values?: Record<string, ContractValue | undefined>
  errors?: Record<string, string>
  ignoreInWatchMode?: string[]
  usedTypes?: DiscoveryCustomType[]
  targetType?: Analysis['type']
  targetProject?: string
}

export type ColorEntry = {
  name?: string
  description?: string
  critical?: CriticalFlag
  fieldMeta?: Record<string, FieldMeta>
  references?: ExternalReference[]
  category?: ContractCategory
}

export type UnknownControlReason =
  | 'unmodelled'
  | 'restricted_router'
  | 'unverified'
  | 'no_upgrade_permission'
  | 'undiscovered'
  | 'undiscovered_member'
  | 'incomplete_multisig'
  | 'depth_exceeded'

export type UnknownPermissionEntry = {
  reasons?: UnknownControlReason[]
  unaccountedFields?: string[]
  receivedPermissions?: ReceivedPermission[]
  canUpgrade?: boolean
}

export type PermissionEntry = {
  receivedPermissions?: ReceivedPermission[]
  directlyReceivedPermissions?: ReceivedPermission[]
  eoaWithUpgradePermissions?: boolean
  unknownControl?: UnknownPermissionEntry
}

export type EntryParameters = StructureEntry & ColorEntry & PermissionEntry

export interface ColorOutput {
  entries: ColorEntry[]
}

export type PermissionsOutput = {
  eoasWithUpgradePermissions?: ChainSpecificAddress[]
  permissionsConfigHash: Hash256
  modelledAgainst: Record<string, Hash256>
  permissions: {
    receiver: ChainSpecificAddress
    permission: Permission
    from: ChainSpecificAddress
    delay?: number
    description?: string
    condition?: string
    via?: {
      address: ChainSpecificAddress
      delay?: number
      condition?: string
    }[]
    isFinal: boolean
    role?: string
  }[]
}

export type AuthorityStatus = 'active' | 'none' | 'unverified'

export interface AuthoritySummary {
  status: AuthorityStatus
  actors?: ChainSpecificAddress[]
}

export interface ContractAuthority {
  generalUpgrade: AuthoritySummary
  fields?: Record<string, AuthoritySummary>
  retirement?: AuthoritySummary
}

export type MutabilityVerdict =
  | 'upgradeable'
  | 'replaceable'
  | 'immutable'
  | 'unknown'

export interface ReplacementStep {
  via: ChainSpecificAddress
  field?: string
  operation: 'upgrade' | 'overwrite' | 'retire'
  actors?: ChainSpecificAddress[]
}

export interface ContractMutabilityOutput {
  verdict: MutabilityVerdict
  actors?: ChainSpecificAddress[]
  replacedVia?: ReplacementStep[]
  blockedBy?: ChainSpecificAddress[]
  reasons?: string[]
}
