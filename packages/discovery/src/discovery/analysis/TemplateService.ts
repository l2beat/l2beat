import {
  assert,
  assertUnreachable,
  ChainSpecificAddress,
  type EthereumAddress,
  Hash256,
  toPrettyJson,
} from '@l2beat/shared-pure'
import type { Parser } from '@l2beat/validate'
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'fs'
import path, { join } from 'path'
import {
  combineImplementationHashes,
  contractFlatteningHash,
  getHashForMatchingFromSources,
} from '../../flatten/utils'
import {
  fileExistsCaseSensitive,
  fingerprintDirectoryTree,
} from '../../utils/fsLayer'
import type { ContractSource } from '../../utils/IEtherscanClient'
import { ColorContract } from '../config/ColorConfig'
import { ContractLayer } from '../config/ConfigLayer'
import type { ConfigRegistry } from '../config/ConfigRegistry'
import { hashJsonStable } from '../config/hashJsonStable'
import { ContractPermission } from '../config/PermissionConfig'
import type { ShapeSchema } from '../config/ShapeSchema'
import {
  type Entrypoint,
  type StructureContract,
  TemplateStructureContract,
} from '../config/StructureConfig'
import { isPlainObject, schemaProblems } from '../config/schemaProblems'
import { generateStructureHash } from '../output/structureOutput'
import type { DiscoveryOutput } from '../output/types'
import type { ContractSources } from '../source/SourceCodeService'
import { readJsonc } from '../utils/readJsonc'

export const TEMPLATES_PATH = path.join('_templates')

export type RefreshReason =
  | {
      type: 'TEMPLATE_NO_LONGER_MATCHES'
      contract: string
      template: string
    }
  | {
      type: 'TEMPLATE_MATCH_CHANGED'
      contract: string
      oldTemplate: string
      newTemplates: string[]
    }
  | {
      type: 'NEW_TEMPLATE_MATCH'
      contract: string
      newTemplates: string[]
    }
  | {
      type: 'CONFIG_CHANGED'
    }
  | {
      type: 'TEMPLATE_CONFIG_CHANGED'
      templates: string[]
    }
  | {
      type: 'ENTRYPOINTS_CHANGED'
      contract: string
      detail: string
    }

export interface ShapeCriteria {
  validAddresses?: string[]
}

export interface Shape {
  criteria?: ShapeCriteria
  hashes: Hash256[]
}

interface Template {
  criteria?: ShapeCriteria
  shapePath: string | undefined
}

export class TemplateService {
  private loadedTemplates: Record<string, unknown> = {}
  private shapeHashes: Record<string, Shape> | undefined
  private hashIndex:
    | Map<string, { templateId: string; criteria?: ShapeCriteria }[]>
    | undefined
  private templatesFingerprint: string | undefined

  constructor(private readonly rootPath: string) {}

  getTemplatePath(template: string): string {
    return path.join(this.rootPath, TEMPLATES_PATH, template)
  }

  exists(template: string): boolean {
    const resolvedRootPath = path.join(this.rootPath, TEMPLATES_PATH)
    return existsSync(join(resolvedRootPath, template, 'template.jsonc'))
  }

  private loadTemplateFromPath(
    path: string,
    fileNames: ReadonlySet<string>,
  ): Template | undefined {
    if (!fileNames.has('template.jsonc')) return undefined
    const shapePath = join(path, 'shapes.json')

    const hasShape = fileNames.has('shapes.json')
    const criteriaPath = join(path, 'criteria.json')
    const criteria = fileNames.has('criteria.json')
      ? JSON.parse(readFileSync(criteriaPath, 'utf8'))
      : undefined

    return { criteria, shapePath: hasShape ? shapePath : undefined }
  }

