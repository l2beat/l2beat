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
const LIBRARY_A = ChainSpecificAddress(
  'eth:0x3333333333333333333333333333333333333333',
)
const LIBRARY_B = ChainSpecificAddress(
  'eth:0x4444444444444444444444444444444444444444',
)
const NO_CALLS = Bytes.fromHex('0x00')
const ECRECOVER_CALL = Bytes.fromHex('0x600060006000600060015afa00')
const UNRESOLVED_JUMP = Bytes.fromHex('0x60003556')

function delegateCallTo(target: ChainSpecificAddress): Bytes {
  const hex = ChainSpecificAddress.address(target).slice(2)
  return Bytes.fromHex(`0x600060006000600073${hex}5af400`)
}

function staticCallTo(target: ChainSpecificAddress): Bytes {
  const hex = ChainSpecificAddress.address(target).slice(2)
  return Bytes.fromHex(`0x600060006000600073${hex}5afa00`)
}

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

  it('follows constant DELEGATECALL targets into linked libraries', async () => {
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      getBytecode: async (addr) => {
        if (addr === IMPLEMENTATION) return delegateCallTo(LIBRARY_A)
        if (addr === LIBRARY_A) return ECRECOVER_CALL
        return NO_CALLS
      },
    })
    const values = await getPrecompileValues(provider, PROXY, NO_CALLS, [
      IMPLEMENTATION,
    ])
    expect(values).toEqual({ $precompiles: ['ecrecover'] })
  })

  it('follows transitive DELEGATECALL chains and breaks cycles cleanly', async () => {
    const codeByAddr = new Map<string, Bytes>([
      [IMPLEMENTATION.toLowerCase(), delegateCallTo(LIBRARY_A)],
      [LIBRARY_A.toLowerCase(), delegateCallTo(LIBRARY_B)],
      // Cycle back to LIBRARY_A and also call ecrecover
      [
        LIBRARY_B.toLowerCase(),
        Bytes.fromHex(
          `0x600060006000600073${ChainSpecificAddress.address(LIBRARY_A).slice(2)}5af450600060006000600060015afa00`,
        ),
      ],
    ])
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      getBytecode: async (addr) =>
        codeByAddr.get(addr.toLowerCase()) ?? NO_CALLS,
    })
    const values = await getPrecompileValues(provider, PROXY, NO_CALLS, [
      IMPLEMENTATION,
    ])
    expect(values).toEqual({ $precompiles: ['ecrecover'] })
  })

  it('does not re-fetch implementations already scanned via DELEGATECALL from proxy shell', async () => {
    const fetched: ChainSpecificAddress[] = []
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      getBytecode: async (addr) => {
        fetched.push(addr)
        return ECRECOVER_CALL
      },
    })
    const values = await getPrecompileValues(
      provider,
      PROXY,
      delegateCallTo(IMPLEMENTATION),
      [IMPLEMENTATION],
      [ECRECOVER_CALL],
    )
    expect(values).toEqual({ $precompiles: ['ecrecover'] })
    expect(fetched).toEqual([])
  })

  it('does not follow STATICCALL targets into external contracts', async () => {
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      getBytecode: async () => {
        throw new Error('should not fetch STATICCALL target')
      },
    })
    const values = await getPrecompileValues(
      provider,
      PROXY,
      staticCallTo(LIBRARY_A),
      [],
    )
    expect(values).toEqual({})
  })

  it('scans compiler-linked libraries passed alongside bytecode', async () => {
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      getBytecode: async (addr) =>
        addr === LIBRARY_A ? ECRECOVER_CALL : NO_CALLS,
    })
    const values = await getPrecompileValues(
      provider,
      PROXY,
      NO_CALLS,
      [],
      [],
      [LIBRARY_A],
    )
    expect(values).toEqual({ $precompiles: ['ecrecover'] })
    expect(provider.getBytecode).toHaveBeenOnlyCalledWith(LIBRARY_A)
  })

  it('marks incomplete when DELEGATECALL depth exceeds the cap', async () => {
    const chain = [
      ChainSpecificAddress('eth:0x3333333333333333333333333333333333333331'),
      ChainSpecificAddress('eth:0x3333333333333333333333333333333333333332'),
      ChainSpecificAddress('eth:0x3333333333333333333333333333333333333333'),
      ChainSpecificAddress('eth:0x3333333333333333333333333333333333333334'),
      ChainSpecificAddress('eth:0x3333333333333333333333333333333333333335'),
    ]
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      getBytecode: async (addr) => {
        const idx = chain.findIndex(
          (a) => a.toLowerCase() === addr.toLowerCase(),
        )
        if (idx >= 0 && idx + 1 < chain.length) {
          const next = chain[idx + 1]
          if (next) return delegateCallTo(next)
        }
        return ECRECOVER_CALL
      },
    })
    const values = await getPrecompileValues(
      provider,
      PROXY,
      delegateCallTo(chain[0]!),
      [],
    )
    expect(values).toEqual({ $precompilesIncomplete: true })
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
