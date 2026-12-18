import type { Logger } from '@l2beat/backend-tools'
import {
  type BlockHeader,
  type CallParameters,
  type EVMBlock,
  type EVMBlockWithTransactions,
  type EVMFeeHistory,
  type EVMLog,
  type EVMTransaction,
  type LogsTopicFilter,
  type MulticallV3Client,
  type MulticallV3Response,
  type Receipt,
  RpcClient,
  type RpcTransactionTrace,
} from '@l2beat/shared'
import { Bytes, type EthereumAddress } from '@l2beat/shared-pure'
import {
  buildLogsSnapshotKey,
  buildSnapshotKey,
  type ExampleInputs,
} from './service'

interface Dependencies {
  chain: string
  multicallClient?: MulticallV3Client
  inputs: ExampleInputs
  logger: Logger
}

export class RpcReplay implements Omit<RpcClient, 'ethRpcClient'> {
  getRateLimit() {
    return undefined
  }

  chain: string
  constructor(private readonly $: Dependencies) {
    this.chain = $.chain
  }

  static create(deps: Dependencies) {
    const logger = deps.logger.for(RpcClient.name).tag({ source: deps.chain })

    return new RpcReplay({
      chain: deps.chain,
      multicallClient: deps.multicallClient,
      inputs: deps.inputs,
      logger,
    })
  }

  isMulticallDeployed(blockNumber: number): boolean {
    return !!(
      this.$.multicallClient && this.$.multicallClient.sinceBlock <= blockNumber
    )
  }

  getLatestBlockNumber(): Promise<number> {
    const key = this.buildSnapshotKey(['latestBlockNumber'])
    const snapshot = this.$.inputs.readRpc<number>(key)
    if (snapshot) {
      return Promise.resolve(snapshot)
    }

    throw new ReplayError(key)
  }

  getBlockWithTransactions(
    blockNumber: number | 'latest',
  ): Promise<EVMBlockWithTransactions> {
    const key = this.buildSnapshotKey([
      'blockWithTransactions',
      blockNumber.toString(),
    ])
    const snapshot = this.$.inputs.readRpc<EVMBlockWithTransactions>(key)
    if (snapshot) {
      return Promise.resolve(snapshot)
    }
    throw new ReplayError(key)
  }

  async getBlockHeader(blockNumber: number | 'latest'): Promise<BlockHeader> {
    return await this.getBlock(blockNumber, false)
  }

  async getBlockTimestamp(blockNumber: number): Promise<number> {
    const header = await this.getBlockHeader(blockNumber)
    return header.timestamp
  }

  getBlockParentBeaconRoot(blockNumber: number): Promise<string> {
    const key = this.buildSnapshotKey([
      'blockParentBeaconRoot',
      blockNumber.toString(),
    ])
    const snapshot = this.$.inputs.readRpc<string>(key)
    if (snapshot) {
      return Promise.resolve(snapshot)
    }

    throw new ReplayError(key)
  }

  getBlock(blockNumber: 'latest' | number, includeTxs: false): Promise<EVMBlock>
  getBlock(
    blockNumber: 'latest' | number,
    includeTxs: true,
  ): Promise<EVMBlockWithTransactions>
  getBlock(
    blockNumber: number | 'latest',
    includeTxs: boolean,
  ): Promise<EVMBlock | EVMBlockWithTransactions> {
    const key = this.buildSnapshotKey([
      'block',
      blockNumber.toString(),
      includeTxs.toString(),
    ])
    const snapshot = this.$.inputs.readRpc<EVMBlock | EVMBlockWithTransactions>(
      key,
    )
    if (snapshot) {
      return Promise.resolve(snapshot)
    }

    throw new ReplayError(key)
  }

  async getBlockTimestamps(
    blockNumbers: number[],
  ): Promise<Map<number, number>> {
    const blocks = await Promise.all(
      blockNumbers.map((blockNumber) => this.getBlock(blockNumber, false)),
    )
    return new Map(blocks.map((block) => [block.number, block.timestamp]))
  }

  getTransaction(txHash: string): Promise<EVMTransaction> {
    const key = this.buildSnapshotKey(['transaction', txHash])
    const snapshot = this.$.inputs.readRpc<EVMTransaction>(key)
    if (snapshot) {
      return Promise.resolve(snapshot)
    }

    throw new ReplayError(key)
  }

