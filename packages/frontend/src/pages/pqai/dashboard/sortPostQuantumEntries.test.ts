import { expect } from 'earl'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { sortPostQuantumEntries } from './sortPostQuantumEntries'

describe(sortPostQuantumEntries.name, () => {
  const entries = [
    entry('a', 300, 0.1, 2),
    entry('b', undefined, undefined, 5),
    entry('c', 100, -0.2, 0),
    entry('d', 200, 0.3, 5),
  ]
  const slugs = (sorted: PostQuantumEntry[]) => sorted.map((e) => e.slug)

  it("keeps the server's order without a sort", () => {
    expect(slugs(sortPostQuantumEntries(entries, []))).toEqual([
      'a',
      'b',
      'c',
      'd',
    ])
  })

  it('puts projects without a value last, both ways', () => {
    expect(
      slugs(sortPostQuantumEntries(entries, [{ id: 'tvs', desc: true }])),
    ).toEqual(['a', 'd', 'c', 'b'])
    expect(
      slugs(sortPostQuantumEntries(entries, [{ id: 'tvs', desc: false }])),
    ).toEqual(['c', 'd', 'a', 'b'])
  })

  it('sorts by the 7-day change', () => {
    expect(
      slugs(sortPostQuantumEntries(entries, [{ id: 'tvsChange', desc: true }])),
    ).toEqual(['d', 'a', 'c', 'b'])
  })

  it("keeps the server's order for ties", () => {
    expect(
      slugs(sortPostQuantumEntries(entries, [{ id: 'contracts', desc: true }])),
    ).toEqual(['b', 'd', 'a', 'c'])
  })
})

function entry(
  slug: string,
  tvsUsd: number | undefined,
  tvsChange7d: number | undefined,
  userMigration: number,
): PostQuantumEntry {
  const group = (count: number) => ({ count, names: [] })
  return {
    slug,
    name: slug,
    icon: '',
    backgroundColor: undefined,
    statuses: undefined,
    category: 'layer2s',
    tvsUsd,
    tvsChange7d,
    primitives: [],
    tier: userMigration > 0 ? 'userMigration' : 'signerMigration',
    hasIncompletePrecompileScan: false,
    userMigration: group(userMigration),
    protocolUpgrade: group(0),
    signers: group(0),
    unknown: group(0),
    filterable: [],
  } as unknown as PostQuantumEntry
}
