import { v } from '@l2beat/validate'
import { createPublicClient, http, parseAbi } from 'viem'
import type { Address, Chain } from '../config/types'
import { JsonRpcClient } from './JsonRpcClient'

export interface BasicTxInfo {
  to: Address
  data: `0x${string}`
}

export class ChainRpcClient {
  private client = new JsonRpcClient()

  constructor(private rpcUrls: Record<number, string>) {}

  async getSafeState(address: `0x${string}`, chain: Chain) {
    const client = createPublicClient({
      transport: http(this.url(chain), { timeout: 15_000, retryCount: 1 }),
    })
    const blockNumber = await client.getBlockNumber()
    const abi = parseAbi([
      'function nonce() view returns (uint256)',
      'function VERSION() view returns (string)',
    ])
    const [nonce, version] = await Promise.all([
      client.readContract({ address, abi, functionName: 'nonce', blockNumber }),
      client.readContract({
        address,
        abi,
        functionName: 'VERSION',
        blockNumber,
      }),
    ])
    return {
      nonce: nonce.toString(),
      version,
      blockNumber: blockNumber.toString(),
    }
  }

  getCode(address: `0x${string}`, chain: Chain): Promise<unknown> {
    return this.client.call(this.url(chain), {
      method: 'eth_getCode',
      params: [address, 'latest'],
    })
  }

  async getNonce(address: `0x${string}`, chain: Chain): Promise<number> {
    const nonce = await this.client.call(this.url(chain), {
      method: 'eth_getTransactionCount',
      params: [address, 'latest'],
    })
    return Number(nonce)
  }

  async getTransaction(
    hash: `0x${string}`,
    chain: Chain,
  ): Promise<BasicTxInfo | undefined> {
    const tx = await this.client.call(this.url(chain), {
      method: 'eth_getTransactionByHash',
      params: [hash],
    })
    if (!tx) {
      return undefined
    }
    const response = TransactionResponse.safeParse(tx)
    if (!response.success) {
      return undefined
    }
    return {
      data: response.data.input.toLowerCase() as `0x${string}`,
      to: `${chain.shortName}:${response.data.to.toLowerCase()}` as Address,
    }
  }

  private url(chain: Chain) {
    const url = this.rpcUrls[chain.chainId]
    if (url === undefined) {
      throw new Error('No RPC URL for chain', {
        cause: { chainId: chain.chainId },
      })
    }
    return url
  }
}

const TransactionResponse = v.object({
  input: v.string().check((v) => /^0x[a-f\d]*$/i.test(v)),
  to: v.string().check((v) => /^0x[a-f\d]{40}$/i.test(v)),
})
