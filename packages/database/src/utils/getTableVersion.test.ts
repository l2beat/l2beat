import { expect } from 'earl'
import { describeTokenDatabase } from '../test/tokenDatabase'
import { getTableVersion } from './getTableVersion'

// Why: a version that misses a change leaves interop matching on stale tokens
// until the next change. How: real Postgres, because it computes the version.
describeTokenDatabase(getTableVersion.name, (db) => {
  beforeEach(async () => {
    await clear()
    await db.chain.insert({
      name: 'ethereum',
      chainId: 1,
      explorerUrl: null,
      aliases: null,
      apis: null,
    })
  })

  afterEach(clear)

  async function clear() {
    await db.deployedToken.deleteAll()
    await db.abstractToken.deleteAll()
    await db.chain.deleteAll()
  }

  it('changes on every deployed token insert, update and delete', async () => {
    const read = () => db.deployedToken.getVersion()
    const versions = [await read()]

    await db.deployedToken.insert(deployedToken('0x01'))
    versions.push(await read())
    await db.deployedToken.insert(deployedToken('0x02'))
    versions.push(await read())
    await db.deployedToken.updateByChainAndAddress(deployedToken('0x01'), {
      symbol: 'NEW',
    })
    versions.push(await read())
    await db.deployedToken.deleteByPrimaryKey(deployedToken('0x01'))
    versions.push(await read())

    expect(new Set(versions).size).toEqual(versions.length)
    expect(await read()).toEqual(versions.at(-1)!)
  })

  it('changes on every abstract token insert, update and delete', async () => {
    const read = () => db.abstractToken.getVersion()
    const versions = [await read()]

    await db.abstractToken.insert(abstractToken('TK0001'))
    versions.push(await read())
    await db.abstractToken.updateById('TK0001', { isPriceUnreliable: true })
    versions.push(await read())
    await db.abstractToken.insert(abstractToken('TK0002'))
    versions.push(await read())
    await db.abstractToken.deleteById('TK0001')
    versions.push(await read())

    expect(new Set(versions).size).toEqual(versions.length)
    expect(await read()).toEqual(versions.at(-1)!)
  })

  it('changes when tokens trade values in one transaction', async () => {
    // Why: moving assignments between tokens keeps every column's set of
    // values, which a sum of per-column hashes cannot tell apart. How: many
    // pairs, because such a sum still differs by overflow for some of them.
    const pairs = Array.from({ length: 10 }, (_, i) => [`0xa${i}`, `0xb${i}`])
    await db.abstractToken.insert(abstractToken('TK0001'))
    for (const [from, to] of pairs) {
      await db.deployedToken.insert({
        ...deployedToken(from!),
        abstractTokenId: 'TK0001',
      })
      await db.deployedToken.insert(deployedToken(to!))
    }
    let version = await db.deployedToken.getVersion()

    for (const [from, to] of pairs) {
      await db.transaction(async () => {
        await db.deployedToken.updateByChainAndAddress(deployedToken(from!), {
          abstractTokenId: null,
        })
        await db.deployedToken.updateByChainAndAddress(deployedToken(to!), {
          abstractTokenId: 'TK0001',
        })
      })
      const next = await db.deployedToken.getVersion()
      expect(next).not.toEqual(version)
      version = next
    }
  })

  it('stays the same when the same rows are written again', async () => {
    // Why: after a dump and restore or a failover, new transaction ids must
    // neither force a download nor hide a change. How: rewriting equal rows
    // gives them new ids, as a restore does.
    await db.deployedToken.insert(deployedToken('0x01'))
    const version = await db.deployedToken.getVersion()

    await db.deployedToken.deleteAll()
    await db.deployedToken.insert(deployedToken('0x01'))

    expect(await db.deployedToken.getVersion()).toEqual(version)
  })

  it('changes when an older transaction commits after a newer one', async () => {
    // The highest history id stays the same here, so it would miss the late
    // commit.
    await db.deployedToken.insert(deployedToken('0x01'))
    await db.deployedToken.insert(deployedToken('0x02'))

    let commitOlder = () => {}
    let older = Promise.resolve()
    await new Promise<void>((olderHasWritten) => {
      older = db.transaction(async () => {
        await db.deployedToken.updateByChainAndAddress(deployedToken('0x01'), {
          symbol: 'OLDER',
        })
        await new Promise<void>((resolve) => {
          commitOlder = resolve
          olderHasWritten()
        })
      })
    })
    await db.deployedToken.updateByChainAndAddress(deployedToken('0x02'), {
      symbol: 'NEWER',
    })
    const beforeCommit = await db.deployedToken.getVersion()

    commitOlder()
    await older

    expect(await db.deployedToken.getVersion()).not.toEqual(beforeCommit)
  })
})

function deployedToken(address: string) {
  return {
    chain: 'ethereum',
    address,
    abstractTokenId: null,
    symbol: 'TOKEN',
    decimals: 18,
    deploymentTimestamp: 0,
    comment: null,
    metadata: null,
  }
}

function abstractToken(id: string) {
  return {
    id,
    issuer: null,
    symbol: id,
    category: null,
    iconUrl: null,
    coingeckoId: null,
    coingeckoListingTimestamp: null,
    additionalCoingeckoEntries: null,
    comment: null,
    reviewed: false,
    isPriceUnreliable: false,
  }
}
