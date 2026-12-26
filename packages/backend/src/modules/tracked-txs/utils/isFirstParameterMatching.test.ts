import type { TrackedTxSharedBridgeConfig } from '@l2beat/shared'
import { EthereumAddress } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import {
  elasticChainSharedBridgeChainId,
  elasticChainSharedBridgeCommitBatchesInput,
  elasticChainSharedBridgeCommitBatchesSignature,
  elasticChainSharedBridgeExecuteBatchesPost29Input,
  elasticChainSharedBridgeExecuteBatchesPost29Signature,
  gatewaySharedBridgeChainAddress,
} from '../../../test/sharedBridge'
import { isFistParameterMatching } from './isFirstParameterMatching'

describe(isFistParameterMatching.name, () => {
  describe('Elastic Chain Shared Bridge', () => {
    it('commitBatches', () => {
      const mockSharedBridgeConfig = mockObject<TrackedTxSharedBridgeConfig>({
        firstParameter: elasticChainSharedBridgeChainId,
        signature: elasticChainSharedBridgeCommitBatchesSignature,
      })

      const result = isFistParameterMatching(
        elasticChainSharedBridgeCommitBatchesInput,
        mockSharedBridgeConfig,
      )

      expect(result).toEqual(true)
    })
  })

  describe('Elastic Chain Shared Bridge (post v29)', () => {
    it('executeBatches with correct chainAddress', () => {
      const mockSharedBridgeConfig = mockObject<TrackedTxSharedBridgeConfig>({
        firstParameter: EthereumAddress(gatewaySharedBridgeChainAddress),
        signature: elasticChainSharedBridgeExecuteBatchesPost29Signature,
      })

      const result = isFistParameterMatching(
        elasticChainSharedBridgeExecuteBatchesPost29Input,
        mockSharedBridgeConfig,
      )

      expect(result).toEqual(true)
    })

    it('executeBatches with incorrect chainAddress', () => {
      const mockSharedBridgeConfig = mockObject<TrackedTxSharedBridgeConfig>({
        firstParameter: EthereumAddress.random(),
        signature: elasticChainSharedBridgeExecuteBatchesPost29Signature,
      })

      const result = isFistParameterMatching(
        elasticChainSharedBridgeExecuteBatchesPost29Input,
        mockSharedBridgeConfig,
      )

      expect(result).toEqual(false)
    })
  })
})
