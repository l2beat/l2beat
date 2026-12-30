import { expect } from 'earl'
import { utils } from 'ethers'
import { MAX_CALL_DEPTH } from '../const'
import { EIP7821_methods } from './methods'

const BATCH_OF_BATCHES = `0x01000000000078210002${'0'.repeat(44)}`

describe('EIP7821_methods', () => {
  // The rule is called directly: for this selector the counter uses the
  // ERC-4337 rule, which is listed first
  it('reads batches inside batches up to the limit on depth', () => {
    expect(execute(nestedBatches(MAX_CALL_DEPTH))).toEqual([])
    expect(() => execute(nestedBatches(MAX_CALL_DEPTH + 1))).toThrow(
      'Too many batches inside batches',
    )
  })
})

/** An empty batch inside this many others */
function nestedBatches(depth: number): string {
  let batch = utils.defaultAbiCoder.encode(['bytes[]'], [[]])
  for (let i = 0; i < depth; i++) {
    batch = utils.defaultAbiCoder.encode(['bytes[]'], [[batch]])
  }
  return batch
}

function execute(executionData: string) {
  const args = utils.defaultAbiCoder.encode(
    ['bytes32', 'bytes'],
    [BATCH_OF_BATCHES, executionData],
  )
  const [method] = EIP7821_methods
  return method.count(`${method.selector}${args.slice(2)}`)
}
