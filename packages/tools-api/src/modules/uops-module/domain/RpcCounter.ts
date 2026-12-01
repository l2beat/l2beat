import {
  EIP_7821_TRANSACTION_SELECTOR,
  EIP712_methods,
  EIP7821_methods,
  ENTRY_POINT_ADDRESS_0_6_0,
  ENTRY_POINT_ADDRESS_0_7_0,
  ENTRY_POINT_ADDRESS_0_8_0,
  ENTRY_POINT_ADDRESS_0_9_0,
  ERC20ROUTER_methods,
  ERC20ROUTER_TRANSACTION_SELECTOR,
  ERC4337_methods,
  isEip712,
  isEip7821,
  isErc20Router,
  isErc4337,
  isGnosisSafe,
  isMulticallv3,
  type Method,
  MULTICALL_V3,
  MULTICALL_V3_ZKSYNCERA,
  MULTICALLV3_methods,
  type Operation,
  SAFE_EXEC_TRANSACTION_SELECTOR,
  SAFE_MULTI_SEND_CALL_ONLY_1_3_0,
  SAFE_methods,
  WHITEBIT_TRANSACTION_SELECTOR,
} from '@l2beat/shared/uops'
import { assert, type Block, type Transaction } from '@l2beat/shared-pure'
import { randomUUID } from 'crypto'
import type {
  CountedBlock,
  CountedOperation,
  CountedTransaction,
} from '../types'
import type { Counter } from './Counter'
import { isEntryPoint } from './isEntryPoint'
import { traverseOperationTree } from './traverseOperationTree'

// Nodes that predate EIP-2718, such as Metis, leave `type` out of legacy
// transactions.
const LEGACY_TX_TYPE = '0'

export class RpcCounter implements Counter {
  countForBlock(block: Block): CountedBlock {
    return {
      number: block.number,
      timestamp: block.timestamp,
      hash: block.hash,
      transactions: block.transactions.map((tx: Transaction) =>
        this.mapTransaction(tx),
      ),
    }
  }

  mapTransaction(tx: Transaction): CountedTransaction {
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
      const countedOperation = this.countUserOperations(
        tx.data as string,
        tx.to ?? '',
        methods,
        randomUUID,
      )

      const { includesBatch, includesUnknown } = this.checkOperations(
        countedOperation,
        tx,
      )

      assert(tx.from !== undefined, 'From should be defined')
      assert(tx.hash !== undefined, 'Hash should be defined')

      return {
        from: tx.from,
        type: this.getTransactionType(
          tx.type ?? LEGACY_TX_TYPE,
          tx.to,
          tx.data,
        ),
        hash: tx.hash,
        operationsCount: countedOperation.count,
        details: countedOperation,
        includesBatch,
        includesUnknown,
      }
    }

    assert(tx.from !== undefined, 'From should be defined')
    assert(tx.hash !== undefined, 'Hash should be defined')

