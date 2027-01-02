import { assertUnreachable } from '@l2beat/shared-pure'
import type { v } from '@l2beat/validate'
import { readdirSync, readFileSync } from 'fs'
import matter from 'gray-matter'
import path from 'path'

import { env } from '~/env'
import { startsWithLetterOrNumber } from '~/utils/startsWithLetterOrNumber'
import { collections } from './collections'
import type { DeepReadonly } from './defineCollections'

type Collection = typeof collections
type CollectionKey = keyof Collection

type DataCollectionKey = {
  [K in CollectionKey]: Collection[K]['type'] extends 'data' ? K : never
}[CollectionKey]
type ContentCollectionKey = {
  [K in CollectionKey]: Collection[K]['type'] extends 'content' ? K : never
}[keyof Collection]

interface DataCollectionEntry<T extends CollectionKey> {
  readonly id: string
  readonly data: DeepReadonly<v.infer<Collection[T]['schema']>>
}
interface ContentCollectionEntry<T extends CollectionKey> {
  readonly id: string
  readonly data: DeepReadonly<v.infer<Collection[T]['schema']>>
  readonly content: string
  readonly excerpt: string | undefined
  readonly readTimeInMinutes: number
}
export type CollectionEntry<T extends CollectionKey> =
  T extends DataCollectionKey
    ? DataCollectionEntry<T>
    : ContentCollectionEntry<T>

interface ContentReader {
  getCollection<T extends CollectionKey>(key: T): readonly CollectionEntry<T>[]
  getCollectionEntry<T extends CollectionKey>(
    key: T,
    id: string,
  ): CollectionEntry<T> | undefined
}

const DIR_PATH = path.join('.', 'src', 'content')

export const { getCollection, getCollectionEntry } = createContentReader(
  env.NODE_ENV === 'production',
)

/**
 * In production the files never change while the process runs, so each one is
 * read and parsed once, and every caller shares the result. Otherwise they are
 * read on every call, so that edits show up without a restart.
 */
export function createContentReader(isProduction: boolean): ContentReader {
  const idsByCollection = new Map<CollectionKey, ReadonlySet<string>>()
  const entries = new Map<string, CollectionEntry<CollectionKey>>()

  function getCollection<T extends CollectionKey>(
    key: T,
  ): readonly CollectionEntry<T>[] {
    return Array.from(getIds(key), (id) => getEntry(key, id))
  }

  function getCollectionEntry<T extends CollectionKey>(
    key: T,
    id: string,
  ): CollectionEntry<T> | undefined {
    try {
      // Ids come from URLs. Only names of real files get further, so made-up
      // ones can neither fill the cache nor point outside the collection.
      return getIds(key).has(id) ? getEntry(key, id) : undefined
    } catch {
      return undefined
    }
  }

  function getIds(key: CollectionKey): ReadonlySet<string> {
    const ids = idsByCollection.get(key) ?? readIds(key)
    if (isProduction) {
      idsByCollection.set(key, ids)
    }
    return ids
  }

  function getEntry<T extends CollectionKey>(
    key: T,
    id: string,
  ): CollectionEntry<T> {
    const cacheKey = `${key}/${id}`
    const entry = entries.get(cacheKey) ?? readEntry(key, id)
    if (isProduction) {
      entries.set(cacheKey, entry)
    }
    return entry as CollectionEntry<T>
  }

  return { getCollection, getCollectionEntry }
}

function readIds(key: CollectionKey): ReadonlySet<string> {
  const { extension } = collections[key]
  const fileNames = readdirSync(path.join(process.cwd(), DIR_PATH, key))

  return new Set(
    fileNames
      .filter((fileName) => fileName.endsWith(extension))
      .map((fileName) => fileName.replace(`.${extension}`, '')),
  )
}

function readEntry(
  key: CollectionKey,
  id: string,
): CollectionEntry<CollectionKey> {
  const collection = collections[key]

  switch (collection.type) {
    case 'data':
      return readDataCollectionEntry(key as DataCollectionKey, id)
    case 'content':
      return readContentCollectionEntry(key as ContentCollectionKey, id)
    default:
      assertUnreachable(collection)
  }
}

function readDataCollectionEntry(
  key: DataCollectionKey,
  id: string,
): DataCollectionEntry<DataCollectionKey> {
  const contentEntry = collections[key]
  const base = path.join(process.cwd(), DIR_PATH, key)
  const filePath = path.join(base, `${id}.${contentEntry.extension}`)
  if (!filePath.startsWith(base)) {
    throw new Error('Invalid file path')
  }
  const file = readFileSync(filePath)

  const json: unknown = JSON.parse(file.toString())
  const data = contentEntry.schema.parse(json)

  return {
    id,
    data,
  }
}

function readContentCollectionEntry(
  key: ContentCollectionKey,
  id: string,
): ContentCollectionEntry<ContentCollectionKey> {
  const contentEntry = collections[key]
  const base = path.join(process.cwd(), DIR_PATH, key)
  const filePath = path.join(base, `${id}.${contentEntry.extension}`)
  if (!filePath.startsWith(base)) {
    throw new Error('Invalid file path')
  }
  const file = readFileSync(filePath)

  const parsedFile = matter(file.toString())

  const data = contentEntry.schema.parse(parsedFile.data)
  const excerpt = getExcerpt(parsedFile.content)

  const readTimeInMinutes = getReadTimeInMinutes(parsedFile.content)

  return {
    id,
    data,
    content: parsedFile.content,
    excerpt,
    readTimeInMinutes,
  }
}

function getExcerpt(content: string) {
  const lines = content.split('\n')
  const line = lines.find((line) => startsWithLetterOrNumber(line))
  if (!line) {
    return undefined
  }
  return line
}

const AVERAGE_WORDS_PER_MINUTE = 183

function getReadTimeInMinutes(content: string) {
  const words = content
    .split('\n')
    .join(' ')
    .split(' ')
    .filter((word) => word !== '')
  return Math.max(5, Math.round(words.length / AVERAGE_WORDS_PER_MINUTE))
}
