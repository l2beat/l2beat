import { Logger } from '@l2beat/backend-tools'
import type { Database, UpdateMonitorRecord } from '@l2beat/database'
import {
  type ConfigReader,
  ConfigRegistry,
  type DiscoveryOutput,
  type EntryParameters,
  generateStructureHash,
  hashJsonStable,
} from '@l2beat/discovery'
import {
  ChainSpecificAddress,
  EthereumAddress,
  Hash256,
} from '@l2beat/shared-pure'
import { install } from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import type { Clock } from '../../tools/Clock'
import type { WorkerPool } from './createWorkers'
import { DiscoveryOutputCache } from './DiscoveryOutputCache'
import type { DiscoveryRunner } from './DiscoveryRunner'
import type { UpdateDiffer } from './UpdateDiffer'
import { UpdateMonitor } from './UpdateMonitor'
import type { UpdateNotifier } from './UpdateNotifier'

const instantWorkerPool = mockObject<WorkerPool>({
  runInPool: mockFn(async (tasks) => {
    const results = []
    const errors = []

    for (const task of tasks) {
      try {
        const result = await task.job(new AbortController().signal)
        results.push({
          identity: task.identity,
          result,
        })
      } catch (error) {
        errors.push({
          identity: task.identity,
          error: error instanceof Error ? error : new Error(String(error)),
        })
      }
    }

    return {
      results,
      errors,
      timedOut: false,
    }
  }),
})

const PROJECT_A = 'project-a'
const PROJECT_B = 'project-b'
const NAME_A = 'contract-a'
const ADDRESS_A = EthereumAddress.random()
const NAME_B = 'contract-b'
const ADDRESS_B = EthereumAddress.random()
const TIMESTAMP = 1

const COMMITTED: EntryParameters[] = [
  {
    ...mockContract(NAME_A, ADDRESS_A),
    values: { a: true },
  },
  {
    ...mockContract(NAME_B, ADDRESS_B),
    errors: {
      nonce: 'https://endpoint.com/potential-api-key',
      totalLiquidity: 'https://endpoint.com/potential-api-key2',
    },
  },
]

const DISCOVERY_RESULT: DiscoveryOutput = {
  name: PROJECT_A,
  timestamp: TIMESTAMP,
  configHash: Hash256.random(),
  entries: [
    {
      ...mockContract(NAME_A, ADDRESS_A),
      values: { a: false },
    },
    mockContract(NAME_B, ADDRESS_B),
  ],
  abis: {},
  usedTemplates: {},
  modelledAgainst: {},
  usedBlockNumbers: {},
}

const DISCOVERY_RESULT_ETH_2: DiscoveryOutput = {
  name: PROJECT_B,
  timestamp: TIMESTAMP,
  configHash: Hash256.random(),
  entries: [
    {
      ...mockContract(NAME_A, ADDRESS_A),
      values: { a: false },
      fieldMeta: { a: { severity: 'LOW' } },
    },
    mockContract(NAME_B, ADDRESS_B),
  ],
  abis: {},
  usedTemplates: {},
  modelledAgainst: {},
  usedBlockNumbers: {},
}

const DISCOVERY_RESULT_ARB_2: DiscoveryOutput = {
  name: PROJECT_B,
  timestamp: TIMESTAMP,
  configHash: Hash256.random(),
  entries: [
    {
      ...mockContract(NAME_A, ADDRESS_A),
      values: { c: true, a: false },
    },
    mockContract(NAME_B, ADDRESS_B),
  ],
  abis: {},
  usedTemplates: {},
  modelledAgainst: {},
  usedBlockNumbers: {},
}

const flatSourcesRepository = mockObject<Database['flatSources']>({
  upsert: async () => undefined,
  getTimestamp: async () => undefined,
})