  listAllTemplates(): Record<string, Template> {
    const result: Record<string, Template> = {}
    const resolvedRootPath = path.join(this.rootPath, TEMPLATES_PATH)
    if (!fileExistsCaseSensitive(resolvedRootPath)) {
      return {}
    }
    const pending = [resolvedRootPath]
    for (let dir = pending.pop(); dir !== undefined; dir = pending.pop()) {
      const entries = readdirSync(dir, { withFileTypes: true })
      const fileNames = new Set(
        entries.filter((x) => !x.isDirectory()).map((x) => x.name),
      )
      const template = this.loadTemplateFromPath(dir, fileNames)
      if (template !== undefined) {
        const templateId = dir.substring(resolvedRootPath.length + 1)
        result[templateId] = template
      }
      const subdirectories = entries
        .filter((x) => x.isDirectory())
        .map((x) => join(dir, x.name))
      pending.push(...subdirectories.reverse())
    }
    return result
  }

  getTemplateById(templateId: string): Template | undefined {
    const templatePath = path.join(this.rootPath, TEMPLATES_PATH, templateId)
    if (!fileExistsCaseSensitive(templatePath)) return undefined

    return this.loadTemplateFromPath(
      templatePath,
      new Set(readdirSync(templatePath)),
    )
  }

  findMatchingTemplates(
    sources: Pick<ContractSources, 'sources'>,
    address: ChainSpecificAddress,
  ): string[] {
    const sourceHash = getHashForMatchingFromSources(sources.sources)

    if (sourceHash === undefined) {
      return []
    }

    return this.findMatchingTemplatesByHash(sourceHash, address)
  }

  /** Whether the template's `criteria.json` lets it match `address`, whatever its shapes. */
  admitsAddress(templateId: string, address: ChainSpecificAddress): boolean {
    return (
      criteriaScore(this.getTemplateById(templateId)?.criteria, address) !==
      undefined
    )
  }

  findMatchingTemplatesByHash(
    sourcesHash: Hash256,
    address: ChainSpecificAddress,
  ): string[] {
    const candidates = this.getHashIndex().get(sourcesHash.toString()) ?? []

    let max = 0
    const scored: [string, number][] = []

    for (const { templateId, criteria } of candidates) {
      const score = criteriaScore(criteria, address)
      if (score === undefined) {
        continue
      }
      max = Math.max(max, score)
      scored.push([templateId, score])
    }

    return [
      ...new Set(
        scored
          .filter(([, s]) => s === max)
          .map(([id]) => id)
          .sort(),
      ),
    ]
  }

  loadContractTemplateBase<T>(
    template: string,
    keySuffix: string,
    parser: Parser<T>,
  ): T {
    const key = `${template}.${keySuffix}`
    const loadedTemplate = this.loadedTemplates[key]
    if (loadedTemplate !== undefined) {
      return loadedTemplate as T
    }

    const templateJsonc = readJsonc(
      path.join(this.rootPath, TEMPLATES_PATH, template, 'template.jsonc'),
    )

    const parsed = parser.safeParse(templateJsonc)
    if (!parsed.success) {
      throw new Error('Invalid template.jsonc', {
        cause: {
          template,
          problems: templateProblems(templateJsonc, parsed),
        },
      })
    }
    this.loadedTemplates[key] = parsed.data
    return parsed.data
  }

  loadClingoModelTemplate(template: string): string | undefined {
    const modelPath = path.join(
      this.rootPath,
      TEMPLATES_PATH,
      template,
      'model.lp',
    )
    return existsSync(modelPath) ? readFileSync(modelPath, 'utf8') : undefined
  }

  loadContractTemplate(template: string): StructureContract {
    return this.loadContractTemplateBase(
      template,
      'contract',
      TemplateStructureContract,
    )
  }

  loadContractTemplateColor(template: string | undefined): ColorContract {
    if (template === undefined) {
      return ColorContract.parse({})
    }

    return this.loadContractTemplateBase(template, 'color', ColorContract)
  }

  loadContractPermissionTemplate(template: string): ContractPermission {
    return this.loadContractTemplateBase(
      template,
      'permission',
      ContractPermission,
    )
  }

  getTemplateHash(template: string): Hash256 {
    const templateJson = this.loadContractTemplate(template)
    return hashJsonStable(templateJson)
  }

