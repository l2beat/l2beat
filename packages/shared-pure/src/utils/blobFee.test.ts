import { expect } from 'earl'
import { blobFeeEth, GAS_PER_BLOB } from './blobFee.js'

describe(blobFeeEth.name, () => {
  it('prices the blob gas of the blobs', () => {
    const oneEthPerBlob = 10n ** 18n / BigInt(GAS_PER_BLOB)
    expect(blobFeeEth(3n * oneEthPerBlob)).toBeCloseTo(3, 9)
  })

  it('keeps a blob at the 1 wei floor apart from zero', () => {
    expect(blobFeeEth(1n)).toBeGreaterThan(0)
  })
})
