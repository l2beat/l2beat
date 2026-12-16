import { Bytes, EthereumAddress } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'

import { type CallProvider, MulticallClient } from './MulticallClient'
import {
  decodeMulticall3,
  encodeMulticall3,
  multicallInterface,
} from './MulticallConfig'
import type { MulticallConfig } from './types'

describe(MulticallClient.name, () => {
  const ADDRESS_A = EthereumAddress('0x' + 'a'.repeat(40))
  const ADDRESS_B = EthereumAddress('0x' + 'b'.repeat(40))
  const ADDRESS_C = EthereumAddress('0x' + 'c'.repeat(40))

  const ADDRESS_3 = EthereumAddress('0x' + '3'.repeat(40))

  const MULTICALL3_BLOCK = 3_333
  const BATCH_SIZE = 3
  const TEST_MULTICALL_CONFIG: MulticallConfig = {
    sinceBlock: MULTICALL3_BLOCK,
    batchSize: BATCH_SIZE,
    address: ADDRESS_3,
    encodeBatch: encodeMulticall3,
    decodeBatch: decodeMulticall3,
  }

  interface Call {
    address?: EthereumAddress
    data?: Bytes
  }

  it('falls back to individual requests for old block numbers', async () => {
    const calls: Call[] = []
    const discoveryProvider = mockObject<CallProvider>({
      async call(address, data) {
        calls.push({ address: address, data })
        return data
      },
    })

    const multicallClient = new MulticallClient(
      discoveryProvider,
      TEST_MULTICALL_CONFIG,
    )
    const blockNumber = MULTICALL3_BLOCK - 1
    const result = await multicallClient.multicall(
      [
        { address: ADDRESS_A, data: Bytes.fromHex('0x123456') },
        { address: ADDRESS_B, data: Bytes.fromHex('0x') },
        { address: ADDRESS_C, data: Bytes.fromHex('0xdeadbeef') },
      ],
      blockNumber,
    )
    expect(result).toEqual([
      { success: true, data: Bytes.fromHex('0x123456') },
      // empty result is treated as unsuccessful!
      { success: false, data: Bytes.fromHex('0x') },
      { success: true, data: Bytes.fromHex('0xdeadbeef') },
    ])
    expect(calls).toEqual([
      { address: ADDRESS_A, data: Bytes.fromHex('0x123456') },
      { address: ADDRESS_B, data: Bytes.fromHex('0x') },
      { address: ADDRESS_C, data: Bytes.fromHex('0xdeadbeef') },
    ])
  })

  it('uses multicall for new blocks', async () => {
    const calls: Call[] = []
    const discoveryProvider = mockObject<CallProvider>({
      async call(address, data) {
        calls.push({ address, data })
        return Bytes.fromHex(
          multicallInterface.encodeFunctionResult('tryAggregate', [
            [
              [true, '0x12'],
              [false, '0x0f00'],
              [true, '0x'],
            ],
          ]),
        )
      },
    })

    const multicallClient = new MulticallClient(
      discoveryProvider,
      TEST_MULTICALL_CONFIG,
    )
    const blockNumber = MULTICALL3_BLOCK + 1

    const result = await multicallClient.multicall(
      [
        { address: ADDRESS_A, data: Bytes.fromHex('0x123456') },
        { address: ADDRESS_B, data: Bytes.fromHex('0x') },
        { address: ADDRESS_C, data: Bytes.fromHex('0xdeadbeef') },
      ],
      blockNumber,
    )
    expect(result).toEqual([
      { success: true, data: Bytes.fromHex('0x12') },
      { success: false, data: Bytes.fromHex('0x0f00') },
      { success: false, data: Bytes.fromHex('0x') },
    ])
    expect(calls).toEqual([
      {
        address: ADDRESS_3,
        data: encodeMulticall3([
          { address: ADDRESS_A, data: Bytes.fromHex('0x123456') },
          { address: ADDRESS_B, data: Bytes.fromHex('0x') },
          { address: ADDRESS_C, data: Bytes.fromHex('0xdeadbeef') },
        ]),
      },
    ])
  })

  it('batches calls', async () => {
    const calls: number[] = []
    const discoveryProvider = mockObject<CallProvider>({
      async call(_, data) {
        const callCount: number = multicallInterface.decodeFunctionData(
          'tryAggregate',
          data.toString(),
        )[1].length
        calls.push(callCount)
        return Bytes.fromHex(
          multicallInterface.encodeFunctionResult('tryAggregate', [
            new Array(callCount).fill(0).map(() => [true, '0x1234']),
          ]),
        )
      },
    })

    const multicallClient = new MulticallClient(
      discoveryProvider,
      TEST_MULTICALL_CONFIG,
    )
    const blockNumber = MULTICALL3_BLOCK + 1

    const result = await multicallClient.multicall(
      new Array(BATCH_SIZE * 2 + 1).fill(0).map(() => ({
        address: ADDRESS_A,
        data: Bytes.fromHex('0x123456'),
      })),
      blockNumber,
    )
    expect(result.length).toEqual(BATCH_SIZE * 2 + 1)
    expect(calls).toEqual([BATCH_SIZE, BATCH_SIZE, 1])
  })

  it('offers a named interface', async () => {
    const discoveryProvider = mockObject<CallProvider>({
      async call() {
        return Bytes.fromHex(
          multicallInterface.encodeFunctionResult('tryAggregate', [
            [
              [true, '0x1234'],
              [false, '0xdead'],
            ],
          ]),
        )
      },
    })

    const multicallClient = new MulticallClient(
      discoveryProvider,
      TEST_MULTICALL_CONFIG,
    )
    const blockNumber = MULTICALL3_BLOCK + 1

    const result = await multicallClient.multicallNamed(
      {
        foo: [{ address: ADDRESS_A, data: Bytes.fromHex('0x123456') }],
        bar: [{ address: ADDRESS_B, data: Bytes.fromHex('0x') }],
      },
      blockNumber,
    )

    expect(result).toEqual({
      foo: [{ success: true, data: Bytes.fromHex('0x1234') }],
      bar: [{ success: false, data: Bytes.fromHex('0xdead') }],
    })
  })

  const outOfGasMessage = [
    'out of gas', // normal
    'out of gas: out of gas', // whatever QuickNode is doing...
  ]

  for (const message of outOfGasMessage) {
    it(`recalls everything individually if [${message}]`, async () => {
      // NOTE(radomski): Amazing gambit ethers
      const error = new Error('bad') as any
      error['error'] = { error: { code: 123, message } }

      const discoveryProvider = mockObject<CallProvider>({
        call: mockFn().throwsOnce(error).returns(Bytes.fromHex('0x42ab')),
      })

      const multicallClient = new MulticallClient(
        discoveryProvider,
        TEST_MULTICALL_CONFIG,
      )
      const blockNumber = MULTICALL3_BLOCK + 1
      const result = await multicallClient.multicall(
        [
          { address: ADDRESS_A, data: Bytes.fromHex('0x123456') },
          { address: ADDRESS_B, data: Bytes.fromHex('0x') },
          { address: ADDRESS_C, data: Bytes.fromHex('0xdeadbeef') },
        ],
        blockNumber,
      )

      expect(result).toEqual([
        { success: true, data: Bytes.fromHex('0x42ab') },
        { success: true, data: Bytes.fromHex('0x42ab') },
        { success: true, data: Bytes.fromHex('0x42ab') },
      ])
    })
  }

  // Method: the node runs out of gas on every batch that holds the request
  // to BAD and answers every other request with its own calldata. The batch
  // of ten splits into four parts; only the part with BAD splits again, into
  // requests sent one by one.
  it('splits a batch that runs out of gas, down to the request that burns it', async () => {
    const BAD = EthereumAddress('0x' + 'f'.repeat(40))
    const outOfGas = new Error('bad') as any
    outOfGas['error'] = { error: { code: 123, message: 'out of gas' } }
    const sent: number[] = []

    const discoveryProvider = mockObject<CallProvider>({
      async call(address, data) {
        if (address !== ADDRESS_3) {
          sent.push(1)
          if (address === BAD) {
            throw new Error('execution reverted')
          }
          return data
        }
        const [, calls] = multicallInterface.decodeFunctionData(
          'tryAggregate',
          data.toString(),
        ) as unknown as [boolean, [string, string][]]
        sent.push(calls.length)
        if (calls.some(([target]) => EthereumAddress(target) === BAD)) {
          throw outOfGas
        }
        return Bytes.fromHex(
          multicallInterface.encodeFunctionResult('tryAggregate', [
            calls.map(([, callData]) => [true, callData]),
          ]),
        )
      },
    })
    const multicallClient = new MulticallClient(discoveryProvider, {
      ...TEST_MULTICALL_CONFIG,
      batchSize: 150,
    })
    const requests = Array.from({ length: 10 }, (_, i) => ({
      address: i === 3 ? BAD : ADDRESS_A,
      data: Bytes.fromNumber(i + 1),
    }))

    const result = await multicallClient.multicall(
      requests,
      MULTICALL3_BLOCK + 1,
    )

    expect(result).toEqual(
      requests.map((request, i) =>
        i === 3
          ? { success: false, data: Bytes.EMPTY }
          : { success: true, data: request.data },
      ),
    )
    expect(sent).toEqual([10, 3, 3, 3, 1, 1, 1, 1])
  })

  // Method: a batch with two calls to BURNER runs out of gas; a batch with
  // one completes, but fails every HEAVY call after the burner, as a heavy
  // getter starved of gas would. Called by itself, HEAVY answers. The batch
  // of 8 splits into parts of 2, each a burner followed by a heavy getter.
  it('calls by itself a request that failed in a part of a split batch', async () => {
    const BURNER = EthereumAddress('0x' + 'e'.repeat(40))
    const HEAVY = EthereumAddress('0x' + 'd'.repeat(40))
    const outOfGas = new Error('bad') as any
    outOfGas['error'] = { error: { code: 123, message: 'out of gas' } }
    const sent: number[] = []

    const discoveryProvider = mockObject<CallProvider>({
      async call(address, data) {
        if (address !== ADDRESS_3) {
          sent.push(1)
          if (address === BURNER) {
            throw new Error('execution reverted')
          }
          return data
        }
        const [, calls] = multicallInterface.decodeFunctionData(
          'tryAggregate',
          data.toString(),
        ) as unknown as [boolean, [string, string][]]
        sent.push(calls.length)
        const targets = calls.map(([target]) => EthereumAddress(target))
        if (targets.filter((target) => target === BURNER).length > 1) {
          throw outOfGas
        }
        let burnt = false
        return Bytes.fromHex(
          multicallInterface.encodeFunctionResult('tryAggregate', [
            calls.map(([, callData], i) => {
              burnt ||= targets[i] === BURNER
              const fails =
                targets[i] === BURNER || (burnt && targets[i] === HEAVY)
              return [!fails, fails ? '0x' : callData]
            }),
          ]),
        )
      },
    })
    const multicallClient = new MulticallClient(discoveryProvider, {
      ...TEST_MULTICALL_CONFIG,
      batchSize: 150,
    })
    const requests = Array.from({ length: 8 }, (_, i) => ({
      address: i % 4 === 0 ? BURNER : i % 4 === 1 ? HEAVY : ADDRESS_A,
      data: Bytes.fromNumber(i + 1),
    }))

    const result = await multicallClient.multicall(
      requests,
      MULTICALL3_BLOCK + 1,
    )

    expect(result).toEqual(
      requests.map((request) =>
        request.address === BURNER
          ? { success: false, data: Bytes.EMPTY }
          : { success: true, data: request.data },
      ),
    )
    expect(sent).toEqual([8, 2, 2, 2, 2, 1, 1, 1, 1])
  })
})
