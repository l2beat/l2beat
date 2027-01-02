import type { DiscoveryOutput } from '@l2beat/discovery'
import {
  type AuditedCodeNumbers,
  type CountedAuditCode,
  countAuditedCode,
  isLibraryOnlyContract,
} from '@l2beat/shared'
import { assert, type ChainSpecificAddress } from '@l2beat/shared-pure'
import { createHash } from 'crypto'
import type {
  AuditCoverage,
  AuditCoverageHistory,
  AuditCoverageHistoryPoint,
  Unit,
} from './AuditCoverage'
import {
  type AuditedCode,
  auditedCodeAt,
  firstCountedAt,
  reportDates,
} from './AuditedCode'
import type { AuditIndex } from './AuditIndex'
import { coverFlat } from './coverFlat'
import type {
  DeployedAliases,
  DeployedSource,
  GetDeployedSource,
} from './deployedSource'
import { getHistoryPoints, type HistoryPoint } from './historyPoints'
import { libraryOfUnit } from './libraries'
import { RENAMED_LINES_MIN } from './matchDeclaration'
import {
  buildPerimeterTimeline,
  codeAt,
  type PerimeterMember,
  type PerimeterState,
  perimeterAt,
} from './perimeterTimeline'
import { addUnitPaths, type UnitPaths } from './unitPaths'

// The coverage of the perimeter at every point of its history: the code
// deployed then, matched against the reports published by then. It is told
// twice, with and without library code. See README.md, "History".

export interface CoverageHistoryInputs {
  project: string
  index: AuditIndex
  code: AuditedCode
  discovery: DiscoveryOutput
  launch: number | undefined
  /** Verifier deployments of the zk catalog, never members of the perimeter. */
  verifiers: Set<ChainSpecificAddress>
  /** The main pass's output, which gives the present. */
  coverage: Pick<
    AuditCoverage,
    'contracts' | 'flats' | 'units' | 'libraryUnits' | 'discoveredAt'
  >
}

export interface CoverageHistoryStats {
  points: number
  retained: number
  /** Flats matched against a view. */
  covered: number
  /** Flats whose previous result was reused. */
  reused: number
  /** Addresses whose source was read. */
  fetched: number
}

export interface CoverageHistoryLog {
  progress(point: number, count: number, status: string): void
  warn(message: string): void
}

export type CoverageHistorySeries = Omit<AuditCoverageHistory, 'launch'>

export interface CoverageHistoryResult {
  launch: number
  series: Record<CountedAuditCode, CoverageHistorySeries>
  /** The library units among all code the perimeter ever ran, by unit id. */
  libraryUnits: Map<string, LibraryUnit>
  stats: CoverageHistoryStats
}

export interface LibraryUnit extends UnitPaths {
  name: string
  lines: number
  library: string
}

type Source =
  | { kind: 'flat'; flat: string; hash: string; aliases: DeployedAliases }
  | { kind: 'unverified' | 'non-solidity' }

interface HistoryUnit {
  id: string
  unit: Unit
}

interface MemberSource {
  /** Flat hash, 'unverified' or 'non-solidity'. */
  hash: string
  units: HistoryUnit[]
}

interface MemberCode {
  member: PerimeterMember
  /** Of each code address. */
  sources: MemberSource[]
}

interface Evaluated {
  point: HistoryPoint
  members: Map<ChainSpecificAddress, MemberCode>
}

