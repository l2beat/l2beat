import type { EntryParameters } from '@l2beat/discovery'
import type { OssificationHistory } from '@l2beat/shared'
import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  formatSeconds,
  ProjectId,
  type UnixTime,
} from '@l2beat/shared-pure'
import {
  CONTRACTS,
  DA_BRIDGES,
  DA_LAYERS,
  DA_MODES,
  type DaProjectTableValue,
  EXITS,
  FORCE_TRANSACTIONS,
  OPERATOR,
  REASON_FOR_BEING_OTHER,
  RISK_VIEW,
  TECHNOLOGY_DATA_AVAILABILITY,
} from '../common'
import { BADGES } from '../common/badges'
import { PROGRAM_HASHES } from '../common/programHashes'
import { getAltDaStage } from '../common/stages/getAltDaStage'
import { getRollupStage } from '../common/stages/getRollupStage'
import type { ProjectDiscovery } from '../discovery/ProjectDiscovery'
import type {
  Layer2TxConfig,
  ProjectScalingDisplay,
  ProjectScalingRiskView,
  ProjectScalingTechnology,
  ScalingProject,
} from '../internalTypes'
import type {
  Badge,
  ChainConfig,
  InteropConfig,
  Milestone,
  ProjectActivityConfig,
  ProjectContract,
  ProjectDaTrackingConfig,
  ProjectEcosystemInfo,
  ProjectEscrow,
  ProjectGovernanceInfo,
  ProjectPermissions,
  ProjectScalingCapability,
  ProjectScalingProofSystem,
  ProjectScalingPurpose,
  ProjectScalingScopeOfAssessment,
  ProjectScalingStage,
  ProjectTechnologyChoice,
  ReasonForBeingInOther,
  TableReadyValue,
} from '../types'
import { readMarkdown } from '../utils/readMarkdown'
import { getActivityConfig } from './activity'
import { getDiscoveryInfo } from './getDiscoveryInfo'
import { getSP1Verifiers } from './opStack'
import { mergeBadges, mergePermissions } from './utils'

export interface DAProvider {
  layer: DaProjectTableValue
  riskView: TableReadyValue
  technology: ProjectTechnologyChoice
  bridge: TableReadyValue
}

export interface ZkStackConfigCommon {
  addedAt: UnixTime
  capability?: ProjectScalingCapability
  discovery: ProjectDiscovery
  display: Omit<ProjectScalingDisplay, 'provider' | 'category' | 'purposes'>
  daProvider?: DAProvider
  upgradeability?: {
    upgradableBy: string[] | undefined
    upgradeDelay: string | undefined
  }
  l1StandardBridgeEscrow?: EthereumAddress
  l1StandardBridgeTokens?: string[]
  l1StandardBridgePremintedTokens?: string[]
  activityConfig?: ProjectActivityConfig
  /** governance profile table, rendered under Upgrades & Governance */
  governanceInfo?: ProjectGovernanceInfo
  nonTemplateProofSystem?: ProjectScalingProofSystem
  nonTemplateTrackedTxs?: Layer2TxConfig[]
  l2OutputOracle?: EntryParameters
  portal?: EntryParameters
  milestones?: Milestone[]
  roleOverrides?: Record<string, string>
  nonTemplatePermissions?: Record<string, ProjectPermissions>
  nonTemplateContracts?: ProjectContract[]
  nonTemplateEscrows?: ProjectEscrow[]
  associatedTokens?: string[]
  isNodeAvailable?: boolean | 'UnderReview'
  nodeSourceLink?: string
  chainConfig?: ChainConfig
  ossificationHistory?: OssificationHistory
  chainId: number
  isUnderReview?: boolean
  stage?: ProjectScalingStage
  additionalBadges?: Badge[]
  useDiscoveryMetaOnly?: boolean
  additionalPurposes?: ProjectScalingPurpose[]
  overridingPurposes?: ProjectScalingPurpose[]
  archivedAt?: UnixTime
  nonTemplateRiskView?: Partial<ProjectScalingRiskView>
  nonTemplateTechnology?: Partial<ProjectScalingTechnology>
  reasonsForBeingOther?: ReasonForBeingInOther[]
  ecosystemInfo?: ProjectEcosystemInfo
  validatorTimelockOnGateway?: EntryParameters
  /**
   * Explicit DA tracking history, oldest first. Closed entries are literals;
   * the open (last) entry of a blob-posting chain is usually
   * `getZkStackDaTracking(discovery, { sinceBlock })`. See docs/da-tracking.md.
   */
  daTracking?: ProjectDaTrackingConfig[]
  scopeOfAssessment?: ProjectScalingScopeOfAssessment
  interopConfig?: InteropConfig
  // For Stage 1 requirement. In theory could also be determined from discovery and zk catalog
  zkVerifierContractsReproducible?: boolean
  // altDA stage inputs (used when the project is a Validium/Optimium)
  daAttestedByIndependentParty?: boolean
  daVerifierSecureOnL1?: boolean
  daVerifier7DayExitWindow?: boolean
  daCommitteeDecentralized?: boolean
  daVerifierLink?: string
  proverSourceLink?: string
  securityCouncilReference?: string
  /** Override for altDA Stage 1 principle description (rollup keeps hardcoded). */
  stage1PrincipleDescription?: string
  /** Manual altDA Stage 1 principle verdict (defaults to false, matching rollup). */
  stage1Principle?: boolean | 'UnderReview'
  /** Stage 1: is the chain's own Security Council / ChainAdmin properly set up? */
  hasProperSecurityCouncil?: boolean
}

