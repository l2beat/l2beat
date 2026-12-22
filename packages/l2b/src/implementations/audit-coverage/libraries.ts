import type { AuditIndex } from './AuditIndex'
import type { UnitPaths } from './unitPaths'

/**
 * Well-known external libraries, recognised by the path of the file that
 * declares a deployed unit. The path is all that decides: code copied into
 * the project's own tree (`src/vendor/...`) and sources flattened before
 * verification have no such paths and count as the project's own, unless the
 * same code is also declared at a library path, see `libraryOfUnit`. A
 * patched copy at a library path counts as the library; `l2b audit-scope
 * --history` warns about those, see upstreamLibraries.ts.
 */
export interface Library {
  name: string
  /** The project whose own code this is; it never counts as a library there. */
  project?: string
  /** Consecutive path segments, found anywhere in the path. */
  patterns: string[]
  /** The audit dataset's collection with the audits of this library. */
  collection?: string
  /** GitHub repositories whose history holds every version of its code. */
  repositories: string[]
}

export const LIBRARIES: Library[] = [
  {
    name: 'OpenZeppelin',
    patterns: [
      '@openzeppelin/contracts',
      '@openzeppelin/contracts-upgradeable',
      // Folder names are listed one by one: any other ending may be a fork.
      'lib/openzeppelin-contracts',
      'lib/openzeppelin-contracts-v4',
      'lib/openzeppelin-contracts-v5',
      'lib/openzeppelin-contracts-upgradeable',
      'lib/openzeppelin-contracts-upgradeable-v4',
      'lib/openzeppelin-contracts-upgradeable-v5',
    ],
    collection: '_libs/openzeppelin',
    repositories: [
      'OpenZeppelin/openzeppelin-contracts',
      'OpenZeppelin/openzeppelin-contracts-upgradeable',
    ],
  },
  {
    name: 'Solady',
    patterns: ['lib/solady', 'solady/src', '@solady'],
    collection: '_libs/solady',
    repositories: ['Vectorized/solady'],
  },
  {
    name: 'solmate',
    patterns: ['lib/solmate', 'solmate/src', '@rari-capital/solmate'],
    collection: '_libs/solmate',
    repositories: ['transmissions11/solmate'],
  },
  {
    name: 'Safe',
    project: 'safe',
    patterns: [
      'lib/safe-contracts',
      'lib/safe-smart-account',
      '@gnosis.pm/safe-contracts',
      '@safe-global/safe-contracts',
      '@safe-global/safe-smart-account',
    ],
    collection: '_libs/safe',
    repositories: ['safe-fndn/safe-smart-account'],
  },
  {
    name: 'forge-std',
    patterns: ['lib/forge-std'],
    repositories: ['foundry-rs/forge-std'],
  },
]

/**
 * Library collections of the audit dataset whose code still counts as the
 * project's, with the reason. The dataset calls a library whatever many
 * projects reuse, which is wider than code a reader can take for granted.
 */
export const COUNTED_COLLECTIONS: Record<string, string> = {
  '_libs/agora': 'governance contracts, part of how a project is controlled',
  '_libs/eth-infinitism': 'an account abstraction protocol of its own',
  '_libs/op-succinct': 'the proof system of the projects that deploy it',
  '_libs/sp1': 'the proof system of the projects that deploy it',
  '_libs/zk-kit': 'circuit and tree code a privacy protocol relies on',
}

/**
 * Library collections of the dataset nobody has decided on yet: neither the
 * audits of a library above nor listed as counted.
 */
export function undecidedCollections(
  index: Pick<AuditIndex, 'collections'>,
): string[] {
  const linked = new Set(LIBRARIES.map((library) => library.collection))
  return Object.entries(index.collections)
    .filter(([, collection]) => collection.kind === 'library')
    .map(([id]) => id)
    .filter((id) => !linked.has(id) && COUNTED_COLLECTIONS[id] === undefined)
}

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

/**
 * The library a deployed unit belongs to. One library file that declares the
 * very same body is enough: a copy of it elsewhere, in the project's tree or
 * in a source flattened before verification, is then the same code. Where the
 * unit is only found by name, every file has to be a library file, since
 * another file may declare different code under that name.
 */
export function libraryOfUnit(
  paths: Pick<UnitPaths, 'same' | 'named'>,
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
    if (pattern.every((part, i) => segments[start + i] === part)) {
      return true
    }
  }
  return false
}
