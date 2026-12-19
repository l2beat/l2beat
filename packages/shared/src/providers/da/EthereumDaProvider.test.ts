import { UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import type { BeaconChainClient } from '../../clients'
import type { IRpcClient } from '../../clients2'
import { EthereumDaProvider } from './EthereumDaProvider'
import type { EthereumBlob } from './types'

describe(EthereumDaProvider.name, () => {
  describe(EthereumDaProvider.prototype.getBlobs.name, () => {
    it('should return blobs for given block range', async () => {
      const mockDate = new Date()

      const versionedHash1 = '0x0123'
      const versionedHash2 = '0x0123'

      const txHash = '0xtx1'

      const mockRpcClient = mockObject<IRpcClient>({
        getBlock: mockFn().resolvesTo({
          timestamp: UnixTime.fromDate(mockDate),
          number: 1,
          hash: '0xhash1',
          logsBloom: '0x1',
          transactions: [
            {
              hash: txHash,
              type: '0x3',
              blobVersionedHashes: [versionedHash1, versionedHash2],
              from: '0xfrom1',
              to: '0xto1',
            },
          ],
        }),
        getLogs: mockFn().resolvesTo([
          {
            transactionHash: txHash,
            blockNumber: 1,
            blockHash: '0xhash1',
            address: 'inbox1',
            topics: ['topic1-1'],
          },
        ]),
      })

      const provider = new EthereumDaProvider(
        mockObject<BeaconChainClient>(),
        mockRpcClient,
        'ethereum',
      )

      const result = await provider.getBlobs(1, 1)

      expect(mockRpcClient.getLogs).toHaveBeenCalledWith(1, 1)

      expect(result).toEqual([
        {
          type: 'ethereum',
          daLayer: 'ethereum',
          inbox: '0xto1',
          sequencer: '0xfrom1',
          topics: ['topic1-1'],
          blockTimestamp: UnixTime.fromDate(mockDate),
          blockNumber: 1,
          size: 131072n,
        } as EthereumBlob,
        {
          type: 'ethereum',
          daLayer: 'ethereum',
          inbox: '0xto1',
          sequencer: '0xfrom1',
          topics: ['topic1-1'],
          blockTimestamp: UnixTime.fromDate(mockDate),
          blockNumber: 1,
          size: 131072n,
        } as EthereumBlob,
      ])
    })
  })

  describe(EthereumDaProvider.prototype.getBlocksWithBlobBatches.name, () => {
    it('returns every block with its blob transactions as batches', async () => {
      const mockRpcClient = mockObject<IRpcClient>({
        getBlock: mockFn()
          .given(1, true as unknown as false)
          .resolvesToOnce({
            number: 1,
            hash: '0xhash1',
            parentHash: '0xhash0',
            timestamp: 100,
            logsBloom: '0x1',
            transactions: [
              { hash: '0xplain', type: '2', from: '0xa', to: '0xb' },
              {
                hash: '0xblobs',
                type: '3',
                blobVersionedHashes: ['0x01', '0x02', '0x03'],
                from: '0xsequencer',
                to: '0xinbox',
              },
              {
                hash: '0xwithoutlogs',
                type: '3',
                blobVersionedHashes: ['0x04'],
                from: '0xsequencer',
                to: '0xinbox',
              },
            ],
          })
          .given(2, true as unknown as false)
          .resolvesToOnce({
            number: 2,
            hash: '0xhash2',
            parentHash: '0xhash1',
            timestamp: 112,
            logsBloom: '0x0',
            transactions: [],
          }),
        getLogs: mockFn().resolvesTo([
          {
            transactionHash: '0xblobs',
            blockNumber: 1,
            blockHash: '0xhash1',
            topics: ['0xtopic1', '0xtopic2'],
          },
          {
            transactionHash: '0xplain',
            blockNumber: 1,
            blockHash: '0xhash1',
            topics: ['0xother'],
          },
          {
            transactionHash: '0xblobs',
            blockNumber: 1,
            blockHash: '0xhash1',
            topics: ['0xtopic1', '0xtopic3'],
          },
        ]),
      })
      const provider = new EthereumDaProvider(
        mockObject<BeaconChainClient>(),
        mockRpcClient,
        'ethereum',
      )

      const result = await provider.getBlocksWithBlobBatches(1, 2)

      // Blocks without blobs still come back: the live view shows them as
      // proposed, and their hashes chain the next block to the stored one
      expect(result).toEqual([
        {
          number: 1,
          hash: '0xhash1',
          parentHash: '0xhash0',
          timestamp: UnixTime(100),
          batches: [
            {
              txIndex: 1,
              txHash: '0xblobs',
              from: '0xsequencer',
              to: '0xinbox',
              topics: ['0xtopic1', '0xtopic2', '0xtopic1', '0xtopic3'],
              blobs: 3,
            },
            {
              txIndex: 2,
              txHash: '0xwithoutlogs',
              from: '0xsequencer',
              to: '0xinbox',
              topics: [],
              blobs: 1,
            },
          ],
        },
        {
          number: 2,
          hash: '0xhash2',
          parentHash: '0xhash1',
          timestamp: UnixTime(112),
          batches: [],
        },
      ])
      expect(mockRpcClient.getLogs).toHaveBeenOnlyCalledWith(1, 2)
    })

    it('asks for the blocks without waiting for the logs', async () => {
      // The live view waits on this for the newest block: fetched one after
      // the other, the two calls add up
      let logsAnswered = false
      let blockAskedEarly = false
      const mockRpcClient = mockObject<IRpcClient>({
        getBlock: mockFn(async () => {
          blockAskedEarly = !logsAnswered
          return {
            number: 1,
            hash: '0xhash1',
            parentHash: '0xhash0',
            timestamp: 100,
            logsBloom: '0x',
            transactions: [],
          }
        }) as unknown as IRpcClient['getBlock'],
        getLogs: mockFn(async () => {
          await new Promise((resolve) => setTimeout(resolve, 0))
          logsAnswered = true
          return []
        }),
      })
      const provider = new EthereumDaProvider(
        mockObject<BeaconChainClient>(),
        mockRpcClient,
        'ethereum',
      )

      await provider.getBlocksWithBlobBatches(1, 1)

      expect(blockAskedEarly).toEqual(true)
    })

    // Methodology: the two mocked calls answer as nodes on different sides
    // of a reorg, or at different heights, would
    it('refuses logs from another chain than the blocks', async () => {
      const provider = providerAnswering({
        block: { number: 1, hash: '0xhash1', logsBloom: '0x1' },
        logs: [{ blockNumber: 1, blockHash: '0xorphaned' }],
      })

      await expect(provider.getBlocksWithBlobBatches(1, 1)).toBeRejectedWith(
        'Log of block 1 is from another chain than the block',
      )
    })

    it('refuses a log set from a node that has not got the block yet', async () => {
      const provider = providerAnswering({
        block: { number: 1, hash: '0xhash1', logsBloom: '0x1' },
        logs: [],
      })

      await expect(provider.getBlocksWithBlobBatches(1, 1)).toBeRejectedWith(
        'Block 1 has logs the logs response lacks',
      )
    })

    it('accepts a block without logs and no logs for it', async () => {
      const provider = providerAnswering({
        block: {
          number: 1,
          hash: '0xhash1',
          logsBloom: '0x' + '0'.repeat(512),
        },
        logs: [],
      })

      expect(await provider.getBlocksWithBlobBatches(1, 1)).toHaveLength(1)
    })
  })

  // Methodology: the same blocks as for getBlocksWithBlobBatches, but the
  // topics answered by the blob transactions' receipts, and no logs at all
  describe(
    EthereumDaProvider.prototype.getBlocksWithBlobBatchesFromReceipts.name,
    () => {
      it('takes the topics from the receipts of the blob transactions alone', async () => {
        const mockRpcClient = mockObject<IRpcClient>({
          getBlock: mockFn()
            .given(1, true as unknown as false)
            .resolvesToOnce({
              number: 1,
              hash: '0xhash1',
              parentHash: '0xhash0',
              timestamp: 100,
              logsBloom: '0x1',
              transactions: [
                { hash: '0xplain', type: '2', from: '0xa', to: '0xb' },
                {
                  hash: '0xblobs',
                  type: '3',
                  blobVersionedHashes: ['0x01', '0x02', '0x03'],
                  from: '0xsequencer',
                  to: '0xinbox',
                },
              ],
            })
            .given(2, true as unknown as false)
            .resolvesToOnce({
              number: 2,
              hash: '0xhash2',
              parentHash: '0xhash1',
              timestamp: 112,
              logsBloom: '0x0',
              transactions: [],
            }),
          getTransactionReceipts: mockFn().resolvesTo([
            {
              blockHash: '0xhash1',
              logs: [
                { topics: ['0xtopic1', '0xtopic2'] },
                { topics: ['0xtopic3'] },
              ],
            },
          ]),
          getLogs: mockFn().resolvesTo([]),
        })
        const provider = new EthereumDaProvider(
          mockObject<BeaconChainClient>(),
          mockRpcClient,
          'ethereum',
        )

        const result = await provider.getBlocksWithBlobBatchesFromReceipts(1, 2)

        expect(result).toEqual([
          {
            number: 1,
            hash: '0xhash1',
            parentHash: '0xhash0',
            timestamp: UnixTime(100),
            batches: [
              {
                txIndex: 1,
                txHash: '0xblobs',
                from: '0xsequencer',
                to: '0xinbox',
                topics: ['0xtopic1', '0xtopic2', '0xtopic3'],
                blobs: 3,
              },
            ],
          },
          {
            number: 2,
            hash: '0xhash2',
            parentHash: '0xhash1',
            timestamp: UnixTime(112),
            batches: [],
          },
        ])
        // block 2 has no blob transaction, so no receipt of it is asked for
        expect(mockRpcClient.getTransactionReceipts).toHaveBeenOnlyCalledWith([
          '0xblobs',
        ])
        expect(mockRpcClient.getLogs).not.toHaveBeenCalled()
      })

      // As a node on the other side of a reorg would answer
      it('refuses a receipt from another chain than the block', async () => {
        const provider = new EthereumDaProvider(
          mockObject<BeaconChainClient>(),
          mockObject<IRpcClient>({
            getBlock: mockFn().resolvesTo({
              number: 1,
              hash: '0xhash1',
              parentHash: '0xhash0',
              timestamp: 100,
              logsBloom: '0x1',
              transactions: [
                {
                  hash: '0xblobs',
                  type: '3',
                  blobVersionedHashes: ['0x01'],
                  from: '0xsequencer',
                  to: '0xinbox',
                },
              ],
            }),
            getTransactionReceipts: mockFn().resolvesTo([
              { blockHash: '0xorphaned', logs: [] },
            ]),
          }),
          'ethereum',
        )

        await expect(
          provider.getBlocksWithBlobBatchesFromReceipts(1, 1),
        ).toBeRejectedWith(
          'Receipt of 0xblobs is from another chain than block 1',
        )
      })
    },
  )

  describe(
    EthereumDaProvider.prototype.getBlobsByVersionedHashesAndBlockNumber.name,
    () => {
      it('asks the beacon block after the given block for the hashes', async () => {
        const mockRpcClient = mockObject<IRpcClient>({
          getBlockParentBeaconRoot: mockFn().resolvesTo('blockId'),
        })
        const mockBeaconChainClient = mockObject<BeaconChainClient>({
          getBlobs: mockFn().resolvesTo([{ data: 'blob1' }]),
        })
        const provider = new EthereumDaProvider(
          mockBeaconChainClient,
          mockRpcClient,
          'ethereum',
        )

        const result = await provider.getBlobsByVersionedHashesAndBlockNumber(
          ['0x01aa'],
          1,
        )

        expect(mockRpcClient.getBlockParentBeaconRoot).toHaveBeenOnlyCalledWith(
          2,
        )
        expect(mockBeaconChainClient.getBlobs).toHaveBeenOnlyCalledWith(
          'blockId',
          ['0x01aa'],
        )
        expect(result).toEqual([{ data: 'blob1' }])
      })
    },
  )

  describe(EthereumDaProvider.prototype.getBlockTimestamp.name, () => {
    it('returns the timestamp of the block', async () => {
      const mockRpcClient = mockObject<IRpcClient>({
        getBlock: mockFn().resolvesTo({ timestamp: UnixTime(1_700_000_000) }),
      })
      const provider = new EthereumDaProvider(
        mockObject<BeaconChainClient>(),
        mockRpcClient,
        'ethereum',
      )

      const timestamp = await provider.getBlockTimestamp(123)

      expect(timestamp).toEqual(UnixTime(1_700_000_000))
      // getBlock is overloaded, earl picks the includeTxs: true signature
      expect(mockRpcClient.getBlock).toHaveBeenOnlyCalledWith(
        123,
        false as unknown as true,
      )
    })
  })

  describe(EthereumDaProvider.prototype.getRelevantBlobs.name, () => {
    it('should return empty blobs for type 2 transaction', async () => {
      const mockRpcClient = mockObject<IRpcClient>({
        getBlockParentBeaconRoot: mockFn().resolvesTo('blockId'),
        getTransaction: mockFn().returns({
          type: '0x2',
          blockNumber: 1,
        }),
      })

      const mockBeaconChainClient = mockObject<BeaconChainClient>()

      const provider = new EthereumDaProvider(
        mockBeaconChainClient,
        mockRpcClient,
        'ethereum',
      )

      const result = await provider.getRelevantBlobs('txHash')
      expect(result).toEqual([])
    })

    it('should return blobs for type 3 transaction', async () => {
      const mockRpcClient = mockObject<IRpcClient>({
        getBlockParentBeaconRoot: mockFn().resolvesTo('blockId'),
        getTransaction: mockFn().returns({
          type: '0x3',
          blockNumber: 1,
          blobVersionedHashes: ['0x01aa', '0x01bb'],
        }),
      })
      const mockBeaconChainClient = mockObject<BeaconChainClient>({
        getBlobs: mockFn().resolvesTo([{ data: 'blob1' }, { data: 'blob2' }]),
      })
      const provider = new EthereumDaProvider(
        mockBeaconChainClient,
        mockRpcClient,
        'ethereum',
      )

      const result = await provider.getRelevantBlobs('txHash')

      expect(mockRpcClient.getBlockParentBeaconRoot).toHaveBeenOnlyCalledWith(2)
      expect(mockBeaconChainClient.getBlobs).toHaveBeenOnlyCalledWith(
        'blockId',
        ['0x01aa', '0x01bb'],
      )
      expect(result).toEqual([{ data: 'blob1' }, { data: 'blob2' }])
    })

    it('should throw on missing blobVersionedHashes', async () => {
      const mockRpcClient = mockObject<IRpcClient>({
        getBlockParentBeaconRoot: mockFn().resolvesTo('blockId'),
        getTransaction: mockFn().returns({
          type: '0x3',
          blockNumber: 1,
        }),
      })

      const mockBeaconChainClient = mockObject<BeaconChainClient>()

      const provider = new EthereumDaProvider(
        mockBeaconChainClient,
        mockRpcClient,
        'ethereum',
      )

      await expect(provider.getRelevantBlobs('txHash')).toBeRejectedWith(
        'Type 3 transaction missing blobVersionedHashes',
      )
    })
  })
})

function providerAnswering(answers: {
  block: { number: number; hash: string; logsBloom: string }
  logs: { blockNumber: number; blockHash: string }[]
}) {
  const rpc = mockObject<IRpcClient>({
    getBlock: mockFn().resolvesTo({
      ...answers.block,
      parentHash: '0xhash0',
      timestamp: 100,
      transactions: [],
    }),
    getLogs: mockFn().resolvesTo(
      answers.logs.map((log) => ({
        ...log,
        transactionHash: '0xtx',
        topics: [],
      })),
    ),
  })
  return new EthereumDaProvider(
    mockObject<BeaconChainClient>(),
    rpc,
    'ethereum',
  )
}

describe(`${EthereumDaProvider.name} fees`, () => {
  // Slot 100 is block 1000. Block 1004 is in slot 105: one slot missed
  const SLOT_100 = 1606824023 + 100 * 12
  const history = (blockCount: number, newestBlock: number) => {
    const oldest = newestBlock - blockCount + 1
    const fees = Array.from({ length: blockCount + 1 }, (_, i) => oldest + i)
    return {
      oldestBlock: oldest,
      baseFeePerGas: fees.map((n) => BigInt(n) * 16n),
      baseFeePerBlobGas: fees.map((n) => BigInt(n)),
      gasUsedRatio: fees.slice(0, blockCount).map(() => 0.5),
      blobGasUsedRatio: fees.slice(0, blockCount).map(() => 0.5),
    }
  }
  const mockRpc = () =>
    mockObject<IRpcClient>({
      getFeeHistory: mockFn().executes(
        async (blockCount: number, newestBlock: number) =>
          history(blockCount, newestBlock),
      ),
      getBlock: mockFn().executes(async (blockNumber: number) => ({
        timestamp:
          blockNumber === 1004
            ? SLOT_100 + 5 * 12
            : SLOT_100 + (blockNumber - 1000) * 12,
      })),
    })

  describe(EthereumDaProvider.prototype.getBlobBaseFees.name, () => {
    it('maps every block of the range to its blob base fee', async () => {
      const rpc = mockRpc()
      const provider = new EthereumDaProvider(
        mockObject<BeaconChainClient>(),
        rpc,
        'ethereum',
      )

      const fees = await provider.getBlobBaseFees(1000, 1004)

      expect(rpc.getFeeHistory).toHaveBeenOnlyCalledWith(5, 1004, [])
      expect(fees).toEqual(
        new Map([
          [1000, 1000n],
          [1001, 1001n],
          [1002, 1002n],
          [1003, 1003n],
          [1004, 1004n],
        ]),
      )
    })

    it('asks for the history in chunks of a thousand blocks', async () => {
      const rpc = mockRpc()
      const provider = new EthereumDaProvider(
        mockObject<BeaconChainClient>(),
        rpc,
        'ethereum',
      )

      const fees = await provider.getBlobBaseFees(1000, 3100)

      expect(rpc.getFeeHistory).toHaveBeenCalledTimes(3)
      expect(rpc.getFeeHistory).toHaveBeenNthCalledWith(1, 1000, 1999, [])
      expect(rpc.getFeeHistory).toHaveBeenNthCalledWith(2, 1000, 2999, [])
      expect(rpc.getFeeHistory).toHaveBeenNthCalledWith(3, 101, 3100, [])
      expect(fees.size).toEqual(2101)
      expect(fees.get(3100)).toEqual(3100n)
    })

    it('throws when the history starts elsewhere', async () => {
      const rpc = mockObject<IRpcClient>({
        getFeeHistory: mockFn().resolvesTo(history(5, 1003)),
      })
      const provider = new EthereumDaProvider(
        mockObject<BeaconChainClient>(),
        rpc,
        'ethereum',
      )

      await expect(provider.getBlobBaseFees(1000, 1004)).toBeRejectedWith(
        'Fee history does not cover the range',
      )
    })
  })

  describe(EthereumDaProvider.prototype.getBlobFees.name, () => {
    it('spreads the blocks over the slots between the two headers it fetches', async () => {
      const rpc = mockRpc()
      const provider = new EthereumDaProvider(
        mockObject<BeaconChainClient>(),
        rpc,
        'ethereum',
      )

      const fees = await provider.getBlobFees(1000, 1004)

      expect(rpc.getBlock.calls.map((c) => c.args[0])).toEqual([1000, 1004])
      // Five blocks over five slots: the missed slot shifts the middle
      // blocks by at most one slot
      expect(fees.map((f) => f.timestamp)).toEqual([
        SLOT_100,
        SLOT_100 + 12,
        SLOT_100 + 3 * 12,
        SLOT_100 + 4 * 12,
        SLOT_100 + 5 * 12,
      ])
      expect(fees[4]).toEqual({
        blockNumber: 1004,
        timestamp: SLOT_100 + 5 * 12,
        blobBaseFee: 1004n,
        baseFeePerGas: 1004n * 16n,
      })
    })

    it('gives a lone block the timestamp of its header', async () => {
      const rpc = mockRpc()
      const provider = new EthereumDaProvider(
        mockObject<BeaconChainClient>(),
        rpc,
        'ethereum',
      )

      const fees = await provider.getBlobFees(1002, 1002)

      expect(fees).toEqual([
        {
          blockNumber: 1002,
          timestamp: SLOT_100 + 2 * 12,
          blobBaseFee: 1002n,
          baseFeePerGas: 1002n * 16n,
        },
      ])
    })
  })
})
