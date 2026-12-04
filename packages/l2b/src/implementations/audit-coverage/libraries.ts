/**
 * Well-known external libraries, recognised by the path of the file that
 * declares a deployed unit. The path is all that is checked: the code is not
 * compared with the library's releases, so a patched copy kept at a library
 * path counts as the library too. Code copied into the project's own tree
 * (`src/vendor/...`) and sources flattened before verification have no such
 * paths: they count as the project's own unless the same code is also
 * declared at a library path, see `libraryOfUnit`.
 */
export interface Library {
  name: string
  /** The project whose own code this is; it never counts as a library there. */
  project?: string
  /**
   * Consecutive path segments, found anywhere in the path. A trailing `*`
   * on the last segment accepts any ending of it.
   */
  patterns: string[]
}

export const LIBRARIES: Library[] = [
  {
    name: 'OpenZeppelin',
    patterns: [
      '@openzeppelin/contracts',
      '@openzeppelin/contracts-upgradeable',
      'lib/openzeppelin-contracts*',
    ],
  },
  { name: 'Solady', patterns: ['lib/solady'] },
  { name: 'solmate', patterns: ['lib/solmate', '@rari-capital/solmate'] },
  { name: 'Safe', project: 'safe', patterns: ['lib/safe-contracts'] },
  { name: 'forge-std', patterns: ['lib/forge-std'] },
]

/** The library a source file belongs to, by its path alone. */
export function libraryOfPath(
  path: string,
  project: string,
  libraries: Library[] = LIBRARIES,
): string | undefined {
  const segments = path.split('/').filter((segment) => segment !== '')
  return libraries.find(
    (library) =>
      library.project !== project &&
      library.patterns.some((pattern) => matches(segments, pattern.split('/'))),
  )?.name
}

/** The files of the verified sources that declare a deployed unit. */
export interface UnitPaths {
  /** Files whose declaration is the unit itself, body for body. */
  same: string[]
  /** Files that declare the unit's name where none declares its body. */
  named: string[]
}

/**
 * The library a deployed unit belongs to. One library file that declares the
 * very same body is enough: a copy of it elsewhere, in the project's tree or
 * in a source flattened before verification, is then the same code. Where the
 * unit is only found by name, every file has to be a library file, since
 * another file may declare different code under that name.
 */
export function libraryOfUnit(
  paths: UnitPaths,
  project: string,
  libraries: Library[] = LIBRARIES,
): string | undefined {
  const of = (path: string) => libraryOfPath(path, project, libraries)
  const same = paths.same.map(of).find((name) => name !== undefined)
  if (same !== undefined) return same
  const names = [...paths.same, ...paths.named].map(of)
  return names.every((name) => name !== undefined) ? names[0] : undefined
}

function matches(segments: string[], pattern: string[]): boolean {
  for (let start = 0; start + pattern.length <= segments.length; start++) {
    if (pattern.every((part, i) => matchesSegment(segments[start + i], part))) {
      return true
    }
  }
  return false
}

function matchesSegment(segment: string | undefined, part: string): boolean {
  if (segment === undefined) return false
  return part.endsWith('*')
    ? segment.startsWith(part.slice(0, -1))
    : segment === part
}
