import { Logger } from '@l2beat/backend-tools'
import { assert, type ChainSpecificAddress, Hash256 } from '@l2beat/shared-pure'
import { createHash } from 'crypto'
import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
import type { Analysis } from '../analysis/AddressAnalyzer'
import type { TemplateService } from '../analysis/TemplateService'
import type { ColorContract } from '../config/ColorConfig'
import {
  type ConfigReader,
  getReferencedProjects,
} from '../config/ConfigReader'
import { makeEntryColorConfig } from '../config/colorUtils'
import {
  type DiscoveryPaths,
  getDiscoveryPaths,
} from '../config/getDiscoveryPaths'
import type {
  ContractPermission,
  PermissionsConfig,
} from '../config/PermissionConfig'
import { mergePermissionContract } from '../config/permissionUtils'
import type {
  ContractMutabilityOutput,
  DiscoveryOutput,
  EntryParameters,
  PermissionsOutput,
} from '../output/types'
import { getContractMutability } from '../utils/mutability'
import { getReachableEntries } from '../utils/reachable'
import { buildAddressToNameMap } from './buildAddressToNameMap'
import { type ClingoFact, parseClingoFact } from './clingoparser'
import { DescriptionTable } from './DescriptionTable'
import {
  generateClingoFromModelLp,
  generateClingoFromPermissionsConfig,
  getProjectSpecificModelLp,
} from './generateClingo'
import { KnowledgeBase } from './KnowledgeBase'
import { ModelIdRegistry } from './ModelIdRegistry'
import { parseAuthorityFacts } from './parseAuthorityFacts'
import {
  parseEoaWithUpgradePermissionsFacts,
  parseUltimatePermissionFact,
} from './parseUltimatePermissionFact'
import { runClingo } from './runClingo'

export class DiscoveryRegistry {
  discoveries: {
    [name: string]: {
      discoveryOutput: DiscoveryOutput
      analysis?: Analysis[]
    }
  } = {}

  get(project: string) {
    assert(this.discoveries[project], `Discovery for ${project} is not set.`)
    return this.discoveries[project]
  }

  set(
    project: string,
    discoveryOutput: DiscoveryOutput,
    analysis?: Analysis[],
  ) {
    this.discoveries[project] = { discoveryOutput, analysis }
  }

  getSortedProjects(): string[] {
    const result = []
    const sortedProjects = Object.keys(this.discoveries).sort()
    for (const project of sortedProjects) {
      result.push(project)
    }
    return result
  }
}

// Reads the project and every project it transitively references through
// entrypoints. Referenced projects are never re-discovered: their committed
// discovery is what the project is modelled against, and keeping the two sides
// in sync is a research call.
export function loadDiscoveriesForModelling(
  project: string,
  configReader: ConfigReader,
  logger: Logger = Logger.SILENT,
): DiscoveryRegistry {
  const discoveries = new DiscoveryRegistry()
  for (const discovery of configReader.readDiscoveryWithReferences(project)) {
    logger.info(` - ${discovery.name}`)
    discoveries.set(discovery.name, discovery)
  }
  return discoveries
}

// Fills a registry that already holds a freshly discovered project with the
// committed discovery of everything it references. The fresh project stays
// authoritative. Used wherever a project is modelled against a discovery that
// is newer than what is on disk.
//
// Throws when a referenced discovery cannot be read, rather than quietly
// modelling the project on its own: a one-project model saved as if it spanned
// the cluster reports every cross-project permission as removed, which is worse
// than the run failing and being listed as failed.
export function addReferencedDiscoveries(
  discoveries: DiscoveryRegistry,
  project: string,
  configReader: ConfigReader,
  logger: Logger = Logger.SILENT,
): void {
  // Membership comes from the fresh crawl, versions from disk. Re-reading the
  // base file here would miss a newly reached module (or retain a removed one).
  const fresh = discoveries.get(project).discoveryOutput
  const seen = new Set([project])
  const pending = getReferencedProjects(fresh)
  const referenced = new DiscoveryRegistry()
  for (const name of pending) {
    if (seen.has(name)) {
      continue
    }
    seen.add(name)
    const discovery = configReader.readDiscovery(name)
    referenced.set(name, discovery)
    pending.push(...getReferencedProjects(discovery))
  }

  // Only update the caller's registry after every reference has been read.
  for (const name of referenced.getSortedProjects()) {
    logger.info(`Modelling against referenced project ${name}`)
    discoveries.set(name, referenced.get(name).discoveryOutput)
  }
}

