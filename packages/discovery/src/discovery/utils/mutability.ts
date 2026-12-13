import type { ChainSpecificAddress } from '@l2beat/shared-pure'
import type { ColorContract, RetirementScope } from '../config/ColorConfig'
import {
  type ContractPermission,
  type DependencyOperation,
  type NormalizedFieldDependency,
  normalizeFieldDependency,
} from '../config/PermissionConfig'
import type {
  AuthorityStatus,
  AuthoritySummary,
  ContractAuthority,
  ContractMutabilityOutput,
  ContractValue,
  EntryParameters,
  MutabilityReason,
  ReplacementStep,
  SettlementConstraint,
} from '../output/types'
import { isDetectedProxyType } from '../proxies/proxyUpgradeAuthority'
import { toAddressArray } from './extractors'

export type {
  ContractMutabilityOutput as ContractMutability,
  MutabilityReason,
  MutabilityVerdict,
  ReplacementStep,
} from '../output/types'

export interface MutabilityOptions {
  authority?: Record<ChainSpecificAddress, ContractAuthority>
  authorityFresh?: boolean
  permissionsByAddress: Map<string, ContractPermission>
  colorByAddress: Map<string, ColorContract>
}

interface ClassifiedEdge {
  from: string
  to: string
  field: string
  kind: 'proven_fixed' | 'proven_cut' | 'uncertain_edge'
  operation?: DependencyOperation
  authority?: AuthoritySummary
  reason?: MutabilityReason
}

interface GraphContext {
  contracts: Map<string, EntryParameters>
  generalUpgradeStatus: Map<string, AuthorityStatus>
  generalUpgradeSummary: Map<string, AuthoritySummary>
  retirementByKey: Map<string, RetirementScope | undefined>
  authorityByLower: Map<string, ContractAuthority>
  authorityFresh: boolean
  coverageReasonsByChain: Map<string, MutabilityReason[]>
}

const ETH_ADDR_RE = /^[a-z0-9-]+:0x[0-9a-fA-F]{40}$/

function chainOf(addrKey: string): string {
  const colon = addrKey.indexOf(':')
  return colon >= 0 ? addrKey.slice(0, colon) : ''
}

function labelOf(
  contracts: Map<string, EntryParameters>,
  addrKey: string,
): string {
  return contracts.get(addrKey)?.name ?? addrKey
}

function extractAddressesDeep(value: ContractValue | undefined): string[] {
  const result: string[] = []
  const seen = new Set<string>()
  const walk = (v: unknown) => {
    if (typeof v === 'string') {
      if (ETH_ADDR_RE.test(v)) {
        const lower = v.toLowerCase()
        if (!seen.has(lower)) {
          seen.add(lower)
          result.push(lower)
        }
      }
      return
    }
    if (Array.isArray(v)) {
      for (const item of v) walk(item)
      return
    }
    if (v !== null && typeof v === 'object') {
      for (const item of Object.values(v)) walk(item)
    }
  }
  walk(value)
  return result
}

function getNormalizedDep(
  perm: ContractPermission | undefined,
  field: string,
): NormalizedFieldDependency | undefined {
  if (perm?.dependencies && field in perm.dependencies) {
    return normalizeFieldDependency(perm.dependencies[field])
  }
  return undefined
}

function hasFieldPermissions(
  perm: ContractPermission | undefined,
  field: string,
): boolean {
  const fieldPerms = perm?.fields?.[field]?.permissions
  return fieldPerms !== undefined && fieldPerms.length > 0
}