  getAllShapes(): Record<string, Shape> {
    if (this.shapeHashes !== undefined) {
      return this.shapeHashes
    }

    const result: Record<string, Shape> = {}
    const allTemplates = this.listAllTemplates()
    for (const [templateId, { criteria, shapePath }] of Object.entries(
      allTemplates,
    )) {
      const hashes = Object.values(this.readShapeSchema(shapePath)).map(
        (shape) => shape.hash,
      )
      result[templateId] = { criteria, hashes }
    }

    this.shapeHashes = result
    return result
  }

  formatReason(reason: RefreshReason): string {
    switch (reason.type) {
      case 'TEMPLATE_NO_LONGER_MATCHES':
        return `A contract "${reason.contract}" with template "${reason.template}", no longer matches any template`
      case 'TEMPLATE_MATCH_CHANGED':
        return `A contract "${reason.contract}" matches a different template: "${reason.oldTemplate} -> ${reason.newTemplates.join(', ')}"`
      case 'NEW_TEMPLATE_MATCH':
        return `A contract "${reason.contract}" without template now matches: "${reason.newTemplates.join(', ')}"`
      case 'CONFIG_CHANGED':
        return 'project config or used template has changed'
      case 'TEMPLATE_CONFIG_CHANGED':
        return `template configs has changed: ${reason.templates.join(', ')}`
      case 'ENTRYPOINTS_CHANGED':
        return `entrypoints changed: "${reason.contract}" ${reason.detail}`
      default:
        assertUnreachable(reason)
    }
  }

  discoveryNeedsRefresh(
    discovery: DiscoveryOutput,
    config: ConfigRegistry,
  ): RefreshReason[] {
    const reasons: RefreshReason[] = []
    const allShapes = this.getAllShapes()

    for (const contract of discovery.entries) {
      if (contract.sourceHashes === undefined) {
        continue
      }
      const hashes =
        contract.sourceHashes.length === 1
          ? contract.sourceHashes
          : contract.sourceHashes.slice(1)

      if (hashes.length > 1) {
        // NOTE(radomski): Diamonds don't really work well with templates right now
        continue
      }

      const hash = hashes[0]
      assert(
        hash !== undefined,
        `Source hash is undefined for contract "${contract.name}" at address "${contract.address}". This indicates an issue with the discovery process or contract deployment.`,
      )
      const sourcesHash = Hash256(hash)
      const matchingTemplates = this.findMatchingTemplatesByHash(
        sourcesHash,
        contract.address,
      )

      if (
        contract.template !== undefined &&
        (allShapes[contract.template]?.hashes.length ?? 0) > 0
      ) {
        if (matchingTemplates.length === 0) {
          reasons.push({
            type: 'TEMPLATE_NO_LONGER_MATCHES',
            contract: contract.name ?? contract.address,
            template: contract.template,
          })
        }

        if (contract.template !== matchingTemplates[0]) {
          reasons.push({
            type: 'TEMPLATE_MATCH_CHANGED',
            contract: contract.name ?? contract.address,
            oldTemplate: contract.template,
            newTemplates: matchingTemplates,
          })
        }
      } else if (matchingTemplates.length > 0) {
        reasons.push({
          type: 'NEW_TEMPLATE_MATCH',
          contract: contract.name ?? contract.address,
          newTemplates: matchingTemplates,
        })
      }
    }

    const structureHash = generateStructureHash(config.structure)
    if (discovery.configHash !== structureHash) {
      reasons.push({
        type: 'CONFIG_CHANGED',
      })
    }

    const outdatedTemplates = []
    for (const [templateId, templateHash] of Object.entries(
      discovery.usedTemplates,
    )) {
      if (
        allShapes[templateId] === undefined ||
        templateHash !== this.getTemplateHash(templateId)
      ) {
        outdatedTemplates.push(templateId)
      }
    }

    if (outdatedTemplates.length > 0) {
      reasons.push({
        type: 'TEMPLATE_CONFIG_CHANGED',
        templates: outdatedTemplates,
      })
    }

    reasons.push(...this.entrypointsNeedRefresh(discovery, config))

    return reasons
  }

