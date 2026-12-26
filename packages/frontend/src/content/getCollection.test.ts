import { expect } from 'earl'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import path from 'path'
import { type CollectionEntry, createContentReader } from './getCollection'

// Method: a throwaway working directory with its own src/content, whose files
// are edited between reads. What a second read returns shows whether it came
// from disk or from memory.
describe(createContentReader.name, () => {
  const originalDirectory = process.cwd()
  let directory: string

  beforeEach(() => {
    directory = mkdtempSync(path.join(tmpdir(), 'content-'))
    mkdirSync(path.join(directory, 'src/content/authors'), { recursive: true })
    process.chdir(directory)
    writeAuthor('alice', 'Alice')
    writeAuthor('bob', 'Bob')
  })

  afterEach(() => {
    process.chdir(originalDirectory)
    rmSync(directory, { recursive: true })
  })

  // Why: reading on every page render blocked all other requests meanwhile.
  it('reads each file once in production', () => {
    const { getCollection, getCollectionEntry } = createContentReader(true)
    const before = byId(getCollection('authors'))

    writeAuthor('alice', 'Edited')
    writeAuthor('carol', 'Carol')

    expect(byId(getCollection('authors'))).toEqual(before)
    expect(getCollectionEntry('authors', 'alice') === before[0]).toEqual(true)
  })

  // Why: writers check their edits in a running dev server.
  it('shows edited and added files outside production', () => {
    const { getCollection, getCollectionEntry } = createContentReader(false)
    getCollection('authors')

    writeAuthor('alice', 'Edited')
    writeAuthor('carol', 'Carol')

    expect(
      byId(getCollection('authors')).map((author) => author.data.firstName),
    ).toEqual(['Edited', 'Bob', 'Carol'])
    expect(getCollectionEntry('authors', 'alice')?.data.firstName).toEqual(
      'Edited',
    )
  })

  // Why: ids come from URLs. `x/../alice` does lead to a real file, so if it
  // were accepted, endless spellings of it could fill the memory.
  for (const isProduction of [true, false]) {
    it(`accepts only exact file names as ids (production: ${isProduction})`, () => {
      writeFileSync('src/content/secret.json', authorJson('Secret'))
      const { getCollectionEntry } = createContentReader(isProduction)

      for (const id of ['made-up', 'x/../alice', './alice', '../secret', '']) {
        expect(getCollectionEntry('authors', id)).toEqual(undefined)
      }
      expect(getCollectionEntry('authors', 'alice')?.id).toEqual('alice')
    })
  }

  // Why: one failed read must not hide a page until the next restart, nor take
  // the rest of its collection down.
  it('retries a file that failed, and still serves the others', () => {
    writeFileSync('src/content/authors/alice.json', '{')
    const { getCollection, getCollectionEntry } = createContentReader(true)

    expect(getCollectionEntry('authors', 'alice')).toEqual(undefined)
    expect(() => getCollection('authors')).toThrow()
    expect(getCollectionEntry('authors', 'bob')?.data.firstName).toEqual('Bob')

    writeAuthor('alice', 'Alice')
    expect(
      byId(getCollection('authors')).map((author) => author.data.firstName),
    ).toEqual(['Alice', 'Bob'])
  })
})

/** The file system decides the order of a collection, and Linux does not sort. */
function byId(authors: readonly CollectionEntry<'authors'>[]) {
  return authors.toSorted((a, b) => a.id.localeCompare(b.id))
}

function writeAuthor(id: string, firstName: string) {
  writeFileSync(`src/content/authors/${id}.json`, authorJson(firstName))
}

function authorJson(firstName: string) {
  return JSON.stringify({ firstName, lastName: 'Smith' })
}
