import type { ChainSpecificAddress, Hash256 } from '@l2beat/shared-pure'
import type { Analysis } from '../analysis/AddressAnalyzer'
import type { ContractValueType, CriticalFlag } from '../config/ColorConfig'
import type {
  DependencyOperation,
  Permission,
} from '../config/PermissionConfig'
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

export type AuthorityStatus = 'live' | 'dead' | 'unverified'

export interface AuthoritySummary {
  status: AuthorityStatus
  operation?: DependencyOperation
  actors?: ChainSpecificAddress[]
}

export interface ContractAuthority {
  generalUpgrade?: AuthoritySummary
  fields?: Record<string, AuthoritySummary>
}

export type MutabilityVerdict =
  | 'upgradeable'
  | 'replaceable'
  | 'immutable'
  | 'unknown'

export interface ReplacementStep {
  via: ChainSpecificAddress
  field: string
  operation: 'upgrade' | DependencyOperation
  actors?: ChainSpecificAddress[]
}

export type MutabilityReason =
  | { kind: 'staleAuthority' }
  | { kind: 'missingRetirementScope' }
  | { kind: 'explicitUnknownRetirement'; reason?: string }
  | { kind: 'unverifiedGeneralUpgrade' }
  | { kind: 'untypedReference'; caller: string; field: string }
  | { kind: 'unverifiedFieldAuthority'; caller: string; field: string }
  | {
      kind: 'unverifiedRemoveOrFreeze'
      caller: string
      field: string
      status: AuthorityStatus
      selectorPinned?: boolean
    }
  | { kind: 'unprovenCaller'; caller: string; field: string }
  | { kind: 'noModeledCallerPath' }
  | { kind: 'bytecodeLiteral'; caller: string }
  | { kind: 'erroredField'; caller: string; field: string }
  | { kind: 'unseenReferenceStub'; contract: string }
  | { kind: 'proxyShellPrecompile' }
  | { kind: 'missingMutabilityAnalysis' }

export interface SettlementConstraint {
  bound: string
  trigger?: string
}

export interface ContractMutabilityOutput {
  verdict: MutabilityVerdict
  actors?: ChainSpecificAddress[]
  replacedVia?: ReplacementStep[]
  blockedBy?: ChainSpecificAddress[]
  settlements?: SettlementConstraint[]
  reasons?: MutabilityReason[]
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
  mutability?: Record<ChainSpecificAddress, ContractMutabilityOutput>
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

export type PermissionEntry = {
  receivedPermissions?: ReceivedPermission[]
  directlyReceivedPermissions?: ReceivedPermission[]
  eoaWithUpgradePermissions?: boolean
}

export type EntryParameters = StructureEntry & ColorEntry & PermissionEntry

export interface ColorOutput {
  entries: ColorEntry[]
}

export type PermissionsOutput = {
  eoasWithUpgradePermissions?: ChainSpecificAddress[]
  permissionsConfigHash: Hash256
  modelledAgainst: Record<string, Hash256>
  authority?: Record<ChainSpecificAddress, ContractAuthority>
  mutability?: Record<ChainSpecificAddress, ContractMutabilityOutput>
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
