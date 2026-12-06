import { expect } from 'earl'
import type {
  PrivacyFlowIndexerConfig,
  StarknetPrivacyFlowIndexerConfig,
} from '../types'
import { getLiveProjectIds } from './createLivePrivacyFlowsLoops'

describe(getLiveProjectIds.name, () => {
  it('gives a project to a chain only when all its flows are there', () => {
    const config = {
      flowConfigs: [
        flow('only-ethereum', 'ethereum'),
        flow('only-base', 'base'),
        flow('both', 'ethereum'),
        flow('both', 'base'),
        flow('with-starknet', 'ethereum'),
      ] as PrivacyFlowIndexerConfig[],
      starknetFlowConfigs: [
        flow('with-starknet', 'starknet'),
      ] as StarknetPrivacyFlowIndexerConfig[],
    }

    expect(getLiveProjectIds(config, 'ethereum')).toEqual(['only-ethereum'])
    expect(getLiveProjectIds(config, 'base')).toEqual(['only-base'])
  })
})

function flow(projectId: string, chain: string) {
  return { projectId, chain }
}
