import { Logger } from '@l2beat/backend-tools'
import { expect } from 'earl'
import { RpcReplay } from './replay'
import { ExampleInputs } from './service'

describe('RpcReplay.getBlockHeaders', () => {
  it('preserves request order and rejects headers stored under the wrong number', async () => {
    const inputs = new ExampleInputs()
    const rpc = new RpcReplay({
      chain: 'ethereum',
      inputs,
      logger: Logger.SILENT,
    })
    inputs.writeRpc('ethereum.block.100.false', { number: 100 })
    inputs.writeRpc('ethereum.block.101.false', { number: 101 })
    const blocks = await rpc.getBlockHeaders([101, 100])
    expect(blocks.map((block) => block.number)).toEqual([101, 100])

    inputs.writeRpc('ethereum.block.100.false', { number: 101 })
    await expect(rpc.getBlockHeaders([101, 100])).toBeRejectedWith(
      'Unexpected block number',
    )
  })
})
