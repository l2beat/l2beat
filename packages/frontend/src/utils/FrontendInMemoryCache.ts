import { runInBackground } from '@l2beat/database'
import { InMemoryCache } from '@l2beat/shared-pure'
import { env } from '~/env'
import { getLogger } from '~/server/utils/logger'

/** Off for mock data: a cached copy would outlive the hour it is for. */
export function isFrontendCacheEnabled(): boolean {
  return (
    !env.MOCK &&
    !env.DISABLE_CACHE &&
    (env.DEPLOYMENT_ENV === 'production' || env.DEPLOYMENT_ENV === 'staging')
  )
}

export class FrontendInMemoryCache extends InMemoryCache {
  constructor(source: string) {
    super({
      logger: getLogger().for('InMemoryCache').tag({ source }),
      enabled: isFrontendCacheEnabled(),
      runInBackground,
    })
  }
}
