import { createContext, useContext } from 'react'
import { useQueryParam } from '~/hooks/useQueryParam'
import type { TechnologyContract } from '../ContractEntry'
import type { ProjectDetailsSection } from '../types'
import { parseDiscoveryDescription } from './parseDiscoveryDescription'

/**
 * Prototype for ETH-15290: which layout the Permissions and Smart contracts
 * sections use, from `?pcv=`. Read during SSR too (`__FIX_SSR_URL__`), so
 * each variant is server-rendered without a flash.
 */
export const SECTION_VARIANTS = [
  { id: 'current', label: 'Current' },
  { id: 'linked', label: 'A. Linked cards' },
  { id: 'table', label: 'B. Tables' },
  { id: 'compact', label: 'C. Compact rows' },
  { id: 'map', label: 'D. Control map' },
] as const

export type SectionVariant = (typeof SECTION_VARIANTS)[number]['id']

export function useSectionVariant(): SectionVariant {
  const [value] = useQueryParam('pcv', 'current')
  return SECTION_VARIANTS.some((v) => v.id === value)
    ? (value as SectionVariant)
    : 'current'
}

export interface LinkIndex {
  /** Contract name → anchor in Smart contracts. */
  contracts: Map<string, string>
  /** Permission or account name → anchor in Permissions. */
  actors: Map<string, string>
  /** Contract names per chain display name, in section order. */
  contractsByChain: Map<string, TechnologyContract[]>
}

const EMPTY: LinkIndex = {
  contracts: new Map(),
  actors: new Map(),
  contractsByChain: new Map(),
}

export const LinkIndexContext = createContext<LinkIndex>(EMPTY)

export function useLinkIndex() {
  return useContext(LinkIndexContext)
}

/** Resolves a name from discovery text to an anchor on this page. */
export function useEntityHref(
  name: string,
  prefer: 'contract' | 'actor',
): string | undefined {
  const index = useLinkIndex()
  const [first, second] =
    prefer === 'contract'
      ? [index.contracts, index.actors]
      : [index.actors, index.contracts]
  return first.get(name) ?? second.get(name)
}

export function buildLinkIndex(items: ProjectDetailsSection[]): LinkIndex {
  const index: LinkIndex = {
    contracts: new Map(),
    actors: new Map(),
    contractsByChain: new Map(),
  }
  const adminLinks = new Map<string, string>()
  const visit = (sections: ProjectDetailsSection[]) => {
    for (const section of sections) {
      if (section.type === 'Group') {
        visit(section.props.items)
      } else if (section.type === 'ContractsSection') {
        for (const [chain, contracts] of Object.entries(
          section.props.contracts,
        )) {
          index.contractsByChain.set(chain, contracts)
          for (const contract of contracts) {
            if (!index.contracts.has(contract.name)) {
              index.contracts.set(contract.name, `#${contract.id}`)
            }
          }
          for (const contract of contracts) {
            // The `admin` role's single direct holder is the proxy admin
            // (e.g. ArbitrumProxyAdmin), which no section lists: link its
            // explorer page wherever it's named.
            const admin = contract.admins.find(
              (a) => !/^0x0+$/i.test(a.address),
            )
            const role = parseDiscoveryDescription(
              contract.description,
            ).roles.find((r) => r.role === 'admin')
            const holder =
              role?.holders.length === 1 ? role.holders[0] : undefined
            if (admin && holder && !adminLinks.has(holder)) {
              adminLinks.set(holder, admin.href)
            }
          }
        }
      } else if (section.type === 'PermissionsSection') {
        for (const permissions of Object.values(
          section.props.permissionsByChain,
        )) {
          for (const entry of [...permissions.roles, ...permissions.actors]) {
            if (!index.actors.has(entry.name)) {
              index.actors.set(entry.name, `#${entry.id}`)
            }
            for (const address of entry.addresses) {
              if (address.anchorId && !index.actors.has(address.name)) {
                index.actors.set(address.name, `#${address.anchorId}`)
              }
            }
          }
        }
      }
    }
  }
  visit(items)
  for (const [name, href] of adminLinks) {
    if (!index.actors.has(name) && !index.contracts.has(name)) {
      index.actors.set(name, href)
    }
  }
  return index
}
