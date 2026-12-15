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

  const flags: [keyof PoolDesign, Lens[]][] = [
    ['canChangeApp', ['app']],
    ['publicRpc', ['servers']],
    ['viewingKeys', ['keyholders']],
    ['ellipticCurves', ['codebreaker']],
  ]
  for (const [flag, bad] of flags) {
    it(`${flag} makes ${bad.join(', ')} bad and nobody else`, () => {
      const result = sentiments({ [flag]: true })
      for (const [lens, sentiment] of Object.entries(result)) {
        expect(sentiment).toEqual(bad.includes(lens as Lens) ? 'bad' : 'good')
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

  it('Codebreaker inherits timing leaks from Public', () => {
    const { codebreaker } = getPoolVerdicts(PRIVATE, 0.1)
    expect(codebreaker.sentiment).toEqual('warning')
    expect(codebreaker.inheritedFrom).toEqual('public')
  })
  it('keeps the stronger cryptographic verdict', () => {
    const { codebreaker } = getPoolVerdicts(
      { ...PRIVATE, ellipticCurves: true },
      0.1,
    )
    expect(codebreaker.sentiment).toEqual('bad')
    expect(codebreaker.inheritedFrom).toEqual(undefined)
  })
})

describe(estimateCaughtShare.name, () => {
  it('renders the same timing estimate on the server and client', () => {
    expect(estimateCaughtShare(0.38)).toEqual(estimateCaughtShare(0.38))
  })
})