function buildContext(
  entries: EntryParameters[],
  options: MutabilityOptions,
): GraphContext {
  const contracts = new Map<string, EntryParameters>()
  const coverageReasonsByChain = new Map<string, MutabilityReason[]>()
  const addCoverageReason = (chain: string, reason: MutabilityReason) => {
    let list = coverageReasonsByChain.get(chain)
    if (!list) {
      list = []
      coverageReasonsByChain.set(chain, list)
    }
    list.push(reason)
  }

  for (const entry of entries) {
    if (entry.type === 'Reference') {
      addCoverageReason(chainOf(entry.address.toLowerCase()), {
        kind: 'unseenReferenceStub',
        contract: entry.name ?? entry.address,
      })
      continue
    }
    if (entry.type !== 'Contract') continue
    contracts.set(entry.address.toLowerCase(), entry)
  }

  const authorityFresh =
    options.authorityFresh ?? options.authority !== undefined
  const authorityByLower = new Map<string, ContractAuthority>()
  if (options.authority) {
    for (const [addr, auth] of Object.entries(options.authority)) {
      authorityByLower.set(addr.toLowerCase(), auth)
    }
  }

  const generalUpgradeStatus = new Map<string, AuthorityStatus>()
  const generalUpgradeSummary = new Map<string, AuthoritySummary>()
  const retirementByKey = new Map<string, RetirementScope | undefined>()

  for (const [key, entry] of contracts) {
    const summary = authorityByLower.get(key)?.generalUpgrade
    if (!authorityFresh || summary === undefined) {
      generalUpgradeStatus.set(key, 'unverified')
    } else {
      generalUpgradeStatus.set(key, summary.status)
      generalUpgradeSummary.set(key, summary)
    }

    const explicitRetirement = options.colorByAddress.get(key)?.retirement
    if (explicitRetirement !== undefined) {
      retirementByKey.set(key, explicitRetirement)
    } else if (
      entry.values?.['$stateless'] === true &&
      !isDetectedProxyType(entry.proxyType)
    ) {
      // Cryptographically verified pure/view bytecode with no state-mutating opcodes
      retirementByKey.set(key, { kind: 'immediate' })
    } else {
      retirementByKey.set(key, undefined)
    }
  }

  return {
    contracts,
    generalUpgradeStatus,
    generalUpgradeSummary,
    retirementByKey,
    authorityByLower,
    authorityFresh,
    coverageReasonsByChain,
  }
}

