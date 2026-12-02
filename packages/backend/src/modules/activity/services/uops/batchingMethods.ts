import {
  ENTRY_POINT_ADDRESSES,
  MULTICALL_V3_ADDRESSES,
  SAFE_MULTI_SEND_ADDRESSES,
} from '@l2beat/shared/uops'
import {
  decodeFunctionData,
  type Hex,
  parseAbi,
  toFunctionSelector,
  toFunctionSignature,
} from 'viem'

// Without names, as nested named tuples do not parse
const USER_OP_0_6 =
  '(address, uint256, bytes, bytes, uint256, uint256, uint256, uint256, uint256, bytes, bytes)'
const USER_OP_0_7 =
  '(address, uint256, bytes, bytes, bytes32, uint256, bytes32, bytes, bytes)'

/**
 * The batching methods of the standards the counter recognises by the
 * contract's address (ERC-4337 EntryPoints, Multicall3, Safe MultiSend), each
 * read by a rule. The same method on a contract not on the list is likely a
 * release or deployment we do not list yet. A new method with another
 * signature is not found this way
 */
const BATCHING_ABI = parseAbi([
  `function handleOps(${USER_OP_0_6}[], address)`,
  `function handleOps(${USER_OP_0_7}[], address)`,
  `function handleAggregatedOps((${USER_OP_0_6}[], address, bytes)[], address)`,
  `function handleAggregatedOps((${USER_OP_0_7}[], address, bytes)[], address)`,
  'function aggregate((address target, bytes callData)[] calls)',
  'function aggregate3((address target, bool allowFailure, bytes callData)[] calls)',
  'function aggregate3Value((address target, bool allowFailure, uint256 value, bytes callData)[] calls)',
  'function tryAggregate(bool requireSuccess, (address target, bytes callData)[] calls)',
  'function blockAndAggregate((address target, bytes callData)[] calls)',
  'function tryBlockAndAggregate(bool requireSuccess, (address target, bytes callData)[] calls)',
  'function multiSend(bytes transactions)',
])

const BATCHING_SIGNATURES = new Map<string, string>(
  BATCHING_ABI.map((item) => [
    toFunctionSelector(item),
    toFunctionSignature(item),
  ]),
)

const LISTED_CONTRACTS = new Set<string>([
  ...ENTRY_POINT_ADDRESSES,
  ...MULTICALL_V3_ADDRESSES,
  ...SAFE_MULTI_SEND_ADDRESSES,
])

/** Whether the counter recognises the contract by its address */
export function isListedContract(address: string): boolean {
  return LISTED_CONTRACTS.has(address.toLowerCase())
}

/** The signature of a batching method, as in its selector */
export function getBatchingSignature(selector: string): string | undefined {
  return BATCHING_SIGNATURES.get(selector)
}

/** A call to a batching method, with what its batch holds */
export interface BatchingCall {
  selector: string
  /** The calls or user operations in the batch */
  entries: number
}

/**
 * The batching method the calldata calls, when it decodes as one, so a
 * selector shared by chance does not count
 */
export function readBatchingMethod(calldata: string): BatchingCall | undefined {
  const selector = calldata.slice(0, 10).toLowerCase()
  if (!BATCHING_SIGNATURES.has(selector)) {
    return undefined
  }
  try {
    const { functionName, args } = decodeFunctionData({
      abi: BATCHING_ABI,
      data: calldata as Hex,
    })
    return { selector, entries: countEntries(functionName, args) }
  } catch {
    return undefined
  }
}

function countEntries(functionName: string, args: readonly unknown[]): number {
  switch (functionName) {
    case 'handleAggregatedOps':
      return (args[0] as readonly (readonly [readonly unknown[]])[]).reduce(
        (sum, [userOps]) => sum + userOps.length,
        0,
      )
    case 'tryAggregate':
    case 'tryBlockAndAggregate':
      return (args[1] as readonly unknown[]).length
    case 'multiSend':
      return countMultiSendTransactions(args[0] as Hex)
    default:
      // handleOps and the other Multicall3 methods take the batch first
      return (args[0] as readonly unknown[]).length
  }
}

/**
 * MultiSend packs each transaction as operation (1 byte), to (20), value (32),
 * data length (32) and data
 */
function countMultiSendTransactions(transactions: Hex): number {
  const bytes = (transactions.length - 2) / 2
  let offset = 0
  let count = 0
  while (offset + 85 <= bytes) {
    const lengthAt = 2 + (offset + 53) * 2
    const dataLength = Number.parseInt(
      transactions.slice(lengthAt, lengthAt + 64),
      16,
    )
    offset += 85 + dataLength
    count++
  }
  return count
}
