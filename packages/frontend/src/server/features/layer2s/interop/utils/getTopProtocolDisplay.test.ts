
import { expect } from 'earl'
import { getTopProtocolDisplay } from './getTopProtocolDisplay'

describe(getTopProtocolDisplay.name, () => {

  it('returns undefined when the selected protocol metadata is missing', () => {
    const result = getTopProtocolDisplay(
      new Map<string, number>([['missing', 100]]),
      new Map(),
    )

    expect(result).toEqual(undefined)
  })
})
