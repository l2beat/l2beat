import { type DiscoveryOutput, get$Implementations } from '@l2beat/discovery'
import {
  type AuditedCodeNumbers,
  type CountedAuditCode,
  countAuditedCode,
} from '@l2beat/shared'
import { assert } from '@l2beat/shared-pure'
import { getProjects } from '../../processing/getProjects'
import type { ProjectAuditCoverage } from '../../types'
import { discoveryOrUndefined } from './fixtures'

describe('audit-coverage.json', () => {
  for (const project of getProjects()) {
    const auditCoverage = project.auditCoverage
    if (auditCoverage === undefined) {
      continue
    }
    it(`${project.id} covers the contracts discovery found`, () => {
      const discovery = discoveryOrUndefined(project.id)
      assert(discovery !== undefined, `${project.id} has no discovery`)
      const covered = Object.entries(auditCoverage.contracts).flatMap(
        ([address, contract]) => [
          address,
          ...Object.keys(contract.implementations ?? {}),
        ],
      )
      const discovered = codeAddresses(discovery)
      const missing = discovered.filter((a) => !covered.includes(a))
      const extra = covered.filter((a) => !discovered.includes(a))
      assert(
        missing.length === 0 && extra.length === 0,
        [
          `${project.id}/audit-coverage.json is stale, run \`l2b audit-coverage ${project.id}\``,
          ...missing.map((a) => `  not covered: ${a}`),
          ...extra.map((a) => `  no longer discovered: ${a}`),
        ].join('\n'),
      )
    })

    const scope = project.auditScope
    for (const mode of ['protocolOnly', 'relaxed', 'withLibs'] as const) {
      const series = scope?.history?.[mode]
      if (scope === undefined || series === undefined) continue
      it(`${project.id} ends its ${mode} history on the page's numbers`, () => {
        const last = series.points.at(-1)
        assert(last !== undefined, 'a history has points')
        assert(
          last.timestamp === auditCoverage.discoveredAt,
          'ends at discovery',
        )
        // The page reads the scope's units over the coverage.
        const units = { ...auditCoverage.units }
        for (const [id, entry] of Object.entries(scope.units)) {
          if (units[id] === undefined) continue
          units[id] =
            mode === 'relaxed' ? (entry.relaxed ?? entry.strict) : entry.strict
        }
        const present = presentNumbers(
          { ...auditCoverage, units },
          mode === 'withLibs' ? 'withLibs' : 'protocolOnly',
        )
        assert(
          JSON.stringify(numbersOf(last)) === JSON.stringify(present),
          `the last point differs from the page: ${JSON.stringify(last)} vs ${JSON.stringify(present)}`,
        )
        for (const id of [
          ...series.points.flatMap((p) => p.reports ?? []),
          ...series.undatedReports,
        ]) {
          assert(scope.reportInfo[id] !== undefined, `unknown report ${id}`)
        }
      })
    }

    const history = auditCoverage.history
    if (history === undefined) {
      continue
    }
    it(`${project.id} has a consistent coverage history`, () => {
      const { points } = history
      assert(points.length > 0, 'a history has points')
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1] as (typeof points)[number]
        const b = points[i] as (typeof points)[number]
        assert(a.timestamp < b.timestamp, 'points are strictly ascending')
      }
      assert(points[0]?.timestamp === history.launch, 'starts at the launch')
      const last = points[points.length - 1] as (typeof points)[number]
      assert(last.timestamp === auditCoverage.discoveredAt, 'ends at discovery')
      const present = presentNumbers(auditCoverage, 'withLibs')
      assert(
        JSON.stringify(numbersOf(last)) === JSON.stringify(present),
        `the last point differs from the dashboard: ${JSON.stringify(last)} vs ${JSON.stringify(present)}`,
      )
      const ids = [
        ...points.flatMap((p) => p.reports ?? []),
        ...history.undatedReports,
      ]
      for (const id of ids) {
        assert(auditCoverage.reports[id] !== undefined, `unknown report ${id}`)
      }
      for (const change of last.changes ?? []) {
        assert(
          change.kind === 'removed' ||
            auditCoverage.contracts[change.address] !== undefined,
          `unknown contract ${change.address}`,
        )
      }
    })
  }
})

type HistoryPoint = NonNullable<
  ProjectAuditCoverage['history']
>['points'][number]

function numbersOf(point: HistoryPoint): AuditedCodeNumbers {
  const { contracts, withoutSource, units, lines } = point
  return { contracts, withoutSource, units, lines }
}

/**
 * The dashboard's numbers over its contract selection, which leaves out zk
 * verifiers (selectContracts in the frontend's coverageModel.ts).
 */
function presentNumbers(
  coverage: ProjectAuditCoverage,
  counted: CountedAuditCode,
): AuditedCodeNumbers {
  const contracts = Object.values(coverage.contracts)
  const critical = contracts.filter(
    ({ critical }) =>
      critical === true || (critical !== undefined && !critical.untilTimestamp),
  )
  const selected = (critical.length > 0 ? critical : contracts).filter(
    (contract) => !contract.verifier,
  )
  return countAuditedCode(
    selected.map((contract) => {
      const sources = [
        contract.source,
        ...Object.values(contract.implementations ?? {}),
      ]
      return {
        hasSource: sources.some((source) => /^[0-9a-f]{64}$/.test(source)),
        units: sources.flatMap((source) =>
          (coverage.flats[source] ?? []).map(([id]) => {
            const unit = coverage.units[id]
            assert(unit !== undefined)
            return {
              unit,
              isLibrary: coverage.libraryUnits?.[id] !== undefined,
            }
          }),
        ),
      }
    }),
    counted,
  )
}

function codeAddresses(discovery: DiscoveryOutput): string[] {
  const addresses = new Set<string>()
  for (const entry of discovery.entries) {
    if (entry.type !== 'Contract') {
      continue
    }
    addresses.add(entry.address)
    for (const implementation of get$Implementations(entry.values)) {
      addresses.add(implementation)
    }
  }
  return [...addresses]
}