// Every entry of the cluster, in the shape the permission writer wants.
export function clusterEntries(
  discoveries: DiscoveryRegistry,
): EntryParameters[] {
  return discoveries
    .getSortedProjects()
    .flatMap((name) => discoveries.get(name).discoveryOutput.entries)
}

export async function modelPermissions(
  project: string,
  discoveries: DiscoveryRegistry,
  configReader: ConfigReader,
  templateService: TemplateService,
  paths: DiscoveryPaths,
  options: {
    debug: boolean
  },
): Promise<PermissionsOutput> {
  const {
    permissionFacts,
    descriptions,
    permissionsConfigHash,
    modelledAgainst,
  } = await modelPermissionFactsUsingClingo(
    project,
    discoveries,
    configReader,
    templateService,
    paths,
    options,
  )
  const output = buildPermissionsOutput(
    permissionFacts,
    descriptions,
    permissionsConfigHash,
    modelledAgainst,
  )
  output.mutability = computeClusterMutability(
    project,
    discoveries,
    configReader,
    templateService,
    output,
  )
  return output
}

export function buildPermissionsOutput(
  permissionFacts: ClingoFact[],
  descriptions: DescriptionTable,
  permissionsConfigHash: Hash256,
  modelledAgainst: Record<string, Hash256>,
): PermissionsOutput {
  const kb = new KnowledgeBase(permissionFacts)
  const modelIdRegistry = new ModelIdRegistry(kb)
  const ultimatePermissionFacts = kb.getFacts('ultimatePermission')
  const ultimatePermissions = ultimatePermissionFacts.map((fact) =>
    parseUltimatePermissionFact(fact, modelIdRegistry, descriptions),
  )
  const eoasWithUpgradePermissions = parseEoaWithUpgradePermissionsFacts(
    kb.getFacts('eoaWithUpgradePermissions'),
    modelIdRegistry,
  )
  const authority = parseAuthorityFacts(kb, modelIdRegistry)
  return {
    permissionsConfigHash,
    modelledAgainst,
    permissions: ultimatePermissions,
    eoasWithUpgradePermissions,
    authority,
  }
}

function computeClusterMutability(
  baseProject: string,
  discoveries: DiscoveryRegistry,
  configReader: ConfigReader,
  templateService: TemplateService,
  permissionsOutput: PermissionsOutput,
): Record<ChainSpecificAddress, ContractMutabilityOutput> | undefined {
  const orderedProjects = [
    baseProject,
    ...discoveries.getSortedProjects().filter((p) => p !== baseProject),
  ]

  const permissionsByAddress = new Map<string, ContractPermission>()
  const colorByAddress = new Map<string, ColorContract>()
  const nonRefByLower = new Map<string, EntryParameters>()
  const refEntries: EntryParameters[] = []

  for (const project of orderedProjects) {
    const discovery = discoveries.get(project).discoveryOutput
    const cfg = configReader.readConfig(project)
    for (const entry of discovery.entries) {
      if (entry.type === 'Reference') {
        refEntries.push(entry)
        continue
      }
      const key = entry.address.toLowerCase()
      if (!nonRefByLower.has(key)) {
        nonRefByLower.set(key, entry)
      }
      if (entry.type !== 'Contract') continue
      if (permissionsByAddress.has(key)) continue

      const permTemplate =
        entry.template !== undefined
          ? templateService.loadContractPermissionTemplate(entry.template)
          : { fields: {} }
      const permOverride = cfg.permission.overrides?.[
        entry.address.toString()
      ] ?? { fields: {} }
      permissionsByAddress.set(
        key,
        mergePermissionContract(permTemplate, permOverride),
      )

      const colorTemplate = templateService.loadContractTemplateColor(
        entry.template,
      )
      colorByAddress.set(
        key,
        makeEntryColorConfig(cfg.color, entry.address, colorTemplate),
      )
    }
  }

  // Attach permissions onto copies so getReachableEntries matches ProjectDiscovery
  const permsByReceiver = new Map<
    string,
    {
      received: typeof permissionsOutput.permissions
      direct: typeof permissionsOutput.permissions
    }
  >()
  for (const p of permissionsOutput.permissions) {
    const key = p.receiver.toLowerCase()
    let bucket = permsByReceiver.get(key)
    if (!bucket) {
      bucket = { received: [], direct: [] }
      permsByReceiver.set(key, bucket)
    }
    if (p.isFinal) bucket.received.push(p)
    else bucket.direct.push(p)
  }

  const withPerms: EntryParameters[] = [...nonRefByLower.values()].map((e) => {
    const bucket = permsByReceiver.get(e.address.toLowerCase())
    if (!bucket) return e
    return {
      ...e,
      ...(bucket.received.length > 0
        ? { receivedPermissions: bucket.received }
        : {}),
      ...(bucket.direct.length > 0
        ? { directlyReceivedPermissions: bucket.direct }
        : {}),
    }
  })

  const baseEntrypoints = discoveries
    .get(baseProject)
    .discoveryOutput.entries.map((e) => e.address)
  const reachable = getReachableEntries(withPerms, baseEntrypoints)
  const unresolvedRefs = refEntries.filter(
    (r) => !nonRefByLower.has(r.address.toLowerCase()),
  )

  const mutabilityMap = getContractMutability(
    [...reachable, ...unresolvedRefs],
    {
      authority: permissionsOutput.authority,
      authorityFresh: true,
      permissionsByAddress,
      colorByAddress,
    },
  )
  if (mutabilityMap.size === 0) return undefined

  const sorted: Record<ChainSpecificAddress, ContractMutabilityOutput> = {}
  for (const address of [...mutabilityMap.keys()].sort()) {
    const entry = mutabilityMap.get(address)
    if (entry !== undefined) {
      sorted[address] = entry
    }
  }
  return sorted
}

