import { expect } from 'earl'
import { getFirstSentence } from './getAuditsPerimeter'

describe(getFirstSentence.name, () => {
  it('cuts at the first sentence', () => {
    expect(
      getFirstSentence('Holds the bridged ETH. It can be paused.'),
    ).toEqual('Holds the bridged ETH.')
  })

  it('keeps a description of one sentence, with or without a period', () => {
    expect(getFirstSentence('A simple escrow contract')).toEqual(
      'A simple escrow contract',
    )
    expect(getFirstSentence('A simple escrow contract.')).toEqual(
      'A simple escrow contract.',
    )
  })

  it('does not stop at a period inside a word', () => {
    expect(
      getFirstSentence('Does not expose vm()/weth() since v1.2 of it. More.'),
    ).toEqual('Does not expose vm()/weth() since v1.2 of it.')
  })

  it('capitalises the first letter', () => {
    expect(getFirstSentence('used to remove members. Then more.')).toEqual(
      'Used to remove members.',
    )
  })
})
