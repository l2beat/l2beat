import type { ChainSpecificAddress } from '@l2beat/shared-pure'
import type { TemplateService } from '../analysis/TemplateService'
import { ColorContract, type RetirementScope } from '../config/ColorConfig'
import type { ConfigReader } from '../config/ConfigReader'
import { mergeColorContract } from '../config/colorUtils'
import {
  ContractPermission,
  type FieldDependency,
} from '../config/PermissionConfig'
import { mergePermissionContract } from '../config/permissionUtils'
import { attachPermissions } from '../output/attachPermissions'
import type {
  AuthorityStatus,
  AuthoritySummary,
  ContractAuthority,
  ContractMutabilityOutput,
  ContractValue,
  DiscoveryOutput,
  EntryParameters,
  ReplacementStep,
} from '../output/types'
import { isDetectedProxyType } from '../proxies/proxyUpgradeAuthority'
import { deriveContractAuthority } from './authority'
import { toAddressArray } from './extractors'

export type {
  ContractMutabilityOutput as ContractMutability,
  MutabilityVerdict,
  ReplacementStep,
} from '../output/types'

export interface MutabilityOptions {
  authority?: Record<ChainSpecificAddress, ContractAuthority>
  authorityFresh?: boolean
  permissionsByAddress: Map<string, ContractPermission>
  colorByAddress: Map<string, ColorContract>
  configErrorsByAddress?: Map<string, string>
}

interface ClassifiedEdge {
  from: string
  to: string
  field: string
  kind: 'proven_fixed' | 'proven_cut' | 'uncertain_edge'
  isFieldCut?: boolean
  authority?: AuthoritySummary
  reason?: string
}

