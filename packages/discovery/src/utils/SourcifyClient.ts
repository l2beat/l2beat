import { Logger, RateLimiter } from '@l2beat/backend-tools'
import type { HttpClient } from '@l2beat/shared'
import {
  type EthereumAddress,
  Hash256,
  type UnixTime,
} from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { utils } from 'ethers'
import { callWithBackoff, isPermanentHttpError } from './callWithBackoff'
import type {
  ContractSource,
  ContractSourceOptions,
  IEtherscanClient,
} from './IEtherscanClient'

const DEFAULT_URL = 'https://sourcify.dev/server'

class SourcifyError extends Error {}

export class SourcifyClient implements IEtherscanClient {
  protected readonly rateLimiter = new RateLimiter({
    callsPerMinute: 150,
  })
  protected readonly timeoutMs = 20_000

  constructor(
    protected readonly httpClient: HttpClient,
    protected readonly chainId: number,
    protected readonly url = DEFAULT_URL,
    protected readonly logger = Logger.SILENT,
  ) {
    this.callWithRetries = this.rateLimiter.wrap(
      this.callWithRetries.bind(this),
    )
  }

  async getContractSource(
    address: EthereumAddress,
    options?: ContractSourceOptions,
  ): Promise<ContractSource> {
    const response = await this.callWithRetries(
      address.toString(),
      options?.maxAttempts,
    )

    if (!response) {
      return {
        name: '',
        rootFile: '',
        isVerified: false,
        abi: [],
        solidityVersion: '',
        constructorArguments: '',
        files: {},
        remappings: [],
        libraries: {},
      }
    }

    const result = SourcifySourceSchema.parse(response)

    const files = decodeSourcifySource(
      result.compilation.name,
      result.sources,
      result.compilation.compilerVersion,
    )

    const abi = toHumanReadableAbi(result.abi)

    return {
      name: result.compilation.name,
      rootFile: getRootFile(result.compilation.fullyQualifiedName, files),
      isVerified: true,
      abi,
      solidityVersion: result.compilation.compilerVersion,
      // Without the 0x prefix, as Etherscan returns them
      constructorArguments: (
        result.creationBytecode.transformationValues?.constructorArguments ?? ''
      ).replace(/^0x/, ''),
      remappings: result.compilation.compilerSettings.remappings ?? [],
      libraries: {},
      files,
      compilerSettings: {
        optimizer: result.compilation.compilerSettings.optimizer,
        evmVersion: result.compilation.compilerSettings.evmVersion,
        viaIR: result.compilation.compilerSettings.viaIR,
        metadata: result.compilation.compilerSettings.metadata,
        debug: result.compilation.compilerSettings.debug,
      },
    }
  }

  async getContractDeploymentTx(
    address: EthereumAddress,
  ): Promise<Hash256 | undefined> {
    const response = await this.callWithRetries(address.toString())

    if (!response) {
      return undefined
    }

    const result = SourcifySourceSchema.parse(response)

    if (!result.deployment.transactionHash) {
      return undefined
    }

    return Hash256(result.deployment.transactionHash)
  }

  async callWithRetries(
    address: string,
    maxAttempts?: number,
  ): Promise<unknown> {
    return await callWithBackoff(() => this.call(address), {
      maxAttempts,
      random: Math.random,
      isPermanentError: isPermanentHttpError,
      retryCallback: (attempts, error) => {
        this.logger.warn('Retrying', { attempts, error })
      },
    })
  }

  private async call(address: string): Promise<unknown | null> {
    const fields = [
      'abi',
      'sources',
      'compilation',
      'creationBytecode',
      'deployment',
    ]
    const url = `${this.url}/v2/contract/${this.chainId}/${address}?fields=${fields.join(',')}`

    const response = await this.httpClient.fetchRaw(url, {
      timeout: this.timeoutMs,
    })

    // Not verified
    if (response.status === 404) {
      return null
    }

    // A chain Sourcify does not know has no verified contracts there.
    if (response.status === 400 && (await isUnsupportedChain(response))) {
      return null
    }

    if (!response.ok) {
      throw new SourcifyError('HTTP error', {
        cause: { status: response.status, statusText: response.statusText },
      })
    }

    const json = await response.json()

    return json
  }

