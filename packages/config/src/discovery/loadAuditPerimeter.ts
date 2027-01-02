import {
  ConfigReader,
  type EntryParameters,
  getDiscoveryPaths,
} from '@l2beat/discovery'
import { ChainSpecificAddress, type ProjectId } from '@l2beat/shared-pure'
import { existsSync } from 'fs'
import { join } from 'path'
import type { ProjectAuditCoverage, ProjectAuditPerimeter } from '../types'

/** Fields that hold a contract's own code, not a contract it refers to. */
const OWN_CODE_FIELDS = new Set(['$implementation', '$pastUpgrades'])

/**
 * What discovery knows about the contracts of an audit coverage: what each
 * one is and which of the others it refers to. Undefined for a project
 * without a discovery.
 */
export function loadAuditPerimeter(
  projectId: ProjectId,
  coverage: ProjectAuditCoverage,
): ProjectAuditPerimeter | undefined {
  const discoveryPath = getDiscoveryPaths().discovery
  if (!existsSync(join(discoveryPath, projectId, 'discovered.json'))) {
    return undefined
  }
  const entries = new ConfigReader(discoveryPath)
    .readDiscoveryWithReferences(projectId)
    .flatMap((discovery) => discovery.entries)
  return getAuditPerimeter(entries, Object.keys(coverage.contracts))
}

/**
 * The description and the references of each of `addresses`. A contract
 * refers to another when the other's address is anywhere in its discovered
 * values, as in the discovery UI: the addresses of its own implementation
 * and of its past upgrades are its own code, not references. Entries come
 * with the project's own first, so its copy of a shared contract wins.
 */
export function getAuditPerimeter(
  entries: EntryParameters[],
  addresses: string[],
): ProjectAuditPerimeter {
  const byAddress = new Map<string, EntryParameters>()
  for (const entry of entries) {
    if (entry.type === 'Reference') continue
    if (!byAddress.has(entry.address)) byAddress.set(entry.address, entry)
  }
  const selected = new Set(addresses)
  const contracts: ProjectAuditPerimeter['contracts'] = {}
  for (const address of addresses) {
    const entry = byAddress.get(address)
    if (entry === undefined) continue
    const ownCode = new Set(collectAddresses(entry.values?.$implementation))
    const references = new Set<string>()
    for (const [field, value] of Object.entries(entry.values ?? {})) {
      if (OWN_CODE_FIELDS.has(field)) continue
      for (const target of collectAddresses(value)) {
        if (target === address || ownCode.has(target)) continue
        if (selected.has(target)) references.add(target)
      }
    }
    const description = entry.description?.replace(
      /\b[a-z0-9]+:0x[0-9a-fA-F]{40}\b/g,
      (mentioned) => byAddress.get(mentioned)?.name ?? mentioned,
    )
    contracts[address] = {
      ...(description ? { description } : {}),
      references: [...references],
    }
  }
  return { contracts }
}

/** Every chain specific address in a discovered value, object keys included. */
function collectAddresses(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(collectAddresses)
  if (typeof value === 'object' && value !== null) {
    return Object.entries(value).flatMap(([key, inner]) => [
      ...collectAddresses(key),
      ...collectAddresses(inner),
    ])
  }
  if (typeof value === 'string') {
    return ChainSpecificAddress.tryParse(value) === undefined ? [] : [value]
  }
  return []
}
