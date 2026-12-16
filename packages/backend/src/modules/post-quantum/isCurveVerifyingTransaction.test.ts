import type { RpcCallFrame } from '@l2beat/shared'
import { expect } from 'earl'
import { isCurveVerifyingTransaction } from './isCurveVerifyingTransaction'
import { MODEXP_CASES } from './modexp.testData'

describe(isCurveVerifyingTransaction.name, () => {
  it('counts calls from inside the EVM, at any depth, but not the transaction itself', () => {
    expect(isCurveVerifyingTransaction(call(USER, [call(ECRECOVER)]))).toEqual(
      true,
    )
    expect(
      isCurveVerifyingTransaction(
        call(USER, [call(USER, [call(USER, [call(P256VERIFY)])])]),
      ),
    ).toEqual(true)
    expect(isCurveVerifyingTransaction(call(ECRECOVER))).toEqual(false)
  })

  it('takes a call by its own error, not its parent’s', () => {
    expect(
      isCurveVerifyingTransaction(
        call(USER, [{ ...call(ECRECOVER), error: 'out of gas' }]),
      ),
    ).toEqual(false)
    expect(
      isCurveVerifyingTransaction(
        call(USER, [
          { ...call(USER, [call(BN254_PAIRING)]), error: 'execution reverted' },
        ]),
      ),
    ).toEqual(true)
  })

  it('does not count a self-destruct that names a precompile as beneficiary', () => {
    expect(
      isCurveVerifyingTransaction(
        call(USER, [{ ...call(ECRECOVER), type: 'SELFDESTRUCT' }]),
      ),
    ).toEqual(false)
  })

  for (const { input, expected, name } of MODEXP_CASES) {
    it(name, () => {
      const root = call(USER, [{ ...call(MODEXP), type: 'STATICCALL', input }])
      expect(isCurveVerifyingTransaction(root)).toEqual(expected)
    })
  }
})

const USER = '0x1111111111111111111111111111111111111111'
const ECRECOVER = '0x0000000000000000000000000000000000000001'
const MODEXP = '0x0000000000000000000000000000000000000005'
const BN254_PAIRING = '0x0000000000000000000000000000000000000008'
const P256VERIFY = '0x0000000000000000000000000000000000000100'

function call(to: string, calls?: RpcCallFrame[]): RpcCallFrame {
  return { type: 'CALL', from: USER, to, input: '0x', calls }
}