  getFirstTxTimestamp(_address: EthereumAddress): Promise<UnixTime> {
    throw new Error(notImplementedMessage('getFirstTxTimestamp'))
  }

  getAtMost10RecentOutgoingTxs(
    _address: EthereumAddress,
    _blockNumber: number,
  ): Promise<{ input: string; to: EthereumAddress; hash: Hash256 }[]> {
    throw new Error(notImplementedMessage('getAtMost10RecentOutgoingTxs'))
  }

  getBlockNumberAtOrBefore(_timestamp: UnixTime): Promise<number> {
    throw new Error(notImplementedMessage('getBlockNumberAtOrBefore'))
  }
}

async function isUnsupportedChain(response: {
  json(): Promise<unknown>
}): Promise<boolean> {
  const body = SourcifyErrorSchema.safeParse(
    await response.json().catch(() => undefined),
  )
  return body.success && body.data.customCode === 'unsupported_chain'
}

function toHumanReadableAbi(abi: SourcifyAbi) {
  return new utils.Interface(abi as string[]).format(
    utils.FormatTypes.full,
  ) as string[]
}

function decodeSourcifySource(
  name: string,
  sources: SourcifySources,
  solidityVersion: string,
) {
  const amountOfSources = Object.keys(sources).length

  if (amountOfSources === 1) {
    const extension = solidityVersion.startsWith('vyper') ? 'vy' : 'sol'
    // biome-ignore lint/style/noNonNullAssertion: we've checked the length
    const onlySource = Object.values(sources)[0]!

    return {
      [`${name}.${extension}`]: onlySource.content,
    }
  }

  return Object.fromEntries(
    Object.entries(sources).map(([name, { content }]) => [name, content]),
  )
}

// Sources can declare the root contract in more than one file (e.g. the same
// path with and without a leading slash), so pin the file sourcify compiled.
function getRootFile(
  fullyQualifiedName: string | undefined,
  files: Record<string, string>,
): string | undefined {
  if (fullyQualifiedName === undefined || Object.keys(files).length <= 1) {
    return undefined
  }
  const path = fullyQualifiedName.slice(0, fullyQualifiedName.lastIndexOf(':'))
  return path in files ? path : undefined
}

const SourcifyErrorSchema = v.object({ customCode: v.string() })

const SourcifyAbiSchema = v.array(v.unknown())
type SourcifyAbi = v.infer<typeof SourcifyAbiSchema>

const SourcifySourcesSchema = v.record(
  v.string(),
  v.object({
    content: v.string(),
  }),
)
type SourcifySources = v.infer<typeof SourcifySourcesSchema>

const SourcifySourceSchema = v.object({
  abi: SourcifyAbiSchema,
  compilation: v.object({
    language: v.string(),
    compiler: v.string(),
    compilerVersion: v.string(),
    compilerSettings: v.object({
      remappings: v.array(v.string()).optional(),
      optimizer: v
        .object({
          enabled: v.boolean().optional(),
          runs: v.number().optional(),
        })
        .optional(),
      evmVersion: v.string().optional(),
      viaIR: v.boolean().optional(),
      metadata: v
        .object({
          bytecodeHash: v.string().optional(),
          useLiteralContent: v.boolean().optional(),
          appendCBOR: v.boolean().optional(),
        })
        .optional(),
      debug: v
        .object({
          revertStrings: v.string(),
          debugInfo: v.array(v.string()).optional(),
        })
        .optional(),
    }),
    name: v.string(),
    fullyQualifiedName: v.string().optional(),
  }),
  creationBytecode: v.object({
    transformationValues: v.union([
      v.object({
        constructorArguments: v.string().optional(),
      }),
      v.null(),
    ]),
  }),
  sources: v.record(
    // name
    v.string(),
    v.object({
      // source code
      content: v.string(),
    }),
  ),
  deployment: v.object({
    transactionHash: v.union([v.string(), v.null()]),
  }),
})

function notImplementedMessage(feature: string) {
  return `Sourcify feature not implemented: sourcify only supports source code fetching. ${feature} is not supported by this explorer.`
}
