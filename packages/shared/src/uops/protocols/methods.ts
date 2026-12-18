import type { Method } from '../types'
import { EIP712_methods } from './eip-712'
import { EIP7821_methods } from './eip-7821'
import {
  ENTRY_POINT_ADDRESSES,
  ENTRY_POINT_methods,
  ERC4337_methods,
} from './erc-4337'
import { ERC20ROUTER_methods } from './erc20Router'
import {
  SAFE_MULTI_SEND_ADDRESSES,
  SAFE_MULTI_SEND_methods,
  SAFE_methods,
} from './gnosisSafe'
import { MULTICALL_V3_ADDRESSES, MULTICALLV3_methods } from './multicallv3'

/** Every rule, in the order the counter tries them: the first for a selector reads it */
export const UOPS_METHODS = ERC4337_methods.concat(SAFE_methods)
  .concat(EIP712_methods)
  .concat(MULTICALLV3_methods)
  .concat(ERC20ROUTER_methods)
  .concat(EIP7821_methods)

/**
 * The standards the counter recognises by the contract's address, with the
 * batching methods of each. One of these methods called on a contract not on
 * a list is likely a release or deployment to add to it
 */
export const LISTED_STANDARDS: {
  addresses: readonly string[]
  methods: Method[]
}[] = [
  { addresses: ENTRY_POINT_ADDRESSES, methods: ENTRY_POINT_methods },
  { addresses: MULTICALL_V3_ADDRESSES, methods: MULTICALLV3_methods },
  { addresses: SAFE_MULTI_SEND_ADDRESSES, methods: SAFE_MULTI_SEND_methods },
]
