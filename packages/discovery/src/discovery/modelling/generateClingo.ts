import { assert } from '@l2beat/shared-pure'
import { existsSync, readFileSync } from 'fs'
import { join } from 'path'
import type { TemplateService } from '../analysis/TemplateService'
import type { ConfigReader } from '../config/ConfigReader'
import {
  ContractPermission,
  type PermissionsConfig,
} from '../config/PermissionConfig'
import { mergePermissionContract } from '../config/permissionUtils'
import type { StructureEntry } from '../output/types'
import type { DescriptionTable } from './DescriptionTable'
import { interpolateModelTemplate } from './interpolate'
import {
  buildPermissionsModel,
  contractValuesForInterpolation,
} from './relations'

export function generateClingoFromPermissionsConfig(
  entry: StructureEntry,
  permissionsConfig: PermissionsConfig,
  templateService: TemplateService,
  addressToNameMap: Record<string, string>,
  descriptions: DescriptionTable,
) {
  const permissionTemplate =
    entry.template !== undefined
      ? templateService.loadContractPermissionTemplate(entry.template)
      : ContractPermission.parse({})
  const permissionOverride =
    permissionsConfig.overrides?.[entry.address.toString()] ??
    ContractPermission.parse({})
  const mergedPermissionsConfig = mergePermissionContract(
    permissionTemplate,
    permissionOverride,
  )
  const modelTemplate = entry.template
    ? templateService.loadClingoModelTemplate(entry.template)
    : undefined
  const modelLpFields =
    modelTemplate !== undefined
      ? extractModelLpFields(modelTemplate)
      : undefined

  return buildPermissionsModel(
    mergedPermissionsConfig,
    entry,
    addressToNameMap,
    descriptions,
    modelLpFields,
  )
}

// The fields a template's model.lp reads through `&field` placeholders. Such a
// field is modelled by the template's own rules even without a permission
// annotation. A placeholder inside a comment reads nothing.
export function extractModelLpFields(modelTemplate: string): Set<string> {
  const fields = new Set<string>()
  const placeholder = /&([a-zA-Z0-9_$.]+)/g
  for (const match of stripClingoComments(modelTemplate).matchAll(
    placeholder,
  )) {
    const field = match[1]
    assert(field !== undefined)
    if (!field.startsWith('$.')) {
      fields.add(field)
    }
  }
  return fields
}

function stripClingoComments(source: string): string {
  let result = ''
  let state: 'code' | 'string' | 'lineComment' | 'blockComment' = 'code'
  for (let i = 0; i < source.length; i++) {
    const character = source[i]
    const next = source[i + 1]
    if (state === 'blockComment') {
      if (character === '*' && next === '%') {
        state = 'code'
        i++
      }
    } else if (state === 'lineComment') {
      if (character === '\n') {
        state = 'code'
        result += character
      }
    } else if (state === 'string') {
      result += character
      if (character === '\\' && next !== undefined) {
        result += next
        i++
      } else if (character === '"') {
        state = 'code'
      }
    } else if (character === '"') {
      state = 'string'
      result += character
    } else if (character === '%' && next === '*') {
      state = 'blockComment'
      i++
    } else if (character === '%') {
      state = 'lineComment'
    } else {
      result += character
    }
  }
  return result
}

export function generateClingoFromModelLp(
  entry: StructureEntry,
  templateService: TemplateService,
  addressToNameMap: Record<string, string>,
): string {
  const modelTemplate = entry.template
    ? templateService.loadClingoModelTemplate(entry.template)
    : undefined
  if (modelTemplate) {
    const values = contractValuesForInterpolation(entry, undefined)
    const interpolated = interpolateModelTemplate(
      modelTemplate,
      values,
      addressToNameMap,
    )
    return interpolated
  }
  return ''
}

export function getProjectSpecificModelLp(
  project: string,
  configReader: ConfigReader,
): string | undefined {
  const projectPath = configReader.getProjectPath(project)
  const projectModelLpPath = join(projectPath, 'model.lp')
  return existsSync(projectModelLpPath)
    ? readFileSync(projectModelLpPath, 'utf8')
    : undefined
}
