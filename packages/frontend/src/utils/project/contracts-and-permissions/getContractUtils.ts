import { ChainSpecificAddress, type EthereumAddress } from '@l2beat/shared-pure'
import type { UsedInProject } from '~/components/projects/sections/permissions/UsedInProject'
import { ps } from '~/server/projects'
import { manifest } from '~/utils/Manifest'
import {
  getProjectUrl,
  PROJECT_PAGE_METADATA_FIELDS,
} from '~/utils/project/getProjectUrl'

export interface ChainLink {
  /** Project page of the chain, when it has one. */
  href?: string
  icon: string
}

export interface ContractUtils {
  getChainName(chain: string): string

  /** Keyed by the display name `getChainName` returns. */
  getChainLink(chainName: string): ChainLink | undefined

  getUsedIn(chain: string, address: EthereumAddress | string): UsedInProject[]
}

let contractUtils: ContractUtils | undefined

export async function getContractUtils(): Promise<ContractUtils> {
  if (contractUtils) {
    return contractUtils
  }

  const [{ chainNameMap, chainLinkMap }, usageMap] = await Promise.all([
    getChainNameMap(),
    getContractUsageMap(),
  ])

  contractUtils = createContractUtils(chainNameMap, chainLinkMap, usageMap)
  return contractUtils
}

async function getChainNameMap() {
  const chains = await ps.getProjects({
    select: ['chainConfig'],
    optional: [...PROJECT_PAGE_METADATA_FIELDS],
  })
  const chainNameMap = new Map<string, string>()
  const chainLinkMap = new Map<string, ChainLink>()
  for (const p of chains) {
    chainNameMap.set(p.chainConfig.name, p.name)
    chainLinkMap.set(p.name, {
      href: getProjectUrl(p),
      icon: manifest.getUrl(`/icons/${p.slug}.png`),
    })
  }
  return { chainNameMap, chainLinkMap }
}

async function getContractUsageMap() {
  const usageMap = new Map<string, Map<EthereumAddress, UsedInProject[]>>()
  function addUsage(
    chain: string,
    address: EthereumAddress,
    usage: UsedInProject,
  ) {
    let byAddress = usageMap.get(chain)
    if (!byAddress) {
      byAddress = new Map()
      usageMap.set(chain, byAddress)
    }
    let uses = byAddress.get(address)
    if (!uses) {
      uses = []
      byAddress.set(address, uses)
    }
    if (!uses.some((x) => x.id === usage.id)) {
      uses.push(usage)
    }
  }

  const projects = await ps.getProjects({
    select: ['contracts'],
    optional: ['permissions', ...PROJECT_PAGE_METADATA_FIELDS],
    whereNot: ['archivedAt'],
  })

  for (const project of projects) {
    const url = getProjectUrl(project)

    const basic = {
      id: project.id,
      name: project.name,
      slug: project.slug,
      icon: manifest.getUrl(`/icons/${project.slug}.png`),
      url,
    }

    for (const chain in project.contracts.addresses) {
      for (const contract of project.contracts.addresses[chain] ?? []) {
        const isMutable =
          contract.upgradeability && !contract.upgradeability.immutable

        addUsage(chain, ChainSpecificAddress.address(contract.address), {
          ...basic,
          targetName: contract.name,
          type: isMutable ? 'proxy' : 'implementation',
        })
        for (const impl of contract.upgradeability?.implementations ?? []) {
          addUsage(chain, ChainSpecificAddress.address(impl), {
            ...basic,
            targetName: contract.name,
            type: 'implementation',
          })
        }
      }
    }

    for (const chain in project.permissions) {
      const permissions = [
        ...(project.permissions[chain]?.actors ?? []),
        ...(project.permissions[chain]?.roles ?? []),
      ]
      for (const permission of permissions) {
        for (const account of permission.accounts) {
          addUsage(chain, ChainSpecificAddress.address(account.address), {
            ...basic,
            targetName: permission.name,
            type: 'permission',
          })
        }
      }
    }
  }

  return usageMap
}

function createContractUtils(
  chainNameMap: Map<string, string>,
  chainLinkMap: Map<string, ChainLink>,
  usageMap: Map<string, Map<EthereumAddress | string, UsedInProject[]>>,
): ContractUtils {
  return {
    getChainName(chain) {
      const name = chainNameMap.get(chain)
      if (!name) {
        throw new Error(`Unknown chain: ${chain}`)
      }
      return name
    },
    getChainLink(chainName) {
      return chainLinkMap.get(chainName)
    },
    getUsedIn(chain, address) {
      return usageMap.get(chain)?.get(address) ?? []
    },
  }
}
