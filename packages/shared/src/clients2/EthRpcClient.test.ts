import { Logger } from '@l2beat/backend-tools'
import { EthereumAddress } from '@l2beat/shared-pure'
import FakeTimers from '@sinonjs/fake-timers'
import { expect, mockObject } from 'earl'
import type { FetchInit } from '../clients/http/fetchWithTimeout'
import type { RpcMetricsRecorder } from '../clients/rpc/RpcMetricsAggregator'
import { RetryHandler } from '../tools/RetryHandler'
import { EthRpcClient } from './EthRpcClient'
import { Http, type HttpResponse, MockHttp, makeHttpResponse } from './Http'

describe(EthRpcClient.name, () => {
  it('correctly calls an endpoint', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1337)
    http.queueResponse(
      200,
      JSON.stringify({ jsonrpc: '2.0', id: 1337, result: '0x1234' }),
    )
    const address = EthereumAddress.random()
    const result = await client.getBalance(address, 0x9999n)
    expect(result).toEqual(0x1234n)
    expect(http.lastFetch?.init.body).toEqual(
      JSON.stringify({
        jsonrpc: '2.0',
        id: 1337,
        method: 'eth_getBalance',
        params: [address, '0x9999'],
      }),
    )
  })

  it('handles a http error response', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1337)
    http.queueResponse(503, 'Oops, our server is down')
    await expect(client.getBlockNumber()).toBeRejectedWith(
      'RPC call failed. HTTP error',
    )
  })

  it('handles a jsonrpc error response', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1337)
    http.queueResponse(
      200,
      JSON.stringify({
        jsonrpc: '2.0',
        id: 1337,
        error: { code: -32000, message: 'Server error' },
      }),
    )
    await expect(client.getBlockNumber()).toBeRejectedWith(
      'RPC call failed. RPC code: -32000, message: Server error',
    )
  })

  // Methodology: a batch answered out of order, with one receipt the node has
  // not got; the results must follow the asked order, the missing one null
  it('asks for receipts in one batch and answers in the asked order', async () => {
    const http = new MockHttp()
    let id = 0
    const client = new EthRpcClient(http, 'https://rpc.url', () => ++id)
    http.queueResponse(
      200,
      JSON.stringify([
        { jsonrpc: '2.0', id: 2, result: null },
        { jsonrpc: '2.0', id: 1, result: receipt(HASH_A) },
      ]),
    )

    const receipts = await client.getTransactionReceipts([HASH_A, HASH_B])

    expect(receipts.map((r) => r?.transactionHash ?? null)).toEqual([
      HASH_A,
      null,
    ])
    expect(JSON.parse(http.lastFetch?.init.body as string)).toEqual([
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'eth_getTransactionReceipt',
        params: [HASH_A],
      },
      {
        jsonrpc: '2.0',
        id: 2,
        method: 'eth_getTransactionReceipt',
        params: [HASH_B],
      },
    ])
  })

  it('asks for block headers in one batch and answers in the asked order', async () => {
    const http = new MockHttp()
    let id = 0
    const client = new EthRpcClient(http, 'https://rpc.url', () => ++id)
    http.queueResponse(
      200,
      JSON.stringify([
        { jsonrpc: '2.0', id: 2, result: null },
        { jsonrpc: '2.0', id: 1, result: header(0x10) },
      ]),
    )

    const blocks = await client.getBlocksByNumber([0x10n, 0x11n])

    expect(blocks.map((b) => b?.number ?? null)).toEqual([0x10n, null])
    expect(JSON.parse(http.lastFetch?.init.body as string)).toEqual([
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'eth_getBlockByNumber',
        params: ['0x10', false],
      },
      {
        jsonrpc: '2.0',
        id: 2,
        method: 'eth_getBlockByNumber',
        params: ['0x11', false],
      },
    ])
  })

  it('traces a block with the call tracer, one trace per transaction with its hash', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1)
    const root = {
      type: 'CALL',
      from: '0x1111111111111111111111111111111111111111',
      to: '0x2222222222222222222222222222222222222222',
      input: '0x',
      gas: '0x5208',
      calls: [
        {
          type: 'STATICCALL',
          from: '0x2222222222222222222222222222222222222222',
          to: '0x0000000000000000000000000000000000000001',
          input: '0x12',
          error: 'out of gas',
        },
      ],
    }
    http.queueResponse(
      200,
      JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        result: [{ txHash: HASH_A, result: root }],
      }),
    )

    expect(await client.traceBlockByNumber(0x10n)).toEqual([
      { txHash: HASH_A, result: root },
    ])
    expect(JSON.parse(http.lastFetch?.init.body as string)).toEqual({
      jsonrpc: '2.0',
      id: 1,
      method: 'debug_traceBlockByNumber',
      params: ['0x10', { tracer: 'callTracer' }],
    })
  })

  it('refuses a trace with a malformed frame at any depth', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1)
    const frame = (calls?: unknown[]) => ({
      type: 'CALL',
      from: '0x1111111111111111111111111111111111111111',
      to: '0x2222222222222222222222222222222222222222',
      input: '0x',
      calls,
    })
    http.queueResponse(
      200,
      JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        result: [{ result: frame([frame([{ ...frame(), input: null }])]) }],
      }),
    )

    await expect(client.traceBlockByNumber(0x10n)).toBeRejected()
  })

  it('refuses a batch with an error for any of its calls', async () => {
    const http = new MockHttp()
    let id = 0
    const client = new EthRpcClient(http, 'https://rpc.url', () => ++id)
    http.queueResponse(
      200,
      JSON.stringify([
        { jsonrpc: '2.0', id: 1, result: receipt(HASH_A) },
        { jsonrpc: '2.0', id: 2, error: { code: -32005, message: 'Limit' } },
      ]),
    )

    await expect(
      client.getTransactionReceipts([HASH_A, HASH_B]),
    ).toBeRejectedWith('RPC call failed. RPC code: -32005, message: Limit')
  })

  describe('batches', () => {
    const REJECTIONS: Record<string, (request: RpcRequest[]) => HttpResponse> =
      {
        // dRPC's free plan
        'every call fails with a batch error': (request) =>
          ok(
            request.map((call) =>
              rpcError(
                call.id,
                'Batch of more than 3 requests are not allowed',
              ),
            ),
          ),
        // publicnode
        'one batch error for the whole batch': (request) =>
          ok([rpcError(request[0]?.id ?? null, 'batch too large')]),
        // Cloudflare, Flashbots
        'one error in place of the array': () =>
          ok(rpcError(null, 'too many RPC calls in batch request')),
        'HTTP 413': () => makeHttpResponse(413, 'Request Entity Too Large'),
      }

    const OTHER_FAILURES: Record<
      string,
      (request: RpcRequest | RpcRequest[]) => HttpResponse
    > = {
      'network error': () => {
        throw new Error('Failed to fetch: network error.')
      },
      'HTTP 503': () => makeHttpResponse(503, 'Oops, our server is down'),
      'HTTP 429 with an error in place of the array': () =>
        makeHttpResponse(
          429,
          JSON.stringify(rpcError(null, 'Rate limit exceeded')),
        ),
      'a rate limit in place of the array': () =>
        ok(rpcError(null, 'Rate limit exceeded')),
      'HTTP 401': () => makeHttpResponse(401, 'Unauthorized'),
    }

    // Methodology: 5 receipts at 2 per batch, a node that answers every batch
    // reversed; the requests must hold at most 2 calls (the lone fifth goes
    // as a plain call) and the results must follow the asked order
    it('splits calls into requests of maxBatchSize and keeps their order', async () => {
      const node = new FakeNode(answerReversed)
      const client = batchingClient(node, 2)

      const receipts = await client.getTransactionReceipts(HASHES)

      expect(receipts.map((r) => r?.transactionHash)).toEqual(HASHES)
      expect(node.requests.map(callsIn)).toEqual([2, 2, 'single'])
    })

    // Methodology: the node drops a call from the second batch only
    it('refuses a batch that lacks the answer to one of its calls', async () => {
      const node = new FakeNode((request) => {
        const answer = answerReversed(request)
        if (Array.isArray(request) && request[0].params[0] === HASHES[2]) {
          return ok(JSON.parse(answer.body).slice(1))
        }
        return answer
      })
      const client = batchingClient(node, 2)

      await expect(client.getTransactionReceipts(HASHES)).toBeRejectedWith(
        'RPC call failed. ID mismatch.',
      )
    })

    // Methodology: each case is a rejection as a real RPC sends it, for any
    // batch over 2 calls, at the default size; the rejected batch must go
    // again in halves, and the next batches must be of the learned size
    for (const [name, reject] of Object.entries(REJECTIONS)) {
      it(`sends smaller batches when the RPC rejects one for its size: ${name}`, async () => {
        const node = new FakeNode((request) =>
          Array.isArray(request) && request.length > 2
            ? reject(request)
            : answerReversed(request),
        )
        const client = batchingClient(node)

        const first = await client.getTransactionReceipts(HASHES.slice(0, 4))
        const second = await client.getTransactionReceipts(HASHES.slice(0, 4))

        expect(first.map((r) => r?.transactionHash)).toEqual(HASHES.slice(0, 4))
        expect(second).toEqual(first)
        expect(node.requests.map(callsIn)).toEqual([4, 2, 2, 2, 2])
      })
    }

    // Methodology: a configured size of 4 that the RPC rejects
    it('throws when the RPC rejects a batch of the configured size', async () => {
      const node = new FakeNode(REJECTIONS['HTTP 413'] as () => HttpResponse)
      const client = batchingClient(node, 4)

      await expect(
        client.getTransactionReceipts(HASHES.slice(0, 4)),
      ).toBeRejectedWith(
        'RPC rejected a batch within the configured maxBatchSize',
      )
      expect(node.requests.map(callsIn)).toEqual([4])
    })

    // Methodology: a batch of 4 rejected, then sent as 2 batches of 2; the
    // metrics must count 4 calls, not 8
    it('counts the calls of a rejected batch once', async () => {
      const node = new FakeNode((request) =>
        Array.isArray(request) && request.length > 2
          ? makeHttpResponse(413, 'Request Entity Too Large')
          : answerReversed(request),
      )
      const counts: number[] = []
      const client = batchingClient(node, undefined, {
        record: ({ count }) => counts.push(count ?? 1),
      })

      await client.getTransactionReceipts(HASHES.slice(0, 4))

      expect(counts).toEqual([2, 2])
    })

    // Methodology: failures of the request, not of its size, at the default
    // size; each must reach the caller, which retries, after one request and
    // no smaller ones
    for (const [name, fail] of Object.entries(OTHER_FAILURES)) {
      it(`does not send smaller batches for a failure not about size: ${name}`, async () => {
        const node = new FakeNode(fail)
        const client = batchingClient(node)

        await expect(
          client.getTransactionReceipts(HASHES.slice(0, 4)),
        ).toBeRejected()
        expect(node.requests.map(callsIn)).toEqual([4])
      })
    }
  })

  it('eth_call success', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1337)
    http.queueResponse(
      200,
      JSON.stringify({ jsonrpc: '2.0', id: 1337, result: '0x1234' }),
    )
    const result = await client.call(
      { to: EthereumAddress.random(), input: '0xdeadbeef' },
      'latest',
    )
    expect(result).toEqual({ reverted: false, data: '0x1234' })
  })

  // Checked on the wire: a call with only `input` reverts on pre-Bedrock
  // Optimism blocks, because l2geth runs it with empty calldata.
  it('eth_call sends calldata as both input and data', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1337)
    http.queueResponse(
      200,
      JSON.stringify({ jsonrpc: '2.0', id: 1337, result: '0x1234' }),
    )
    await client.call(
      { to: EthereumAddress.random(), input: '0xdeadbeef' },
      'latest',
    )
    const [transaction] = JSON.parse(String(http.lastFetch?.init.body)).params
    expect(transaction.input).toEqual('0xdeadbeef')
    expect(transaction.data).toEqual('0xdeadbeef')
  })

  it('eth_call revert #1', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1337)
    http.queueResponse(
      200,
      JSON.stringify({
        jsonrpc: '2.0',
        id: 1337,
        error: { code: 3, message: 'execution reverted' },
      }),
    )
    const result = await client.call(
      { to: EthereumAddress.random(), input: '0xdeadbeef' },
      'latest',
    )
    expect(result).toEqual({
      reverted: true,
      reason: 'RPC call failed. RPC code: 3, message: execution reverted',
    })
  })

  // A failed request is not a revert, whatever its body says, as in the old client
  it('eth_call refused with a revert in the body', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1337)
    http.queueResponse(400, 'invalid opcode: INVALID')
    await expect(
      client.call(
        { to: EthereumAddress.random(), input: '0xdeadbeef' },
        'latest',
      ),
    ).toBeRejectedWith('RPC call failed. HTTP error')
  })

  it('eth_call fail', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1337)
    http.queueResponse(503, 'Oops, our server is down')
    expect(
      client.call(
        { to: EthereumAddress.random(), input: '0xdeadbeef' },
        'latest',
      ),
    ).toBeRejected()
  })

  it('accepts custom envelope tx with calls and missing top-level input/value', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1337)
    http.queueResponse(
      200,
      JSON.stringify({
        jsonrpc: '2.0',
        id: 1337,
        result: {
          blockHash: `0x${'11'.repeat(32)}`,
          blockNumber: '0x64',
          from: '0x0000000000000000000000000000000000000001',
          gas: '0x5208',
          hash: `0x${'22'.repeat(32)}`,
          to: '0x0000000000000000000000000000000000000002',
          transactionIndex: '0x0',
          type: '0x76',
          calls: [
            {
              to: '0x0000000000000000000000000000000000000003',
              value: '0x9',
              input: '0xabcd',
              data: null,
            },
          ],
        },
      }),
    )

    const result = await client.getTransactionByHash(`0x${'ff'.repeat(32)}`)

    expect(result).toEqual({
      blockHash: `0x${'11'.repeat(32)}`,
      blockNumber: 100n,
      from: EthereumAddress('0x0000000000000000000000000000000000000001'),
      gas: 21000n,
      hash: `0x${'22'.repeat(32)}`,
      to: EthereumAddress('0x0000000000000000000000000000000000000002'),
      transactionIndex: 0n,
      type: 118n,
      calls: [
        {
          to: EthereumAddress('0x0000000000000000000000000000000000000003'),
          value: 9n,
          input: '0xabcd',
          data: undefined,
        },
      ],
    })
  })

  it('treats calls: null as missing in transaction response', async () => {
    const http = new MockHttp()
    const client = new EthRpcClient(http, 'https://rpc.url', () => 1337)
    http.queueResponse(
      200,
      JSON.stringify({
        jsonrpc: '2.0',
        id: 1337,
        result: {
          blockHash: null,
          blockNumber: null,
          from: '0x0000000000000000000000000000000000000001',
          gas: '0x5208',
          hash: `0x${'22'.repeat(32)}`,
          to: '0x0000000000000000000000000000000000000002',
          transactionIndex: null,
          calls: null,
        },
      }),
    )

    const result = await client.getTransactionByHash(`0x${'ff'.repeat(32)}`)

    expect(result?.calls).toEqual(undefined)
  })

  it('records rpc metrics for calls', async () => {
    const http = new MockHttp()
    const recorded: Parameters<RpcMetricsRecorder['record']>[0][] = []
    const rpcMetrics: RpcMetricsRecorder = {
      record: (metric) => {
        recorded.push(metric)
      },
    }
    const client = new EthRpcClient(
      http,
      'https://rpc.url',
      () => 1337,
      undefined,
      rpcMetrics,
    )
    http.queueResponse(
      200,
      JSON.stringify({ jsonrpc: '2.0', id: 1337, result: '0x1234' }),
    )

    await client.getBlockNumber()

    expect(recorded).toHaveLength(1)
    expect(recorded[0]?.method).toEqual('eth_blockNumber')
  })
})

