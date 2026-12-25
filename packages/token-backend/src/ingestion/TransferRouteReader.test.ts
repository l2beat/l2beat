import type { Database, InteropTokenRouteRecord } from '@l2beat/database'
import { expect, mockObject } from 'earl'
import { TransferRouteReader } from './TransferRouteReader'

describe(TransferRouteReader.name, () => {
  // Why: ingestion decisions and the queue pages rely on these routes being the
  // ones a full read would return, counts included.
  // How: a fake transfer table that inserts, commits late and deletes at
  // random. After every step the read is compared with a full aggregation.
  it('returns the routes of a full read while transfers change', async () => {
    const random = seededRandom(1)
    const table = new FakeTransfers()
    let fullReads = 0

    const reader = new TransferRouteReader(table.db, () => 0)
    for (let i = 0; i < 2_000; i++) {
      const action = random()
      if (action < 0.1) table.startInsert(`plugin${i % 3}`, random)
      if (action > 0.2) table.commitInserts()
      if (action > 0.4) table.insert(`plugin${i % 3}`, random)
      if (action > 0.95) table.deleteOldest()

      const { index, isFullRead } = await reader.read()
      if (isFullRead) fullReads++
      const all = await new TransferRouteReader(table.db, () => 0).read()
      expect(sorted(index.findInvolving(TOKEN))).toEqual(
        sorted(all.index.findInvolving(TOKEN)),
      )
    }
    expect(fullReads).toBeGreaterThan(50)
    expect(fullReads).toBeLessThan(300)
  })

  it('reads fully again after an hour', async () => {
    let nowMs = 0
    const table = new FakeTransfers()
    table.insert('plugin', () => 0)
    const reader = new TransferRouteReader(table.db, () => nowMs)

    expect((await reader.read()).isFullRead).toEqual(true)
    nowMs = 60 * 60_000 - 1
    expect((await reader.read()).isFullRead).toEqual(false)
    nowMs = 60 * 60_000
    expect((await reader.read()).isFullRead).toEqual(true)
  })

  // Why: a replica cannot report writers or deletions, so nothing is reusable.
  it('always reads fully when the database cannot tell what changed', async () => {
    const table = new FakeTransfers()
    table.isReplica = true
    table.insert('plugin', () => 0)
    const reader = new TransferRouteReader(table.db, () => 0)

    expect((await reader.read()).isFullRead).toEqual(true)
    expect((await reader.read()).isFullRead).toEqual(true)
  })
})

const TOKEN = { chain: 'ethereum', address: `0x${'a'.repeat(40)}` }

interface Row {
  serialId: number
  plugin: string
  id: string
  hashes: number
}

class FakeTransfers {
  isReplica = false
  private rows: Row[] = []
  private uncommitted: Row[] = []
  private lastSerialId = 0
  private deletedCount = 0

  readonly db = mockObject<Database>({
    interopTransfer: mockObject<Database['interopTransfer']>({
      getReadMark: async () => ({
        settledSerialId:
          this.isReplica || this.uncommitted.length > 0 || !this.rows.length
            ? undefined
            : String(Math.max(...this.rows.map((r) => r.serialId))),
        deletedCount: this.isReplica ? undefined : String(this.deletedCount),
      }),
      getTokenRoutes: async (range) =>
        aggregate(
          this.rows.filter(
            (r) =>
              r.serialId > Number(range?.afterSerialId ?? 0) &&
              r.serialId <=
                Number(range?.upToSerialId ?? Number.POSITIVE_INFINITY),
          ),
        ),
    }),
  })

  insert(plugin: string, random: () => number) {
    this.rows.push(this.create(plugin, random))
  }

  startInsert(plugin: string, random: () => number) {
    this.uncommitted.push(this.create(plugin, random))
  }

  commitInserts() {
    this.rows.push(...this.uncommitted.splice(0))
  }

  deleteOldest() {
    this.deletedCount += this.rows.splice(0, 20).length
  }

  private create(plugin: string, random: () => number): Row {
    return {
      serialId: ++this.lastSerialId,
      plugin,
      id: random().toString(36),
      hashes: Math.floor(random() * 3),
    }
  }
}

function aggregate(rows: Row[]): InteropTokenRouteRecord[] {
  return Array.from(new Set(rows.map((r) => r.plugin)), (plugin) => {
    const group = rows
      .filter((r) => r.plugin === plugin)
      .sort((a, b) => b.hashes - a.hashes || (a.id < b.id ? 1 : -1))
    const sample = group[0] as Row
    return {
      plugin,
      srcChain: TOKEN.chain,
      srcTokenAddress: TOKEN.address,
      dstChain: 'base',
      dstTokenAddress: undefined,
      bridgeType: 'lockAndMint',
      srcWasBurned: undefined,
      dstWasMinted: undefined,
      transferCount: group.length,
      sampleTransferId: sample.id,
      sampleSrcTxHash: sample.hashes > 0 ? '0xsrc' : undefined,
      sampleDstTxHash: sample.hashes > 1 ? '0xdst' : undefined,
    }
  })
}

function sorted<T extends { plugin: string }>(matches: T[]): T[] {
  return [...matches].sort((a, b) => a.plugin.localeCompare(b.plugin))
}

function seededRandom(seed: number) {
  let state = seed
  return () => {
    state = (state * 48271) % 2147483647
    return state / 2147483647
  }
}