export async function coverageHistoryOfProject(
  inputs: CoverageHistoryInputs,
  getDeployedSource: GetDeployedSource,
  log: CoverageHistoryLog,
): Promise<CoverageHistoryResult> {
  const { project, index, code, coverage } = inputs
  const timeline = buildPerimeterTimeline(
    inputs.discovery,
    inputs.launch,
    inputs.verifiers,
  )
  for (const warning of timeline.warnings) log.warn(warning)
  const dates = reportDates(index)
  const firstCounted = firstCountedAt(code, dates)
  const now = coverage.discoveredAt
  const points = getHistoryPoints(
    timeline.members,
    timeline.launch,
    dates.values(),
    now,
  )
  const stats: CoverageHistoryStats = {
    points: points.length,
    retained: 0,
    covered: 0,
    reused: 0,
    fetched: 0,
  }

  const unitPaths = new Map<string, UnitPaths>()
  const currentAddresses = new Set(
    Object.entries(coverage.contracts).flatMap(([address, contract]) => [
      address,
      ...Object.keys(contract.implementations ?? {}),
    ]),
  )
  const addPaths = (
    address: ChainSpecificAddress,
    deployed: DeployedSource & { kind: 'flat' },
  ) => {
    const declarations = deployed.declarations?.()
    if (declarations === undefined) return
    addUnitPaths(unitPaths, deployed.flat, declarations)
    const files = new Set(
      [...declarations.values()].flat().map(({ path }) => path),
    )
    if (files.size === 1 && !currentAddresses.has(address)) {
      log.warn(
        `${address} is verified as a single file: a library in it counts as the project's code unless other code declares it at a library path`,
      )
    }
  }

  const sources = new Map<ChainSpecificAddress, Promise<Source>>()
  const getSource = (address: ChainSpecificAddress): Promise<Source> => {
    let source = sources.get(address)
    if (source === undefined) {
      stats.fetched++
      source = getDeployedSource(address).then((deployed) => {
        if (deployed.kind !== 'flat') return { kind: deployed.kind }
        addPaths(address, deployed)
        return {
          kind: 'flat',
          flat: deployed.flat,
          hash: sha256(deployed.flat),
          aliases: deployed.aliases,
        }
      })
      sources.set(address, source)
    }
    return source
  }

  // Covering a flat is the expensive step, so a flat keeps its result until
  // a report that can change it is counted, see `affected`.
  const lastCovered = new Map<
    string,
    { auditsAt: number; units: HistoryUnit[] }
  >()
  let view: { cutoff: number; code: AuditedCode } | undefined
  const viewAt = (cutoff: number): AuditedCode => {
    if (view === undefined || view.cutoff !== cutoff) {
      view = { cutoff, code: auditedCodeAt(code, index, dates, cutoff) }
    }
    return view.code
  }
  const added = new Map<string, string[]>()
  const addedBetween = (previous: number, cutoff: number): string[] => {
    const key = `${previous} ${cutoff}`
    let objects = added.get(key)
    if (objects === undefined) {
      objects = [...firstCounted]
        .filter(([, at]) => at > previous && at <= cutoff)
        .map(([object]) => object)
      added.set(key, objects)
    }
    return objects
  }
  const inOwnOrLibrary = (object: string): boolean =>
    (code.occurrences.get(object) ?? []).some((occurrence) =>
      occurrence.collections.some(
        (collection) =>
          collection === project || code.libraries.has(collection),
      ),
    )
  const affected = (
    previous: { auditsAt: number; units: HistoryUnit[] },
    cutoff: number,
  ): boolean => {
    const objects = addedBetween(previous.auditsAt, cutoff)
    if (objects.length === 0) return false
    const names = new Set(previous.units.map(({ unit }) => unit.name))
    for (const object of objects) {
      for (const name of code.declarationsByObject.get(object)?.keys() ?? []) {
        if (names.has(name)) return true
      }
    }
    const unmatched = previous.units.some(
      ({ unit }) => unit.status === 'none' && unit.lines >= RENAMED_LINES_MIN,
    )
    return unmatched && objects.some(inOwnOrLibrary)
  }
  const coverAt = (source: Source & { kind: 'flat' }, point: HistoryPoint) => {
    const previous = lastCovered.get(source.hash)
    if (previous !== undefined && previous.auditsAt === point.auditsAt) {
      return previous.units
    }
    if (
      previous !== undefined &&
      previous.auditsAt < point.auditsAt &&
      !affected(previous, point.auditsAt)
    ) {
      stats.reused++
      lastCovered.set(source.hash, { ...previous, auditsAt: point.auditsAt })
      return previous.units
    }
    stats.covered++
    const units = coverFlat(
      source.flat,
      source.aliases,
      viewAt(point.auditsAt),
      project,
    ).map(({ id, unit }) => ({ id, unit }))
    lastCovered.set(source.hash, { auditsAt: point.auditsAt, units })
    return units
  }

  const warned = new Set<string>()
  const evaluate = async (
    point: HistoryPoint,
    state: PerimeterState,
  ): Promise<Evaluated> => {
    const members = new Map<ChainSpecificAddress, MemberCode>()
    for (const member of state.members) {
      const sources: MemberSource[] = []
      for (const address of codeAt(member, point.stateAt).addresses) {
        const source = await getSource(address)
        if (source.kind !== 'flat') {
          sources.push({ hash: source.kind, units: [] })
          if (!warned.has(address)) {
            warned.add(address)
            log.warn(
              `${address} of ${member.name} is ${source.kind}: no lines counted while it ran`,
            )
          }
          continue
        }
        sources.push({ hash: source.hash, units: coverAt(source, point) })
      }
      members.set(member.address, { member, sources })
    }
    return { point, members }
  }

  const present = (point: HistoryPoint, state: PerimeterState): Evaluated => {
    const members = new Map<ChainSpecificAddress, MemberCode>()
    for (const member of state.members) {
      const contract = coverage.contracts[member.address]
      assert(contract !== undefined, `${member.address} is not covered`)
      const sources = [
        contract.source,
        ...Object.values(contract.implementations ?? {}),
      ].map((hash) => ({
        hash,
        units: (coverage.flats[hash] ?? []).map(([id]) => {
          const unit = coverage.units[id]
          assert(unit !== undefined, `Unknown unit ${id}`)
          return { id, unit }
        }),
      }))
      members.set(member.address, { member, sources })
    }
    return { point, members }
  }

  const evaluated: Evaluated[] = []
  for (const [i, point] of points.entries()) {
    log.progress(
      i,
      points.length,
      `Covering the perimeter at ${new Date(point.timestamp * 1000).toISOString()}`,
    )
    const state = perimeterAt(timeline.members, point.stateAt)
    evaluated.push(
      i === points.length - 1
        ? present(point, state)
        : await evaluate(point, state),
    )
  }

  // Only now are the files of all code known. A unit keeps one answer over
  // the whole history. Current units keep the page's, so that a series ends
  // on the page's numbers.
  const libraryUnits = new Map<string, LibraryUnit>()
  const names = new Map(
    evaluated.flatMap(({ members }) =>
      [...members.values()].flatMap(({ sources }) =>
        sources.flatMap(({ units }) =>
          units.map(({ id, unit }) => [id, unit] as const),
        ),
      ),
    ),
  )
  for (const [id, { name, lines }] of names) {
    const paths = unitPaths.get(id) ?? { body: '', same: [], named: [] }
    const library =
      coverage.units[id] !== undefined
        ? coverage.libraryUnits?.[id]
        : libraryOfUnit(paths, project)
    if (library !== undefined) {
      libraryUnits.set(id, { ...paths, name, lines, library })
    }
  }
  const isLibrary = (id: string) => libraryUnits.has(id)
  const series = {
    protocolOnly: toSeries(
      evaluated.map((e) => withoutLibraries(e, isLibrary)),
      dates,
    ),
    withLibs: toSeries(evaluated, dates),
  }
  stats.retained = series.withLibs.points.length
  return { launch: timeline.launch, series, libraryUnits, stats }
}