    return {
      from: tx.from,
      type: this.getTransactionType(tx.type ?? LEGACY_TX_TYPE, tx.to, tx.data),
      hash: tx.hash,
      operationsCount: 1,
      includesBatch: false,
    }
  }

  countUserOperations(
    calldata: string,
    to: string,
    methods: Method[],
    generateId: () => string,
  ): CountedOperation {
    const countOperationsRecursive = (
      operation: Operation,
      level: number,
      methods: Method[],
    ): CountedOperation => {
      if (operation.type === 'static') {
        return {
          id: generateId(),
          level,
          methodSelector: '',
          methodName: operation.name,
          count: operation.count,
          children: [],
        }
      }

      if (operation.type === 'transfer') {
        return {
          id: generateId(),
          level,
          methodSelector: '',
          methodName: operation.name,
          contractAddress: operation.to,
          count: operation.count,
          children: [],
        }
      }

      const selector = operation.calldata.slice(0, 10)
      // Accounts format the same method differently, so the first rule that
      // reads the calldata counts it
      const rules = methods.filter((m) => m.selector === selector)
      const method = rules[0]

      if (!method) {
        return {
          id: generateId(),
          level,
          count: 1,
          methodSelector: selector,
          contractAddress: operation.to ?? '',
          children: [],
        }
      }

      const read = readOperations(rules, operation.calldata)
      if (!read) {
        return {
          id: generateId(),
          level,
          count: 1,
          methodSelector: selector,
          methodSignature: method.signature,
          methodName: method.name,
          contractName: method.contractName,
          contractAddress: operation.to ?? '',
          children: [],
        }
      }

      let count = 0
      const children: CountedOperation[] = []
      for (const operation of read.operations) {
        const result = countOperationsRecursive(operation, level + 1, methods)
        count += result.count
        children.push(result)
      }

      return {
        id: generateId(),
        level,
        methodSelector: read.method.selector,
        methodSignature: read.method.signature,
        methodName: read.method.name,
        contractAddress: operation.to,
        contractName: read.method.contractName,
        count,
        children,
      }
    }

    const rootOperation = countOperationsRecursive(
      { type: 'recursive', calldata, to },
      0,
      methods,
    )
    return rootOperation
  }

  checkOperations(
    countedOperation: CountedOperation,
    tx: Transaction,
  ): {
    includesBatch: boolean
    includesUnknown: boolean
  } {
    const batchOperations: string[] = []
    const unknownOperations: string[] = []

    traverseOperationTree(
      countedOperation,
      batchOperations,
      (operation, batchOperations) => {
        // for EIP-712 batching can occur starting from level 0
        // for all the other cases it should start from level 1
        if (
          (isEip712(tx) || operation.level > 0) &&
          operation.children.length > 1
        ) {
          batchOperations.push(operation.id)
        }

        if (!isEntryPoint(operation.contractAddress)) {
          return
        }

        for (const child of operation.children) {
          if (child.methodName === 'contract_deployment') {
            continue
          }

          if (!child.methodSignature) {
            unknownOperations.push(operation.id)
            break
          }
        }
      },
    )

    return {
      includesBatch: batchOperations.length > 0,
      includesUnknown: unknownOperations.length > 0,
    }
  }

  getTransactionType(
    type: string,
    to?: string,
    data?: string | string[],
  ): string {
    switch (to?.toLowerCase()) {
      case ENTRY_POINT_ADDRESS_0_6_0:
        return 'ERC-4337 Entry Point 0.6.0'
      case ENTRY_POINT_ADDRESS_0_7_0:
        return 'ERC-4337 Entry Point 0.7.0'
      case ENTRY_POINT_ADDRESS_0_8_0:
        return 'ERC-4337 Entry Point 0.8.0'
      case ENTRY_POINT_ADDRESS_0_9_0:
        return 'ERC-4337 Entry Point 0.9.0'
      case SAFE_MULTI_SEND_CALL_ONLY_1_3_0:
        return 'Safe: Multi Send Call Only 1.3.0'
      case SAFE_EXEC_TRANSACTION_SELECTOR:
        return 'Safe: Singleton 1.3.0'
      case MULTICALL_V3:
      case MULTICALL_V3_ZKSYNCERA:
        return 'Multicall v3'
    }

    const selector = data?.slice(0, 10)
    switch (selector) {
      case SAFE_EXEC_TRANSACTION_SELECTOR:
        return 'Safe: Singleton 1.3.0'
      case ERC20ROUTER_TRANSACTION_SELECTOR:
        return 'ERC-20 Router'
      case EIP_7821_TRANSACTION_SELECTOR:
        return 'EIP-7821'
      case WHITEBIT_TRANSACTION_SELECTOR:
        return 'WhiteBIT sweeper'
    }

    switch (type) {
      case '0':
        return 'Legacy'
      case '1':
        return 'EIP-2930'
      case '2':
        return 'EIP-1559'
      case '3':
        return 'EIP-4844'
      case '4':
        return 'EIP-7702'
      case '100':
        return 'Arbitrum deposit'
      case '104':
        return 'Arbitrum retry'
      case '105':
        return 'Arbitrum submit retryable'
      case '106':
        return 'Arbitrum internal'
      case '113':
        return 'EIP-712'
      case '126':
        return 'OP stack deposit'
    }

    // "unknown" is the flag for a smart account we cannot decode, so a type
    // without a name shows its number as explorers print it
    return `Type 0x${Number(type).toString(16)}`
  }
}

function readOperations(
  rules: Method[],
  calldata: string,
): { method: Method; operations: Operation[] } | undefined {
  for (const method of rules) {
    try {
      return { method, operations: method.count(calldata) }
    } catch {
      // The next rule for the selector may read it
    }
  }
}