function classifyEdges(
  ctx: GraphContext,
  options: MutabilityOptions,
): ClassifiedEdge[] {
  const { contracts, generalUpgradeStatus, authorityByLower, authorityFresh } =
    ctx

  // Pre-scan caller selectorPinned declarations for removeOrFreeze routers
  const callerPinInfo = new Map<
    string,
    { count: number; anyTrue: boolean; allFalse: boolean }
  >()
  const recordCallerPin = (target: string, pin: boolean | undefined) => {
    let info = callerPinInfo.get(target)
    if (!info) {
      info = { count: 0, anyTrue: false, allFalse: true }
      callerPinInfo.set(target, info)
    }
    info.count++
    if (pin === true) {
      info.anyTrue = true
      info.allFalse = false
    } else if (pin !== false) {
      info.allFalse = false
    }
  }

  for (const [key, entry] of contracts) {
    const isLiveCaller = generalUpgradeStatus.get(key) === 'live'
    const perm = options.permissionsByAddress.get(key)
    const explainedByField = new Set<string>()
    for (const [field, value] of Object.entries(entry.values ?? {})) {
      if (field.startsWith('$') && field !== '$libraries') continue
      const dep = getNormalizedDep(perm, field)
      const targets = extractAddressesDeep(value)
      if (dep === false) {
        for (const target of targets) explainedByField.add(target)
        continue
      }
      if (dep === undefined && hasFieldPermissions(perm, field)) {
        for (const target of targets) explainedByField.add(target)
        continue
      }
      for (const target of targets) {
        if (target === key || !contracts.has(target)) continue
        explainedByField.add(target)
        recordCallerPin(target, isLiveCaller ? false : dep?.selectorPinned)
      }
    }
    const literals = isLiveCaller
      ? toAddressArray(entry.values?.['$proxyShellBytecodeAddresses']).map(
          (a) => a.toLowerCase(),
        )
      : [
          ...toAddressArray(entry.values?.['$bytecodeAddresses']),
          ...toAddressArray(entry.values?.['$proxyShellBytecodeAddresses']),
        ].map((a) => a.toLowerCase())
    for (const literal of literals) {
      if (literal === key || !contracts.has(literal)) continue
      if (explainedByField.has(literal)) continue
      recordCallerPin(literal, undefined)
    }
  }

  const edges: ClassifiedEdge[] = []
  const addCoverageReason = (chain: string, reason: MutabilityReason) => {
    let list = ctx.coverageReasonsByChain.get(chain)
    if (!list) {
      list = []
      ctx.coverageReasonsByChain.set(chain, list)
    }
    list.push(reason)
  }

  for (const [key, entry] of contracts) {
    const perm = options.permissionsByAddress.get(key)
    const callerStatus = generalUpgradeStatus.get(key) ?? 'unverified'
    const callerAuth = authorityByLower.get(key)
    const callerLabel = labelOf(contracts, key)
    const callerChain = chainOf(key)

    // Errored fields fail closed for the chain unless explicitly excluded as non-dependencies
    for (const erroredField of Object.keys(entry.errors ?? {})) {
      if (getNormalizedDep(perm, erroredField) === false) continue
      addCoverageReason(callerChain, {
        kind: 'erroredField',
        caller: callerLabel,
        field: erroredField,
      })
    }

    const bytecodeAddrSet = new Set(
      toAddressArray(entry.values?.['$bytecodeAddresses']).map((a) =>
        a.toLowerCase(),
      ),
    )
    const shellBytecodeAddrSet = new Set(
      toAddressArray(entry.values?.['$proxyShellBytecodeAddresses']).map((a) =>
        a.toLowerCase(),
      ),
    )

    const explainedTargets = new Set<string>()
    const pushEdge = (edge: ClassifiedEdge) => {
      edges.push(edge)
    }

    for (const [field, value] of Object.entries(entry.values ?? {})) {
      if (field.startsWith('$') && field !== '$libraries') continue

      const dep = getNormalizedDep(perm, field)
      const targets = extractAddressesDeep(value).filter(
        (t) => t !== key && contracts.has(t),
      )

      if (dep === false) {
        for (const t of targets) explainedTargets.add(t)
        continue
      }

      // Permission-bearing fields (e.g. owner, guardian, admin) are authority pointers,
      // not runtime code dependencies, unless explicitly typed in `dependencies`.
      if (dep === undefined && hasFieldPermissions(perm, field)) {
        for (const t of targets) explainedTargets.add(t)
        continue
      }

      if (targets.length === 0) continue
      for (const t of targets) explainedTargets.add(t)

      // `$libraries` are hardcoded into deployed bytecode -> cut only if caller itself upgrades
      // (and the library is not hardcoded inside the immutable proxy shell).
      if (field === '$libraries') {
        for (const t of targets) {
          if (callerStatus === 'live' && shellBytecodeAddrSet.has(t)) {
            pushEdge({
              from: key,
              to: t,
              field,
              kind: 'uncertain_edge',
              reason: { kind: 'bytecodeLiteral', caller: callerLabel },
            })
          } else {
            pushEdge({
              from: key,
              to: t,
              field,
              kind: callerStatus === 'live' ? 'proven_cut' : 'proven_fixed',
            })
          }
        }
        continue
      }

      // Live-upgradeable callers can replace any implementation-level dependency via upgrade.
      // Targets embedded directly in the immutable proxy shell cannot be removed by an
      // implementation upgrade, so they remain uncertain.
      if (callerStatus === 'live') {
        for (const t of targets) {
          if (shellBytecodeAddrSet.has(t)) {
            pushEdge({
              from: key,
              to: t,
              field,
              kind: 'uncertain_edge',
              reason: { kind: 'bytecodeLiteral', caller: callerLabel },
            })
          } else {
            pushEdge({ from: key, to: t, field, kind: 'proven_cut' })
          }
        }
        continue
      }

      if (dep === undefined) {
        for (const t of targets) {
          pushEdge({
            from: key,
            to: t,
            field,
            kind: 'uncertain_edge',
            reason: { kind: 'untypedReference', caller: callerLabel, field },
          })
        }
        continue
      }

      if (dep.kind === 'fixed') {
        for (const t of targets) {
          pushEdge({ from: key, to: t, field, kind: 'proven_fixed' })
        }
        continue
      }

      // Mutable field dependency
      const fieldAuth = authorityFresh ? callerAuth?.fields?.[field] : undefined
      const classified = classifyMutableFieldEdge(
        dep,
        fieldAuth,
        callerLabel,
        field,
        callerPinInfo.get(key),
      )
      for (const t of targets) {
        pushEdge({
          from: key,
          to: t,
          field,
          kind: classified.kind,
          operation: dep.operation,
          authority: classified.authority,
          reason: classified.reason,
        })
      }
    }

    // Conservative bytecode literal check: any in-graph contract address embedded
    // in bytecode (or proxy shell bytecode) that no declared field explained becomes
    // an uncertain inbound edge so Pass 2 cannot emit a false green.
    // Non-live proxies must check BOTH implementation and shell bytecode literals.
    const literalSources: [Set<string>, string][] =
      callerStatus === 'live'
        ? [[shellBytecodeAddrSet, '$proxyShellBytecodeAddresses']]
        : [
            [bytecodeAddrSet, '$bytecodeAddresses'],
            [shellBytecodeAddrSet, '$proxyShellBytecodeAddresses'],
          ]
    for (const [literalSet, fieldName] of literalSources) {
      for (const literal of literalSet) {
        if (literal === key || !contracts.has(literal)) continue
        if (explainedTargets.has(literal)) continue
        pushEdge({
          from: key,
          to: literal,
          field: fieldName,
          kind: 'uncertain_edge',
          reason: { kind: 'bytecodeLiteral', caller: callerLabel },
        })
      }
    }
  }

  return edges
}