const URLS = (process.env.TEST_RPC_URLS ?? '').split(';').filter((x) => !!x)
for (const url of URLS) {
  describe(`${EthRpcClient.name} integration: ${url}`, function () {
    this.timeout(5_000)

    const VITALIK = EthereumAddress(
      '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045',
    )
    const MULTICALL3 = EthereumAddress(
      '0xcA11bde05977b3631167028862bE2a173976CA11',
    )
    const client = new EthRpcClient(new Http(), url)

    it(EthRpcClient.prototype.getChainId.name, async () => {
      const chainId = await client.getChainId()
      expect(chainId > 0n).toEqual(true)
    })

    it(EthRpcClient.prototype.getBlockNumber.name, async () => {
      const blockNumber = await client.getBlockNumber()
      expect(blockNumber > 0n).toEqual(true)
    })

    it(EthRpcClient.prototype.getGasPrice.name, async () => {
      const gasPrice = await client.getGasPrice()
      expect(gasPrice >= 0n).toEqual(true)
    })

    it(EthRpcClient.prototype.getBalance.name, async () => {
      const balance = await client.getBalance(VITALIK, 'latest')
      expect(balance >= 0n).toEqual(true)
    })

    it(EthRpcClient.prototype.getStorageAt.name, async () => {
      const storage = await client.getStorageAt(VITALIK, 0n, 'latest')
      expect(storage).toEqual('0x' + '0'.repeat(64))
    })

    it(EthRpcClient.prototype.getTransactionCount.name, async () => {
      const count = await client.getTransactionCount(VITALIK, 'latest')
      expect(count >= 0n).toEqual(true)
    })

    it(EthRpcClient.prototype.getCode.name, async () => {
      const code = await client.getCode(MULTICALL3, 'latest')
      expect(code).toMatchRegex(/^0x/)
    })

    it(EthRpcClient.prototype.call.name, async () => {
      const chainId = await client.getChainId()
      const result1 = await client.call(
        {
          to: MULTICALL3,
          input: '0x3408e470', // getChainId()
        },
        'latest',
      )
      expect(result1.reverted).toEqual(false)
      if (!result1.reverted) {
        expect(BigInt(result1.data)).toEqual(chainId)
      }

      const result2 = await client.call(
        {
          to: MULTICALL3,
          input: '0xDEADBEEF', // garbage
        },
        'latest',
      )
      expect(result2.reverted).toEqual(true)
    })

    it(EthRpcClient.prototype.estimateGas.name, async () => {
      const result1 = await client.estimateGas(
        {
          to: MULTICALL3,
          input: '0x3408e470', // getChainId()
        },
        'latest',
      )
      expect(result1.reverted).toEqual(false)
      if (!result1.reverted) {
        expect(result1.gas >= 0n).toEqual(true)
      }

      const result2 = await client.estimateGas(
        {
          to: MULTICALL3,
          input: '0xDEADBEEF', // garbage
        },
        'latest',
      )
      expect(result2.reverted).toEqual(true)
    })

    const interestingBlocks: bigint[] = [0n, 1000n]
    it('gets interesting blocks', async () => {
      const latest = await client.getBlockNumber()
      interestingBlocks.push(
        latest / 5n,
        (latest / 5n) * 2n,
        (latest / 5n) * 3n,
        (latest / 5n) * 4n,
        latest,
        latest - 1000n,
      )
    })

    const blocksWithTransactions: bigint[] = []
    const transactionHashes: string[] = []

    describe(EthRpcClient.prototype.getBlockByNumber.name, () => {
      it('latest', async () => {
        const latest = await client.getBlockByNumber('latest', false)
        expect((latest?.number ?? 0n) > 0n).toEqual(true)
      })

      it('interesting blocks', async () => {
        for (const number of interestingBlocks) {
          console.log('BLOCK', number)
          const block = await client.getBlockByNumber(number, false)
          if (block && block.transactions.length > 0) {
            blocksWithTransactions.push(number)
            transactionHashes.push(...block.transactions)
          }
        }
      })

      it('with trasactions', async () => {
        for (const number of blocksWithTransactions) {
          console.log('BLOCK', number)
          const block = await client.getBlockByNumber(number, true)
          expect(block?.number).toEqual(number)
        }
      })
    })

    describe(EthRpcClient.prototype.getBlockByHash.name, () => {
      it('without transactions', async () => {
        const latest1 = await client.getBlockByNumber('latest', false)
        const latest2 = await client.getBlockByHash(
          latest1?.hash ?? '0x',
          false,
        )
        expect(latest2).toEqual(latest1)
      })
      it('with transactions', async () => {
        const latest1 = await client.getBlockByNumber('latest', true)
        const latest2 = await client.getBlockByHash(latest1?.hash ?? '0x', true)
        expect(latest2).toEqual(latest1)
      })
    })

    describe('transactions', () => {
      it(EthRpcClient.prototype.getTransactionByHash.name, async () => {
        const top5 = transactionHashes.sort().slice(0, 5)
        for (const hash of top5) {
          console.log('HASH', hash)
          const tx = await client.getTransactionByHash(hash)
          expect(tx).not.toEqual(null)
        }
      })

      it(EthRpcClient.prototype.getTransactionReceipt.name, async () => {
        const top5 = transactionHashes.sort().slice(0, 5)
        for (const hash of top5) {
          console.log('HASH', hash)
          const receipt = await client.getTransactionReceipt(hash)
          expect(receipt).not.toEqual(null)
        }
      })
    })

    it(EthRpcClient.prototype.getLogs.name, async () => {
      const blockNumber = await client.getBlockNumber()
      await client.getLogs({
        fromBlock: blockNumber - 10n,
        toBlock: blockNumber,
      })
    })
  })
}

