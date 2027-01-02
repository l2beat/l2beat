import { expect } from 'earl'
import type {
  AuditsContractEntry,
  AuditsUnitEntry,
} from '~/server/features/audits/types'
import {
  contractSummary,
  formatCoverageShare,
  getUnitTone,
  matchesContract,
} from './contractView'

const unit: AuditsUnitEntry = {
  id: '1',
  flat: 'flat',
  unitId: 'unit',
  name: 'Gateway',
  kind: 'contract',
  startLine: 1,
  endLine: 10,
  lines: 10,
  status: 'differs',
  coveredLines: 10,
  changedLines: { added: 0, removed: 1 },
}
const coverage = {
  lines: { total: 10, covered: 10, uncovered: 0 },
  units: { identical: 0, library: 0, differs: 1, unaudited: 0 },
}
function contract(units: AuditsUnitEntry[]): AuditsContractEntry {
  return {
    name: 'Bridge',
    address: 'eth:0xABC',
    shortAddress: '0xABC',
    chain: 'eth',
    noSource: false,
    libraryOnly: false,
    coverage,
    projectCodeCoverage: coverage,
    sources: [
      { address: 'eth:0xDEF', role: 'implementation', lines: 10, units },
    ],
  }
}

describe('Audit perimeter', () => {
  it('shows deletion-only changes even at 100% matching deployed lines', () => {
    const row = contractSummary(contract([unit]), true)
    expect(formatCoverageShare(row.lines)).toEqual('100%')
    expect(matchesContract(row, '', 'Differences')).toEqual(true)
    expect(matchesContract(row, '', 'No differences')).toEqual(false)
  })
  it('searches by unit and implementation address and combines filters', () => {
    const row = contractSummary(contract([unit]), true)
    expect(matchesContract(row, 'gateway', 'Differences')).toEqual(true)
    expect(matchesContract(row, '0xdef', '')).toEqual(true)
    expect(matchesContract(row, 'gateway', 'Unaudited units')).toEqual(false)
  })
  it('distinguishes exclusions from matching code in both readings', () => {
    const lib = { ...unit, library: { name: 'Library', paths: [] } }
    const c = contract([lib, { ...unit, notCounted: 'interface' }])
    expect(getUnitTone(lib, true)).toEqual('excluded')
    expect(contractSummary(c, true).diff.removed).toEqual(0)
    expect(contractSummary(c, false).diff.removed).toEqual(1)
  })
  it('keeps unverified contracts out of the identical and excluded filters', () => {
    const row = contractSummary({ ...contract([]), noSource: true }, true)
    expect(matchesContract(row, '', 'Unverified')).toEqual(true)
    expect(matchesContract(row, '', 'No differences')).toEqual(false)
    expect(matchesContract(row, '', 'Not counted')).toEqual(false)
  })
})
