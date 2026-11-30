import { Env } from '@l2beat/backend-tools'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getGasFeesConfig } from './gasFees'

describe(getGasFeesConfig.name, () => {
  const day = (date: string) => UnixTime.fromDate(new Date(`${date}T00:00:00Z`))

  it("reads Ethereum's days from London to the fee rules' first day", () => {
    expect(getGasFeesConfig(new Env({})).fees.ethereumHistory).toEqual({
      firstDay: day('2021-08-05'),
      endDay: day('2025-11-01'),
    })
  })

  it("can leave Ethereum's history out", () => {
    const env = new Env({ GAS_FEES_ETHEREUM_HISTORY: 'false' })
    expect(getGasFeesConfig(env).fees.ethereumHistory).toEqual(false)
  })

  for (const firstDay of ['2021-08-04', '2025-11-01']) {
    it(`rejects an Ethereum history from ${firstDay}`, () => {
      const env = new Env({ GAS_FEES_ETHEREUM_HISTORY_FIRST_DAY: firstDay })
      expect(() => getGasFeesConfig(env)).toThrow(
        'Gas fees Ethereum history outside London to fee rules',
      )
    })
  }
})
