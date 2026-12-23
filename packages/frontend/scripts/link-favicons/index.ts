import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'fs'
import chunk from 'lodash/chunk'
import path from 'path'
import { findMark, getDomains } from '~/utils/markdown/linkIcons'
import { fetchFavicon } from './favicon'
import { getArticleHostnames } from './getArticleHostnames'

const FAVICONS_DIR = path.join(__dirname, '../../static/link-favicons')
const LIST_FILE = path.join(
  __dirname,
  '../../src/utils/markdown/linkFavicons.json',
)
const REQUESTS_AT_ONCE = 20

/** Domains whose favicon is not that of the project we link to. */
const NOT_THEIRS = ['hop.exchange']

main().catch((e) => {
  console.error(e)
  process.exit(1)
})

/**
 * Saves the favicons of the sites that articles link to, so readers' browsers
 * don't have to ask anyone else for them. Keeps those already saved, so delete
 * one to get it anew, and removes those no article needs any more.
 *
 * Look at the new ones before committing them. A domain can change hands, and
 * an icon tells readers whose site it is.
 */
async function main() {
  mkdirSync(FAVICONS_DIR, { recursive: true })
  const files = new Map(
    readdirSync(FAVICONS_DIR).map((file) => [path.parse(file).name, file]),
  )
  const used = new Set<string>()
  const without: string[] = []

  const hostnames = getArticleHostnames().filter((h) => !findMark(h))
  for (const batch of chunk(hostnames, REQUESTS_AT_ONCE)) {
    await Promise.all(
      batch.map(async (hostname) => {
        const file = await getFavicon(hostname, files)
        if (file) used.add(file)
        else without.push(hostname)
      }),
    )
  }

  for (const file of files.values()) {
    if (used.has(file)) continue
    rmSync(path.join(FAVICONS_DIR, file))
    console.log(`Removed ${file}`)
  }

  const list = [...used].sort()
  writeFileSync(LIST_FILE, `${JSON.stringify(list, null, 2)}\n`)
  console.log(`${list.length} favicons`)
  console.log(`Sites with a globe: ${without.sort().join(', ') || 'none'}`)
}

/** The file with the site's own, else with that of a domain it belongs to. */
async function getFavicon(hostname: string, files: Map<string, string>) {
  for (const domain of getDomains(hostname)) {
    if (NOT_THEIRS.includes(domain)) continue
    const saved = files.get(domain)
    if (saved) return saved
    const favicon = await fetchFavicon(domain)
    if (favicon) {
      const file = `${domain}.${favicon.extension}`
      writeFileSync(path.join(FAVICONS_DIR, file), favicon.data)
      files.set(domain, file)
      console.log(`Saved ${file}`)
      return file
    }
  }
}
