import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { isAlias, isBurnAddress, isZeroAddress } from './addressClassification'

describe('addressClassification', () => {
  it('detects zero and burn addresses', () => {
    const zero = ChainSpecificAddress(
      'eth:0x0000000000000000000000000000000000000000',
    )
    const dead = ChainSpecificAddress(
      'eth:0x000000000000000000000000000000000000dEaD',
    )
    const one = ChainSpecificAddress(
      'eth:0x0000000000000000000000000000000000000001',
    )
    const regular = ChainSpecificAddress(
      'eth:0x1234567890abcdef1234567890abcdef12345678',
    )

    expect(isZeroAddress(zero)).toEqual(true)
    expect(isZeroAddress(dead)).toEqual(false)
    expect(isZeroAddress(regular)).toEqual(false)

    expect(isBurnAddress(zero)).toEqual(true)
    expect(isBurnAddress(dead)).toEqual(true)
    expect(isBurnAddress(one)).toEqual(true)
    expect(isBurnAddress(regular)).toEqual(false)
  })

  it('detects L1->L2 aliased addresses against the known address set case-insensitively', () => {
    const l1 = ChainSpecificAddress(
      'eth:0x000000000000000000000000000000000000dEaD',
    )
    const aliased = ChainSpecificAddress(
      'base:0x111100000000000000000000000000000000efbe',
    )
    const unrelated = ChainSpecificAddress(
      'base:0x2222000000000000000000000000000000002222',
    )
    const known = new Set([l1.toString()])

    expect(isAlias(aliased, known)).toEqual(true)
    expect(isAlias(unrelated, known)).toEqual(false)
    expect(isAlias(l1, known)).toEqual(false)
  })
})
