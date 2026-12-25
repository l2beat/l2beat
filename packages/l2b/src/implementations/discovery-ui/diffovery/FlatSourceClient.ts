import { Logger } from '@l2beat/backend-tools'
import {
  AllProviders,
  asStructured,
  type ContractSource,
  codeIsEOA,
  flattenStartingFrom,
  getChainConfigs,
  getChainFullName,
  getDiscoveryPaths,
  type IProvider,
  REUSABLE_CACHE_INVOCATIONS,
  SQLiteCache,
} from '@l2beat/discovery'
import { HttpClient } from '@l2beat/shared'
import { ChainSpecificAddress, toPrettyJson } from '@l2beat/shared-pure'
import { BigNumber, utils } from 'ethers'

export type FlatSource =
  | { kind: 'eoa'; name: string; flat: string }
  | { kind: 'unverified'; name: string; flat: string }
  | { kind: 'non-solidity'; name: string; flat: string }
  | { kind: 'flat'; name: string; flat: string; constructorArguments: string }

export class FlatSourceClient {
  private cache = new Map<string, FlatSource>()
  private sourceProviders = new Map<string, Promise<IProvider>>()
  private lookupsInFlight = 0

  constructor(
    private readonly discoveryCache = new SQLiteCache(
      getDiscoveryPaths().cache,
    ),
    private readonly allProviders = new AllProviders(
      getChainConfigs(),
      new HttpClient(),
      discoveryCache,
      Logger.SILENT,
    ),
  ) {}

  // Background work shares the explorers' rate limiters with visitors, so it
  // has to stand aside while one is waiting.
  get isServingVisitors(): boolean {
    return this.lookupsInFlight > 0
  }

  getFlat(address: ChainSpecificAddress): Promise<FlatSource> {
    return this.asVisitor(() => this.fetchFlat(address))
  }

  // For addresses discovery already knows are contracts. Skipping the bytecode
  // check leaves only getSource, which the persistent cache answers.
  getContractFlat(address: ChainSpecificAddress): Promise<FlatSource> {
    return this.asVisitor(async () =>
      toFlatSource(await this.fetchSource(address)),
    )
  }

  // Unlike getContractFlat, never asks a preferred explorer whether it has
  // verified the contract since, so it needs no network.
  async getCachedContractFlat(
    address: ChainSpecificAddress,
  ): Promise<FlatSource | undefined> {
    const cached = await this.discoveryCache.get(sourceCacheKey(address))
    return cached === undefined
      ? undefined
      : toFlatSource(JSON.parse(cached) as ContractSource)
  }

  async findUncachedSources(
    addresses: ChainSpecificAddress[],
  ): Promise<ChainSpecificAddress[]> {
    const missing = new Set(
      await this.discoveryCache.findMissingKeys(addresses.map(sourceCacheKey)),
    )
    return addresses.filter((a) => missing.has(sourceCacheKey(a)))
  }

  async fetchSource(address: ChainSpecificAddress): Promise<ContractSource> {
    const provider = await this.getSourceProvider(
      ChainSpecificAddress.chain(address),
    )
    return provider.getSource(address)
  }

  private async asVisitor<T>(lookup: () => Promise<T>): Promise<T> {
    this.lookupsInFlight++
    try {
      return await lookup()
    } finally {
      this.lookupsInFlight--
    }
  }

  private async fetchFlat(address: ChainSpecificAddress): Promise<FlatSource> {
    const cacheKey = address.toString()
    const cached = this.cache.get(cacheKey)
    if (cached !== undefined) {
      return cached
    }

    const provider = await this.getProvider(ChainSpecificAddress.chain(address))

    const code = await provider.getBytecode(address)
    if (codeIsEOA(code)) {
      const result: FlatSource = {
        kind: 'eoa',
        name: 'EOA',
        flat: '// NOTE: Address is an EOA, does not have source code',
      }
      this.cache.set(cacheKey, result)
      return result
    }

    const result = toFlatSource(await provider.getSource(address))
    if (result.kind !== 'unverified') {
      this.cache.set(cacheKey, result)
    }
    return result
  }

  // A source does not depend on the block, so one provider serves every call.
  private getSourceProvider(shortChain: string): Promise<IProvider> {
    const cached = this.sourceProviders.get(shortChain)
    if (cached !== undefined) {
      return cached
    }
    const provider = this.getProvider(shortChain)
    this.sourceProviders.set(shortChain, provider)
    provider.catch(() => this.sourceProviders.delete(shortChain))
    return provider
  }

  private async getProvider(shortChain: string): Promise<IProvider> {
    const chain = getChainFullName(shortChain)
    const blockNumber = await this.allProviders.getLatestBlockNumber(chain)
    return this.allProviders.getByBlockNumber(chain, blockNumber)
  }
}

// The key getSource stores a verified source under.
function sourceCacheKey(address: ChainSpecificAddress): string {
  const chain = getChainFullName(ChainSpecificAddress.chain(address))
  const rawAddress = ChainSpecificAddress.address(address)
  return `${chain}.${REUSABLE_CACHE_INVOCATIONS.getSource}.${rawAddress}`
}

function toFlatSource(source: ContractSource): FlatSource {
  const name = source.name.length > 0 ? source.name : 'Unknown'
  if (!source.isVerified) {
    return {
      kind: 'unverified',
      name,
      flat: '// NOTE: Source code for this address has not been verified',
    }
  }

  const input = Object.entries(source.files)
    .map(([fileName, content]) => ({ path: fileName, content }))
    .filter((e) => e.path.endsWith('.sol'))

  if (input.length === 0) {
    return {
      kind: 'non-solidity',
      name,
      flat: '// NOTE: DIFFOVERY currently does not support non-solidity contracts',
    }
  }

  const flat = flattenStartingFrom(
    source.name,
    source.rootFile,
    input,
    source.remappings,
    { includeAll: true },
  )
  return {
    kind: 'flat',
    name,
    flat,
    constructorArguments: decodeConstructorArguments(source),
  }
}

function decodeConstructorArguments(source: ContractSource): string {
  if (source.constructorArguments.length === 0) {
    return 'No constructor arguments'
  }

  try {
    const abi = new utils.Interface(source.abi)
    const fragment = abi.fragments.find((x) => x.type === 'constructor')
    if (!fragment) {
      return 'Constructor arguments present but no constructor found in ABI'
    }

    const decoded = toReadable(
      utils.defaultAbiCoder.decode(
        fragment.inputs,
        '0x' + source.constructorArguments,
      ),
    )
    const rawResult = normalizeDecodedConstructorArguments(
      decoded,
      fragment.inputs.length,
    )

    const structured = asStructured(rawResult, fragment.inputs)

    return toPrettyJson(structured).trim()
  } catch {
    return 'Error during decoding constructor arguments'
  }
}

function normalizeDecodedConstructorArguments(
  decoded: Readable,
  inputLength: number,
): Readable {
  if (inputLength !== 1 || !Array.isArray(decoded)) {
    return decoded
  }
  return decoded[0] ?? decoded
}

export type Readable = string | number | boolean | Readable[]

function toReadable(value: utils.Result): Readable {
  if (Array.isArray(value)) {
    return value.map(toReadable)
  }
  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return value
  }
  if (BigNumber.isBigNumber(value)) {
    if (
      value.gt(Number.MAX_SAFE_INTEGER.toString()) ||
      value.lt(Number.MIN_SAFE_INTEGER.toString())
    ) {
      return value.toString()
    }
    return value.toNumber()
  }
  return `${value}`
}
