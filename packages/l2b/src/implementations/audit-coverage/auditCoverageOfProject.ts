import {
  ConfigReader,
  type EntryParameters,
  get$Implementations,
  getDiscoveryPaths,
} from '@l2beat/discovery'
import { assert, type ChainSpecificAddress } from '@l2beat/shared-pure'
import { createHash } from 'crypto'
import type {
  AuditCoverage,
  AuditedFile,
  Contract,
  CoverageCollection,
  CoverageReport,
  Unit,
} from './AuditCoverage'
import type { AuditedCode } from './AuditedCode'
import type { AuditIndex } from './AuditIndex'
import { type AuditObjects, sha1BlobId } from './AuditObjects'
import {
  type CoverageHistoryLog,
  type CoverageHistoryStats,
  coverageHistoryOfProject,
} from './coverageHistory'
import { type CoveredUnit, coverFlat, unitIdOf } from './coverFlat'
import type { DeployedDeclarations, GetDeployedSource } from './deployedSource'
import { libraryOfUnit, type UnitPaths } from './libraries'
import { isVerifierContract } from './verifiers'

export interface AuditCoverageInputs {
  index: AuditIndex
  objects: AuditObjects
  code: AuditedCode
  dataset: { repository: string; commit: string }
  /** Verifier deployments of the zk catalog, see verifiers.ts. */
  verifiers: Set<ChainSpecificAddress>
}

/** Also cover the perimeter's history, see coverageHistory.ts. */
export interface AuditCoverageHistoryOptions {
  /** Where the series starts; undefined starts it at the earliest member. */
  launch: number | undefined
  log: CoverageHistoryLog & { done(stats: CoverageHistoryStats): void }
}

export async function auditCoverageOfProject(
  project: string,
  inputs: AuditCoverageInputs,
  getDeployedSource: GetDeployedSource,
  onProgress: (
    address: ChainSpecificAddress,
    index: number,
    count: number,
  ) => void,
  history?: AuditCoverageHistoryOptions,
): Promise<AuditCoverage> {
  const discovery = new ConfigReader(getDiscoveryPaths().discovery)
  const discovered = discovery.readDiscovery(project)
  const units: Record<string, Unit> = {}
  const flats: Record<string, [string, number][]> = {}
  const contracts: Record<string, Contract> = {}
  const auditedFiles = new Map<string, Omit<AuditedFile, 'blob'>>()
  const paths = new Map<string, UnitPaths>()
  const entries = discovered.entries.filter((e) => e.type === 'Contract')
  const count = entries.reduce(
    (sum, e) => sum + 1 + get$Implementations(e.values).length,
    0,
  )
  let done = 0
  for (const entry of entries) {
    const addresses = [entry.address, ...get$Implementations(entry.values)]
    const sources: string[] = []
    for (const address of addresses) {
      onProgress(address, done++, count)
      const source = await getDeployedSource(address)
      if (source.kind !== 'flat') {
        sources.push(source.kind)
        continue
      }
      const flat = createHash('sha256').update(source.flat).digest('hex')
      sources.push(flat)
      flats[flat] ??= coverFlat(
        source.flat,
        source.aliases,
        inputs.code,
        project,
      ).map((covered) => {
        addUnit(units, covered)
        addAuditedFile(auditedFiles, covered)
        return [covered.id, covered.first]
      })
      // Two addresses can verify the same flat source from different files.
      addPaths(paths, flats[flat], units, source.declarations?.())
    }
    contracts[entry.address] = toContract(
      entry,
      addresses,
      sources,
      inputs.verifiers,
    )
  }
  const covered = await (history === undefined
    ? undefined
    : coverageHistoryOfProject(
        {
          project,
          index: inputs.index,
          code: inputs.code,
          discovery: discovered,
          launch: history.launch,
          verifiers: inputs.verifiers,
          coverage: {
            contracts,
            flats,
            units,
            discoveredAt: discovered.timestamp,
          },
        },
        getDeployedSource,
        history.log,
      ))
  if (covered !== undefined) {
    history?.log.done(covered.stats)
  }
  const reports = reportsOf(project, units, inputs.index, covered?.reports)
  return {
    schema_version: '1.0.0',
    project,
    dataset: inputs.dataset,
    discoveredAt: discovered.timestamp,
    collections: collectionsOf(reports, inputs.index),
    reports,
    auditedFiles: Object.fromEntries(
      [...auditedFiles]
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(([object, file]) => {
          const content = inputs.objects.get(object)
          assert(content !== undefined, `Object ${object} is not in the bundle`)
          return [object, { ...file, blob: sha1BlobId(content) }]
        }),
    ),
    units,
    unitPaths: Object.fromEntries(
      Object.keys(units).flatMap((id) => {
        const declaredIn = paths.get(id)
        if (declaredIn === undefined) return []
        const all = new Set([...declaredIn.same, ...declaredIn.named])
        return [[id, [...all].sort()]]
      }),
    ),
    libraryUnits: Object.fromEntries(
      Object.keys(units).flatMap((id) => {
        const declaredIn = paths.get(id) ?? { same: [], named: [] }
        const library = libraryOfUnit(declaredIn, project)
        return library === undefined ? [] : [[id, library]]
      }),
    ),
    flats,
    contracts,
    ...(covered === undefined ? {} : { history: covered.history }),
  }
}

