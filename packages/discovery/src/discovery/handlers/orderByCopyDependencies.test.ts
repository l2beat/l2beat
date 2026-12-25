import { expect } from 'earl'
import type { StructureContractField } from '../config/StructureConfig'
import { orderByCopyDependencies } from './orderByCopyDependencies'

// For testing, we'll use a partial type that matches StructureContract['fields']
type TestFields = Record<string, Partial<StructureContractField>>

describe('orderByCopyDependencies', () => {

  it('should return an empty array for fields with no copy dependencies', () => {
    const fields: TestFields = {
      a: { template: 'some template' },
      b: {},
    }
    const result = orderByCopyDependencies(fields)
    expect(result).toEqual([])
  })

  it('should handle multiple dependencies at the same level', () => {
    const fields: TestFields = {
      a: {}, // Known immediately
      b: { copy: 'a' },
      c: { copy: 'a' },
      d: { copy: 'b' }, // Depends on 'b', which depends on 'a'
    }
    const result = orderByCopyDependencies(fields)
    expect(result).toEqual([['b', 'c'], ['d']]) // 'b' and 'c' can be processed together, then 'd'
  })

  it('should throw an error for a cyclic dependency', () => {
    const fields: TestFields = {
      a: { copy: 'b' },
      b: { copy: 'a' },
    }
    expect(() => orderByCopyDependencies(fields)).toThrow(
      'Impossible to resolve dependencies',
    )
  })

  it('should throw an error for an unresolvable dependency', () => {
    const fields: TestFields = {
      a: { copy: 'b' }, // 'b' exists but depends on 'c'
      b: { copy: 'c' }, // 'c' does not exist
    }
    expect(() => orderByCopyDependencies(fields)).toThrow(
      'Impossible to resolve dependencies',
    )
  })
})