export function zkStackL2(templateVars: ZkStackConfigCommon): ScalingProject {
  const daProvider = templateVars.daProvider
  if (daProvider) {
    assert(
      templateVars.additionalBadges?.find((b) => b.type === 'DA') !== undefined,
      'DA badge missing',
    )
  }

  const councilSeats = templateVars.discovery.getContractValue<string[]>(
    'CouncilERC20',
    'members',
  ).length
  const councilQuorum = templateVars.discovery.getContractValue<string>(
    'ZkProtocolUpgradeCouncilGovernor',
    'QUORUM_seats',
  )
  const councilVotingDelayS = templateVars.discovery.getContractValue<number>(
    'ZkProtocolUpgradeCouncilGovernor',
    'votingDelay',
  )
  const councilVotingPeriodS = templateVars.discovery.getContractValue<number>(
    'ZkProtocolUpgradeCouncilGovernor',
    'votingPeriod',
  )
  const vetoDelayS = templateVars.discovery.getContractValue<number>(
    'ZkProtocolUpgradeVetoGovernor',
    'votingDelay',
  )
  const vetoPeriodS = templateVars.discovery.getContractValue<number>(
    'ZkProtocolUpgradeVetoGovernor',
    'votingPeriod',
  )
  const vetoPeriodExtensionS = templateVars.discovery.getContractValue<number>(
    'ZkProtocolUpgradeVetoGovernor',
    'votingPeriodExtension',
  )
  const vetoExtensionThresholdPct =
    templateVars.discovery.getContractValue<number>(
      'ZkProtocolUpgradeVetoGovernor',
      'minorVetoExtensionThresholdPct',
    )
  const vetoOverrideDurationS = templateVars.discovery.getContractValue<number>(
    'ZkProtocolUpgradeVetoGovernor',
    'vetoOverrideDuration',
  )
  const protTlMinDelayS = templateVars.discovery.getContractValue<number>(
    'ProtocolTimelockController',
    'getMinDelay',
  )

  const diamondContract = templateVars.discovery.getContract('Diamond')

  // chainid diamond address sanity check
  const zkChainsChainIdArr = templateVars.discovery.getContractValue<number[]>(
    'BridgeHub',
    'getAllZKChainChainIDs',
  )
  const zkChainsAddressArr = templateVars.discovery.getContractValue<
    ChainSpecificAddress[]
  >('BridgeHub', 'getAllZKChains')

  // Map chainId <-> diamond address
  const chainIdToDiamondAddress: Record<number, ChainSpecificAddress> = {}
  for (let i = 0; i < zkChainsChainIdArr.length; i++) {
    chainIdToDiamondAddress[zkChainsChainIdArr[i]] = zkChainsAddressArr[i]
  }

  assert(
    chainIdToDiamondAddress[templateVars.chainId] === diamondContract.address,
    `Diamond address ${chainIdToDiamondAddress[templateVars.chainId]} does not match for the given chainId ${templateVars.chainId} in project ${templateVars.discovery.projectName}`,
  )

  // zero while the chain settles on Ethereum, otherwise the L1 diamond of its settlement layer
  const settlementLayer =
    templateVars.discovery.getContractValue<ChainSpecificAddress>(
      diamondContract.address,
      'getSettlementLayer',
    )
  const settlesOnGateway =
    ChainSpecificAddress.address(settlementLayer) !== EthereumAddress.ZERO
  const priorityMode = getPriorityMode(
    templateVars.discovery,
    diamondContract,
    !settlesOnGateway,
  )
  // in Priority Mode the PermissionlessValidator settles batches directly, bypassing the ValidatorTimelock
  let executionDelayS = priorityMode.active
    ? 0
    : getEffectiveExecutionDelay(templateVars.discovery)
  if (settlesOnGateway) {
    // add gateway VTL delay (usually 0)
    executionDelayS += Number(
      templateVars.validatorTimelockOnGateway?.values?.executionDelay,
    )
  }
  const executionDelay =
    executionDelayS > 0 ? formatSeconds(executionDelayS) : undefined

  const legalVetoStandardS = templateVars.discovery.getContractValue<number>(
    'ProtocolUpgradeHandler',
    'STANDARD_LEGAL_VETO_PERIOD',
  )
  const legalVetoExtendedS = templateVars.discovery.getContractValue<number>(
    'ProtocolUpgradeHandler',
    'EXTENDED_LEGAL_VETO_PERIOD',
  )
  const upgradeDelayPeriodS = templateVars.discovery.getContractValue<number>(
    'ProtocolUpgradeHandler',
    'UPGRADE_DELAY_PERIOD',
  )
  const upgradeWaitOrExpireS = templateVars.discovery.getContractValue<number>(
    'ProtocolUpgradeHandler',
    'UPGRADE_WAIT_OR_EXPIRE_PERIOD',
  )
  // protTlMinDelayS + executionDelayS + legalVetoExtendedS + upgradeDelayPeriodS
  //       0                21h                7d                 1d         = 8d 21h
  // assumption: the ZK Foundation Multisig extends the legal veto period
  const upgradeDelayWithScApprovalExtendedLegalVotingS =
    protTlMinDelayS + executionDelayS + legalVetoExtendedS + upgradeDelayPeriodS
  const upgradeDelayWithScApprovalS =
    protTlMinDelayS + executionDelayS + legalVetoStandardS + upgradeDelayPeriodS
  const upgradeDelayNoScS =
    protTlMinDelayS +
    executionDelayS +
    legalVetoStandardS +
    upgradeWaitOrExpireS +
    upgradeDelayPeriodS

  const softFreezeS = templateVars.discovery.getContractValue<number>(
    'ProtocolUpgradeHandler',
    'SOFT_FREEZE_PERIOD',
  )
  const hardFreezeS = templateVars.discovery.getContractValue<number>(
    'ProtocolUpgradeHandler',
    'HARD_FREEZE_PERIOD',
  )

  const scMemberCount = templateVars.discovery.getContractValue<string[]>(
    'SecurityCouncil',
    '$members',
  ).length
  const scApprovalThreshold = templateVars.discovery.getContractValue<number>(
    'SecurityCouncil',
    'APPROVE_UPGRADE_SECURITY_COUNCIL_THRESHOLD',
  )
  const scMainThreshold = templateVars.discovery.getContractValue<number>(
    'SecurityCouncil',
    'EIP1271_THRESHOLD',
  )
  const vetoThresholdM = templateVars.discovery.getContractValue<string>(
    'ZkProtocolUpgradeVetoGovernor',
    'currentVetoThreshold_MTokens',
  )
  const vetoOverrideQuorumM = templateVars.discovery.getContractValue<string>(
    'ZkSupermajorityGovernor',
    'currentQuorum_MTokens',
  )
  // the ZkGovOpsGovernor has the same proposal threshold and quorum
  const tokenProposalThresholdM =
    templateVars.discovery.getContractValue<string>(
      'ZkTokenGovernor',
      'proposalThreshold_MTokens',
    )
  const tokenQuorumM = templateVars.discovery.getContractValue<string>(
    'ZkTokenGovernor',
    'currentQuorum_MTokens',
  )
  const scThresholdString = `${scMainThreshold}/${scMemberCount}`

  const hasNoProofs = templateVars.reasonsForBeingOther?.some(
    (e) => e.label === REASON_FOR_BEING_OTHER.NO_PROOFS.label,
  )

  const l2BootloaderHash = templateVars.discovery.getContractValue<string>(
    diamondContract.address,
    'getL2BootloaderBytecodeHash',
  )
  // ZKsync OS chains (getZKsyncOS, since v31) run the airbender proof system and have no EraVM bootloader
  const isZKsyncOS =
    templateVars.discovery.getContractValueOrUndefined<boolean>(
      diamondContract.address,
      'getZKsyncOS',
    ) ?? false
  const hasBootloader = l2BootloaderHash !== ZERO_BYTES32
  const eraProofSystems = getEraProofSystems(
    templateVars.discovery,
    diamondContract.address,
  )
  // Era chains that need an Airbender proof (since v34): only the bootloader is reproducible. The guest programs that
  // the Airbender verifier accepts are not: their release is not published and the aggregator is not released.
  const eraProvesWithAirbender =
    !isZKsyncOS && eraProofSystems.includes('airbender')

  const baseBadges = [
    BADGES.Stack.ZKStack,
    BADGES.Infra.ElasticChain,
    BADGES.VM.EVM,
  ]

  if (!daProvider) {
    baseBadges.push(BADGES.DA.EthereumBlobs)
  }

  return {
    type: 'layer2',
    id: ProjectId(templateVars.discovery.projectName),
    addedAt: templateVars.addedAt,
    capability: templateVars.capability ?? 'universal',
    archivedAt: templateVars.archivedAt,
    badges: mergeBadges(baseBadges, templateVars.additionalBadges ?? []),
    display: {
      purposes: templateVars.overridingPurposes ?? [
        'Universal',
        ...(templateVars.additionalPurposes ?? []),
      ],
      stacks: ['ZK Stack'],
      architectureImage:
        templateVars.daProvider !== undefined
          ? 'zkstack-validium'
          : settlesOnGateway
            ? 'zkstack-rollup-gateway'
            : 'zkstack-rollup',
      liveness: {
        explanation: executionDelay
          ? `${templateVars.display.name} is a ${
              daProvider !== undefined
                ? 'Validium that posts commitments'
                : 'ZK rollup that posts state diffs'
            } to the L1. Transactions within a state diff can be considered final when proven on L1 using a ZK proof, except that an operator can revert them if not executed yet. Currently, there is at least a ${executionDelay} delay between state diffs verification and the execution of the corresponding state actions.`
          : undefined,
      },
      tvsWarning: templateVars.display.tvsWarning,
      ...templateVars.display,
    },
    proofSystem:
      templateVars.nonTemplateProofSystem ??
      (hasNoProofs
        ? undefined
        : {
            type: 'Validity',
            zkCatalogIds: isZKsyncOS
              ? [ProjectId('airbender')]
              : eraProofSystems.map((id) => ProjectId(id)),
          }),
    config: {
      associatedTokens: templateVars.associatedTokens,
      escrows: [
        ...(templateVars.nonTemplateEscrows !== undefined
          ? templateVars.nonTemplateEscrows
          : []),
      ],
      activityConfig: getActivityConfig(
        templateVars.activityConfig,
        templateVars.chainConfig,
        {
          type: 'block',
          startBlock: 1,
        },
      ),
      daTracking: templateVars.daTracking,
      trackedTxs: templateVars.nonTemplateTrackedTxs, // difficult to templatize as upgrades are not synced
    },
    chainConfig: templateVars.chainConfig && {
      ...templateVars.chainConfig,
      gasTokens: templateVars.chainConfig?.gasTokens ?? ['ETH'],
    },
    ossificationHistory: templateVars.ossificationHistory,
    ecosystemInfo: templateVars.ecosystemInfo,
    dataAvailability: {
      layer: daProvider?.layer ?? DA_LAYERS.ETH_BLOBS_OR_CALLDATA,
      bridge: daProvider?.bridge ?? DA_BRIDGES.ENSHRINED,
      mode: DA_MODES.STATE_DIFFS_COMPRESSED,
    },
    interopConfig: templateVars.interopConfig
      ? {
          description:
            'The canonical or trust-minimized bridge: ZK stack uses canonical bridges to and from Ethereum, based on the security of validity proofs. Native interop within the stack is not enabled.',
          ...templateVars.interopConfig,
        }
      : undefined,
    riskView: {
      stateValidation: templateVars.nonTemplateRiskView?.stateValidation ?? {
        ...RISK_VIEW.STATE_ZKP_ST_SN_WRAP,
        executionDelay: executionDelayS,
      },
      dataAvailability:
        templateVars.nonTemplateRiskView?.dataAvailability ??
        (daProvider !== undefined
          ? daProvider?.riskView
          : RISK_VIEW.DATA_ON_CHAIN_STATE_DIFFS),
      exitWindow:
        templateVars.nonTemplateRiskView?.exitWindow ??
        RISK_VIEW.EXIT_WINDOW_ZKSTACK(upgradeDelayWithScApprovalS),
      sequencerFailure:
        templateVars.nonTemplateRiskView?.sequencerFailure ??
        (priorityMode.allowed
          ? RISK_VIEW.SEQUENCER_PRIORITY_MODE_ZK(PRIORITY_EXPIRATION_S)
          : RISK_VIEW.SEQUENCER_ENQUEUE_VIA('L1')),
      proposerFailure:
        templateVars.nonTemplateRiskView?.proposerFailure ??
        (priorityMode.allowed
          ? RISK_VIEW.PROPOSER_PRIORITY_MODE_ZK(PRIORITY_EXPIRATION_S)
          : RISK_VIEW.PROPOSER_WHITELIST_GOVERNANCE),
    },
    stage:
      templateVars.stage ??
      (templateVars.daProvider !== undefined
        ? getAltDaStage(
            {
              stage0: {
                callsItselfValidiumOrOptimium: true,
                stateRootsPostedToL1: true,
                stateVerificationOnL1: true,
                daAttestedByIndependentParty:
                  templateVars.daAttestedByIndependentParty ?? null,
                nodeSourceAvailable: true,
                fraudProofSystemAtLeast5Outsiders: null,
              },
              stage1: {
                principle: templateVars.stage1Principle ?? false,
                usersCanExitWithoutCooperation: priorityMode.allowed,
                usersHave7DaysToExit: false,
                securityCouncilProperlySetUp:
                  templateVars.hasProperSecurityCouncil ?? false,
                daVerifierSecureOnL1: templateVars.daVerifierSecureOnL1 ?? null,
                daVerifier7DayExitWindow:
                  templateVars.daVerifier7DayExitWindow ?? null,
                daCommitteeDecentralized:
                  templateVars.daCommitteeDecentralized ?? null,
                noRedTrustedSetups: true,
                proverSourcePublished: !eraProvesWithAirbender,
                verifierContractsReproducible:
                  templateVars.zkVerifierContractsReproducible ?? null,
                programHashesReproducible: eraProvesWithAirbender
                  ? false
                  : programHashesReproducible(l2BootloaderHash),
              },
            },
            {
              nodeSourceLink: 'https://github.com/matter-labs/zksync-era',
              proverSourceLink: templateVars.proverSourceLink,
              securityCouncilReference: templateVars.securityCouncilReference,
              stage1PrincipleDescription:
                templateVars.stage1PrincipleDescription,
              daVerifierLink: templateVars.daVerifierLink,
            },
          )
        : getRollupStage(
            {
              stage0: {
                callsItselfRollup: true,
                stateRootsPostedToL1: true,
                dataAvailabilityOnL1: true,
                rollupNodeSourceAvailable: true,
                stateVerificationOnL1: true,
                fraudProofSystemAtLeast5Outsiders: null,
              },
              stage1: {
                principle: false,
                usersHave7DaysToExit: false,
                usersCanExitWithoutCooperation: priorityMode.allowed,
                securityCouncilProperlySetUp: true,
                noRedTrustedSetups: true,
                programHashesReproducible: eraProvesWithAirbender
                  ? false
                  : programHashesReproducible(l2BootloaderHash),
                proverSourcePublished: !eraProvesWithAirbender,
                verifierContractsReproducible:
                  templateVars.zkVerifierContractsReproducible ?? null,
              },
              stage2: {
                proofSystemOverriddenOnlyInCaseOfABug: null,
                fraudProofSystemIsPermissionless: null,
                delayWith30DExitWindow: false,
              },
            },
            {
              rollupNodeLink: 'https://github.com/matter-labs/zksync-era',
              stage1PrincipleDescription:
                'While the Security Council is properly set up and is able to recover from a misbehaving operator, the majority is required, meaning that a compromised quorum-blocking minority can prevent users from exiting. Recovery actions are not straightforward and require complex protocol upgrades.',
            },
          )),
    technology: {
      sequencing: templateVars.nonTemplateTechnology?.sequencing,
      dataAvailability:
        templateVars.nonTemplateTechnology?.dataAvailability ??
        technologyDA(daProvider),
      operator: getTechnologyOperator(templateVars, priorityMode),
      forceTransactions:
        templateVars.nonTemplateTechnology?.forceTransactions ??
        getTechnologyForceTransactions(
          priorityMode,
          getL1QueuePause(
            templateVars.discovery,
            diamondContract,
            priorityMode,
          ),
        ),
      exitMechanisms: templateVars.nonTemplateTechnology?.exitMechanisms ?? [
        {
          ...EXITS.REGULAR_MESSAGING('zk'),
          references: [
            {
              title: 'Withdrawing funds - ZKsync documentation',
              url: 'https://docs.zksync.io/zksync-protocol/rollup/bridging-assets',
            },
          ],
        },
        EXITS.FORCED_MESSAGING('forced-messages'),
      ],
      otherConsiderations:
        templateVars.nonTemplateTechnology?.otherConsiderations ??
        (settlesOnGateway
          ? [
              {
                name: 'Gateway - Intermediate Settlement Layer',
                description: `This chain settles on the Gateway, a validity rollup on Ethereum used as a specialized settlement layer. Chains settling on the Gateway keep the same overall architecture as when settling on Ethereum, but their main entrypoints and bridge messaging are replicated on both Ethereum and the Gateway. This abstracts away the intermediate settlement layer for users. Operators provide data and proofs on the Gateway as they would on Ethereum, and proofs are then aggregated into a single Gateway validity proof on Ethereum for all chains settling on the Gateway. Since ZK stack rollups use state diffs for data availability, pubdata posted to the Gateway must be relayed via L2->L1 messages by a 'RelayedSLDAValidator' contract. Unless stated otherwise, the permissions and governance for a given chain are synced between the Gateway and Ethereum.`,
                references: [
                  {
                    title: 'Gateway - ZKsync Era Documentation',
                    url: 'https://matter-labs.github.io/zksync-era/core/latest/specs/contracts/gateway/overview.html',
                  },
                ],
                risks: [
                  {
                    category: 'Funds can be stolen if',
                    text: "the Gateway settlement rollup's additional trust assumptions (different operators, separate rollup) are exploited.",
                  },
                ],
              },
            ]
          : undefined),
    },
    upgradesAndGovernance: {
      content: readMarkdown('templates/zkStack/upgradesAndGovernance.md', {
        scApprovalThreshold,
        councilSeats,
        councilQuorum,
        councilVotingDelayS: formatSeconds(councilVotingDelayS),
        councilVotingPeriodS: formatSeconds(councilVotingPeriodS),
        vetoDelayS: formatSeconds(vetoDelayS),
        vetoPeriodS: formatSeconds(vetoPeriodS),
        vetoPeriodExtensionS: formatSeconds(vetoPeriodExtensionS),
        vetoExtensionThresholdPct,
        vetoThresholdM,
        vetoOverrideDurationS: formatSeconds(vetoOverrideDurationS),
        vetoOverrideQuorumM,
        tokenProposalThresholdM,
        tokenQuorumM,
        protTlMinDelayS: formatSeconds(protTlMinDelayS),
        executionDelay,
        legalVetoStandardS: formatSeconds(legalVetoStandardS),
        legalVetoExtendedS: formatSeconds(legalVetoExtendedS),
        upgradeWaitOrExpireS: formatSeconds(upgradeWaitOrExpireS),
        upgradeDelayPeriodS: formatSeconds(upgradeDelayPeriodS),
        scThresholdString,
        zkFoundationStats: templateVars.discovery.getMultisigStats(
          'ZK Foundation Multisig',
        ),
        zkFoundationEraStats: templateVars.discovery.getMultisigStats(
          'ZK Foundation Era Multisig',
        ),
        upgradeDelayWithScApprovalS: formatSeconds(upgradeDelayWithScApprovalS),
        upgradeDelayWithScApprovalExtendedLegalVotingS: formatSeconds(
          upgradeDelayWithScApprovalExtendedLegalVotingS,
        ),
        upgradeDelayNoScS: formatSeconds(upgradeDelayNoScS),
        softFreezeS: formatSeconds(softFreezeS),
        hardFreezeS: formatSeconds(hardFreezeS),
      }),
      image: 'zkstack',
      governanceInfo: templateVars.governanceInfo,
    },
    permissions: mergePermissions(
      templateVars.discovery.getDiscoveredPermissions(),
      templateVars.nonTemplatePermissions ?? {},
    ),
    contracts: {
      addresses: templateVars.discovery.getDiscoveredContracts(),
      risks: [
        CONTRACTS.UPGRADE_WITH_DELAY_RISK_WITH_EXCEPTION(
          // a bit hacky, but re-using the function from arbitrum (3 cases: standard (with or without extension by the ZK Foundation), emergency)
          `${formatSeconds(upgradeDelayWithScApprovalS)} - ${formatSeconds(
            upgradeDelayWithScApprovalExtendedLegalVotingS,
          )}`,
          'EmergencyUpgradeBoard',
        ),
      ],
      programHashes: hasBootloader ? [PROGRAM_HASHES(l2BootloaderHash)] : [],
      zkVerifiers: getZKStackVerifiers(
        templateVars.discovery,
        templateVars.archivedAt !== undefined,
      ),
    },
    stateDerivation:
      daProvider !== undefined
        ? undefined
        : {
            nodeSoftware: `The node software is open-source, and its source code can be found [here](https://github.com/matter-labs/zksync-era).
    The main node software does not rely on Layer 1 (L1) to reconstruct the state, but you can use [this tool](https://github.com/eqlabs/zksync-state-reconstruct) for that purpose. Currently, there is no straightforward method to inject the state into the main node, but ZKsync is actively working on a solution for this.`,
            compressionScheme:
              'Bytecodes undergo compression before deployment on Layer 1 (L1). You can find additional information on this process [here](https://github.com/matter-labs/zksync-era/blob/main/docs/src/guides/advanced/11_compression.md).',
            genesisState:
              'There have been neither genesis states nor regenesis.',
            dataFormat:
              'Details on data format can be found [here](https://github.com/matter-labs/zksync-era/blob/main/docs/src/guides/advanced/09_pubdata.md).',
          },
    stateValidation: {
      description:
        'Each update to the system state must be accompanied by a ZK proof that ensures that the new state was derived by correctly applying a series of valid user transactions to the previous state. These proofs are then verified on Ethereum by a smart contract.',
      categories: [
        {
          title: 'Prover Architecture',
          description:
            'ZKsync Era proof system Boojum can be found [here](https://github.com/matter-labs/era-boojum/tree/main) and contains essential tools like the Prover, the Verifier, and other backend components. The specs of the system can be found [here](https://github.com/matter-labs/zksync-era/tree/main/prover).' +
            (eraProofSystems.length > 1
              ? ' Each batch also needs a second proof from [Airbender](https://github.com/matter-labs/zksync-airbender/tree/main), unless the chain admin disables one of the two proof systems.'
              : ''),
        },
        {
          title: 'ZK Circuits',
          description:
            'ZKsync Era circuits are built from Boojum and are designed to replicate the behavior of the EVM. The source code can be found [here](https://github.com/matter-labs/era-zkevm_circuits/tree/main). The circuits are checked against tests that can be found [here](https://github.com/matter-labs/era-zkevm_test_harness/tree/main).',
          risks: [
            {
              category: 'Funds can be lost if',
              text: 'the proof system is implemented incorrectly.',
            },
          ],
        },
        {
          title: 'Verification Keys Generation',
          description:
            'SNARK verification keys can be generated and checked against the Ethereum verifier contract using [this tool](https://github.com/matter-labs/zksync-era/tree/main/prover/crates/bin/vk_setup_data_generator_server_fri). The system requires a trusted setup.',
        },
      ],
    },
    milestones: templateVars.milestones ?? [],
    reasonsForBeingOther: templateVars.reasonsForBeingOther,
    scopeOfAssessment: templateVars.scopeOfAssessment,
    discoveryInfo: getDiscoveryInfo([templateVars.discovery]),
  }
}

