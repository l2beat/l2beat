import { EthereumAddress } from '@l2beat/shared-pure'
import { type Validator, v } from '@l2beat/validate'
import { readRateLimitHeaders } from '../clients/http/rateLimitHeaders'
import {
  BATCH_REJECTED,
  isBatchRejected,
  RpcBatcher,
  type RpcBatcherOptions,
} from '../clients/rpc/RpcBatcher'
import type { RpcMetricsRecorder } from '../clients/rpc/RpcMetricsAggregator'
import type { RetryHandler } from '../tools/RetryHandler'
import type { Http, HttpResponse } from './Http'

export type BlockParameter =
  | bigint
  | 'earliest'
  | 'latest'
  | 'safe'
  | 'finalized'
  | 'pending'

export interface TransactionParameter {
  from?: EthereumAddress
  to: EthereumAddress
  gas?: bigint
  gasPrice?: bigint
  value?: bigint
  input?: string
}

export interface FilterParameter {
  fromBlock?: BlockParameter
  toBlock?: BlockParameter
  address?: EthereumAddress | EthereumAddress[]
  topics?: (string | null | (string | null)[])[]
  blockHash?: string
}

export class EthRpcClient {
  private readonly batcher: RpcBatcher

  getRateLimit() {
    return this.http.getRateLimit()
  }

  constructor(
    private http: Http,
    private url: string,
    private nextId: () => string | number = randomId,
    private timeout?: number,
    private readonly rpcMetrics?: RpcMetricsRecorder,
    batching?: RpcBatcherOptions,
    /** Retries each request, as the old client did; none when not given */
    private readonly retryHandler?: RetryHandler,
  ) {
    this.batcher = new RpcBatcher(batching)
  }

  async getChainId(): Promise<bigint> {
    const data = await this.rawCall('eth_chainId')
    return vQuantity.parse(data)
  }

  async getBlockNumber(): Promise<bigint> {
    const data = await this.rawCall('eth_blockNumber')
    return vQuantity.parse(data)
  }

  async getMaxPriorityFeePerGas(): Promise<bigint> {
    const data = await this.rawCall('eth_maxPriorityFeePerGas')
    return vQuantity.parse(data)
  }

  async getGasPrice(): Promise<bigint> {
    const data = await this.rawCall('eth_gasPrice')
    return vQuantity.parse(data)
  }

  async getBalance(
    address: EthereumAddress,
    block: BlockParameter,
  ): Promise<bigint> {
    const data = await this.rawCall('eth_getBalance', [
      address,
      encodeBlock(block),
    ])
    return vQuantity.parse(data)
  }

  async getStorageAt(
    address: EthereumAddress,
    position: bigint,
    block: BlockParameter,
  ): Promise<string> {
    const data = await this.rawCall('eth_getStorageAt', [
      address,
      encodeQuantity(position),
      encodeBlock(block),
    ])
    return Bytes32Response.parse(data)
  }

  async getTransactionCount(
    address: EthereumAddress,
    block: BlockParameter,
  ): Promise<bigint> {
    const data = await this.rawCall('eth_getTransactionCount', [
      address,
      encodeBlock(block),
    ])
    return vQuantity.parse(data)
  }

  async getCode(
    address: EthereumAddress,
    block: BlockParameter,
  ): Promise<string> {
    const data = await this.rawCall('eth_getCode', [
      address,
      encodeBlock(block),
    ])
    return BytesResponse.parse(data)
  }

  async sendRawTransaction(signedTransaction: string): Promise<string> {
    const data = await this.rawCall('eth_sendRawTransaction', [
      signedTransaction,
    ])
    return Bytes32Response.parse(data)
  }

  async call(
    transaction: TransactionParameter,
    block: BlockParameter,
  ): Promise<
    { reverted: false; data: string } | { reverted: true; reason: string }
  > {
    let data: unknown
    try {
      data = await this.rawCall('eth_call', [
        encodeTransaction(transaction),
        encodeBlock(block),
      ])
    } catch (e) {
      if (isRevert(e)) {
        return { reverted: true, reason: e.message }
      }
      throw e
    }
    const result = BytesResponse.parse(data)
    return { reverted: false, data: result }
  }

  async estimateGas(
    transaction: TransactionParameter,
    block: BlockParameter,
  ): Promise<
    { reverted: false; gas: bigint } | { reverted: true; reason: string }
  > {
    let data: unknown
    try {
      data = await this.rawCall('eth_estimateGas', [
        encodeTransaction(transaction),
        encodeBlock(block),
      ])
    } catch (e) {
      if (isRevert(e)) {
        return { reverted: true, reason: e.message }
      }
      throw e
    }
    const result = vQuantity.parse(data)
    return { reverted: false, gas: result }
  }

