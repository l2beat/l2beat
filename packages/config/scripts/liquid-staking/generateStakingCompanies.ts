/**
 * Regenerates `src/liquid-staking/stakingCompanies.json`: the organisations
 * that stake the most ETH outside the protocols whose validators we read.
 *
 * From the Stakalytics attributed validator set (pintail.xyz/staking, CC BY
 * 4.0), each file checked against the hash in its manifest. Only attributions
 * read from a protocol's contracts or from a recorded decision count. Those by
 * a heuristic (graffiti, fee recipients, clustering) are left out, so each
 * organisation's stake is a floor.
 *
 * Run with: pnpm --filter @l2beat/config liquid-staking:companies
 */

import { createHash } from 'crypto'
import { writeFileSync } from 'fs'
import path from 'path'
import { gunzipSync } from 'zlib'
import { type DatasetManifest, summariseCompanies } from './summariseCompanies'

const DATASET = 'https://pintail.xyz/staking/treemap/data/dataset'
const OUTPUT = path.join(
  __dirname,
  '../../src/liquid-staking/stakingCompanies.json',
)

interface Manifest extends DatasetManifest {
  files: { name: string; sha256: string }[]
}

main().catch((e: unknown) => {
  console.error(e)
  process.exitCode = 1
})

async function main() {
  const manifest = (await (await get('manifest.json')).json()) as Manifest
  const validators = gunzipSync(await getFile(manifest, 'validators.csv.gz'))
  const entities = await getFile(manifest, 'entities.csv')
  const snapshot = summariseCompanies(
    manifest,
    validators.toString('utf8'),
    entities.toString('utf8'),
  )
  writeFileSync(OUTPUT, `${JSON.stringify(snapshot, null, 2)}\n`)
  console.log(
    `${snapshot.companies.length} organisations, data to ${manifest.through_time}`,
  )
}

async function getFile(manifest: Manifest, name: string): Promise<Buffer> {
  const expected = manifest.files.find((file) => file.name === name)?.sha256
  if (!expected) throw new Error(`${name} is not in the manifest`)
  const body = Buffer.from(await (await get(name)).arrayBuffer())
  const actual = createHash('sha256').update(body).digest('hex')
  if (actual !== expected) {
    throw new Error(`${name} does not match its manifest hash`)
  }
  return body
}

async function get(name: string): Promise<Response> {
  const res = await fetch(`${DATASET}/${name}`)
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`)
  return res
}