/**
 * The v31 ValidatorTimelock enforces max(executionDelay, chainExecutionDelay)
 * per chain. Each project reads it with `getExecutionDelay(diamond)` into an
 * `executionDelay<Chain>` field, named per chain so its history is kept.
 */
function getEffectiveExecutionDelay(discovery: ProjectDiscovery): number {
  const timelock = discovery.getContract('ValidatorTimelock')
  const chainFields = Object.keys(timelock.values ?? {}).filter((key) =>
    /^executionDelay[A-Z][A-Za-z0-9]*$/.test(key),
  )
  assert(
    chainFields.length <= 1,
    `Expected at most one chain-specific execution delay field in ${discovery.projectName}`,
  )
  if (timelock.template?.endsWith('ValidatorTimelock_v31')) {
    assert(
      chainFields.length === 1,
      `Add an executionDelay<Chain> field calling getExecutionDelay(diamond) to the ValidatorTimelock override of ${discovery.projectName}`,
    )
  }
  const field = chainFields[0] ?? 'executionDelay'
  return discovery.getContractValue<number>('ValidatorTimelock', field)
}

/** PRIORITY_EXPIRATION of the v31 contracts: how long a queued L1 transaction may stay unprocessed before Priority Mode can be activated. */
const PRIORITY_EXPIRATION_S = 4 * 24 * 60 * 60
const ZERO_BYTES32 = `0x${'0'.repeat(64)}`

