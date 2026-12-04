import type { Block } from '@l2beat/shared-pure'
import type { CountedBlock } from '../types'
import type { Counter } from './Counter'
import type { NameService } from './NameService'

export interface BlockClient {
  getLatestBlockNumber(): Promise<number>
  getBlockWithTransactions(blockNumber: number): Promise<Block>
  /** Undefined when the chain does not have the transaction in a block */
  getTransactionBlockNumber(hash: string): Promise<number | undefined>
}

export class ChainService {
  constructor(
    private readonly client: BlockClient,
    private readonly counter: Counter,
    private readonly countSystemTransactions: (blockNumber: number) => number,
    private readonly nameService?: NameService,
  ) {}

  async getBlockNumber(): Promise<number> {
    return await this.client.getLatestBlockNumber()
  }

  async getBlock(blockNumber: number): Promise<CountedBlock> {
    const block = await this.client.getBlockWithTransactions(blockNumber)
    const countedBlock = this.counter.countForBlock(block)
    const systemTransactions = this.countSystemTransactions(block.number)
    for (const tx of countedBlock.transactions.slice(0, systemTransactions)) {
      tx.excluded = true
    }
    await this.nameService?.fillNames(countedBlock)
    return countedBlock
  }

  async getTransactionBlockNumber(hash: string): Promise<number | undefined> {
    return await this.client.getTransactionBlockNumber(hash)
  }
}
