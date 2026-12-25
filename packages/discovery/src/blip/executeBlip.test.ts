import { expect } from 'earl'
import { executeBlip } from './executeBlip'

describe(executeBlip.name, () => {

  it('returns true only if all arguments are truthy', () => {
    expect(executeBlip({}, ['and', true, true, true])).toEqual(true)
    expect(executeBlip({}, ['and', true, false, true])).toEqual(false)
    expect(executeBlip({}, ['and', true, true, false])).toEqual(false)
    expect(executeBlip({}, ['and', 1, 'hello', true])).toEqual(true)
    expect(executeBlip({}, ['and', 1, '', true])).toEqual(false)
  })

  it('returns false when given a single falsy argument', () => {
    expect(executeBlip({}, ['and', false])).toEqual(false)
    expect(executeBlip({}, ['and', 0])).toEqual(false)
    expect(executeBlip({}, ['and', ''])).toEqual(false)
    expect(executeBlip({}, ['and', ['=', 1, 2]])).toEqual(false)
  })

  it('handles multiple and nested expressions', () => {
    expect(executeBlip({}, ['and', true, 1, ['not', false]])).toEqual(true)
    expect(executeBlip({}, ['and', true, 0, ['not', false]])).toEqual(false)
  })

  describe('equality comparisons', () => {
    it('compares multiple values for equality', () => {
      expect(executeBlip({}, ['=', 1, 1, 1])).toEqual(true)
      expect(executeBlip({}, ['=', 1, 2, 1])).toEqual(false)
      expect(executeBlip({}, ['=', 'a', 'a', 'a'])).toEqual(true)
      expect(executeBlip({}, ['=', 'a', 'b', 'a'])).toEqual(false)
    })

    it('works with different types', () => {
      expect(executeBlip({}, ['=', 1, '1'])).toEqual(false)
    })
  })

  describe('inequality comparisons', () => {
    it('compares multiple values for inequality', () => {
      expect(executeBlip({}, ['!=', 1, 2, 3])).toEqual(true)
      expect(executeBlip({}, ['!=', 1, 1, 2])).toEqual(true)
      expect(executeBlip({}, ['!=', 1, 1, 1])).toEqual(false)
      expect(executeBlip({}, ['!=', 'a', 'a', 'b'])).toEqual(true)
      expect(executeBlip({}, ['!=', 'a', 'b', 'c'])).toEqual(true)
      expect(executeBlip({}, ['!=', 'a', 'a', 'a'])).toEqual(false)
    })

    it('works with different types', () => {
      expect(executeBlip({}, ['!=', 1, '1'])).toEqual(true)
      expect(executeBlip({}, ['!=', 0, false])).toEqual(true)
    })
  })

  describe('less-than comparisons', () => {
    it('compares the current value against a single argument', () => {
      expect(executeBlip(1, ['<', 2])).toEqual(true)
      expect(executeBlip(2, ['<', 2])).toEqual(false)
      expect(executeBlip(3, ['<', 2])).toEqual(false)
    })

    it('checks that the first argument is less than the rest', () => {
      expect(executeBlip({}, ['<', 1, 2, 3])).toEqual(true)
      expect(executeBlip({}, ['<', 1, 2, 0])).toEqual(false)
    })

    it('compares strings lexicographically', () => {
      expect(executeBlip('a', ['<', 'b'])).toEqual(true)
      expect(executeBlip('b', ['<', 'a'])).toEqual(false)
    })

    it('throws when operands are not both numbers or both strings', () => {
      expect(() => executeBlip(1, ['<', 'a'])).toThrow(
        'Comparison requires two numbers or two strings',
      )
    })
  })

  describe('greater-than comparisons', () => {
    it('compares the current value against a single argument', () => {
      expect(executeBlip(3, ['>', 2])).toEqual(true)
      expect(executeBlip(2, ['>', 2])).toEqual(false)
      expect(executeBlip(1, ['>', 2])).toEqual(false)
    })

    it('checks that the first argument is greater than the rest', () => {
      expect(executeBlip({}, ['>', 3, 2, 1])).toEqual(true)
      expect(executeBlip({}, ['>', 3, 2, 4])).toEqual(false)
    })
  })

  it('negates boolean values', () => {
    expect(executeBlip({}, ['not', true])).toEqual(false)
    expect(executeBlip({}, ['not', false])).toEqual(true)
  })

  it('executes simple values', () => {
    expect(executeBlip({}, 'string')).toEqual('string')
    expect(executeBlip({}, 123)).toEqual(123)
    expect(executeBlip({}, 0)).toEqual(0)
    expect(executeBlip({}, false)).toEqual(false)
    expect(executeBlip({}, true)).toEqual(true)
  })

  describe('get operations', () => {
    it('handles get operations for objects and arrays', () => {
      expect(executeBlip({ foo: 'bar' }, ['get', 'foo'])).toEqual('bar')
      expect(executeBlip({ a: 1, b: 2 }, ['get', 'b'])).toEqual(2)
      expect(executeBlip([10, 20, 30], ['get', 0])).toEqual(10)
      expect(executeBlip(['first', 'second'], ['get', 1])).toEqual('second')

      expect(
        executeBlip({ user: { name: 'Alice' } }, ['get', 'user', 'name']),
      ).toEqual('Alice')

      // Numeric string keys (should work for objects)
      expect(executeBlip({ '1': 'numeric key' }, ['get', '1'])).toEqual(
        'numeric key',
      )
    })

    it('throws on invalid get operations', () => {
      // Array index out of bounds
      expect(() => executeBlip([], ['get', 0])).toThrow(
        'Array index 0 out of bounds',
      )
      expect(() => executeBlip([1, 2, 3], ['get', 3])).toThrow(
        'Array index 3 out of bounds',
      )
      expect(() => executeBlip([1, 2, 3], ['get', -1])).toThrow(
        'Array index -1 out of bounds',
      )

      // Wrong key type for arrays
      expect(() => executeBlip([1, 2, 3], ['get', 'length'])).toThrow(
        'String keys only work on objects',
      )

      // Wrong key type for objects
      expect(() => executeBlip({ a: 1 }, ['get', 0])).toThrow(
        'Numeric keys only work on arrays',
      )

      // Missing keys
      expect(() => executeBlip({}, ['get', 'missing'])).toThrow(
        'Key not found in object',
      )

      // Non-object/non-array input
      expect(() => executeBlip('string', ['get', 'length'])).toThrow(
        'String keys only work on objects',
      )
      expect(() => executeBlip(123, ['get', 'toString'])).toThrow(
        'String keys only work on objects',
      )
    })

    it('handles edge cases for get operations', () => {
      // Empty string key
      expect(executeBlip({ '': 'empty key' }, ['get', ''])).toEqual('empty key')

      // Sparse arrays
      const sparse: string[] = []
      sparse[2] = 'item'
      expect(executeBlip(sparse, ['get', 2])).toEqual('item')
      expect(() => executeBlip(sparse, ['get', 1])).toThrow(
        'Key not found in object',
      )

      // Array-like objects
      const arrayLike = { 0: 'a', 1: 'b', length: 2 }
      expect(() => executeBlip(arrayLike, ['get', 0])).toThrow(
        'Numeric keys only work on arrays',
      )
      expect(executeBlip(arrayLike, ['get', '0'])).toEqual('a')
    })
  })

  describe('set operations', () => {

    it('handles basic set operations for arrays', () => {
      const arr = [1, 2, 3]
      expect(executeBlip(arr, ['set', 0, 10])).toEqual([10, 2, 3])
      expect(executeBlip(arr, ['set', 2, 30])).toEqual([1, 2, 30])
    })

    it('handles set operations with expressions', () => {
      const obj = { a: 1, b: 2 }
      expect(executeBlip(obj, ['set', 'a', ['=', 2]])).toEqual({
        a: false,
        b: 2,
      })
      expect(executeBlip(obj, ['set', 'b', ['not', true]])).toEqual({
        a: 1,
        b: false,
      })
    })

    it('handles complex nested set operations with arrays', () => {
      const data = {
        users: [
          {
            id: 1,
            profile: {
              name: 'Alice',
              preferences: {
                colors: ['red', 'blue'],
                notifications: {
                  email: true,
                  sms: false,
                },
              },
            },
          },
          {
            id: 2,
            profile: {
              name: 'Bob',
              preferences: {
                colors: ['green'],
                notifications: {
                  email: false,
                  sms: true,
                },
              },
            },
          },
        ],
        system: {
          defaultSettings: {
            theme: 'light',
            timeout: 30,
          },
        },
      }

      // Modify array element within nested object
      expect(
        executeBlip(data, [
          'set',
          ['users', 0, 'profile', 'preferences', 'colors', 1],
          'purple',
        ]),
      ).toEqual({
        users: [
          {
            id: 1,
            profile: {
              name: 'Alice',
              preferences: {
                colors: ['red', 'purple'],
                notifications: {
                  email: true,
                  sms: false,
                },
              },
            },
          },
          {
            id: 2,
            profile: {
              name: 'Bob',
              preferences: {
                colors: ['green'],
                notifications: {
                  email: false,
                  sms: true,
                },
              },
            },
          },
        ],
        system: {
          defaultSettings: {
            theme: 'light',
            timeout: 30,
          },
        },
      })

      // Modify system settings while keeping user data intact
      expect(
        executeBlip(data, [
          'set',
          ['system', 'defaultSettings', 'timeout'],
          60,
        ]),
      ).toEqual({
        users: [
          {
            id: 1,
            profile: {
              name: 'Alice',
              preferences: {
                colors: ['red', 'blue'],
                notifications: {
                  email: true,
                  sms: false,
                },
              },
            },
          },
          {
            id: 2,
            profile: {
              name: 'Bob',
              preferences: {
                colors: ['green'],
                notifications: {
                  email: false,
                  sms: true,
                },
              },
            },
          },
        ],
        system: {
          defaultSettings: {
            theme: 'light',
            timeout: 60,
          },
        },
      })
    })

    it('throws on invalid set operations', () => {
      // Array index out of bounds
      expect(() => executeBlip([1, 2], ['set', 2, 3])).toThrow(
        'Array index 2 out of bounds',
      )
      expect(() => executeBlip([1, 2], ['set', -1, 0])).toThrow(
        'Array index -1 out of bounds',
      )

      // Wrong key type for arrays
      expect(() => executeBlip([1, 2, 3], ['set', 'length', 5])).toThrow(
        'String keys only work on objects',
      )

      // Wrong key type for objects
      expect(() => executeBlip({ a: 1 }, ['set', 0, 10])).toThrow(
        'Numeric keys only work on arrays',
      )
    })

    it('does not modify the original object', () => {
      const original = { a: 1, b: { c: 2 } }
      const result = executeBlip(original, ['set', 'a', 10])

      expect(result).toEqual({ a: 10, b: { c: 2 } })
      expect(original).toEqual({ a: 1, b: { c: 2 } })

      // Check deep cloning
      const nestedResult = executeBlip(original, ['set', 'b', ['set', 'c', 20]])
      expect(nestedResult).toEqual({ a: 1, b: { c: 20 } })
      expect(original).toEqual({ a: 1, b: { c: 2 } })
    })

    it('throws when trying to set non-existent paths', () => {
      const obj = { a: { b: 1 } }
      expect(() => executeBlip(obj, ['set', ['a', 'c'], 2])).toThrow(
        'Key not found in object',
      )
      expect(() => executeBlip(obj, ['set', ['x'], 1])).toThrow(
        'Key not found in object',
      )

      const arr = [[1]]
      expect(() => executeBlip(arr, ['set', [0, 1], 2])).toThrow(
        'Array index 1 out of bounds',
      )
    })
  })

  describe('pick operations', () => {
    it('picks specified keys from an object', () => {
      const obj = { a: 1, b: 2, c: 3, d: 4 }
      expect(executeBlip(obj, ['pick', 'a', 'c'])).toEqual({ a: 1, c: 3 })
    })

    it('ignores keys that do not exist in the object', () => {
      const obj = { a: 1, b: 2 }
      expect(executeBlip(obj, ['pick', 'a', 'z'])).toEqual({ a: 1 })
    })

    it('works with dynamic key expressions', () => {
      const obj = { a: 1, b: 2, key: 'a' }
      expect(executeBlip(obj, ['pick', ['get', 'key']])).toEqual({ a: 1 })
    })

    it('throws when input is not an object', () => {
      expect(() => executeBlip([1, 2, 3], ['pick', 'a'])).toThrow(
        'pick requires an object input',
      )
      expect(() => executeBlip('string', ['pick', 'a'])).toThrow(
        'pick requires an object input',
      )
      expect(() => executeBlip(123, ['pick', 'a'])).toThrow(
        'pick requires an object input',
      )
    })

    it('throws when key expressions do not resolve to strings', () => {
      const obj = { a: 1, b: 2 }
      expect(() => executeBlip(obj, ['pick', ['=', 1, 1]])).toThrow(
        'pick keys must be strings',
      )
    })

    it('works with empty key list', () => {
      const obj = { a: 1, b: 2 }
      expect(executeBlip(obj, ['pick'])).toEqual({})
    })
  })

  describe('filter operations', () => {
    it('filters an array based on a predicate', () => {
      const arr = [1, 2, 3, 4, 5]
      expect(executeBlip(arr, ['filter', ['=', 2]])).toEqual([2])
    })

    it('filters arrays of objects', () => {
      const users = [
        { id: 1, name: 'Alice', active: true },
        { id: 2, name: 'Bob', active: false },
        { id: 3, name: 'Charlie', active: true },
      ]
      expect(executeBlip(users, ['filter', ['get', 'active']])).toEqual([
        { id: 1, name: 'Alice', active: true },
        { id: 3, name: 'Charlie', active: true },
      ])
    })

    it('throws when input is not an array', () => {
      expect(() => executeBlip({}, ['filter', ['=', 1]])).toThrow(
        'Filtering is only supported for arrays',
      )
      expect(() => executeBlip('string', ['filter', ['=', 1]])).toThrow(
        'Filtering is only supported for arrays',
      )
      expect(() => executeBlip(123, ['filter', ['=', 1]])).toThrow(
        'Filtering is only supported for arrays',
      )
    })

    it('works with nested arrays', () => {
      const arr = [
        [1, 2],
        [3, 4],
        [5, 6],
      ]
      expect(executeBlip(arr, ['filter', ['=', 2, ['get', 1]]])).toEqual([
        [1, 2],
      ])
    })
  })

  describe('find operations', () => {
    it('finds the first element matching a predicate', () => {
      const arr = [1, 2, 3, 4, 5]
      expect(executeBlip(arr, ['find', ['=', 3]])).toEqual(3)
    })

    it('throws when no elements match', () => {
      const arr = [1, 2, 3]
      expect(() => executeBlip(arr, ['find', ['=', 10]])).toThrow(
        'No matching item found',
      )
    })

    it('finds objects in arrays', () => {
      const users = [
        { id: 1, name: 'Alice', active: false },
        { id: 2, name: 'Bob', active: true },
        { id: 3, name: 'Charlie', active: true },
      ]
      expect(executeBlip(users, ['find', ['get', 'active']])).toEqual({
        id: 2,
        name: 'Bob',
        active: true,
      })
    })

    it('throws when input is not an array', () => {
      expect(() => executeBlip({}, ['find', ['=', 1]])).toThrow(
        'Finding is only supported for arrays',
      )
      expect(() => executeBlip('string', ['find', ['=', 1]])).toThrow(
        'Finding is only supported for arrays',
      )
      expect(() => executeBlip(123, ['find', ['=', 1]])).toThrow(
        'Finding is only supported for arrays',
      )
    })
  })

  describe('map operations', () => {
    it('applies a function to each element of an array', () => {
      const arr = [1, 2, 3]
      expect(executeBlip(arr, ['map', ['=', 2]])).toEqual([false, true, false])
    })

    it('works with arrays of objects', () => {
      const arr = [{ a: 1 }, { a: 2 }, { a: 3 }]
      expect(executeBlip(arr, ['map', ['get', 'a']])).toEqual([1, 2, 3])
    })

    it('throws when input is not an array', () => {
      expect(() => executeBlip({}, ['map', ['=', 1]])).toThrow(
        'map requires an array input',
      )
      expect(() => executeBlip('string', ['map', ['=', 1]])).toThrow(
        'map requires an array input',
      )
      expect(() => executeBlip(123, ['map', ['=', 1]])).toThrow(
        'map requires an array input',
      )
    })

    it('handles edge cases with boolean expressions', () => {
      const arr = [true, false, true]
      expect(executeBlip(arr, ['map', ['not']])).toEqual([false, true, false])
    })
  })

  describe('sort operations', () => {
    it('sorts numbers ascending', () => {
      expect(executeBlip([3, 1, 2], ['sort'])).toEqual([1, 2, 3])
    })

    it('sorts objects by a key expression', () => {
      expect(
        executeBlip(
          [{ id: 'b' }, { id: 'a' }, { id: 'c' }],
          ['sort', ['get', 'id']],
        ),
      ).toEqual([{ id: 'a' }, { id: 'b' }, { id: 'c' }])
    })

    it('is stable for equal keys', () => {
      expect(
        executeBlip(
          [
            { k: 1, v: 'a' },
            { k: 1, v: 'b' },
            { k: 0, v: 'c' },
          ],
          ['sort', ['get', 'k']],
        ),
      ).toEqual([
        { k: 0, v: 'c' },
        { k: 1, v: 'a' },
        { k: 1, v: 'b' },
      ])
    })

    it('throws when input is not an array', () => {
      expect(() => executeBlip({}, ['sort'])).toThrow(
        'sort requires an array input',
      )
    })
  })

  describe('pipe operations', () => {
    it('applies a sequence of operations to a value', () => {
      const data = { a: 1 }
      expect(executeBlip(data, ['pipe', ['get', 'a'], ['=', 1]])).toEqual(true)
    })

    it('returns the input value when no operations are provided', () => {
      expect(executeBlip(42, ['pipe'])).toEqual(42)
    })

    it('works with boolean operations', () => {
      expect(executeBlip(true, ['pipe', ['not'], ['not']])).toEqual(true)
      expect(executeBlip(false, ['pipe', ['not']])).toEqual(true)
    })
  })

  describe('delete operations', () => {

    it('deletes multiple keys including non-existent ones from an object', () => {
      const obj = { a: 1, b: 2 }
      expect(executeBlip(obj, ['delete', 'a', 'z', 'b'])).toEqual({}) // All deleted, including non-existent
      expect(executeBlip(obj, ['delete', 'z', 'x'])).toEqual({ a: 1, b: 2 }) // Non-existent keys do nothing
    })

    it('throws when deleting with out-of-bounds indices in arrays', () => {
      const arr = [1, 2, 3]
      expect(() => executeBlip(arr, ['delete', 1, 5])).toThrow(
        'Array index 5 out of bounds',
      ) // First valid, second invalid
      expect(() => executeBlip(arr, ['delete', -1, 0])).toThrow(
        'Array index -1 out of bounds',
      )
      expect(() => executeBlip(arr, ['delete', 2])).not.toThrow() // Valid single
    })

    it('throws when input is not an array or object', () => {
      expect(() => executeBlip(123, ['delete', 'key'])).toThrow(
        'delete requires an array or object input',
      )
    })

    it('throws when key type is incorrect for arrays or objects', () => {
      const arr = [1, 2, 3]
      expect(() => executeBlip(arr, ['delete', 'a', 1])).toThrow(
        'Array access requires a number key',
      ) // First key invalid
      expect(() => executeBlip(arr, ['delete', 1, 'b'])).toThrow(
        'Array access requires a number key',
      ) // Second key invalid

      const obj = { a: 1 }
      expect(() => executeBlip(obj, ['delete', 0, 'a'])).toThrow(
        'Object access requires a string key',
      ) // First key invalid
    })

    it('does not modify the original object or array', () => {
      const originalObj = { a: 1, b: 2, c: 3 }
      const resultObj = executeBlip(originalObj, ['delete', 'b', 'c'])
      expect(resultObj).toEqual({ a: 1 })
      expect(originalObj).toEqual({ a: 1, b: 2, c: 3 })

      const originalArr = [1, 2, 3, 4]
      const resultArr = executeBlip(originalArr, ['delete', 0, 2])
      expect(resultArr).toEqual([2, 4]) // After sequential deletion
      expect(originalArr).toEqual([1, 2, 3, 4])
    })

    it('handles edge cases for empty structures and key lists', () => {
      const emptyObj = {}
      expect(executeBlip(emptyObj, ['delete'])).toEqual({}) // Empty keys array
      expect(executeBlip(emptyObj, ['delete', 'key'])).toEqual({}) // Non-existent key

      const emptyArr: any[] = []
      expect(() => executeBlip(emptyArr, ['delete', 0])).toThrow(
        'Array index 0 out of bounds',
      )
      expect(executeBlip(emptyArr, ['delete'])).toEqual([]) // Empty keys array on empty array
    })
  })

  describe('shape operations', () => {
    it('reshapes an array into an object with specified keys', () => {
      const input = [1, 2, 3]
      const result = executeBlip(input, ['shape', 'a', 'b', 'c'])
      expect(result).toEqual({ a: 1, b: 2, c: 3 })
    })

    it('reshapes an object into another object using values in insertion order', () => {
      const input = { x: 'one', y: 'two', z: 'three' }
      const result = executeBlip(input, ['shape', 'first', 'second', 'third'])
      expect(result).toEqual({ first: 'one', second: 'two', third: 'three' })
    })

    it('ignores keys that are undefined or extra elements', () => {
      const input = [10, 20]
      const result = executeBlip(input, ['shape', 'x'])
      expect(result).toEqual({ x: 10 })
    })

    it('reshapes sparse arrays correctly', () => {
      const input: any[] = []
      input[1] = 'hello'
      const result = executeBlip(input, ['shape', 'a', 'b'])
      expect(result).toEqual({ b: 'hello' })
    })

    it('handles complex shape with various transformations on an array', () => {
      const inputArray = [
        'Alice',
        { age: 30 },
        true,
        { profile: { avatar: 'image.jpg', bio: 'Developer' } },
      ]
      expect(
        executeBlip(inputArray, [
          'shape',
          'name',
          ['ageValue', ['get', 'age']],
          ['isActive', ['=', true]],
          ['profileData', ['get', 'profile']],
        ]),
      ).toEqual({
        name: 'Alice',
        ageValue: 30,
        isActive: true,
        profileData: { avatar: 'image.jpg', bio: 'Developer' },
      })
    })

    it('throws an error for invalid inputs to shape', () => {
      expect(() => executeBlip(123, ['shape', 'a', 'b'])).toThrow(
        'Shape operation requires an array or object as input',
      )
      expect(() => executeBlip('string', ['shape', 'a'])).toThrow(
        'Shape operation requires an array or object as input',
      )
    })
  })

  describe('to_entries operations', () => {
    it('works with objects', () => {
      const input = { x: 'one', y: 'two', z: 'three' }
      const result = executeBlip(input, ['to_entries'])
      expect(result).toEqual([
        ['x', 'one'],
        ['y', 'two'],
        ['z', 'three'],
      ])
    })

    it('works with arrays', () => {
      const input = [1, 2, 3]
      const result = executeBlip(input, ['to_entries'])
      expect(result).toEqual([
        ['0', 1],
        ['1', 2],
        ['2', 3],
      ])
    })
  })

  describe('map_values operations', () => {
    it('applies filter to each value of an object', () => {
      const input = { a: 1, b: 2, c: 3 }
      expect(executeBlip(input, ['map_values', ['=', 2]])).toEqual({
        a: false,
        b: true,
        c: false,
      })
    })

    it('throws on non-object input', () => {
      expect(() => executeBlip([1, 2], ['map_values', ['=', 1]])).toThrow(
        'map_values requires an object input',
      )
      expect(() => executeBlip('string', ['map_values', ['=', 1]])).toThrow(
        'map_values requires an object input',
      )
    })
  })

  describe('if operations', () => {
    it('keeps the value when the condition fails and there is no else', () => {
      expect(
        executeBlip(['a', 'b'], ['map', ['if', ['=', 'a'], 'first']]),
      ).toEqual(['first', 'b'])
    })
  })

  describe('map_keys operations', () => {
    it('applies filter to each key of an object', () => {
      const input = { a: 1, b: 2 }
      expect(
        executeBlip(input, ['map_keys', ['if', ['=', 'a'], 'first', 'second']]),
      ).toEqual({ first: 1, second: 2 })
    })

    it('throws on non-object input', () => {
      expect(() => executeBlip([1, 2], ['map_keys', 'key'])).toThrow(
        'map_keys requires an object input',
      )
      expect(() => executeBlip('string', ['map_keys', 'key'])).toThrow(
        'map_keys requires an object input',
      )
    })

    it('throws when filter does not return a string', () => {
      expect(() => executeBlip({ a: 1 }, ['map_keys', 123])).toThrow(
        'map_keys filter must return a string',
      )
    })
  })

  describe('length operations', () => {
    it('returns length of arrays', () => {
      expect(executeBlip([1, 2, 3], ['length'])).toEqual(3)
      expect(executeBlip([], ['length'])).toEqual(0)
      expect(executeBlip(['a', 'b', 'c', 'd'], ['length'])).toEqual(4)
    })

    it('returns length of objects', () => {
      expect(executeBlip({ a: 1, b: 2 }, ['length'])).toEqual(2)
      expect(executeBlip({}, ['length'])).toEqual(0)
      expect(
        executeBlip({ x: 'one', y: 'two', z: 'three' }, ['length']),
      ).toEqual(3)
    })

    it('returns length of strings', () => {
      expect(executeBlip('hello', ['length'])).toEqual(5)
      expect(executeBlip('', ['length'])).toEqual(0)
      expect(executeBlip('test string', ['length'])).toEqual(11)
    })

    it('throws on invalid inputs', () => {
      expect(() => executeBlip(123, ['length'])).toThrow(
        'length requires an array, object, or string input',
      )
      expect(() => executeBlip(null as any, ['length'])).toThrow(
        'length requires an array, object, or string input',
      )
      expect(() => executeBlip(true, ['length'])).toThrow(
        'length requires an array, object, or string input',
      )
    })
  })
})
