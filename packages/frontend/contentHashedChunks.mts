import { createHash } from 'node:crypto'
import { readFileSync, renameSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'
import { CLIENT_BASE_PATH } from './src/paths.mts'

const IMPORT_MAP_TAG = /<script type="importmap">.*?<\/script>\n?/s

/**
 * Finishes what `build.chunkImportMap` starts. With it, chunks import each
 * other by names that stay the same, and the import map in the HTML says which
 * file each name is. So an edit renames the edited chunk only, and not every
 * chunk that imports it.
 */
export function contentHashedChunks(): Plugin {
  return {
    name: 'content-hashed-chunks',
    apply: 'build',
    writeBundle({ dir }) {
      if (!dir) return
      const importMapPath = path.join(dir, 'importmap.json')
      const newNames = renameByContent(dir, importMapPath)
      const htmlPath = path.join(dir, 'index.html')
      for (const file of [
        importMapPath,
        path.join(dir, '.vite/manifest.json'),
        htmlPath,
      ]) {
        rewrite(file, (text) => replaceNames(text, newNames))
      }
      rewrite(htmlPath, moveImportMapBeforePreloads)
    },
  }
}

/**
 * Vite writes preload lists into chunks after it has hashed them, so a chunk
 * can change and keep its name (vitejs/vite#24138). Browsers keep a name for a
 * year, so they would run the old code. The final bytes make a name that
 * can't go stale.
 */
function renameByContent(dir: string, importMapPath: string) {
  const { imports } = JSON.parse(readFileSync(importMapPath, 'utf-8')) as {
    imports: Record<string, string>
  }
  const chunks = Object.values(imports)
    .filter((url) => url.endsWith('.js'))
    .map((url) => url.slice(CLIENT_BASE_PATH.length))

  const newNames = new Map<string, string>()
  for (const chunk of chunks) {
    const code = readFileSync(path.join(dir, chunk), 'utf-8')
    // Once renamed, a chunk is reachable through the import map alone
    const pinned = chunks.find((name) => code.includes(path.basename(name)))
    if (pinned) {
      throw new Error(`${chunk} refers to ${pinned} and not to its stable name`)
    }
    const hash = createHash('sha256').update(code).digest('base64url')
    const newName = chunk.replace(/-[\w-]{8}\.js$/, `-${hash.slice(0, 8)}.js`)
    renameSync(path.join(dir, chunk), path.join(dir, newName))
    newNames.set(path.basename(chunk), path.basename(newName))
  }
  return newNames
}

function replaceNames(text: string, newNames: Map<string, string>) {
  return text.replace(/[\w.-]+\.js/g, (name) => newNames.get(name) ?? name)
}

// Vite puts the map before the entry script, but the server adds the page's
// preloads above that, and older browsers ignore a map that comes after one
function moveImportMapBeforePreloads(html: string) {
  const importMap = html.match(IMPORT_MAP_TAG)?.[0]
  const placeholder = '<!--page-preloads-->'
  if (!importMap || !html.includes(placeholder)) {
    throw new Error('index.html has no import map or no page preloads')
  }
  return html
    .replace(importMap, () => '')
    .replace(placeholder, () => importMap + placeholder)
}

function rewrite(file: string, change: (text: string) => string) {
  writeFileSync(file, change(readFileSync(file, 'utf-8')))
}
