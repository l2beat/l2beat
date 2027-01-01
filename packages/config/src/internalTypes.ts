import type {
  OssificationHistory,
  TrackedTxFunctionCallGrouping,
} from '@l2beat/shared'
import type {
  EthereumAddress,
  ProjectId,
  TrackedTxsConfigSubtype,
  UnixTime,
} from '@l2beat/shared-pure'
import type {
  Badge,
  BridgeCategory,
  ChainConfig,
  InteropConfig,
  Milestone,
  ProjectActivityConfig,
  ProjectBridgeRisks,
  ProjectBridgeTechnology,
  ProjectContracts,
  ProjectCrops,
  ProjectCustomColors,
  ProjectCustomDa,
  ProjectDaTrackingConfig,
  ProjectDiscoveryInfo,
  ProjectEcosystemInfo,
  ProjectEscrow,
  ProjectLinks,
  ProjectLivenessConfig,
  ProjectLivenessInfo,
  ProjectParties,
  ProjectPermissions,
  ProjectPrivacyInfo,
  ProjectRedWarning,
  ProjectReviewStatus,
  ProjectRiskView,
  ProjectScalingCapability,
  ProjectScalingDa,
  ProjectScalingProofSystem,
  ProjectScalingPurpose,
  ProjectScalingScopeOfAssessment,
  ProjectScalingStack,
  ProjectScalingStage,
  ProjectScalingStateDerivation,
  ProjectScalingStateValidation,
  ProjectSequencingTechnologyChoice,
  ProjectTechnologyChoice,
  ProjectUpgradesAndGovernance,
  ReasonForBeingInOther,
  WarningWithSentiment,
} from './types'

/** Base interface for Layer2s and Layer3s. */
export interface ScalingProject {
  type: 'layer2' | 'layer3'
  /** Unique, readable id, will be used in DB. DO NOT EDIT THIS PROPERTY */
  id: ProjectId
  /** If the project is an L3, ProjectId that serves as the base layer */
  hostChain?: ProjectId
  /** Does the project have a testnet? */
  hasTestnet?: true
  /** Is the project universal or app specific (e.g. DEX) */
  capability: ProjectScalingCapability
  /** Date of creation of the file (not the project) */
  addedAt: UnixTime
  /** Date of archiving of the project */
  archivedAt?: UnixTime
  /** What is the review status of this project? */
  reviewStatus?: ProjectReviewStatus
  /** Colors used in the project's branding. E.g. ecosystem gradient, project page accents */
  colors?: ProjectCustomColors
  /** Proof system of the project */
  proofSystem: ProjectScalingProofSystem | undefined
  /** Information displayed about the project on the frontend */
  display: ProjectScalingDisplay
  /** Information required to calculate the stats of the project */
  config: ProjectScalingConfig
  /** Technical chain configuration */
  chainConfig?: ChainConfig
  ossificationHistory?: OssificationHistory
  /** Ecosystem information */
  ecosystemInfo?: ProjectEcosystemInfo
  /** Data availability of scaling project */
  dataAvailability: ProjectScalingDa[] | ProjectScalingDa | undefined
  /** Details about the custom availability solution */
  customDa?: ProjectCustomDa
  /** Risk view values for this project */
  riskView: ProjectScalingRiskView
  /** Stacked risk view values for this project and its base chain - only applicable to layer3s */
  stackedRiskView?: ProjectScalingRiskView
  /** Rollup stage */
  stage: ProjectScalingStage
  /** Deep dive into project technology */
  technology?: ProjectScalingTechnology
  /** Open-source node details */
  stateDerivation?: ProjectScalingStateDerivation
  /** Explains how project validates state */
  stateValidation?: ProjectScalingStateValidation
  /** List of smart contracts used in the project */
  contracts?: ProjectContracts
  /** List of permissioned addresses on a given chain */
  permissions?: Record<string, ProjectPermissions>
  /** Links to recent developments, milestones achieved by the project */
  milestones?: Milestone[]
  /** List of badges */
  badges?: Badge[]
  /** Reasons why the scaling project is included in the other categories. If defined - project will be displayed as other */
  reasonsForBeingOther?: ReasonForBeingInOther[]
  /** Things we have or haven't checked while assessing the stage */
  scopeOfAssessment?: ProjectScalingScopeOfAssessment
  /** Discodrive markers - shouldn't be configured by a user */
  discoveryInfo: ProjectDiscoveryInfo
  /** Upgrades and governance explained */
  upgradesAndGovernance?: ProjectUpgradesAndGovernance
  /** Interop configuration */
  interopConfig?: InteropConfig
  /** CROPS framework evaluation, shown in the garden */
  crops?: ProjectCrops
  /** Privacy data - if defined, the project is also shown on the privacy dashboard */
  privacyInfo?: ProjectPrivacyInfo
  parties?: ProjectParties
}

export interface ProjectScalingConfig {
  /** Associated tokens are marked on TVL breakdown -- "associated token accounts for X% of TVL" */
  associatedTokens?: string[]
  /** List of contracts in which L1 funds are locked */
  escrows: ProjectEscrow[]
  /** API parameters used to get transaction count */
  activityConfig?: ProjectActivityConfig
  /** Data availability tracking config */
  daTracking?: ProjectDaTrackingConfig[]
  /** List of transactions that are tracked by our backend */
  trackedTxs?: Layer2TxConfig[]
  /** Configuration for getting liveness data */
  liveness?: ProjectLivenessConfig
}