  async getBlockByNumber(
    block: BlockParameter,
    includeTransactions: false,
  ): Promise<RpcBlock | null>
  async getBlockByNumber(
    block: BlockParameter,
    includeTransactions: true,
  ): Promise<RpcBlockWithTransactions | null>
  async getBlockByNumber(
    block: BlockParameter,
    includeTransactions: boolean,
  ): Promise<RpcBlock | RpcBlockWithTransactions | null> {
    const data = await this.rawCall('eth_getBlockByNumber', [
      encodeBlock(block),
      includeTransactions,
    ])
    return includeTransactions
      ? BlockWithTransactionsResponse.parse(data)
      : BlockResponse.parse(data)
  }

  /** Without transactions, in batch requests, in the order of `blocks` */
  async getBlocksByNumber(
    blocks: BlockParameter[],
  ): Promise<(RpcBlock | null)[]> {
    const data = await this.rawBatchCall(
      'eth_getBlockByNumber',
      blocks.map((block) => [encodeBlock(block), false]),
    )
    return data.map((item) => BlockResponse.parse(item))
  }

  async getBlockByHash(
    hash: string,
    includeTransactions: false,
  ): Promise<RpcBlock | null>
  async getBlockByHash(
    hash: string,
    includeTransactions: true,
  ): Promise<RpcBlockWithTransactions | null>
  async getBlockByHash(
    hash: string,
    includeTransactions: boolean,
  ): Promise<RpcBlock | RpcBlockWithTransactions | null> {
    const data = await this.rawCall('eth_getBlockByHash', [
      hash,
      includeTransactions,
    ])
    return includeTransactions
      ? BlockWithTransactionsResponse.parse(data)
      : BlockResponse.parse(data)
  }

  async getTransactionByHash(hash: string): Promise<RpcTransaction | null> {
    const data = await this.rawCall('eth_getTransactionByHash', [hash])
    return TransactionResponse.parse(data)
  }

  async getTransactionReceipt(hash: string): Promise<RpcReceipt | null> {
    const data = await this.rawCall('eth_getTransactionReceipt', [hash])
    return ReceiptResponse.parse(data)
  }

  /** In batch requests, in the order of `hashes` */
  async getTransactionReceipts(
    hashes: string[],
  ): Promise<(RpcReceipt | null)[]> {
    const data = await this.rawBatchCall(
      'eth_getTransactionReceipt',
      hashes.map((hash) => [hash]),
    )
    return data.map((item) => ReceiptResponse.parse(item))
  }

  async getBlockReceipts(block: BlockParameter): Promise<RpcReceipt[] | null> {
    const data = await this.rawCall('eth_getBlockReceipts', [
      encodeBlock(block),
    ])
    return BlockReceiptsResponse.parse(data)
  }

  /** One trace per transaction, in block order (`debug_traceBlockByNumber` with the call tracer) */
  async traceBlockByNumber(
    block: BlockParameter,
  ): Promise<RpcTransactionTrace[]> {
    const data = await this.rawCall('debug_traceBlockByNumber', [
      encodeBlock(block),
      { tracer: 'callTracer' },
    ])
    // Validated in place, not copied: a block's trace is about 1 MB
    return BlockTraceResponse.validate(data)
  }

  async getLogs(filter: FilterParameter): Promise<RpcLog[]> {
    const data = await this.rawCall('eth_getLogs', [encodeFilter(filter)])
    return LogsResponse.parse(data)
  }

  async getFeeHistory(
    blockCount: number,
    newestBlock: number,
    rewardPercentiles: number[],
  ): Promise<FeeHistory> {
    const data = await this.rawCall('eth_feeHistory', [
      encodeQuantity(BigInt(blockCount)),
      encodeBlock(BigInt(newestBlock)),
      rewardPercentiles,
    ])
    return FeeHistory.parse(data)
  }

  /** Results in the order of `paramsList` */
  async rawBatchCall(
    method: string,
    paramsList: unknown[],
  ): Promise<unknown[]> {
    return await this.batcher.run(
      method,
      paramsList,
      (chunk) => this.sendBatch(method, chunk),
      (params) => this.rawCall(method, params),
    )
  }

