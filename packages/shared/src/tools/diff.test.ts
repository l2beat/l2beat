import { expect } from 'earl'
import { diff } from './diff'

describe('diff', () => {

  it('same arrays with primitives', () => {
    expect(diff([1, 2, 3], [1, 2, 3])).toEqual([])
    expect(diff([1n, 2n, 3n], [1n, 2n, 3n])).toEqual([])
    expect(diff(['A', 'B', 'C'], ['A', 'B', 'C'])).toEqual([])
    expect(diff([true, false, true], [true, false, true])).toEqual([])
    expect(diff([null, undefined, null], [null, undefined, null])).toEqual([])
  })

  it('same arrays with nested objects', () => {
    const left = [{ a: { x: 1 } }, { b: { y: 2 } }, { c: { z: 3 } }]
    const right = [{ a: { x: 1 } }, { b: { y: 2 } }, { c: { z: 3 } }]
    expect(diff(left, right)).toEqual([])
  })

  it('same arrays with nested arrays', () => {
    const left = [
      [[1], [2]],
      [[3], [4]],
      [[5], [6]],
    ]
    const right = [
      [[1], [2]],
      [[3], [4]],
      [[5], [6]],
    ]
    expect(diff(left, right)).toEqual([])
  })

  it('arrays perform LCS diff on primitives', () => {
    expect(diff(['D', 'A', 'B', 'C'], ['A', 'B', 'C'])).toEqual([
      { kind: 'remove', path: [0], lhs: 'D' },
    ])

    expect(diff(['A', 'B', 'C'], ['D', 'A', 'B', 'C'])).toEqual([
      { kind: 'create', path: [0], rhs: 'D' },
    ])

    expect(diff(['A', 'C'], ['A', 'B', 'C'])).toEqual([
      { kind: 'create', path: [1], rhs: 'B' },
    ])

    expect(diff(['A', 'B', 'C', 'D'], ['B', 'D'])).toEqual([
      { kind: 'remove', path: [0], lhs: 'A' },
      { kind: 'remove', path: [2], lhs: 'C' },
    ])

    expect(diff(['B'], ['A', 'B', 'C', 'D'])).toEqual([
      { kind: 'create', path: [0], rhs: 'A' },
      { kind: 'create', path: [2], rhs: 'C' },
      { kind: 'create', path: [3], rhs: 'D' },
    ])

    expect(diff(['A', 'B', 'D'], ['B', 'C', 'D'])).toEqual([
      { kind: 'remove', path: [0], lhs: 'A' },
      { kind: 'create', path: [1], rhs: 'C' },
    ])

    expect(diff(['X', 'Y', 'Z'], ['A', 'B', 'C'])).toEqual([
      { kind: 'change', path: [0], lhs: 'X', rhs: 'A' },
      { kind: 'change', path: [1], lhs: 'Y', rhs: 'B' },
      { kind: 'change', path: [2], lhs: 'Z', rhs: 'C' },
    ])
  })

  it('arrays perform LCS diff on objects', () => {
    expect(
      diff(
        [{ id: 'D' }, { id: 'A' }, { id: 'B' }, { id: 'C' }],
        [{ id: 'A' }, { id: 'B' }, { id: 'C' }],
      ),
    ).toEqual([{ kind: 'remove', path: [0], lhs: { id: 'D' } }])

    expect(
      diff(
        [{ id: 'A' }, { id: 'B' }, { id: 'C' }],
        [{ id: 'D' }, { id: 'A' }, { id: 'B' }, { id: 'C' }],
      ),
    ).toEqual([{ kind: 'create', path: [0], rhs: { id: 'D' } }])

    expect(
      diff([{ id: 'A' }, { id: 'C' }], [{ id: 'A' }, { id: 'B' }, { id: 'C' }]),
    ).toEqual([{ kind: 'create', path: [1], rhs: { id: 'B' } }])

    expect(
      diff(
        [{ id: 'A' }, { id: 'B' }, { id: 'C' }, { id: 'D' }],
        [{ id: 'B' }, { id: 'D' }],
      ),
    ).toEqual([
      { kind: 'remove', path: [0], lhs: { id: 'A' } },
      { kind: 'remove', path: [2], lhs: { id: 'C' } },
    ])

    expect(
      diff([{ id: 'B' }], [{ id: 'A' }, { id: 'B' }, { id: 'C' }, { id: 'D' }]),
    ).toEqual([
      { kind: 'create', path: [0], rhs: { id: 'A' } },
      { kind: 'create', path: [2], rhs: { id: 'C' } },
      { kind: 'create', path: [3], rhs: { id: 'D' } },
    ])

    expect(
      diff(
        [{ id: 'A' }, { id: 'B' }, { id: 'D' }],
        [{ id: 'B' }, { id: 'C' }, { id: 'D' }],
      ),
    ).toEqual([
      { kind: 'remove', path: [0], lhs: { id: 'A' } },
      { kind: 'create', path: [1], rhs: { id: 'C' } },
    ])

    expect(
      diff(
        [{ id: 'X' }, { id: 'Y' }, { id: 'Z' }],
        [{ id: 'A' }, { id: 'B' }, { id: 'C' }],
      ),
    ).toEqual([
      { kind: 'change', path: [0, 'id'], lhs: 'X', rhs: 'A' },
      { kind: 'change', path: [1, 'id'], lhs: 'Y', rhs: 'B' },
      { kind: 'change', path: [2, 'id'], lhs: 'Z', rhs: 'C' },
    ])
  })

  describe('edge cases', () => {

    it('change of Date instances inside an array', () => {
      expect(diff([new Date(1)], [new Date(2)])).toEqual([
        { kind: 'change', path: [0], lhs: new Date(1), rhs: new Date(2) },
      ])
    })

    it('reorder of primitives is expressed as remove + create', () => {
      expect(diff(['A', 'B'], ['B', 'A'])).toEqual([
        { kind: 'remove', path: [0], lhs: 'A' },
        { kind: 'create', path: [1], rhs: 'A' },
      ])
    })

    it('sees keys named like prototype members on one side only', () => {
      expect(diff({ constructor: 1 }, {})).toEqual([
        { kind: 'remove', path: ['constructor'], lhs: 1 },
      ])
      expect(diff({}, { toString: 1 })).toEqual([
        { kind: 'create', path: ['toString'], rhs: 1 },
      ])
    })

    it('ignores inherited properties', () => {
      const value = Object.assign(Object.create({ inherited: 1 }), { own: 2 })
      expect(diff(value, value)).toEqual([])
      expect(diff(Object.create({ inherited: 1 }), {})).toEqual([])
    })

    it('handles sparse arrays (holes treated as undefined)', () => {
      expect(diff([, 1], [undefined, 1])).toEqual([])
    })
  })
})

