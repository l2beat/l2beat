import { assert, ChainSpecificAddress } from '@l2beat/shared-pure'
import uniq from 'lodash/uniq'
import { CONTRACTS } from '../common'
import { BADGES, badgesCompareFn } from '../common/badges'
import type { Bridge, ScalingProject } from '../internalTypes'
import { mergeBadges } from '../templates/utils'
import type { BaseProject, ChainConfig } from '../types'
import { getEoaUpgradeRedWarning } from './getEoaRedWarning'
import { adjustDiscoveryInfo } from './getProjects'
import { getProjectUnverifiedContracts } from './getUnverifiedContracts'
import { layer2s } from './layer2s'
import { layer3s } from './layer3s'
import { refactored } from './refactored'

let once = false

/**
 * Some things can only be computed once all projects have been configured.
 * You can think of this function as the stage-3 of config generation with:
 * - discovery being stage-1
 * - project.ts files being stage-2
 * - runConfigAdjustments being stage-3
 *
 * When you import from config everything has already been through this
 * process.
 */
export function runConfigAdjustments() {
  if (once) return
  once = true

  const chainsByName = new Map<string, ChainConfig>()
  for (const project of [...layer2s, ...layer3s, ...refactored]) {
    if (
      project.chainConfig !== undefined &&
      !chainsByName.has(project.chainConfig.name)
    ) {
      chainsByName.set(project.chainConfig.name, project.chainConfig)
    }
  }
  const activeL3HostChains = new Set(
    layer3s
      .filter((p) => p.archivedAt === undefined && p.hostChain !== undefined)
      .map((l3) => l3.hostChain),
  )

  layer2s.forEach((p) => {
    adjustLegacy(p, chainsByName)
    adjustBadges(p, activeL3HostChains)
  })
  layer3s.forEach((p) => adjustLegacy(p, chainsByName))
  refactored.forEach((p) => adjustRefactored(p, chainsByName))
}

function adjustLegacy(
  project: ScalingProject | Bridge,
  chainsByName: Map<string, ChainConfig>,
) {
  for (const escrow of project.config.escrows) {
    const chain = chainsByName.get(escrow.chain)
    assert(chain, `Missing chain: ${escrow.chain}`)
    escrow.chainId = chain?.chainId
    if (escrow.contract) {
      escrow.contract.url = `${chain.explorerUrl}/address/${escrow.address}#code`
    }
  }
  if (project.type !== 'bridge') {
    project.badges?.sort(badgesCompareFn)
    if (project.badges?.length === 0) {
      project.badges = undefined
    }
  }
  adjustContracts(project, chainsByName)
  adjustEscrows(project)

  project.discoveryInfo = adjustDiscoveryInfo(project)
}

function adjustRefactored(
  project: BaseProject,
  chainsByName: Map<string, ChainConfig>,
) {
  if (project.statuses) {
    project.statuses.unverifiedContracts = uniq(
      project.statuses.unverifiedContracts.concat(
        getProjectUnverifiedContracts(project),
      ),
    )
  }
  for (const escrow of project.escrows ?? []) {
    const chain = chainsByName.get(escrow.chain)
    assert(chain, `Missing chain: ${escrow.chain}`)
    escrow.chainId = chain?.chainId
    if (escrow.contract) {
      escrow.contract.url = `${chain.explorerUrl}/address/${escrow.address}#code`
    }
  }
  adjustContracts(project, chainsByName)
  adjustDiscoveryVerdicts(project)
}

function adjustDiscoveryVerdicts(project: BaseProject) {
  if (project.discoveryInfo === undefined) {
    return
  }
  project.discoveryInfo = adjustDiscoveryInfo({
    discoveryInfo: project.discoveryInfo,
    contracts: project.contracts ?? project.interopConfig?.contracts,
    permissions: project.permissions ?? project.interopConfig?.permissions,
  })

  const redWarning = getEoaUpgradeRedWarning(
    project.id,
    project.statuses?.redWarning,
  )
  if (redWarning === undefined) {
    return
  }
  project.statuses ??= {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  }
  project.statuses.redWarning = redWarning
}

function adjustContracts(
  project: ScalingProject | Bridge | BaseProject,
  chainsByName: Map<string, ChainConfig>,
) {
  if (project.contracts) {
    for (const chainName in project.contracts.addresses) {
      for (const contract of project.contracts.addresses[chainName]) {
        const chain = chainsByName.get(contract.chain)
        assert(chain, `Missing chain: ${contract.chain}`)
        assert(chain.explorerUrl, `Missing explorer url: ${chain.name}`)
        contract.url = `${chain.explorerUrl}/address/${ChainSpecificAddress.address(contract.address)}#code`
      }
    }
    const unverifiedContracts = getProjectUnverifiedContracts(project)
    if (unverifiedContracts.length > 0) {
      project.contracts.risks.push(CONTRACTS.UNVERIFIED_RISK)
    }
  }
}

function adjustBadges(
  project: ScalingProject,
  activeL3HostChains: Set<ScalingProject['hostChain']>,
) {
  if (activeL3HostChains.has(project.id)) {
    project.badges = mergeBadges(project.badges ?? [], [
      BADGES.Other.L3HostChain,
    ])
  }
}

function adjustEscrows(project: ScalingProject | Bridge) {
  if (project.contracts) {
    project.contracts.escrows = project.config.escrows
  }
}
