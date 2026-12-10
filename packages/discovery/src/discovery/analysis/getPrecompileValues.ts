import {
  type Bytes,
  type ChainSpecificAddress,
  unique,
} from '@l2beat/shared-pure'
import type { ContractValue } from '../output/types'
import type { IProvider } from '../provider/IProvider'
import { findPrecompileCalls, type PrecompileName } from './precompileCalls'

const SUPPORTED_CHAIN = 'ethereum'

export async function getPrecompileValues(
  provider: IProvider,
  address: ChainSpecificAddress,
  code: Bytes,
  implementations: ChainSpecificAddress[],
): Promise<Record<string, ContractValue>> {
  if (provider.chain !== SUPPORTED_CHAIN) {
    return {}
  }
  const codes = [code]
  for (const implementation of unique(implementations)) {
    if (implementation !== address) {
      codes.push(await provider.getBytecode(implementation))
    }
  }

  const precompiles = new Set<PrecompileName>()
  let complete = true
  for (const bytecode of codes) {
    const result = findPrecompileCalls(bytecode)
    for (const call of result.calls) {
      precompiles.add(call.precompile)
    }
    if (!result.complete) {
      complete = false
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
