import {
  DatabaseSync,
  type SQLInputValue,
  type StatementSync,
} from 'node:sqlite'
import {
  type AssetId,
  assertUnreachable,
  type LegacyToken,
} from '@l2beat/shared-pure'
import type { BaseProject } from './types'

type SqliteType =
  | 'TEXT PRIMARY KEY'
  | 'TEXT'
  | 'TEXT NOT NULL'
  | 'INTEGER'
  | 'INTEGER NOT NULL'
  | 'BOOLEAN'
type Schema<T> = {
  [K in keyof T]-?: SqliteType
}

const BASIC_KEYS = ['id', 'slug', 'name', 'shortName', 'addedAt']

const schema = {
  id: 'TEXT PRIMARY KEY',
  slug: 'TEXT NOT NULL',
  name: 'TEXT NOT NULL',
  shortName: 'TEXT',
  aliases: 'TEXT',
  addedAt: 'INTEGER NOT NULL',

  statuses: 'TEXT',
  display: 'TEXT',
  colors: 'TEXT',
  milestones: 'TEXT',
  chainConfig: 'TEXT',
  escrows: 'TEXT',

  bridgeInfo: 'TEXT',
  bridgeRisks: 'TEXT',
  bridgeTechnology: 'TEXT',

  scalingInfo: 'TEXT',
  scalingStage: 'TEXT',
  scalingRisks: 'TEXT',
  scalingDa: 'TEXT',
  scalingTechnology: 'TEXT',

  daLayer: 'TEXT',
  daBridge: 'TEXT',
  customDa: 'TEXT',

  zkCatalogInfo: 'TEXT',

  interopConfig: 'TEXT',
  privacyInfo: 'TEXT',
  defiInfo: 'TEXT',
  liquidStaking: 'TEXT',
  externalDependencies: 'TEXT',

  crops: 'TEXT',
  garden: 'TEXT',

  tvsInfo: 'TEXT',
  tvsConfig: 'TEXT',
  tvsTokenAddresses: 'TEXT',
  activityConfig: 'TEXT',
  livenessInfo: 'TEXT',
  livenessConfig: 'TEXT',
  costsInfo: 'TEXT',
  trackedTxsConfig: 'TEXT',
  daTrackingConfig: 'TEXT',
  ecosystemInfo: 'TEXT',

  permissions: 'TEXT',
  contracts: 'TEXT',
  discoveryInfo: 'TEXT',
  discoveryUpdates: 'TEXT',
  ossificationHistory: 'TEXT',
  auditCoverage: 'TEXT',
  auditScope: 'TEXT',
  auditPerimeter: 'TEXT',
  postQuantum: 'TEXT',
  versions: 'TEXT',

  archivedAt: 'INTEGER',
  hasTestnet: 'BOOLEAN',
} satisfies Schema<BaseProject>

const BASIC_KEY_SET = new Set<string>(BASIC_KEYS)
const SCHEMA_KEYS = Object.keys(schema) as (keyof BaseProject)[]
const SCHEMA_COLUMN_KINDS = SCHEMA_KEYS.map((key) => {
  if (BASIC_KEY_SET.has(key)) {
    return 'basic' as const
  }
  const type = schema[key]
  switch (type) {
    case 'TEXT PRIMARY KEY':
    case 'TEXT':
    case 'TEXT NOT NULL':
      return 'json' as const
    case 'INTEGER':
    case 'INTEGER NOT NULL':
    case 'BOOLEAN':
      return 'number' as const
    default:
      assertUnreachable(type)
  }
})
const INSERT_PROJECT_SQL = `INSERT INTO projects(${SCHEMA_KEYS.join(', ')}) VALUES(${SCHEMA_KEYS.map(() => '?').join(', ')})`
const INSERT_TOKEN_SQL = 'INSERT INTO tokens(id, data) VALUES(?, ?)'

export class ProjectDatabase {
  private readonly db: DatabaseSync
  private insertProjectStmt: StatementSync | undefined
  private insertTokenStmt: StatementSync | undefined

  constructor(path: string) {
    this.db = new DatabaseSync(path, { timeout: 1000 })
  }

