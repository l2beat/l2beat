import type { Database } from '@l2beat/database'
import { ProjectId } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { mockDatabase } from '../../../test/database'
import { RpcShare } from './RpcShare'

describe(RpcShare.name, () => {
  const limit = { queueLength: 0, effectiveCallsPerMinute: 240 }
  const sync = { blockTarget: 100, blockSyncedUntil: 100 }
  let time: number
  let sleeps: number[]
  let onSleep: () => void
  let onQuery: () => void
  let share: RpcShare

  beforeEach(() => {
    limit.queueLength = 0
    limit.effectiveCallsPerMinute = 240
    sync.blockSyncedUntil = 100
    time = 0
    sleeps = []
    onSleep = () => {}
    onQuery = () => {}
    share = new RpcShare({
      db: mockDatabase({
        syncMetadata: mockObject<Database['syncMetadata']>({
          getByFeatureAndId: async () => {
            onQuery()
            return {
              feature: 'activity',
              id: 'base',
              target: 0,
              syncedUntil: 0,
              ...sync,
            }
          },
        }),
      }),
      projectId: ProjectId('base'),
      rpc: { getRateLimit: () => ({ ...limit }) },
      now: () => time,
      sleep: async (ms) => {
        sleeps.push(ms)
        time += ms
        onSleep()
      },
    })
  })

  it('spaces requests at a quarter of the rate', async () => {
    await share.take()
    await share.take()
    await share.take()
    expect(sleeps).toEqual([1000, 1000])
  })

  it('waits while live calls are queued', async () => {
    limit.queueLength = 3
    onSleep = () => limit.queueLength--
    await share.take()
    expect(sleeps).toEqual([1000, 1000, 1000])
  })

  it('waits while live indexing is behind its target', async () => {
    sync.blockSyncedUntil = 98
    onSleep = () => sync.blockSyncedUntil++
    await share.take()
    expect(sleeps).toEqual([1000, 1000])
  })

  it('pauses five minutes after a rate cut, then follows the lower rate', async () => {
    await share.take()
    limit.effectiveCallsPerMinute = 120
    await share.take()
    await share.take()
    expect(sleeps).toEqual([1000, 5 * 60_000, 2000])
  })

  it('sees a rate cut and queued calls that arrive during its query', async () => {
    await share.take()
    onQuery = () => {
      limit.effectiveCallsPerMinute = 120
      limit.queueLength = 1
      onQuery = () => {}
    }
    onSleep = () => {
      limit.queueLength = 0
    }
    await share.take()
    expect(sleeps).toEqual([1000, 5 * 60_000])
  })

  it('refuses an RPC that reports no rate limit', async () => {
    limit.effectiveCallsPerMinute = 0
    await expect(share.take()).toBeRejectedWith('RPC rate limit unavailable')
  })
})
