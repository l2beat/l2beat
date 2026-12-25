import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { expect } from 'earl'

// Why: a build with a wrong import map would stop every page from hydrating,
// so the check has to fail that build, whatever is wrong with it.
// How: a tiny build that passes, then one break at a time.
describe('checkClientBuild', () => {
  let dir: string
  let checkClientBuild: (dir: string) => void

  before(async () => {
    // Vite breaks when mocha's require turns it into CommonJS
    ;({ checkClientBuild } = await import('../checkClientBuild.mjs'))
  })
  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), 'check-client-build-'))
  })
  afterEach(() => rmSync(dir, { recursive: true, force: true }))

  it('accepts a build where everything leads to a file', () => {
    expect(() => check({})).not.toThrow()
  })

  const breaks: Record<string, { change: Change; problem: string }> = {
    'the map leads to a missing file': {
      change: {
        imports: { [stable('shared')]: '/static/assets/shared-gone0000.js' },
      },
      problem: 'shared-gone0000.js does not exist',
    },
    'the map leads to another chunk': {
      change: { imports: { [stable('shared')]: real('Page') } },
      problem: 'leads to another chunk',
    },
    'two names lead to one chunk': {
      change: {
        imports: { '/static/assets/shared-second00.js': real('shared') },
      },
      problem: 'two names lead to the same file',
    },
    'a stable name is a file too': {
      change: { files: { 'shared-stable00.js': '' } },
      problem: 'shared-stable00.js is also a file',
    },
    'a static import is not in the map': {
      change: { files: { 'Page-real0000.js': 'import"./other-stable00.js"' } },
      problem: './other-stable00.js leads to no chunk',
    },
    'an import skips the map': {
      change: {
        files: { 'Page-real0000.js': 'import{a}from"./shared-real0000.js"' },
      },
      problem: './shared-real0000.js leads to no chunk',
    },
    'a dynamic import is not in the map': {
      change: { files: { 'Page-real0000.js': 'import(`./gone-stable00.js`)' } },
      problem: './gone-stable00.js leads to no chunk',
    },
    'a dynamic import has no fixed name': {
      change: { files: { 'Page-real0000.js': 'import(globalThis.x)' } },
      problem: "without a fixed name can't be checked",
    },
    'an import asks for a name the chunk does not export': {
      change: {
        files: { 'Page-real0000.js': 'import{b}from"./shared-stable00.js"' },
      },
      problem: 'exports no b',
    },
    'a re-export asks for a name the chunk does not export': {
      change: {
        files: {
          'Page-real0000.js': 'export{b as c}from"./shared-stable00.js"',
        },
      },
      problem: 'exports no b',
    },
    'a preload list has a missing file': {
      change: {
        files: { 'Page-real0000.js': 'x=["assets/gone-stable00.js"]' },
      },
      problem: 'gone-stable00.js does not exist',
    },
    'a preload list skips the map': {
      change: {
        files: { 'Page-real0000.js': 'x=["assets/shared-real0000.js"]' },
      },
      problem: 'shared-real0000.js skips the import map',
    },
    'a worker is missing': {
      change: {
        files: {
          'Page-real0000.js':
            'new Worker(new URL("/static/assets/gone.worker-real0000.js",import.meta.url))',
        },
      },
      problem: 'gone.worker-real0000.js does not exist',
    },
    'a worker imports a stable name': {
      change: {
        files: { 'w.worker-real0000.js': 'import"./shared-stable00.js"' },
      },
      problem: './shared-stable00.js leads to no chunk',
    },
    'the manifest has a missing file': {
      change: { manifest: { x: { file: 'assets/gone-real0000.js' } } },
      problem: 'manifest: /static/assets/gone-real0000.js does not exist',
    },
    'the manifest preloads a chunk by its stable name': {
      change: { manifest: { x: { file: 'assets/shared-stable00.js' } } },
      problem: 'shared-stable00.js is not in the import map',
    },
    'the entry script is another chunk': {
      change: { entry: real('shared') },
      problem: 'shared-real0000.js is not the entry in the manifest',
    },
  }
  for (const [name, { change, problem }] of Object.entries(breaks)) {
    it(`fails when ${name}`, () => {
      expect(() => check(change)).toThrow(expect.a(Error))
      expect(messageOf(() => check(change))).toInclude(problem)
    })
  }

  function check(change: Change) {
    const write = (file: string, text: string) => {
      mkdirSync(path.dirname(path.join(dir, file)), { recursive: true })
      writeFileSync(path.join(dir, file), text)
    }
    const imports = {
      [stable('index')]: real('index'),
      [stable('Page')]: real('Page'),
      [stable('shared')]: real('shared'),
      ...change.imports,
    }
    write(
      'index.html',
      `<script type="importmap">${JSON.stringify({ imports })}</script>
<script type="module" crossorigin src="${change.entry ?? real('index')}"></script>`,
    )
    write(
      '.vite/manifest.json',
      JSON.stringify({
        'index.html': { file: 'assets/index-real0000.js' },
        page: { file: 'assets/Page-real0000.js', imports: ['shared'] },
        shared: { file: 'assets/shared-real0000.js' },
        ...change.manifest,
      }),
    )
    const files = {
      'index-real0000.js': 'import("./Page-stable00.js")',
      'Page-real0000.js':
        'import{a}from"./shared-stable00.js";new Worker("/static/assets/w.worker-real0000.js")',
      'shared-real0000.js': 'const x=1;export{x as a}',
      'w.worker-real0000.js': 'onmessage=()=>{}',
      ...change.files,
    }
    for (const [file, code] of Object.entries(files)) {
      write(`assets/${file}`, code)
    }
    checkClientBuild(dir)
  }
})

interface Change {
  imports?: Record<string, string>
  files?: Record<string, string>
  manifest?: Record<string, { file: string }>
  entry?: string
}

function stable(chunk: string) {
  return `/static/assets/${chunk}-stable00.js`
}

function real(chunk: string) {
  return `/static/assets/${chunk}-real0000.js`
}

function messageOf(run: () => void) {
  try {
    run()
  } catch (error) {
    return (error as Error).message
  }
  return ''
}
