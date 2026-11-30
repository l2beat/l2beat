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
  ExplorerConfig,
  IEtherscanClient,
  Transaction,
} from './IEtherscanClient'
import { RoutescanClient } from './RoutescanClient'
import { SourcifyClient } from './SourcifyClient'

// The caller holds a usable source, so a preferred explorer that is down must
// not keep it waiting through the clients' retries, which take minutes.
const REFRESH_DEADLINE_MS = 10_000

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
    const source = await findSource(this.clients, address)
    if (source === undefined) {
      throw new Error('No client could fetch contract source')
    }
    return source
  }

  // A source cached from a fallback explorer goes stale once a preferred
  // explorer verifies the contract. An explorer that is not configured, or not
  // recorded, ranks last.
  async getContractSourceRankedAbove(
    address: EthereumAddress,
    explorer: string | undefined,
  ): Promise<ContractSource | undefined> {
    const rank = this.clients.findIndex((c) => c.explorer === explorer)
    const preferred = this.clients.slice(
      0,
      rank === -1 ? this.clients.length - 1 : rank,
    )
    if (preferred.length === 0) {
      return undefined
    }
    const refresh = findSource(preferred, address).then((source) =>
      source?.isVerified ? source : undefined,
    )
    return await withDeadline(refresh, REFRESH_DEADLINE_MS)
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

async function findSource(
  rankedClients: RankedClient[],
  address: EthereumAddress,
): Promise<ContractSource | undefined> {
  let lastUnverified: ContractSource | undefined
  for (const { explorer, client } of rankedClients) {
    try {
      const source = await client.getContractSource(address)
      if (source.isVerified) {
        return { ...source, explorer }
      }
      lastUnverified = source
    } catch {}
  }
  return lastUnverified
}

function withDeadline<T>(
  promise: Promise<T | undefined>,
  ms: number,
): Promise<T | undefined> {
  let timer: ReturnType<typeof setTimeout> | undefined
  const deadline = new Promise<undefined>((resolve) => {
    timer = setTimeout(() => resolve(undefined), ms)
  })
  return Promise.race([promise, deadline]).finally(() => clearTimeout(timer))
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
