import type { PostQuantumActionKind } from '@l2beat/config'
import { expect } from 'earl'
import { compareContractMigration } from './compareContractMigration'

describe(compareContractMigration.name, () => {
  it('orders by migration path, then by the contracts that need it', () => {
    const entries = [
      entry('a', 'protocolUpgrade', 9),
      entry('b', 'userMigration', 1),
      entry('c', 'signerMigration', 0),
      entry('d', 'unknown', 3),
      entry('e', 'userMigration', 4),
      entry('f', 'unknown', 3),
    ]

    expect(
      entries.toSorted(compareContractMigration).map((e) => e.slug),
    ).toEqual(['c', 'a', 'd', 'f', 'b', 'e'])
  })
})

function entry(slug: string, tier: PostQuantumActionKind, count: number) {
  const group = (kind: PostQuantumActionKind) => ({
    count: kind === tier ? count : 0,
    items: [],
    itemsTotal: 0,
  })
  return {
    slug,
    tier,
    userMigration: group('userMigration'),
    unknown: group('unknown'),
    protocolUpgrade: group('protocolUpgrade'),
  }
}
