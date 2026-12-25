import type { ZkMoneyDepositParams, ZkMoneySipaFactory } from '@l2beat/config'
import type { IRpcClient } from '@l2beat/shared'
import { assert, Bytes, EthereumAddress, type Log } from '@l2beat/shared-pure'
import type { PrivacyRpcContext } from '../types'
import { zkMoneyInterface } from './abi'
import { type LocatedDeposit, locateDeposit } from './operation'

/**
 * - direct: funded by any address other than a SIPA clone
 * - sipa: funded by a factory-authenticated SIPA clone
 * - invalid: a clone of a known implementation its factory does not vouch for
 */
export type DepositSenderKind = 'direct' | 'sipa' | 'invalid'

export interface ZkMoneyDeposit extends LocatedDeposit {
  senderKind: DepositSenderKind
}

export async function resolveDeposit(
  portalEvent: Log,
  params: ZkMoneyDepositParams,
  context: PrivacyRpcContext,
): Promise<ZkMoneyDeposit | undefined> {
  const receipt = await context.receipts.get(portalEvent.transactionHash)
  const located = locateDeposit(receipt, portalEvent, params)
  if (located === undefined) return undefined

  const senderKind = await classifyDepositSender(
    context.rpc,
    params,
    located.sender,
    portalEvent.blockNumber,
  )
  return { ...located, senderKind }
}

/** The factory checks the clone's code, immutable arguments and deterministic address. */
async function classifyDepositSender(
  rpc: IRpcClient,
  params: ZkMoneyDepositParams,
  sender: EthereumAddress,
  blockNumber: number,
): Promise<DepositSenderKind> {
  const [firstFactory] = params.sipaFactories
  assert(firstFactory !== undefined, 'No SIPA factory configured')
  const implementation = EthereumAddress(
    String(
      await callFactory(
        rpc,
        firstFactory.address,
        'cloneImplementation',
        sender,
        blockNumber,
      ),
    ),
  )
  const factory = params.sipaFactories.find(({ implementations }) =>
    implementations.includes(implementation),
  )
  if (factory === undefined) return 'direct'

  const vouched = await callFactory(
    rpc,
    factory.address,
    factory.authentication,
    sender,
    blockNumber,
  )
  return Number(vouched) > 0 ? 'sipa' : 'invalid'
}

async function callFactory(
  rpc: IRpcClient,
  factoryAddress: EthereumAddress,
  method: 'cloneImplementation' | ZkMoneySipaFactory['authentication'],
  sender: EthereumAddress,
  blockNumber: number,
): Promise<unknown> {
  const input = Bytes.fromHex(
    zkMoneyInterface.encodeFunctionData(method, [sender]),
  )
  const result = await rpc.call({ to: factoryAddress, input }, blockNumber)
  return zkMoneyInterface.decodeFunctionResult(method, result.toString())[0]
}
