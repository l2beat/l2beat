import type { ContractConfigSchema, FieldConfigSchema } from '@l2beat/discovery'
import { assign, parse, stringify } from 'comment-json'
import { clone } from './cloneWithComments'
import { FieldConfigModel } from './FieldConfigModel'
import { hasCommentsRecursive } from './hasComments'
import { isEmpty, undefinedIfEmpty } from './undefinedIfEmpty'

export class ContractConfigModel {
  private readonly config: ContractConfigSchema
  private readonly fields: Record<string, FieldConfigModel> = {}

  static fromRawJsonc(jsonc: string) {
    const parsed = parse(jsonc) as unknown as ContractConfigSchema
    return new ContractConfigModel(parsed)
  }

  constructor(config: ContractConfigSchema) {
    this.config = clone(config)

    for (const [name, fieldConfig] of Object.entries(config.fields ?? {})) {
      this.fields[name] = new FieldConfigModel(fieldConfig)
    }
  }

  isEmpty() {
    return isEmpty(this.config)
  }

  hasComments(): boolean {
    return hasCommentsRecursive(this.config)
  }

  peek() {
    const cloned = clone(this.config)
    const fields = this.buildFields(this.fields)

    if (fields) {
      assign(cloned.fields, fields)
    }

    return cloned
  }

  diff(other: ContractConfigModel) {
    // Ignore comments?
    return stringify(this.peek()) !== stringify(other.peek())
  }

  toString() {
    return stringify(this.peek(), null, 2)
  }

  hasDefinition(key: string) {
    return this.config[key as keyof ContractConfigSchema] !== undefined
  }

  setIgnoreMethods(methods: string[]) {
    return this.patch({ ignoreMethods: undefinedIfEmpty(methods) })
  }

  setIgnoreRelatives(relatives: string[]) {
    return this.patch({ ignoreRelatives: undefinedIfEmpty(relatives) })
  }

  setIgnoreInWatchMode(methods: string[]) {
    return this.patch({ ignoreInWatchMode: undefinedIfEmpty(methods) })
  }

  setCategory(category: ContractConfigSchema['category']) {
    return this.patch({ category })
  }

  setFieldSeverity(name: string, severity: FieldConfigSchema['severity']) {
    return this.patchField(name, (field) => field.setSeverity(severity))
  }

  setFieldDescription(
    name: string,
    description: FieldConfigSchema['description'],
  ) {
    return this.patchField(name, (field) => field.setDescription(description))
  }

  getFieldDescription(name: string) {
    return this.fields[name]?.description
  }

  getFieldPermissions(name: string) {
    return this.fields[name]?.permissions
  }

  getFieldDependency(name: string) {
    return this.config.dependencies?.[name]
  }

  getFieldMutators(targetField: string): string[] {
    const actors = new Set<string>()
    for (const [actorField, fieldConfig] of Object.entries(this.fields)) {
      for (const perm of fieldConfig.permissions ?? []) {
        if (perm.mutates?.includes(targetField)) {
          actors.add(actorField)
        }
      }
    }
    return [...actors].sort()
  }

  setFieldHandler(name: string, handler: FieldConfigSchema['handler']) {
    return this.patchField(name, (field) => field.setHandler(handler))
  }

  getFieldHandler(name: string) {
    return this.fields[name]?.handler
  }

  getFieldHandlerString(name: string) {
    const handler = this.fields[name]?.handler

    if (handler) {
      return stringify(handler, null, 2)
    }
  }

  getFieldEdit(name: string) {
    return this.fields[name]?.edit
  }

  getFieldEditString(name: string) {
    const edit = this.fields[name]?.edit

    if (edit) {
      return stringify(edit, null, 2)
    }
  }

  setDescription(description: string | undefined) {
    const trimmed = description?.trim()

    return this.patch({
      description: trimmed?.length === 0 ? undefined : trimmed,
    })
  }

  private getField(name: string) {
    if (!this.fields[name]) {
      return new FieldConfigModel({} as FieldConfigSchema)
    }

    return this.fields[name]
  }

  private patch(patch: Partial<ContractConfigSchema>) {
    const newConfig = clone(this.config)
    assign(newConfig, patch)
    return new ContractConfigModel(newConfig)
  }

  private patchField(
    name: string,
    patch: (field: FieldConfigModel) => FieldConfigModel,
  ) {
    const newField = patch(this.getField(name))
    const fields = { ...this.fields, [name]: newField }
    return this.patch({ fields: this.buildFields(fields) })
  }

  private buildFields(
    fields: Record<string, FieldConfigModel>,
  ): Record<string, FieldConfigSchema> | undefined {
    const result: Record<string, FieldConfigSchema> = {}
    for (const [name, fieldConfig] of Object.entries(fields)) {
      if (!fieldConfig.isEmpty()) {
        result[name] = fieldConfig.peek()
      }
    }
    return undefinedIfEmpty(result)
  }

  getFieldSeverity(name: string) {
    return this.fields[name]?.severity
  }

  get ignoreInWatchMode() {
    return this.config.ignoreInWatchMode
  }

  get ignoreMethods() {
    return this.config.ignoreMethods
  }

  get ignoreRelatives() {
    return this.config.ignoreRelatives
  }

  get category() {
    return this.config.category
  }

  get description() {
    return this.config.description
  }

  get dependencies() {
    return this.config.dependencies
  }

  get retirement() {
    return this.config.retirement
  }

  get nonBlockingSafeGuardFor() {
    return this.config.nonBlockingSafeGuardFor
  }
}
