import type { DataAvailabilityRecord } from '@l2beat/database'
import type { EthereumBlob } from '@l2beat/shared'
import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { BlockDaIndexedConfig } from '../../../config/Config'
import { DaService } from './DaService'

describe(DaService.name, () => {
  const service = new DaService()

  describe(DaService.prototype.generateRecords.name, () => {
    it('should match ethereum blobs', async () => {
      const TIME = UnixTime.now()

      const mockBlobs = [
        // blob matching project-ethereum-1
        {
          type: 'ethereum',
          daLayer: 'ethereum',
          inbox: 'ethereum-1-inbox',
          sequencer: 'ethereum-1-seq1',
          topics: [],
          blockTimestamp: TIME,
          blockNumber: 1,
          size: BigInt(100),
        } as EthereumBlob,
        // blob matching project-ethereum-1
        {
          type: 'ethereum',
          daLayer: 'ethereum',
          inbox: 'ethereum-1-inbox',
          sequencer: 'ethereum-1-seq1',
          topics: [],
          blockTimestamp: TIME,
          blockNumber: 1,
          size: BigInt(200),
        } as EthereumBlob,
        // blob matching project-ethereum-1 by topic
        {
          type: 'ethereum',
          daLayer: 'ethereum',
          inbox: 'ethereum-1-inbox',
          sequencer: 'ethereum-1-seq1',
          topics: ['0x1234'],
          blockTimestamp: TIME,
          blockNumber: 1,
          size: BigInt(100),
        } as EthereumBlob,
        // blob matching project-ethereum-2
        {
          type: 'ethereum',
          daLayer: 'ethereum',
          inbox: 'ethereum-2-inbox',
          sequencer: 'any',
          topics: [],
          blockTimestamp: TIME,
          blockNumber: 1,
          size: BigInt(300),
        } as EthereumBlob,
        // blob not matching any project
        {
          type: 'ethereum',
          daLayer: 'ethereum',
          inbox: 'any',
          sequencer: 'any',
          topics: [],
          size: BigInt(400),
          blockTimestamp: TIME,
          blockNumber: 1,
        } as EthereumBlob,
      ]

      const mockRecords: DataAvailabilityRecord[] = []

      const result = service.generateRecords(
        mockBlobs,
        mockRecords,
        MOCK_ETHEREUM_CONFIGS,
      )

      expect(result).toEqual({
        records: [
          {
            configurationId: 'eth-1',
            projectId: 'ethereum',
            daLayer: 'ethereum',
            timestamp: UnixTime.toStartOf(TIME, 'hour'),
            totalSize: 1100n,
          },
          {
            configurationId: 'eth-2',
            projectId: 'project-ethereum-1',
            daLayer: 'ethereum',
            timestamp: UnixTime.toStartOf(TIME, 'hour'),
            totalSize: 400n,
          },
          {
            configurationId: 'eth-3',
            projectId: 'project-ethereum-2',
            daLayer: 'ethereum',
            timestamp: UnixTime.toStartOf(TIME, 'hour'),
            totalSize: 300n,
          },
        ],
        latestTimestamp: TIME,
      })
    })

    it('keeps topic matches in order across known and unknown inboxes', () => {
      const [base, byTopic, byInbox] = MOCK_ETHEREUM_CONFIGS
      const blob: EthereumBlob = {
        type: 'ethereum',
        daLayer: 'ethereum',
        inbox: 'ETHEREUM-2-INBOX',
        sequencer: 'any',
        topics: ['0x1234'],
        blockTimestamp: 3600,
        blockNumber: 1,
        size: 100n,
      }

      const { records } = service.generateRecords(
        [blob, { ...blob, inbox: 'unknown', size: 200n }],
        [],
        [base, byInbox, byTopic],
      )

      expect(records.map((r) => [r.configurationId, r.totalSize])).toEqual([
        ['eth-1', 300n],
        ['eth-3', 100n],
        ['eth-2', 300n],
      ])
    })

    it('checks the block and sequencer for each blob sharing an inbox', () => {
      const blob: EthereumBlob = {
        type: 'ethereum',
        daLayer: 'ethereum',
        inbox: 'shared',
        sequencer: 'first',
        topics: [],
        blockTimestamp: 3600,
        blockNumber: 1,
        size: 100n,
      }
      const config = {
        type: 'ethereum' as const,
        daLayer: ProjectId('ethereum'),
        projectId: ProjectId('project'),
        inbox: 'Shared',
        sinceBlock: 1,
        sequencers: ['first'],
      }

      const { records } = service.generateRecords(
        [
          blob,
          { ...blob, blockNumber: 2, size: 200n },
          { ...blob, blockNumber: 2, sequencer: 'other', size: 400n },
        ],
        [],
        [
          { ...config, configurationId: 'old', untilBlock: 1 },
          { ...config, configurationId: 'new', sinceBlock: 2 },
        ],
      )

      expect(records.map((r) => [r.configurationId, r.totalSize])).toEqual([
        ['old', 100n],
        ['new', 200n],
      ])
    })

    it('should aggregate per hour and merge with existing records', async () => {
      const TIME = UnixTime.now()

      const mockBlobs = [
        // blob matching project-ethereum-1 on current hour
        {
          type: 'ethereum',
          daLayer: 'ethereum',
          inbox: 'ethereum-1-inbox',
          sequencer: 'ethereum-1-seq1',
          topics: [],
          blockTimestamp: TIME,
          blockNumber: 1,
          size: BigInt(100),
        } as EthereumBlob,
        // blob matching project-ethereum-1 on current hour
        {
          type: 'ethereum',
          daLayer: 'ethereum',
          inbox: 'ethereum-1-inbox',
          sequencer: 'ethereum-1-seq1',
          topics: [],
          blockTimestamp: TIME,
          blockNumber: 1,
          size: BigInt(200),
        } as EthereumBlob,
        // blob matching project-ethereum-1 on previous hour
        {
          type: 'ethereum',
          daLayer: 'ethereum',
          inbox: 'ethereum-1-inbox',
          sequencer: 'ethereum-1-seq1',
          topics: [],
          blockTimestamp: TIME - 1 * UnixTime.HOUR,
          blockNumber: 1,
          size: BigInt(300),
        } as EthereumBlob,
        // blob matching project-ethereum-1 on next hour
        {
          type: 'ethereum',
          daLayer: 'ethereum',
          inbox: 'ethereum-1-inbox',
          sequencer: 'ethereum-1-seq1',
          topics: [],
          blockTimestamp: TIME + 1 * UnixTime.HOUR,
          blockNumber: 1,
          size: BigInt(400),
        } as EthereumBlob,
      ]

      const mockRecords: DataAvailabilityRecord[] = [
        // ethereum record for previous hour
        {
          configurationId: 'eth-1',
          projectId: 'ethereum',
          daLayer: 'ethereum',
          timestamp: UnixTime.toStartOf(TIME, 'hour') - 1 * UnixTime.HOUR,
          totalSize: 10000n,
        },
        // project record for previous hour
        {
          configurationId: 'eth-2',
          projectId: 'project-ethereum-1',
          daLayer: 'ethereum',
          timestamp: UnixTime.toStartOf(TIME, 'hour') - 1 * UnixTime.HOUR,
          totalSize: 1000n,
        },
        // ethereum record for current hour
        {
          configurationId: 'eth-1',
          projectId: 'ethereum',
          daLayer: 'ethereum',
          timestamp: UnixTime.toStartOf(TIME, 'hour'),
          totalSize: 10000n,
        },
        // project record for current hour
        {
          configurationId: 'eth-2',
          projectId: 'project-ethereum-1',
          daLayer: 'ethereum',
          timestamp: UnixTime.toStartOf(TIME, 'hour'),
          totalSize: 1000n,
        },
      ]

      const result = service.generateRecords(
        mockBlobs,
        mockRecords,
        MOCK_ETHEREUM_CONFIGS,
      )

      expect(result).toEqual({
        records: [
          {
            configurationId: 'eth-1',
            projectId: 'ethereum',
            daLayer: 'ethereum',
            timestamp: UnixTime.toStartOf(TIME, 'hour') - 1 * UnixTime.HOUR,
            totalSize: 10300n, // 10 000 + 300
          },
          {
            configurationId: 'eth-2',
            projectId: 'project-ethereum-1',
            daLayer: 'ethereum',
            timestamp: UnixTime.toStartOf(TIME, 'hour') - 1 * UnixTime.HOUR,
            totalSize: 1300n, // 1 000 + 300
          },
          {
            configurationId: 'eth-1',
            projectId: 'ethereum',
            daLayer: 'ethereum',
            timestamp: UnixTime.toStartOf(TIME, 'hour'),
            totalSize: 10300n, // 10 000 + 100 + 200
          },
          {
            configurationId: 'eth-2',
            projectId: 'project-ethereum-1',
            daLayer: 'ethereum',
            timestamp: UnixTime.toStartOf(TIME, 'hour'),
            totalSize: 1300n, // 1 000 + 100 + 200
          },
          {
            configurationId: 'eth-1',
            projectId: 'ethereum',
            daLayer: 'ethereum',
            timestamp: UnixTime.toStartOf(TIME, 'hour') + 1 * UnixTime.HOUR,
            totalSize: 400n,
          },
          {
            configurationId: 'eth-2',
            projectId: 'project-ethereum-1',
            daLayer: 'ethereum',
            timestamp: UnixTime.toStartOf(TIME, 'hour') + 1 * UnixTime.HOUR,
            totalSize: 400n,
          },
        ],
        latestTimestamp: TIME + 1 * UnixTime.HOUR,
      })
    })
  })
})

const MOCK_ETHEREUM_CONFIGS: BlockDaIndexedConfig[] = [
  {
    configurationId: 'eth-1',
    type: 'baseLayer' as const,
    daLayer: ProjectId('ethereum'),
    projectId: ProjectId('ethereum'),
    sinceBlock: 0,
  },
  {
    configurationId: 'eth-2',
    type: 'ethereum' as const,
    daLayer: ProjectId('ethereum'),
    projectId: ProjectId('project-ethereum-1'),
    inbox: 'ethereum-1-inbox',
    sequencers: ['Ethereum-1-seq1', 'ethereum-1-seq1'],
    sinceBlock: 0,
    topics: ['0x1234', '0x5678'],
  },
  {
    configurationId: 'eth-3',
    type: 'ethereum' as const,
    daLayer: ProjectId('ethereum'),
    projectId: ProjectId('project-ethereum-2'),
    inbox: 'Ethereum-2-inbox',
    sequencers: [],
    sinceBlock: 0,
  },
]
