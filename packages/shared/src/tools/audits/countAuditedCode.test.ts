import { expect } from 'earl'
import {
  type CountableAuditContract,
  countAuditedCode,
} from './countAuditedCode'

describe(countAuditedCode.name, () => {
  const own = {
    unit: { kind: 'contract', lines: 10, status: 'differs', covered: 7 },
    isLibrary: false,
  } as const
  const audited = {
    unit: { kind: 'contract', lines: 4, status: 'identical' },
    isLibrary: false,
  } as const
  const library = {
    unit: { kind: 'library', lines: 5, status: 'none' },
    isLibrary: true,
  } as const
  const iface = {
    unit: { kind: 'interface', lines: 3, status: 'none' },
    isLibrary: false,
  } as const
  const contracts: CountableAuditContract[] = [
    { hasSource: true, units: [own, audited, library, iface] },
    { hasSource: true, units: [library, iface] },
    { hasSource: false, units: [] },
  ]

  it('counts everything but interfaces with libraries', () => {
    expect(countAuditedCode(contracts, 'withLibs')).toEqual({
      contracts: 3,
      withoutSource: 1,
      units: { identical: 1, differs: 1, none: 2 },
      lines: { total: 24, covered: 11 },
    })
  })

  it('leaves out library units and contracts made of them alone', () => {
    expect(countAuditedCode(contracts, 'protocolOnly')).toEqual({
      contracts: 2,
      withoutSource: 1,
      units: { identical: 1, differs: 1, none: 0 },
      lines: { total: 14, covered: 11 },
    })
  })
})
