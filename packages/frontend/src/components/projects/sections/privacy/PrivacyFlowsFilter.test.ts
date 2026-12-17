import { expect } from 'earl'
import { getFilteredBucketIds } from './PrivacyFlowsFilter'

describe(getFilteredBucketIds.name, () => {
  const assets = [
    {
      symbol: 'ETH',
      buckets: [
        { id: 'eth-1', label: 'ETH 1' },
        { id: 'eth-10', label: 'ETH 10' },
      ],
    },
    { symbol: 'DAI', buckets: [{ id: 'dai-100', label: 'DAI 100' }] },
  ]

  it('charts every bucket for all assets', () => {
    expect(getFilteredBucketIds(assets, 'all')).toEqual(undefined)
  })

  it('charts the buckets of one asset', () => {
    expect(getFilteredBucketIds(assets, 'asset:ETH')).toEqual([
      'eth-1',
      'eth-10',
    ])
  })

  it('charts one bucket', () => {
    expect(getFilteredBucketIds(assets, 'bucket:eth-10')).toEqual(['eth-10'])
  })
})
