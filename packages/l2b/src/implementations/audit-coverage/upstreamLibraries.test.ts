import { expect } from 'earl'
import type { LibraryUnit } from './coverageHistory'
import { unitsNotUpstream } from './upstreamLibraries'

describe(unitsNotUpstream.name, () => {
  it('returns library units whose code no upstream version has', () => {
    const unit = (name: string, body: string): LibraryUnit => ({
      name,
      body,
      lines: 1,
      library: 'Solady',
      same: [`lib/solady/src/${name}.sol`],
      named: [],
    })
    const genuine = unit('A', 'library A { /* note */ uint8 a; }')
    const patched = unit('B', 'library B { uint8 patched; }')
    const upstream: Record<string, string> = {
      a1: 'pragma solidity 0.8.0;\nlibrary A {\n  uint8 a; // other note\n}',
      b1: 'library B { uint8 b; }',
    }
    const missing = unitsNotUpstream([genuine, patched], {
      history: () => [
        { oid: 'a1', path: 'src/A.sol' },
        { oid: 'b1', path: 'src/B.sol' },
      ],
      read: (_url, oids) =>
        new Map(oids.map((oid) => [oid, upstream[oid] as string])),
    })
    expect(missing).toEqual([patched])
  })
})
