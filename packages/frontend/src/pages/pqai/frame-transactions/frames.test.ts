import { expect } from 'earl'
import { MEMPOOL_PREFIXES } from './content/developers'
import { EXAMPLES } from './content/examples'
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

  it('relays self-paying and self-deploy transactions after proof and expiry frames', () => {
    const expiry: FrameSpec = { mode: 'VERIFY', target: 'expiry' }
    expect(
      simulate([PROOF, PROOF, expiry, SELF_VERIFY, CALL]).mempool?.relayed,
    ).toEqual(true)
    expect(
      simulate([PROOF, expiry, DEPLOY, SELF_VERIFY, CALL]).mempool?.relayed,
    ).toEqual(true)
  })

  it('does not relay duplicate deploy, arbitrary default, paymaster, or split-approval prefixes', () => {
    const prefixes: FrameSpec[][] = [
      [DEPLOY, DEPLOY, SELF_VERIFY],
      [{ mode: 'DEFAULT', target: 'contract' }, SELF_VERIFY],
      [ONLY_VERIFY, PAY],
      [DEPLOY, ONLY_VERIFY, PAY],
      [ONLY_VERIFY, { ...PAY, target: 'sender' }],
    ]
    for (const prefix of prefixes) {
      const verdict = simulate([PROOF, ...prefix, CALL])
      expect(verdict.invalid).toEqual(undefined)
      expect(verdict.mempool?.relayed).toEqual(false)
    }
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
    // 23,500 to verify and 100 to enter each proof, plus 100 for the sender.
    expect(relayed(4)).toEqual(true)
    expect(relayed(5)).toEqual(false)
  })

  it('counts each frame’s entry toward the cap', () => {
    const relayed = (proofs: FrameSpec[], after: FrameSpec[]) =>
      simulate([...proofs, ...after]).mempool?.relayed
    const secp = (n: number) => Array<FrameSpec>(n).fill(PROOF)
    const expiry: FrameSpec = { mode: 'VERIFY', target: 'expiry' }
    // 3,000 to verify and 100 to enter each proof, then 100 for the sender.
    expect(relayed(secp(32), [SELF_VERIFY])).toEqual(true)
    expect(relayed(secp(33), [SELF_VERIFY])).toEqual(false)
    // An expiry or deploy frame's first access is cold (3,000 gas).
    expect(relayed(secp(31), [expiry, SELF_VERIFY])).toEqual(true)
    expect(relayed(secp(32), [expiry, SELF_VERIFY])).toEqual(false)
    expect(relayed(secp(31), [DEPLOY, SELF_VERIFY])).toEqual(true)
    expect(relayed(secp(32), [DEPLOY, SELF_VERIFY])).toEqual(false)
    expect(relayed(secp(30), [expiry, DEPLOY, SELF_VERIFY])).toEqual(true)
    expect(relayed(secp(31), [expiry, DEPLOY, SELF_VERIFY])).toEqual(false)
  })

  it('does not relay a VERIFY frame after the validation prefix', () => {
    const verdict = simulate([SELF_VERIFY, CALL, ONLY_VERIFY])
    expect(verdict.invalid?.frame).toEqual(2)
    const late: FrameSpec = { mode: 'VERIFY', target: 'sender' }
    expect(simulate([SELF_VERIFY, late]).mempool?.relayed).toEqual(false)
  })

  it('rejects transactions whose minimum calldata floor exceeds the transaction gas cap', () => {
    const pq: FrameSpec = { mode: 'PROOF', target: 'leanSphincs' }
    const valid = simulate([...Array<FrameSpec>(50).fill(pq), SELF_VERIFY])
    expect(valid.invalid).toEqual(undefined)
    const overCap = simulate([...Array<FrameSpec>(51).fill(pq), SELF_VERIFY])
    expect(overCap.invalid).not.toEqual(undefined)
    expect(overCap.invalid?.frame).toEqual(undefined)
  })
})

describe(prefixLength.name, () => {
  it('ends the validation prefix at the frame that approves payment', () => {
    expect(prefixLength([PROOF, ONLY_VERIFY, CALL, PAY, CALL])).toEqual(4)
    expect(prefixLength([PROOF, ONLY_VERIFY, CALL])).toEqual(0)
  })
})
