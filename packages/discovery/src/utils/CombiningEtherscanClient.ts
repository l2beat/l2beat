import { Logger } from '@l2beat/backend-tools'
import type { HttpClient } from '@l2beat/shared'
import {
  assert,
  type EthereumAddress,
  type Hash256,
  type UnixTime,
} from '@l2beat/shared-pure'
import { BlockscoutClient } from './BlockscoutClient'
import { EtherscanClient } from './EtherscanClient'
import type {
  ContractSource,
  ContractSourceOptions,
  ExplorerConfig,
  IEtherscanClient,
  Transaction,
} from './IEtherscanClient'
import { RoutescanClient } from './RoutescanClient'
import { SourcifyClient } from './SourcifyClient'

interface RankedClient {
  explorer: string
  client: IEtherscanClient
}

export class CombiningEtherscanClient implements IEtherscanClient {
  private clients: RankedClient[]

  constructor(
    httpClient: HttpClient,
    configs: ExplorerConfig[],
    logger: Logger = Logger.SILENT,
  ) {
    assert(configs.length > 0, 'We need at least one explorer configured')

    this.clients = configs.map((config) => ({
      explorer: getExplorerId(config),
      client: createClient(httpClient, config, logger),
    }))
  }

  private async tryClients<T>(
    fn: (client: IEtherscanClient) => Promise<T | undefined>,
  ): Promise<T | undefined> {
    for (const { client } of this.clients) {
      try {
        const result = await fn(client)
        if (result !== undefined) {
          return result
        }
      } catch {}
    }

    return undefined
  }

  private async tryClientsOrThrow<T>(
    label: string,
    fn: (client: IEtherscanClient) => Promise<T | undefined>,
  ): Promise<T> {
    const result = await this.tryClients(fn)
    if (result === undefined) {
      throw new Error(`No client could fetch ${label}`)
    }
    return result
  }

  getBlockNumberAtOrBefore(timestamp: UnixTime): Promise<number> {
    return this.tryClientsOrThrow('block number at or before', (c) =>
      c.getBlockNumberAtOrBefore(timestamp),
    )
  }

  async getContractSource(address: EthereumAddress): Promise<ContractSource> {
    const failures: string[] = []
    const source = await findSource(this.clients, address, undefined, failures)
    if (source === undefined) {
      // Without the explorers' failures the log cannot say why
      throw new Error(
        `No client could fetch contract source of ${address}: ${failures.join(', ')}`,
      )
    }
    return source
  }

  // A source cached from a fallback explorer goes stale once a preferred
  // explorer verifies the contract. A source cached before explorers were
  // recorded ranks last, and one from an explorer no longer configured ranks
  // below every configured explorer.
  async getContractSourceRankedAbove(
    address: EthereumAddress,
    explorer: string | undefined,
  ): Promise<ContractSource | undefined> {
    const rank =
      explorer === undefined
        ? this.clients.length - 1
        : this.clients.findIndex((c) => c.explorer === explorer)
    const preferred = rank === -1 ? this.clients : this.clients.slice(0, rank)
    // The caller already holds a source, so an explorer that is down gets one
    // try instead of minutes of retries, and the next run asks again.
    const source = await findSource(preferred, address, { maxAttempts: 1 })
    return source?.isVerified ? source : undefined
  }

  getContractDeploymentTx(
    address: EthereumAddress,
  ): Promise<Hash256 | undefined> {
    return this.tryClients((c) => c.getContractDeploymentTx(address))
  }

  getFirstTxTimestamp(address: EthereumAddress): Promise<UnixTime> {
    return this.tryClientsOrThrow('first tx timestamp', (c) =>
      c.getFirstTxTimestamp(address),
    )
  }

  getAtMost10RecentOutgoingTxs(
    address: EthereumAddress,
    blockNumber: number,
  ): Promise<Transaction[]> {
    return this.tryClientsOrThrow('recent outgoing txs', (c) =>
      c.getAtMost10RecentOutgoingTxs(address, blockNumber),
    )
  }
}

