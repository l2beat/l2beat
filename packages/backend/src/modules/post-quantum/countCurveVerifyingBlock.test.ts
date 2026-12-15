import type { RpcCallFrame } from '@l2beat/shared'
import { expect } from 'earl'
import { countCurveVerifyingBlock } from './countCurveVerifyingBlock'

describe(countCurveVerifyingBlock.name, () => {
  it('counts every transaction, and a curve-verifying one once', () => {
    expect(
      countCurveVerifyingBlock([
        call(USER, [call(ECRECOVER), call(ECRECOVER)]),
        call(USER),
      ]),
    ).toEqual({ transactions: 2, curveVerifyingTransactions: 1 })
  })

  it('counts calls from inside the EVM, at any depth, but not the transaction itself', () => {
    expect(verifies(call(USER, [call(ECRECOVER)]))).toEqual(true)
    expect(
      verifies(call(USER, [call(USER, [call(USER, [call(P256VERIFY)])])])),
    ).toEqual(true)
    expect(verifies(call(ECRECOVER))).toEqual(false)
  })

  it('takes a call by its own error, not its parent’s', () => {
    expect(
      verifies(call(USER, [{ ...call(ECRECOVER), error: 'out of gas' }])),
    ).toEqual(false)
    expect(
      verifies(
        call(USER, [
          { ...call(USER, [call(BN254_PAIRING)]), error: 'execution reverted' },
        ]),
      ),
    ).toEqual(true)
  })

  it('does not count a self-destruct that names a precompile as beneficiary', () => {
    expect(
      verifies(call(USER, [{ ...call(ECRECOVER), type: 'SELFDESTRUCT' }])),
    ).toEqual(false)
  })

  it('counts modexp on a curve modulus or an RSA-size one only', () => {
    const bn254 =
      '30644e72e131a029b85045b68181585d97816a916871ca8d3c208c16d87cfd47'
    expect(verifies(modexp(bn254))).toEqual(true)
    // Leading zeros are not part of the modulus
    expect(verifies(modexp(bn254.padStart(128, '0')))).toEqual(true)
    // An RSA modulus is told by its length alone
    expect(verifies(modexp('ab'.repeat(256)))).toEqual(true)
    expect(verifies(modexp('ab'.repeat(32)))).toEqual(false)
  })
})

const USER = '0x1111111111111111111111111111111111111111'
const ECRECOVER = '0x0000000000000000000000000000000000000001'
const MODEXP = '0x0000000000000000000000000000000000000005'
const BN254_PAIRING = '0x0000000000000000000000000000000000000008'
const P256VERIFY = '0x0000000000000000000000000000000000000100'

function verifies(root: RpcCallFrame): boolean {
  return countCurveVerifyingBlock([root]).curveVerifyingTransactions === 1
}

function call(to: string, calls?: RpcCallFrame[]): RpcCallFrame {
  return { type: 'CALL', from: USER, to, input: '0x', calls }
}

function modexp(modulus: string): RpcCallFrame {
  const word = (n: number) => n.toString(16).padStart(64, '0')
  const input = `0x${word(1)}${word(1)}${word(modulus.length / 2)}0203${modulus}`
  return call(USER, [{ ...call(MODEXP), type: 'STATICCALL', input }])
}
