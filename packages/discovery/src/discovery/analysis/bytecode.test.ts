import {
  Bytes,
  ChainSpecificAddress,
  EthereumAddress,
} from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getBytecodeAnalysisValues } from './AddressAnalyzer'
import {
  codeIsEOA,
  extractBytecodeAddresses,
  isStatelessBytecode,
} from './bytecode'
import { hasOnlyPrecompileStaticCalls } from './precompileCalls'

describe(codeIsEOA.name, () => {
  it('empty code is EOA', () => {
    expect(codeIsEOA(Bytes.randomOfLength(0))).toBeTruthy()
  })

  it('EIP7702 code is EOA', () => {
    const prefix = Bytes.fromHex('0xef0100')
    const address = EthereumAddress.random().toString()
    const code = prefix.concat(Bytes.fromHex(address))
    expect(codeIsEOA(code)).toBeTruthy()
  })

  it('throws for invalid EIP7702 prefix', () => {
    const prefix = Bytes.fromHex('0xef0200')
    const address = EthereumAddress.random().toString()
    const code = prefix.concat(Bytes.fromHex(address))
    expect(() => codeIsEOA(code)).toThrow()
  })

  it('throws for too wrong EIP7702 code size', () => {
    const prefix = Bytes.fromHex('0xef0100')
    const tooShort = prefix.concat(Bytes.randomOfLength(19))
    const tooLong = prefix.concat(Bytes.randomOfLength(21))
    expect(() => codeIsEOA(tooShort)).toThrow()
    expect(() => codeIsEOA(tooLong)).toThrow()
  })

  it('random code is not EOA', () => {
    // NOTE(radomski): Otherwise this test is not deterministic
    const prefix = Bytes.fromHex('0x6060')
    expect(codeIsEOA(prefix.concat(Bytes.randomOfLength(128)))).toBeFalsy()
  })
})

describe(extractBytecodeAddresses.name, () => {
  it('extracts PUSH20 and zero-left-padded PUSH32 addresses while filtering sentinels and masks', () => {
    const addr1 = '1111111111111111111111111111111111111111'
    const addr2 = '2222222222222222222222222222222222222222'
    const smallSentinel = '0000000000000000000000000000000000000001'
    const mask = 'ffffffffffffffffffffffffffffffffffffffff'
    const smallUintInPush32 =
      '0000000000000000000000000000000000000000000000000000000000012345'
    const code = Bytes.fromHex(
      '0x' +
        `73${addr1}` + // PUSH20 addr1
        `73${smallSentinel}` + // PUSH20 sentinel -> filtered
        `73${mask}` + // PUSH20 mask -> filtered
        `7f000000000000000000000000${addr2}` + // PUSH32 addr2
        `7f${smallUintInPush32}` + // PUSH32 < 2^128 -> filtered
        '00',
    )
    expect(extractBytecodeAddresses(code)).toEqual([
      EthereumAddress(`0x${addr1}`),
      EthereumAddress(`0x${addr2}`),
    ])
  })

  it('ignores bytes inside non-address PUSH immediates', () => {
    // PUSH32 whose payload happens to contain 0x73 + 20 bytes
    const fakeAddr = '3333333333333333333333333333333333333333'
    const code = Bytes.fromHex(`0x7f1173${fakeAddr}00000000000000000000`)
    expect(extractBytecodeAddresses(code)).toEqual([])
  })
})

