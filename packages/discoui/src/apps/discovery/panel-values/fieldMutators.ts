import type { FieldConfigSchema } from '@l2beat/discovery'

export interface FieldMutator {
  actorField: string
  isFromConfig: boolean
  title: string
}

interface MutatorConfigSource {
  getFieldMutators: (fieldName: string) => string[]
  getFieldPermissions: (
    fieldName: string,
  ) => FieldConfigSchema['permissions'] | undefined
}

interface MutatorTemplateSource {
  getFieldMutators: (fieldName: string) => string[]
}

export function getFieldMutators(
  fieldName: string,
  configModel: MutatorConfigSource,
  templateModel: MutatorTemplateSource,
  toSourceTitle: (
    key: string,
    inConfig: string | undefined,
    inTemplate: string | undefined,
  ) => string,
): FieldMutator[] {
  const inConfig = new Set(configModel.getFieldMutators(fieldName))
  // Discovery replaces a field's template permissions array when config sets
  // `permissions` on that actor field, so ignore template mutators from it.
  const inTemplate = new Set(
    templateModel
      .getFieldMutators(fieldName)
      .filter(
        (actorField) =>
          configModel.getFieldPermissions(actorField) === undefined,
      ),
  )
  const all = [...new Set([...inTemplate, ...inConfig])].sort()
  return all.map((actorField) => ({
    actorField,
    isFromConfig: inConfig.has(actorField),
    title: toSourceTitle(
      'mutated by',
      inConfig.has(actorField) ? actorField : undefined,
      inTemplate.has(actorField) ? actorField : undefined,
    ),
  }))
}
