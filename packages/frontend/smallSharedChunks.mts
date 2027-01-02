import { createHash } from 'node:crypto'
import type { Rolldown } from 'vite'

type ChunkingContext = Rolldown.ChunkingContext

/**
 * Rolldown's default split gives every set of pages that shares a module a
 * chunk of its own, so a project page loads over a hundred chunks, most under
 * 2 kB. Each costs the main thread a request, a compile and a link before
 * first paint, even from the cache.
 *
 * This group makes the same split, then moves each chunk under `maxBytes` of
 * source into a bigger one that every page loading it loads already, along
 * with everything it imports. A page may then load a few small chunks' worth
 * of code it doesn't use, but never a chunk it didn't load before. Rolldown's
 * `entriesAwareMergeThreshold` can't promise that: it picks the target by
 * pages alone, and even at 1 kB it had /defi/summary load the 98 kB chart
 * chunk.
 *
 * Keep the client entry's code off barrels such as @l2beat/shared-pure. The
 * module graph here comes from before tree-shaking, so the plan counts all a
 * barrel re-exports as the entry's and leaves it alone. Tree-shaking then
 * drops most of it from the entry, and Rolldown splits it into dozens of tiny
 * chunks. The e2e/nav-perf ratchet catches this.
 */
export function smallSharedChunks(maxBytes: number) {
  const candidates: string[] = []
  let names: Map<string, string> | undefined

  return {
    name: (id: string, ctx: ChunkingContext) => {
      names ??= planChunks(candidates, ctx, maxBytes)
      return names.get(id) ?? null
    },
    test: (id: string) => {
      if (!/\.[cm]?[jt]sx?$/.test(id)) return false
      candidates.push(id)
      return true
    },
    // A module only one page loads stays in that page's chunk
    minShareCount: 2,
    // Each module's chunk is planned here, dependencies included
    includeDependenciesRecursively: false,
  }
}

interface Chunk {
  // The entries and dynamic imports that load it
  roots: Set<string>
  ids: string[]
  bytes: number
}

