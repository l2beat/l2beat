import { ChainSpecificAddress, toPrettyJson } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { ConfigModel } from './ConfigModel'

// Helper to convert CommentArray to regular array for testing
export function toArray<T>(value: T[] | undefined): T[] {
  return value ? Array.from(value) : []
}

describe('ConfigModel', () => {
  describe('comment preservation', () => {
    const jsonc = `{
      // Top comment
      "name": "test-project",
      "overrides": {
        "0xContract1": {
          // Methods comment
          "ignoreMethods": ["method1"]
        }
      }
    }`

    it('preserves top-level comments on round-trip', () => {
      const model = ConfigModel.fromRawJsonc(jsonc)
      const text = model.toString()

      expect(text).toInclude('Top comment')
      expect(text).toInclude('"test-project"')
    })
  })

  describe('data immutability', () => {
    const jsonc = `{
      "name": "test-project",
      "overrides": {
        "0xContractA": {
          "ignoreMethods": ["method1", "method2"]
        }
      }
    }`

    it('peek returns cloned snapshot', () => {
      const model = ConfigModel.fromRawJsonc(jsonc)
      const peeked = model.peek()

      if (peeked.overrides?.['0xContractA']?.ignoreMethods) {
        peeked.overrides['0xContractA'].ignoreMethods.push('hacker')
      }

      expect(toArray(model.getIgnoredMethods('0xContractA'))).toEqual([
        'method1',
        'method2',
      ])
    })
  })

  describe('override management', () => {
    it('hasOverrideDefinition works correctly', () => {
      const jsonc = `{ "name": "test", "overrides": { "0xContract": { "ignoreMethods": ["m1"] } } }`
      const model = ConfigModel.fromRawJsonc(jsonc)

      expect(
        model.hasOverrideDefinition('0xContract', 'ignoreMethods'),
      ).toEqual(true)
      expect(
        model.hasOverrideDefinition('0xContract', 'ignoreRelatives'),
      ).toEqual(false)
      expect(
        model.hasOverrideDefinition('0xNonExistent', 'ignoreMethods'),
      ).toEqual(false)
    })

    it('removes override when all fields are removed', () => {
      const jsonc = `{ "name": "test", "overrides": { "0xContract": { "fields": { "field1": { "severity": "HIGH" } } } } }`
      const model = ConfigModel.fromRawJsonc(jsonc)
      const updated = model.setFieldSeverity('0xContract', 'field1', undefined)

      expect(updated.toString()).not.toInclude('0xContract')
      expect(updated.peek().overrides).toEqual(undefined)
    })

    it('keeps override when some fields remain', () => {
      const jsonc = `{ "name": "test", "overrides": { "0xContract": { "fields": { "field1": { "severity": "HIGH" }, "field2": { "severity": "LOW" } } } } }`
      const model = ConfigModel.fromRawJsonc(jsonc)
      const updated = model.setFieldSeverity('0xContract', 'field1', undefined)

      expect(updated.toString()).toInclude('0xContract')
      expect(updated.toString()).toInclude('field2')
      expect(updated.toString()).not.toInclude('field1')
    })

    it('keeps override when it has other properties even if all fields are removed', () => {
      const jsonc = `{ "name": "test", "overrides": { "0xContract": { "ignoreMethods": ["m1"], "fields": { "field1": { "severity": "HIGH" } } } } }`
      const model = ConfigModel.fromRawJsonc(jsonc)
      const updated = model.setFieldSeverity('0xContract', 'field1', undefined)

      expect(updated.toString()).toInclude('0xContract')
      expect(updated.toString()).toInclude('ignoreMethods')
      expect(updated.toString()).not.toInclude('field1')
    })
  })

  describe('diff and comparison', () => {
    it('diff returns false for identical models', () => {
      const jsonc = `{ "name": "test" }`
      const model1 = ConfigModel.fromRawJsonc(jsonc)
      const model2 = ConfigModel.fromRawJsonc(jsonc)

      expect(model1.diff(model2)).toEqual(false)
    })
  })

  describe('hasComments', () => {
    it('returns true when config has top-level comments', () => {
      const jsonc = `{
        // Top-level comment
        "name": "test-project"
      }`
      const model = ConfigModel.fromRawJsonc(jsonc)

      expect(model.hasComments()).toEqual(true)
    })

    it('returns true when config has nested comments in overrides', () => {
      const jsonc = `{
        "name": "test-project",
        "overrides": {
          "0xContract": {
            // Comment in override
            "ignoreMethods": ["method1"]
          }
        }
      }`
      const model = ConfigModel.fromRawJsonc(jsonc)

      expect(model.hasComments()).toEqual(true)
    })

    it('returns false when config has no comments', () => {
      const jsonc = `{ "name": "test-project", "overrides": { "0xContract": { "ignoreMethods": ["method1"] } } }`
      const model = ConfigModel.fromRawJsonc(jsonc)

      expect(model.hasComments()).toEqual(false)
    })
  })

  describe('initial addresses', () => {
    const A = ChainSpecificAddress(
      'eth:0x0000000000000000000000000000000000000001',
    )
    const B = ChainSpecificAddress(
      'eth:0x0000000000000000000000000000000000000002',
    )
    const C = ChainSpecificAddress(
      'eth:0x0000000000000000000000000000000000000003',
    )

    // Module configs like shared-sp1 keep commented-out addresses in the array.
    it('adds and removes them without dropping comments inside the array', () => {
      const model = ConfigModel.fromRawJsonc(`{
        // Top comment
        "name": "shared-test",
        "initialAddresses": [
          "${A}",
          // "${C}",
          "${B}"
        ]
      }`)

      const text = model
        .updateInitialAddresses({ add: [C], remove: [A] })
        .toFileContents()

      expect(text).toInclude('Top comment')
      expect(text).toInclude(`// "${C}"`)
      expect(text).not.toInclude(`"${A}"`)
      expect(text.indexOf(`// "${C}"`)).toBeLessThan(text.indexOf(`"${B}"`))
      expect(text.lastIndexOf(`"${C}"`)).toBeGreaterThan(text.indexOf(`"${B}"`))
    })

    it('leaves the model it was called on unchanged', () => {
      const model = ConfigModel.fromRawJsonc(
        `{ "name": "shared-test", "initialAddresses": ["${A}"] }`,
      )

      model.updateInitialAddresses({ add: [B], remove: [A] })

      expect(model.toFileContents()).toInclude(`"${A}"`)
      expect(model.toFileContents()).not.toInclude(`"${B}"`)
    })

    it('writes the repository format when there are no comments', () => {
      const model = ConfigModel.fromRawJsonc(
        `{ "name": "shared-test", "initialAddresses": ["${A}"] }`,
      )

      expect(
        model.updateInitialAddresses({ add: [], remove: [A] }).toFileContents(),
      ).toEqual(toPrettyJson({ name: 'shared-test', initialAddresses: [] }))
    })
  })
})