function classifyMutableFieldEdge(
  dep: Extract<NormalizedFieldDependency, { kind: 'mutable' }>,
  fieldAuth: AuthoritySummary | undefined,
  callerLabel: string,
  field: string,
  callerPin: { count: number; anyTrue: boolean; allFalse: boolean } | undefined,
): {
  kind: 'proven_fixed' | 'proven_cut' | 'uncertain_edge'
  authority?: AuthoritySummary
  reason?: MutabilityReason
} {
  const status = fieldAuth?.status ?? 'unverified'
  if (dep.operation === 'overwrite') {
    if (status === 'live') {
      return { kind: 'proven_cut', authority: fieldAuth }
    }
    if (status === 'dead') {
      return { kind: 'proven_fixed' }
    }
    return {
      kind: 'uncertain_edge',
      reason: { kind: 'unverifiedFieldAuthority', caller: callerLabel, field },
    }
  }

  // removeOrFreeze (e.g. SP1VerifierGateway)
  let pin: boolean | undefined
  if (callerPin !== undefined && callerPin.count > 0) {
    if (callerPin.anyTrue) pin = true
    else if (callerPin.allFalse) pin = false
  } else {
    pin = dep.selectorPinned
  }

  if (pin === false && status === 'live') {
    return { kind: 'proven_cut', authority: fieldAuth }
  }
  if (status === 'dead') {
    return { kind: 'proven_fixed' }
  }
  return {
    kind: 'uncertain_edge',
    reason: {
      kind: 'unverifiedRemoveOrFreeze',
      caller: callerLabel,
      field,
      status,
      selectorPinned: pin,
    },
  }
}

function solvePass1MustBlock(
  ctx: GraphContext,
  edges: ClassifiedEdge[],
): Map<string, Set<ChainSpecificAddress>> {
  const { contracts, generalUpgradeStatus, retirementByKey } = ctx
  const outFixed = new Map<string, ClassifiedEdge[]>()
  for (const edge of edges) {
    if (edge.kind !== 'proven_fixed') continue
    let list = outFixed.get(edge.from)
    if (!list) {
      list = []
      outFixed.set(edge.from, list)
    }
    list.push(edge)
  }

  const blockedBy = new Map<string, Set<ChainSpecificAddress>>()
  const queue: string[] = []

  for (const [key, entry] of contracts) {
    if (
      retirementByKey.get(key)?.kind === 'migrate' &&
      generalUpgradeStatus.get(key) === 'dead'
    ) {
      blockedBy.set(key, new Set([entry.address]))
      queue.push(key)
    }
  }

  for (const current of queue) {
    const currentBlockers = blockedBy.get(current)
    if (!currentBlockers) continue
    for (const edge of outFixed.get(current) ?? []) {
      // Only traverse through vertices whose general upgrade is proven dead (no false reds)
      if (generalUpgradeStatus.get(edge.to) !== 'dead') continue
      let targetBlockers = blockedBy.get(edge.to)
      const before = targetBlockers?.size ?? 0
      if (!targetBlockers) {
        targetBlockers = new Set()
        blockedBy.set(edge.to, targetBlockers)
      }
      for (const b of currentBlockers) targetBlockers.add(b)
      if (targetBlockers.size > before) {
        queue.push(edge.to)
      }
    }
  }

  return blockedBy
}

