import { expect } from 'earl'
import { EXPLORER_URLS, getExplorerTxUrl } from './explorers'

describe('getExplorerTxUrl', () => {

  it('preserves a nested path when swapping /address', () => {
    expect(getExplorerTxUrl('jovay')).toEqual('https://explorer.jovay.io/l2/tx')
  })
})

describe('EXPLORER_URLS', () => {
  it('points every chain at its address page', () => {
    for (const url of Object.values(EXPLORER_URLS)) {
      expect(url.endsWith('/address')).toEqual(true)
    }
  })
})
