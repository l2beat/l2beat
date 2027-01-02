import { getEnv, Logger } from '@l2beat/backend-tools'
import {
  CoingeckoClient,
  type CoinListPlatformEntry,
  EthRpcClient,
  Http,
  HttpClient,
} from '@l2beat/shared'
import { AssetId, ChainConverter, ChainId } from '@l2beat/shared-pure'
import isEqual from 'lodash/isEqual'
import { ProjectService } from '../ProjectService'
import type { ChainConfig } from '../types'
import type { GeneratedToken, Output, SourceEntry } from './types'
import {
  readGeneratedFile,
  readTokensFile,
  saveResults,
} from './utils/fsIntegration'
import { getCoingeckoId } from './utils/getCoingeckoId'
import { getTokenInfo } from './utils/getTokenInfo'
import { ScriptLogger } from './utils/ScriptLogger'

export async function getTokenData(
  sourceFilePath: string,
  outputFilePath: string,
  dbPath?: string,
) {
  const logger: ScriptLogger = new ScriptLogger({})
  const coingeckoClient = getCoingeckoClient()
  let coinList: CoinListPlatformEntry[] | undefined = undefined
  const sourceToken = readTokensFile(sourceFilePath, logger)
  const output = readGeneratedFile(outputFilePath, logger)
  const ps = new ProjectService(dbPath)
  const chains = (await ps.getProjects({ select: ['chainConfig'] })).map(
    (x) => x.chainConfig,
  )

  const saveToken = createTokenWriter(
    output.tokens,
    new ChainConverter(chains),
    (tokens) => saveResults(outputFilePath, tokens),
  )

  for (const [chain, tokens] of Object.entries(sourceToken)) {
    const chainLogger = logger.prefix(chain)
    const chainConfig = chains.find((c) => c.name === chain)
    logger.assert(
      chainConfig !== undefined,
      `Configuration for ${chain} not found, add chain configuration to project .ts file`,
    )
    const chainId = getChainId(chainLogger, chainConfig)

    for (const token of tokens) {
      const tokenLogger: ScriptLogger = chainLogger.addMetadata(token.symbol)

      const source = getSource(tokenLogger, chain, token)
      const supply = getSupply(tokenLogger, chain, token)
      const category = token.category ?? 'other'

      const existingToken = findTokenInOutput(output, chainId, token)

      if (existingToken) {
        const overrides = {
          coingeckoId: token.coingeckoId ?? existingToken.coingeckoId,
          category,
          source,
          supply,
          excludeFromTotal: token.excludeFromTotal,
        }
        for (const [key, value] of Object.entries(overrides)) {
          const existing = existingToken[key as keyof typeof existingToken]
          if (value !== existing) {
            tokenLogger.overriding(
              key,
              'from',
              existing?.toString() ?? 'undefined',
              'to',
              value?.toString() ?? 'undefined',
            )
          }
        }
        const bridgedUsing = token.bridgedUsing ?? existingToken.bridgedUsing
        if (
          !isEqual(
            existingToken.bridgedUsing?.bridges,
            bridgedUsing?.bridges,
          ) ||
          existingToken.bridgedUsing?.warning !== bridgedUsing?.warning
        ) {
          tokenLogger.overriding(
            'bridgedUsing',
            'from',
            JSON.stringify(existingToken.bridgedUsing ?? 'undefined'),
            'to',
            JSON.stringify(bridgedUsing ?? 'undefined'),
          )
        }

        saveToken({ ...existingToken, ...overrides, bridgedUsing })
        continue
      }

      tokenLogger.assert(
        token.address !== undefined,
        'Native asset detected - configure manually',
      )
      console.log()
      tokenLogger.processing()

      if (coinList === undefined) {
        coinList = await coingeckoClient.getCoinList({
          includePlatform: true,
        })
      }

      const coingeckoId =
        token.coingeckoId ??
        getCoingeckoId(
          logger,
          coinList,
          chainConfig.coingeckoPlatform,
          token.address,
        )

      const info = await getTokenInfo(
        tokenLogger,
        getRpcClient(tokenLogger, chainConfig),
        coingeckoClient,
        {
          address: token.address,
          symbol: token.symbol,
          coingeckoId,
          supply,
          deploymentTimestampOverride: token.deploymentTimestamp,
        },
      )

      saveToken({
        name: info.name,
        coingeckoId: info.coingeckoId,
        address: token.address,
        symbol: token.symbol,
        decimals: info.decimals,
        deploymentTimestamp: info.deploymentTimestamp,
        coingeckoListingTimestamp: info.coingeckoListingTimestamp,
        category,
        iconUrl: info.iconUrl,
        chainId,
        source,
        supply,
        bridgedUsing: token.bridgedUsing,
        excludeFromTotal: token.excludeFromTotal,
      })

      tokenLogger.processed()
    }
  }
}

