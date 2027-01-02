import type { AbstractTokenRecord } from '@l2beat/database'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { isProcedureMissing, type TokenDbClient } from '@l2beat/token-backend'

export type TokenMap = ReadonlyMap<ChainSpecificAddress, AbstractTokenRecord>

/** Downloads the token database again only when it has changed. */
export class TokenMapLoader {
  private loaded: DownloadedTokens | undefined

  constructor(private readonly tokenDb: TokenDbClient) {}

  async load(): Promise<TokenMap> {
    const version = await this.fetchVersion()
    if (version === undefined || version !== this.loaded?.version) {
      // Keep the version that came with the tokens, not the one read above:
      // an edit undone around the download would pin the undone tokens to it.
      this.loaded = await downloadTokens(this.tokenDb)
    }
    return this.loaded.tokenMap
  }

  /** Undefined when token-backend is older than the version procedure. */
  private async fetchVersion(): Promise<string | undefined> {
    try {
      return await this.tokenDb.abstractTokens.getAllWithDeployedTokensVersion.query()
    } catch (error) {
      if (
        isProcedureMissing(
          error,
          'abstractTokens.getAllWithDeployedTokensVersion',
        )
      ) {
        return undefined
      }
      throw new Error('Token DB unavailable for matching', { cause: error })
    }
  }
}

interface DownloadedTokens {
  /** Undefined when token-backend is older than the version procedure. */
  version: string | undefined
  tokenMap: TokenMap
}

export async function buildTokenMap(tokenDb: TokenDbClient): Promise<TokenMap> {
  return (await downloadTokens(tokenDb)).tokenMap
}

async function downloadTokens(
  tokenDb: TokenDbClient,
): Promise<DownloadedTokens> {
  const result = new Map<ChainSpecificAddress, AbstractTokenRecord>()

  let resp
  try {
    resp = await tokenDb.abstractTokens.getAllWithDeployedTokens.query()
  } catch (error) {
    throw new Error('Token DB unavailable for matching', { cause: error })
  }

  for (const { deployedTokens, ...abstractToken } of resp.abstractTokens) {
    for (const deployedToken of deployedTokens) {
      let chainSpecificAddr: ChainSpecificAddress
      try {
        chainSpecificAddr = ChainSpecificAddress.fromLong(
          deployedToken.chain,
          deployedToken.address,
        )
      } catch {
        // ignore deployed address that we can't construct as ChainSpecificAddress
        // (this can happen because of unsupported chain name or address being e.g. 'native')
        continue
      }
      result.set(chainSpecificAddr, abstractToken)
    }
  }

  return { version: resp.version, tokenMap: result }
}
