import type { EntryParameters } from '@l2beat/discovery'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getAuditPerimeter } from './loadAuditPerimeter'

const A: string = ChainSpecificAddress(`eth:0x${'a'.repeat(40)}`)
const B: string = ChainSpecificAddress(`eth:0x${'b'.repeat(40)}`)
const C: string = ChainSpecificAddress(`eth:0x${'c'.repeat(40)}`)
const IMPLEMENTATION: string = ChainSpecificAddress(`eth:0x${'d'.repeat(40)}`)

function entry(
  address: string,
  name: string,
  rest: Partial<EntryParameters> = {},
): EntryParameters {
  return {
    address: ChainSpecificAddress(address),
    name,
    type: 'Contract',
    ...rest,
  } as EntryParameters
}

describe(getAuditPerimeter.name, () => {
  it('finds references in values, nested and in object keys', () => {
    const perimeter = getAuditPerimeter(
      [
        entry(A, 'Portal', {
          values: { config: B, roles: [{ [C]: true }] },
        }),
        entry(B, 'Config'),
        entry(C, 'Guardian'),
      ],
      [A, B, C],
    )
    expect(perimeter.contracts[A]?.references).toEqual([B, C])
    expect(perimeter.contracts[B]?.references).toEqual([])
  })

  it('leaves out its own code, itself and contracts outside the selection', () => {
    const perimeter = getAuditPerimeter(
      [
        entry(A, 'Portal', {
          values: {
            $implementation: IMPLEMENTATION,
            $pastUpgrades: [['2024', '0x1', [B]]],
            self: A,
            implementation: IMPLEMENTATION,
            other: C,
          },
        }),
        entry(B, 'Config'),
        entry(C, 'Guardian'),
        entry(IMPLEMENTATION, 'PortalImpl'),
      ],
      [A, B, IMPLEMENTATION],
    )
    expect(perimeter.contracts[A]?.references).toEqual([])
  })

  it('names the contracts a description mentions by address', () => {
    const perimeter = getAuditPerimeter(
      [
        entry(A, 'Module', { description: `Owned by ${B} and ${C}.` }),
        entry(B, 'Council'),
      ],
      [A],
    )
    expect(perimeter.contracts[A]?.description).toEqual(
      `Owned by Council and ${C}.`,
    )
  })

  it('skips reference entries and keeps the first copy of a contract', () => {
    const perimeter = getAuditPerimeter(
      [
        entry(A, 'Shared', { type: 'Reference' } as Partial<EntryParameters>),
        entry(A, 'Own', { description: 'First.' }),
        entry(A, 'Module copy', { description: 'Second.' }),
      ],
      [A, B],
    )
    expect(perimeter.contracts).toEqual({
      [A]: { description: 'First.', references: [] },
    })
  })
})
