import type {
  PostQuantumActionKind,
  ProjectPostQuantumContract,
} from '@l2beat/config'
import {
  getPostQuantumPatchPath,
  previewPostQuantumInfo,
} from '@l2beat/config/build/postQuantum/loadPostQuantumInfo'
import { getDiscoveryPaths } from '@l2beat/discovery'
import { boolean, command, flag, positional, string } from 'cmd-ts'
import { existsSync, writeFileSync } from 'fs'
import { join } from 'path'

export const PostQuantum = command({
  name: 'pq',
  description:
    'Lists the contracts of a project that rely on cryptography which is not post-quantum secure, as the post-quantum dashboard shows them, or would with an empty pq.json. Changes nothing unless --init is given. Rebuild packages/config first.',
  args: {
    project: positional({ type: string, displayName: 'project' }),
    init: flag({
      type: boolean,
      long: 'init',
      description:
        'Create an empty pq.json for a project that has none. The file marks the project as reviewed and puts it on the dashboard.',
    }),
  },
  handler: ({ project, init }) => {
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
      if (init) {
        writeFileSync(path, '{\n  "exclude": [],\n  "include": []\n}\n')
        console.log(`Created ${path}\n`)
      } else {
        // The file alone marks a project as reviewed, so looking must not create it
        console.log(
          `${project} has no pq.json: it is not reviewed and not on the dashboard. This is what an empty one would list. Run with --init to create it.\n`,
        )
      }
    }
    const info = previewPostQuantumInfo(project)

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
      return contract.replacedVia.map((path) => {
        const action =
          path.field !== undefined
            ? `set ${path.field} in`
            : contract.mutability === 'replaceable' &&
                path.parentAddress === contract.address
              ? 'retire'
              : 'upgrade'
        return `${action} ${path.parentName} (${path.parentAddress}) by ${path.actors.join(', ')}`
      })
    case 'signerMigration':
      return [contract.actorType]
    case 'unknown':
      return contract.unknownReasons
  }
}
