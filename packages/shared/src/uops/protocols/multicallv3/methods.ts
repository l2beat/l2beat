import type { Method, Operation } from '../../types'
import { defineMethod } from '../defineMethod'

interface Call {
  target: string
  callData: string
}

/** Each call in the batch, read on its own */
function eachCall(calls: Call[]): Operation[] {
  return calls.map((call) => ({
    type: 'recursive',
    calldata: call.callData,
    to: call.target,
  }))
}

export const MULTICALLV3_methods: Method[] = [
  defineMethod(
    'function aggregate(tuple(address target, bytes callData)[] calls)',
    ([calls]) => eachCall(calls),
    'Multicall3',
  ),
  defineMethod(
    'function aggregate3(tuple(address target, bool allowFailure, bytes callData)[] calls)',
    ([calls]) => eachCall(calls),
    'Multicall3',
  ),
  defineMethod(
    'function aggregate3Value(tuple(address target, bool allowFailure, uint256 value, bytes callData)[] calls)',
    ([calls]) => eachCall(calls),
    'Multicall3',
  ),
  defineMethod(
    'function tryAggregate(bool requireSuccess, tuple(address target, bytes callData)[] calls)',
    ([, calls]) => eachCall(calls),
    'Multicall3',
  ),
  defineMethod(
    'function blockAndAggregate(tuple(address target, bytes callData)[] calls)',
    ([calls]) => eachCall(calls),
    'Multicall3',
  ),
  defineMethod(
    'function tryBlockAndAggregate(bool requireSuccess, tuple(address target, bytes callData)[] calls)',
    ([, calls]) => eachCall(calls),
    'Multicall3',
  ),
]
