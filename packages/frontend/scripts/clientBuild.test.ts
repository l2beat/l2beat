import { createHash } from 'node:crypto'
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { expect } from 'earl'

// Why: visitors download again every file a deploy renames. Without the import
// map, a one-line edit renamed 135 of 137 files.
// How: builds the real app with the real config, as it is and after an edit,
// and compares the file names. A build takes 1 to 2 seconds.
describe('client build', function () {
  this.timeout(60_000)

  const env = process.env
  let dir: string
  let original: string[]

  before(async () => {
    // Vite sets NODE_ENV to production, and later tests share this process
    process.env = { ...env }
    dir = mkdtempSync(path.join(tmpdir(), 'client-build-'))
    original = await buildClient('original', '')
  })

  after(() => {
    rmSync(dir, { recursive: true, force: true })
    process.env = env
  })

  it('renames only the chunk that was edited', async () => {
    const edited = await buildClient('edited', 'globalThis.probe = 1')

    const renamed = edited.filter((file) => !original.includes(file))
    expect(renamed.map(withoutHash)).toEqual(['FaqPage.js'])
  })

  // A new page changes which pages share a module, so a few modules move to
  // other chunks. Chunks named after their pages would nearly all be renamed.
  it('renames few chunks when a page is added', async () => {
    const withNewPage = await buildClient(
      'new-page',
      "globalThis.probe = () => import('~/pages/glossary/GlossaryPage?new')",
    )

    const renamed = withNewPage.filter((file) => !original.includes(file))
    expect(renamed.length).toBeGreaterThan(1)
    expect(renamed.length).toBeLessThan(15)
  })

  // Browsers keep a name for a year, so other bytes under it would never load.
  it('names each chunk by its final bytes', () => {
    const chunks = Object.entries(importMap()).filter(([, url]) =>
      url.endsWith('.js'),
    )

    expect(chunks.length).toBeGreaterThan(100)
    for (const [stable, url] of chunks) {
      const code = readFileSync(
        path.join(dir, 'original', url.replace('/static/', '')),
      )
      const hash = createHash('sha256')
        .update(stable)
        .update(code)
        .digest('base64url')
      expect(url).toInclude(`-${hash.slice(0, 8)}.js`)
    }
  })

  it('points the manifest and the entry script at files that exist', () => {
    const manifest = JSON.parse(read('.vite/manifest.json')) as Record<
      string,
      { file: string }
    >
    const entry = read('index.html').match(
      / src="\/static\/assets\/(.+?)"/,
    )?.[1]

    expect(original).toInclude(entry ?? 'no entry script')
    for (const { file } of Object.values(manifest)) {
      expect(original).toInclude(path.basename(file))
    }
  })

  // Older browsers ignore an import map that comes after a module or a preload.
  it('puts the import map before the preloads and the entry script', () => {
    const html = read('index.html')
    const importMapAt = html.indexOf('<script type="importmap">')

    expect(importMapAt).toBeGreaterThan(0)
    expect(html.indexOf('<!--page-preloads-->')).toBeGreaterThan(importMapAt)
    expect(html.indexOf('<script type="module"')).toBeGreaterThan(importMapAt)
  })

  async function buildClient(name: string, addedToFaqPage: string) {
    // Imported here because mocha requires test files, and Vite breaks when
    // tsx turns it into CommonJS
    const { build } = await import('vite')
    const outDir = path.join(dir, name)
    await build({
      root: path.resolve(import.meta.dirname, '..'),
      logLevel: 'error',
      build: { outDir, reportCompressedSize: false },
      plugins: [
        {
          name: 'edit',
          enforce: 'pre',
          transform: (code, id) =>
            id.endsWith('/FaqPage.tsx') ? `${code}\n${addedToFaqPage}` : null,
        },
      ],
    })
    return readdirSync(path.join(outDir, 'assets'))
  }

  function read(file: string) {
    return readFileSync(path.join(dir, 'original', file), 'utf-8')
  }

  function importMap() {
    return (
      JSON.parse(read('importmap.json')) as { imports: Record<string, string> }
    ).imports
  }
})

function withoutHash(file: string) {
  return file.replace(/-[\w-]{8}\./, '.')
}
