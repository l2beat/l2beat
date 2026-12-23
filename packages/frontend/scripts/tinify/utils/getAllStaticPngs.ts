import { readdirSync } from 'fs'
import path from 'path'

/** About a kilobyte each, too little to spend tinify's monthly limit on. */
const LINK_FAVICONS_DIR = 'link-favicons'

export function getAllStaticPngs(directory: string): string[] {
  const files: string[] = []
  const entries = readdirSync(directory, { withFileTypes: true })

  for (const entry of entries) {
    if (entry.name === LINK_FAVICONS_DIR) continue
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      files.push(...getAllStaticPngs(fullPath))
    } else if (entry.name.endsWith('.png')) {
      files.push(fullPath)
    }
  }

  return files
}