interface PriorityMode {
  /** the chain admin called permanentlyAllowPriorityMode() (irreversible) and activation is possible: the chain is a permanent rollup settling on L1 */
  allowed: boolean
  /** raw canBeActivated flag: set by permanentlyAllowPriorityMode(), it blocks pauseDepositsBeforeInitiatingMigration() */
  canBeActivated: boolean
  /** anyone activated it after a queued transaction expired; only the ChainTypeManager owner can deactivate it */
  active: boolean
}

/**
 * Priority Mode is the v31 escape hatch: once the chain admin has permanently allowed it (ZKsync OS permanent
 * rollups only), anyone can activate it as soon as the first unprocessed priority transaction is older than
 * PRIORITY_EXPIRATION, and from then on only the shared PermissionlessValidator can settle batches, through which
 * anyone can commit, prove and execute batches with validity proofs. Its state is packed in slot 63 of
 * ZKChainStorage (canBeActivated, activated, permissionlessValidator), which the Diamond template reads raw as
 * `priorityModeInfo`. The slot is zero on chains that have not upgraded to v31.
 */
function getPriorityMode(
  discovery: ProjectDiscovery,
  diamond: EntryParameters,
  settlesOnL1: boolean,
): PriorityMode {
  const raw = discovery.getContractValueOrUndefined<string>(
    diamond.address,
    'priorityModeInfo',
  )
  if (raw === undefined) {
    return { allowed: false, canBeActivated: false, active: false }
  }
  const word = raw.replace(/^0x/, '').padStart(64, '0')
  // activatePriorityMode() is onlyL1 and reverts unless the chain is a permanent rollup
  const isPermanentRollup =
    discovery.getContractValueOrUndefined<number>(
      diamond.address,
      'isPermanentRollup',
    ) === 1
  const canBeActivated = word.slice(62) !== '00'
  return {
    allowed: canBeActivated && isPermanentRollup && settlesOnL1,
    canBeActivated,
    active: word.slice(60, 62) !== '00',
  }
}

