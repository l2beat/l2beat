import { expect } from 'earl'
import { utils } from 'ethers'
import { encodeFunctionData, type Hex, parseAbiItem } from 'viem'
import { analyzeUnreadCall } from './analyzeUnreadCall'

const A: Hex = '0x00000000000000000000000000000000000000aa'
const B: Hex = '0x00000000000000000000000000000000000000bb'
const TRANSFER: Hex = '0xa9059cbb'
const APPROVE: Hex = '0x095ea7b3'
const EXAMPLE = { chain: 'base', txHash: '0x1' }

// Why: a maintainer pastes the generated rule into the counter that
// produces the published UOPS, so a rule may only come from a signature
// that reproduces the example byte for byte, and its ABI has to read the
// same way in ethers, which the counter decodes with.
describe(analyzeUnreadCall.name, () => {
  it('writes a rule for a list of calls from the signature that fits', () => {
    const calldata = encode(
      'function executeBatch((address,uint256,bytes)[])',
      [
        [
          [A, 0n, TRANSFER],
          [B, 0n, APPROVE],
        ],
      ],
    )

    const result = analyzeUnreadCall(
      [
        'function wrong(uint256)',
        'function executeBatch((address,uint256,bytes)[])',
      ],
      calldata,
      EXAMPLE,
    )

    expect(result.signature).toEqual('executeBatch((address,uint256,bytes)[])')
    expect(result.shape).toEqual('list of calls')
    expect(result.calls).toEqual([
      { to: utils.getAddress(A), selector: TRANSFER },
      { to: utils.getAddress(B), selector: APPROVE },
    ])
    const decoded = decodeWithRule(result.rule, calldata)
    expect(decoded.calls.map((call: utils.Result) => call.to)).toEqual([
      utils.getAddress(A),
      utils.getAddress(B),
    ])
    expect(result.testEntry ?? '').toInclude('count: 2')
  })

  it('writes a rule for lists of targets and calldata', () => {
    const calldata = encode(
      'function executeBatch(address[],uint256[],bytes[])',
      [
        [A, B],
        [0n, 0n],
        [TRANSFER, APPROVE],
      ],
    )

    const result = analyzeUnreadCall(
      ['executeBatch(address[],uint256[],bytes[])'],
      calldata,
      EXAMPLE,
    )

    expect(result.shape).toEqual('lists of targets')
    expect(result.calls.length).toEqual(2)
    const decoded = decodeWithRule(result.rule, calldata)
    expect(decoded.datas).toEqual([TRANSFER, APPROVE])
    expect(decoded.targets.length).toEqual(2)
    // Later calls that do not pair up fail rather than count
    expect(result.rule ?? '').toInclude('targets.length !== datas.length')
  })

  // Why: a call with no target would count, inflating UOPS.
  it('writes no rule when targets and calldata do not pair up', () => {
    const calldata = encode(
      'function executeBatch(address[],uint256[],bytes[])',
      [[A], [0n], [TRANSFER, APPROVE]],
    )

    const result = analyzeUnreadCall(
      ['executeBatch(address[],uint256[],bytes[])'],
      calldata,
      EXAMPLE,
    )

    expect(result.rule).toEqual(undefined)
    expect(result.calls).toEqual([])
  })

  it('writes a rule for a single call', () => {
    const calldata = encode('function execute(address,uint256,bytes)', [
      A,
      0n,
      TRANSFER,
    ])

    const result = analyzeUnreadCall(
      ['execute(address,uint256,bytes)'],
      calldata,
      EXAMPLE,
    )

    expect(result.shape).toEqual('single call')
    const decoded = decodeWithRule(result.rule, calldata)
    expect(decoded.data).toEqual(TRANSFER)
  })

  it('writes no rule when the calls are not in a shape it can read', () => {
    const calldata = encode('function execute(bytes32,bytes)', [
      `0x${'0'.repeat(64)}`,
      TRANSFER,
    ])

    const result = analyzeUnreadCall(
      ['execute(bytes32,bytes)'],
      calldata,
      EXAMPLE,
    )

    expect(result).toEqual({ signature: 'execute(bytes32,bytes)', calls: [] })
  })

  // Why: addOwner(address,bytes) has the shape of a call, but its bytes are a
  // signature, and a rule counting it as a call would inflate UOPS.
  it('writes no rule for a method not named for making calls', () => {
    const calldata = encode('function addOwner(address,bytes)', [A, TRANSFER])

    const result = analyzeUnreadCall(
      ['addOwner(address,bytes)'],
      calldata,
      EXAMPLE,
    )

    expect(result).toEqual({ signature: 'addOwner(address,bytes)', calls: [] })
  })

  it('names no signature when none reproduces the example', () => {
    const calldata = encode('function execute(address,uint256,bytes)', [
      A,
      0n,
      TRANSFER,
    ])

    const result = analyzeUnreadCall(
      ['execute(address,uint256)'],
      `${calldata}00`,
      EXAMPLE,
    )

    expect(result).toEqual({
      unverifiedSignatures: ['execute(address,uint256)'],
      calls: [],
    })
  })
})

function encode(signature: string, args: unknown[]): Hex {
  const abi = [parseAbiItem(signature)]
  return encodeFunctionData({ abi, args } as unknown as Parameters<
    typeof encodeFunctionData
  >[0])
}

function decodeWithRule(rule: string | undefined, calldata: Hex) {
  const abi = rule?.match(/'(function [^']+)'/)?.[1]
  expect(abi).not.toEqual(undefined)
  const contract = new utils.Interface([abi as string])
  const fragment = Object.values(contract.functions)[0]
  expect(contract.getSighash(fragment)).toEqual(calldata.slice(0, 10))
  return contract.decodeFunctionData(fragment, calldata)
}
