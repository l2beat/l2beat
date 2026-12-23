import type { ContractValue } from '@l2beat/discovery'
import { expect, mockObject } from 'earl'
import type { ProjectDiscovery } from '../discovery/ProjectDiscovery'
import { getSequencerInboxTiming } from './orbitStack'

describe(getSequencerInboxTiming.name, () => {
  it('counts host chain blocks after BoLD', () => {
    const { selfSequencingDelaySeconds } = getSequencerInboxTiming({
      discovery: mockDiscovery({
        isPostBoLD: true,
        maxTimeVariation: {
          delayBlocks: 100,
          futureBlocks: 1,
          delaySeconds: 5_000,
          futureSeconds: 1,
        },
      }),
      blockNumberOpcodeTimeSeconds: 2,
    })

    expect(selfSequencingDelaySeconds).toEqual(200)
  })

  it('uses the timestamp limit before BoLD', () => {
    const { selfSequencingDelaySeconds } = getSequencerInboxTiming({
      discovery: mockDiscovery({
        isPostBoLD: false,
        maxTimeVariation: [100, 1, 5_000, 1],
      }),
      blockNumberOpcodeTimeSeconds: 2,
    })

    expect(selfSequencingDelaySeconds).toEqual(5_000)
  })
})

function mockDiscovery(values: Record<string, ContractValue>) {
  return mockObject<ProjectDiscovery>({
    getContractValue: <T extends ContractValue>(_: string, key: string) =>
      values[key] as T,
  })
}