describe(`${EthRpcClient.name} with a retry handler`, () => {
  // Why: the retry is logged with the error's message, and a provider can
  // echo a key into its JSON-RPC error
  it('retries a refusal under its status only, as the old client did', async () => {
    const http = new MockHttp()
    http.queueResponse(
      401,
      JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        error: { code: -32001, message: 'bad key secret-in-body' },
      }),
    )
    http.queueResponse(
      200,
      JSON.stringify({ jsonrpc: '2.0', id: 1, result: '0x7b' }),
    )
    const retried: unknown[] = []
    const retryHandler = mockObject<RetryHandler>({
      retry: async (fn, metadata) => {
        retried.push(metadata?.error)
        return await fn()
      },
    })
    const client = new EthRpcClient(
      http,
      'https://rpc.url',
      () => 1,
      undefined,
      undefined,
      undefined,
      retryHandler,
    )

    expect(await client.getBlockNumber()).toEqual(123n)
    expect(retried.map((e) => (e as Error).message)).toEqual([
      'RPC call failed. HTTP error',
    ])
  })

  // Why: the message is the same for every refusal, and the status tells a
  // throttled chain (429) from a blocked one (403)
  it('logs the status of a refused request with its retry', async () => {
    const http = new MockHttp()
    http.queueResponse(403, 'Forbidden')
    http.queueResponse(
      200,
      JSON.stringify({ jsonrpc: '2.0', id: 1, result: '0x7b' }),
    )
    let self: Logger = Logger.SILENT
    const logger = mockObject<Logger>({ for: () => self, warn: () => {} })
    self = logger
    const client = new EthRpcClient(
      http,
      'https://rpc.url',
      () => 1,
      undefined,
      undefined,
      undefined,
      new RetryHandler({
        maxRetries: 1,
        initialRetryDelayMs: 1,
        maxRetryDelayMs: 1,
        logger,
      }),
    )

    expect(await client.getBlockNumber()).toEqual(123n)
    expect(logger.warn).toHaveBeenOnlyCalledWith(
      'Scheduling retry',
      expect.subset({ error: 'RPC call failed. HTTP error', status: 403 }),
    )
  })
})

