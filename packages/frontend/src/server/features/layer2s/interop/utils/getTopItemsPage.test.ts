import { expect } from 'earl'
import type { TokenData, TokenFlowData } from '../types'
import { getTopItemsPage } from './getTopItemsPage'

describe(getTopItemsPage.name, () => {
  // Why: a protocol page asks for all its tokens at once, and a token can have
  // hundreds of flows, of which the table shows three.
  // How: 'wide' leads only when all its flows count, so cutting them before
  // sorting would put 'narrow' first.
  it('sorts by all flows and returns the three busiest of each token', () => {
    const wide = token('wide', [40, 30, 20, 10, 10, 10])
    const narrow = token('narrow', [50, 45])

    const page = getTopItemsPage([narrow, wide], {
      sort: [{ id: 'flows', desc: true }],
    })

    expect(
      page.items.map((item) => [item.id, item.flows.map((f) => f.volume)]),
    ).toEqual([
      ['wide', [40, 30, 20]],
      ['narrow', [50, 45]],
    ])
  })
})

function token(id: string, volumes: number[]): TokenData {
  return {
    id,
    symbol: id,
    issuer: null,
    iconUrl: '',
    topProtocol: undefined,
    volume: 0,
    transferCount: 0,
    avgDuration: null,
    avgValue: null,
    minTransferValueUsd: undefined,
    maxTransferValueUsd: undefined,
    netMintedValue: undefined,
    flows: volumes.map(flow),
  }
}

function flow(volume: number): TokenFlowData {
  return {
    srcChain: { id: 'ethereum', iconUrl: undefined },
    dstChain: { id: 'base', iconUrl: undefined },
    volume,
  }
}
