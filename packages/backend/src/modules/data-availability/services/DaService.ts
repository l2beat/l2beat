import type { DataAvailabilityRecord } from '@l2beat/database'
import { type DaBlob, UpsertMap } from '@l2beat/shared'
import { assert, UnixTime } from '@l2beat/shared-pure'
import type { BlockDaIndexedConfig } from '../../../config/Config'
import { matchesEthereumConfig } from './matchEthereumConfigs'

export class DaService {
  generateRecords(
    blobs: DaBlob[],
    previousRecords: DataAvailabilityRecord[],
    configurations: BlockDaIndexedConfig[],
  ): { records: DataAvailabilityRecord[]; latestTimestamp: number } {
    const lastBlob = blobs.at(-1)
    assert(lastBlob, 'No blobs provided')

    const { byInbox, anyInbox } = indexConfigurations(configurations)
    const records = [...previousRecords]
    const byConfig = new UpsertMap<string, DataAvailabilityRecord[]>()
    for (const record of records) {
      byConfig.getOrInsert(record.configurationId, []).push(record)
    }

    for (const blob of blobs) {
      const candidates = byInbox.get(blob.inbox.toLowerCase()) ?? anyInbox
      const timestamp = UnixTime.toStartOf(blob.blockTimestamp, 'hour')
      for (const config of candidates) {
        if (!matchesConfiguration(blob, config)) continue

        const { projectId, configurationId } = config
        const hourly = byConfig.getOrInsertComputed(configurationId, () => [])
        const existing = hourly.find(
          (r) =>
            r.timestamp === timestamp &&
            r.daLayer === blob.daLayer &&
            r.projectId === projectId,
        )
        if (existing) {
          existing.totalSize += blob.size
        } else {
          const record = {
            timestamp,
            daLayer: blob.daLayer,
            projectId,
            configurationId,
            totalSize: blob.size,
          }
          hourly.push(record)
          records.push(record)
        }
      }
    }

    return { records, latestTimestamp: lastBlob.blockTimestamp }
  }
}

function indexConfigurations(configurations: BlockDaIndexedConfig[]) {
  const byInbox = new UpsertMap<string, BlockDaIndexedConfig[]>()
  const anyInbox: BlockDaIndexedConfig[] = []
  for (const config of configurations) {
    // A topic alone can claim a blob. Keep these candidates in configuration
    // order for both existing inboxes and inboxes first seen later.
    if (config.type === 'baseLayer' || config.topics?.length) {
      anyInbox.push(config)
      for (const candidates of byInbox.values()) {
        candidates.push(config)
      }
    } else {
      const inbox = config.inbox.toLowerCase()
      byInbox.getOrInsertComputed(inbox, () => [...anyInbox]).push(config)
    }
  }
  return { byInbox, anyInbox }
}

function matchesConfiguration(blob: DaBlob, config: BlockDaIndexedConfig) {
  return config.type === 'baseLayer'
    ? blob.daLayer === config.daLayer
    : matchesEthereumConfig(config, blob.blockNumber, blob)
}
