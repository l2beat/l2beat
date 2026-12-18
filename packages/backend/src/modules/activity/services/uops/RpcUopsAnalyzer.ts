import {
  ENTRY_POINT_ADDRESSES,
  isEip712,
  isEip7821,
  isErc20Router,
  isErc4337,
  isGnosisSafe,
  isMulticallv3,
  type Method,
  type Operation,
  UOPS_METHODS,
} from '@l2beat/shared/uops'
import { assert, type Block, type Transaction } from '@l2beat/shared-pure'
import isArray from 'lodash/isArray'
import sum from 'lodash/sum'
import { readBatchingMethod } from './batchingMethods'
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
  /** For "contract": the calls or user operations in the batch */
  entries?: number
}

/** Told what the counter counts, to find the standards it does not read */
export interface UopsObserver {
  /**
   * Once per block analysed, with the user operations counted and the calls
   * it counted as one only because it does not read them
   */
  onAnalyzed(block: Block, uops: number, unread: UnreadInBlock[]): void
}

export interface UnreadInBlock {
  tx: Transaction
  call: UnreadCall
}

export class RpcUopsAnalyzer implements UopsAnalyzer {
  constructor(private readonly observer?: UopsObserver) {}

  calculateUops(rpcBlock: Block) {
    const unread: UnreadInBlock[] = []
    const uops = sum(
      rpcBlock.transactions.map((tx: Transaction) =>
        this.mapTransaction(
          tx,
          this.observer && ((call) => unread.push({ tx, call })),
        ),
      ),
    )
    // Told only once the whole block is analysed, so a block that fails
    // halfway tells nothing
    this.observer?.onAnalyzed(rpcBlock, uops, unread)
    return uops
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

    if (onUnread && tx.data && !isArray(tx.data)) {
      reportBatching(tx.to, tx.data, onUnread)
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
    ): number => {
      if (operation.type === 'static' || operation.type === 'transfer') {
        return operation.count
      }

      const selector = operation.calldata.slice(0, 10)
      const method = methods.find((m) => m.selector === selector)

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
        count += countOperationsRecursive(operation, methods, isEntryPoint)
      }

      return count
    }

    return countOperationsRecursive(
      { type: 'recursive', calldata, to },
      methods,
      false,
    )
  }
}

/**
 * Whether the counter reads an unread call's example today, as it does once
 * the gap is fixed, so a fixed gap stops being reported for the days before
 */
export function readsNow(call: UnreadCall): boolean {
  const selector = call.calldata.slice(0, 10).toLowerCase()
  if (call.kind === 'contract') {
    const reports: UnreadCall[] = []
    new RpcUopsAnalyzer().mapTransaction(
      { hash: '0x', to: call.to, data: call.calldata } as Transaction,
      (report) => reports.push(report),
    )
    return !reports.some(
      (report) => report.kind === 'contract' && report.selector === selector,
    )
  }
  const method = UOPS_METHODS.find((m) => m.selector === selector)
  try {
    const operations = method?.count(call.calldata as `0x${string}`)
    return operations !== undefined && !operations.some(isFailedRead)
  } catch {
    return false
  }
}

/** Whether a rule reads the selector, read or not on a given call */
export function hasRule(selector: string): boolean {
  return UOPS_METHODS.some((method) => method.selector === selector)
}

/** Reports a batching method the counter did not read, when it is one */
function reportBatching(
  to: string | undefined,
  calldata: string,
  onUnread: (call: UnreadCall) => void,
): void {
  // A contract creation has no contract to list
  if (!to) return
  const batch = readBatchingMethod(calldata)
  if (batch) {
    onUnread({
      kind: 'contract',
      to: to.toLowerCase(),
      selector: batch.selector,
      calldata,
      entries: batch.entries,
    })
  }
}

/** The ERC-7579 rule returns this instead of failing */
function isFailedRead(operation: Operation): boolean {
  return operation.type === 'static' && operation.name === 'FAILED_TO_DECODE'
}
