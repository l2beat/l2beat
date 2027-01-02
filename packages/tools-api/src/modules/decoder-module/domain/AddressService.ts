import { assert } from '@l2beat/shared-pure'
import { toFunctionSelector } from 'viem'
import { decodeAddress } from '../../../config/address'
import type { Address, Chain, DiscoveredConfig } from '../../../config/types'
import type { ChainRpcClient } from '../../../third-party/ChainRpcClient'
import type {
  ContractInfo,
  EtherscanClient,
} from '../../../third-party/EtherscanClient'
import { type AddressAlias, findAddressAlias } from './addressAlias'
import { type Expiring, LookupCache } from './LookupCache'

// Covers a review of one transaction: repeat views and co-signers who open the
// same link. Short, because people verify a contract and then reload, proxies
// get upgraded, and wallets change their EIP-7702 delegate.
const CHANGEABLE_LIFETIME_MS = 5 * 60 * 1000
// Verified source does not change, but Etherscan may learn only later that the
// contract is a proxy, so this is an hour and not days.
const VERIFIED_LIFETIME_MS = 60 * 60 * 1000
// About 10 MB when every contract has 50 functions, 100 MB when all have 500.
const CACHED_ADDRESSES_MAX = 1_000
// EIP-7702: the code of such a wallet is this prefix and the delegate's address.
const DELEGATED_WALLET_PREFIX = '0xef0100'

export interface FunctionAbi {
  selector: `0x${string}`
  signature: string
}

export interface AddressInfo {
  address: Address
  name?: string
  alias?: AddressAlias
  explorerLink: string
  eoa?: boolean
  unverified?: boolean
  fromDiscovery?: boolean
  token?: {
    name: string
    decimals: number
  }
  abi: FunctionAbi[]
}

export interface IAddressService {
  lookup(address: Address): Promise<AddressInfo>
}

export class AddressService implements IAddressService {
  private cache = new LookupCache<AddressInfo>(CACHED_ADDRESSES_MAX)

  constructor(
    private chainRpcClient: ChainRpcClient,
    private etherscanClient: EtherscanClient,
    private discovered: DiscoveredConfig,
    private tokens: Record<Address, { name: string; decimals: number }>,
    private chains: Chain[],
  ) {}

  lookup(address: Address): Promise<AddressInfo> {
    return this.cache.get(address, () => this.fetchInfo(address))
  }

  private async fetchInfo(address: Address): Promise<Expiring<AddressInfo>> {
    const token = this.tokens[address]
    const [shortChainName, noprefix] = decodeAddress(address)

    const chain = this.chains.find((x) => x.shortName === shortChainName)
    assert(chain, `No chain found for ${shortChainName}`)

    const code = await this.chainRpcClient.getCode(noprefix, chain)
    const isEoa = code === '0x'
    const skipEtherscan =
      !chain.etherscanApi || (isEoa && (await this.hasSentTx(noprefix, chain)))
    const contractInfo = skipEtherscan
      ? undefined
      : await this.etherscanClient.getContractInfo(chain.chainId, noprefix)

    let implementationInfo: ContractInfo | undefined
    if (contractInfo?.implementation) {
      implementationInfo = await this.etherscanClient.getContractInfo(
        chain.chainId,
        contractInfo?.implementation,
      )
    }

    const discoveryName = this.discovered.names[address]
    const discoveryAbi = this.discovered.abis[address]

    const abi = (contractInfo?.abi ?? [])
      .concat(implementationInfo?.abi ?? [])
      .concat(discoveryAbi ?? [])
      .filter((x) => x.startsWith('function '))
      .filter((x, i, a) => a.indexOf(x) === i)
      .map(
        (x): FunctionAbi => ({
          selector: toFunctionSelector(x),
          signature: x,
        }),
      )

    const unverified =
      !isEoa &&
      ((contractInfo && !contractInfo.verified) ||
        (implementationInfo && !implementationInfo.verified))

    const name =
      discoveryName ||
      implementationInfo?.name ||
      contractInfo?.name ||
      undefined

    return {
      value: {
        address,
        name,
        alias: findAddressAlias(noprefix, chain.chainId, this.discovered.names),
        eoa: isEoa,
        fromDiscovery: !!discoveryName || !!discoveryAbi,
        unverified,
        token,
        explorerLink: `${chain.explorerUrl}/address/${noprefix}`,
        abi,
      },
      lifetimeMs: getLifetimeMs(code, contractInfo),
    }
  }

  // Etherscan keeps the source of destroyed contracts, which have no code
  // either. Destroying a contract resets its nonce, so an address without code
  // but with a nonce can only be a wallet, and Etherscan has nothing on it.
  private async hasSentTx(
    address: `0x${string}`,
    chain: Chain,
  ): Promise<boolean> {
    try {
      return (await this.chainRpcClient.getNonce(address, chain)) > 0
    } catch {
      return false
    }
  }
}

function getLifetimeMs(code: unknown, contractInfo?: ContractInfo): number {
  // JsonRpcClient returns undefined for some RPC errors. The answer is then a
  // guess, good enough to show once but not to keep.
  if (typeof code !== 'string') return 0

  const isContract = code !== '0x' && !code.startsWith(DELEGATED_WALLET_PREFIX)
  // An empty ABI can mean that Etherscan sent one we could not parse.
  const isSettled =
    isContract &&
    contractInfo?.verified &&
    contractInfo.abi.length > 0 &&
    !contractInfo.implementation
  return isSettled ? VERIFIED_LIFETIME_MS : CHANGEABLE_LIFETIME_MS
}
