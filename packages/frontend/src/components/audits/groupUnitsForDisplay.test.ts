import { expect } from 'earl'
import type {
  AuditsUnitEntry,
  AuditsUnitMatchEntry,
  AuditUnitStatus,
} from '~/server/features/audits/types'
import { groupUnitsForDisplay } from './groupUnitsForDisplay'

const report = {
  id: 'r1',
  title: 'Report',
  auditor: 'Auditor',
  url: 'https://example.com/report',
  origin: 'own' as const,
  collectionName: 'project',
}

function match(findingIds: string[] = []): AuditsUnitMatchEntry {
  return {
    origin: 'own',
    collectionName: 'project',
    report,
    reports: [report],
    repository: 'org/repo',
    path: 'src/A.sol',
    commit: 'abcdef1234',
    url: 'https://example.com/src/A.sol',
    findings: findingIds.length > 0 ? [{ report, ids: findingIds }] : [],
    findingIds,
  }
}

function unit(
  name: string,
  status: AuditUnitStatus,
  findingIds: string[] = [],
): AuditsUnitEntry {
  return {
    id: `flat:${name}`,
    flat: 'flat',
    unitId: name,
    name,
    kind: 'contract',
    startLine: 1,
    endLine: 10,
    lines: 10,
    status,
    coveredLines: status === 'unaudited' ? 0 : 10,
    match: status === 'unaudited' ? undefined : match(findingIds),
  }
}

describe(groupUnitsForDisplay.name, () => {
  it('orders rows: unaudited, differs, then identical with major findings', () => {
    const units = [
      unit('A', 'identical'),
      unit('B', 'differs'),
      unit('C', 'unaudited'),
      unit('D', 'identical', ['M-1']),
      unit('E', 'library'),
      unit('F', 'unaudited'),
      unit('G', 'differs'),
    ]
    const { rows, audited } = groupUnitsForDisplay(units)
    expect(rows.map((u) => u.name)).toEqual(['C', 'F', 'B', 'G', 'D'])
    expect(audited.map((u) => u.name)).toEqual(['A', 'E'])
  })

  it('keeps the flat file order within each group', () => {
    const units = [
      unit('Z', 'unaudited'),
      unit('Y', 'unaudited'),
      unit('X', 'identical'),
      unit('W', 'identical'),
    ]
    const { rows, audited } = groupUnitsForDisplay(units)
    expect(rows.map((u) => u.name)).toEqual(['Z', 'Y'])
    expect(audited.map((u) => u.name)).toEqual(['X', 'W'])
  })

  it('collapses interfaces whatever their status', () => {
    const units = [
      { ...unit('I', 'unaudited'), notCounted: 'interface' as const },
      { ...unit('J', 'identical'), notCounted: 'interface' as const },
      unit('A', 'unaudited'),
    ]
    const { rows, audited, notCounted } = groupUnitsForDisplay(units)
    expect(rows.map((u) => u.name)).toEqual(['A'])
    expect(audited).toEqual([])
    expect(notCounted.map((u) => u.name)).toEqual(['I', 'J'])
  })

  it('collapses library code only while libraries are hidden', () => {
    const library = { name: 'OpenZeppelin', paths: [] }
    const units = [
      { ...unit('L', 'unaudited'), library },
      { ...unit('M', 'library'), library },
      unit('A', 'identical'),
    ]
    const shown = groupUnitsForDisplay(units)
    expect(shown.rows.map((u) => u.name)).toEqual(['L'])
    expect(shown.audited.map((u) => u.name)).toEqual(['M', 'A'])
    expect(shown.notCounted).toEqual([])

    const hidden = groupUnitsForDisplay(units, true)
    expect(hidden.rows).toEqual([])
    expect(hidden.audited.map((u) => u.name)).toEqual(['A'])
    expect(hidden.notCounted.map((u) => u.name)).toEqual(['L', 'M'])
  })

  it('returns empty groups for no units', () => {
    expect(groupUnitsForDisplay([])).toEqual({
      rows: [],
      audited: [],
      notCounted: [],
    })
  })
})
