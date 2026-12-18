/**
 * The package whose service writes the logs of an index. The test looks for
 * a rule's log messages in that package and in the libraries, and not in the
 * other services: the website's `Request processed` is no proof that the
 * public API still logs one.
 *
 * `null` marks logs written outside this repo (l2beat/rpc, the prices
 * service, the devops daemon's provider usage collector), which the test
 * cannot check.
 */
export const LOG_SOURCES: Record<string, string | null> = {
  'l2beat-production-*': 'backend',
  'l2beat-tvs-production-*': 'backend',
  'l2beat-tvs-production*': 'backend',
  'l2beat-staging*': 'backend',
  'l2beat-tvs-staging-*': 'backend',
  'l2beat-update-monitor-prod-*': 'backend',
  'l2beat-website-prod*': 'frontend',
  'public-api-*': 'public-api',
  'tokens-backend-*': 'token-backend',
  'l2beat-new-rpc*': null,
  'l2beat-rpc-prod*': null,
  'l2beat-rpc-prod-*': null,
  'l2beat-prices-prod-*': null,
  'provider-usage*': null,
}

const SERVICES = [
  ...new Set(Object.values(LOG_SOURCES).filter((x) => x !== null)),
]

/** The services among `SERVICES` that write none of the given indices. */
export function getOtherServices(indices: string[]): string[] {
  const own = indices.map((x) => LOG_SOURCES[x])
  return SERVICES.filter((x) => !own.includes(x))
}