// A verified source counts from any explorer. An unverified answer counts only
// if the first explorer answered: when it is down, a fallback that does not know
// the contract cannot say the contract is unverified. A fallback that is down
// does not overrule the first explorer's answer, so its outage stops no run.
async function findSource(
  rankedClients: RankedClient[],
  address: EthereumAddress,
  options?: ContractSourceOptions,
  failures?: string[],
): Promise<ContractSource | undefined> {
  let lastUnverified: ContractSource | undefined
  let firstFailed = false
  for (const [rank, { explorer, client }] of rankedClients.entries()) {
    try {
      const source = await client.getContractSource(address, options)
      if (source.isVerified) {
        return { ...source, explorer }
      }
      lastUnverified = source
    } catch (error) {
      firstFailed ||= rank === 0
      // The explorer's type, without its URL
      const type = explorer.slice(0, explorer.indexOf(':'))
      failures?.push(`${type}: ${describeFailure(error)}`)
    }
  }
  return firstFailed ? undefined : lastUnverified
}

/**
 * The HTTP status, the network error code or the kind of error. Never the
 * error's own words: they can hold a URL with an API key in it. A code or a
 * name counts only when it is one of the known ones, or looks like a name.
 */
export function describeFailure(error: unknown): string {
  if (!(error instanceof Error)) {
    return 'unknown error'
  }
  const cause = error.cause
  if (typeof cause === 'object' && cause !== null) {
    const status = (cause as { status?: unknown }).status
    if (typeof status === 'number') {
      return `HTTP ${status}`
    }
  }
  // fetchWithTimeout throws the cause of a failed fetch, so the code is on the
  // error; a connect tried on several addresses has one error for each
  const inner = error instanceof AggregateError ? error.errors : []
  for (const holder of [error, cause, ...inner]) {
    const code = networkCodeOf(holder)
    if (code !== undefined) {
      return code
    }
  }
  const name = error.name === 'Error' ? error.constructor.name : error.name
  return /^[A-Za-z]{1,40}$/.test(name) ? name : 'Error'
}

const NETWORK_CODES = new Set([
  'ECONNREFUSED',
  'ECONNRESET',
  'ENOTFOUND',
  'EAI_AGAIN',
  'ETIMEDOUT',
  'EHOSTUNREACH',
  'ENETUNREACH',
  'EPIPE',
  'CERT_HAS_EXPIRED',
  'DEPTH_ZERO_SELF_SIGNED_CERT',
  'SELF_SIGNED_CERT_IN_CHAIN',
  'UNABLE_TO_VERIFY_LEAF_SIGNATURE',
  'ERR_TLS_CERT_ALTNAME_INVALID',
  'UND_ERR_CONNECT_TIMEOUT',
  'UND_ERR_HEADERS_TIMEOUT',
  'UND_ERR_BODY_TIMEOUT',
  'UND_ERR_SOCKET',
])

function networkCodeOf(holder: unknown): string | undefined {
  if (typeof holder !== 'object' || holder === null) {
    return undefined
  }
  const code = (holder as { code?: unknown }).code
  return typeof code === 'string' && NETWORK_CODES.has(code) ? code : undefined
}

function getExplorerId(config: ExplorerConfig): string {
  return config.type === 'sourcify'
    ? `sourcify:${config.url ?? 'default'}`
    : `${config.type}:${config.url}`
}

function createClient(
  httpClient: HttpClient,
  config: ExplorerConfig,
  logger: Logger,
): IEtherscanClient {
  switch (config.type) {
    case 'etherscan-v1': {
      return EtherscanClient.createForDiscovery(
        httpClient,
        logger,
        config.url,
        config.apiKey,
        config.unsupported,
      )
    }
    case 'etherscan': {
      return EtherscanClient.createForDiscovery(
        httpClient,
        logger,
        config.url,
        config.apiKey,
        config.unsupported,
        { chainId: config.chainId.toString() },
      )
    }
    case 'routescan': {
      return RoutescanClient.createForDiscovery(
        httpClient,
        logger,
        config.url,
        '',
        config.unsupported,
      )
    }
    case 'blockscout': {
      return new BlockscoutClient(httpClient, config.url, config.unsupported)
    }
    case 'sourcify': {
      return new SourcifyClient(httpClient, config.chainId, config.url)
    }
    default: {
      throw new Error('Unknown explorer type')
    }
  }
}