interface L1QueuePause {
  /** v31 pauseDepositsBeforeInitiatingMigration(): the chain admin stops all new priority transactions at once, until it unpauses. It reverts once the raw canBeActivated flag is set. */
  possible: boolean
  active: boolean
}

/** `depositsPaused` exists from v31. Mainnet facets start the pause window at 0, so a pause takes effect immediately. */
function getL1QueuePause(
  discovery: ProjectDiscovery,
  diamond: EntryParameters,
  priorityMode: PriorityMode,
): L1QueuePause {
  const paused = discovery.getContractValueOrUndefined<boolean>(
    diamond.address,
    'depositsPaused',
  )
  return {
    possible: paused !== undefined && !priorityMode.canBeActivated,
    active: paused === true,
  }
}

function getTechnologyForceTransactions(
  priorityMode: PriorityMode,
  l1QueuePause: L1QueuePause,
): ProjectTechnologyChoice {
  const references = [
    {
      title: "L1 - L2 interoperability - Developer's documentation",
      url: 'https://docs.zksync.io/zksync-protocol/era-vm/contracts/handling-l1-l2-ops',
    },
  ]
  if (!priorityMode.allowed) {
    const pauseNote = `${
      l1QueuePause.possible
        ? ' The chain admin can also pause the L1 queue, which rejects all new forced transactions and deposits until it unpauses.'
        : ''
    }${l1QueuePause.active ? ' The L1 queue is currently paused.' : ''}`
    return {
      name: 'Users can force any transaction via L1',
      description: `If a user is censored by the L2 Sequencer, they can try to force their transaction via an L1 queue. Right now there is no mechanism that forces L2 Sequencer to include transactions from the queue in an L2 block. The operator can implement a TransactionFilterer that censors forced transactions.${pauseNote}`,
      risks: [
        ...FORCE_TRANSACTIONS.SEQUENCER_NO_MECHANISM.risks,
        {
          category: 'Users can be censored if',
          text: 'the operator implements a TransactionFilterer, which is possible without delay.',
        },
        ...(l1QueuePause.possible
          ? [
              {
                category: 'Users can be censored if' as const,
                text: 'the chain admin pauses the L1 queue, which is possible without delay.',
              },
            ]
          : []),
      ],
      references,
    }
  }
  return {
    name: 'Users can force any transaction via L1',
    description: `If a user is censored by the L2 Sequencer, they can force their transaction via an L1 queue. The chain admin has permanently allowed Priority Mode: if the first queued transaction is not processed for ${formatSeconds(
      PRIORITY_EXPIRATION_S,
    )}, anyone can activate it. In Priority Mode only the shared PermissionlessValidator can settle batches, and each batch can contain only queued L1 transactions. Anyone can commit, prove and execute such batches through it in one transaction, bypassing the ValidatorTimelock delay. Only the ZKsync governance (owner of the ChainTypeManager) can deactivate it.${
      priorityMode.active ? ' Priority Mode is currently active.' : ''
    }${
      l1QueuePause.active
        ? ' The L1 queue is currently paused, so it rejects new forced transactions and deposits.'
        : ''
    }`,
    risks: [
      {
        category: 'Users can be censored if',
        text: 'the ZKsync governance deactivates Priority Mode or sets a TransactionFilterer for it.',
      },
    ],
    references,
  }
}