export async function runClingoForSingleModel(clingoInput: string) {
  const clingoResult = await runClingo(clingoInput)
  if (clingoResult.Result === 'ERROR') {
    throw new Error(clingoResult.Error)
  }
  if (clingoResult.Models.Number !== 1) {
    throw new Error('Expected 1 model, got ' + clingoResult.Models.Number)
  }
  const facts = clingoResult.Call[0]?.Witnesses[0]?.Value as string[]
  if (!facts) {
    throw new Error('No facts found')
  }
  return facts
}

export async function modelPermissionFactsUsingClingo(
  project: string,
  discoveries: DiscoveryRegistry,
  configReader: ConfigReader,
  templateService: TemplateService,
  paths: DiscoveryPaths,
  options: {
    debug: boolean
  },
) {
  const { clingoByProject, descriptions } = generateClingoForDiscoveries(
    discoveries,
    configReader,
    templateService,
  )
  const modelPermissionsClingoFile = readModelPermissionsClingoFile(paths)
  const combinedClingo =
    Object.values(clingoByProject).join('\n') +
    '\n' +
    modelPermissionsClingoFile

  const projectPath = configReader.getProjectPath(project)
  const inputFilePath = join(projectPath, 'clingo.input.lp')
  const outputFilePath = join(projectPath, 'clingo.output.lp')

  if (options.debug) {
    writeFileSync(inputFilePath, combinedClingo)
  }

  const facts = await runClingoForSingleModel(combinedClingo)

  if (options.debug) {
    writeFileSync(outputFilePath, facts.join('.\n'))
  }

  const result = facts.map(parseClingoFact)

  // Scoped to the clingo generated for this project, which keeps most shared
  // module churn out of it. Not fully insulated though: that clingo is written
  // against the cluster's address map, so a module that starts or stops
  // discovering an address this project's values mention does change the hash
  // and does turn this project red. The fix is `l2b model-permissions`, which
  // is offline, so the trade is accepted.
  const ownClingo = clingoByProject[project]
  assert(ownClingo !== undefined, `No clingo generated for ${project}.`)
  const mutabilityFingerprint = fingerprintMutabilityInputs(
    discoveries.get(project).discoveryOutput,
    configReader,
    templateService,
  )
  const permissionsConfigHash = generatePermissionConfigHash(
    ownClingo,
    modelPermissionsClingoFile,
    mutabilityFingerprint,
  )
  const modelledAgainst = hashReferencedProjectsInOwnClusters(
    project,
    discoveries,
    configReader,
    templateService,
    paths,
  )
  return {
    permissionsConfigHash,
    modelledAgainst,
    permissionFacts: result,
    descriptions,
  }
}

