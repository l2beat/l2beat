export {
  createSharedProviders,
  DiscoverCommandArgs,
  discover,
} from './cli/discoverCommand'
export { modelPermissionsCommand } from './cli/modelPermissionsCommand'
export {
  getChainConfig,
  getChainConfigs,
  getChainFullName,
  getChainShortName,
  getDiscoveryCoingeckoConfig,
  isChainShortName,
} from './config/config.discovery'
export type {
  DiscoveryChainConfig,
  DiscoveryModuleConfig,
} from './config/types'
export {
  codeIsEOA,
  extractBytecodeAddresses,
} from './discovery/analysis/bytecode'
export { getShapeFromOutputEntry } from './discovery/analysis/findShape'
export {
  findPrecompileCalls,
  type PrecompileCall,
  type PrecompileCalls,
  type PrecompileName,
} from './discovery/analysis/precompileCalls'
export {
  type RefreshReason,
  TemplateService,
} from './discovery/analysis/TemplateService'
export { colorize } from './discovery/colorize/colorize'
export type {
  ColorConfig,
  ColorContract,
  CriticalFlag,
  RetirementScope,
} from './discovery/config/ColorConfig'
export {
  ConfigHealthService,
  type HealthHint,
} from './discovery/config/ConfigHealthService'
export {
  ConfigReader,
  getReferencedProjects,
} from './discovery/config/ConfigReader'
export { ConfigRegistry } from './discovery/config/ConfigRegistry'
export type { DiscoveryConfig } from './discovery/config/ConfigSchema'
export { ConfigWriter } from './discovery/config/ConfigWriter'
export { makeEntryColorConfig } from './discovery/config/colorUtils'
export {
  type DiscoveryPaths,
  getDiscoveryPaths,
} from './discovery/config/getDiscoveryPaths'
export { hashJsonStable } from './discovery/config/hashJsonStable'
export type {
  ContractPermission,
  DependencyOperation,
  FieldDependency,
  PermissionsConfig,
  UpgradeScope,
} from './discovery/config/PermissionConfig'
export { mergePermissionContract } from './discovery/config/permissionUtils'
export { ShapeSchema } from './discovery/config/ShapeSchema'
export {
  makeEntryStructureConfig,
  type StructureContractConfig as ContractConfig,
} from './discovery/config/structureUtils'
export { DiscoveryEngine } from './discovery/engine/DiscoveryEngine'
export { getDiscoveryEngine } from './discovery/getDiscoveryEngine'
export { UserHandlers } from './discovery/handlers/user'
export {
  isAlias,
  isBurnAddress,
} from './discovery/modelling/addressClassification'
export { combinePermissionsIntoDiscovery } from './discovery/modelling/combinePermissionsIntoDiscovery'
export {
  addReferencedDiscoveries,
  clusterEntries,
  DiscoveryRegistry,
  generateClingoForDiscoveries,
  generatePermissionConfigHash,
  hashPermissionsConfigInOwnCluster,
  loadDiscoveriesForModelling,
  modelPermissions,
  readModelPermissionsClingoFile,
} from './discovery/modelling/modelPermissions'
export { attachPermissions } from './discovery/output/attachPermissions'
export {
  type DiffHistoryEntry,
  DiffHistoryParser,
} from './discovery/output/DiffHistoryParser'
export type { FieldDiff } from './discovery/output/diffContracts'
export {
  type DiscoveryDiff,
  diffDiscovery,
  entriesForDiffPair,
} from './discovery/output/diffDiscovery'
export {
  type DiffHistoryChange,
  getDiffHistoryChanges,
} from './discovery/output/diffHistoryChanges'
export {
  countDiffChanges,
  extractDiffBlockSpans,
  isHighSeverityDiffBody,
} from './discovery/output/diffHistoryMarkdown'
export { discoveryDiffToMarkdown } from './discovery/output/diffToMarkdown'
export { neuterErrors } from './discovery/output/errors'
export { flattenDiscoveredSources } from './discovery/output/flattenDiscoveredSource'
export { remapDiscoverySourceNames } from './discovery/output/remapDiscoverySourceNames'
export { saveDiscoveredJson } from './discovery/output/saveDiscoveryResult'
export { generateStructureHash } from './discovery/output/structureOutput'
export {
  combineStructureAndColor,
  toRawDiscoveryOutput,
} from './discovery/output/toDiscoveryOutput'
export type {
  AuthorityStatus,
  AuthoritySummary,
  ContractAuthority,
  ContractMutabilityOutput,
  ContractValue,
  DiscoveryOutput,
  EntryParameters,
  MutabilityReason,
  MutabilityVerdict,
  ReceivedPermission,
  ReplacementStep,
  ResolvedPermissionPath,
  SettlementConstraint,
} from './discovery/output/types'
export {
  parsePastUpgrades,
  type Upgrade,
} from './discovery/output/upgradeHistory'
export { AllProviders } from './discovery/provider/AllProviders'
export { REUSABLE_CACHE_INVOCATIONS } from './discovery/provider/BatchingAndCachingProvider'
export type {
  DebugTransactionCall,
  DebugTransactionCallResponse,
} from './discovery/provider/DebugTransactionTrace'
export { type DiscoveryCache } from './discovery/provider/DiscoveryCache'
export { InMemoryCache } from './discovery/provider/InMemoryCache'
export type { IProvider } from './discovery/provider/IProvider'
export { LeveledCache } from './discovery/provider/LeveledCache'
export { getMulticall3Config } from './discovery/provider/multicall/MulticallConfig'
export type { MulticallConfig } from './discovery/provider/multicall/types'
export { SQLiteCache } from './discovery/provider/SQLiteCache'
export { ProxyDetector } from './discovery/proxies/ProxyDetector'
export {
  getProxyAdminUpgradeAuthority,
  isDetectedProxyType,
} from './discovery/proxies/proxyUpgradeAuthority'
export { getDiscoveryTimestamp } from './discovery/runDiscovery'
export { generateEntrypointsCommand } from './discovery/shared-modules/generateEntrypoints'
export { asStructured } from './discovery/type-casters/asStructured'
export {
  get$Admins,
  get$Implementations,
  toAddressArray,
} from './discovery/utils/extractors'
export { findDuplicateJsoncKeys } from './discovery/utils/findDuplicateJsoncKeys'
export {
  type ContractMutability,
  getContractMutability,
  type MutabilityOptions,
} from './discovery/utils/mutability'
export { getReachableEntries } from './discovery/utils/reachable'
export { readJsonc } from './discovery/utils/readJsonc'
export { sortBySeverity } from './discovery/utils/sortDiffs'
export { findLeadingCommentStart } from './flatten/commentUtilities'
export { flattenStartingFrom } from './flatten/flatten'
export { format } from './flatten/format'
export type { HashedFileContent } from './flatten/utils'
export {
  buildSimilarityHashmap,
  combineImplementationHashes,
  contractFlatteningHash,
  estimateSimilarity,
  flatteningHash,
  getHashToBeMatched,
} from './flatten/utils'
export {
  type ContractConfigSchema,
  type DiscoveryConfigSchema,
  type FieldConfigSchema,
} from './schemas/schemas'
export {
  diffSolidity,
  type SolidityDiff,
} from './solidityDiff/diffSolidity'
export { type LineChange } from './solidityDiff/render'
export { ALL_RULES, type Rule } from './solidityDiff/rules'
export {
  type ContractSource,
  type ExplorerConfig,
  getExplorerClient,
  type IEtherscanClient,
} from './utils/IEtherscanClient'
export {
  diffWatched,
  type WatchChange,
  type WatchDiff,
} from './watch/diffWatched'
export { countPendingItems, stripPendingItems } from './watch/pendingItems'
export { runWatch } from './watch/runWatch'
export { WATCH_TEMPLATES } from './watch/templates'
export {
  hashWatchConfig,
  MAX_WATCH_JUDGE_BYTES,
  parseWatched,
  readWatchedFile,
  WATCH_CONFIG_FILE,
  WATCH_JUDGE_FILE,
  WATCHED_FILE,
  type WatchConfig,
  type WatchDefinition,
  type Watched,
  type WatchLocation,
  WatchReader,
} from './watch/WatchReader'
export type { WatchContext, WatchTemplate } from './watch/WatchTemplate'
export {
  watchDiffToLines,
  watchDiffToMarkdown,
} from './watch/watchDiffToMarkdown'
export { isPendingItem, sortDeep, visitObjects } from './watch/watchedValue'
