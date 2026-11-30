import { cpSync, mkdirSync, rmSync, writeFileSync } from 'fs'
import { dirname, join, resolve } from 'path'
import { generateCropsApiFiles } from './generateCropsApiFiles'
import { loadGeneratorInput } from './loadGeneratorInput'
import { buildOpenApiDocument } from './openapi'
import { SCALAR_OUT_FILE, SCALAR_SOURCE_FILE } from './scalar'

const OUT_DIR = resolve(__dirname, '../out')
const STATIC_DIR = resolve(__dirname, '../static')

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

async function main() {
  const input = await loadGeneratorInput()
  const files = generateCropsApiFiles(input)

  rmSync(OUT_DIR, { recursive: true, force: true })
  for (const file of files) {
    writeJson(file.path, file.body)
  }
  writeJson('v1/openapi.json', buildOpenApiDocument(input.attestations))
  cpSync(STATIC_DIR, OUT_DIR, { recursive: true })
  cpSync(SCALAR_SOURCE_FILE, join(OUT_DIR, SCALAR_OUT_FILE))

  console.log(
    `Wrote ${files.length + 1} files for ${input.projects.length} projects at ${input.commit} to ${OUT_DIR}`,
  )
}

function writeJson(path: string, body: unknown) {
  const target = join(OUT_DIR, path)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, JSON.stringify(body))
}