function planChunks(ids: string[], ctx: ChunkingContext, maxBytes: number) {
  // The entry is index.html, which isn't a candidate, so look at importers too
  const seen = new Set(ids)
  for (const id of ids) {
    for (const importer of ctx.getModuleInfo(id)?.importers ?? []) {
      seen.add(importer)
    }
  }
  const roots = [...seen].filter((id) => {
    const info = ctx.getModuleInfo(id)
    return info?.isEntry || (info?.dynamicImporters.length ?? 0) > 0
  })
  const rootsOf = findRootsOf(roots, ctx)
  // Taken before adding roots: Rolldown leaves the rest in their page's chunk
  const shared = ids.filter((id) => (rootsOf.get(id)?.size ?? 0) > 1)
  const loadersOf = findLoadersOf(roots, rootsOf, ctx)
  addImpliedRoots(rootsOf, loadersOf)
  const entries = roots.filter((id) => ctx.getModuleInfo(id)?.isEntry)

  // Pass 1: Rolldown's default split, a chunk per set of roots
  const chunkOf = new Map<string, Chunk>()
  const byRoots = new Map<string, Chunk>()
  for (const id of shared) {
    const loadedBy = rootsOf.get(id)
    // The entry's chunk and each page's own chunk stay as Rolldown makes them
    if (!loadedBy) continue
    if (entries.some((entry) => loadedBy.has(entry))) continue
    const key = [...loadedBy].sort().join('|')
    let chunk = byRoots.get(key)
    if (!chunk) {
      chunk = { roots: loadedBy, ids: [], bytes: 0 }
      byRoots.set(key, chunk)
    }
    chunk.ids.push(id)
    chunk.bytes += ctx.getModuleInfo(id)?.code?.length ?? 0
    chunkOf.set(id, chunk)
  }

  // Pass 2: move each small chunk, smallest first, into the safe chunk with
  // the fewest roots, until none can move
  const chunks = new Set(byRoots.values())
  const covers = (outer: Set<string>, inner: Set<string>) =>
    [...inner].every((root) => outer.has(root))
  const candidates = new Set(ids)
  const findImportedChunks = (chunk: Chunk) => {
    const imported = new Set<Chunk>()
    const importsOf = (id: string) => ctx.getModuleInfo(id)?.importedIds ?? []
    const deps = new Set(chunk.ids.flatMap(importsOf))
    // A set, so it also visits what the loop adds
    for (const dep of deps) {
      const depChunk = chunkOf.get(dep)
      if (depChunk && depChunk !== chunk) imported.add(depChunk)
      // Tree-shaking drops barrels such as d3-scale's, so follow what they
      // re-export
      if (candidates.has(dep)) continue
      for (const reexported of importsOf(dep)) deps.add(reexported)
    }
    return imported
  }
  // Only the entry imports pages; what pages import is deferred
  const isPage = (root: string) =>
    entries.some((entry) => loadersOf.get(root)?.has(entry))
  const isForPages = (chunk: Chunk) => [...chunk.roots].some(isPage)
  const findTarget = (chunk: Chunk) => {
    const imported = findImportedChunks(chunk)
    let best: Chunk | undefined
    for (const other of chunks) {
      if (other === chunk) continue
      if (other.roots.size >= (best?.roots.size ?? Number.POSITIVE_INFINITY))
        continue
      // Every root that loads this chunk must load the target already...
      if (!covers(other.roots, chunk.roots)) continue
      // ...and no page may wait to hydrate for code it defers
      if (isForPages(other) && !isForPages(chunk)) continue
      // ...and what this one imports, or the target's roots would load more
      const safe = [...imported].every(
        (dep) => dep === other || covers(dep.roots, other.roots),
      )
      if (safe) best = other
    }
    return best
  }
  for (let moved = true; moved; ) {
    moved = false
    const bySize = [...chunks].sort((a, b) => a.bytes - b.bytes)
    for (const chunk of bySize) {
      // Sizes can grow mid-pass, so the order is only a hint
      if (chunk.bytes >= maxBytes) continue
      const target = findTarget(chunk)
      if (!target) continue
      target.ids.push(...chunk.ids)
      target.bytes += chunk.bytes
      for (const id of chunk.ids) chunkOf.set(id, target)
      chunks.delete(chunk)
      moved = true
    }
  }

  const names = new Map<string, string>()
  for (const [id, chunk] of chunkOf) {
    const key = [...chunk.roots].sort().join('|')
    const hash = createHash('sha256').update(key).digest('hex').slice(0, 8)
    names.set(id, `shared-${hash}`)
  }
  return names
}

// For each module, the roots (entries and dynamic imports) whose static
// imports reach it: each root is a chunk the browser loads on its own
function findRootsOf(roots: string[], ctx: ChunkingContext) {
  const rootsOf = new Map<string, Set<string>>()
  for (const root of roots) {
    const stack = [root]
    while (stack.length > 0) {
      const id = stack.pop()
      const loadedBy = rootsOf.get(id) ?? new Set<string>()
      if (loadedBy.has(root)) continue
      loadedBy.add(root)
      rootsOf.set(id, loadedBy)
      stack.push(...(ctx.getModuleInfo(id)?.importedIds ?? []))
    }
  }
  return rootsOf
}

// For each root, the roots that may go on to load it with a dynamic import
function findLoadersOf(
  roots: string[],
  rootsOf: Map<string, Set<string>>,
  ctx: ChunkingContext,
) {
  return new Map(
    roots.map((root) => {
      const importers = ctx.getModuleInfo(root)?.dynamicImporters ?? []
      const loaders = new Set(
        importers.flatMap((id) => [...(rootsOf.get(id) ?? [])]),
      )
      loaders.delete(root)
      return [root, loaders]
    }),
  )
}

/**
 * Code a page defers until after hydration (`deferModule`) is a root too, but
 * by then the page has loaded much of what it imports. Counting that root on
 * all that every page deferring it loads keeps those pages from getting a
 * chunk for each piece the two share: without it, /layer2s/summary went from
 * 27 chunks before hydration to 45.
 */
function addImpliedRoots(
  rootsOf: Map<string, Set<string>>,
  loadersOf: Map<string, Set<string>>,
) {
  for (const [root, loaders] of loadersOf) {
    if (loaders.size === 0) continue
    for (const loadedBy of rootsOf.values()) {
      if ([...loaders].every((loader) => loadedBy.has(loader))) {
        loadedBy.add(root)
      }
    }
  }
}
