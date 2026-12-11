import { Bytes, ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import type { IProvider } from '../provider/IProvider'
import { getPrecompileValues } from './getPrecompileValues'

const PROXY = ChainSpecificAddress(
  'eth:0x1111111111111111111111111111111111111111',
)
const IMPLEMENTATION = ChainSpecificAddress(
  'eth:0x2222222222222222222222222222222222222222',
)
const NO_CALLS = Bytes.fromHex('0x00')
const ECRECOVER_CALL = Bytes.fromHex('0x600060006000600060015afa00')
const UNRESOLVED_JUMP = Bytes.fromHex('0x60003556')

describe(getPrecompileValues.name, () => {
  it('reports the precompiles the implementations call', async () => {
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      getBytecode: async () => ECRECOVER_CALL,
    })
    const values = await getPrecompileValues(provider, PROXY, NO_CALLS, [
      IMPLEMENTATION,
    ])
    expect(values).toEqual({ $precompiles: ['ecrecover'] })
    expect(provider.getBytecode).toHaveBeenOnlyCalledWith(IMPLEMENTATION)
  })

  it('reports nothing for a contract that calls no precompile', async () => {
    const provider = mockObject<IProvider>({ chain: 'ethereum' })
    expect(await getPrecompileValues(provider, PROXY, NO_CALLS, [])).toEqual({})
  })

  it('marks an incomplete scan', async () => {
    const provider = mockObject<IProvider>({ chain: 'ethereum' })
    const values = await getPrecompileValues(
      provider,
      PROXY,
      UNRESOLVED_JUMP,
      [],
    )
    expect(values).toEqual({ $precompilesIncomplete: true })
  })

  it('skips chains other than Ethereum', async () => {
    const provider = mockObject<IProvider>({ chain: 'arbitrum' })
    const values = await getPrecompileValues(
      provider,
      PROXY,
      ECRECOVER_CALL,
      [],
    )
    expect(values).toEqual({})
  })
})
