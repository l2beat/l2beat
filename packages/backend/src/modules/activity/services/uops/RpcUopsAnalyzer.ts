import {
  EIP712_methods,
  EIP7821_methods,
  ENTRY_POINT_ADDRESS_0_6_0,
  ENTRY_POINT_ADDRESS_0_7_0,
  ENTRY_POINT_ADDRESS_0_8_0,
  ENTRY_POINT_ADDRESS_0_9_0,
  ERC20ROUTER_methods,
  ERC4337_methods,
  isEip712,
  isEip7821,
  isErc20Router,
  isErc4337,
  isGnosisSafe,
  isMulticallv3,
  type Method,
  MULTICALLV3_methods,
  type Operation,
  SAFE_methods,
} from '@l2beat/shared/uops'
import { assert, type Block, type Transaction } from '@l2beat/shared-pure'
import isArray from 'lodash/isArray'
import sum from 'lodash/sum'
import type { UopsAnalyzer } from './types'

const ENTRY_POINTS = new Set([
  ENTRY_POINT_ADDRESS_0_6_0,
  ENTRY_POINT_ADDRESS_0_7_0,
  ENTRY_POINT_ADDRESS_0_8_0,
  ENTRY_POINT_ADDRESS_0_9_0,
])

/** A user operation sent to a smart account method the counter does not know */
export interface UndecodedCall {
  selector: string
  calldata: string
  /** The smart account */
  account: string | undefined
}

/** Told of each undecoded call, which the counter counts as one */
export type OnUndecoded = (
  block: Block,
  tx: Transaction,
  call: UndecodedCall,
) => void

export class RpcUopsAnalyzer implements UopsAnalyzer {
  constructor(private readonly onUndecoded?: OnUndecoded) {}

  calculateUops(rpcBlock: Block) {
    const uops = rpcBlock.transactions.map((tx: Transaction) =>
      this.mapTransaction(
        tx,
        this.onUndecoded && ((call) => this.onUndecoded?.(rpcBlock, tx, call)),
      ),
    )
    return sum(uops)
  }

  mapTransaction(
    tx: Transaction,
    onUndecoded?: (call: UndecodedCall) => void,
  ): number {
    const methods = ERC4337_methods.concat(SAFE_methods)
      .concat(EIP712_methods)
      .concat(MULTICALLV3_methods)
      .concat(ERC20ROUTER_methods)
      .concat(EIP7821_methods)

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
      return this.countUserOperations(tx.data, methods, tx.to, onUndecoded)
    }

    return 1
  }

  countUserOperations(
    calldata: string,
    methods: Method[],
    to?: string,
    onUndecoded?: (call: UndecodedCall) => void,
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
      const operations = readOperations(methods, selector, operation.calldata)

      // Calldata shorter than a selector calls no method to decode
      if (
        sentByEntryPoint &&
        selector.length === 10 &&
        (!operations || operations.some(isFailedRead))
      ) {
        onUndecoded?.({
          selector,
          calldata: operation.calldata,
          account: operation.to,
        })
      }
      if (!operations) {
        return 1
      }

      const isEntryPoint = ENTRY_POINTS.has(operation.to?.toLowerCase() ?? '')
      let count = 0
      for (const operation of operations) {
        const result = countOperationsRecursive(
          operation,
          methods,
          isEntryPoint,
        )
        count += result
      }

      return count
    }

    const rootOperation = countOperationsRecursive(
      { type: 'recursive', calldata, to },
      methods,
      false,
    )
    return rootOperation
  }
}

/**
 * The operations of the first rule for the selector that reads the calldata,
 * as accounts can format the same method differently
 */
function readOperations(
  methods: Method[],
  selector: string,
  calldata: string,
): Operation[] | undefined {
  for (const method of methods) {
    if (method.selector !== selector) continue
    try {
      return method.count(calldata)
    } catch {
      // The next rule for the selector may read it
    }
  }
}

/** The ERC-7579 rule returns this instead of failing */
function isFailedRead(operation: Operation): boolean {
  return operation.type === 'static' && operation.name === 'FAILED_TO_DECODE'
}
