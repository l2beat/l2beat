import path from 'path'
import type { LibraryUnit } from './coverageHistory'
import { LIBRARIES, type Library } from './libraries'
import type { GitRepos } from './scope/GitRepos'

/**
 * Library units whose code no version of the library ever had: a patched
 * copy, or a project's own code at a library's path. Paths alone decide what
 * counts as a library, and the deployer chooses them, so these are worth a
 * look. Only comments and whitespace are ignored.
 */
export function unitsNotUpstream(
  units: Iterable<LibraryUnit>,
  repos: Pick<GitRepos, 'history' | 'read'>,
  libraries: Library[] = LIBRARIES,
): LibraryUnit[] {
  const byLibrary = new Map<string, LibraryUnit[]>()
  for (const unit of units) {
    byLibrary.set(unit.library, [...(byLibrary.get(unit.library) ?? []), unit])
  }
  return [...byLibrary].flatMap(([name, unitsOfLibrary]) => {
    let missing = unitsOfLibrary
    const library = libraries.find((l) => l.name === name)
    for (const repository of library?.repositories ?? []) {
      if (missing.length === 0) break
      const url = `https://github.com/${repository}`
      const files = new Set(missing.flatMap(fileNames))
      const oids = repos
        .history(url)
        .filter((file) => files.has(path.basename(file.path)))
        .map((file) => file.oid)
      const versions = [...repos.read(url, oids).values()].map(normalize)
      missing = missing.filter((unit) => {
        const body = normalize(unit.body)
        return !versions.some((version) => version.includes(body))
      })
    }
    return missing
  })
}

/** Its own files, and the one named after it for code verified flattened. */
function fileNames(unit: LibraryUnit): string[] {
  const files = [...unit.same, ...unit.named].map((file) => path.basename(file))
  return [...files, `${unit.name.replace(/_\d+$/, '')}.sol`]
}

function normalize(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\n]*/g, '')
    .replace(/\s+/g, '')
}