describe(`${EthRpcClient.name} retries`, () => {
  // Why: the answer is matched to the calls as first sent, as in the old client
  it('sends the same calls on a retry, though the caller changed them', async () => {
    const http = new MockHttp()
    http.queueResponse(503, 'Service Unavailable')
    http.queueResponse(
      200,
      JSON.stringify({ jsonrpc: '2.0', id: 1, result: '0x1' }),
    )
    const params = ['0xaa', 'latest']
    const bodies: unknown[] = []
    const retryHandler = mockObject<RetryHandler>({
      retry: async (fn) => {
        bodies.push(http.lastFetch?.init.body)
        params[0] = '0xbb'
        const result = await fn()
        bodies.push(http.lastFetch?.init.body)
        return result
      },
    })
    const client = new EthRpcClient(
      http,
      'https://rpc.url',
      () => 1,
      undefined,
      undefined,
      undefined,
      retryHandler,
    )

    await client.rawCall('eth_getBalance', params)

    expect(bodies[1]).toEqual(bodies[0])
  })
})

describe(`${EthRpcClient.name} rate limit`, () => {
  // Why: the limiter steps down on HTTP 429, so the rate a provider takes
  // can be read off the logs (RPC_STEP_DOWN_ON_THROTTLE)
  it('steps the rate down when the RPC refuses a call for the rate', async () => {
    const node = new LimitedNode([
      tooManyRequests(),
      ok({ jsonrpc: '2.0', id: 2, result: '0x1' }),
    ])
    const client = new EthRpcClient(node, 'https://rpc.url', counter())

    await expect(client.getBlockNumber()).toBeRejected()
    await client.getBlockNumber()

    expect(node.rate).toEqual(90_000)
  })

  // Why: a provider can turn every call of a batch down inside a 200. Such a
  // batch served nothing, so it must not let a second refusal count.
  it('does not take a batch with no result in it as an answer', async () => {
    const clock = FakeTimers.install({ now: 10_000 })
    const refusedInside = () =>
      ok([rpcError(1, 'Too many requests'), rpcError(2, 'Too many requests')])
    const node = new LimitedNode([
      tooManyRequests(),
      refusedInside(),
      tooManyRequests(),
      refusedInside(),
    ])
    const client = batchingClient(node)
    const twice = async () => {
      for (let i = 0; i < 2; i++) {
        const settled = client
          .getTransactionReceipts([HASH_A, HASH_B])
          .catch(() => {})
        await clock.tickAsync(1_000)
        await settled
      }
    }

    try {
      await twice()
      expect(node.rate).toEqual(90_000)
      await clock.tickAsync(60_000)
      await twice()
      expect(node.rate).toEqual(90_000)
    } finally {
      clock.uninstall()
    }
  })

  // The same minute apart, with each refusal followed by an answer: the
  // first answer is what lets the second refusal count
  it('tells the limiter of an answered batch, so a later refusal counts', async () => {
    const clock = FakeTimers.install({ now: 10_000 })
    // Each batch takes the next two ids
    const answered = (firstId: number) =>
      ok([
        { jsonrpc: '2.0', id: firstId, result: null },
        { jsonrpc: '2.0', id: firstId + 1, result: null },
      ])
    const node = new LimitedNode([
      tooManyRequests(),
      answered(3),
      tooManyRequests(),
      answered(7),
    ])
    const client = batchingClient(node)
    const outcomes: unknown[] = []
    const twice = async () => {
      for (let i = 0; i < 2; i++) {
        const settled = client.getTransactionReceipts([HASH_A, HASH_B]).then(
          (receipts) => outcomes.push(receipts),
          () => outcomes.push('refused'),
        )
        await clock.tickAsync(1_000)
        await settled
      }
    }

    try {
      await twice()
      expect(node.rate).toEqual(90_000)
      await clock.tickAsync(60_000)
      await twice()
      expect(node.rate).toEqual(81_000)
      expect(outcomes).toEqual([
        'refused',
        [null, null],
        'refused',
        [null, null],
      ])
    } finally {
      clock.uninstall()
    }
  })

  // Why: a log-limit answer at 200 is served, and the old client's limiter took
  // it as an answer, which lets a later refusal step the rate down again
  it('takes a log-limit answer as an answer, so a later refusal counts', async () => {
    const clock = FakeTimers.install({ now: 10_000 })
    const limit = () => ok(rpcError(null, 'Log response size exceeded'))
    const node = new LimitedNode([
      tooManyRequests(),
      limit(),
      tooManyRequests(),
      limit(),
    ])
    const client = new EthRpcClient(node, 'https://rpc.url', counter())
    const twice = async () => {
      for (let i = 0; i < 2; i++) {
        const settled = client
          .getLogs({ fromBlock: 1n, toBlock: 1n })
          .catch(() => {})
        await clock.tickAsync(1_000)
        await settled
      }
    }

    try {
      await twice()
      expect(node.rate).toEqual(90_000)
      await clock.tickAsync(60_000)
      await twice()
      expect(node.rate).toEqual(81_000)
    } finally {
      clock.uninstall()
    }
  })

  // Why: a refusal can carry a JSON-RPC error too, and must keep the headers
  // and not count as an answer, as with the old client
  for (const [name, body] of Object.entries({
    'an error': {
      jsonrpc: '2.0',
      id: 1,
      error: { code: -32005, message: 'Rate limited' },
    },
    'a result': { jsonrpc: '2.0', id: 1, result: '0x1' },
  })) {
    it(`fails a refusal that carries ${name}, keeping its headers`, async () => {
      const node = new LimitedNode([
        makeHttpResponse(
          429,
          JSON.stringify(body),
          new Headers({ 'Retry-After': '7' }),
        ),
      ])
      const client = new EthRpcClient(node, 'https://rpc.url', counter())

      const error = await client.getBlockNumber().catch((e: Error) => e)

      expect(error).toBeA(Error)
      const cause = (error as Error).cause as Record<string, unknown>
      expect(cause.status).toEqual(429)
      expect(cause.rateLimit).toEqual({ 'retry-after': '7' })
    })
  }

  it('keeps what the provider says about its limit on a refused batch', async () => {
    const node = new LimitedNode([
      makeHttpResponse(
        429,
        JSON.stringify([
          rpcError(1, 'Rate limited'),
          rpcError(2, 'Rate limited'),
        ]),
        new Headers({ 'Retry-After': '7' }),
      ),
    ])
    const client = batchingClient(node)

    const error = await client
      .getTransactionReceipts([HASH_A, HASH_B])
      .catch((e: Error) => e)

    expect((error as Error).cause).toEqual({
      status: 429,
      rateLimit: { 'retry-after': '7' },
    })
  })

  it('keeps what the provider says about its limit on a refusal', async () => {
    const node = new LimitedNode([
      makeHttpResponse(
        429,
        'Too Many Requests',
        new Headers({ 'Retry-After': '7' }),
      ),
    ])
    const client = new EthRpcClient(node, 'https://rpc.url', counter())

    const error = await client.getBlockNumber().catch((e: Error) => e)

    expect((error as Error).cause).toEqual({
      status: 429,
      rateLimit: { 'retry-after': '7' },
    })
  })
})