// Provenance is computed from each module's current config and model, not
// copied from the hash committed in its discovered.json. The two only differ
// when the module changed without being remodelled, and then the committed
// hash names a version this run never saw.
function hashReferencedProjectsInOwnClusters(
  project: string,
  discoveries: DiscoveryRegistry,
  configReader: ConfigReader,
  templateService: TemplateService,
  paths: DiscoveryPaths,
): Record<string, Hash256> {
  const modelledAgainst: Record<string, Hash256> = {}
  for (const name of discoveries.getSortedProjects()) {
    if (name === project) continue
    modelledAgainst[name] = hashPermissionsConfigInOwnCluster(
      name,
      configReader,
      templateService,
      paths,
    )
  }
  return modelledAgainst
}

// The clingo of a project depends on the cluster it is generated in, because
// the cluster's address map decides which permission targets resolve. Hashing
// the project inside its own cluster gives the same value regardless of which
// consumer asks, and it is the value the project itself commits when modelled.
export function hashPermissionsConfigInOwnCluster(
  project: string,
  configReader: ConfigReader,
  templateService: TemplateService,
  paths?: DiscoveryPaths,
): Hash256 {
  const discoveries = loadDiscoveriesForModelling(project, configReader)
  const { clingoByProject } = generateClingoForDiscoveries(
    discoveries,
    configReader,
    templateService,
  )
  const ownClingo = clingoByProject[project]
  assert(ownClingo !== undefined, `No clingo generated for ${project}.`)
  const sharedModel = readModelPermissionsClingoFile(
    paths ?? getDiscoveryPaths(),
  )
  const mutabilityFingerprint = fingerprintMutabilityInputs(
    discoveries.get(project).discoveryOutput,
    configReader,
    templateService,
  )
  return generatePermissionConfigHash(
    ownClingo,
    sharedModel,
    mutabilityFingerprint,
  )
}

// Referenced projects whose committed permissionsConfigHash is behind the
// clingo their current config and model produce.
export function findStaleReferences(
  discoveries: DiscoveryRegistry,
  modelledAgainst: Record<string, Hash256>,
): string[] {
  const stale: string[] = []
  for (const [name, hash] of Object.entries(modelledAgainst)) {
    const committed =
      discoveries.get(name).discoveryOutput.permissionsConfigHash
    if (committed !== hash) {
      stale.push(name)
    }
  }
  return stale
}

export function readModelPermissionsClingoFile(paths: DiscoveryPaths): string {
  const path = join(paths.discovery, '_clingo', 'modelPermissions.lp')
  return readFileSync(path, 'utf8')
}

export function generatePermissionConfigHash(
  clingoInput: string,
  sharedModelClingo?: string,
  mutabilityFingerprint?: string,
) {
  const parts = [clingoInput]
  if (sharedModelClingo !== undefined) {
    parts.push(sharedModelClingo)
  }
  if (mutabilityFingerprint !== undefined) {
    parts.push(mutabilityFingerprint)
  }
  const hash = createHash('sha256').update(parts.join('\n')).digest('hex')
  return Hash256('0x' + hash)
}

/**
 * Deterministic fingerprint of every non-Clingo input consumed by
 * `getContractMutability`: retirement scopes, all dependency declarations
 * (including `"fixed"` and `false`), bytecode scan fields, `$stateless`,
 * contract errors, and address-bearing field values.
 */