// NOTE(radomski): Imported from https://github.com/AsyncBanana/microdiff/tree/master/tests
describe('microdiff tests', () => {
  it('new raw value', () => {
    expect(diff({ test: true }, { test: true, test2: true })).toEqual([
      { kind: 'create', path: ['test2'], rhs: true },
    ])
  })
  it('change raw value', () => {
    expect(diff({ test: true }, { test: false })).toEqual([
      { kind: 'change', path: ['test'], rhs: false, lhs: true },
    ])
  })
  it('remove raw value', () => {
    expect(diff({ test: true, test2: true }, { test: true })).toEqual([
      { kind: 'remove', path: ['test2'], lhs: true },
    ])
  })

  it('replace object with null', () => {
    expect(diff({ object: { test: true } }, { object: null })).toEqual([
      { kind: 'change', path: ['object'], rhs: null, lhs: { test: true } },
    ])
  })

  it('unequal null protype objects', () => {
    const obj1 = Object.create(null)
    const obj2 = Object.create(null)
    obj2.test = true
    expect(diff(obj1, obj2)).toEqual([
      { kind: 'create', path: ['test'], rhs: true },
    ])
  })

  it('Handles unequal number classes', () => {
    const rhs = new Number(2)
    const lhs = new Number(1)
    expect(diff({ number: lhs }, { number: rhs })).toEqual([
      { kind: 'change', path: ['number'], rhs, lhs },
    ])
  })

  it('Handles equal dates', () => {
    expect(diff({ date: new Date(1) }, { date: new Date(1) })).toEqual([])
  })

  it('Handles unequal dates', () => {
    expect(diff({ date: new Date(1) }, { date: new Date(2) })).toEqual([
      { path: ['date'], kind: 'change', rhs: new Date(2), lhs: new Date(1) },
    ])
  })

  it('Handles value being a date and the other not', () => {
    expect(diff({ date: new Date(1) }, { date: 'not date' })).toEqual([
      { path: ['date'], kind: 'change', rhs: 'not date', lhs: new Date(1) },
    ])

    expect(diff({ date: 'not date' }, { date: new Date(1) })).toEqual([
      { path: ['date'], kind: 'change', rhs: new Date(1), lhs: 'not date' },
    ])
  })

  it('change NaN value in object', () => {
    expect(diff({ testNaN: Number.NaN }, { testNaN: 0 })).toEqual([
      { kind: 'change', path: ['testNaN'], rhs: 0, lhs: Number.NaN },
    ])
  })

  it('do not change NaN value in object', () => {
    expect(diff({ testNaN: Number.NaN }, { testNaN: Number.NaN })).toEqual([])
  })

  it('do not change NaN value in array', () => {
    expect(diff([Number.NaN], [Number.NaN])).toEqual([])
  })

  it('Handles equal regex', () => {
    expect(diff({ regex: /a/ }, { regex: /a/ })).toEqual([])
  })

  it('Handles unequal regex', () => {
    expect(diff({ regex: /a/ }, { regex: /b/ })).toEqual([
      { kind: 'change', path: ['regex'], rhs: /b/, lhs: /a/ },
    ])
  })

  it('top level array & array diff', () => {
    expect(diff(['test', 'testing'], ['test'])).toEqual([
      { kind: 'remove', path: [1], lhs: 'testing' },
    ])
  })

  it('nested array', () => {
    expect(diff(['test', ['test']], ['test', ['test', 'test2']])).toEqual([
      { kind: 'create', path: [1, 1], rhs: 'test2' },
    ])
  })

  it('object in array in object', () => {
    const left = { test: ['test', { test2: true }] }
    const right = { test: ['test', { test2: false }] }
    expect(diff(left, right)).toEqual([
      { kind: 'change', path: ['test', 1, 'test2'], rhs: false, lhs: true },
    ])
  })

  it('array to object', () => {
    expect(diff({ data: [] }, { data: { val: 'test' } })).toEqual([
      { kind: 'change', path: ['data'], rhs: { val: 'test' }, lhs: [] },
    ])
  })

  // Long arrays go through fingerprints and skip their equal ends. The
  // expected values are what the plain quadratic LCS produced.
  describe('long arrays', () => {
    const numbers = Array.from({ length: 30 }, (_, i) => i)

    it('treats objects with keys in another order as equal', () => {
      const left = numbers.map((i) => ({ a: i, b: [i] }))
      const right = numbers.map((i) => ({ b: [i], a: i }))
      expect(diff(left, right)).toEqual([])
    })

    it('finds a change between equal ends', () => {
      const right = numbers.map((i) => (i === 15 ? 99 : i))
      expect(diff(numbers, right)).toEqual([
        { kind: 'change', path: [15], lhs: 15, rhs: 99 },
      ])
    })

    it('finds an insertion between equal ends', () => {
      const right = [...numbers.slice(0, 10), 42, ...numbers.slice(10)]
      expect(diff(numbers, right)).toEqual([
        { kind: 'create', path: [10], rhs: 42 },
      ])
    })
  })

  // The walk back matches the trailing `x, y` first, so the extra `x` is the
  // first one, not the second.
  it('keeps the tie-break inside a repeated prefix', () => {
    expect(diff(['x', 'y'], ['x', 'x', 'y'])).toEqual([
      { kind: 'create', path: [0], rhs: 'x' },
    ])
  })
})