/** Answers in turn, behind a limiter of 100k calls a minute that steps down */
class LimitedNode extends Http {
  constructor(private answers: HttpResponse[]) {
    super({ maxCallsPerMinute: 100_000, stepDownOnThrottle: 0.1 })
  }

  get rate() {
    return this.rateLimiter?.effectiveCallsPerMinute
  }

  protected override async _fetch(): Promise<HttpResponse> {
    const answer = this.answers.shift()
    if (!answer) throw new Error('No answer queued')
    return { ...answer, sentAt: Date.now() }
  }
}

function tooManyRequests() {
  return makeHttpResponse(429, 'Too Many Requests')
}

function counter() {
  let id = 0
  return () => ++id
}

const HASH_A = `0x${'a'.repeat(64)}`
const HASH_B = `0x${'b'.repeat(64)}`
const HASHES = [1, 2, 3, 4, 5].map((i) => `0x${i.toString().repeat(64)}`)

interface RpcRequest {
  id: number
  params: [string]
}

/** Answers by the request body, so batches sent at once get their own answers */
class FakeNode extends Http {
  requests: (RpcRequest | RpcRequest[])[] = []

  constructor(
    private answer: (request: RpcRequest | RpcRequest[]) => HttpResponse,
  ) {
    super()
  }

  override fetch(_url: string, init: FetchInit) {
    const request = JSON.parse(init.body as string)
    this.requests.push(request)
    try {
      return Promise.resolve(this.answer(request))
    } catch (error) {
      return Promise.reject(error)
    }
  }
}

