import { Bytes, EthereumAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { readFileSync } from 'fs'
import { join } from 'path'
import { findPrecompileCalls, scanPrecompileCalls } from './precompileCalls'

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

  it('is incomplete when it stops following recursion', () => {
    const code = Bytes.fromHex('0x5b6000600056')
    expect(findPrecompileCalls(code)).toEqual({ calls: [], complete: false })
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

describe(scanPrecompileCalls.name, () => {
  const LIB_A = '1111111111111111111111111111111111111111'
  const LIB_B = '2222222222222222222222222222222222222222'
  const DELEGATECALL_ARGS = '6000600060006000'
  const DELEGATECALL_GAS = '5af4'

  it('collects constant DELEGATECALL and CALLCODE targets', () => {
    const delegateCode = Bytes.fromHex(
      `0x${DELEGATECALL_ARGS}73${LIB_A}${DELEGATECALL_GAS}00`,
    )
    expect(scanPrecompileCalls(delegateCode)).toEqual({
      calls: [],
      delegateCallTargets: [EthereumAddress(`0x${LIB_A}`)],
      complete: true,
    })

    const callcode = Bytes.fromHex(`0x6000600060006000600073${LIB_B}5af200`)
    expect(scanPrecompileCalls(callcode)).toEqual({
      calls: [],
      delegateCallTargets: [EthereumAddress(`0x${LIB_B}`)],
      complete: true,
    })
  })

  it('distinguishes two library literals passed into a shared DELEGATECALL helper', () => {
    // Branch on calldata: either push LIB_A or LIB_B, then jump to shared DELEGATECALL helper.
    const branchB = 0x03 + 3 + 21 + 3 // 0x1e
    const helper = branchB + 1 + 21 + 3 // 0x37
    const hex = [
      '0x600035', // 0x00 (3B)
      `60${branchB.toString(16).padStart(2, '0')}57`, // 0x03 (3B)
      `73${LIB_A}`, // 0x06 (21B)
      `60${helper.toString(16).padStart(2, '0')}56`, // 0x1b (3B)
      '5b', // 0x1e (1B)
      `73${LIB_B}`, // 0x1f (21B)
      `60${helper.toString(16).padStart(2, '0')}56`, // 0x34 (3B)
      '5b', // 0x37 helper: stack = [lib]
      '6000808080', // stack = [lib, 0, 0, 0, 0]
      '84', // DUP5 -> [lib, 0, 0, 0, 0, lib]
      '5af400', // GAS DELEGATECALL STOP
    ].join('')
    expect(scanPrecompileCalls(Bytes.fromHex(hex))).toEqual({
      calls: [],
      delegateCallTargets: [
        EthereumAddress(`0x${LIB_A}`),
        EthereumAddress(`0x${LIB_B}`),
      ],
      complete: true,
    })
  })

  it('distinguishes two zero-padded PUSH32 immutable targets passed into a shared DELEGATECALL helper', () => {
    const pad12 = '00'.repeat(12)
    const branchB = 0x03 + 3 + 33 + 3 // 0x2a
    const helper = branchB + 1 + 33 + 3 // 0x4f
    const hex = [
      '0x600035', // 0x00 (3B)
      `60${branchB.toString(16).padStart(2, '0')}57`, // 0x03 (3B)
      `7f${pad12}${LIB_A}`, // 0x06 (33B)
      `60${helper.toString(16).padStart(2, '0')}56`, // 0x27 (3B)
      '5b', // 0x2a (1B)
      `7f${pad12}${LIB_B}`, // 0x2b (33B)
      `60${helper.toString(16).padStart(2, '0')}56`, // 0x4c (3B)
      '5b', // 0x4f helper: stack = [lib]
      '6000808080',
      '84',
      '5af400',
    ].join('')
    expect(scanPrecompileCalls(Bytes.fromHex(hex))).toEqual({
      calls: [],
      delegateCallTargets: [
        EthereumAddress(`0x${LIB_A}`),
        EthereumAddress(`0x${LIB_B}`),
      ],
      complete: true,
    })
  })

  it('ignores CALL, STATICCALL, zero, precompile, runtime, and unreachable targets', () => {
    const staticCall = Bytes.fromHex(`0x${DELEGATECALL_ARGS}73${LIB_A}5afa00`)
    expect(scanPrecompileCalls(staticCall).delegateCallTargets).toEqual([])

    const regularCall = Bytes.fromHex(`0x6000600060006000600073${LIB_A}5af100`)
    expect(scanPrecompileCalls(regularCall).delegateCallTargets).toEqual([])

    const zeroAndPrecompile = Bytes.fromHex(
      `0x${DELEGATECALL_ARGS}6000${DELEGATECALL_GAS}50${DELEGATECALL_ARGS}6001${DELEGATECALL_GAS}00`,
    )
    expect(scanPrecompileCalls(zeroAndPrecompile).delegateCallTargets).toEqual(
      [],
    )

    const runtimeTarget = Bytes.fromHex(
      `0x${DELEGATECALL_ARGS}600035${DELEGATECALL_GAS}00`,
    )
    expect(scanPrecompileCalls(runtimeTarget).delegateCallTargets).toEqual([])

    const unreachable = Bytes.fromHex(
      `0x00${DELEGATECALL_ARGS}73${LIB_A}${DELEGATECALL_GAS}00`,
    )
    expect(scanPrecompileCalls(unreachable).delegateCallTargets).toEqual([])
  })
})

function precompilesIn(fixture: string): string[] {
  const hex = readFileSync(join(__dirname, `test/${fixture}.hex`), 'utf-8')
  const result = findPrecompileCalls(Bytes.fromHex(hex.trim()))
  expect(result.complete).toEqual(true)
  return [...new Set(result.calls.map((call) => call.precompile))].sort()
}
