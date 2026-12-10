import { Bytes, ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import type { IProvider } from '../provider/IProvider'
import { MANUAL_DETECTORS, ProxyDetector } from './ProxyDetector'
import type { ProxyDetails } from './types'

describe(ProxyDetector.name, () => {
  const address = ChainSpecificAddress.random()
  const implementation = ChainSpecificAddress.random()
  const provider = mockObject<IProvider>({
    getBytecode: mockFn().returns(Bytes.fromHex('0xdeadbeeff4')),
    getDeployment: mockFn().returns(undefined),
  })

  const FIRST_DETAILS: ProxyDetails = {
    type: 'EIP1967 proxy',
    values: {
      $admin: ChainSpecificAddress.random().toString(),
      $implementation: implementation,
    },
  }

  const SECOND_DETAILS: ProxyDetails = {
    type: 'EIP1967 proxy',
    values: {
      $admin: ChainSpecificAddress.random().toString(),
      $implementation: implementation,
    },
  }

  it('detects eoa when no code', async () => {
    const detector = new ProxyDetector(
      [async () => undefined, async () => undefined],
      [],
    )

    const provider = mockObject<IProvider>({
      getBytecode: mockFn().returns(Bytes.EMPTY),
      getDeployment: mockFn().returns(undefined),
    })
    const result = await detector.detectProxy(provider, address)

    expect(result).toEqual({
      type: 'EOA',
      deployment: undefined,
      values: {},
      addresses: [],
    })
  })

  it('detects EIP7702 eoa', async () => {
    const detector = new ProxyDetector(
      [async () => undefined, async () => undefined],
      [],
    )

    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      getBytecode: mockFn().returns(
        Bytes.fromHex('0xef0100').concat(
          Bytes.fromHex(
            ChainSpecificAddress.address(implementation).toString(),
          ),
        ),
      ),
      getDeployment: mockFn().returns(undefined),
    })
    const result = await detector.detectProxy(provider, address)

    expect(result).toEqual({
      type: 'EIP7702 EOA',
      deployment: undefined,
      values: {
        $implementation: implementation,
      },
      addresses: [implementation],
    })
  })

  it('detects no proxy as immutable', async () => {
    const detector = new ProxyDetector(
      [async () => undefined, async () => undefined],
      [],
    )
    const result = await detector.detectProxy(provider, address)

    expect(result).toEqual({
      type: 'immutable',
      deployment: undefined,
      values: { $immutable: true },
      addresses: [address],
    })
  })

  it('detects the first proxy', async () => {
    const detector = new ProxyDetector(
      [async () => undefined, async () => FIRST_DETAILS],
      [async () => undefined, async () => SECOND_DETAILS],
    )

    const result = await detector.detectProxy(provider, address)

    expect(result).toEqual({
      ...FIRST_DETAILS,
      deployment: undefined,
      addresses: [address, implementation],
    })
  })

  it('detects a manual proxy', async () => {
    const detector = new ProxyDetector([], [], {
      ...MANUAL_DETECTORS,
      'call implementation proxy': async () => FIRST_DETAILS,
    })
    const result = await detector.detectProxy(
      provider,
      address,
      'call implementation proxy',
    )

    expect(result).toEqual({
      ...FIRST_DETAILS,
      deployment: undefined,
      addresses: [address, implementation],
    })
  })

  it('starts the rare detectors with the common ones, which still win', async () => {
    const started: string[] = []
    const detector = new ProxyDetector(
      [
        async () => {
          started.push('common')
          await Promise.resolve()
          return FIRST_DETAILS
        },
      ],
      [
        async () => {
          started.push('rare')
          return SECOND_DETAILS
        },
        async () => {
          started.push('failing rare')
          throw new Error('rare detector failed')
        },
      ],
    )

    const result = await detector.detectProxy(provider, address)

    expect(started).toEqual(['common', 'rare', 'failing rare'])
    expect(result).toEqual({
      ...FIRST_DETAILS,
      deployment: undefined,
      addresses: [address, implementation],
    })
  })

  it('fails when no common detector matches and a rare one fails', async () => {
    const detector = new ProxyDetector(
      [async () => undefined],
      [
        async () => SECOND_DETAILS,
        async () => {
          throw new Error('rare detector failed')
        },
      ],
    )

    await expect(detector.detectProxy(provider, address)).toBeRejectedWith(
      'rare detector failed',
    )
  })
})