  private async sendBatch(
    method: string,
    paramsList: unknown[],
  ): Promise<unknown[] | typeof BATCH_REJECTED> {
    const ids = paramsList.map(() => this.nextId())
    // Once, so every attempt sends the same calls, as the old client did
    const body = JSON.stringify(
      paramsList.map((params, i) => ({
        jsonrpc: '2.0',
        id: ids[i],
        method,
        params,
      })),
    )
    let rejected = false

    try {
      const data = await this.retrying(() => this.fetchBatch(body))
      if (data === BATCH_REJECTED) {
        rejected = true
        return BATCH_REJECTED
      }
      // Not retried, as the old client did not: a malformed answer stays malformed
      const envelopes = v.array(JsonRpcResponse).parse(data)
      const byId = new Map(envelopes.map((envelope) => [envelope.id, envelope]))
      return ids.map((id) => {
        const envelope = byId.get(id)
        if (!envelope) {
          throw new Error('RPC call failed. ID mismatch.')
        }
        if (isErrorEnvelope(envelope)) {
          throw new Error(
            `RPC call failed. RPC code: ${envelope.error.code}, message: ${envelope.error.message}`,
          )
        }
        return envelope.result
      })
    } finally {
      // The calls of a rejected batch are recorded when sent again
      if (!rejected) {
        this.rpcMetrics?.record({ method, count: paramsList.length })
      }
    }
  }

  private async fetchBatch(
    body: string,
  ): Promise<unknown[] | typeof BATCH_REJECTED> {
    const response = await this.http.fetch(this.url, {
      method: 'POST',
      body,
      headers: { 'Content-Type': 'application/json' },
      timeout: this.timeout,
    })
    let data: unknown
    try {
      data = JSON.parse(response.body)
    } catch {}
    if (isBatchRejected(response.status, data)) {
      return BATCH_REJECTED
    }
    if (!response.ok || !Array.isArray(data)) {
      throw new Error('RPC call failed. HTTP error', {
        cause: httpCause(response),
      })
    }
    if (data.some(hasResult)) {
      this.http.answered(response.sentAt)
    }
    return data
  }

  async rawCall(method: string, params: unknown = []) {
    const body = JSON.stringify({
      jsonrpc: '2.0',
      id: this.nextId(),
      method,
      params,
    })

    try {
      const envelope = await this.retrying(() => this.fetchCall(body))
      if (isErrorEnvelope(envelope)) {
        throw new Error(
          `RPC call failed. RPC code: ${envelope.error.code}, message: ${envelope.error.message}`,
        )
      }
      return envelope.result
    } finally {
      this.rpcMetrics?.record({
        method,
      })
    }
  }

  /** Throws what a retry can fix, returns an answer to the call */
  private async fetchCall(body: string): Promise<JsonRpcResponse> {
    const response = await this.http.fetch(this.url, {
      method: 'POST',
      body,
      headers: { 'Content-Type': 'application/json' },
      timeout: this.timeout,
    })
    let data: unknown
    let jsonSuccess = true
    try {
      data = JSON.parse(response.body)
    } catch {
      jsonSuccess = false
    }
    const parsed = JsonRpcResponse.safeValidate(data)
    if (!jsonSuccess || !parsed.success) {
      throw new Error('RPC call failed. HTTP error', {
        cause: httpCause(response),
      })
    }
    const envelope = parsed.data
    // Refused with a JSON-RPC error: the old client, which the retrying
    // client stands in for, gave only the status. Interop reads the message.
    if (isErrorEnvelope(envelope) && (response.ok || !this.retryHandler)) {
      // The range holds too many logs: the caller splits it, not retries
      if (response.ok && isLimitExceededError(envelope.error)) {
        // Served, though not with logs: the old client told its limiter so too
        this.http.answered(response.sentAt)
        return envelope
      }
      throw new Error(
        `RPC call failed. RPC code: ${envelope.error.code}, message: ${envelope.error.message}`,
        response.ok ? undefined : { cause: httpCause(response) },
      )
    }
    if (!response.ok) {
      throw new Error('RPC call failed. HTTP error', {
        cause: httpCause(response),
      })
    }
    this.http.answered(response.sentAt)
    return envelope
  }

  private async retrying<T>(attempt: () => Promise<T>): Promise<T> {
    try {
      return await attempt()
    } catch (error) {
      if (!this.retryHandler) {
        throw error
      }
      return await this.retryHandler.retry(attempt, { error })
    }
  }
}