export function fingerprintMutabilityInputs(
  discovery: DiscoveryOutput,
  configReader: ConfigReader,
  templateService: TemplateService,
): string {
  const config = configReader.readConfig(discovery.name)
  const records: unknown[] = []
  const sortedEntries = [...discovery.entries].sort((a, b) =>
    a.address.localeCompare(b.address),
  )

  for (const entry of sortedEntries) {
    if (entry.type === 'Reference') {
      records.push({
        type: 'Reference',
        address: entry.address,
        targetProject: entry.targetProject,
      })
      continue
    }
    if (entry.type !== 'Contract') continue

    const permTemplate =
      entry.template !== undefined
        ? templateService.loadContractPermissionTemplate(entry.template)
        : { fields: {} }
    const permOverride = config.permission.overrides?.[
      entry.address.toString()
    ] ?? { fields: {} }
    const mergedPerm = mergePermissionContract(permTemplate, permOverride)

    const colorTemplate = templateService.loadContractTemplateColor(
      entry.template,
    )
    const color = makeEntryColorConfig(
      config.color,
      entry.address,
      colorTemplate,
    )

    const sortedValues: Record<string, unknown> = {}
    for (const key of Object.keys(entry.values ?? {}).sort()) {
      if (
        !key.startsWith('$') ||
        key === '$libraries' ||
        key === '$stateless' ||
        key === '$bytecodeAddresses' ||
        key === '$proxyShellBytecodeAddresses' ||
        key === '$proxyShellPrecompiles'
      ) {
        sortedValues[key] = entry.values?.[key]
      }
    }

    const sortedDeps: Record<string, unknown> = {}
    for (const key of Object.keys(mergedPerm.dependencies ?? {}).sort()) {
      sortedDeps[key] = mergedPerm.dependencies?.[key]
    }

    const sortedMutates: Record<string, string[]> = {}
    for (const actorField of Object.keys(mergedPerm.fields ?? {}).sort()) {
      const targets = (mergedPerm.fields?.[actorField]?.permissions ?? [])
        .flatMap((p) => p.mutates ?? [])
        .sort()
      if (targets.length > 0) {
        sortedMutates[actorField] = targets
      }
    }

    const sortedErrors: Record<string, string> = {}
    for (const key of Object.keys(entry.errors ?? {}).sort()) {
      const err = entry.errors?.[key]
      if (err !== undefined) sortedErrors[key] = err
    }

    records.push({
      address: entry.address,
      proxyType: entry.proxyType,
      retirement: color.retirement,
      dependencies: sortedDeps,
      mutates: sortedMutates,
      errors: sortedErrors,
      values: sortedValues,
    })
  }

  return createHash('sha256').update(JSON.stringify(records)).digest('hex')
}

export function generateClingoForDiscoveries(
  discoveries: DiscoveryRegistry,
  configReader: ConfigReader,
  templateService: TemplateService,
): { clingoByProject: Record<string, string>; descriptions: DescriptionTable } {
  // One map across the whole cluster: an address owned by a referenced project
  // is only a Reference stub here, and without its id every permission aimed
  // at it is dropped when the clingo facts are generated.
  const allEntries = discoveries
    .getSortedProjects()
    .flatMap((project) => discoveries.get(project).discoveryOutput.entries)
  const addressToNameMap = buildAddressToNameMap(allEntries)
  const allAddresses = new Set(allEntries.map((e) => e.address.toLowerCase()))
  const descriptions = new DescriptionTable()
  const clingoByProject: Record<string, string> = {}

  for (const project of discoveries.getSortedProjects()) {
    const discovery = discoveries.get(project).discoveryOutput
    const config = configReader.readConfig(project)
    clingoByProject[project] = generateClingoForProjectOnChain(
      config.permission,
      configReader,
      discovery,
      templateService,
      addressToNameMap,
      descriptions,
      allAddresses,
    )
  }

  return { clingoByProject, descriptions }
}

export function generateClingoForProjectOnChain(
  config: PermissionsConfig,
  configReader: ConfigReader,
  discovery: DiscoveryOutput,
  templateService: TemplateService,
  addressToNameMap: Record<string, string>,
  descriptions: DescriptionTable,
  allAddresses?: Set<string>,
) {
  const generatedClingo: string[] = []

  const projectSpecificModelLp = getProjectSpecificModelLp(
    discovery.name,
    configReader,
  )
  if (projectSpecificModelLp) {
    generatedClingo.push(projectSpecificModelLp)
  }

  discovery.entries
    .sort((a, b) => a.address.localeCompare(b.address))
    .forEach((entry) => {
      const clingoFromPermissions = generateClingoFromPermissionsConfig(
        entry,
        config,
        templateService,
        addressToNameMap,
        descriptions,
        allAddresses,
      )
      if (clingoFromPermissions !== undefined) {
        generatedClingo.push(clingoFromPermissions)
      }
      const clingoFromModelLp = generateClingoFromModelLp(
        entry,
        templateService,
        addressToNameMap,
      )
      if (clingoFromModelLp !== undefined) {
        generatedClingo.push(clingoFromModelLp)
      }
    })

  return generatedClingo.join('\n')
}
