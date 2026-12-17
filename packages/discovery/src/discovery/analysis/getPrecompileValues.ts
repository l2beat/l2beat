import { type Bytes, ChainSpecificAddress, unique } from '@l2beat/shared-pure'
import type { ContractValue } from '../output/types'
import type { IProvider } from '../provider/IProvider'
import { type PrecompileName, scanPrecompileCalls } from './precompileCalls'

const SUPPORTED_CHAIN = 'ethereum'
const MAX_DELEGATECALL_DEPTH = 4
const MAX_DELEGATECALL_TARGETS = 64

export async function getPrecompileValues(
  provider: IProvider,
  address: ChainSpecificAddress,
  code: Bytes,
  implementations: ChainSpecificAddress[],
  prefetchedImplCodes?: Bytes[],
  libraries: ChainSpecificAddress[] = [],
): Promise<Record<string, ContractValue>> {
  if (provider.chain !== SUPPORTED_CHAIN) {
    return {}
  }
  const uniqueImpls = unique(implementations).filter((i) => i !== address)
  const implCodes =
    prefetchedImplCodes ??
    (await Promise.all(uniqueImpls.map((impl) => provider.getBytecode(impl))))

  const visited = new Set<string>([
    address.toLowerCase(),
    ...uniqueImpls.map((impl) => impl.toLowerCase()),
  ])
  const precompiles = new Set<PrecompileName>()
  let complete = true
  let extraTargets = 0
  const queue: { address: ChainSpecificAddress; depth: number }[] = []

  const enqueue = (target: ChainSpecificAddress, depth: number) => {
    const key = target.toLowerCase()
    if (visited.has(key)) {
      return
    }
    if (
      depth > MAX_DELEGATECALL_DEPTH ||
      extraTargets >= MAX_DELEGATECALL_TARGETS
    ) {
      complete = false
      return
    }
    visited.add(key)
    extraTargets++
    queue.push({ address: target, depth })
  }

  const scanBytecode = (bytecode: Bytes, nextDepth: number) => {
    const result = scanPrecompileCalls(bytecode)
    for (const call of result.calls) {
      precompiles.add(call.precompile)
    }
    if (!result.complete) {
      complete = false
    }
    for (const target of result.delegateCallTargets) {
      enqueue(ChainSpecificAddress.fromLong(provider.chain, target), nextDepth)
    }
  }

  scanBytecode(code, 1)
  for (const bytecode of implCodes) {
    scanBytecode(bytecode, 1)
  }
  for (const library of libraries) {
    enqueue(library, 1)
  }

  while (queue.length > 0) {
    const batch = queue.splice(0, queue.length)
    const bytecodes = await Promise.all(
      batch.map((item) => provider.getBytecode(item.address)),
    )
    for (let i = 0; i < batch.length; i++) {
      const item = batch[i]
      const bytecode = bytecodes[i]
      if (item !== undefined && bytecode !== undefined) {
        scanBytecode(bytecode, item.depth + 1)
      }
    }
  }

  const values: Record<string, ContractValue> = {}
  if (precompiles.size > 0) {
    values.$precompiles = [...precompiles].sort()
  }
  if (!complete) {
    values.$precompilesIncomplete = true
  }
  return values
}
