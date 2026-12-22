import { unitIdOf } from './coverFlat'
import type { DeployedDeclarations } from './deployedSource'
import { splitSource } from './splitSource'

/** Where the verified sources declare a deployed unit. */
export interface UnitPaths {
  /** The unit as the verified source writes it, see `asDeclared`. */
  body: string
  /** Files whose declaration is the unit itself, body for body. */
  same: string[]
  /** Files that declare the unit's name where none declares its body. */
  named: string[]
}

/**
 * Adds the files that declare each unit of a flat source to `paths`, by unit
 * id. Two addresses can verify the same flat source from different files, so
 * the files of every call add up.
 */
export function addUnitPaths(
  paths: Map<string, UnitPaths>,
  flat: string,
  declarations: DeployedDeclarations,
): void {
  for (const [name, { body: flatBody }] of splitSource(flat).declarations) {
    const id = unitIdOf(flatBody)
    const body = asDeclared(flatBody, declarations)
    const named = declarations.get(asDeclared(name, declarations)) ?? []
    const same = named.filter((declared) => declared.body === body)
    const known = paths.get(id) ?? { body, same: [], named: [] }
    const group = same.length > 0 ? known.same : known.named
    for (const { path } of same.length > 0 ? same : named) {
      if (!group.includes(path)) group.push(path)
    }
    paths.set(id, known)
  }
}

/**
 * Undoes the flattener's renames: where several files declare a name, it
 * calls the second one `Name_1`, the third `Name_2`, wherever they are used.
 */
function asDeclared(text: string, declarations: DeployedDeclarations): string {
  return text.replace(/\b(\w+)_\d+\b/g, (renamed, name: string) =>
    !declarations.has(renamed) && declarations.has(name) ? name : renamed,
  )
}