function batchingClient(
  http: Http,
  maxBatchSize?: number,
  rpcMetrics?: RpcMetricsRecorder,
) {
  let id = 0
  return new EthRpcClient(
    http,
    'https://rpc.url',
    () => ++id,
    undefined,
    rpcMetrics,
    { maxBatchSize },
  )
}

function answerReversed(request: RpcRequest | RpcRequest[]) {
  const answer = (call: RpcRequest) => ({
    jsonrpc: '2.0',
    id: call.id,
    result: receipt(call.params[0]),
  })
  return ok(
    Array.isArray(request) ? request.map(answer).reverse() : answer(request),
  )
}

function callsIn(request: RpcRequest | RpcRequest[]) {
  return Array.isArray(request) ? request.length : 'single'
}

function ok(body: unknown) {
  return makeHttpResponse(200, JSON.stringify(body))
}

function rpcError(id: number | null, message: string) {
  return { jsonrpc: '2.0', id, error: { code: -32600, message } }
}

function receipt(transactionHash: string) {
  return {
    transactionHash,
    transactionIndex: '0x0',
    blockHash: `0x${'c'.repeat(64)}`,
    blockNumber: '0x1',
    from: `0x${'1'.repeat(40)}`,
    to: `0x${'2'.repeat(40)}`,
    cumulativeGasUsed: '0x1',
    effectiveGasPrice: '0x1',
    gasUsed: '0x1',
    contractAddress: null,
    logs: [],
    logsBloom: `0x${'0'.repeat(512)}`,
    type: '0x3',
    status: '0x1',
  }
}

function header(number: number) {
  return {
    hash: `0x${'ab'.repeat(32)}`,
    parentHash: `0x${'cd'.repeat(32)}`,
    number: `0x${number.toString(16)}`,
    timestamp: '0x64',
    gasUsed: '0x0',
    gasLimit: '0x0',
    size: '0x0',
    logsBloom: `0x${'00'.repeat(256)}`,
    transactionsRoot: `0x${'00'.repeat(32)}`,
    stateRoot: `0x${'00'.repeat(32)}`,
    receiptsRoot: `0x${'00'.repeat(32)}`,
    miner: `0x${'00'.repeat(20)}`,
    extraData: '0x',
    transactions: [],
  }
}