  // Entrypoints are global and deliberately excluded from the config hash, so
  // promoting an address to an entrypoint does not change any consumer's hash.
  // Without this, a consumer keeps a stale full copy of something it should now
  // only reference, and the drift only ever surfaces as a CI failure.
  private entrypointsNeedRefresh(
    discovery: DiscoveryOutput,
    config: ConfigRegistry,
  ): RefreshReason[] {
    const reasons: RefreshReason[] = []
    const entrypoints = config.structure.entrypoints ?? {}

    for (const entry of discovery.entries) {
      const entrypoint = entrypoints[entry.address]
      const contract = entry.name ?? entry.address.toString()

      if (entry.type === 'Reference') {
        const detail = referenceRefreshDetail(entry.targetProject, entrypoint)
        if (detail !== undefined) {
          reasons.push({ type: 'ENTRYPOINTS_CHANGED', contract, detail })
        }
        continue
      }

      if (
        entrypoint !== undefined &&
        !entrypoint.isLegacy &&
        entrypoint.project !== config.structure.name
      ) {
        reasons.push({
          type: 'ENTRYPOINTS_CHANGED',
          contract,
          detail: `is discovered but is now an entrypoint of ${entrypoint.project}`,
        })
      }
    }

    return reasons
  }

  ensureTemplateExists(templateId: string) {
    const templateDirPath = join(this.rootPath, TEMPLATES_PATH, templateId)
    const templatePath = join(templateDirPath, 'template.jsonc')

    if (!existsSync(templatePath)) {
      mkdirSync(templateDirPath, { recursive: true })

      const numOfBackwardsSlashes = templateId.split('/').length - 1
      const schemaProperty = `../../../../../${'../'.repeat(numOfBackwardsSlashes)}discovery/schemas/contract.v2.schema.json`
      const json = {
        $schema: schemaProperty,
      }

      writeFileSync(templatePath, toPrettyJson(json))

      return true
    }

    return false
  }

  private getHashIndex() {
    if (this.hashIndex) return this.hashIndex

    this.hashIndex = new Map()
    for (const [templateId, shape] of Object.entries(this.getAllShapes())) {
      for (const h of shape.hashes) {
        const key = h.toString()
        const bucket = this.hashIndex.get(key)
        const entry = { templateId, criteria: shape.criteria }
        if (bucket) {
          bucket.push(entry)
        } else {
          this.hashIndex.set(key, [entry])
        }
      }
    }
    return this.hashIndex
  }

  reload() {
    const templatesPath = path.join(this.rootPath, TEMPLATES_PATH)
    const fingerprint = existsSync(templatesPath)
      ? fingerprintDirectoryTree(templatesPath)
      : ''
    if (fingerprint === this.templatesFingerprint) {
      return
    }
    this.templatesFingerprint = fingerprint
    this.shapeHashes = undefined
    this.loadedTemplates = {}
    this.hashIndex = undefined
  }

  addToShape(
    templateId: string,
    chain: string,
    addresses: EthereumAddress[],
    fileName: string,
    blockNumber: number,
    sources: ContractSource[],
  ): void {
    assert(this.exists(templateId), 'Template does not exist')
    const allTemplates = this.listAllTemplates()
    const entry = allTemplates[templateId]
    assert(entry !== undefined, 'Could not find template')

    const shapes =
      entry.shapePath === undefined ? {} : this.readShapeSchema(entry.shapePath)

    const hashes = sources
      .map(contractFlatteningHash)
      .filter((h) => h !== undefined)
      .sort()

    assert(hashes.length > 0, 'Could not find hash')

    const masterHash =
      hashes.length > 1
        ? combineImplementationHashes(hashes)
        : // biome-ignore lint/style/noNonNullAssertion: just checked
          Hash256(hashes[0]!)

    const hashAlreadyExists = Object.values(shapes).some(
      (s) => s.hash === masterHash,
    )

    assert(
      !hashAlreadyExists,
      `Shape for '${fileName}' with hash '${masterHash.toString().slice(0, 10)}...${masterHash.toString().slice(-10)}' already exists in '${templateId}'`,
    )

    assert(
      !shapes[fileName],
      `Shape with file name '${fileName}' already exists in '${templateId}'. Select a different file name.`,
    )

    const address =
      addresses.length > 1
        ? addresses.map((a) => ChainSpecificAddress.fromLong(chain, a))
        : // biome-ignore lint/style/noNonNullAssertion: just checked
          ChainSpecificAddress.fromLong(chain, addresses[0]!)

    const newShapes = {
      ...shapes,
      [fileName]: {
        hash: masterHash,
        address,
        chain,
        blockNumber,
      },
    }

    const resolvedRootPath = path.join(this.rootPath, TEMPLATES_PATH)
    const templatePath = join(resolvedRootPath, templateId)
    const shapePath = join(templatePath, 'shapes.json')
    writeFileSync(shapePath, toPrettyJson(newShapes))
  }