describe(isStatelessBytecode.name, () => {
  it('accepts pure arithmetic + RETURN bytecode', () => {
    // PUSH1 0x00 PUSH1 0x00 RETURN
    expect(isStatelessBytecode(Bytes.fromHex('0x60006000f3'))).toEqual(true)
  })

  it('rejects empty/STOP-only bytecode without RETURN', () => {
    expect(isStatelessBytecode(Bytes.fromHex('0x00'))).toEqual(false)
    expect(isStatelessBytecode(Bytes.fromHex('0x'))).toEqual(false)
  })

  it('rejects every forbidden storage, external-code, call, create, and selfdestruct opcode', () => {
    const forbidden: [string, string][] = [
      ['EXTCODESIZE', '3b'],
      ['EXTCODECOPY', '3c'],
      ['EXTCODEHASH', '3f'],
      ['SLOAD', '54'],
      ['SSTORE', '55'],
      ['CREATE', 'f0'],
      ['CALL', 'f1'],
      ['CALLCODE', 'f2'],
      ['DELEGATECALL', 'f4'],
      ['CREATE2', 'f5'],
      ['SELFDESTRUCT', 'ff'],
    ]
    for (const [name, opcode] of forbidden) {
      const code = Bytes.fromHex(`0x${opcode}60006000f3`)
      expect(isStatelessBytecode(code)).toEqual(false)
      void name
    }
  })

  it('accepts STATICCALL to a precompile and rejects STATICCALL to non-precompile or dynamic targets', () => {
    // PUSH1 0x00 x4, PUSH1 0x06 (bn254Add), GAS (5a), STATICCALL (fa), POP (50), PUSH1 0x00, PUSH1 0x00, RETURN (f3)
    const precompileStaticCall = Bytes.fromHex(
      '0x600060006000600060065afa5060006000f3',
    )
    expect(isStatelessBytecode(precompileStaticCall)).toEqual(true)

    // Same with non-precompile target 0x1234
    const externalStaticCall = Bytes.fromHex(
      '0x60006000600060006112345afa5060006000f3',
    )
    expect(isStatelessBytecode(externalStaticCall)).toEqual(false)

    // Dynamic target from CALLDATALOAD (35)
    const dynamicStaticCall = Bytes.fromHex(
      '0x60006000600060006000355afa5060006000f3',
    )
    expect(isStatelessBytecode(dynamicStaticCall)).toEqual(false)

    // Two branches converging at a shared STATICCALL block: one pushes unnamed
    // precompile 0x04, the other pushes an external contract address (USDT).
    // Full stack keying must keep both branches distinct and return false.
    const branchedExternalStaticCall = Bytes.fromHex(
      '0x600035600b5760046024565b73dac17f958d2ee523a2206206994597c13d831ec76024565b6000600060006000845afa505060006000f3',
    )
    expect(isStatelessBytecode(branchedExternalStaticCall)).toEqual(false)
  })

  it('pins precompile address boundaries and fails closed when analysis is incomplete', () => {
    const staticCallTo = (hexAddr: string) => {
      const pushOp = (0x5f + hexAddr.length / 2).toString(16)
      return Bytes.fromHex(
        `0x6000600060006000${pushOp}${hexAddr}5afa5060006000f3`,
      )
    }

    expect(hasOnlyPrecompileStaticCalls(staticCallTo('00'))).toEqual(false)
    expect(hasOnlyPrecompileStaticCalls(staticCallTo('01'))).toEqual(true)
    expect(hasOnlyPrecompileStaticCalls(staticCallTo('11'))).toEqual(true)
    expect(hasOnlyPrecompileStaticCalls(staticCallTo('12'))).toEqual(false)
    expect(hasOnlyPrecompileStaticCalls(staticCallTo('ff'))).toEqual(false)
    expect(hasOnlyPrecompileStaticCalls(staticCallTo('0100'))).toEqual(true)
    expect(hasOnlyPrecompileStaticCalls(staticCallTo('0101'))).toEqual(false)

    // Unresolved dynamic JUMP makes complete = false -> hasOnlyPrecompileStaticCalls must return false.
    const unresolvedJump = Bytes.fromHex(
      '0x600035565b600060006000600060065afa5060006000f3',
    )
    expect(hasOnlyPrecompileStaticCalls(unresolvedJump)).toEqual(false)

    // Exceeding statesMax makes complete = false -> must return false.
    const branchingPrecompile = Bytes.fromHex(
      '0x600035600b5760006000f35b600060006000600060065afa5060006000f3',
    )
    expect(hasOnlyPrecompileStaticCalls(branchingPrecompile, 1)).toEqual(false)
    expect(hasOnlyPrecompileStaticCalls(branchingPrecompile)).toEqual(true)
  })

  it('strips unreachable Solidity CBOR metadata suffix containing state-changing bytes', () => {
    // Valid Solidity metadata: { "solc": h'00081a' } = a1 64 736f6c63 43 00081a (11 bytes = 0x000b)
    // Add a byte 0x55 (SSTORE) inside the solc value so it would fail without stripping.
    const meta = 'a164736f6c634355081a'
    const lenHex = (meta.length / 2).toString(16).padStart(4, '0')
    // PUSH1 0x00 PUSH1 0x00 RETURN <meta> <len>
    const code = Bytes.fromHex(`0x60006000f3${meta}${lenHex}`)
    expect(isStatelessBytecode(code)).toEqual(true)
  })

  it('refuses to strip a metadata-shaped suffix reachable by fallthrough', () => {
    // No STOP/RETURN/REVERT/INVALID before the metadata bytes -> fallthrough reaches 0x55 (SSTORE)
    const meta = 'a164736f6c634355081a'
    const lenHex = (meta.length / 2).toString(16).padStart(4, '0')
    const code = Bytes.fromHex(`0x60006000f35b${meta}${lenHex}`)
    expect(isStatelessBytecode(code)).toEqual(false)
  })
})

describe(getBytecodeAnalysisValues.name, () => {
  const addr1 = '1111111111111111111111111111111111111111'
  const addr2 = '2222222222222222222222222222222222222222'
  const pureWithAddr1 = Bytes.fromHex(`0x73${addr1}5060006000f3`)
  const pureWithAddr2 = Bytes.fromHex(`0x73${addr2}5060006000f3`)
  const pureEmpty = Bytes.fromHex('0x60006000f3')

  it('skips non-Ethereum chains', () => {
    expect(getBytecodeAnalysisValues('zksync', pureWithAddr1, [])).toEqual({})
    expect(
      getBytecodeAnalysisValues('arbitrum', pureWithAddr1, [pureWithAddr2]),
    ).toEqual({})
  })

  it('emits $bytecodeAddresses (including empty) and $stateless for non-proxy Ethereum contracts', () => {
    expect(getBytecodeAnalysisValues('ethereum', pureEmpty, [])).toEqual({
      $bytecodeAddresses: [],
      $stateless: true,
    })
    expect(getBytecodeAnalysisValues('ethereum', pureWithAddr1, [])).toEqual({
      $bytecodeAddresses: [
        ChainSpecificAddress.fromLong('ethereum', `0x${addr1}`).toString(),
      ],
      $stateless: true,
    })

    // Stateful non-proxy omits $stateless entirely
    const statefulWithAddr1 = Bytes.fromHex(`0x73${addr1}506000545060006000f3`)
    const statefulRes = getBytecodeAnalysisValues(
      'ethereum',
      statefulWithAddr1,
      [],
    )
    expect(statefulRes).toEqual({
      $bytecodeAddresses: [
        ChainSpecificAddress.fromLong('ethereum', `0x${addr1}`).toString(),
      ],
    })
    expect('$stateless' in statefulRes).toEqual(false)
  })

  it('scans implementation code and omits $stateless for proxies', () => {
    expect(
      getBytecodeAnalysisValues('ethereum', pureWithAddr1, [pureWithAddr2]),
    ).toEqual({
      $bytecodeAddresses: [
        ChainSpecificAddress.fromLong('ethereum', `0x${addr2}`).toString(),
      ],
    })
  })
})
