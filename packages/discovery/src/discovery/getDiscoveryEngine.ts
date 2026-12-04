import type { Logger } from '@l2beat/backend-tools'
import type { HttpClient, RpcMetricsAggregator } from '@l2beat/shared'
import { assert } from '@l2beat/shared-pure'
import type { DiscoveryChainConfig } from '../config/types'
import { AddressAnalyzer } from './analysis/AddressAnalyzer'
import { TemplateService } from './analysis/TemplateService'
import type { DiscoveryPaths } from './config/getDiscoveryPaths'
import { DiscoveryEngine } from './engine/DiscoveryEngine'
import { HandlerExecutor } from './handlers/HandlerExecutor'
import { AllProviders } from './provider/AllProviders'
import type { DiscoveryCache } from './provider/DiscoveryCache'
import { ProxyDetector } from './proxies/ProxyDetector'
import { SourceCodeService } from './source/SourceCodeService'

/**
 * `cacheOrProviders`: a cache to make providers with, or providers to share.
 * Shared providers were made already, with their own chains, HTTP client
 * and RPC metrics, so they cannot take these.
 */
export function getDiscoveryEngine(
  paths: DiscoveryPaths,
  chainConfigs: DiscoveryChainConfig[],
  cacheOrProviders: DiscoveryCache | AllProviders,
  http: HttpClient,
  logger: Logger,
  rpcMetricsAggregator?: RpcMetricsAggregator,
) {
  assert(
    !(cacheOrProviders instanceof AllProviders) ||
      rpcMetricsAggregator === undefined,
    'Shared providers record no RPC metrics given here',
  )
  const allProviders =
    cacheOrProviders instanceof AllProviders
      ? cacheOrProviders
      : new AllProviders(
          chainConfigs,
          http,
          cacheOrProviders,
          logger,
          rpcMetricsAggregator,
        )

  const proxyDetector = new ProxyDetector()
  const sourceCodeService = new SourceCodeService()
  const handlerExecutor = new HandlerExecutor()
  const templateService = new TemplateService(paths.discovery)
  const addressAnalyzer = new AddressAnalyzer(
    proxyDetector,
    sourceCodeService,
    handlerExecutor,
    templateService,
  )

  const discoveryEngine = new DiscoveryEngine(addressAnalyzer, logger)
  return {
    allProviders,
    discoveryEngine,
    templateService,
  }
}
