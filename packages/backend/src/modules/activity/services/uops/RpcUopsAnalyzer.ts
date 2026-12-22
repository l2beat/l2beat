import type { BlockUnreadUops } from '@l2beat/database'
import {
  ENTRY_POINT_ADDRESSES,
  isEip712,
  isEip7821,
  isErc20Router,
  isErc4337,
  isGnosisSafe,
  isMulticallv3,
  LISTED_STANDARDS,
  MAX_CALL_DEPTH,
  type Method,
  type Operation,
  UOPS_METHODS,
} from '@l2beat/shared/uops'
import { assert, type Block, type Transaction } from '@l2beat/shared-pure'
import isArray from 'lodash/isArray'
import sum from 'lodash/sum'
import type { UopsAnalyzer } from './types'

/**
 * A call the counter counted as one user operation, although it may hold more:
 * - "account": an EntryPoint sent a user operation to a smart account method
 *   no rule reads
 * - "contract": a transaction called a batching method of a standard the
 *   counter knows by address, on a contract not on its list
 */
export interface UnreadCall {
  kind: 'account' | 'contract'
  /** The contract for "contract", the smart account for "account" */
  to: string | undefined
  selector: string
  calldata: string
  /**
   * For "contract": the user operations the counter would add if the
   * contract were on its list
   */
  missed?: number
}

/** Longer example calldata is not kept, as a gap only needs one to read */
export const MAX_EXAMPLE_CALLDATA_LENGTH = 65_536

const LISTED_CONTRACTS = new Set(
  LISTED_STANDARDS.flatMap((standard) => standard.addresses),
)
const BATCHING_SELECTORS = new Set(
  LISTED_STANDARDS.flatMap((standard) =>
    standard.methods.map((method) => method.selector),
  ),
)

export class RpcUopsAnalyzer implements UopsAnalyzer {
  calculateUops(rpcBlock: Block) {
    const uops = rpcBlock.transactions.map((tx: Transaction) =>
      this.mapTransaction(tx),
    )
    return sum(uops)
  }

  /**
   * Only returns them: a block's unread calls are saved with its activity,
   * as the block can still fail a check or be fetched again
   */
  analyze(rpcBlock: Block): { uops: number; unreadUops: BlockUnreadUops[] } {
    const unread = new Map<string, BlockUnreadUops>()
    const uops = rpcBlock.transactions.map((tx: Transaction) =>
      this.mapTransaction(tx, (call) => addUnread(unread, tx, call)),
    )
    return { uops: sum(uops), unreadUops: [...unread.values()] }
  }

  mapTransaction(
    tx: Transaction,
    onUnread?: (call: UnreadCall) => void,
  ): number {
    if (
      isErc4337(tx) ||
      isGnosisSafe(tx) ||
      isEip712(tx) ||
      isMulticallv3(tx) ||
      isErc20Router(tx) ||
      isEip7821(tx)
    ) {
      assert(
        tx.data && !isArray(tx.data),
        `EVM Transaction should have data: ${tx.hash}`,
      )
      // A batch with no calls is still a transaction someone sent. No
      // transaction counts for less than one operation, so UOPS never fall
      // below the transaction count.
      return Math.max(
        1,
        this.countUserOperations(tx.data, UOPS_METHODS, tx.to, onUnread),
      )
    }

    if (onUnread && tx.to && tx.data && !isArray(tx.data)) {
      const selector = tx.data.slice(0, 10)
      // The rule has to read the batch, as a selector can be shared by chance
      if (BATCHING_SELECTORS.has(selector) && readsCall(tx.data)) {
        onUnread({
          kind: 'contract',
          to: tx.to.toLowerCase(),
          selector,
          calldata: tx.data,
          // What the counter returns for a listed contract, less the one it
          // counted
          missed: Math.max(
            0,
            this.countUserOperations(tx.data, UOPS_METHODS, tx.to) - 1,
          ),
        })
      }
    }
    return 1
  }

  countUserOperations(
    calldata: string,
    methods: Method[],
    to?: string,
    onUnread?: (call: UnreadCall) => void,
  ): number {
    const countOperationsRecursive = (
      operation: Operation,
      methods: Method[],
      sentByEntryPoint: boolean,
      depth: number,
    ): number => {
      if (operation.type === 'static' || operation.type === 'transfer') {
        return operation.count
      }

      const selector = operation.calldata.slice(0, 10)
      const method =
        depth <= MAX_CALL_DEPTH
          ? methods.find((m) => m.selector === selector)
          : undefined

      let operations: Operation[] | undefined
      try {
        operations = method?.count(operation.calldata)
      } catch {
        // Counted as one, like a method with no rule
      }

      // Calldata shorter than a selector calls no method to read
      if (
        onUnread &&
        sentByEntryPoint &&
        selector.length === 10 &&
        (!operations || operations.some(isFailedRead))
      ) {
        onUnread({
          kind: 'account',
          to: operation.to,
          selector,
          calldata: operation.calldata,
        })
      }

      if (!operations) {
        return 1
      }

      const isEntryPoint = ENTRY_POINT_ADDRESSES.includes(
        operation.to?.toLowerCase() ?? '',
      )
      let count = 0
      for (const operation of operations) {
        count += countOperationsRecursive(
          operation,
          methods,
          isEntryPoint,
          depth + 1,
        )
      }

      return count
    }

    return countOperationsRecursive(
      { type: 'recursive', calldata, to },
      methods,
      false,
      0,
    )
  }
}

/** Whether the counter recognises the contract by its address */
export function isListedContract(address: string): boolean {
  return LISTED_CONTRACTS.has(address.toLowerCase())
}

/** The rule the counter uses for the selector: the first listed for it */
export function findRule(selector: string): Method | undefined {
  return UOPS_METHODS.find((method) => method.selector === selector)
}

/** Whether the rule for the call's method reads the call */
export function readsCall(calldata: string): boolean {
  try {
    const operations = findRule(calldata.slice(0, 10))?.count(calldata)
    return operations !== undefined && !operations.some(isFailedRead)
  } catch {
    return false
  }
}

/** Adds a call to its gap's entry for the block */
function addUnread(
  unread: Map<string, BlockUnreadUops>,
  tx: Transaction,
  call: UnreadCall,
): void {
  if (!tx.hash) return
  const contract = call.kind === 'contract' ? (call.to ?? '') : ''
  const example = {
    exampleTxHash: tx.hash,
    exampleAccount: call.kind === 'account' ? (call.to ?? null) : null,
    exampleCalldata:
      call.calldata.length <= MAX_EXAMPLE_CALLDATA_LENGTH
        ? call.calldata
        : null,
  }
  const key = `${call.kind}:${contract}:${call.selector}`
  const stored = unread.get(key)
  if (!stored) {
    unread.set(key, {
      kind: call.kind,
      contract,
      selector: call.selector,
      count: 1,
      missed: call.missed ?? 0,
      ...example,
    })
    return
  }
  stored.count++
  stored.missed += call.missed ?? 0
  if (stored.exampleCalldata === null && example.exampleCalldata !== null) {
    Object.assign(stored, example)
  }
}

/** The ERC-7579 rule returns this instead of failing */
function isFailedRead(operation: Operation): boolean {
  return operation.type === 'static' && operation.name === 'FAILED_TO_DECODE'
}
