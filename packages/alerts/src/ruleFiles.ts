import { v } from '@l2beat/validate'
import { readdirSync, readFileSync } from 'fs'
import { join, relative, resolve } from 'path'
import { RuleFile } from './RuleFile'

export const PACKAGE_DIR = resolve(__dirname, '..')
export const REPO_ROOT = resolve(PACKAGE_DIR, '../..')
export const RULES_DIR = join(PACKAGE_DIR, 'rules')
export const DATA_VIEWS_PATH = join(PACKAGE_DIR, 'data-views.json')
export const KIBANA_ONLY_PATH = join(PACKAGE_DIR, 'kibana-only.json')

export interface StoredRule {
  /** Relative to the package, for messages. */
  path: string
  rule: RuleFile
}

export function readRules(): StoredRule[] {
  return readdirSync(RULES_DIR, { recursive: true, encoding: 'utf8' })
    .filter((x) => x.endsWith('.json'))
    .sort()
    .map((x) => {
      const path = relative(PACKAGE_DIR, join(RULES_DIR, x))
      return { path, rule: parseRule(path, readJson(join(PACKAGE_DIR, path))) }
    })
}

/** `path` is only for the error message. */
export function parseRule(path: string, json: unknown): RuleFile {
  const result = RuleFile.safeParse(json)
  if (!result.success) {
    throw new Error(`${path}: ${result.path} ${result.message}`)
  }
  return result.data
}

const DataViews = v.record(v.string(), v.string())
export function readDataViews(): Record<string, string> {
  return DataViews.parse(readJson(DATA_VIEWS_PATH))
}

const KibanaOnly = v.array(
  v.strictObject({ id: v.string(), reason: v.string() }),
)
export function readKibanaOnly(): v.infer<typeof KibanaOnly> {
  return KibanaOnly.parse(readJson(KIBANA_ONLY_PATH))
}

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, 'utf8'))
}

/**
 * Where a new rule goes: `rules/<area>/<what is wrong>.json`, from a name like
 * `[Area] What is wrong`. `[ALERTS-TEST]` marks a trial rule and is no area.
 */
export function defaultRulePath(name: string): string {
  const tags = [...name.matchAll(/\[([^\]]+)\]/g)].map((x) => x[1] ?? '')
  const area = tags.find((x) => x !== 'ALERTS-TEST') ?? 'other'
  const rest = name.replace(/\[[^\]]+\]/g, '')
  return join('rules', slug(area), `${slug(rest)}.json`)
}

function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
