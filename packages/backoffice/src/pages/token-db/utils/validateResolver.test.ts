import { type Validator, v } from '@l2beat/validate'
import { expect } from 'earl'
import type { FieldValues } from 'react-hook-form'
import { validateResolver } from './validateResolver'

describe('validateResolver', () => {
  describe('simple object validation', () => {
    it('validates successfully with correct input', () => {
      const schema = v.object({
        name: v.string(),
        age: v.number(),
      })

      const result = validate(schema, { name: 'John', age: 30 })

      expect(result).toEqual({
        values: { name: 'John', age: 30 },
        errors: {},
      })
    })
  })

  describe('array validation', () => {

    it('returns multiple errors for multiple invalid array items', () => {
      const schema = v.object({
        tags: v.array(v.string()),
      })
      const result = validate(schema, { tags: ['tag1', 123, true] })

      expect(result.values).toEqual({})
      expect(result.errors).toEqual({
        'tags.1': {
          type: 'validation',
          message: 'Expected string, got number.',
        },
        'tags.2': {
          type: 'validation',
          message: 'Expected string, got boolean.',
        },
      })
    })

    it('returns nested errors for optional arrays of objects', () => {
      const schema = v.object({
        aliases: v
          .array(
            v.object({
              value: v
                .string()
                .check((value) => value.length > 0, 'Cannot be empty'),
            }),
          )
          .optional(),
      })
      const result = validate(schema, {
        aliases: [{ value: '' }, { value: 123 }],
      })

      expect(result.values).toEqual({})
      expect(result.errors).toEqual({
        'aliases.0.value': {
          type: 'validation',
          message: 'Cannot be empty',
        },
        'aliases.1.value': {
          type: 'validation',
          message: 'Expected string, got number.',
        },
      })
    })
  })

  describe('complex validation scenarios', () => {

    it('returns errors for multiple nested invalid fields', () => {
      const schema = v.object({
        title: v.string(),
        author: v.object({
          name: v.string(),
          age: v.number(),
        }),
        tags: v.array(v.string()),
        comments: v.array(
          v.object({
            text: v.string(),
            likes: v.number(),
          }),
        ),
      })
      const result = validate(schema, {
        title: 123,
        author: { name: 'John', age: 'invalid' },
        tags: ['tech', 456],
        comments: [
          { text: 'Great!', likes: 10 },
          { text: true, likes: 'invalid' },
        ],
      })

      expect(result.values).toEqual({})
      expect(result.errors).toEqual({
        title: {
          type: 'validation',
          message: 'Expected string, got number.',
        },
        'author.age': {
          type: 'validation',
          message: 'Expected number, got string.',
        },
        'tags.1': {
          type: 'validation',
          message: 'Expected string, got number.',
        },
        'comments.1.text': {
          type: 'validation',
          message: 'Expected string, got boolean.',
        },
        'comments.1.likes': {
          type: 'validation',
          message: 'Expected number, got string.',
        },
      })
    })
  })

  describe('custom validation with check', () => {

    it('keeps top-level errors for checked arrays', () => {
      const schema = v.object({
        aliases: v
          .array(v.object({ value: v.string() }))
          .check((value) => value.length > 0, 'At least one alias is required'),
      })
      const result = validate(schema, { aliases: [] })

      expect(result.values).toEqual({})
      expect(result.errors).toEqual({
        aliases: {
          type: 'validation',
          message: 'At least one alias is required',
        },
      })
    })
  })
})

function validate<T extends FieldValues>(
  schema: Validator<T>,
  value: { [K in keyof T]?: any },
):
  | {
      values: T
      errors: Record<string, never>
    }
  | {
      values: Record<string, never>
      errors: Record<string, { type: 'validation'; message: string }>
    } {
  const resolver = validateResolver(schema)
  // @ts-expect-error
  return resolver(value)
}