  getTransactionReceipt(txHash: string): Promise<Receipt> {
    const key = this.buildSnapshotKey(['transactionReceipt', txHash])
    const snapshot = this.$.inputs.readRpc<Receipt>(key)
    if (snapshot) {
      return Promise.resolve(snapshot)
    }

    throw new ReplayError(key)
  }

  getTransactionReceipts(txHashes: string[]): Promise<Receipt[]> {
    return Promise.all(txHashes.map((h) => this.getTransactionReceipt(h)))
  }

  getBlockReceipts(blockNumber: number): Promise<Receipt[]> {
    const key = this.buildSnapshotKey(['blockReceipts', blockNumber.toString()])
    const snapshot = this.$.inputs.readRpc<Receipt[]>(key)
    if (snapshot) {
      return Promise.resolve(snapshot)
    }

    throw new ReplayError(key)
  }

  getBlockCallFrames(blockNumber: number): Promise<RpcTransactionTrace[]> {
    const key = this.buildSnapshotKey([
      'blockCallFrames',
      blockNumber.toString(),
    ])
    const snapshot = this.$.inputs.readRpc<RpcTransactionTrace[]>(key)
    if (snapshot) {
      return Promise.resolve(snapshot)
    }

    throw new ReplayError(key)
  }

  getBalance(
    holder: EthereumAddress,
    blockNumber: number | 'latest',
  ): Promise<bigint> {
    const key = this.buildSnapshotKey([
      'balance',
      holder.toString(),
      blockNumber.toString(),
    ])
    const snapshot = this.$.inputs.readRpc<string>(key)
    if (snapshot) {
      return Promise.resolve(BigInt(snapshot))
    }

    throw new ReplayError(key)
  }

  getLogs(
    from: number,
    to: number,
    addresses?: string[],
    topics?: LogsTopicFilter,
  ): Promise<EVMLog[]> {
    const key = this.buildSnapshotKey(
      buildLogsSnapshotKey(from, to, addresses, topics),
    )
    const snapshot = this.$.inputs.readRpc<EVMLog[]>(key)
    if (snapshot) {
      return Promise.resolve(snapshot)
    }

    throw new ReplayError(key)
  }

  getFeeHistory(
    blockCount: number,
    newestBlock: number,
    rewardPercentiles: number[],
  ): Promise<EVMFeeHistory> {
    const percentilesKey = rewardPercentiles.join(',')
    const key = this.buildSnapshotKey([
      'feeHistory',
      blockCount.toString(),
      newestBlock.toString(),
      percentilesKey,
    ])
    const snapshot = this.$.inputs.readRpc<EVMFeeHistory>(key)
    if (snapshot) {
      return Promise.resolve(snapshot)
    }

    throw new ReplayError(key)
  }

  getMaxPriorityFeePerGas(): Promise<bigint> {
    const key = this.buildSnapshotKey(['maxPriorityFeePerGas'])
    const snapshot = this.$.inputs.readRpc<string>(key)
    if (snapshot) {
      return Promise.resolve(BigInt(snapshot))
    }

    throw new ReplayError(key)
  }

  call(
    callParams: CallParameters,
    blockNumber: number | 'latest',
  ): Promise<Bytes> {
    const key = this.buildSnapshotKey([
      'call',
      callParams.to.toString(),
      callParams.input.toString(),
      blockNumber.toString(),
    ])
    const snapshot = this.$.inputs.readRpc<string>(key)

    if (snapshot) {
      return Promise.resolve(Bytes.fromHex(snapshot))
    }

    throw new ReplayError(key)
  }

  multicall(
    calls: CallParameters[],
    blockNumber: number,
  ): Promise<MulticallV3Response[]> {
    const callsKey = calls
      .map((c) => buildSnapshotKey([c.to.toString(), c.input.toString()]))
      .join('|')
    const key = this.buildSnapshotKey([
      'multicall',
      blockNumber.toString(),
      callsKey,
    ])
    const snapshot = this.$.inputs.readRpc<MulticallV3Response[]>(key)

    if (snapshot) {
      return Promise.resolve(snapshot)
    }

    throw new ReplayError(key)
  }

  private buildSnapshotKey(params: string[]): string {
    return buildSnapshotKey([this.$.chain, ...params])
  }
}

class ReplayError extends Error {
  constructor(key: string) {
    super(`missing rpc snapshot data - ${key}`)
    this.name = 'ReplayError'
  }
}