function getTechnologyOperator(
  templateVars: ZkStackConfigCommon,
  priorityMode: PriorityMode,
): ProjectTechnologyChoice {
  if (templateVars.nonTemplateTechnology?.operator !== undefined) {
    return templateVars.nonTemplateTechnology.operator
  }

  const priorityModeNote = priorityMode.allowed
    ? `\n\nPriority Mode is permanently allowed: once the first queued L1 transaction stays unprocessed for ${formatSeconds(
        PRIORITY_EXPIRATION_S,
      )}, anyone can activate it. Then anyone can settle batches of queued L1 transactions with validity proofs through the shared PermissionlessValidator.${
        priorityMode.active ? ' It is currently active.' : ''
      }`
    : ''

  if (!templateVars.discovery.hasContract('EraMultisigValidator')) {
    return {
      ...OPERATOR.CENTRALIZED_OPERATOR,
      description: OPERATOR.CENTRALIZED_OPERATOR.description + priorityModeNote,
    }
  }

  const eraMultisigValidator = templateVars.discovery.getContract(
    'EraMultisigValidator',
  )
  const multisigThreshold = templateVars.discovery.getContractValue<number>(
    'EraMultisigValidator',
    'threshold',
  )
  const multisigMembers = templateVars.discovery.getContractValue<string[]>(
    'EraMultisigValidator',
    'multisigMembers',
  )

  return {
    ...OPERATOR.CENTRALIZED_OPERATOR,
    description:
      OPERATOR.CENTRALIZED_OPERATOR.description +
      '\n\n' +
      `Batch execution is initiated by permissioned executor EOAs, but each batch also requires approval from ${multisigThreshold} of the ${multisigMembers.length} EraMultisigValidator members before it can be executed on L1.` +
      priorityModeNote,
    references: [
      {
        title: `${eraMultisigValidator.name} - Etherscan proxy contract`,
        url: `https://etherscan.io/address/${ChainSpecificAddress.address(
          eraMultisigValidator.address,
        )}`,
      },
    ],
    risks: [
      ...OPERATOR.CENTRALIZED_OPERATOR.risks,
      {
        category: 'Users can be censored if',
        text: 'the validator multisig does not approve batch execution.',
      },
    ],
  }
}

