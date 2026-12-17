import { expect } from 'earl'
import { NO_VALUE, readParquet } from './readParquet'
import { StakalyticsDataError } from './StakalyticsClient'
import {
  epochOf,
  STAKE,
  STAKE_OUT_OF_ORDER,
  STAKE_SNAPPY,
} from './test/fixtures'

const options = { name: 'stake.parquet', maxUnpackedBytes: 1024 * 1024 }

describe(readParquet.name, () => {
  it('reads the columns asked for, across row groups and ZSTD pages', async () => {
    const { rows, columns } = await readParquet(
      STAKE,
      ['validator_index', 'effective_balance_eth'],
      options,
    )

    expect(rows).toEqual(8)
    expect([...columns.validator_index]).toEqual([0, 1, 2, 2, 3, 4, 5, 6])
    expect([...columns.effective_balance_eth]).toEqual([
      200, 200, 100, 200, 200, 100, 100, 200,
    ])
  })

  it('reads a row without a value in a column that may be empty', async () => {
    const { columns } = await readParquet(STAKE, ['to_epoch'], {
      ...options,
      nullable: ['to_epoch'],
    })

    expect([...columns.to_epoch]).toEqual([
      NO_VALUE,
      NO_VALUE,
      epochOf(5),
      NO_VALUE,
      NO_VALUE,
      NO_VALUE,
      NO_VALUE,
      epochOf(3),
    ])
  })

  it('reads a column that is empty in every row', async () => {
    const { columns } = await readParquet(STAKE_OUT_OF_ORDER, ['to_epoch'], {
      ...options,
      nullable: ['to_epoch'],
    })

    expect([...columns.to_epoch]).toEqual([NO_VALUE, NO_VALUE])
  })

  it('reads a view into a larger buffer', async () => {
    const padded = Buffer.concat([Buffer.alloc(7), STAKE, Buffer.alloc(5)])

    const { rows } = await readParquet(
      padded.subarray(7, 7 + STAKE.length),
      ['validator_index'],
      options,
    )

    expect(rows).toEqual(8)
  })

  it('throws a data error on a row without a value in another column', async () => {
    const unhandled: unknown[] = []
    const onUnhandled = (reason: unknown) => unhandled.push(reason)
    process.on('unhandledRejection', onUnhandled)
    try {
      await expect(readParquet(STAKE, ['to_epoch'], options)).toBeRejectedWith(
        StakalyticsDataError,
        'Stakalytics file is unreadable',
      )
      // The library does not wait for what reads a chunk.
      await new Promise((resolve) => setImmediate(resolve))
    } finally {
      process.off('unhandledRejection', onUnhandled)
    }

    expect(unhandled).toEqual([])
  })

  it('throws a data error on pages packed with another codec', async () => {
    await expect(
      readParquet(STAKE_SNAPPY, ['validator_index'], options),
    ).toBeRejectedWith(StakalyticsDataError, 'Stakalytics file is unreadable')
  })

  it('throws a data error on a file without a column', async () => {
    await expect(readParquet(STAKE, ['node_id'], options)).toBeRejectedWith(
      StakalyticsDataError,
      'Stakalytics file is unreadable',
    )
  })

  it('throws a data error on a file that unpacks to too much', async () => {
    await expect(
      readParquet(STAKE, ['validator_index', 'from_epoch'], {
        ...options,
        maxUnpackedBytes: 64,
      }),
    ).toBeRejectedWith(StakalyticsDataError, 'Stakalytics file is unreadable')
  })

  it('throws a data error on a file that is not Parquet', async () => {
    await expect(
      readParquet(Buffer.from('<html>Not found</html>'), ['epoch'], options),
    ).toBeRejectedWith(StakalyticsDataError, 'Stakalytics file is unreadable')
  })
})
