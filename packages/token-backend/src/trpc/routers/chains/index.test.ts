import type { ChainRecord, Database, TokenDatabase } from '@l2beat/database'
import { expect, mockFn, mockObject } from 'earl'
import type { BlockscoutClient } from '../../../chains/clients/blockscout/BlockscoutClient'
import type { EtherscanClient } from '../../../chains/clients/etherscan/EtherscanClient'
import type { RpcClient } from '../../../chains/clients/rpc/RpcClient'
import type { TokenIngestionProcessor } from '../../../ingestion/TokenIngestionProcessor'
import type { ChainUpdate } from '../../../schemas/Chain'
import { createCallerFactory } from '../../trpc'
import { chainsRouter } from './index'

describe('chainRouter', () => {
  describe('getByName', () => {
    it('returns chain when it exists', async () => {
      const chain: ChainRecord = {
        name: 'ethereum',
        chainId: 1,
        aliases: ['eth', 'mainnet'],
        explorerUrl: 'https://etherscan.io',
        apis: [{ type: 'etherscan' }],
      }
      const mockFindByName = mockFn().resolvesTo(chain)
      const mockTokenDb = mockObject<TokenDatabase>({
        chain: mockObject<TokenDatabase['chain']>({
          findByName: mockFindByName,
        }),
      })

      const caller = createRouter(mockTokenDb)
      const result = await caller.getByName('ethereum')

      expect(result).toEqual(chain)
      expect(mockFindByName).toHaveBeenCalledWith('ethereum')
    })

    it('returns null when chain does not exist', async () => {
      const mockFindByName = mockFn().resolvesTo(undefined)
      const mockTokenDb = mockObject<TokenDatabase>({
        chain: mockObject<TokenDatabase['chain']>({
          findByName: mockFindByName,
        }),
      })

      const caller = createRouter(mockTokenDb)
      const result = await caller.getByName('nonexistent')

      expect(result).toEqual(null)
      expect(mockFindByName).toHaveBeenCalledWith('nonexistent')
    })
  })

  describe('insert', () => {
    it('inserts a new chain', async () => {
      const chain: ChainRecord = {
        name: 'ethereum',
        chainId: 1,
        aliases: ['eth', 'mainnet'],
        explorerUrl: 'https://etherscan.io',
        apis: [{ type: 'etherscan' }],
      }
      const mockInsert = mockFn().resolvesTo(undefined)
      const mockTokenDb = mockObject<TokenDatabase>({
        chain: mockObject<TokenDatabase['chain']>({
          insert: mockInsert,
        }),
      })

      const caller = createRouter(mockTokenDb)
      const result = await caller.insert(chain)

      expect(result).toEqual({ success: true })
      expect(mockInsert).toHaveBeenCalledWith(chain)
    })
  })

  describe('update', () => {
    it('updates chain fields', async () => {
      const update: ChainUpdate = {
        name: 'ethereum',
        chainId: 1,
        explorerUrl: 'https://new-explorer.io',
        aliases: ['eth', 'mainnet', 'ethereum-mainnet'],
        apis: [{ type: 'etherscan' }],
      }
      const mockUpdateByName = mockFn().resolvesTo(1)
      const mockTokenDb = mockObject<TokenDatabase>({
        chain: mockObject<TokenDatabase['chain']>({
          updateByName: mockUpdateByName,
        }),
      })

      const caller = createRouter(mockTokenDb)
      const result = await caller.update({
        name: 'ethereum',
        update,
      })

      expect(result).toEqual(1)
      expect(mockUpdateByName).toHaveBeenCalledWith('ethereum', update)
    })

    it('updates only specific fields', async () => {
      const update: ChainUpdate = {
        name: 'ethereum',
        explorerUrl: 'https://updated-explorer.io',
      }
      const mockUpdateByName = mockFn().resolvesTo(1)
      const mockTokenDb = mockObject<TokenDatabase>({
        chain: mockObject<TokenDatabase['chain']>({
          updateByName: mockUpdateByName,
        }),
      })

      const caller = createRouter(mockTokenDb)
      const result = await caller.update({
        name: 'ethereum',
        update,
      })

      expect(result).toEqual(1)
      expect(mockUpdateByName).toHaveBeenCalledWith('ethereum', update)
    })
  })

  describe('delete', () => {
    it('deletes an existing chain', async () => {
      const mockDeleteByName = mockFn().resolvesTo(1)
      const mockTokenDb = mockObject<TokenDatabase>({
        chain: mockObject<TokenDatabase['chain']>({
          deleteByName: mockDeleteByName,
        }),
      })

      const caller = createRouter(mockTokenDb)
      const result = await caller.delete({ name: 'ethereum' })

      expect(result).toEqual(1)
      expect(mockDeleteByName).toHaveBeenCalledWith('ethereum')
    })
  })

  describe('testApi', () => {
    describe('rpc', () => {
      it('returns success when RPC API is working', async () => {
        const mockRpcClient = mockObject<RpcClient>({
          test: mockFn().resolvesTo({ success: true }),
        })

        const mockTokenDb = mockObject<TokenDatabase>({
          chain: mockObject<TokenDatabase['chain']>({}),
        })

        const caller = createRouter(mockTokenDb, {
          createRpcClient: () => mockRpcClient,
        })
        const result = await caller.testApi({
          type: 'rpc',
          url: 'https://rpc.example.com',
        })

        expect(result).toEqual({ success: true })
        expect(mockRpcClient.test).toHaveBeenCalledWith()
      })
    })

    describe('blockscout', () => {
      it('returns success when Blockscout API is working', async () => {
        const mockBlockscoutClient = mockObject<BlockscoutClient>({
          test: mockFn().resolvesTo({ success: true }),
        })

        const mockTokenDb = mockObject<TokenDatabase>({
          chain: mockObject<TokenDatabase['chain']>({}),
        })

        const caller = createRouter(mockTokenDb, {
          createBlockscoutClient: () => mockBlockscoutClient,
        })
        const result = await caller.testApi({
          type: 'blockscout',
          url: 'https://blockscout.example.com',
        })

        expect(result).toEqual({ success: true })
        expect(mockBlockscoutClient.test).toHaveBeenCalledWith()
      })
    })

    describe('etherscan', () => {
      it('returns success when Etherscan API is working', async () => {
        const mockEtherscanClient = mockObject<EtherscanClient>({
          test: mockFn().resolvesTo({ success: true }),
        })

        const mockTokenDb = mockObject<TokenDatabase>({
          chain: mockObject<TokenDatabase['chain']>({}),
        })

        const caller = createRouterWithEtherscanKey(
          mockTokenDb,
          'test-api-key',
          {
            createEtherscanClient: () => mockEtherscanClient,
          },
        )
        const result = await caller.testApi({
          type: 'etherscan',
          chainId: 1,
        })

        expect(result).toEqual({ success: true })
        expect(mockEtherscanClient.test).toHaveBeenCalledWith()
      })

      it('returns failure when API key is not configured', async () => {
        const mockTokenDb = mockObject<TokenDatabase>({
          chain: mockObject<TokenDatabase['chain']>({}),
        })

        const caller = createRouter(mockTokenDb)
        const result = await caller.testApi({
          type: 'etherscan',
          chainId: 1,
        })

        expect(result).toEqual({
          success: false,
          error: 'API key not configured',
        })
      })
    })
  })
})