function technologyDA(DA: DAProvider | undefined): ProjectTechnologyChoice {
  if (DA !== undefined) {
    return DA.technology
  }

  return TECHNOLOGY_DATA_AVAILABILITY.ON_CHAIN_BLOB_OR_CALLDATA
}

/**
 * The open ethereum DA tracking entry of a ZK Stack chain. The identity fields
 * (ValidatorTimelock, validators) come from discovery on purpose: a rotation
 * changes the id, which fails the snapshot guard and forces the old entry to
 * be frozen (see docs/da-tracking.md). The range is a literal so the indexed
 * window never moves behind the project's back.
 */
export function getZkStackDaTracking(
  discovery: ProjectDiscovery,
  range: { sinceBlock: number; untilBlock?: number },
): ProjectDaTrackingConfig {
  const validatorTimelock = ChainSpecificAddress.address(
    discovery.getContractDetails('ValidatorTimelock').address,
  )
  const validatorsVTL = discovery.getContractValue<ChainSpecificAddress[]>(
    'ValidatorTimelock',
    'validatorsVTL',
  )
  return {
    type: 'ethereum',
    daLayer: ProjectId('ethereum'),
    inbox: validatorTimelock,
    sequencers: validatorsVTL.map((a) => ChainSpecificAddress.address(a)),
    ...range,
  }
}

