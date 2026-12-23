import type { TrustedSetup } from '@l2beat/config'
import { expect } from 'earl'
import { compareTrustedSetups } from './compareTrustedSetups'

describe(compareTrustedSetups.name, () => {
  it('sorts from the weakest setup to the strongest', () => {
    const setups: Pick<TrustedSetup, 'risk'>[] = [
      { risk: 'N/A' },
      { risk: 'green' },
      { risk: 'red' },
      { risk: 'yellow' },
    ]

    expect(setups.sort(compareTrustedSetups)).toEqual([
      { risk: 'red' },
      { risk: 'yellow' },
      { risk: 'green' },
      { risk: 'N/A' },
    ])
  })
})
