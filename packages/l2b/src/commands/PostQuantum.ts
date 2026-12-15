import type {
  PostQuantumActionKind,
  ProjectPostQuantumContract,
} from '@l2beat/config'
import {
  getPostQuantumPatchPath,
  loadPostQuantumInfo,
} from '@l2beat/config/build/postQuantum/loadPostQuantumInfo'
import { getDiscoveryPaths } from '@l2beat/discovery'
import { assert } from '@l2beat/shared-pure'
import { command, positional, string } from 'cmd-ts'
import { existsSync, writeFileSync } from 'fs'
import { join } from 'path'

export const PostQuantum = command({
  name: 'pq',
  description:
    'Lists the contracts of a project that rely on cryptography which is not post-quantum secure, as the post-quantum dashboard shows them. Creates an empty pq.json for the project if it has none. Rebuild packages/config first.',
  args: {
    project: positional({ type: string, displayName: 'project' }),
  },
  handler: ({ project }) => {
    const discovered = join(
      getDiscoveryPaths().discovery,
      project,
      'discovered.json',
    )
    if (!existsSync(discovered)) {
      console.log(`${project} has no discovered.json`)
      return
    }
    const path = getPostQuantumPatchPath(project)
    if (!existsSync(path)) {
      writeFileSync(path, '{\n  "exclude": [],\n  "include": []\n}\n')
      console.log(`Created ${path}\n`)
    }
    const info = loadPostQuantumInfo(project)
    assert(info !== undefined, `${path} was not read`)

    const byKind: Record<PostQuantumActionKind, ProjectPostQuantumContract[]> =
      {
        userMigration: [],
        protocolUpgrade: [],
        signerMigration: [],
        unknown: [],
      }
    for (const contract of info.contracts) {
      byKind[contract.kind].push(contract)
    }
    for (const [kind, contracts] of Object.entries(byKind)) {
      console.log(`${kind} (${contracts.length})`)
      for (const contract of contracts) {
        console.log(
          `  ${contract.address} ${contract.name} [${contract.primitives.join(', ')}]`,
        )
        for (const line of describe(contract)) {
          console.log(`    ${line}`)
        }
      }
    }
    if (info.hasIncompletePrecompileScan) {
      console.log(
        'The precompile scan is incomplete for some contract, so this list may miss some.',
      )
    }
    if (info.sinceTimestamp !== undefined) {
      console.log(`since ${info.sinceTimestamp}`)
    }
    if (info.migratedAt !== undefined) {
      console.log(`migrated at ${info.migratedAt}`)
    }
  },
})

/** The evidence behind the kind, so a reviewer can check it in discovery. */
function describe(contract: ProjectPostQuantumContract): string[] {
  switch (contract.kind) {
    case 'userMigration':
      return [`blocked by ${contract.blockedBy.join(', ')}`]
    case 'protocolUpgrade':
      return contract.replacedVia.map(
        (path) =>
          `${path.field === undefined ? 'upgrade' : `set ${path.field} in`} ${path.parentName} (${path.parentAddress}) by ${path.actors.join(', ')}`,
      )
    case 'signerMigration':
      return [contract.actorType]
    case 'unknown':
      return contract.unknownReasons
  }
}
