import { expect } from 'earl'
import { getDiscoveryPaths } from '../config/getDiscoveryPaths'
import { evaluateModel, shownFacts } from './evaluateModel'
import { readModelPermissionsClingoFile } from './modelPermissions'

// Runs the committed core rules on hand-written facts and checks the facts the
// permission readers get. The expectations of the acyclic cases were produced
// by Clingo with the rules this engine replaced; Clingo cannot run the cycle.
describe(evaluateModel.name, () => {
  const core = readModelPermissionsClingoFile(getDiscoveryPaths())

  it('follows act permissions to the final holder and sums delays', () => {
    const facts = model(`
      address(eoa, "eth", "eth:0x1").
      address(safe, "eth", "eth:0x2").
      address(timelock, "eth", "eth:0x3").
      address(proxy, "eth", "eth:0x4").
      addressType(eoa, eoa).
      msig(safe, 1).
      member(safe, eoa).
      permission(safe, "act", timelock, 86400, nil, nil).
      permission(timelock, "upgrade", proxy, 0, nil, "admin").
    `)
    expect(ultimate(facts)).toEqual([
      'eoa upgrade proxy delay=0 total=86400 via=safe(0),timelock(86400) isFinal role=admin',
      'safe act timelock delay=86400 total=86400 via= directNonFinal',
      'timelock upgrade proxy delay=0 total=0 via= directNonFinal role=admin',
    ])
    expect(facts.filter((f) => f.atom === 'eoaWithUpgradePermissions')).toEqual(
      [{ atom: 'eoaWithUpgradePermissions', params: ['eoa'] }],
    )
  })

  // Clingo ran out of memory here after 20 seconds.
  it('models two contracts that can act through each other', () => {
    const facts = model(`
      address(a, "eth", "eth:0x1").
      address(b, "eth", "eth:0x2").
      address(c, "eth", "eth:0x3").
      address(eoa, "eth", "eth:0x4").
      permission(a, "act", b, 0, nil, nil).
      permission(b, "act", a, 0, nil, nil).
      permission(eoa, "act", a, 0, nil, nil).
      permission(a, "upgrade", c, 0, nil, nil).
    `)
    expect(ultimate(facts).filter((line) => line.includes('upgrade'))).toEqual([
      'a upgrade c delay=0 total=0 via= directNonFinal',
      'eoa upgrade c delay=0 total=0 via=a(0) isFinal',
    ])
  })

  it('keeps roles, conditions and parallel routes apart', () => {
    const facts = model(`
      address(alice, "eth", "eth:0x1").
      address(bob, "eth", "eth:0x2").
      address(council, "eth", "eth:0x3").
      address(module, "eth", "eth:0x4").
      address(timelock, "eth", "eth:0x5").
      address(proxy, "eth", "eth:0x6").
      address(guardian, "eth", "eth:0x7").
      addressType(alice, eoa).
      addressType(bob, eoa).
      addressType(guardian, eoa).
      msig(council, 2).
      member(council, (alice; bob)).
      permission(council, "act", timelock, 3600, nil, ".Proposer").
      permission(module, "act", council, 0, nil, nil).
      preventActingIndependently(module).
      permission(timelock, "act", timelock, 0, nil, nil).
      permission(timelock, "upgrade", proxy, 86400, nil, "admin").
      permission(guardian, "act", timelock, 0, nil, ".Canceller").
      permissionCondition(guardian, "act", timelock, 0, nil, ".Canceller", "only cancels").
      permission(guardian, "act", timelock, 60, nil, ".Executor").
      permission(alice, "interact", council, 0, "id1", nil).
    `)
    expect(ultimate(facts)).toEqual([
      'alice interact council delay=0 total=0 via= isFinal description=id1',
      'council act timelock delay=3600 total=3600 via= directNonFinal role=.Proposer',
      'council upgrade proxy delay=86400 total=90000 via=timelock(3600) isFinal role=admin',
      'guardian act timelock delay=0 total=0 via= directNonFinal role=.Canceller condition=only cancels',
      'guardian act timelock delay=60 total=60 via= directNonFinal role=.Executor',
      'guardian upgrade proxy delay=86400 total=86400 via=timelock(0 if only cancels) isFinal role=admin',
      'guardian upgrade proxy delay=86400 total=86460 via=timelock(60) isFinal role=admin',
      'module act council delay=0 total=0 via= directNonFinal',
      'timelock act timelock delay=0 total=0 via= directNonFinal',
      'timelock upgrade proxy delay=86400 total=86400 via= directNonFinal role=admin',
    ])
    expect(facts.filter((f) => f.atom === 'eoaWithUpgradePermissions')).toEqual(
      [{ atom: 'eoaWithUpgradePermissions', params: ['guardian'] }],
    )
  })

  function model(facts: string) {
    return shownFacts(evaluateModel(facts + '\n' + core))
  }
})

function ultimate(facts: ReturnType<typeof shownFacts>): string[] {
  return facts
    .filter((fact) => fact.atom === 'ultimatePermission')
    .map((fact) => {
      const [
        receiver,
        permission,
        giver,
        delay,
        description,
        role,
        condition,
        total,
        via,
        kind,
      ] = fact.params
      const steps = (Array.isArray(via) ? via : []).map((step) => {
        const [address, , stepDelay, stepCondition] = step.params
        const guard = stepCondition === undefined ? '' : ` if ${stepCondition}`
        return `${address}(${stepDelay}${guard})`
      })
      const descriptionText =
        description === undefined ? '' : ` description=${description}`
      const roleText = role === undefined ? '' : ` role=${role}`
      const conditionText =
        condition === undefined ? '' : ` condition=${condition}`
      return `${receiver} ${permission} ${giver} delay=${delay} total=${total} via=${steps.join(',')} ${kind}${descriptionText}${roleText}${conditionText}`
    })
    .sort()
}
