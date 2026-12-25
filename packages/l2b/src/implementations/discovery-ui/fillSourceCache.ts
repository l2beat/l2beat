import type { ConfigReader, EntryParameters } from '@l2beat/discovery'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { setTimeout } from 'timers/promises'
import type { FlatSourceClient } from './diffovery/FlatSourceClient'
import { entrySourceLinks } from './getCode'

// One call at a time, well below what the explorers allow, because other
// services may share the API key.
const FETCH_INTERVAL_MS = 1000
// Each failure already took the explorer client's own retries.
const CHAIN_FAILURES_MAX = 3

export interface SourceCacheFillStats {
  fetched: number
  unverified: number
  failed: number
}

// Fetches every source discovery knows of into the persistent cache, so that
// the first code navigation in a project does not wait for the explorers. It
// makes one pass per process: new sources arrive only with a deploy.
export async function fillSourceCache(
  configReader: ConfigReader,
  flatSourceClient: FlatSourceClient,
  signal: AbortSignal,
  fetchIntervalMs = FETCH_INTERVAL_MS,
): Promise<SourceCacheFillStats> {
  const stats = { fetched: 0, unverified: 0, failed: 0 }
  const failuresInRow = new Map<string, number>()
  const attempted = new Set<ChainSpecificAddress>()

  for (const project of configReader.readAllDiscoveredProjects()) {
    const uncached = await flatSourceClient.findUncachedSources(
      cacheableSources(configReader.readDiscovery(project).entries),
    )
    for (const address of uncached) {
      const chain = ChainSpecificAddress.chain(address)
      const failures = failuresInRow.get(chain) ?? 0
      if (attempted.has(address) || failures >= CHAIN_FAILURES_MAX) {
        continue
      }
      attempted.add(address)
      await waitForTurn(flatSourceClient, signal, fetchIntervalMs)
      if (signal.aborted) {
        return stats
      }
      const outcome = await cacheSource(flatSourceClient, address)
      stats[outcome]++
      failuresInRow.set(chain, outcome === 'failed' ? failures + 1 : 0)
    }
    // Reading a project is synchronous, so let requests in between.
    await setTimeout(0)
    if (signal.aborted) {
      return stats
    }
  }
  return stats
}

// Unverified sources are never cached, so asking for them would repeat on every
// restart. Discovery marks an entry unverified when any of its sources is, so
// only one with a single source is sure to have nothing to cache.
function cacheableSources(entries: EntryParameters[]): ChainSpecificAddress[] {
  const addresses = entries
    .filter((e) => e.type === 'Contract')
    .flatMap((e) => {
      const links = entrySourceLinks(e)
      return e.unverified && links.length === 1 ? [] : links
    })
    .map((link) => link.address)
  return [...new Set(addresses)]
}

async function waitForTurn(
  flatSourceClient: FlatSourceClient,
  signal: AbortSignal,
  fetchIntervalMs: number,
): Promise<void> {
  do {
    // Rejects only when aborted, which the caller checks.
    await setTimeout(fetchIntervalMs, undefined, { signal }).catch(() => {})
  } while (flatSourceClient.isServingVisitors && !signal.aborted)
}

async function cacheSource(
  flatSourceClient: FlatSourceClient,
  address: ChainSpecificAddress,
): Promise<keyof SourceCacheFillStats> {
  try {
    const source = await flatSourceClient.fetchSource(address)
    if (!source.isVerified) {
      return 'unverified'
    }
    // A full or read-only disk fails silently, and without this check every
    // restart would fetch everything again for nothing.
    await setTimeout(0)
    const uncached = await flatSourceClient.findUncachedSources([address])
    return uncached.length === 0 ? 'fetched' : 'failed'
  } catch {
    return 'failed'
  }
}
