import { Logger } from '@l2beat/backend-tools'
import type { Database, TvsAmountRecord } from '@l2beat/database'
import type {
  BalanceProvider,
  StarknetBalanceProvider,
  StarknetTotalSupplyProvider,
  TotalSupplyProvider,
} from '@l2beat/shared'
import { EthereumAddress, UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { mockDatabase } from '../../../test/database'
import type { IndexerService } from '../../../tools/uif/IndexerService'
import { _TEST_ONLY_resetUniqueIds } from '../../../tools/uif/ids'
import type { EthLockboxShareProvider } from '../tools/EthLockboxShareProvider'
import type { SyncOptimizer } from '../tools/SyncOptimizer'
import { OnchainAmountIndexer } from './OnchainAmountIndexer'

describe(OnchainAmountIndexer.name, () => {
  describe(OnchainAmountIndexer.prototype.multiUpdate.name, () => {
    it('fetches onchain amounts and saves them to DB (rpc)', async () => {
      const from = 100
      const to = 300
      const timestamp = UnixTime(200)
      const blockNumber = 12345

      const token1 = EthereumAddress.random()
      const token2 = EthereumAddress.random()
      const token3 = EthereumAddress.random()
      const escrow1 = EthereumAddress.random()
      const escrow2 = EthereumAddress.random()
      const escrow3 = EthereumAddress.random()
      const escrow4 = EthereumAddress.random()

      const mockEscrowConfig1 = escrow('escrow-config-1', token1, escrow1)
      const mockEscrowConfig2 = escrow('escrow-config-2', token2, escrow2)
      const mockEscrowsConfig = escrows(
        'escrows-config',
        token3,
        escrow3,
        escrow4,
      )
      const mockTotalSupplyConfig1 = totalSupply('supply-config-1', token1)
      const mockTotalSupplyConfig2 = totalSupply('supply-config-2', token2)

      const configs = [
        mockEscrowConfig1,
        mockEscrowConfig2,
        mockEscrowsConfig,
        mockTotalSupplyConfig1,
        mockTotalSupplyConfig2,
      ]

      const syncOptimizer = mockObject<SyncOptimizer>({
        getTimestampToSync: mockFn().returnsOnce(timestamp),
      })

      const tvsBlockTimestampRepository = mockObject<
        Database['tvsBlockTimestamp']
      >({
        findBlockNumberByChainAndTimestamp: mockFn().returnsOnce(blockNumber),
      })

      const balanceProvider = mockObject<BalanceProvider>({
        getBalances: mockFn().returnsOnce([
          BigInt(1000),
          BigInt(2000),
          BigInt(3000),
          BigInt(4000),
        ]),
      })

      const totalSupplyProvider = mockObject<TotalSupplyProvider>({
        getTotalSupplies: mockFn().returnsOnce([BigInt(5000), BigInt(6000)]),
      })

      const starknetTotalSupplyProvider =
        mockObject<StarknetTotalSupplyProvider>({
          getTotalSupplies: mockFn(),
        })

      const starknetBalanceProvider = mockObject<StarknetBalanceProvider>({
        getBalances: mockFn(),
      })

      const tvsAmountRepository = mockObject<Database['tvsAmount']>({
        upsertMany: mockFn().returnsOnce(undefined),
      })

      const indexer = new OnchainAmountIndexer(
        {
          configurations: configs,
          chain: 'ethereum',
          balanceProvider,
          totalSupplyProvider,
          starknetTotalSupplyProvider,
          starknetBalanceProvider,
          ethLockboxShareProvider: mockObject<EthLockboxShareProvider>({}),
          db: mockDatabase({
            tvsAmount: tvsAmountRepository,
            tvsBlockTimestamp: tvsBlockTimestampRepository,
          }),
          syncOptimizer,
          parents: [],
          indexerService: mockObject<IndexerService>({}),
        },
        Logger.SILENT,
      )

      const updateFn = await indexer.multiUpdate(from, to, configs)
      const safeHeight = await updateFn()

      expect(syncOptimizer.getTimestampToSync).toHaveBeenOnlyCalledWith(from)

      expect(
        tvsBlockTimestampRepository.findBlockNumberByChainAndTimestamp,
      ).toHaveBeenOnlyCalledWith('ethereum', timestamp)

      expect(balanceProvider.getBalances).toHaveBeenOnlyCalledWith(
        [
          { token: token1, holder: escrow1 },
          { token: token2, holder: escrow2 },
          { token: token3, holder: escrow3 },
          { token: token3, holder: escrow4 },
        ],
        blockNumber,
        'ethereum',
      )

      expect(totalSupplyProvider.getTotalSupplies).toHaveBeenOnlyCalledWith(
        [token1, token2],
        blockNumber,
        'ethereum',
      )

      expect(
        starknetTotalSupplyProvider.getTotalSupplies,
      ).not.toHaveBeenCalled()
      expect(starknetBalanceProvider.getBalances).not.toHaveBeenCalled()

      const expectedRecords: TvsAmountRecord[] = [
        record('escrow-config-1', timestamp, 1000),
        record('escrow-config-2', timestamp, 2000),
        record('escrows-config', timestamp, 7000),
        record('supply-config-1', timestamp, 5000),
        record('supply-config-2', timestamp, 6000),
      ]

      expect(tvsAmountRepository.upsertMany).toHaveBeenOnlyCalledWith(
        expectedRecords,
      )
      expect(safeHeight).toEqual(timestamp)
    })

    it('fetches onchain amounts and saves them to DB (starknet)', async () => {
      const from = 100
      const to = 300
      const timestamp = UnixTime(200)
      const blockNumber = 12345

      const token1 = '0x1234'
      const token2 = '0x5678'
      const holder = '0xabcd'

      const mockStarknetTotalSupplyConfig1 = starknetTotalSupply(
        'starknet-supply-config-1',
        token1,
      )
      const mockStarknetTotalSupplyConfig2 = starknetTotalSupply(
        'starknet-supply-config-2',
        token2,
      )
      const mockStarknetBalanceConfig = starknetBalanceOf(
        'starknet-balance-config',
        token1,
        holder,
      )

      const configs = [
        mockStarknetTotalSupplyConfig1,
        mockStarknetTotalSupplyConfig2,
        mockStarknetBalanceConfig,
      ]

      const syncOptimizer = mockObject<SyncOptimizer>({
        getTimestampToSync: mockFn().returnsOnce(timestamp),
      })

      const tvsBlockTimestampRepository = mockObject<
        Database['tvsBlockTimestamp']
      >({
        findBlockNumberByChainAndTimestamp: mockFn().returnsOnce(blockNumber),
      })

      const balanceProvider = mockObject<BalanceProvider>({
        getBalances: mockFn(),
      })

      const totalSupplyProvider = mockObject<TotalSupplyProvider>({
        getTotalSupplies: mockFn(),
      })

      const starknetTotalSupplyProvider =
        mockObject<StarknetTotalSupplyProvider>({
          getTotalSupplies: mockFn().returnsOnce([BigInt(1000), BigInt(2000)]),
        })

      const starknetBalanceProvider = mockObject<StarknetBalanceProvider>({
        getBalances: mockFn().returnsOnce([BigInt(3000)]),
      })

      const tvsAmountRepository = mockObject<Database['tvsAmount']>({
        upsertMany: mockFn().returnsOnce(undefined),
      })

      const indexer = new OnchainAmountIndexer(
        {
          configurations: configs,
          chain: 'starknet',
          balanceProvider,
          totalSupplyProvider,
          starknetTotalSupplyProvider,
          starknetBalanceProvider,
          ethLockboxShareProvider: mockObject<EthLockboxShareProvider>({}),
          db: mockDatabase({
            tvsAmount: tvsAmountRepository,
            tvsBlockTimestamp: tvsBlockTimestampRepository,
          }),
          syncOptimizer,
          parents: [],
          indexerService: mockObject<IndexerService>({}),
        },
        Logger.SILENT,
      )

      const updateFn = await indexer.multiUpdate(from, to, configs)
      const safeHeight = await updateFn()

      expect(syncOptimizer.getTimestampToSync).toHaveBeenOnlyCalledWith(from)

      expect(
        tvsBlockTimestampRepository.findBlockNumberByChainAndTimestamp,
      ).toHaveBeenOnlyCalledWith('starknet', timestamp)

      expect(balanceProvider.getBalances).not.toHaveBeenCalled()

      expect(totalSupplyProvider.getTotalSupplies).not.toHaveBeenCalled()

      expect(
        starknetTotalSupplyProvider.getTotalSupplies,
      ).toHaveBeenOnlyCalledWith([token1, token2], blockNumber, 'starknet')
      expect(starknetBalanceProvider.getBalances).toHaveBeenOnlyCalledWith(
        [{ token: token1, holder }],
        blockNumber,
        'starknet',
      )

      const expectedRecords: TvsAmountRecord[] = [
        record('starknet-supply-config-1', timestamp, 1000),
        record('starknet-supply-config-2', timestamp, 2000),
        record('starknet-balance-config', timestamp, 3000),
      ]

      expect(tvsAmountRepository.upsertMany).toHaveBeenOnlyCalledWith(
        expectedRecords,
      )
      expect(safeHeight).toEqual(timestamp)
    })

    it('returns to value if timestamp is out of range', async () => {
      const from = 100
      const to = 300
      const timestamp = UnixTime(400) // Greater than 'to'

      const mockEscrowConfig = escrow(
        'escrow-config-1',
        EthereumAddress.random(),
        EthereumAddress.random(),
      )

      const syncOptimizer = mockObject<SyncOptimizer>({
        getTimestampToSync: mockFn().returnsOnce(timestamp),
      })

      const indexer = new OnchainAmountIndexer(
        {
          configurations: [mockEscrowConfig],
          chain: 'ethereum',
          balanceProvider: mockObject<BalanceProvider>({}),
          totalSupplyProvider: mockObject<TotalSupplyProvider>({}),
          starknetTotalSupplyProvider: mockObject<StarknetTotalSupplyProvider>(
            {},
          ),
          starknetBalanceProvider: mockObject<StarknetBalanceProvider>({}),
          ethLockboxShareProvider: mockObject<EthLockboxShareProvider>({}),
          db: mockDatabase({}),
          syncOptimizer,
          parents: [],
          indexerService: mockObject<IndexerService>({}),
        },
        Logger.SILENT,
      )

      const updateFn = await indexer.multiUpdate(from, to, [mockEscrowConfig])
      const safeHeight = await updateFn()

      expect(syncOptimizer.getTimestampToSync).toHaveBeenOnlyCalledWith(from)
      expect(safeHeight).toEqual(to)
    })

    it('throws an error if block number is not found', async () => {
      const from = 100
      const to = 300
      const timestamp = UnixTime(200)

      const mockEscrowConfig = escrow(
        'escrow-config-1',
        EthereumAddress.random(),
        EthereumAddress.random(),
      )

      const syncOptimizer = mockObject<SyncOptimizer>({
        getTimestampToSync: mockFn().returnsOnce(timestamp),
      })

      const tvsBlockTimestampRepository = mockObject<
        Database['tvsBlockTimestamp']
      >({
        findBlockNumberByChainAndTimestamp: mockFn().returnsOnce(null),
      })

      const indexer = new OnchainAmountIndexer(
        {
          configurations: [mockEscrowConfig],
          chain: 'ethereum',
          balanceProvider: mockObject<BalanceProvider>({}),
          totalSupplyProvider: mockObject<TotalSupplyProvider>({}),
          starknetTotalSupplyProvider: mockObject<StarknetTotalSupplyProvider>(
            {},
          ),
          starknetBalanceProvider: mockObject<StarknetBalanceProvider>({}),
          ethLockboxShareProvider: mockObject<EthLockboxShareProvider>({}),
          db: mockDatabase({
            tvsBlockTimestamp: tvsBlockTimestampRepository,
          }),
          syncOptimizer,
          parents: [],
          indexerService: mockObject<IndexerService>({}),
        },
        Logger.SILENT,
      )

      await expect(async () => {
        await indexer.multiUpdate(from, to, [mockEscrowConfig])
      }).toBeRejectedWith(`Block number not found for timestamp: ${timestamp}`)
    })
  })

  describe(OnchainAmountIndexer.prototype.trimData.name, () => {
    it('deletes records for configurations in time range', async () => {
      const tvsAmountRepository = mockObject<Database['tvsAmount']>({
        deleteByConfigs: mockFn().returns(5),
      })

      const mockEscrowConfig = escrow(
        'escrow-config-1',
        EthereumAddress.random(),
        EthereumAddress.random(),
      )

      const mockTotalSupplyConfig = totalSupply(
        'supply-config-1',
        EthereumAddress.random(),
      )

      const indexer = new OnchainAmountIndexer(
        {
          configurations: [mockEscrowConfig, mockTotalSupplyConfig],
          chain: 'ethereum',
          balanceProvider: mockObject<BalanceProvider>({}),
          totalSupplyProvider: mockObject<TotalSupplyProvider>({}),
          starknetTotalSupplyProvider: mockObject<StarknetTotalSupplyProvider>(
            {},
          ),
          starknetBalanceProvider: mockObject<StarknetBalanceProvider>({}),
          ethLockboxShareProvider: mockObject<EthLockboxShareProvider>({}),
          db: mockDatabase({ tvsAmount: tvsAmountRepository }),
          syncOptimizer: mockObject<SyncOptimizer>({}),
          parents: [],
          indexerService: mockObject<IndexerService>({}),
        },
        Logger.SILENT,
      )

      const removalConfigs = [
        {
          type: 'trim' as const,
          id: 'escrow-config-1',
          range: [100, 200] as [number, number],
        },
        {
          type: 'trim' as const,
          id: 'supply-config-1',
          range: [300, 400] as [number, number],
        },
      ]

      await indexer.trimData(removalConfigs)

      expect(tvsAmountRepository.deleteByConfigs).toHaveBeenOnlyCalledWith([
        {
          configurationId: 'escrow-config-1',
          fromInclusive: UnixTime(100),
          toInclusive: UnixTime(200),
        },
        {
          configurationId: 'supply-config-1',
          fromInclusive: UnixTime(300),
          toInclusive: UnixTime(400),
        },
      ])
    })
  })

  beforeEach(() => {
    _TEST_ONLY_resetUniqueIds()
  })
  describe('ETHLockbox shares', () => {
    const lockbox = EthereumAddress.random()
    const share = {
      type: 'ethLockboxShare' as const,
      chain: 'ethereum',
      address: 'native' as const,
      decimals: 18,
      escrowAddress: lockbox,
      portalAddress: EthereumAddress.random(),
      migratedLockboxes: [EthereumAddress.random()],
      sinceTimestamp: 100,
      sinceBlock: 1000,
    }
    const configs = [
      { id: 'share', minHeight: 100, maxHeight: null, properties: share },
    ]

    function setup(previous: TvsAmountRecord | undefined) {
      const ethLockboxShareProvider = mockObject<EthLockboxShareProvider>({
        getShareAfter: mockFn().resolvesTo(700n),
      })
      const tvsAmount = mockObject<Database['tvsAmount']>({
        getLatestAmountBefore: mockFn().resolvesTo(previous),
        upsertMany: mockFn().resolvesTo(1),
      })
      const tvsBlockTimestamp = mockObject<Database['tvsBlockTimestamp']>({
        findBlockNumberByChainAndTimestamp: mockFn(
          async (_chain: string, timestamp: UnixTime) =>
            timestamp === UnixTime(200) ? 2000 : 1500,
        ),
      })
      const indexer = new OnchainAmountIndexer(
        {
          configurations: configs,
          chain: 'ethereum',
          balanceProvider: mockObject<BalanceProvider>({}),
          totalSupplyProvider: mockObject<TotalSupplyProvider>({}),
          starknetTotalSupplyProvider: mockObject<StarknetTotalSupplyProvider>(
            {},
          ),
          starknetBalanceProvider: mockObject<StarknetBalanceProvider>({}),
          ethLockboxShareProvider,
          db: mockDatabase({ tvsAmount, tvsBlockTimestamp }),
          syncOptimizer: mockObject<SyncOptimizer>({
            getTimestampToSync: mockFn().returns(UnixTime(200)),
          }),
          parents: [],
          indexerService: mockObject<IndexerService>({}),
        },
        Logger.SILENT,
      )
      return { indexer, ethLockboxShareProvider, tvsAmount }
    }

    it('continues from the last saved share', async () => {
      const { indexer, ethLockboxShareProvider, tvsAmount } = setup({
        configurationId: 'share',
        timestamp: UnixTime(150),
        amount: 500n,
      })

      const updateFn = await indexer.multiUpdate(100, 300, configs)
      await updateFn()

      expect(ethLockboxShareProvider.getShareAfter).toHaveBeenOnlyCalledWith(
        share,
        { amount: 500n, blockNumber: 1500 },
        2000,
      )
      expect(tvsAmount.upsertMany).toHaveBeenOnlyCalledWith([
        { configurationId: 'share', amount: 700n, timestamp: UnixTime(200) },
      ])
    })

    it('counts from the first block when nothing is saved yet', async () => {
      const { indexer, ethLockboxShareProvider } = setup(undefined)

      const updateFn = await indexer.multiUpdate(100, 300, configs)
      await updateFn()

      expect(ethLockboxShareProvider.getShareAfter).toHaveBeenOnlyCalledWith(
        share,
        undefined,
        2000,
      )
    })
  })
})

function escrow(
  id: string,
  tokenAddress: EthereumAddress,
  escrowAddress: EthereumAddress,
) {
  return {
    id,
    minHeight: 0,
    maxHeight: null,
    properties: {
      type: 'balanceOfEscrow' as const,
      address: tokenAddress,
      escrowAddress: escrowAddress,
      sinceTimestamp: 0,
      chain: 'chain',
      decimals: 18,
    },
  }
}

function escrows(
  id: string,
  tokenAddress: EthereumAddress,
  ...escrowAddresses: EthereumAddress[]
) {
  return {
    id,
    minHeight: 0,
    maxHeight: null,
    properties: {
      type: 'balanceOfEscrows' as const,
      address: tokenAddress,
      escrowAddresses,
      sinceTimestamp: 0,
      chain: 'chain',
      decimals: 18,
    },
  }
}

function totalSupply(id: string, tokenAddress: EthereumAddress) {
  return {
    id,
    minHeight: 0,
    maxHeight: null,
    properties: {
      type: 'totalSupply' as const,
      address: tokenAddress,
      sinceTimestamp: 0,
      chain: 'chain',
      decimals: 18,
    },
  }
}

function starknetTotalSupply(id: string, tokenAddress: string) {
  return {
    id,
    minHeight: 0,
    maxHeight: null,
    properties: {
      type: 'starknetTotalSupply' as const,
      address: tokenAddress,
      sinceTimestamp: 0,
      chain: 'chain',
      decimals: 18,
    },
  }
}

function starknetBalanceOf(
  id: string,
  tokenAddress: string,
  escrowAddress: string,
) {
  return {
    id,
    minHeight: 0,
    maxHeight: null,
    properties: {
      type: 'starknetBalanceOf' as const,
      address: tokenAddress,
      escrowAddress,
      sinceTimestamp: 0,
      chain: 'chain',
      decimals: 18,
    },
  }
}

function record(configurationId: string, timestamp: UnixTime, value: number) {
  return {
    configurationId,
    timestamp: timestamp,
    amount: BigInt(value),
  }
}
