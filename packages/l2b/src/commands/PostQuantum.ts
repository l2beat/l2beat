import {
  getPostQuantumPath,
  loadPostQuantumInfo,
} from '@l2beat/config/build/postQuantum/loadPostQuantumInfo'
import { command, positional, string } from 'cmd-ts'
import { existsSync, writeFileSync } from 'fs'

export const PostQuantum = command({
  name: 'pq',
  description:
    'Lists the contracts of a project that rely on cryptography which is not post-quantum secure, as the post-quantum dashboard shows them. Creates an empty pq.json for the project if it has none. Rebuild packages/config first.',
  args: {
    project: positional({ type: string, displayName: 'project' }),
  },
  handler: ({ project }) => {
    const path = getPostQuantumPath(project)
    if (!existsSync(path)) {
      writeFileSync(path, '{\n  "exclude": [],\n  "include": []\n}\n')
      console.log(`Created ${path}\n`)
    }
    const info = loadPostQuantumInfo(project)
    if (info === undefined) return

    const kinds = [
      'userMigration',
      'protocolUpgrade',
      'signerMigration',
      'unknown',
    ] as const
    for (const kind of kinds) {
      const contracts = info.contracts.filter((c) => c.kind === kind)
      console.log(`${kind} (${contracts.length})`)
      for (const contract of contracts) {
        console.log(
          `  ${contract.address} ${contract.name} [${contract.primitives.join(', ')}]`,
        )
      }
    }
    if (info.migratedAt !== undefined) {
      console.log(`migrated at ${info.migratedAt}`)
    }
  },
})
