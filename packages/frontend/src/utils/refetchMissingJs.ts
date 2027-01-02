/**
 * Safari remembers that a file failed to download, even across a reload, and
 * does not ask for it again. Fetching the file past the cache makes it forget.
 */
export async function refetchMissingJs() {
  const loaded = new Set(
    performance
      .getEntriesByType('resource')
      .filter((entry) => (entry as PerformanceResourceTiming).decodedBodySize)
      .map((entry) => entry.name),
  )
  const links = document.querySelectorAll<HTMLLinkElement>(
    'link[rel="modulepreload"]',
  )
  const missing = Array.from(links, (link) => link.href).filter(
    (url) => !loaded.has(url),
  )
  await Promise.allSettled(
    missing.map((url) =>
      fetch(url, { cache: 'reload', signal: AbortSignal.timeout(3_000) }),
    ),
  )
}
