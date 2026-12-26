import { ChainSpecificAddress, EthereumAddress } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { utils } from 'ethers'

import type { IProvider } from '../../provider/IProvider'
import { callMethod } from './callMethod'

describe('callMethod', () => {
  const ADDRESS = ChainSpecificAddress.random()

  it('decodes multiple return values', async () => {
    const RESULT_VALUE = EthereumAddress.random().toString()

    const abi = new utils.Interface([
      'function testFunction() view returns (address r1, uint64 r2, address r3, uint64 r4)',
    ])

    const provider = mockObject<IProvider>({
      callMethod: async <T>() =>
        abi.decodeFunctionResult(
          'testFunction',
          abi.encodeFunctionResult('testFunction', [
            RESULT_VALUE,
            1234,
            RESULT_VALUE,
            5678,
          ]),
        ) as T,
    })

    const result = await callMethod(
      provider,
      ADDRESS,
      abi.getFunction('testFunction'),
      [],
    )

    expect(result.value).toEqual([RESULT_VALUE, 1234, RESULT_VALUE, 5678])
  })
})