/** Sent with a status other than 2xx, so refused, whatever the body says */
export function hasErrorStatus(cause: unknown): cause is { status: number } {
  return (
    typeof cause === 'object' &&
    cause !== null &&
    'status' in cause &&
    typeof cause.status === 'number' &&
    (cause.status < 200 || cause.status >= 300)
  )
}

/** Not an error in its place: the provider served this call of the batch */
function hasResult(item: unknown): boolean {
  return typeof item === 'object' && item !== null && 'result' in item
}

function httpCause(response: HttpResponse) {
  const rateLimit = readRateLimitHeaders(response.headers)
  return {
    status: response.status,
    // What the provider says about its limit, when it says anything
    ...(Object.keys(rateLimit).length > 0 && { rateLimit }),
  }
}

function encodeBlock(block: BlockParameter) {
  if (typeof block === 'string') {
    return block
  }
  return encodeQuantity(block)
}

function encodeQuantity(value: bigint) {
  if (value < 0) {
    throw new Error('Cannot encode a negative QUANTITY.')
  }
  return `0x${value.toString(16)}`
}

function encodeTransaction(transaction: TransactionParameter) {
  const encoded: Record<string, string> = {}
  if (transaction.from) {
    encoded.from = transaction.from
  }
  encoded.to = transaction.to
  if (transaction.gas !== undefined) {
    encoded.gas = encodeQuantity(transaction.gas)
  }
  if (transaction.gasPrice !== undefined) {
    encoded.gasPrice = encodeQuantity(transaction.gasPrice)
  }
  if (transaction.value !== undefined) {
    encoded.value = encodeQuantity(transaction.value)
  }
  if (transaction.input !== undefined) {
    // Legacy nodes, e.g. l2geth serving pre-Bedrock Optimism, read only `data`.
    encoded.input = transaction.input
    encoded.data = transaction.input
  }
  return encoded
}

function encodeFilter(filter: FilterParameter) {
  const encoded: Record<string, unknown> = {}
  if (filter.fromBlock !== undefined) {
    encoded.fromBlock = encodeBlock(filter.fromBlock)
  }
  if (filter.toBlock !== undefined) {
    encoded.toBlock = encodeBlock(filter.toBlock)
  }
  if (filter.address) {
    encoded.address = filter.address
  }
  if (filter.topics) {
    encoded.topics = filter.topics
  }
  if (filter.blockHash) {
    encoded.blockHash = filter.blockHash
  }
  return encoded
}

const vQuantity = v.string().transform((value: string) => {
  if (/^0x[\da-f]+$/i.test(value)) {
    return BigInt(value)
  }
  throw new Error('Cannot decode QUANTITY.')
})

const vData = (length?: number) => v.string().transform(normalizeHex(length))
const vAddress = v.string().transform(EthereumAddress)

function normalizeHex(length?: number) {
  return function (value: string) {
    if (!/^0x[\da-f]*$/i.test(value) || value.length % 2 !== 0) {
      throw new Error('Invalid hex value.')
    }
    if (length !== undefined && value.length !== length * 2 + 2) {
      throw new Error('Invalid hex value length.')
    }
    return value.toLowerCase()
  }
}

const blockBase = {
  number: v.union([v.null(), vQuantity]),
  hash: v.union([v.null(), vData(32)]),
  parentHash: vData(32),
  // optional on celo
  nonce: v.union([v.null(), vData(8), v.literal('0x0')]).optional(),
  // optional on celo
  sha3Uncles: vData(32).optional(),
  // optional on celo
  uncles: v.array(vData(32)).optional(),
  logsBloom: vData(256),
  transactionsRoot: vData(32),
  stateRoot: vData(32),
  receiptsRoot: vData(32),
  miner: vAddress,
  // optional, despite official docs
  difficulty: vQuantity.optional(),
  // optional, despite official docs, nullable on optimism
  totalDifficulty: v.union([v.null(), vQuantity]).optional(),
  extraData: vData(),
  size: vQuantity,
  gasLimit: vQuantity,
  gasUsed: vQuantity,
  timestamp: vQuantity,
  // not mentioned in docs
  mixHash: vData(32).optional(),
  // not mentioned in docs, added after EIP-1559
  baseFeePerGas: vQuantity.optional(),
  // not mentioned in docs, added after EIP-4844
  blobGasUsed: vQuantity.optional(),
  excessBlobGas: vQuantity.optional(),
  parentBeaconBlockRoot: vData(32).optional(),
  // not mentioned in docs, added after EIP-4895
  requestsHash: vData(32).optional(),
  // Avalanche C-Chain after Helicon (ACP-194)
  settledHeight: vQuantity.optional(),
  withdrawals: v
    .array(
      v.passthroughObject({
        address: vAddress,
        amount: vQuantity,
        index: vQuantity,
        validatorIndex: vQuantity,
      }),
    )
    .optional(),
  withdrawalsRoot: vData(32).optional(),
}

