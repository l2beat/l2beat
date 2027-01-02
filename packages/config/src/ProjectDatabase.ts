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

export interface ProjectDatabaseOptions {
  /**
   * Parse each value once and share it, frozen, between all queries. For
   * long-running readers of a database that never changes. Off by default:
   * callers may then mutate what they get, and nothing stays in memory.
   */
  shareParsedValues?: boolean
}

export class ProjectDatabase {
  private readonly db: DatabaseSync
  private readonly sharedValues: SharedValues | undefined
  private insertProjectStmt: StatementSync | undefined
  private insertTokenStmt: StatementSync | undefined

  constructor(path: string, options?: ProjectDatabaseOptions) {
    this.db = new DatabaseSync(path, { timeout: 1000 })
    if (options?.shareParsedValues) {
      this.sharedValues = new SharedValues(this.db)
    }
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
    return this.selectProjects(query.select, `WHERE ${where.join(' AND ')}`, [
      query.id ?? query.slug,
    ])[0]
  }

  getProjects(query: {
    ids?: string[]
    slugs?: string[]
    select: (keyof BaseProject)[]
    whereNull: (keyof BaseProject)[]
    whereNotNull: (keyof BaseProject)[]
  }): BaseProject[] {
    const where: string[] = []
    const parameters: unknown[] = []
    if (query.ids) {
      parameters.push(...query.ids)
      where.push(`id IN (${query.ids.map((_) => '?').join(', ')})`)
    }
    if (query.slugs) {
      parameters.push(...query.slugs)
      where.push(`id IN (${query.slugs.map((_) => '?').join(', ')})`)
    }
    for (const key of query.whereNull) {
      where.push(`${key} IS NULL`)
    }
    for (const key of query.whereNotNull) {
      where.push(`${key} IS NOT NULL`)
    }
    const whereStr = where.length > 0 ? `WHERE ${where.join(' AND ')}` : ''
    return this.selectProjects(query.select, whereStr, parameters)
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

  private selectProjects(
    select: (keyof BaseProject)[],
    where: string,
    parameters: unknown[],
  ): BaseProject[] {
    const columns = this.sharedValues ? BASIC_KEYS : [...BASIC_KEYS, ...select]
    const rows = this.query(
      `SELECT ${columns.join(', ')} FROM projects ${where}`,
      parameters,
    )
    const projects = rows.map((row) =>
      toBaseProject(row as Record<keyof BaseProject, unknown>),
    )
    if (this.sharedValues) {
      for (const project of projects) {
        for (const key of select) {
          const value = this.sharedValues.get(project.id, key)
          Object.assign(project, { [key]: value })
        }
      }
    }
    return projects
  }

  private query(query: string, values: unknown[] = []): unknown[] {
    return this.db.prepare(query).all(...(values as SQLInputValue[]))
  }
}

class SharedValues {
  private readonly columns = new Map<
    keyof BaseProject,
    { select: StatementSync; values: Map<string, unknown> }
  >()

  constructor(private readonly db: DatabaseSync) {}

  get(id: string, key: keyof BaseProject): unknown {
    let column = this.columns.get(key)
    if (!column) {
      const select = this.db.prepare(`SELECT ${key} FROM projects WHERE id = ?`)
      column = { select, values: new Map() }
      this.columns.set(key, column)
    }
    if (!column.values.has(id)) {
      const row = column.select.get(id) as Record<string, unknown>
      column.values.set(id, deepFreeze(fromSqliteValue(key, row[key])))
    }
    return column.values.get(id)
  }
}

// A shared value that one caller changes is wrong for every later reader, so
// a write has to fail where it happens.
function deepFreeze<T>(value: T): T {
  if (typeof value === 'object' && value !== null) {
    Object.values(value).forEach(deepFreeze)
    Object.freeze(value)
  }
  return value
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