/**
 * The same state without library code: numbers, reports and changes then all
 * describe the project's own code. A contract made of library code alone is
 * not a member, as on the dashboard.
 */
function withoutLibraries(
  { point, members }: Evaluated,
  isLibrary: (id: string) => boolean,
): Evaluated {
  const kept = new Map<ChainSpecificAddress, MemberCode>()
  for (const [address, { member, sources }] of members) {
    const units = sources
      .flatMap((source) => source.units)
      .map(({ id, unit }) => ({ unit, isLibrary: isLibrary(id) }))
    if (isLibraryOnlyContract(units)) continue
    const own = sources.flatMap(({ hash, units }) => {
      if (!isFlatHash(hash)) return [{ hash, units }]
      const ownUnits = units.filter(({ id }) => !isLibrary(id))
      // The hash of the whole source changes with its libraries, so the own
      // units identify what is left of it.
      const ids = ownUnits.map(({ id }) => id).sort()
      return ids.length === 0
        ? []
        : [{ hash: sha256(ids.join(' ')), units: ownUnits }]
    })
    // Code without any own unit is a contract of interfaces, still verified.
    kept.set(address, {
      member,
      sources: own.length > 0 ? own : sources.map((s) => ({ ...s, units: [] })),
    })
  }
  return { point, members: kept }
}

