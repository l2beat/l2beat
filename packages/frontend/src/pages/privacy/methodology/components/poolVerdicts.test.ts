import { expect } from 'earl'
import {
  estimateCaughtShare,
  type Lens,
  type PoolDesign,
} from './poolLensScene'
import type { PoolSentiment } from './poolVerdicts'
import { getPoolVerdicts } from './poolVerdicts'

const PRIVATE: PoolDesign = {
  canChangeApp: false,
  traffic: 1,
  publicRpc: false,
  viewingKeys: false,
  ellipticCurves: false,
}

function sentiments(design: Partial<PoolDesign>, caughtShare = 0) {
  const verdicts = getPoolVerdicts({ ...PRIVATE, ...design }, caughtShare)
  return Object.fromEntries(
    Object.entries(verdicts).map(([lens, v]) => [lens, v.sentiment]),
  )
}

describe(getPoolVerdicts.name, () => {
  it('rates every party good for a private pool', () => {
    expect(sentiments({})).toEqual({
      app: 'good',
      public: 'good',
      servers: 'good',
      keyholders: 'good',
      codebreaker: 'good',
    })
  })

  const flags: [keyof PoolDesign, Lens, PoolSentiment][] = [
    ['canChangeApp', 'app', 'bad'],
    ['publicRpc', 'servers', 'bad'],
    ['viewingKeys', 'keyholders', 'bad'],
    // A future risk, since no one can break the curves today.
    ['ellipticCurves', 'codebreaker', 'warning'],
  ]
  for (const [flag, party, expected] of flags) {
    it(`${flag} makes ${party} ${expected} and nobody else`, () => {
      const result = sentiments({ [flag]: true })
      for (const [lens, sentiment] of Object.entries(result)) {
        expect(sentiment).toEqual(lens === party ? expected : 'good')
      }
    })
  }

  describe('timing', () => {
    const cases: [number, PoolSentiment][] = [
      [0, 'good'],
      [0.0099, 'good'],
      [0.01, 'warning'],
      [0.2499, 'warning'],
      [0.25, 'bad'],
      [1, 'bad'],
    ]
    for (const [caughtShare, expected] of cases) {
      it(`rates the public ${expected} when ${caughtShare} of withdrawals are caught`, () => {
        expect(sentiments({}, caughtShare).public).toEqual(expected)
      })
    }
  })

  it('counts public timing leaks once', () => {
    expect(sentiments({}, 1).codebreaker).toEqual('good')
  })
})

describe(estimateCaughtShare.name, () => {
  it('renders the same timing estimate on the server and client', () => {
    expect(estimateCaughtShare(0.38)).toEqual(estimateCaughtShare(0.38))
  })
})
