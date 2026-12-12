import { randomUUID } from 'node:crypto'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import { LiveChainHeadRepository } from './LiveChainHeadRepository'

describeDatabase(LiveChainHeadRepository.name, (db) => {
  it('allows one creator and rolls back a failed branch switch', async () => {
    const chain = randomUUID()
    const head = {
      chain,
      revision: randomUUID(),
      number: 10,
      hash: 'a',
      parentHash: 'parent',
      timestamp: UnixTime.now(),
    }
    const next = { ...head, revision: randomUUID(), hash: 'b' }
    await db.liveChainHead.insert(head)
    await expect(db.liveChainHead.insert(next)).toBeRejected()
    await expect(
      db.transaction(async () => {
        expect(await db.liveChainHead.find(chain, true)).toEqual(head)
        await db.liveChainHead.update(next)
        throw new Error('rollback')
      }),
    ).toBeRejectedWith('rollback')
    expect(await db.liveChainHead.find(chain)).toEqual(head)
    await db.liveChainHead.update(next)
    expect(await db.liveChainHead.find(chain)).toEqual(next)
  })
})
