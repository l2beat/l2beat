/** The parts of an audit coverage unit that the counting rules look at. */
export interface CountableAuditUnit {
  kind: string
  lines: number
  status: 'identical' | 'differs' | 'none'
  /** For differing units: lines that match the audited code. */
  covered?: number
}

/**
 * `protocolOnly` leaves out the code of well-known external libraries,
 * `withLibs` counts everything deployed.
 */
export type CountedAuditCode = 'protocolOnly' | 'withLibs'

export interface CountableAuditContract {
  /** At least one of its code addresses has verified Solidity. */
  hasSource: boolean
  units: { unit: CountableAuditUnit; isLibrary: boolean }[]
}

export interface AuditedCodeNumbers {
  contracts: number
  /** Contracts whose every code address lacks verified Solidity. */
  withoutSource: number
  /** Deployed unit instances per status. */
  units: { identical: number; differs: number; none: number }
  lines: { total: number; covered: number }
}

/** Interfaces declare no logic: they are listed, but never counted. */
export function isCountedAuditUnit(unit: { kind: string }): boolean {
  return unit.kind !== 'interface'
}

export function coveredLinesOfAuditUnit(unit: CountableAuditUnit): number {
  switch (unit.status) {
    case 'identical':
      return unit.lines
    case 'differs':
      return Math.min(unit.lines, unit.covered ?? 0)
    case 'none':
      return 0
  }
}

/** Every counted unit is library code, and there is at least one. */
export function isLibraryOnlyContract(
  units: { unit: { kind: string }; isLibrary: boolean }[],
): boolean {
  const counted = units.filter(({ unit }) => isCountedAuditUnit(unit))
  return counted.length > 0 && counted.every(({ isLibrary }) => isLibrary)
}

/**
 * The audits dashboard's numbers over a set of contracts. The generator of
 * the coverage history, the test of its output and the frontend share these
 * rules, so that a chart ends on the numbers shown next to it.
 */
export function countAuditedCode(
  contracts: CountableAuditContract[],
  counted: CountedAuditCode,
): AuditedCodeNumbers {
  const numbers: AuditedCodeNumbers = {
    contracts: 0,
    withoutSource: 0,
    units: { identical: 0, differs: 0, none: 0 },
    lines: { total: 0, covered: 0 },
  }
  for (const { hasSource, units } of contracts) {
    if (counted === 'protocolOnly' && isLibraryOnlyContract(units)) continue
    numbers.contracts++
    if (!hasSource) numbers.withoutSource++
    for (const { unit, isLibrary } of units) {
      if (!isCountedAuditUnit(unit)) continue
      if (counted === 'protocolOnly' && isLibrary) continue
      numbers.units[unit.status]++
      numbers.lines.total += unit.lines
      numbers.lines.covered += coveredLinesOfAuditUnit(unit)
    }
  }
  return numbers
}