interface ReplaceableState {
  replaceable: Set<string>
  replacedViaByKey: Map<string, ReplacementStep[]>
  settlementsByKey: Map<string, SettlementConstraint[]>
}

function solvePass2Replaceable(
  ctx: GraphContext,
  edges: ClassifiedEdge[],
  blockedBy: Map<string, Set<ChainSpecificAddress>>,
): ReplaceableState {
  const {
    contracts,
    generalUpgradeStatus,
    generalUpgradeSummary,
    retirementByKey,
    coverageReasonsByChain,
  } = ctx

  const inEdges = new Map<string, ClassifiedEdge[]>()
  const outEdges = new Map<string, ClassifiedEdge[]>()
  for (const edge of edges) {
    let incoming = inEdges.get(edge.to)
    if (!incoming) {
      incoming = []
      inEdges.set(edge.to, incoming)
    }
    incoming.push(edge)

    let outgoing = outEdges.get(edge.from)
    if (!outgoing) {
      outgoing = []
      outEdges.set(edge.from, outgoing)
    }
    outgoing.push(edge)
  }

  const replaceable = new Set<string>()
  const replacedViaByKey = new Map<string, ReplacementStep[]>()
  const settlementsByKey = new Map<string, SettlementConstraint[]>()
  const worklist: string[] = []

  // Base case: live-upgradeable contracts seed R
  for (const [key] of contracts) {
    if (generalUpgradeStatus.get(key) === 'live') {
      replaceable.add(key)
      worklist.push(key)
    }
  }

  const tryAdmit = (key: string): boolean => {
    if (replaceable.has(key) || blockedBy.has(key)) return false
    const chainReasons = coverageReasonsByChain.get(chainOf(key)) ?? []
    if (chainReasons.length > 0) return false
    const ret = retirementByKey.get(key)
    if (
      ret === undefined ||
      (ret.kind !== 'immediate' && ret.kind !== 'settle')
    ) {
      return false
    }
    const incoming = inEdges.get(key) ?? []
    const allowStandalone = ret.kind === 'settle' && ret.standalone === true
    if (incoming.length === 0 && !allowStandalone) return false

    const steps: ReplacementStep[] = []
    const settlements: SettlementConstraint[] =
      ret.kind === 'settle' ? [{ bound: ret.bound, trigger: ret.trigger }] : []

    for (const edge of incoming) {
      if (edge.kind === 'uncertain_edge') return false
      const fromEntry = contracts.get(edge.from)
      if (!fromEntry) return false

      if (edge.kind === 'proven_cut') {
        if (edge.operation !== undefined) {
          steps.push({
            via: fromEntry.address,
            field: edge.field,
            operation: edge.operation,
            actors: edge.authority?.actors,
          })
        } else {
          steps.push({
            via: fromEntry.address,
            field: edge.field,
            operation: 'upgrade',
            actors: generalUpgradeSummary.get(edge.from)?.actors,
          })
        }
      } else if (edge.kind === 'proven_fixed') {
        if (!replaceable.has(edge.from)) return false
        const parentSteps = replacedViaByKey.get(edge.from)
        if (parentSteps && parentSteps.length > 0) {
          steps.push(...parentSteps)
        } else if (generalUpgradeStatus.get(edge.from) === 'live') {
          steps.push({
            via: fromEntry.address,
            field: edge.field,
            operation: 'upgrade',
            actors: generalUpgradeSummary.get(edge.from)?.actors,
          })
        }
        const parentSettlements = settlementsByKey.get(edge.from)
        if (parentSettlements) {
          settlements.push(...parentSettlements)
        }
      }
    }

    replaceable.add(key)
    replacedViaByKey.set(key, dedupeSteps(steps))
    const uniqueSettlements = dedupeSettlements(settlements)
    if (uniqueSettlements.length > 0) {
      settlementsByKey.set(key, uniqueSettlements)
    }
    return true
  }

  // Initial pass over all candidates
  for (const [key] of contracts) {
    if (tryAdmit(key)) {
      worklist.push(key)
    }
  }

  // Least-fixpoint propagation
  for (const current of worklist) {
    for (const edge of outEdges.get(current) ?? []) {
      if (tryAdmit(edge.to)) {
        worklist.push(edge.to)
      }
    }
  }

  return { replaceable, replacedViaByKey, settlementsByKey }
}