// Keep removed tokens until downstream consumers support deletion.
export function createTokenWriter(
  tokens: GeneratedToken[],
  chains: ChainConverter,
  write: (tokens: GeneratedToken[]) => void,
) {
  let saved = false
  function assetId(token: GeneratedToken) {
    return AssetId.create(chains.toName(token.chainId), token.address)
  }

  return (token: GeneratedToken) => {
    const id = assetId(token)
    const index = tokens.findIndex((entry) => assetId(entry) === id)
    if (index === -1) {
      tokens.push(token)
    } else {
      // The first write normalizes the entire file. After that, checkpoint
      // only changes visible in JSON (an undefined override is omitted).
      if (saved && JSON.stringify(tokens[index]) === JSON.stringify(token)) {
        return
      }
      tokens[index] = token
    }
    write(sortByChainAndName(tokens))
    saved = true
  }
}

function getCoingeckoClient() {
  const env = getEnv()
  const coingeckoApiKey = env.optionalString('COINGECKO_API_KEY')
  const http = new HttpClient()
  const coingeckoClient = new CoingeckoClient({
    http,
    retryStrategy: 'SCRIPT',
    callsPerMinute: coingeckoApiKey ? 400 : 10,
    sourceName: 'coingeckoAPI',
    apiKey: coingeckoApiKey,
    logger: Logger.WARN,
  })
  return coingeckoClient
}

function getChainId(logger: ScriptLogger, chain: ChainConfig) {
  if (!chain.chainId) {
    logger.assert(false, 'ChainId not found for')
  }
  return ChainId(chain.chainId)
}

function getSource(
  tokenLogger: ScriptLogger,
  chain: string,
  entry: SourceEntry,
) {
  const type = chain === 'ethereum' ? 'canonical' : entry.source
  tokenLogger.assert(type !== undefined, 'Missing type')
  return type
}

function getSupply(
  tokenLogger: ScriptLogger,
  chain: string,
  entry: SourceEntry,
) {
  const formula = chain === 'ethereum' ? 'zero' : entry.supply
  tokenLogger.assert(formula !== undefined, 'Missing formula')
  return formula
}

function sortByChainAndName(result: GeneratedToken[]) {
  return result.sort((a, b) => {
    if (a.chainId !== b.chainId) {
      return Number(a.chainId) - Number(b.chainId)
    }
    return a.name.localeCompare(b.name)
  })
}

function findTokenInOutput(
  output: Output,
  chainId: ChainId | undefined,
  entry: SourceEntry,
): GeneratedToken | undefined {
  return output.tokens.find((e) => {
    if (chainId !== e.chainId) {
      return false
    }
    if (!e.address) {
      return e.symbol === entry.symbol
    }
    return e.address === entry.address
  })
}

function getRpcClient(logger: ScriptLogger, chain: ChainConfig) {
  const defaultRpcUrl = chain.apis.find((api) => api.type === 'rpc')?.url
  const env = getEnv()
  const rpcUrl = env.string(
    `${chain.name.toUpperCase()}_RPC_URL`,
    defaultRpcUrl,
  )
  logger.assert(
    rpcUrl !== undefined,
    `Missing environmental variable: ${chain.name.toUpperCase()}_RPC_URL`,
  )
  return new EthRpcClient(new Http(), rpcUrl)
}