interface GraphContext {
  contracts: Map<string, EntryParameters>
  generalUpgradeStatus: Map<string, AuthorityStatus>
  generalUpgradeSummary: Map<string, AuthoritySummary>
  retirementByKey: Map<string, RetirementScope | undefined>
  authorityByLower: Map<string, ContractAuthority>
  authorityFresh: boolean
  coverageReasonsByChain: Map<string, string[]>
  configErrorsByKey: Map<string, string>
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

function getFieldDep(
  perm: ContractPermission | undefined,
  field: string,
): FieldDependency | undefined {
  if (perm?.dependencies && field in perm.dependencies) {
    return perm.dependencies[field]
  }
  return undefined
}

function getMutatedFields(perm: ContractPermission | undefined): Set<string> {
  const result = new Set<string>()
  if (!perm) return result
  for (const fieldConfig of Object.values(perm.fields ?? {})) {
    for (const p of fieldConfig?.permissions ?? []) {
      for (const target of p.mutates ?? []) {
        result.add(target)
      }
    }
  }
  for (const [field, dep] of Object.entries(perm.dependencies ?? {})) {
    if (dep === '$self') {
      result.add(field)
    }
  }
  return result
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
  const coverageReasonsByChain = new Map<string, string[]>()
  const addCoverageReason = (chain: string, reason: string) => {
    let list = coverageReasonsByChain.get(chain)
    if (!list) {
      list = []
      coverageReasonsByChain.set(chain, list)
    }
    list.push(reason)
  }

  const resolvedAddresses = new Set<string>()
  for (const entry of entries) {
    if (entry.type === 'Reference') continue
    resolvedAddresses.add(entry.address.toLowerCase())
    if (entry.type === 'Contract') {
      contracts.set(entry.address.toLowerCase(), entry)
    }
  }

  for (const entry of entries) {
    if (entry.type !== 'Reference') continue
    if (resolvedAddresses.has(entry.address.toLowerCase())) continue
    addCoverageReason(
      chainOf(entry.address.toLowerCase()),
      `unmodeled reference ${entry.name ?? entry.address}`,
    )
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
  const configErrorsByKey = new Map<string, string>(
    options.configErrorsByAddress ?? [],
  )

  for (const [key, entry] of contracts) {
    const summary = authorityByLower.get(key)?.generalUpgrade
    if (
      !authorityFresh ||
      summary === undefined ||
      configErrorsByKey.has(key)
    ) {
      generalUpgradeStatus.set(key, 'unverified')
    } else {
      generalUpgradeStatus.set(key, summary.status)
      generalUpgradeSummary.set(key, summary)
    }

    const explicitRetirement = options.colorByAddress.get(key)?.retirement
    if (configErrorsByKey.has(key) || entry.unverified === true) {
      retirementByKey.set(key, undefined)
    } else if (explicitRetirement !== undefined) {
      retirementByKey.set(key, explicitRetirement)
    } else if (
      entry.values?.['$stateless'] === true &&
      !isDetectedProxyType(entry.proxyType)
    ) {
      // Statically verified storage-free bytecode (no storage, extcode, non-precompile call, create, or selfdestruct opcodes)
      retirementByKey.set(key, { kind: 'protocol' })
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
    configErrorsByKey,
  }
}

function classifyEdges(
  ctx: GraphContext,
  options: MutabilityOptions,
): ClassifiedEdge[] {
  const { contracts, generalUpgradeStatus, authorityByLower, authorityFresh } =
    ctx

  const edges: ClassifiedEdge[] = []
  const addCoverageReason = (chain: string, reason: string) => {
    let list = ctx.coverageReasonsByChain.get(chain)
    if (!list) {
      list = []
      ctx.coverageReasonsByChain.set(chain, list)
    }
    list.push(reason)
  }

  for (const [key, entry] of contracts) {
    const perm = options.permissionsByAddress.get(key)
    const mutatedFields = getMutatedFields(perm)
    const callerStatus = generalUpgradeStatus.get(key) ?? 'unverified'
    const callerAuth = authorityByLower.get(key)
    const callerLabel = labelOf(contracts, key)
    const callerChain = chainOf(key)

    // Errored fields fail closed for the chain unless explicitly excluded as non-dependencies
    for (const erroredField of Object.keys(entry.errors ?? {})) {
      if (getFieldDep(perm, erroredField) === false) continue
      addCoverageReason(
        callerChain,
        `errored discovery field ${callerLabel}.${erroredField}`,
      )
    }

    // Ethereum contracts always record `$bytecodeAddresses` (including `[]`)
    // when scanned. Treat an absent key on Ethereum as unscanned coverage.
    if (
      callerChain === 'eth' &&
      !Array.isArray(entry.values?.['$bytecodeAddresses'])
    ) {
      addCoverageReason(callerChain, `unscanned bytecode on ${callerLabel}`)
    }

    const bytecodeAddrSet = new Set(
      toAddressArray(entry.values?.['$bytecodeAddresses']).map((a) =>
        a.toLowerCase(),
      ),
    )

    const explainedTargets = new Set<string>()
    const pushEdge = (edge: ClassifiedEdge) => {
      edges.push(edge)
    }

    for (const [field, value] of Object.entries(entry.values ?? {})) {
      if (
        field.startsWith('$') &&
        field !== '$libraries' &&
        field !== '$safeGuard'
      ) {
        continue
      }

      const dep = getFieldDep(perm, field)
      const isMutable = mutatedFields.has(field)
      const targets = extractAddressesDeep(value).filter(
        (t) => t !== key && contracts.has(t),
      )

      if (dep === false) {
        for (const t of targets) explainedTargets.add(t)
        continue
      }

      // Permission-bearing fields (e.g. owner, guardian, admin) are authority pointers,
      // not runtime code dependencies, unless explicitly typed in `dependencies` or mutated.
      if (dep === undefined && !isMutable && hasFieldPermissions(perm, field)) {
        for (const t of targets) explainedTargets.add(t)
        continue
      }

      if (targets.length === 0) continue

      // `$libraries` are hardcoded into deployed bytecode -> cut only if caller itself upgrades.
      if (field === '$libraries') {
        for (const t of targets) {
          explainedTargets.add(t)
          pushEdge({
            from: key,
            to: t,
            field,
            kind: callerStatus === 'active' ? 'proven_cut' : 'proven_fixed',
          })
        }
        continue
      }

      // Active-upgradeable callers can replace any implementation-level dependency via upgrade.
      if (callerStatus === 'active') {
        for (const t of targets) {
          pushEdge({ from: key, to: t, field, kind: 'proven_cut' })
        }
        continue
      }

      if (dep === 'fixed') {
        for (const t of targets) {
          explainedTargets.add(t)
          pushEdge({ from: key, to: t, field, kind: 'proven_fixed' })
        }
        continue
      }

      if (!isMutable) {
        for (const t of targets) {
          explainedTargets.add(t)
          pushEdge({
            from: key,
            to: t,
            field,
            kind: 'uncertain_edge',
            reason: `untyped field ${callerLabel}.${field}`,
          })
        }
        continue
      }

      // Mutable field dependency. Do not add `proven_cut` targets to `explainedTargets`:
      // overwriting a writable storage field does not remove a hardcoded bytecode literal.
      const fieldAuth = authorityFresh ? callerAuth?.fields?.[field] : undefined
      const status = fieldAuth?.status ?? 'unverified'
      const edgeKind =
        status === 'active'
          ? 'proven_cut'
          : status === 'none'
            ? 'proven_fixed'
            : 'uncertain_edge'
      const reason =
        edgeKind === 'uncertain_edge'
          ? `unverified controller on ${callerLabel}.${field}`
          : undefined
      for (const t of targets) {
        if (edgeKind !== 'proven_cut') {
          explainedTargets.add(t)
        }
        pushEdge({
          from: key,
          to: t,
          field,
          kind: edgeKind,
          isFieldCut: edgeKind === 'proven_cut',
          authority: edgeKind === 'proven_cut' ? fieldAuth : undefined,
          reason,
        })
      }
    }

    // Conservative bytecode literal check: any in-graph contract address embedded
    // in bytecode of a non-active caller that no declared field explained becomes
    // an uncertain inbound edge so Pass 2 cannot emit a false green.
    if (callerStatus !== 'active') {
      for (const literal of bytecodeAddrSet) {
        if (literal === key || !contracts.has(literal)) continue
        if (explainedTargets.has(literal)) continue
        pushEdge({
          from: key,
          to: literal,
          field: '$bytecodeAddresses',
          kind: 'uncertain_edge',
          reason: `hardcoded bytecode reference in ${callerLabel}`,
        })
      }
    }
  }

  return edges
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
      retirementByKey.get(key)?.kind === 'user' &&
      generalUpgradeStatus.get(key) === 'none'
    ) {
      blockedBy.set(key, new Set([entry.address]))
      queue.push(key)
    }
  }

  for (const current of queue) {
    const currentBlockers = blockedBy.get(current)
    if (!currentBlockers) continue
    for (const edge of outFixed.get(current) ?? []) {
      // Only traverse through vertices whose general upgrade is proven none (no false reds)
      if (generalUpgradeStatus.get(edge.to) !== 'none') continue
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
  const worklist: string[] = []

  // Base case: active-upgradeable contracts seed R
  for (const [key] of contracts) {
    if (generalUpgradeStatus.get(key) === 'active') {
      replaceable.add(key)
      worklist.push(key)
    }
  }

  const tryAdmit = (key: string): boolean => {
    if (replaceable.has(key) || blockedBy.has(key)) return false
    const entry = contracts.get(key)
    if (!entry || entry.unverified === true) return false
    const chainReasons = coverageReasonsByChain.get(chainOf(key)) ?? []
    if (chainReasons.length > 0) return false
    const ret = retirementByKey.get(key)
    if (ret?.kind !== 'protocol') {
      return false
    }
    const incoming = inEdges.get(key) ?? []
    const selfRetAuth =
      ret.standalone === true && ctx.authorityFresh
        ? ctx.authorityByLower.get(key)?.retirement
        : undefined
    const hasActiveStandalone =
      selfRetAuth?.status === 'active' && (selfRetAuth.actors?.length ?? 0) > 0
    if (incoming.length === 0 && !hasActiveStandalone) return false

    const steps: ReplacementStep[] = []
    if (incoming.length === 0 && hasActiveStandalone) {
      steps.push({
        via: entry.address,
        operation: 'retire',
        actors: selfRetAuth.actors,
      })
    }

    for (const edge of incoming) {
      if (edge.kind === 'uncertain_edge') return false
      const fromEntry = contracts.get(edge.from)
      if (!fromEntry) return false

      if (edge.kind === 'proven_cut') {
        if (edge.isFieldCut) {
          steps.push({
            via: fromEntry.address,
            field: edge.field,
            operation: 'overwrite',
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
        } else if (generalUpgradeStatus.get(edge.from) === 'active') {
          steps.push({
            via: fromEntry.address,
            field: edge.field,
            operation: 'upgrade',
            actors: generalUpgradeSummary.get(edge.from)?.actors,
          })
        }
      }
    }

    replaceable.add(key)
    replacedViaByKey.set(key, dedupeSteps(steps))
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

  return { replaceable, replacedViaByKey }
}

function dedupeSteps(steps: ReplacementStep[]): ReplacementStep[] {
  const seen = new Set<string>()
  const result: ReplacementStep[] = []
  for (const step of steps) {
    const id = `${step.via}|${step.field ?? ''}|${step.operation}`
    if (seen.has(id)) continue
    seen.add(id)
    result.push(step)
  }
  return result
}

function dedupeReasons(reasons: string[]): string[] {
  return [...new Set(reasons)]
}

export function getContractMutability(
  entries: EntryParameters[],
  options: MutabilityOptions,
): Map<ChainSpecificAddress, ContractMutabilityOutput> {
  const ctx = buildContext(entries, options)
  const edges = classifyEdges(ctx, options)
  const blockedBy = solvePass1MustBlock(ctx, edges)
  const { replaceable, replacedViaByKey } = solvePass2Replaceable(
    ctx,
    edges,
    blockedBy,
  )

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
    if (upgStatus === 'active') {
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
      results.set(entry.address, {
        verdict: 'replaceable',
        ...(steps && steps.length > 0 ? { replacedVia: steps } : {}),
      })
      continue
    }

    // Collect concise reasons for `unknown`
    const reasons: string[] = []
    const cfgErr = ctx.configErrorsByKey.get(key)
    if (cfgErr !== undefined) {
      reasons.push(cfgErr)
    }
    if (entry.unverified === true) {
      reasons.push('unverified source')
    }
    if (!ctx.authorityFresh) {
      reasons.push('authority needs remodel')
    }
    for (const cr of ctx.coverageReasonsByChain.get(chainOf(key)) ?? []) {
      reasons.push(cr)
    }
    if (upgStatus === 'unverified') {
      reasons.push('unverified upgrade authority')
    }
    if (ctx.retirementByKey.get(key) === undefined) {
      reasons.push('missing retirement scope')
    }

    const incoming = inEdges.get(key) ?? []
    if (incoming.length === 0) {
      const ret = ctx.retirementByKey.get(key)
      if (ret?.kind === 'protocol' && ret.standalone === true) {
        const selfRet = ctx.authorityByLower.get(key)?.retirement
        if (selfRet === undefined) {
          reasons.push('no modeled retirement authority')
        } else if (!ctx.authorityFresh || selfRet.status === 'unverified') {
          reasons.push('unverified retirement authority')
        } else if (selfRet.status === 'none') {
          reasons.push('no active retirement authority')
        }
      } else {
        reasons.push('no modeled caller path')
      }
    } else {
      for (const edge of incoming) {
        if (edge.kind === 'uncertain_edge' && edge.reason) {
          reasons.push(edge.reason)
        } else if (
          edge.kind === 'proven_fixed' &&
          !replaceable.has(edge.from)
        ) {
          reasons.push(
            `unproven caller ${labelOf(ctx.contracts, edge.from)}.${edge.field}`,
          )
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

/**
 * Computes contract mutability verdicts for a discovery cluster (`[own, ...refs]`)
 * directly from published `discovered.json` permissions and on-disk template/project
 * configs.
 *
 * Freshness is checked against `own.modelledAgainst` using each referenced module's
 * `permissionsConfigHash` (the base-branch Clingo hash), so non-address onchain
 * value changes in shared modules never invalidate consumer verdicts.
 */
export function computeClusterMutability(
  discoveries: DiscoveryOutput[],
  configReader: ConfigReader,
  templateService: TemplateService,
): Map<ChainSpecificAddress, ContractMutabilityOutput> {
  const own = discoveries[0]
  if (!own) return new Map()

  // Clone entries before attaching permissions so callers' DiscoveryOutputs are never mutated.
  const cloned = discoveries.map((d) => ({
    ...d,
    entries: d.entries.map((e) => ({ ...e })),
  }))
  attachPermissions(cloned)

  const refsFresh = discoveries
    .slice(1)
    .every(
      (ref) =>
        ref.permissionsConfigHash !== undefined &&
        own.modelledAgainst?.[ref.name] === ref.permissionsConfigHash,
    )
  const authorityFresh = own.permissionsConfigHash !== undefined && refsFresh

  const permissionsByAddress = new Map<string, ContractPermission>()
  const colorByAddress = new Map<string, ColorContract>()
  const configErrorsByAddress = new Map<string, string>()
  const allEntries: EntryParameters[] = []
  const seenConcrete = new Set<string>()

  for (const discovery of cloned) {
    let config: ReturnType<ConfigReader['readConfig']> | undefined
    try {
      config = configReader.readConfig(discovery.name)
    } catch {
      config = undefined
    }
    for (const entry of discovery.entries) {
      if (entry.type === 'Reference') {
        allEntries.push(entry)
        continue
      }
      const key = entry.address.toLowerCase()
      // Use the first concrete entry consistently for entry data, config, and authority.
      if (seenConcrete.has(key)) continue
      seenConcrete.add(key)
      allEntries.push(entry)

      if (config === undefined) {
        configErrorsByAddress.set(
          key,
          `failed to load config for ${discovery.name}`,
        )
        continue
      }

      try {
        const permTemplate =
          entry.template !== undefined
            ? templateService.loadContractPermissionTemplate(entry.template)
            : ContractPermission.parse({})
        const permOverride =
          config.permission.overrides?.[entry.address.toString()] ??
          ContractPermission.parse({})
        const mergedPerm = mergePermissionContract(permTemplate, permOverride)

        const colorTemplate = templateService.loadContractTemplateColor(
          entry.template,
        )
        const colorOverride =
          config.color.overrides?.[entry.address.toString()] ??
          ColorContract.parse({})
        const mergedColor = mergeColorContract(colorTemplate, colorOverride)

        permissionsByAddress.set(key, mergedPerm)
        colorByAddress.set(key, mergedColor)
      } catch {
        configErrorsByAddress.set(
          key,
          `failed to load template config for ${entry.template ?? entry.name ?? entry.address}`,
        )
      }
    }
  }

  const authority = deriveContractAuthority(allEntries, permissionsByAddress)
  return getContractMutability(allEntries, {
    authority,
    authorityFresh,
    permissionsByAddress,
    colorByAddress,
    configErrorsByAddress,
  })
}

export function computeProjectMutability(
  project: string,
  configReader: ConfigReader,
  templateService: TemplateService,
): Map<ChainSpecificAddress, ContractMutabilityOutput> {
  const discoveries = configReader.readDiscoveryWithReferences(project)
  return computeClusterMutability(discoveries, configReader, templateService)
}