/**
 * The files of the verified source that declare each unit of a flat. Units
 * are found by name; where several files declare the name, the ones whose
 * declaration is the unit as flattened are taken, else all of them.
 */
function addPaths(
  paths: Map<string, UnitPaths>,
  flat: [string, number][],
  units: Record<string, Unit>,
  declarations: DeployedDeclarations | undefined,
) {
  if (declarations === undefined) {
    return
  }
  for (const [id] of flat) {
    const unit = units[id]
    assert(unit !== undefined, `Unknown unit ${id}`)
    const named = declarations.get(unit.name) ?? []
    const same = named.filter((declared) => unitIdOf(declared.body) === id)
    if (named.length === 0) {
      continue
    }
    const declaredIn = paths.get(id) ?? { same: [], named: [] }
    const group = same.length > 0 ? declaredIn.same : declaredIn.named
    for (const { path } of same.length > 0 ? same : named) {
      if (!group.includes(path)) {
        group.push(path)
      }
    }
    paths.set(id, declaredIn)
  }
}

function toContract(
  entry: EntryParameters,
  addresses: ChainSpecificAddress[],
  sources: string[],
  verifiers: Set<ChainSpecificAddress>,
): Contract {
  const [source, ...implementations] = sources
  assert(source !== undefined, `${entry.address} has no source`)
  assert(entry.name !== undefined, `${entry.address} has no name`)
  const contract: Contract = { name: entry.name, source }
  if (entry.critical !== undefined) {
    contract.critical = entry.critical
  }
  if (implementations.length > 0) {
    contract.implementations = Object.fromEntries(
      implementations.map((s, i) => [addresses[i + 1], s]),
    )
  }
  if (isVerifierContract(entry.address, addresses.slice(1), verifiers)) {
    contract.verifier = true
  }
  return contract
}

function addUnit(units: Record<string, Unit>, covered: CoveredUnit) {
  const existing = units[covered.id]
  if (existing !== undefined) {
    assert(
      JSON.stringify(existing) === JSON.stringify(covered.unit),
      `Unit ${covered.id} matched differently twice`,
    )
    return
  }
  units[covered.id] = covered.unit
}

function addAuditedFile(
  auditedFiles: Map<string, Omit<AuditedFile, 'blob'>>,
  covered: CoveredUnit,
) {
  if (covered.auditedFile === undefined) {
    return
  }
  const { object, file } = covered.auditedFile
  const existing = auditedFiles.get(object)
  assert(
    existing === undefined || JSON.stringify(existing) === JSON.stringify(file),
    `Object ${object} points to two audited files`,
  )
  auditedFiles.set(object, file)
}

function reportsOf(
  project: string,
  units: Record<string, Unit>,
  index: AuditIndex,
  historic: Iterable<string> = [],
): Record<string, CoverageReport> {
  const ids = new Set([
    ...Object.values(units).flatMap((unit) => unit.reports ?? []),
    ...historic,
  ])
  for (const [id, report] of Object.entries(index.reports)) {
    if (report.collections.includes(project)) {
      ids.add(id)
    }
  }
  return Object.fromEntries(
    [...ids].sort().map((id) => {
      const report = index.reports[id]
      assert(report !== undefined, `Unknown report ${id}`)
      const { collections, title, auditor, date, document } = report
      if (date === null) {
        return [id, { collections, title, auditor, document }]
      }
      return [id, { collections, title, auditor, date, document }]
    }),
  )
}

function collectionsOf(
  reports: Record<string, CoverageReport>,
  index: AuditIndex,
): Record<string, CoverageCollection> {
  const ids = new Set(Object.values(reports).flatMap((r) => r.collections))
  return Object.fromEntries(
    [...ids].sort().map((id) => {
      const collection = index.collections[id]
      assert(collection !== undefined, `Unknown collection ${id}`)
      return [id, { name: collection.name, kind: collection.kind }]
    }),
  )
}
