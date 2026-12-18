import { expect } from 'earl'
import {
  applyApprovedListDiff,
  diffApprovedList,
  emptyApprovedListState,
  getLeanImtRoot,
  isEmptyListRoot,
  parseApprovedListFile,
  toFieldHex,
} from './approvedList'

describe(parseApprovedListFile.name, () => {
  it('reads the leaves of a list file', () => {
    expect(parse([['1', '2', '3'], ['7', '3'], ['9']])).toEqual([1n, 2n, 3n])
  })

  it('reads a list without leaves', () => {
    expect(parse([[]])).toEqual([])
  })

  it('rejects what is not a list file', () => {
    expect(parseApprovedListFile(Buffer.from('<html>'))).toEqual(undefined)
    expect(parse({ leaves: ['1'] })).toEqual(undefined)
    expect(parse([])).toEqual(undefined)
    expect(parse(['1', '2'])).toEqual(undefined)
    expect(parse([[1, 2]])).toEqual(undefined)
    expect(parse([['0x01']])).toEqual(undefined)
    expect(parse([['-1']])).toEqual(undefined)
  })

  it('rejects a leaf outside the field', () => {
    const fieldSize =
      '21888242871839275222246405745257275088548364400416034343698204186575808495617'
    expect(parse([[fieldSize]])).toEqual(undefined)
    expect(parse([[(BigInt(fieldSize) - 1n).toString()]])).toEqual([
      BigInt(fieldSize) - 1n,
    ])
  })

  function parse(file: unknown) {
    return parseApprovedListFile(Buffer.from(JSON.stringify(file)))
  }
})

describe(getLeanImtRoot.name, () => {
  // Poseidon over BN254 with two inputs, as circomlib and the Privacy Pools
  // contracts compute it.
  const HASH_1_2 =
    7853200120776062878684798364095072458815029376092732009249414926327459813530n

  it('has no root without leaves', async () => {
    expect(await getLeanImtRoot([])).toEqual(undefined)
  })

  it('is the leaf itself for a single leaf', async () => {
    expect(await getLeanImtRoot([5n])).toEqual(5n)
  })

  it('hashes two leaves', async () => {
    expect(await getLeanImtRoot([1n, 2n])).toEqual(HASH_1_2)
  })

  it('moves a node without a sibling up unchanged', async () => {
    const [three, five] = await Promise.all([
      getLeanImtRoot([1n, 2n, 3n]),
      getLeanImtRoot([1n, 2n, 1n, 2n, 3n]),
    ])
    expect(three).toEqual(await getLeanImtRoot([HASH_1_2, 3n]))
    expect(five).toEqual(
      await getLeanImtRoot([
        (await getLeanImtRoot([HASH_1_2, HASH_1_2])) as bigint,
        3n,
      ]),
    )
  })

  it('depends on the order of the leaves', async () => {
    expect(await getLeanImtRoot([2n, 1n])).not.toEqual(HASH_1_2)
  })

  it('rebuilds a list larger than one tick of hashing', async () => {
    const leaves = Array.from({ length: 2_500 }, (_, i) => BigInt(i + 1))
    const halves = await Promise.all([
      getLeanImtRoot(leaves.slice(0, 2_048)),
      getLeanImtRoot(leaves.slice(2_048)),
    ])
    expect(await getLeanImtRoot(leaves)).toEqual(
      await getLeanImtRoot(halves as bigint[]),
    )
  })
})

describe(toFieldHex.name, () => {
  it('pads to 32 bytes', () => {
    expect(toFieldHex(255n)).toEqual(`0x${'0'.repeat(62)}ff`)
  })
})

describe(diffApprovedList.name, () => {
  it('adds every leaf of the first list', () => {
    const state = emptyApprovedListState()

    expect(diffApprovedList(state, ['a', 'b'])).toEqual({
      added: ['a', 'b'],
      removed: [],
      returned: [],
    })
    expect(state).toEqual({ leaves: new Set(['a', 'b']), off: new Set() })
  })

  it('reports removed leaves and keeps them as off the list', () => {
    const state = emptyApprovedListState()
    diffApprovedList(state, ['a', 'b', 'c'])

    expect(diffApprovedList(state, ['a', 'd'])).toEqual({
      added: ['d'],
      removed: ['b', 'c'],
      returned: [],
    })
    expect(state).toEqual({
      leaves: new Set(['a', 'd']),
      off: new Set(['b', 'c']),
    })
  })

  it('reports a removed leaf that comes back', () => {
    const state = emptyApprovedListState()
    diffApprovedList(state, ['a', 'b'])
    diffApprovedList(state, ['a'])
    diffApprovedList(state, ['a', 'c'])

    expect(diffApprovedList(state, ['a', 'b', 'c', 'd'])).toEqual({
      added: ['b', 'd'],
      removed: [],
      returned: ['b'],
    })
    expect(state.off).toEqual(new Set())
  })

  it('counts a repeated leaf once', () => {
    const state = emptyApprovedListState()

    expect(diffApprovedList(state, ['a', 'a'])).toEqual({
      added: ['a'],
      removed: [],
      returned: [],
    })
  })
})

describe(applyApprovedListDiff.name, () => {
  it('rebuilds the state the differences came from', () => {
    const lists = [
      ['a', 'b', 'c'],
      ['a', 'c'],
      ['a', 'c', 'd'],
      ['b', 'd'],
    ]
    const live = emptyApprovedListState()
    const replayed = emptyApprovedListState()

    for (const list of lists) {
      applyApprovedListDiff(replayed, diffApprovedList(live, list))
    }

    expect(replayed).toEqual(live)
    expect(replayed).toEqual({
      leaves: new Set(['b', 'd']),
      off: new Set(['a', 'c']),
    })
  })
})

describe(isEmptyListRoot.name, () => {
  it('is true for a root that was typed in, like the 1 that halted Privacy Pools v1', () => {
    expect(isEmptyListRoot(1n)).toEqual(true)
  })

  it('is false for the root of a list, also of a single label', async () => {
    const label =
      0x2631d1e79d5124a82d63c8d2db93bb66667ef53092d20298ab500a161a9f7625n
    expect(isEmptyListRoot(label)).toEqual(false)
    expect(isEmptyListRoot((await getLeanImtRoot([1n, 2n])) as bigint)).toEqual(
      false,
    )
  })
})
