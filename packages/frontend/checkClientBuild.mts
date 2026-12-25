import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { parseSync } from 'vite'
import { CLIENT_ASSETS_PATH, CLIENT_BASE_PATH } from './src/paths.mjs'

/**
 * Throws unless every import leads through the import map to a file that
 * exists and exports what is imported, and each chunk has one URL only.
 *
 * A wrong map would stop every page from hydrating, and a chunk with two URLs
 * runs twice, which gives a page two copies of React. Such a build must fail
 * and not reach a deploy.
 */
export function checkClientBuild(dir: string) {
  const build = readBuild(dir)
  const problems = [
    ...checkImportMap(build),
    ...checkHtml(build),
    ...checkManifest(build),
    ...checkCode(build),
  ]
  if (problems.length > 0) {
    throw new Error(`The client build is broken:\n${problems.join('\n')}`)
  }
}

interface ClientBuild {
  html: string
  manifest: Record<string, { file: string; css?: string[]; imports?: string[] }>
  /** Stable URL to the URL of the file it stands for */
  importMap: Map<string, string>
  /** URLs of the files the import map leads to */
  mapped: Set<string>
  /** Code of every JS file, or undefined for other assets, by URL */
  assets: Map<string, string | undefined>
}

function readBuild(dir: string): ClientBuild {
  const read = (file: string) => readFileSync(path.join(dir, file), 'utf-8')
  const html = read('index.html')
  const maps = [...html.matchAll(/<script type="importmap">(.*?)<\/script>/gs)]
  if (maps.length !== 1) {
    throw new Error(`index.html has ${maps.length} import maps instead of 1`)
  }
  const { imports } = JSON.parse(maps[0]?.[1] ?? '') as {
    imports: Record<string, string>
  }
  return {
    html,
    manifest: JSON.parse(read('.vite/manifest.json')),
    importMap: new Map(Object.entries(imports)),
    mapped: new Set(Object.values(imports)),
    assets: new Map(
      readdirSync(path.join(dir, 'assets')).map((file) => [
        `${CLIENT_ASSETS_PATH}/${file}`,
        file.endsWith('.js') ? read(`assets/${file}`) : undefined,
      ]),
    ),
  }
}

function* checkImportMap({ importMap, mapped, assets }: ClientBuild) {
  for (const [stable, file] of importMap) {
    if (!assets.has(file)) yield `import map: ${file} does not exist`
    if (assets.has(stable)) yield `import map: ${stable} is also a file`
    if (withoutHash(stable) !== withoutHash(file)) {
      yield `import map: ${stable} leads to another chunk, ${file}`
    }
  }
  if (mapped.size < importMap.size) {
    yield 'import map: two names lead to the same file'
  }
}

function* checkHtml({ html, manifest, assets }: ClientBuild) {
  const body = html.replace(/<script type="importmap">.*?<\/script>/s, '')
  for (const [, url = ''] of body.matchAll(
    / (?:src|href)="(\/static\/.+?)"/g,
  )) {
    if (!assets.has(url)) yield `index.html: ${url} does not exist`
  }
  const entry = html.match(/<script type="module"[^>]* src="(.+?)"/)?.[1]
  if (entry !== `${CLIENT_BASE_PATH}${manifest['index.html']?.file}`) {
    yield `index.html: ${entry} is not the entry in the manifest`
  }
}

// The server writes each page's preloads from the manifest
function* checkManifest({ manifest, mapped, assets }: ClientBuild) {
  for (const [key, { file, css = [], imports = [] }] of Object.entries(
    manifest,
  )) {
    for (const url of [file, ...css].map((name) => CLIENT_BASE_PATH + name)) {
      if (!assets.has(url)) yield `manifest: ${url} does not exist`
      if (url.endsWith('.js') && !mapped.has(url)) {
        yield `manifest: ${url} is not in the import map`
      }
    }
    for (const imported of imports) {
      if (!manifest[imported]) yield `manifest: ${key} imports no ${imported}`
    }
  }
}

function* checkCode({ importMap, mapped, assets }: ClientBuild) {
  const modules = new Map(
    [...assets].flatMap(([url, code]) =>
      code === undefined ? [] : [[url, parseModule(url, code)] as const],
    ),
  )
  for (const [url, { code, imports }] of modules) {
    // Import maps don't apply in workers
    const isWorker = !mapped.has(url)
    for (const { specifier, names } of imports) {
      if (!specifier) {
        yield `${url}: an import without a fixed name can't be checked`
        continue
      }
      const target = new URL(specifier, `https://site${url}`).pathname
      const file = isWorker ? target : importMap.get(target)
      const exported = file && modules.get(file)?.exports
      if (!exported) {
        yield `${url}: ${specifier} leads to no chunk`
        continue
      }
      for (const name of names) {
        if (!exported.has(name)) yield `${url}: ${file} exports no ${name}`
      }
    }
    // Preload lists, workers and stylesheets
    for (const [name] of code.matchAll(/\bassets\/[\w.-]+\.(?:js|css)\b/g)) {
      const target = CLIENT_BASE_PATH + name
      if (importMap.has(target)) continue
      if (!assets.has(target)) yield `${url}: ${target} does not exist`
      if (mapped.has(target)) yield `${url}: ${target} skips the import map`
    }
  }
}

function parseModule(url: string, code: string) {
  const { module } = parseSync(url, code)
  const exports = new Set(
    module.staticExports.flatMap(({ entries }) =>
      entries.map(({ exportName }) =>
        exportName.kind === 'Default' ? 'default' : exportName.name,
      ),
    ),
  )
  const imports: { specifier: string | undefined; names: string[] }[] = [
    ...module.staticImports.map(({ moduleRequest, entries }) => ({
      specifier: moduleRequest.value,
      names: entries.flatMap(({ importName }) => {
        if (importName.kind === 'Default') return ['default']
        return importName.name ? [importName.name] : []
      }),
    })),
    ...module.staticExports
      .flatMap(({ entries }) => entries)
      .flatMap(({ moduleRequest, importName }) => {
        if (!moduleRequest) return []
        const names = importName.name ? [importName.name] : []
        return { specifier: moduleRequest.value, names }
      }),
    ...module.dynamicImports.map(({ moduleRequest }) => ({
      specifier: code
        .slice(moduleRequest.start, moduleRequest.end)
        .match(/^(["'`])([^"'`$]+)\1$/)?.[2],
      names: [],
    })),
  ]
  return { code, imports, exports }
}

function withoutHash(url: string) {
  return url.replace(/-[\w-]{8}(?=\.\w+$)/, '')
}