function programHashesReproducible(l2BootloaderHash: string): boolean | null {
  if (l2BootloaderHash === ZERO_BYTES32) return null
  const vStatus = PROGRAM_HASHES(l2BootloaderHash).verificationStatus
  if (vStatus === 'unsuccessful') return false
  if (vStatus === 'successful') return true
  return null
}

/**
 * Proof systems that must prove each batch of an Era chain. Before v34 that is only Boojum. Since v34 it is both
 * Boojum and Airbender, and the chain admin can disable one of them with `setProofSystemStatus()`.
 */
function getEraProofSystems(
  discovery: ProjectDiscovery,
  diamond: string,
): ('boojum' | 'airbender')[] {
  const disabled = discovery.getContractValueOrUndefined<{
    boojum: boolean
    airbender: boolean
  }>(diamond, 'disabledProofSystems')
  if (disabled === undefined) return ['boojum']
  return (['boojum', 'airbender'] as const).filter((id) => !disabled[id])
}

/**
 * All verifiers that can prove the STF of the chain, starting from the diamond's `getVerifier`. Before v31 that is
 * a verifier discovered by the project itself; from v31 it is the verifier the ChainTypeManager registered for the
 * protocol version, which lives in the shared-zk-stack module (versioned names like EraDualVerifier_v33), so the
 * lookup goes by address and template rather than by name.
 * Exported for adi, which is not set up as a template and still reads its verifier by name.
 */
export function getZKStackVerifiers(
  discovery: ProjectDiscovery,
  isArchived: boolean,
  diamondName = 'Diamond',
): ChainSpecificAddress[] {
  const result: ChainSpecificAddress[] = []
  if (isArchived) {
    // don't want to bother setting up archived projects
    return result
  }
  const verifierAddress = discovery.getContractValue<ChainSpecificAddress>(
    diamondName,
    'getVerifier',
  )
  const verifier = discovery.getContract(verifierAddress)
  const template = verifier.template ?? ''
  if (template.endsWith('/DualVerifier')) {
    // routes to FFLONK or PLONK by proof type; immutable
    result.push(
      discovery.getContractValue<ChainSpecificAddress>(
        verifier.address,
        'FFLONK_VERIFIER',
      ),
      discovery.getContractValue<ChainSpecificAddress>(
        verifier.address,
        'PLONK_VERIFIER',
      ),
    )
  } else if (template.endsWith('/EraMultiProofVerifier')) {
    // v34: every batch needs a proof for each of the two, unless the chain admin disabled one
    assert(
      discovery.getContractValueOrUndefined(
        diamondName,
        'disabledProofSystems',
      ) !== undefined,
      `Verifier discovery for ${discovery.projectName} is misconfigured: the diamond has no disabledProofSystems`,
    )
    const verifierFields = {
      boojum: 'BOOJUM_VERIFIER',
      airbender: 'AIRBENDER_VERIFIER',
    }
    for (const proofSystem of getEraProofSystems(discovery, diamondName)) {
      result.push(
        discovery.getContractValue<ChainSpecificAddress>(
          verifier.address,
          verifierFields[proofSystem],
        ),
      )
    }
  } else if (template.includes('ZKsyncOSDualVerifier')) {
    // routes to the FFLONK/PLONK pair of the version selected in the proof; the owner can add versions
    for (const field of ['fflonkVerifier0', 'plonkVerifier0']) {
      const address = discovery.getContractValue<ChainSpecificAddress>(
        verifier.address,
        field,
      )
      if (ChainSpecificAddress.address(address) !== EthereumAddress.ZERO) {
        result.push(address)
      }
    }
    for (const field of ['fflonkVerifier1', 'plonkVerifier1']) {
      const address = discovery.getContractValue<ChainSpecificAddress>(
        verifier.address,
        field,
      )
      assert(
        ChainSpecificAddress.address(address) === EthereumAddress.ZERO,
        `Verifier discovery for ${discovery.projectName} is misconfigured: ${field} is expected to be the zero address. Add the version 1 verifiers to the ZKsyncOSDualVerifier template and to the zk catalog.`,
      )
    }
  } else if (template.endsWith('/old/Verifier')) {
    // a single PLONK verifier (currently only Treasure)
    result.push(verifier.address)
  } else {
    throw new Error(
      `Cannot configure ZK Stack project verifiers (${discovery.projectName}): unknown verifier template ${template} of ${verifier.address}`,
    )
  }
  if (discovery.hasContract('SP1VerifierGateway')) {
    // happens for vector projects
    return result.concat(getSP1Verifiers(discovery))
  }
  return result
}
