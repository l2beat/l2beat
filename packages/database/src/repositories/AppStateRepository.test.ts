import { expect } from 'earl'
import { describeDatabase } from '../test/database'
import { AppStateRepository } from './AppStateRepository'

describeDatabase(AppStateRepository.name, (db) => {
  const repository = db.appState

  beforeEach(async () => {
    await repository.deleteAll()
  })

  describe(AppStateRepository.prototype.insert.name, () => {

    it('updates an existing value', async () => {
      await repository.insert({
        key: 'interopAggregatesTimestampOverride',
        value: 1234,
        updatedBy: 'test',
      })
      await repository.insert({
        key: 'interopAggregatesTimestampOverride',
        value: 5678,
        updatedBy: 'test-2',
      })

      const result = await repository.findByKey(
        'interopAggregatesTimestampOverride',
      )

      expect(result).toEqual({
        key: 'interopAggregatesTimestampOverride',
        value: 5678,
        updatedAt: expect.a(Number),
        updatedBy: 'test-2',
      })
    })
  })

  describe(AppStateRepository.prototype.deleteByKey.name, () => {
    it('deletes a previously set value', async () => {
      await repository.insert({
        key: 'interopAggregatesTimestampOverride',
        value: 1234,
        updatedBy: 'test',
      })

      await repository.deleteByKey('interopAggregatesTimestampOverride')

      const result = await repository.findByKey(
        'interopAggregatesTimestampOverride',
      )

      expect(result).toEqual(undefined)
    })
  })

  describe(AppStateRepository.prototype.deleteAll.name, () => {
    it('deletes a previously set value', async () => {
      await repository.insert({
        key: 'interopAggregatesTimestampOverride',
        value: 1234,
        updatedBy: 'test',
      })

      await repository.deleteAll()

      const result = await repository.findByKey(
        'interopAggregatesTimestampOverride',
      )

      expect(result).toEqual(undefined)
    })
  })
})