  readShapeSchema(shapePath: string | undefined): ShapeSchema {
    if (shapePath === undefined) {
      return {}
    }

    return JSON.parse(readFileSync(shapePath, 'utf8')) as ShapeSchema
  }

  findShapeByTemplateAndHash(templateId: string, hash: Hash256) {
    const entry = this.getTemplateById(templateId)
    if (!entry || !entry.shapePath) {
      return undefined
    }

    const shapes = this.readShapeSchema(entry.shapePath)

    const shapeFound = Object.entries(shapes).find(([_, s]) => s.hash === hash)

    if (!shapeFound) {
      return undefined
    }

    const [shapeKey, shape] = shapeFound

    return { name: shapeKey, shape, criteria: entry.criteria }
  }

  readTemplateFile(templateId: string) {
    const templatePath = join(this.rootPath, TEMPLATES_PATH, templateId)
    const filePath = join(templatePath, 'template.jsonc')
    return existsSync(filePath) ? readFileSync(filePath, 'utf8') : undefined
  }

  writeTemplateFile(templateId: string, template: string) {
    const templatePath = join(this.rootPath, TEMPLATES_PATH, templateId)
    const filePath = join(templatePath, 'template.jsonc')
    writeFileSync(filePath, template)
  }

  readShapeFile(templateId: string) {
    const templatePath = join(this.rootPath, TEMPLATES_PATH, templateId)
    const filePath = join(templatePath, 'shapes.json')
    return existsSync(filePath) ? readFileSync(filePath, 'utf8') : undefined
  }

  readCriteriaFile(templateId: string) {
    const templatePath = join(this.rootPath, TEMPLATES_PATH, templateId)
    const filePath = join(templatePath, 'criteria.json')
    return existsSync(filePath) ? readFileSync(filePath, 'utf8') : undefined
  }
}

function referenceRefreshDetail(
  targetProject: string | undefined,
  entrypoint: Entrypoint | undefined,
): string | undefined {
  if (entrypoint === undefined) {
    return 'is a reference to an entrypoint that no longer exists'
  }
  if (entrypoint.isLegacy) {
    return 'is a reference to an entrypoint that became legacy'
  }
  if (entrypoint.project !== targetProject) {
    return `references ${targetProject} but the entrypoint is owned by ${entrypoint.project}`
  }
  return undefined
}

/**
 * How well a template whose shape matched fits `address`: 1 for the shape
 * alone, 2 when its criteria list the address, undefined when they list
 * other addresses only.
 */
function criteriaScore(
  criteria: ShapeCriteria | undefined,
  address: ChainSpecificAddress,
): number | undefined {
  const listed = criteria?.validAddresses ?? []
  if (listed.includes(address)) {
    return 2
  }
  return listed.length > 0 ? undefined : 1
}

function templateProblems(
  templateJsonc: unknown,
  failure: { path: string; message: string },
): string[] {
  const parserReason = `At ${failure.path || '@'}: ${failure.message}`
  if (!isPlainObject(templateJsonc)) {
    return [parserReason]
  }
  const { $schema: _, ...template } = templateJsonc
  const problems = schemaProblems(ContractLayer, template, '')
  const lines = problems.map((problem) => `${problem.path}: ${problem.message}`)
  const walkFoundTheFailure = problems.some(
    (problem) => !problem.message.startsWith('unexpected key'),
  )
  if (!walkFoundTheFailure) {
    lines.push(parserReason)
  }
  return lines
}
