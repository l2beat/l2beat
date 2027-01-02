import { UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn } from 'earl'
import { shareBlockLookups } from './shareBlockLookups'

describe(shareBlockLookups.name, () => {
  it('looks a timestamp up once for every caller', async () => {
    const lookup = mockFn().resolvesTo(100)
    const finder = shareBlockLookups(
      { getBlockNumberAtOrBefore: lookup },
      nothingStored,
    )

    const blocks = await Promise.all([
      finder.getBlockNumberAtOrBefore(UnixTime(3600)),
      finder.getBlockNumberAtOrBefore(UnixTime(3600)),
    ])

    expect(blocks).toEqual([100, 100])
    expect(lookup).toHaveBeenCalledTimes(1)
  })

  it('asks again after a failed lookup', async () => {
    const lookup = mockFn()
      .rejectsWithOnce(new Error('RPC down'))
      .resolvesTo(100)
    const finder = shareBlockLookups(
      { getBlockNumberAtOrBefore: lookup },
      nothingStored,
    )

    await expect(
      finder.getBlockNumberAtOrBefore(UnixTime(3600)),
    ).toBeRejectedWith('RPC down')
    expect(await finder.getBlockNumberAtOrBefore(UnixTime(3600))).toEqual(100)
    expect(lookup).toHaveBeenCalledTimes(2)
  })

  // Two projects backfill the same hours: the stored blocks are read once, and
  // only the hour they lack is searched for.
  it('searches only for the hours without a stored block', async () => {
    const lookup = mockFn().resolvesTo(300)
    const readStored = mockFn().resolvesTo(new Map([[UnixTime(3600), 100]]))
    const finder = shareBlockLookups(
      { getBlockNumberAtOrBefore: lookup },
      readStored,
    )

    for (const _project of ['a', 'b']) {
      finder.reuseStoredBlocks(UnixTime(3600), UnixTime(7200))
      expect(await finder.getBlockNumberAtOrBefore(UnixTime(3600))).toEqual(100)
      expect(await finder.getBlockNumberAtOrBefore(UnixTime(7200))).toEqual(300)
    }

    expect(readStored).toHaveBeenOnlyCalledWith(UnixTime(3600), UnixTime(7200))
    expect(lookup).toHaveBeenOnlyCalledWith(UnixTime(7200))
  })

  // Projects wiped together search for the same hours, which must cost no more
  // than one search each: hours already looked up are not read again.
  it('reads no stored blocks for hours already looked up', async () => {
    const readStored = mockFn().resolvesTo(new Map())
    const finder = shareBlockLookups(
      { getBlockNumberAtOrBefore: mockFn().resolvesTo(100) },
      readStored,
    )
    await finder.getBlockNumberAtOrBefore(UnixTime(3600))

    finder.reuseStoredBlocks(UnixTime(3600), UnixTime(3600))

    expect(readStored).not.toHaveBeenCalled()
  })
})

const nothingStored = async () => new Map<UnixTime, number>()