describe(UpdateMonitor.name, () => {
  let updateNotifier = mockObject<UpdateNotifier>({})
  let updateDiffer = mockObject<UpdateDiffer>({})
  const discoveryOutputCache = new DiscoveryOutputCache()

  beforeEach(() => {
    updateNotifier = mockObject<UpdateNotifier>({
      handleUpdate: mockFn().resolvesTo(undefined),
      sendDailyReminder: mockFn().resolvesTo(undefined),
    })
    updateDiffer = mockObject<UpdateDiffer>({
      run: mockFn().resolvesTo(undefined),
    })
  })

  describe(UpdateMonitor.prototype.update.name, () => {
    it('iterates over runners and dispatches updates', async () => {
      const discoveryRunner = mockObject<DiscoveryRunner>({
        run: mockFn().resolvesTo({
          discovery: DISCOVERY_RESULT,
          flatSources: {},
        }),
      })
      const configReader = mockObject<ConfigReader>({
        readDiscovery: () => ({
          ...mockProject,
          entries: COMMITTED,
        }),

        readAllDiscoveredProjects: () => [PROJECT_A],
        readConfig: mockFn().returns(mockConfig(PROJECT_A)),
      })

      const updateMonitorRepository = mockObject<Database['updateMonitor']>({
        findLatest: async () => undefined,
        upsert: async () => undefined,
      })
      const updateDiffRepository = mockObject<Database['updateDiff']>({
        deleteAll: async () => 0,
      })
      const timestamp = 0

      const updateMonitor = new UpdateMonitor(
        discoveryRunner,
        updateNotifier,
        updateDiffer,
        configReader,
        mockObject<Database>({
          updateMonitor: updateMonitorRepository,
          flatSources: flatSourcesRepository,
          updateDiff: updateDiffRepository,
        }),
        mockObject<Clock>(),
        discoveryOutputCache,
        Logger.SILENT,
        false,
        instantWorkerPool,
      )

      await updateMonitor.update(timestamp)

      // runs discovery for every project
      expect(discoveryRunner.run).toHaveBeenCalledTimes(2)

      expect(updateDiffer.run).toHaveBeenCalledWith([PROJECT_A], timestamp)

      expect(updateNotifier.sendDailyReminder).toHaveBeenCalledTimes(1)
      expect(updateNotifier.sendDailyReminder).toHaveBeenCalledWith(
        {
          ['project-a']: {
            severityCounts: { low: 0, medium: 0, high: 0, unknown: 2 },
          },
        },
        timestamp,
        [],
        [],
      )
    })

    it('does not process archived projects', async () => {
      const processedProjects: string[] = []
      const discoveryRunner = mockObject<DiscoveryRunner>({
        run: mockFn(async (config: ConfigRegistry) => {
          processedProjects.push(config.name)
          return {
            discovery: DISCOVERY_RESULT,
            flatSources: {},
          }
        }),
      })
      const archivedConfig = new ConfigRegistry({
        name: PROJECT_B,
        initialAddresses: [],
        archived: true,
      })
      const configReader = mockObject<ConfigReader>({
        readDiscovery: () => ({
          ...mockProject,
          entries: COMMITTED,
        }),
        readAllDiscoveredProjects: () => [PROJECT_A, PROJECT_B],
        readConfig: mockFn((name: string) =>
          name === PROJECT_B ? archivedConfig : mockConfig(name),
        ),
      })
      const timestamp = 0

      const updateMonitor = new UpdateMonitor(
        discoveryRunner,
        updateNotifier,
        updateDiffer,
        configReader,
        mockObject<Database>({
          updateMonitor: mockObject<Database['updateMonitor']>({
            findLatest: async () => undefined,
            upsert: async () => undefined,
          }),
          flatSources: flatSourcesRepository,
          updateDiff: mockObject<Database['updateDiff']>({
            deleteAll: async () => 0,
          }),
        }),
        mockObject<Clock>(),
        discoveryOutputCache,
        Logger.SILENT,
        false,
        instantWorkerPool,
      )

      await updateMonitor.update(timestamp)

      expect(processedProjects).toEqual([PROJECT_A, PROJECT_A])
      expect(updateDiffer.run).toHaveBeenCalledWith([PROJECT_A], timestamp)
    })

    it('discovers every project at the timestamp the update started', async () => {
      const time = install({ now: 1_000_000 })
      const discoveredAt: number[] = []
      const discoveryRunner = mockObject<DiscoveryRunner>({
        run: mockFn(async (_: ConfigRegistry, timestamp: number) => {
          if (timestamp !== mockProject.timestamp) {
            discoveredAt.push(timestamp)
          }
          return { discovery: DISCOVERY_RESULT, flatSources: {} }
        }),
      })
      const slowWorkerPool = mockObject<WorkerPool>({
        runInPool: mockFn(async (tasks) => {
          for (const task of tasks) {
            await task.job(new AbortController().signal)
            time.tick(60_000)
          }
          return { results: [], errors: [], timedOut: false }
        }),
      })
      const configReader = mockObject<ConfigReader>({
        readDiscovery: () => ({ ...mockProject, entries: COMMITTED }),
        readAllDiscoveredProjects: () => [PROJECT_A, PROJECT_B],
        readConfig: mockFn((name: string) => mockConfig(name)),
      })

      const updateMonitor = new UpdateMonitor(
        discoveryRunner,
        updateNotifier,
        updateDiffer,
        configReader,
        mockObject<Database>({
          updateMonitor: mockObject<Database['updateMonitor']>({
            findLatest: async () => undefined,
            upsert: async () => undefined,
          }),
          flatSources: flatSourcesRepository,
        }),
        mockObject<Clock>(),
        discoveryOutputCache,
        Logger.SILENT,
        false,
        slowWorkerPool,
      )

      try {
        await updateMonitor.update(0)
      } finally {
        time.uninstall()
      }

      expect(discoveredAt).toEqual([1_000, 1_000])
    })

    // Diffs are written as one snapshot, so they run once every discovery lands.
    it('discovers every project before diffing any of them', async () => {
      const calls: string[] = []
      const discoveryRunner = mockObject<DiscoveryRunner>({
        run: mockFn(async () => {
          calls.push('discover')
          return { discovery: DISCOVERY_RESULT, flatSources: {} }
        }),
      })
      updateDiffer = mockObject<UpdateDiffer>({
        run: mockFn(async () => {
          calls.push('diff')
        }),
      })

      const updateMonitor = new UpdateMonitor(
        discoveryRunner,
        updateNotifier,
        updateDiffer,
        mockObject<ConfigReader>({
          readDiscovery: () => ({ ...mockProject, entries: COMMITTED }),
          readAllDiscoveredProjects: () => [PROJECT_A, PROJECT_B],
          readConfig: mockFn((name: string) => mockConfig(name)),
        }),
        mockObject<Database>({
          updateMonitor: mockObject<Database['updateMonitor']>({
            findLatest: async () => undefined,
            upsert: async () => undefined,
          }),
          flatSources: flatSourcesRepository,
          updateDiff: mockObject<Database['updateDiff']>({
            deleteAll: async () => 0,
          }),
        }),
        mockObject<Clock>(),
        discoveryOutputCache,
        Logger.SILENT,
        false,
        instantWorkerPool,
      )

      await updateMonitor.update(0)

      expect(calls.lastIndexOf('discover')).toBeLessThan(calls.indexOf('diff'))
      expect(calls.filter((c) => c === 'diff').length).toEqual(1)
    })
  })

  describe(UpdateMonitor.prototype.updateProject.name, () => {
    function setup(abortController: AbortController) {
      // The discovery itself is not cancellable, so the abort lands while
      // it runs and has to be noticed before the first write.
      // The previous discovery differs, so there is a diff to notify about.
      const discoveryRunner = mockObject<DiscoveryRunner>({
        run: mockFn(async (_: ConfigRegistry, timestamp: number) => {
          abortController.abort(new Error('Task timeout'))
          const entries =
            timestamp === mockProject.timestamp
              ? COMMITTED
              : DISCOVERY_RESULT.entries
          return {
            discovery: { ...DISCOVERY_RESULT, entries },
            flatSources: {},
          }
        }),
      })
      const updateMonitorRepository = mockObject<Database['updateMonitor']>({
        findLatest: async () => undefined,
        upsert: async () => undefined,
      })
      const flatSources = mockObject<Database['flatSources']>({
        upsert: async () => undefined,
        getTimestamp: async () => undefined,
      })
      const cache = mockObject<DiscoveryOutputCache>({
        set: () => undefined,
      })
      const updateMonitor = new UpdateMonitor(
        discoveryRunner,
        updateNotifier,
        updateDiffer,
        mockObject<ConfigReader>({
          readDiscovery: () => ({ ...mockProject, entries: COMMITTED }),
          readAllDiscoveredProjects: () => [PROJECT_A],
          readConfig: mockFn((name: string) => mockConfig(name)),
        }),
        mockObject<Database>({
          updateMonitor: updateMonitorRepository,
          flatSources,
        }),
        mockObject<Clock>(),
        cache,
        Logger.SILENT,
        false,
        instantWorkerPool,
      )
      return {
        updateMonitor,
        discoveryRunner,
        updateMonitorRepository,
        flatSources,
        cache,
      }
    }

    it('writes nothing once its signal is aborted', async () => {
      const abortController = new AbortController()
      const mocks = setup(abortController)

      await expect(
        mocks.updateMonitor.updateProject(
          mocks.discoveryRunner,
          PROJECT_A,
          0,
          1_000,
          abortController.signal,
        ),
      ).toBeRejectedWith('Task timeout')

      expect(mocks.cache.set).not.toHaveBeenCalled()
      expect(updateNotifier.handleUpdate).not.toHaveBeenCalled()
      expect(mocks.updateMonitorRepository.upsert).not.toHaveBeenCalled()
      expect(mocks.flatSources.upsert).not.toHaveBeenCalled()
    })

    // Control for the test above: the same setup writes when not aborted.
    it('writes when its signal is not aborted', async () => {
      const mocks = setup(new AbortController())

      await mocks.updateMonitor.updateProject(
        mocks.discoveryRunner,
        PROJECT_A,
        0,
        1_000,
        new AbortController().signal,
      )

      expect(mocks.cache.set).toHaveBeenCalledTimes(1)
      expect(updateNotifier.handleUpdate).toHaveBeenCalledTimes(1)
      expect(mocks.updateMonitorRepository.upsert).toHaveBeenCalledTimes(1)
      expect(mocks.flatSources.upsert).toHaveBeenCalledTimes(1)
    })
  })

  describe(UpdateMonitor.prototype.getPreviousDiscovery.name, () => {
    it('gets committed file', async () => {
      const discoveryA = { ...mockProject, entries: COMMITTED }
      const discoveryB: DiscoveryOutput = {
        ...mockProject,
        entries: COMMITTED,
      }
      const configReader = mockObject<ConfigReader>({
        readDiscovery: () => discoveryB,
      })

      const discoveryRunner = mockObject<DiscoveryRunner>({
        run: mockFn()
          .resolvesToOnce({ discovery: discoveryA, flatSources: {} })
          .resolvesToOnce({ discovery: discoveryB, flatSources: {} }),
      })

      const updateMonitorRepository = mockObject<Database['updateMonitor']>({
        findLatest: async () => undefined,
      })

      const updateMonitor = new UpdateMonitor(
        discoveryRunner,
        mockObject<UpdateNotifier>(),
        mockObject<UpdateDiffer>(),
        configReader,
        mockObject<Database>({
          updateMonitor: updateMonitorRepository,
          flatSources: flatSourcesRepository,
        }),
        mockObject<Clock>(),
        discoveryOutputCache,
        Logger.SILENT,
        false,
        instantWorkerPool,
      )

      const result = await updateMonitor.getPreviousDiscovery(
        discoveryRunner,
        mockConfig(PROJECT_A),
        new AbortController().signal,
      )

      // reads committed file
      expect(configReader.readDiscovery).toHaveBeenOnlyCalledWith(PROJECT_A)
      expect(result).toEqual(discoveryB)
    })

    it('gets repository entry', async () => {
      const committed = {
        ...mockProject,
        entries: DISCOVERY_RESULT.entries,
      }
      const dbEntry = {
        ...mockRecord,
        discovery: { ...mockProject, entries: COMMITTED },
        configHash: hashJsonStable(mockConfig(PROJECT_A).structure),
      }

      const discoveryRunner = mockObject<DiscoveryRunner>({
        run: mockFn().resolvesToOnce({
          discovery: dbEntry.discovery,
          flatSources: {},
        }),
      })

      const updateMonitorRepository = mockObject<Database['updateMonitor']>({
        findLatest: async () => dbEntry,
      })

      const updateMonitor = new UpdateMonitor(
        discoveryRunner,
        mockObject<UpdateNotifier>(),
        mockObject<UpdateDiffer>(),
        mockObject<ConfigReader>({ readDiscovery: () => committed }),
        mockObject<Database>({
          updateMonitor: updateMonitorRepository,
          flatSources: flatSourcesRepository,
        }),
        mockObject<Clock>(),
        discoveryOutputCache,
        Logger.SILENT,
        false,
        instantWorkerPool,
      )

      const result = await updateMonitor.getPreviousDiscovery(
        discoveryRunner,
        mockConfig(PROJECT_A),
        new AbortController().signal,
      )

      expect(result).toEqual(dbEntry.discovery)
    })

    for (const { name, flatSourceTimestamp, expected } of [
      {
        name: 'uses the database record when flat sources are as new as the committed file',
        flatSourceTimestamp: 100,
        expected: 50,
      },
      {
        name: 'uses the committed file when flat sources are older',
        flatSourceTimestamp: 99,
        expected: 100,
      },
      {
        name: 'uses the committed file when flat sources are missing',
        flatSourceTimestamp: undefined,
        expected: 100,
      },
    ]) {
      it(name, async () => {
        const discoveryRunner = mockObject<DiscoveryRunner>({
          run: async () => ({ discovery: mockProject, flatSources: {} }),
        })
        const getTimestamp = mockFn().resolvesTo(flatSourceTimestamp)
        const updateMonitor = new UpdateMonitor(
          discoveryRunner,
          mockObject<UpdateNotifier>(),
          mockObject<UpdateDiffer>(),
          mockObject<ConfigReader>({
            readDiscovery: () => ({ ...mockProject, timestamp: 100 }),
          }),
          mockObject<Database>({
            updateMonitor: mockObject<Database['updateMonitor']>({
              findLatest: async () => ({
                ...mockRecord,
                discovery: { ...mockProject, timestamp: 50 },
                configHash: generateStructureHash(
                  mockConfig(PROJECT_A).structure,
                ),
              }),
            }),
            flatSources: mockObject<Database['flatSources']>({
              upsert: async () => undefined,
              getTimestamp,
            }),
          }),
          mockObject<Clock>(),
          discoveryOutputCache,
          Logger.SILENT,
          false,
          instantWorkerPool,
        )

        await updateMonitor.getPreviousDiscovery(
          discoveryRunner,
          mockConfig(PROJECT_A),
          new AbortController().signal,
        )

        expect(getTimestamp).toHaveBeenOnlyCalledWith(PROJECT_A)
        expect(discoveryRunner.run).toHaveBeenOnlyCalledWith(
          mockConfig(PROJECT_A),
          expected,
          expect.anything(),
        )
      })
    }

    it('takes config hash into consideration', async () => {
      const dbEntry = COMMITTED
      const committed = {
        ...mockProject,
        entries: DISCOVERY_RESULT.entries,
      }

      const discoveryRunner = mockObject<DiscoveryRunner>({
        run: mockFn().resolvesToOnce({
          discovery: committed,
          flatSources: {},
        }),
      })

      const configReader = mockObject<ConfigReader>({
        readDiscovery: () => committed,
      })

      const updateMonitorRepository = mockObject<Database['updateMonitor']>({
        findLatest: async () => ({
          ...mockRecord,
          discovery: {
            ...mockProject,
            entries: dbEntry,
          },
          configHash: hashJsonStable(mockConfig(PROJECT_A).structure),
        }),
      })

      const updateMonitor = new UpdateMonitor(
        discoveryRunner,
        mockObject<UpdateNotifier>(),
        mockObject<UpdateDiffer>(),
        configReader,
        mockObject<Database>({
          updateMonitor: updateMonitorRepository,
          flatSources: flatSourcesRepository,
        }),
        mockObject<Clock>(),
        discoveryOutputCache,
        Logger.SILENT,
        false,
        instantWorkerPool,
      )

      const chain = 'ethereum'
      const result = await updateMonitor.getPreviousDiscovery(
        discoveryRunner,
        // different config hash
        new ConfigRegistry({
          name: PROJECT_A,
          initialAddresses: [ChainSpecificAddress.ZERO(chain)],
        }),
        new AbortController().signal,
      )

      expect(result).toEqual(committed)
    })

    it('with version mismatch runs discovery with previous block number', async () => {
      const committed = {
        ...mockProject,
        entries: DISCOVERY_RESULT.entries,
      }
      const dbEntry = COMMITTED

      const updateMonitorRepository = mockObject<Database['updateMonitor']>({
        findLatest: async () => ({
          ...mockRecord,
          discovery: {
            ...mockProject,
            entries: dbEntry,
            timestamp: TIMESTAMP - 1,
          },
          configHash: hashJsonStable(mockConfig(PROJECT_A).structure),
        }),
      })

      const discoveryRunner = mockObject<DiscoveryRunner>({
        run: async () => ({
          discovery: mockProject,
          flatSources: {},
        }),
      })

      const updateMonitor = new UpdateMonitor(
        discoveryRunner,
        mockObject<UpdateNotifier>(),
        mockObject<UpdateDiffer>(),
        mockObject<ConfigReader>({ readDiscovery: () => committed }),
        mockObject<Database>({
          updateMonitor: updateMonitorRepository,
          flatSources: flatSourcesRepository,
        }),
        mockObject<Clock>(),
        discoveryOutputCache,
        Logger.INFO,
        false,
        instantWorkerPool,
      )

      await updateMonitor.getPreviousDiscovery(
        discoveryRunner,
        mockConfig(PROJECT_A),
        new AbortController().signal,
      )

      expect(discoveryRunner.run).toHaveBeenCalledTimes(1)
      expect(discoveryRunner.run).toHaveBeenNthCalledWith(
        1,
        mockConfig(PROJECT_A),
        committed.timestamp,
        expect.anything(),
      )
    })
  })

  describe(UpdateMonitor.prototype.generateDailyReminder.name, () => {
    it('does not cross-contaminate between chains', async () => {
      const runner = mockObject<DiscoveryRunner>({
        run: async () => {
          return { discovery: DISCOVERY_RESULT_ARB_2, flatSources: {} }
        },
      })

      const timestamp = 0
      const updateMonitorRepository = mockObject<Database['updateMonitor']>({
        findLatest: async () => undefined,
        upsert: async () => undefined,
      })
      const configReader = mockObject<ConfigReader>({
        readDiscovery: (name: string) => {
          if (name === PROJECT_B) {
            return DISCOVERY_RESULT_ETH_2
          }
          return DISCOVERY_RESULT
        },

        readConfig: (name: string) => mockConfig(name),
        readAllDiscoveredProjects: () => [PROJECT_A, PROJECT_B],
      })
      const updateDiffRepository = mockObject<Database['updateDiff']>({
        deleteAll: async () => 0,
      })

      const updateMonitor = new UpdateMonitor(
        runner,
        updateNotifier,
        updateDiffer,
        configReader,
        mockObject<Database>({
          updateMonitor: updateMonitorRepository,
          flatSources: flatSourcesRepository,
          updateDiff: updateDiffRepository,
        }),
        mockObject<Clock>(),
        discoveryOutputCache,
        Logger.SILENT,
        false,
        instantWorkerPool,
      )

      await updateMonitor.update(timestamp)
      const result = updateMonitor.generateDailyReminder()

      expect(result).toEqual({
        [PROJECT_A]: {
          severityCounts: { low: 0, medium: 0, high: 0, unknown: 1 },
        },
        [PROJECT_B]: {
          severityCounts: { low: 0, medium: 0, high: 0, unknown: 2 },
        },
      })
    })

    it('generates the daily reminder for two different chains', async () => {
      const discoveryRunner = mockObject<DiscoveryRunner>({
        run: mockFn().resolvesTo({
          ethereum: {
            discovery: DISCOVERY_RESULT,
            flatSources: {},
          },
        }),
      })

      const timestamp = 0
      const updateMonitorRepository = mockObject<Database['updateMonitor']>({
        findLatest: async () => undefined,
        upsert: async () => undefined,
      })
      const configReader = mockObject<ConfigReader>({
        readDiscovery: () => ({
          ...mockProject,
          entries: COMMITTED,
        }),

        readConfig: (name: string) => mockConfig(name),
        readAllDiscoveredProjects: () => [PROJECT_A],
      })
      const updateDiffRepository = mockObject<Database['updateDiff']>({
        deleteAll: async () => 0,
      })

      const updateMonitor = new UpdateMonitor(
        discoveryRunner,
        updateNotifier,
        updateDiffer,
        configReader,
        mockObject<Database>({
          updateMonitor: updateMonitorRepository,
          flatSources: flatSourcesRepository,
          updateDiff: updateDiffRepository,
        }),
        mockObject<Clock>(),
        discoveryOutputCache,
        Logger.SILENT,
        false,
        instantWorkerPool,
      )

      await updateMonitor.update(timestamp)
      const result = updateMonitor.generateDailyReminder()

      expect(Object.entries(result).length).toEqual(1)
      expect(result).toEqual({
        [PROJECT_A]: {
          severityCounts: { low: 0, medium: 0, high: 0, unknown: 3 },
        },
      })
    })

    it('does nothing for an empty cache', async () => {
      const discoveryRunner = mockObject<DiscoveryRunner>({
        run: mockFn().resolvesTo({
          ethereum: {
            discovery: DISCOVERY_RESULT,
            flatSources: {},
          },
        }),
      })

      const timestamp = 0
      const updateMonitorRepository = mockObject<Database['updateMonitor']>({
        findLatest: async () => undefined,
        upsert: async () => undefined,
      })
      const configReader = mockObject<ConfigReader>({
        readDiscovery: () => ({
          ...mockProject,
          entries: COMMITTED,
        }),

        readConfig: (name: string) => mockConfig(name),
        readAllDiscoveredProjects: () => [PROJECT_A],
      })
      const updateDiffRepository = mockObject<Database['updateDiff']>({
        deleteAll: async () => 0,
      })

      const updateMonitor = new UpdateMonitor(
        discoveryRunner,
        updateNotifier,
        updateDiffer,
        configReader,
        mockObject<Database>({
          updateMonitor: updateMonitorRepository,
          flatSources: flatSourcesRepository,
          updateDiff: updateDiffRepository,
        }),
        mockObject<Clock>(),
        discoveryOutputCache,
        Logger.SILENT,
        false,
        instantWorkerPool,
      )

      await updateMonitor.update(timestamp)
      const result = updateMonitor.generateDailyReminder()

      expect(Object.entries(result).length).toEqual(1)
    })
  })
})

const mockRecord: UpdateMonitorRecord = {
  projectId: 'name',
  timestamp: 1,
  blockNumber: 0,
  configHash: Hash256.random(),
  discovery: DISCOVERY_RESULT,
}

const mockProject: DiscoveryOutput = {
  name: PROJECT_A,
  timestamp: 1,
  configHash: Hash256.random(),
  entries: COMMITTED,
  abis: {},
  usedTemplates: {},
  modelledAgainst: {},
  usedBlockNumbers: {},
}

function mockContract(name: string, address: EthereumAddress): EntryParameters {
  return {
    type: 'Contract',
    name,
    address: ChainSpecificAddress.from('eth', address),
    values: {
      $immutable: true,
    },
  }
}

function mockConfig(name: string): ConfigRegistry {
  return new ConfigRegistry({ name, initialAddresses: [] })
}
