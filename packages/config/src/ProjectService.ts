import type { AssetId, LegacyToken, ProjectId } from '@l2beat/shared-pure'
import { join } from 'path'
import { ProjectDatabase, type ProjectDatabaseOptions } from './ProjectDatabase'
import type { BaseProject } from './types'

type BasicKeys = 'id' | 'slug' | 'name' | 'shortName' | 'addedAt'
type Key = Exclude<keyof BaseProject, BasicKeys>
// Black magic: https://stackoverflow.com/a/78872927
type OptionalToUndefined<T> = { [K in {} & keyof T]: T[K] }
type Simplify<T> = T extends object ? { [K in keyof T]: T[K] } : T

export type Project<K extends Key = never, O extends Key = never> = {
  [P in keyof ProjectFields<K, O>]: Shared<ProjectFields<K, O>[P]>
}
type ProjectFields<K extends Key, O extends Key> = Simplify<
  Pick<Required<BaseProject>, K | BasicKeys> &
    OptionalToUndefined<Pick<BaseProject, O | BasicKeys>>
>

/**
 * Queries can share values, frozen, so TypeScript should reject writes to them.
 * Plain `readonly` arrays would not fit the many functions that take `T[]`.
 * These still do, so a write inside such a function gets past the compiler.
 */
type Shared<T> = T extends string | number | boolean | null | undefined
  ? T
  : T extends (infer U)[]
    ? SharedArray<Shared<U>>
    : T extends object
      ? { readonly [K in keyof T]: Shared<T[K]> }
      : T

// `this: never` makes a method impossible to call, yet plain arrays still fit
interface SharedArray<T> extends Array<T> {
  readonly [index: number]: T
  readonly length: number
  copyWithin(this: never, ...args: Parameters<T[]['copyWithin']>): this
  fill(this: never, ...args: Parameters<T[]['fill']>): this
  pop(this: never): T | undefined
  push(this: never, ...items: T[]): number
  reverse(this: never): T[]
  shift(this: never): T | undefined
  sort(this: never, ...args: Parameters<T[]['sort']>): this
  splice(this: never, ...args: unknown[]): T[]
  unshift(this: never, ...items: T[]): number
}

// we are in build/ProjectService.js and we want build/db.sqlite
const DEFAULT_DB_LOCATION = join(__dirname, 'db.sqlite')

export class ProjectService {
  db: ProjectDatabase

  constructor(
    location = DEFAULT_DB_LOCATION,
    options?: ProjectDatabaseOptions,
  ) {
    this.db = new ProjectDatabase(location, options)
  }

  getProject<K extends Key = never, O extends Key = never>(query: {
    id?: ProjectId
    slug?: string
    select?: K[]
    optional?: O[]
    where?: Key[]
    whereNot?: Key[]
  }): Promise<Project<K, O> | undefined> {
    return new Promise((resolve) => {
      const result = this.db.getProject({
        id: query.id,
        slug: query.slug,
        select: [...(query.select ?? []), ...(query.optional ?? [])],
        whereNotNull: [...(query.select ?? []), ...(query.where ?? [])],
        whereNull: query.whereNot ?? [],
      })
      resolve(result as Project<K, O> | undefined)
    })
  }

  getProjects<K extends Key = never, O extends Key = never>(query: {
    ids?: ProjectId[]
    slugs?: string[]
    select?: K[]
    optional?: O[]
    where?: Key[]
    whereNot?: Key[]
  }): Promise<Project<K, O>[]> {
    return new Promise((resolve) => {
      const result = this.db.getProjects({
        ids: query.ids,
        slugs: query.slugs,
        select: [...(query.select ?? []), ...(query.optional ?? [])],
        whereNotNull: [...(query.select ?? []), ...(query.where ?? [])],
        whereNull: query.whereNot ?? [],
      })
      resolve(result as Project<K, O>[])
    })
  }

  getToken(id: AssetId): Promise<LegacyToken | undefined> {
    return new Promise((resolve) => resolve(this.db.getToken(id)))
  }

  getTokens(): Promise<LegacyToken[]> {
    return new Promise((resolve) => resolve(this.db.getTokens()))
  }
}
