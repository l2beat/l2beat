import { Logger } from '@l2beat/backend-tools'
import { assert, Hash256 } from '@l2beat/shared-pure'
import { createHash } from 'crypto'
import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
import type { Analysis } from '../analysis/AddressAnalyzer'
import type { TemplateService } from '../analysis/TemplateService'
import {
  type ConfigReader,
  getReferencedProjects,
} from '../config/ConfigReader'
import type { DiscoveryPaths } from '../config/getDiscoveryPaths'
import type { PermissionsConfig } from '../config/PermissionConfig'
import type {
  DiscoveryOutput,
  EntryParameters,
  PermissionsOutput,
} from '../output/types'
import { isBurnAddress } from './addressClassification'
import { buildAddressToNameMap } from './buildAddressToNameMap'
import { type ClingoFact, parseClingoFact } from './clingoparser'
import { DescriptionTable } from './DescriptionTable'
import {
  generateClingoFromModelLp,
  generateClingoFromPermissionsConfig,
  getProjectSpecificModelLp,
} from './generateClingo'
import { normalizeId } from './interpolate'
import { KnowledgeBase } from './KnowledgeBase'
import { ModelIdRegistry } from './ModelIdRegistry'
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
  return buildPermissionsOutput(
    permissionFacts,
    descriptions,
    permissionsConfigHash,
    modelledAgainst,
  )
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
  return {
    permissionsConfigHash,
    modelledAgainst,
    permissions: ultimatePermissions,
    eoasWithUpgradePermissions,
  }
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
  const { clingoByProject, burnAddressClingo, descriptions } =
    generateClingoForDiscoveries(discoveries, configReader, templateService)
  const modelPermissionsClingoFile = readModelPermissionsClingoFile(paths)
  const combinedClingo = [
    ...Object.values(clingoByProject),
    burnAddressClingo,
    modelPermissionsClingoFile,
  ]
    .filter((part) => part.length > 0)
    .join('\n')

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
  const permissionsConfigHash = generatePermissionConfigHash(ownClingo)
  const modelledAgainst = hashReferencedProjectsInOwnClusters(
    project,
    discoveries,
    configReader,
    templateService,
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
): Record<string, Hash256> {
  const modelledAgainst: Record<string, Hash256> = {}
  for (const name of discoveries.getSortedProjects()) {
    if (name === project) continue
    modelledAgainst[name] = hashPermissionsConfigInOwnCluster(
      name,
      configReader,
      templateService,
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
): Hash256 {
  const discoveries = loadDiscoveriesForModelling(project, configReader)
  const { clingoByProject } = generateClingoForDiscoveries(
    discoveries,
    configReader,
    templateService,
  )
  const ownClingo = clingoByProject[project]
  assert(ownClingo !== undefined, `No clingo generated for ${project}.`)
  return generatePermissionConfigHash(ownClingo)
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

export function generatePermissionConfigHash(clingoInput: string) {
  const hash = createHash('sha256').update(clingoInput).digest('hex')
  return Hash256('0x' + hash)
}

export function generateClingoForDiscoveries(
  discoveries: DiscoveryRegistry,
  configReader: ConfigReader,
  templateService: TemplateService,
): {
  clingoByProject: Record<string, string>
  burnAddressClingo: string
  descriptions: DescriptionTable
} {
  // One map across the whole cluster: an address owned by a referenced project
  // is only a Reference stub here, and without its id every permission aimed
  // at it is dropped when the clingo facts are generated.
  const allEntries = discoveries
    .getSortedProjects()
    .flatMap((project) => discoveries.get(project).discoveryOutput.entries)
  const addressToNameMap = buildAddressToNameMap(allEntries)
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
    )
  }

  // Kept outside per-project clingo so `permissionsConfigHash` for existing
  // projects does not churn; still fed into every Clingo run.
  const burnFacts = new Set<string>()
  for (const entry of allEntries) {
    if (entry.type === 'Reference' || !isBurnAddress(entry.address)) continue
    const id = addressToNameMap[entry.address.toLowerCase()]
    if (id !== undefined) {
      burnFacts.add(`burnAddress(${normalizeId(id)}).`)
    }
  }
  const burnAddressClingo = [...burnFacts].sort().join('\n')

  return { clingoByProject, burnAddressClingo, descriptions }
}

export function generateClingoForProjectOnChain(
  config: PermissionsConfig,
  configReader: ConfigReader,
  discovery: DiscoveryOutput,
  templateService: TemplateService,
  addressToNameMap: Record<string, string>,
  descriptions: DescriptionTable,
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
