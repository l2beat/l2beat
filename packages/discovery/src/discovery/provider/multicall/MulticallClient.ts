import { assert, Bytes, type EthereumAddress } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import type {
  MulticallConfig,
  MulticallRequest,
  MulticallResponse,
} from './types'

// A call that hits INVALID, as an out-of-bounds read does before Solidity
// 0.8, burns all the gas it was given, and the batch around it runs out of
// gas. Discovery reads every `uint256` getter at five indices at once, so
// this is common. Rather than call every request of such a batch by itself,
// the batch is split in this many parts and each is tried again...
const OUT_OF_GAS_PARTS = 4
// ...until a part is this small, which is then called request by request.
const OUT_OF_GAS_INDIVIDUAL_MAX = 4

interface RequestRange {
  start: number
  end: number
  individually: boolean
}

export interface CallProvider {
  call(
    address: EthereumAddress,
    data: Bytes,
    blockNumber: number,
  ): Promise<Bytes>
}

export class MulticallClient {
  constructor(
    private readonly provider: CallProvider,
    private readonly config?: MulticallConfig,
  ) {}

  async multicallNamed(
    requests: Record<string, MulticallRequest[]>,
    blockNumber: number,
  ): Promise<Record<string, MulticallResponse[]>> {
    const entries = Object.entries(requests)
    const calls = entries.map((x) => x[1]).flat()
    const results = await this.multicall(calls, blockNumber)
    const responses = new Map<string, MulticallResponse[]>()
    for (const entry of entries) {
      for (const _ of entry[1]) {
        const result = results.shift()
        if (!result) {
          throw new Error('Unexpected result')
        }
        const response = responses.get(entry[0])
        if (response) {
          response.push(result)
        } else {
          responses.set(entry[0], [result])
        }
      }
    }

    return Object.fromEntries(responses)
  }

  async multicall(
    requests: MulticallRequest[],
    blockNumber: number,
  ): Promise<MulticallResponse[]> {
    const config = this.config

    if (!config || config.sinceBlock > blockNumber) {
      return this.executeIndividual(requests, blockNumber)
    }
    const batches = toBatches(requests, config.batchSize)
    const batchedResults = await Promise.all(
      batches.map((batch) => this.executeBatch(batch, blockNumber, config)),
    )
    return batchedResults.flat()
  }

  private async executeIndividual(
    requests: MulticallRequest[],
    blockNumber: number,
  ): Promise<MulticallResponse[]> {
    const results = await Promise.all(
      requests.map(async (request) => {
        try {
          return await this.provider.call(
            request.address,
            request.data,
            blockNumber,
          )
        } catch {
          return Bytes.EMPTY
        }
      }),
    )
    return results.map(
      (result): MulticallResponse => ({
        success: result.length !== 0,
        data: result,
      }),
    )
  }

  private async executeBatch(
    requests: MulticallRequest[],
    blockNumber: number,
    config: MulticallConfig,
  ): Promise<MulticallResponse[]> {
    const responses: (MulticallResponse | undefined)[] = requests.map(
      () => undefined,
    )
    let ranges: RequestRange[] = [
      { start: 0, end: requests.length, individually: false },
    ]
    // A part that holds a call burning all its gas still completes, but
    // leaves the calls after it 1/64 of the gas, so a heavy getter among
    // them fails. A failure from a part is trusted only from a call of its
    // own, as before the split.
    const failedInPart: number[] = []
    for (let split = false; ranges.length > 0; split = true) {
      const outOfGas = await Promise.all(
        ranges.map(async (range) => {
          const part = requests.slice(range.start, range.end)
          const partResponses = range.individually
            ? await this.executeIndividual(part, blockNumber)
            : await this.tryExecuteBatch(part, blockNumber, config)
          if (partResponses === undefined) {
            return true
          }
          assert(partResponses.length === part.length, 'Response count')
          responses.splice(range.start, part.length, ...partResponses)
          if (split && !range.individually) {
            partResponses.forEach((response, i) => {
              if (!response.success) failedInPart.push(range.start + i)
            })
          }
          return false
        }),
      )
      ranges = ranges.filter((_, i) => outOfGas[i]).flatMap(splitRange)
    }
    const retried = await this.executeIndividual(
      failedInPart.map((i) => requests[i] as MulticallRequest),
      blockNumber,
    )
    failedInPart.forEach((index, i) => {
      responses[index] = retried[i]
    })
    return responses.map((response) => {
      assert(response !== undefined, 'Request left without a response')
      return response
    })
  }

  /** Returns undefined when the batch ran out of gas. */
  private async tryExecuteBatch(
    requests: MulticallRequest[],
    blockNumber: number,
    config: MulticallConfig,
  ): Promise<MulticallResponse[] | undefined> {
    const encoded = config.encodeBatch(requests)
    try {
      const result = await this.provider.call(
        config.address,
        encoded,
        blockNumber,
      )
      return config.decodeBatch(result)
    } catch (e) {
      const parsed = ethersError.safeValidate(e)
      if (
        parsed.success &&
        parsed.data.error.error.message.includes('out of gas')
      ) {
        return undefined
      }
      throw e
    }
  }
}

function splitRange(range: RequestRange): RequestRange[] {
  assert(!range.individually, 'Requests called one by one cannot run out')
  const size = range.end - range.start
  assert(size > 0, 'Empty range')
  if (size <= OUT_OF_GAS_INDIVIDUAL_MAX) {
    return [{ ...range, individually: true }]
  }
  const partSize = Math.ceil(size / OUT_OF_GAS_PARTS)
  const parts: RequestRange[] = []
  for (let start = range.start; start < range.end; start += partSize) {
    const end = Math.min(start + partSize, range.end)
    parts.push({ start, end, individually: false })
  }
  return parts
}

function toBatches<T>(items: T[], batchSize: number): T[][] {
  const batches: T[][] = []
  for (let i = 0; i < items.length; i += batchSize) {
    batches.push(items.slice(i, i + batchSize))
  }
  return batches
}

const ethersError = v.object({
  error: v.object({
    code: v.string().optional(),
    reason: v.string().optional(),
    requestMethod: v.string().optional(),
    error: v.object({
      code: v.number(),
      message: v.string(),
    }),
    timeout: v.number().optional(),
    status: v.number().optional(),
  }),
})