  init() {
    this.db.exec('PRAGMA synchronous = OFF; PRAGMA journal_mode = MEMORY;')
    const entries = Object.entries(schema)
      .map(([name, type]) => `${name} ${type}`)
      .join(',\n')
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS projects (
        ${entries}
      )`)
    this.db.exec('CREATE INDEX projects_slug ON projects(slug)')
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS tokens (
        id TEXT PRIMARY KEY,
        data TEXT NOT NULL
      )`)
  }

  transaction<T>(callback: () => T): T {
    this.db.exec('BEGIN TRANSACTION')
    try {
      const result = callback()
      this.db.exec('COMMIT')
      return result
    } catch (error) {
      this.db.exec('ROLLBACK')
      throw error
    }
  }

  saveProject(project: BaseProject) {
    this.insertProjectStmt ??= this.db.prepare(INSERT_PROJECT_SQL)
    const values = new Array<SQLInputValue>(SCHEMA_KEYS.length)
    for (let i = 0; i < SCHEMA_KEYS.length; i++) {
      const key = SCHEMA_KEYS[i]
      const kind = SCHEMA_COLUMN_KINDS[i]
      if (kind === 'basic') {
        values[i] = (project[key] ?? null) as SQLInputValue
      } else if (kind === 'json') {
        const value = project[key]
        values[i] = value !== undefined ? JSON.stringify(value) : null
      } else {
        const value = project[key]
        values[i] = value !== undefined ? Number(value) : null
      }
    }
    this.insertProjectStmt.run(...values)
  }

  getProject(query: {
    id?: string
    slug?: string
    select: (keyof BaseProject)[]
    whereNull: (keyof BaseProject)[]
    whereNotNull: (keyof BaseProject)[]
  }): BaseProject | undefined {
    const select = [...BASIC_KEYS, ...query.select]
    const where: string[] = []
    if (query.id !== undefined) {
      where.push('id = ?')
    } else if (query.slug !== undefined) {
      where.push('slug = ?')
    } else {
      throw new Error('Please provide id or slug')
    }
    for (const key of query.whereNull) {
      where.push(`${key} IS NULL`)
    }
    for (const key of query.whereNotNull) {
      where.push(`${key} IS NOT NULL`)
    }
    const rows = this.query(
      `SELECT ${select.join(', ')} FROM projects WHERE ${where.join(' AND ')}`,
      [query.id ?? query.slug],
    )
    const row = rows[0]
    if (row) {
      return toBaseProject(row as Record<keyof BaseProject, unknown>)
    }
  }

  getProjects(query: {
    ids?: string[]
    slugs?: string[]
    select: (keyof BaseProject)[]
    whereNull: (keyof BaseProject)[]
    whereNotNull: (keyof BaseProject)[]
  }): BaseProject[] {
    const select = [...BASIC_KEYS, ...query.select]
    const where: string[] = []
    const parameters: unknown[] = []
    if (query.ids) {
      parameters.push(...query.ids)
      where.push(`id IN (${query.ids.map((_) => '?').join(', ')})`)
    }
    if (query.slugs) {
      parameters.push(...query.slugs)
      where.push(`slug IN (${query.slugs.map((_) => '?').join(', ')})`)
    }
    for (const key of query.whereNull) {
      where.push(`${key} IS NULL`)
    }
    for (const key of query.whereNotNull) {
      where.push(`${key} IS NOT NULL`)
    }
    const whereStr = where.length > 0 ? `WHERE ${where.join(' AND ')}` : ''
    const rows = this.query(
      `SELECT ${select.join(', ')} FROM projects ${whereStr}`,
      parameters,
    )
    return rows.map((row) =>
      toBaseProject(row as Record<keyof BaseProject, unknown>),
    )
  }

  saveToken(token: LegacyToken) {
    this.insertTokenStmt ??= this.db.prepare(INSERT_TOKEN_SQL)
    this.insertTokenStmt.run(token.id, JSON.stringify(token))
  }

  getToken(id: AssetId): LegacyToken | undefined {
    const rows = this.query('SELECT data FROM tokens WHERE id = ?', [id])
    const row = rows[0]
    if (row) {
      return JSON.parse((row as { data: string }).data) as LegacyToken
    }
  }

  getTokens(): LegacyToken[] {
    const rows = this.query('SELECT data FROM tokens')
    return rows.map(
      (row): LegacyToken => JSON.parse((row as { data: string }).data),
    )
  }

  private query(query: string, values: unknown[] = []): unknown[] {
    return this.db.prepare(query).all(...(values as SQLInputValue[]))
  }
}

function fromSqliteValue(key: keyof BaseProject, value: unknown): unknown {
  if (BASIC_KEY_SET.has(key)) {
    return value ?? undefined
  }
  const type = schema[key]
  switch (type) {
    case 'TEXT':
      return value !== null ? JSON.parse(value as string) : undefined
    case 'BOOLEAN':
      return value !== null ? Boolean(value) : undefined
    case 'INTEGER':
      return value !== null ? Number(value) : undefined
    case 'TEXT PRIMARY KEY':
    case 'TEXT NOT NULL':
    case 'INTEGER NOT NULL':
      throw new Error('Invalid type')
    default:
      assertUnreachable(type)
  }
}

function toBaseProject(row: Record<keyof BaseProject, unknown>): BaseProject {
  const project: Record<string, unknown> = {}
  let key: keyof BaseProject
  for (key in row) {
    project[key] = fromSqliteValue(key, row[key])
  }
  return project as unknown as BaseProject
}
