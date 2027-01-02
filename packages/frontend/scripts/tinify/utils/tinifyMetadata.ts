import { v } from '@l2beat/validate'
import { readFileSync } from 'fs'
import path from 'path'

const metadataFile = path.join(__dirname, '../metadata.json')
const Metadata = v.record(v.string(), v.string())

export function getTinifiyMetadata() {
  const file = readFileSync(metadataFile, 'utf8')
  return Metadata.parse(JSON.parse(file))
}
