import { EIP712_methods } from './eip-712'
import { EIP7821_methods } from './eip-7821'
import { ERC4337_methods } from './erc-4337'
import { ERC20ROUTER_methods } from './erc20Router'
import { SAFE_methods } from './gnosisSafe'
import { MULTICALLV3_methods } from './multicallv3'

/** Every rule, in the order the counter tries them: the first for a selector reads it */
export const UOPS_METHODS = ERC4337_methods.concat(SAFE_methods)
  .concat(EIP712_methods)
  .concat(MULTICALLV3_methods)
  .concat(ERC20ROUTER_methods)
  .concat(EIP7821_methods)