export type RpcBlock = v.infer<typeof RpcBlock>
const RpcBlock = v.passthroughObject({
  ...blockBase,
  transactions: v.array(vData(32)),
})

export type RpcTransaction = v.infer<typeof RpcTransaction>
const vNullableAddress = v
  .union([vAddress, v.null()])
  .transform((value) => value ?? undefined)
const vNullableQuantity = v
  .union([vQuantity, v.null()])
  .transform((value) => value ?? undefined)
const vNullableData = v
  .union([vData(), v.null()])
  .transform((value) => value ?? undefined)
const RpcTransactionCall = v.passthroughObject({
  to: vNullableAddress.optional(),
  value: vNullableQuantity.optional(),
  input: vNullableData.optional(),
  data: vNullableData.optional(),
})
const vNullableCalls = v
  .union([v.array(RpcTransactionCall), v.null()])
  .transform((value) => value ?? undefined)

const RpcTransaction = v.passthroughObject({
  blockHash: v.union([v.null(), vData(32)]),
  blockNumber: v.union([v.null(), vQuantity]),
  from: vAddress,
  gas: vQuantity,
  // nullable on celo, optional on filecoin
  gasPrice: v.union([v.null(), vQuantity]).optional(),
  hash: vData(32),
  // optional on custom transaction types
  input: vNullableData.optional(),
  // optional on base
  nonce: vQuantity.optional(),
  to: vNullableAddress.optional(),
  transactionIndex: v.union([v.null(), vQuantity]),
  // optional on custom transaction types
  value: vNullableQuantity.optional(),
  // optional on zksync
  v: vQuantity.optional(),
  // optional on zksync
  r: vQuantity.optional(),
  // optional on zksync
  s: vQuantity.optional(),
  // not mentioned in docs, added after EIP-2718
  type: vQuantity.optional(),
  // not mentioned in docs, added after EIP-1559
  maxFeePerGas: vQuantity.optional(),
  maxPriorityFeePerGas: vQuantity.optional(),
  // not mentioned in docs, added after EIP-2930
  chainId: vQuantity.optional(),
  accessList: v
    .union([
      v.null(),
      v.array(
        v.passthroughObject({
          address: vAddress,
          storageKeys: v.array(vData(32)),
        }),
      ),
    ])
    .optional(),
  yParity: vQuantity.optional(),
  // not mentioned in docs, added after EIP-4844
  blobVersionedHashes: v.union([v.null(), v.array(vData(32))]).optional(),
  maxFeePerBlobGas: v.union([v.null(), vQuantity]).optional(),
  // not mentioned in docs, added after EIP-7702
  authorizationList: v
    .array(
      v.passthroughObject({
        chainId: vQuantity,
        address: vAddress,
        nonce: vQuantity,
        yParity: vQuantity,
        r: vQuantity,
        s: vQuantity,
      }),
    )
    .optional(),
  // optional on custom tx types
  calls: vNullableCalls.optional(),
})

export type RpcBlockWithTransactions = v.infer<typeof RpcBlockWithTransactions>
const RpcBlockWithTransactions = v.passthroughObject({
  ...blockBase,
  transactions: v.array(RpcTransaction),
})

export type RpcLog = v.infer<typeof RpcLog>
const RpcLog = v.passthroughObject({
  // optional on rootstock
  removed: v.boolean().optional(),
  logIndex: v.union([v.null(), vQuantity]),
  transactionIndex: v.union([v.null(), vQuantity]),
  transactionHash: v.union([v.null(), vData(32)]),
  blockHash: v.union([v.null(), vData(32)]),
  blockNumber: v.union([v.null(), vQuantity]),
  address: vAddress,
  data: vData(),
  topics: v.array(vData(32)),
  // non-standard optimisation, number in sonic
  // although this is included in reth, geth and Nethermind since late 2025
  // see: https://github.com/ethereum/execution-apis/issues/295
  blockTimestamp: v
    .union([vQuantity, v.number()])
    // Some logs return 0x0 as block timestamp, which is invalid
    .transform((n) => (BigInt(n) === 0n ? undefined : BigInt(n)))
    .optional(),
})