export interface ProjectScalingDisplay {
  /** Name of the scaling project, will be used as a display name on the website */
  name: string
  /** Short name of the scaling project, will be used in some places on the website as a display name */
  shortName?: string
  /** Extra search terms for project lookup, e.g. legacy names or common misspellings. */
  aliases?: string[]
  /** URL-friendly scaling project name, will be used in website URLs */
  slug: string
  /** Technological stacks */
  stacks?: ProjectScalingStack[]
  /** A warning displayed in the header of the project. Also will be displayed as yellow shield next to project name (table view) */
  headerWarning?: string
  /** Warning for TVL */
  tvsWarning?: WarningWithSentiment
  /** A warning displayed above the description of the project */
  warning?: string
  /** Project row with red warning will turn red, and there will be a red warning icon with this message */
  redWarning?: ProjectRedWarning
  /** Emergency warning for the project. If present project will be displayed as in emergency mode. */
  emergencyWarning?: string
  /** A few sentences describing the scaling project */
  description: string
  /** Detailed description of the scaling project, will be visible in detailed description section */
  detailedDescription?: string
  /** A short (<20 characters) description of the use case */
  purposes: ProjectScalingPurpose[]
  /** List of links */
  links: ProjectLinks
  /** Name of the architecture image to show in the contract section if present, otherwise use slug */
  architectureImage?: string
  /** Name of the state validation image to show in the state validation section if present, otherwise use slug */
  stateValidationImage?: string
  /** Name of the sequencing image to show in the sequencing section if present, otherwise use slug */
  sequencingImage?: string
  /** Tooltip contents for liveness tab for given project */
  liveness?: ProjectLivenessInfo
  /** Warning for Costs */
  costsWarning?: WarningWithSentiment
}

export interface ProjectScalingTechnology {
  /** What is the data availability choice for the project */
  dataAvailability?: ProjectTechnologyChoice | ProjectTechnologyChoice[]
  /** What are the details about project operator(s) */
  operator?: ProjectTechnologyChoice
  /** What are the details about project sequencing */
  sequencing?: ProjectSequencingTechnologyChoice
  /** What are the details about force transactions (censorship resistance) */
  forceTransactions?: ProjectTechnologyChoice
  /** A description of the available exit mechanisms */
  exitMechanisms?: ProjectTechnologyChoice[]
  /** What is solution to the mass exit problem */
  massExit?: ProjectTechnologyChoice
  /** Other considerations */
  otherConsiderations?: ProjectTechnologyChoice[]
  /** Is the technology section under review */
  isUnderReview?: boolean
}

export interface ProjectScalingRiskView extends ProjectRiskView {
  stateValidation: Omit<ProjectRiskView['stateValidation'], 'secondLine'>
}

export interface Layer2TxConfig {
  uses: Layer2TrackedTxUse[]
  query: TrackedTxQuery
  _hackCostMultiplier?: number
}

export type Layer2TrackedTxUse =
  | {
      type: 'l2costs'
      subtype: TrackedTxsConfigSubtype
      groupBy?: never
    }
  | {
      type: 'liveness'
      subtype: TrackedTxsConfigSubtype
      /** Only supported for function calls without topics; validated in getProjects. */
      groupBy?: TrackedTxFunctionCallGrouping
    }

type TrackedTxQuery = FunctionCall | Transfer | SharpSubmission | SharedBridge

interface FunctionCall {
  formula: 'functionCall'
  address: EthereumAddress
  selector: `0x${string}`
  functionSignature: `function ${string}`
  /** Topics are used to filter logs and identify internal calls*/
  topics?: string[]
  /** Other projects that track this same call, e.g. chains proposing to one
   *  shared DisputeGameFactory. Every project sharing the call lists the
   *  others, and their cost multipliers may not add up to more than 1. */
  sharedWith?: ProjectId[]
  /** Inclusive */
  sinceTimestamp: UnixTime
  /** Inclusive */
  untilTimestamp?: UnixTime
}

interface Transfer {
  formula: 'transfer'
  from?: EthereumAddress
  to: EthereumAddress
  /** Inclusive */
  sinceTimestamp: UnixTime
  /** Inclusive */
  untilTimestamp?: UnixTime
}

interface SharpSubmission {
  formula: 'sharpSubmission'
  programHashes: string[]
  /** Inclusive */
  sinceTimestamp: UnixTime
  /** Inclusive */
  untilTimestamp?: UnixTime
}

interface SharedBridge {
  formula: 'sharedBridge'
  firstParameter: number | EthereumAddress
  address: EthereumAddress
  selector: `0x${string}`
  functionSignature: `function ${string}`
  /** Inclusive */
  sinceTimestamp: UnixTime
  /** Inclusive */
  untilTimestamp?: UnixTime
}

export interface Bridge {
  type: 'bridge'
  id: ProjectId
  /** Date of creation of the file (not the project) */
  addedAt: UnixTime
  archivedAt?: UnixTime
  reviewStatus?: ProjectReviewStatus
  interopConfig?: InteropConfig
  display: BridgeDisplay
  colors?: ProjectCustomColors
  config: BridgeConfig
  chainConfig?: ChainConfig
  riskView: ProjectBridgeRisks
  technology: ProjectBridgeTechnology
  contracts?: ProjectContracts
  permissions?: Record<string, ProjectPermissions>
  milestones?: Milestone[]
  upgradesAndGovernance?: string
  discoveryInfo: ProjectDiscoveryInfo
}

export interface BridgeDisplay {
  name: string
  shortName?: string
  slug: string
  warning?: string
  description: string
  detailedDescription?: string
  category: BridgeCategory
  links: ProjectLinks
  architectureImage?: string
  upgradesAndGovernanceImage?: string
}

export interface BridgeConfig {
  associatedTokens?: string[]
  escrows: ProjectEscrow[]
}