function createRouter(
  mockTokenDb: TokenDatabase,
  clientFactories?: {
    createRpcClient?: (config: { url: string }) => RpcClient
    createBlockscoutClient?: (config: { url: string }) => BlockscoutClient
    createEtherscanClient?: (
      config: { apiKey: string },
      chainId: number,
    ) => EtherscanClient
  },
) {
  const callerFactory = createCallerFactory(
    chainsRouter({
      etherscanApiKey: undefined,
      ...clientFactories,
    }),
  )
  return callerFactory({
    headers: new Headers(),
    session: {
      email: 'test@example.com',
      permissions: ['read', 'write'],
    },
    tokenDb: mockTokenDb,
    db: mockObject<Database>({}),
    tokenIngestionProcessor: mockObject<TokenIngestionProcessor>({}),
  })
}

function createRouterWithEtherscanKey(
  mockTokenDb: TokenDatabase,
  etherscanApiKey: string,
  clientFactories?: {
    createRpcClient?: (config: { url: string }) => RpcClient
    createBlockscoutClient?: (config: { url: string }) => BlockscoutClient
    createEtherscanClient?: (
      config: { apiKey: string },
      chainId: number,
    ) => EtherscanClient
  },
) {
  const callerFactory = createCallerFactory(
    chainsRouter({
      etherscanApiKey,
      ...clientFactories,
    }),
  )
  return callerFactory({
    headers: new Headers(),
    session: {
      email: 'test@example.com',
      permissions: ['read', 'write'],
    },
    tokenDb: mockTokenDb,
    db: mockObject<Database>({}),
    tokenIngestionProcessor: mockObject<TokenIngestionProcessor>({}),
  })
}
