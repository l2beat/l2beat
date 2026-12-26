import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import { TokenMetadataRepository } from './TokenMetadataRepository'

describeDatabase(TokenMetadataRepository.name, (db) => {
  const repository = db.tvsTokenMetadata

  describe(TokenMetadataRepository.prototype.insertMany.name, () => {
    it('inserts new records', async () => {
      const records = [
        {
          projectId: 'a',
          tokenId: 'a-ETH',
          source: 'canonical' as const,
          category: 'ether' as const,
          isAssociated: true,
        },
        {
          projectId: 'b',
          tokenId: 'b-USDC',
          source: 'external' as const,
          category: 'other' as const,
          isAssociated: false,
        },
      ]

      const inserted = await repository.insertMany(records)
      expect(inserted).toEqual(2)

      const result = await repository.getAll()
      expect(result).toEqualUnsorted(records)
    })

    it('handles empty array', async () => {
      const inserted = await repository.insertMany([])
      expect(inserted).toEqual(0)
    })
  })

  // Why: the website keeps sums that depend on the category and isAssociated
  // of each token for as long as the version is the same.
  describe(TokenMetadataRepository.prototype.getVersion.name, () => {
    it('changes only when the records are replaced', async () => {
      const token = {
        projectId: 'a',
        tokenId: 'a-ETH',
        source: 'canonical' as const,
        category: 'ether' as const,
        isAssociated: true,
      }
      await repository.insertMany([token])
      const before = await repository.getVersion()
      expect(await repository.getVersion()).toEqual(before)

      await db.transaction(async () => {
        await repository.deleteAll()
        await repository.insertMany([{ ...token, isAssociated: false }])
      })

      expect(await repository.getVersion()).not.toEqual(before)
    })

    it('returns undefined without records', async () => {
      expect(await repository.getVersion()).toEqual(undefined)
    })
  })

  afterEach(async () => {
    await repository.deleteAll()
  })
})