/** The points that change a number, a report or a member. */
function toSeries(
  evaluated: Evaluated[],
  dates: Map<string, number>,
): CoverageHistorySeries {
  const points: AuditCoverageHistoryPoint[] = []
  let undatedReports: string[] = []
  let previous: (Evaluated & { numbers: AuditedCodeNumbers }) | undefined
  for (const [i, current] of evaluated.entries()) {
    const { point, members } = current
    const isPresent = i === evaluated.length - 1
    const numbers = numbersOf(members)
    const referenced = new Set(
      [...members.values()].flatMap(({ sources }) =>
        sources.flatMap(({ units }) =>
          units.flatMap(({ unit }) => unit.reports ?? []),
        ),
      ),
    )
    const previousAuditsAt =
      previous?.point.auditsAt ?? Number.NEGATIVE_INFINITY
    const reports = [...referenced]
      .filter((report) => {
        const date = dates.get(report)
        return (
          date !== undefined &&
          date > previousAuditsAt &&
          date <= point.auditsAt
        )
      })
      .sort()
    if (isPresent) {
      undatedReports = [...referenced]
        .filter((report) => !dates.has(report))
        .sort()
    }
    const changes = changesSince(previous, current)
    const unchanged =
      previous !== undefined &&
      JSON.stringify(previous.numbers) === JSON.stringify(numbers) &&
      reports.length === 0 &&
      changes.length === 0
    if (i === 0 || isPresent || !unchanged) {
      points.push({
        timestamp: point.timestamp,
        ...numbers,
        ...(reports.length > 0 ? { reports } : {}),
        ...(changes.length > 0 ? { changes } : {}),
      })
    }
    previous = { ...current, numbers }
  }
  return { points, undatedReports }
}

/** Reports a series refers to, to be listed in the output. */
export function reportsOfSeries(series: CoverageHistorySeries): string[] {
  return [
    ...new Set([
      ...series.points.flatMap((point) => point.reports ?? []),
      ...series.undatedReports,
    ]),
  ]
}

/** `members` hold only what counts, so nothing in them is a library here. */
function numbersOf(
  members: Map<ChainSpecificAddress, MemberCode>,
): AuditedCodeNumbers {
  return countAuditedCode(
    [...members.values()].map(({ sources }) => ({
      hasSource: sources.some(({ hash }) => isFlatHash(hash)),
      units: sources.flatMap(({ units }) =>
        units.map(({ unit }) => ({ unit, isLibrary: false })),
      ),
    })),
    'withLibs',
  )
}

function changesSince(
  previous: Evaluated | undefined,
  current: Evaluated,
): NonNullable<AuditCoverageHistoryPoint['changes']> {
  if (previous === undefined) return []
  const changes: NonNullable<AuditCoverageHistoryPoint['changes']> = []
  for (const [address, { member, sources }] of current.members) {
    const before = previous.members.get(address)
    if (before === undefined) {
      changes.push({ address, name: member.name, kind: 'added' })
    } else if (!sameSources(before.sources, sources)) {
      changes.push({ address, name: member.name, kind: 'upgraded' })
    }
  }
  for (const [address, { member }] of previous.members) {
    if (!current.members.has(address)) {
      changes.push({ address, name: member.name, kind: 'removed' })
    }
  }
  return changes.sort((a, b) => a.name.localeCompare(b.name))
}

function sameSources(a: MemberSource[], b: MemberSource[]): boolean {
  const left = a.map(({ hash }) => hash).sort()
  const right = b.map(({ hash }) => hash).sort()
  return left.length === right.length && left.every((x, i) => x === right[i])
}

function isFlatHash(source: string): boolean {
  return /^[0-9a-f]{64}$/.test(source)
}

function sha256(content: string): string {
  return createHash('sha256').update(content).digest('hex')
}
