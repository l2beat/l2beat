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
  prefetchedImplCodes?: Bytes[],
): Promise<Record<string, ContractValue>> {
  if (provider.chain !== SUPPORTED_CHAIN) {
    return {}
  }
  const uniqueImpls = unique(implementations).filter((i) => i !== address)
  const implCodes =
    prefetchedImplCodes ??
    (await Promise.all(uniqueImpls.map((impl) => provider.getBytecode(impl))))

  const shellResult = findPrecompileCalls(code)
  const shellPrecompiles = new Set<PrecompileName>()
  for (const call of shellResult.calls) {
    shellPrecompiles.add(call.precompile)
  }

  const precompiles = new Set<PrecompileName>(shellPrecompiles)
  let complete = shellResult.complete
  for (const bytecode of implCodes) {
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
  if (uniqueImpls.length > 0 && shellPrecompiles.size > 0) {
    values.$proxyShellPrecompiles = [...shellPrecompiles].sort()
  }
  if (!complete) {
    values.$precompilesIncomplete = true
  }
  return values
}
