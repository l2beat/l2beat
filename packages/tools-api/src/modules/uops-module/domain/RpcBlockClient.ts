import type { RpcClientCompat } from '@l2beat/shared'
import type { Block } from '@l2beat/shared-pure'
import type { BlockClient } from './ChainService'

export class RpcBlockClient implements BlockClient {
  constructor(private readonly rpc: RpcClientCompat) {}

  getLatestBlockNumber(): Promise<number> {
    return this.rpc.getLatestBlockNumber()
  }

  getBlockWithTransactions(blockNumber: number): Promise<Block> {
    return this.rpc.getBlockWithTransactions(blockNumber)
  }

  async getTransactionBlockNumber(hash: string): Promise<number | undefined> {
    try {
      const tx = await this.rpc.getTransaction(hash)
      return tx.blockNumber ?? undefined
    } catch (error) {
      // Any other failure is the RPC's, not proof the transaction is missing
      if (error instanceof Error && error.name === 'NotFoundOnRpcError') {
        return undefined
      }
      throw error
    }
  }
}
