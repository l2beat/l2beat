import { Bytes } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { readFileSync } from 'fs'
import { join } from 'path'
import { findPrecompileCalls } from './precompileCalls'

const STATICCALL_ARGUMENTS = '6000600060006000'
const STATICCALL_GAS = '5afa'

describe(findPrecompileCalls.name, () => {
  it('finds a call with the address pushed right before it', () => {
    const code = Bytes.fromHex(
      `0x${STATICCALL_ARGUMENTS}6001${STATICCALL_GAS}00`,
    )
    expect(findPrecompileCalls(code)).toEqual({
      calls: [{ precompile: 'ecrecover', pc: 11 }],
      complete: true,
    })
  })

  it('keeps the address on the stack across an internal function call', () => {
    const code = Bytes.fromHex(
      [
        '0x6001', // 00 PUSH1 1
        '600a', // 02 PUSH1 return
        '6014', // 04 PUSH1 function
        '56', // 06 JUMP
        '000000', // 07 filler
        '5b', // 0a return: JUMPDEST
        '6000808080', // 0b PUSH1 0 DUP1 DUP1 DUP1
        '84', // 10 DUP5 (the 1)
        STATICCALL_GAS, // 11 GAS STATICCALL
        '00', // 13 STOP
        '5b56', // 14 function: JUMPDEST JUMP
      ].join(''),
    )
    expect(findPrecompileCalls(code).calls).toEqual([
      { precompile: 'ecrecover', pc: 0x12 },
    ])
  })

  it('follows the address mask solc computes with SHL and SUB', () => {
    const mask = '6001600160a01b0316'
    const code = Bytes.fromHex(
      `0x${STATICCALL_ARGUMENTS}610100${mask}${STATICCALL_GAS}00`,
    )
    expect(findPrecompileCalls(code).calls).toEqual([
      { precompile: 'p256Verify', pc: 21 },
    ])
  })

  it('follows the address mask older solc computes with EXP and SUB', () => {
    const mask = '600160a060020a0316'
    const code = Bytes.fromHex(
      `0x${STATICCALL_ARGUMENTS}610100${mask}${STATICCALL_GAS}00`,
    )
    expect(findPrecompileCalls(code).calls).toEqual([
      { precompile: 'p256Verify', pc: 21 },
    ])
  })

  it('ignores address bits above 160 like CALL does', () => {
    const dirtyAddress = `7401${'00'.repeat(18)}0100`
    const code = Bytes.fromHex(
      `0x${STATICCALL_ARGUMENTS}${dirtyAddress}${STATICCALL_GAS}00`,
    )
    expect(findPrecompileCalls(code).calls).toEqual([
      { precompile: 'p256Verify', pc: 31 },
    ])
  })

  it('ignores code no path reaches, like embedded creation code', () => {
    const code = Bytes.fromHex(
      `0x00${STATICCALL_ARGUMENTS}6001${STATICCALL_GAS}00`,
    )
    expect(findPrecompileCalls(code).calls).toEqual([])
  })

  it('ignores calls to addresses read at runtime', () => {
    const code = Bytes.fromHex(
      `0x${STATICCALL_ARGUMENTS}600035${STATICCALL_GAS}00`,
    )
    expect(findPrecompileCalls(code).calls).toEqual([])
  })

  it('stays complete when it stops following recursion', () => {
    const code = Bytes.fromHex('0x5b6000600056')
    expect(findPrecompileCalls(code)).toEqual({ calls: [], complete: true })
  })

  it('is incomplete when it runs out of states', () => {
    const code = Bytes.fromHex('0x5b6000600056')
    expect(findPrecompileCalls(code, 1).complete).toEqual(false)
  })

  it('is incomplete when a jump target is read at runtime', () => {
    const code = Bytes.fromHex('0x60003556')
    expect(findPrecompileCalls(code).complete).toEqual(false)
  })

  describe('deployed contracts', () => {
    it('CCIP CommitStore verifies oracle signatures', () => {
      expect(precompilesIn('CommitStore')).toEqual(['ecrecover'])
    })

    it('Starknet checks KZG proofs of blobs', () => {
      expect(precompilesIn('Starknet')).toEqual(['kzgPointEvaluation'])
    })

    it('Scroll PlonkVerifier, written in Yul, verifies BN254 proofs', () => {
      expect(precompilesIn('PlonkVerifierV2')).toEqual([
        'bn254Add',
        'bn254Mul',
        'bn254Pairing',
        'modexp',
      ])
    })

    it('OptimismMintableERC20Factory does not call the permit of the tokens it deploys', () => {
      expect(precompilesIn('OptimismMintableERC20Factory')).toEqual([])
    })
  })
})

function precompilesIn(fixture: string): string[] {
  const hex = readFileSync(join(__dirname, `test/${fixture}.hex`), 'utf-8')
  const result = findPrecompileCalls(Bytes.fromHex(hex.trim()))
  expect(result.complete).toEqual(true)
  return [...new Set(result.calls.map((call) => call.precompile))].sort()
}
