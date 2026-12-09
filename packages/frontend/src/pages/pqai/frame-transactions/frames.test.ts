import { expect } from 'earl'
import { EXAMPLES, MEMPOOL_PREFIXES } from './content'
import {
  type FrameSpec,
  prefixLength,
  RELAYED_SHAPES,
  simulate,
} from './frames'

const PROOF: FrameSpec = { mode: 'PROOF', target: 'secp256k1' }
const SELF_VERIFY: FrameSpec = {
  mode: 'VERIFY',
  target: 'sender',
  scope: 'both',
}
const ONLY_VERIFY: FrameSpec = {
  mode: 'VERIFY',
  target: 'sender',
  scope: 'execution',
}
const PAY: FrameSpec = { mode: 'VERIFY', target: 'paymaster', scope: 'payment' }
const CALL: FrameSpec = { mode: 'SENDER', target: 'contract' }
const DEPLOY: FrameSpec = { mode: 'DEFAULT', target: 'factory' }

describe(simulate.name, () => {
  for (const example of EXAMPLES) {
    it(`agrees with the "${example.id}" example`, () => {
      const verdict = simulate(example.frames)
      expect(verdict.invalid).toEqual(undefined)
      expect(verdict.mempool?.relayed).toEqual(
        example.mempool.startsWith('Relayed'),
      )
    })
  }

  it('names the same relayed shapes as the mempool section', () => {
    expect(RELAYED_SHAPES.map((s) => s.name)).toEqual(
      MEMPOOL_PREFIXES.map((p) => p.name),
    )
  })

  it('rejects a SENDER frame before execution is approved', () => {
    expect(simulate([PROOF, CALL, SELF_VERIFY]).invalid?.frame).toEqual(1)
  })

  it('rejects payment approved before execution', () => {
    expect(simulate([PROOF, PAY, ONLY_VERIFY]).invalid?.frame).toEqual(1)
  })

  it('rejects a second approval of the same scope', () => {
    expect(simulate([SELF_VERIFY, SELF_VERIFY]).invalid?.frame).toEqual(1)
  })

  it('rejects a transaction where no one pays', () => {
    const verdict = simulate([PROOF, ONLY_VERIFY, CALL])
    expect(verdict.invalid).not.toEqual(undefined)
    expect(verdict.invalid?.frame).toEqual(undefined)
  })

  it('rejects proof frames after other frames', () => {
    expect(simulate([SELF_VERIFY, PROOF]).invalid?.frame).toEqual(1)
  })

  it('rejects execution approved by anyone but the sender', () => {
    const verdict = simulate([{ ...PAY, scope: 'both' }])
    expect(verdict.invalid?.frame).toEqual(0)
  })

  it('rejects a batch that ends the transaction or holds a VERIFY frame', () => {
    expect(
      simulate([SELF_VERIFY, { ...CALL, batch: true }]).invalid?.frame,
    ).toEqual(1)
    expect(
      simulate([ONLY_VERIFY, { ...CALL, batch: true }, PAY]).invalid?.frame,
    ).toEqual(1)
  })

  it('rejects flags on the expiry frame and a second expiry frame', () => {
    const expiry: FrameSpec = { mode: 'VERIFY', target: 'expiry' }
    expect(
      simulate([{ ...expiry, scope: 'payment' }, SELF_VERIFY]).invalid?.frame,
    ).toEqual(0)
    expect(simulate([expiry, expiry, SELF_VERIFY]).invalid?.frame).toEqual(1)
  })

  it('relays each recognized shape after proof and expiry frames', () => {
    const expiry: FrameSpec = { mode: 'VERIFY', target: 'expiry' }
    for (const prefix of [
      [SELF_VERIFY],
      [DEPLOY, SELF_VERIFY],
      [ONLY_VERIFY, PAY],
      [DEPLOY, ONLY_VERIFY, PAY],
    ]) {
      const verdict = simulate([PROOF, PROOF, expiry, ...prefix, CALL])
      expect(verdict.mempool?.relayed).toEqual(true)
    }
  })

  it('relays the sender paying in a frame of its own', () => {
    const verdict = simulate([ONLY_VERIFY, { ...PAY, target: 'sender' }])
    expect(verdict.mempool?.relayed).toEqual(true)
  })

  it('does not relay a SENDER frame in the validation prefix', () => {
    const verdict = simulate([ONLY_VERIFY, CALL, PAY])
    expect(verdict.invalid).toEqual(undefined)
    expect(verdict.mempool?.relayed).toEqual(false)
  })

  it('does not relay an expiry frame after the account approves', () => {
    const expiry: FrameSpec = { mode: 'VERIFY', target: 'expiry' }
    expect(simulate([ONLY_VERIFY, expiry, PAY]).mempool?.relayed).toEqual(false)
  })

  it('does not relay proofs over the validation gas cap', () => {
    const pq: FrameSpec = { mode: 'PROOF', target: 'leanSphincs' }
    const relayed = (proofs: number) =>
      simulate([...Array<FrameSpec>(proofs).fill(pq), SELF_VERIFY]).mempool
        ?.relayed
    expect(relayed(7)).toEqual(true)
    expect(relayed(8)).toEqual(false)
  })

  it('counts each proof frame’s verifier access toward the cap', () => {
    const relayed = (proofs: number) =>
      simulate([...Array<FrameSpec>(proofs).fill(PROOF), SELF_VERIFY]).mempool
        ?.relayed
    // 3,000 to verify and 100 to enter: 32 fit in 100,000, 33 don't.
    expect(relayed(32)).toEqual(true)
    expect(relayed(33)).toEqual(false)
  })

  it('does not relay a VERIFY frame after the validation prefix', () => {
    const verdict = simulate([SELF_VERIFY, CALL, ONLY_VERIFY])
    expect(verdict.invalid?.frame).toEqual(2)
    const late: FrameSpec = { mode: 'VERIFY', target: 'sender' }
    expect(simulate([SELF_VERIFY, late]).mempool?.relayed).toEqual(false)
  })
})

describe(prefixLength.name, () => {
  it('ends the validation prefix at the frame that approves payment', () => {
    expect(prefixLength([PROOF, ONLY_VERIFY, CALL, PAY, CALL])).toEqual(4)
    expect(prefixLength([PROOF, ONLY_VERIFY, CALL])).toEqual(0)
  })
})