export type RpcReceipt = v.infer<typeof RpcReceipt>
const RpcReceipt = v.passthroughObject({
  transactionHash: vData(32),
  transactionIndex: vQuantity,
  blockHash: vData(32),
  blockNumber: vQuantity,
  from: vAddress,
  to: v.union([v.null(), vAddress]),
  cumulativeGasUsed: vQuantity,
  // optional on celo, nullable on zetachain
  effectiveGasPrice: v.union([v.null(), vQuantity]).optional(),
  gasUsed: vQuantity,
  contractAddress: v.union([v.null(), vAddress]),
  logs: v.array(RpcLog),
  logsBloom: vData(256),
  // Missing before Bedrock on Optimism
  type: vQuantity.optional(),
  // `0x` on Lightlink
  root: vData().optional(),
  status: vQuantity.optional(),
})

/** A frame of the call tracer, with the fields read */
export interface RpcCallFrame {
  type: string
  from: string
  /** Absent for a contract creation that failed */
  to?: string
  input: string
  /** Its own failure: a frame that succeeded inside a parent that failed has none */
  error?: string
  calls?: RpcCallFrame[]
}
const RpcCallFrame: Validator<RpcCallFrame> = v.object({
  type: v.string(),
  from: v.string(),
  to: v.string().optional(),
  input: v.string(),
  error: v.string().optional(),
  calls: v.lazy(() => v.array(RpcCallFrame)).optional(),
})

/** A transaction of a traced block */
export interface RpcTransactionTrace {
  /** Which transaction it is. Not every node says */
  txHash?: string
  /** The transaction's root frame */
  result: RpcCallFrame
}
const BlockTraceResponse: Validator<RpcTransactionTrace[]> = v.array(
  v.object({ txHash: v.string().optional(), result: RpcCallFrame }),
)

const Bytes32Response = vData(32)
const BytesResponse = vData()
const TransactionResponse = v.union([v.null(), RpcTransaction])
const BlockResponse = v.union([v.null(), RpcBlock])
const BlockWithTransactionsResponse = v.union([
  v.null(),
  RpcBlockWithTransactions,
])
const ReceiptResponse = v.union([v.null(), RpcReceipt])
const BlockReceiptsResponse = v.union([v.null(), v.array(RpcReceipt)])
const LogsResponse = v.array(RpcLog)
export type FeeHistory = v.infer<typeof FeeHistory>
const FeeHistory = v.object({
  baseFeePerGas: v.array(vQuantity),
  gasUsedRatio: v.array(v.number()),
  baseFeePerBlobGas: v.array(vQuantity),
  blobGasUsedRatio: v.array(v.number()),
  oldestBlock: vQuantity,
  // left out by some RPCs when no reward percentiles are asked for
  reward: v.array(v.array(vQuantity)).optional(),
})

// `jsonrpc` and `id` are optional, as some nodes leave them out and the old
// client read them
const JsonRpcError = v.passthroughObject({
  jsonrpc: v.literal('2.0').optional(),
  error: v.passthroughObject({
    code: v.number(),
    message: v.string(),
    data: v.unknown().optional(),
  }),
  id: v.unknown().optional(),
})
type JsonRpcError = v.infer<typeof JsonRpcError>
const JsonRpcResponse = v.union([
  JsonRpcError,
  v.passthroughObject({
    jsonrpc: v.literal('2.0').optional(),
    result: v.unknown(),
    id: v.unknown().optional(),
  }),
])
type JsonRpcResponse = v.infer<typeof JsonRpcResponse>

/** A result can come with `"error": null` */
function isErrorEnvelope(envelope: JsonRpcResponse): envelope is JsonRpcError {
  return JsonRpcError.safeValidate(envelope).success
}

const alphabet =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
function randomId() {
  let id = ''
  for (let i = 0; i < 8; i++) {
    id += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return id
}

/** The node ran the call and answered that it failed */
function isRevert(e: unknown): e is Error {
  return (
    e instanceof Error &&
    e.message.startsWith('RPC call failed. RPC code') &&
    !hasErrorStatus(e.cause) &&
    (e.message.includes('invalid opcode: INVALID') ||
      e.message.includes('CALL_EXCEPTION') ||
      e.message.includes('revert') ||
      e.message.includes('reverted') ||
      e.message.includes('gas required exceeds allowance'))
  )
}

export function isLimitExceededError({ message }: { message: string }) {
  return (
    message.includes('Log response size exceeded') ||
    message.includes('query exceeds max block range 100000') ||
    message.includes('eth_getLogs is limited to a 10,000 range') ||
    message.includes('returned more than 10000')
  )
}
