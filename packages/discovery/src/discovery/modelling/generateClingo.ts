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

export function extractModelLpFields(modelTemplate: string): Set<string> {
  const fields = new Set<string>()
  const pattern = /&([a-zA-Z0-9_$.]+)(:raw)?(\|lower)?(\|quote)?(\|orNil)?/g
  const withoutComments = stripClingoComments(modelTemplate)
  for (const match of withoutComments.matchAll(pattern)) {
    const key = match[1]
    if (key !== undefined && !key.startsWith('$.')) {
      fields.add(key)
    }
  }
  return fields
}

function stripClingoComments(source: string): string {
  let out = ''
  let inString = false
  let inBlock = false
  let inLine = false
  for (let i = 0; i < source.length; i++) {
    const ch = source[i]
    const next = source[i + 1]
    if (inBlock) {
      if (ch === '*' && next === '%') {
        inBlock = false
        i++
      }
      continue
    }
    if (inLine) {
      if (ch === '\n') {
        inLine = false
        out += ch
      }
      continue
    }
    if (inString) {
      out += ch
      if (ch === '\\' && next !== undefined) {
        out += next
        i++
      } else if (ch === '"') {
        inString = false
      }
      continue
    }
    if (ch === '"') {
      inString = true
      out += ch
    } else if (ch === '%' && next === '*') {
      inBlock = true
      i++
    } else if (ch === '%') {
      inLine = true
    } else {
      out += ch
    }
  }
  return out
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
