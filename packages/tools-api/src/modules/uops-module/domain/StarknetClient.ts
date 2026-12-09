import type { Block } from '@l2beat/shared-pure'
import { type Parser, v } from '@l2beat/validate'
import type { BlockClient } from './ChainService'

// Starknet's JSON-RPC error code for a transaction hash it does not know
const TRANSACTION_HASH_NOT_FOUND = 29

// TODO: To be replaced by BlockProvider from @l2beat/shared
export class StarknetClient implements BlockClient {
  constructor(private readonly url: string) {}

  async getLatestBlockNumber(): Promise<number> {
    const block = await this.request(
      'starknet_getBlockWithTxHashes',
      ['latest'],
      StarknetBlockHeader,
    )
    return block.block_number
  }

  async getBlockWithTransactions(blockNumber: number): Promise<Block> {
    const block = await this.request(
      'starknet_getBlockWithTxs',
      [{ block_number: blockNumber }],
      StarknetBlock,
    )
    return {
      number: block.block_number,
      timestamp: block.timestamp,
      hash: block.block_hash,
      logsBloom: 'UNSUPPORTED',
      transactions: block.transactions.map((tx: StarknetApiTransaction) => ({
        hash: tx.transaction_hash,
        data: tx.calldata ?? [],
        type: tx.type,
        from: tx.sender_address ?? '',
      })),
    }
  }

  async getTransactionBlockNumber(hash: string): Promise<number | undefined> {
    const json = await this.post('starknet_getTransactionReceipt', [hash])
    const error = StarknetError.safeParse(json)
    if (error.success && error.data.error.code === TRANSACTION_HASH_NOT_FOUND) {
      return undefined
    }
    return StarknetReceipt.parse(RpcResult.parse(json).result).block_number
  }

  private async request<T>(
    method: string,
    params: unknown[],
    result: Parser<T>,
  ): Promise<T> {
    const json = await this.post(method, params)
    return result.parse(RpcResult.parse(json).result)
  }

  private async post(method: string, params: unknown[]): Promise<unknown> {
    const response = await fetch(this.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', method, params, id: 1 }),
    })
    if (!response.ok) {
      throw new Error(`Starknet ${method} request failed`, {
        cause: { status: response.status },
      })
    }
    return await response.json()
  }
}

const RpcResult = v.object({ result: v.unknown() })

const Integer = v.number().check((n) => Number.isInteger(n))

const StarknetBlockHeader = v.object({
  block_number: Integer,
  timestamp: Integer,
})

const StarknetTransaction = v.object({
  type: v.string(),
  calldata: v.array(v.string()).optional(),
  transaction_hash: v.string(),
  sender_address: v.string().optional(),
})

type StarknetApiTransaction = v.infer<typeof StarknetTransaction>

const StarknetBlock = v.object({
  block_hash: v.string(),
  block_number: Integer,
  timestamp: Integer,
  transactions: v.array(StarknetTransaction),
})

const StarknetReceipt = v.object({
  // Missing while the transaction is not in a block yet
  block_number: Integer.optional(),
})

const StarknetError = v.object({
  error: v.object({ code: v.number() }),
})