function dedupeSettlements(
  settlements: SettlementConstraint[],
): SettlementConstraint[] {
  const seen = new Set<string>()
  const result: SettlementConstraint[] = []
  for (const s of settlements) {
    const id = `${s.bound}|${s.trigger ?? ''}`
    if (seen.has(id)) continue
    seen.add(id)
    result.push(s)
  }
  return result
}

function dedupeSteps(steps: ReplacementStep[]): ReplacementStep[] {
  const seen = new Set<string>()
  const result: ReplacementStep[] = []
  for (const step of steps) {
    const id = `${step.via}|${step.field}|${step.operation}`
    if (seen.has(id)) continue
    seen.add(id)
    result.push(step)
  }
  return result
}

function dedupeReasons(reasons: MutabilityReason[]): MutabilityReason[] {
  const seen = new Set<string>()
  const result: MutabilityReason[] = []
  for (const r of reasons) {
    const id = JSON.stringify(r)
    if (seen.has(id)) continue
    seen.add(id)
    result.push(r)
  }
  return result
}

export function getContractMutability(
  entries: EntryParameters[],
  options: MutabilityOptions,
): Map<ChainSpecificAddress, ContractMutabilityOutput> {
  const ctx = buildContext(entries, options)
  const edges = classifyEdges(ctx, options)
  const blockedBy = solvePass1MustBlock(ctx, edges)
  const { replaceable, replacedViaByKey, settlementsByKey } =
    solvePass2Replaceable(ctx, edges, blockedBy)

  const inEdges = new Map<string, ClassifiedEdge[]>()
  for (const edge of edges) {
    let list = inEdges.get(edge.to)
    if (!list) {
      list = []
      inEdges.set(edge.to, list)
    }
    list.push(edge)
  }

  const results = new Map<ChainSpecificAddress, ContractMutabilityOutput>()
  for (const [key, entry] of ctx.contracts) {
    const upgStatus = ctx.generalUpgradeStatus.get(key) ?? 'unverified'
    if (upgStatus === 'live') {
      const actors = ctx.generalUpgradeSummary.get(key)?.actors
      results.set(entry.address, {
        verdict: 'upgradeable',
        ...(actors && actors.length > 0 ? { actors } : {}),
      })
      continue
    }

    const blockers = blockedBy.get(key)
    if (blockers && blockers.size > 0) {
      results.set(entry.address, {
        verdict: 'immutable',
        blockedBy: [...blockers].sort(),
      })
      continue
    }

    if (replaceable.has(key)) {
      const steps = replacedViaByKey.get(key)
      const settlements = settlementsByKey.get(key)
      results.set(entry.address, {
        verdict: 'replaceable',
        ...(steps && steps.length > 0 ? { replacedVia: steps } : {}),
        ...(settlements && settlements.length > 0 ? { settlements } : {}),
      })
      continue
    }

    // Collect concise typed reasons for `unknown`
    const reasons: MutabilityReason[] = []
    if (!ctx.authorityFresh) {
      reasons.push({ kind: 'staleAuthority' })
    }
    for (const cr of ctx.coverageReasonsByChain.get(chainOf(key)) ?? []) {
      reasons.push(cr)
    }
    if (upgStatus === 'unverified') {
      reasons.push({ kind: 'unverifiedGeneralUpgrade' })
    }
    const ret = ctx.retirementByKey.get(key)
    if (ret === undefined) {
      reasons.push({ kind: 'missingRetirementScope' })
    } else if (ret.kind === 'unknown') {
      reasons.push({ kind: 'explicitUnknownRetirement', reason: ret.reason })
    }

    const incoming = inEdges.get(key) ?? []
    if (incoming.length === 0) {
      reasons.push({ kind: 'noModeledCallerPath' })
    } else {
      for (const edge of incoming) {
        if (edge.kind === 'uncertain_edge' && edge.reason) {
          reasons.push(edge.reason)
        } else if (
          edge.kind === 'proven_fixed' &&
          !replaceable.has(edge.from)
        ) {
          reasons.push({
            kind: 'unprovenCaller',
            caller: labelOf(ctx.contracts, edge.from),
            field: edge.field,
          })
        }
      }
    }

    results.set(entry.address, {
      verdict: 'unknown',
      reasons: dedupeReasons(reasons),
    })
  }

  return results
}
