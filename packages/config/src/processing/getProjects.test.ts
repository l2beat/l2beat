import {
  createTrackedTxId,
  type TrackedTxConfigEntry,
  type TrackedTxFunctionCallConfig,
  type TrackedTxTransferConfig,
} from '@l2beat/shared'
import {
  assert,
  type ChainSpecificAddress,
  EthereumAddress,
  notUndefined,
  type ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import chalk from 'chalk'
import { expect } from 'earl'
import { utils } from 'ethers'
import { existsSync } from 'fs'
import groupBy from 'lodash/groupBy'
import isEqual from 'lodash/isEqual'
import sortBy from 'lodash/sortBy'
import sumBy from 'lodash/sumBy'
import uniq from 'lodash/uniq'
import {
  ADVICE_SNIPPETS,
  PRIVACY_ADVERSARIES,
  PRIVACY_ADVERSARY_ORDER,
  PRIVACY_METHODOLOGY_URL,
} from '../common/privacyAdversaries'
import { PRIVACY_TOOLS, type PrivacyTool } from '../common/privacyTools'
import { asArray } from '../templates/utils'
import { NON_DISCOVERY_DRIVEN_PROJECTS } from '../test/constants'
import { isRiskCorrectlyFormatted } from '../test/helpers'
import type { BaseProject } from '../types'
import { ecosystems } from './ecosystems'
import { hasEoaWithUpgradePermissions } from './getEoaRedWarning'
import { getProjects } from './getProjects'
import { layer2s, milestonesLayer2s } from './layer2s'
import { layer3s } from './layer3s'

describe('getProjects', () => {
  const projects = getProjects()
  const projectsById = new Map(projects.map((p) => [p.id, p]))

  it('every project has a unique and valid id and slug', () => {
    const problems: string[] = []
    const ids = new Set<ProjectId>()
    const slugs = new Set<string>()
    for (const project of projects) {
      if (!/^[a-z\-\d]+$/.test(project.slug)) {
        problems.push(`${project.id}: invalid slug ${project.slug}`)
      }
      if (ids.has(project.id)) {
        problems.push(`${project.id}: duplicate id`)
      }
      ids.add(project.id)
      if (slugs.has(project.slug)) {
        problems.push(`${project.id}: duplicate slug ${project.slug}`)
      }
      slugs.add(project.slug)

      const dir = `./src/projects/${project.id}/${project.id}.ts`
      if (!existsSync(dir)) {
        problems.push(`${project.id}: missing ${dir}`)
      }
    }
    expect(problems).toEqual([])
  })

  it('every project has statuses and display (except ecosystems, interop protocols and unreviewed liquid staking)', () => {
    const ecosystemIds = new Set(ecosystems.map((e) => e.id))
    const missing = projects
      .filter(
        (p) =>
          !(
            (ecosystemIds.has(p.id) ||
              p.interopConfig ||
              (p.liquidStaking && !p.liquidStaking.risks)) &&
            (!p.statuses || !p.display)
          ),
      )
      .filter((p) => p.statuses === undefined || p.display === undefined)
      .map((p) => p.id)
    expect(missing).toEqual([])
  })

  it('every project can be serialized', () => {
    function findNonSerializable(
      value: unknown,
      path: string[],
    ): string[] | undefined {
      if (
        typeof value === 'boolean' ||
        typeof value === 'number' ||
        typeof value === 'string' ||
        value === undefined
      ) {
        return undefined
      }
      if (Array.isArray(value)) {
        for (let i = 0; i < value.length; i++) {
          const res = findNonSerializable(value[i], [...path, i.toString()])
          if (res) {
            return res
          }
        }
        return undefined
      }
      if (
        typeof value === 'object' &&
        value !== null &&
        Object.getPrototypeOf(value) === Object.prototype
      ) {
        for (const key in value) {
          const res = findNonSerializable(Reflect.get(value, key), [
            ...path,
            key,
          ])
          if (res) {
            return res
          }
        }
        return undefined
      }
      return path
    }

    for (const project of projects) {
      const path = findNonSerializable(project, [])
      if (path) {
        throw new Error(
          `Project ${project.id} cannot be serialized. Path: ${path.join('.')}`,
        )
      }
    }
  })

  it('display.description ends with a dot', () => {
    const invalid = projects
      .filter((p) => p.display && !p.display.description.endsWith('.'))
      .map((p) => p.id)
    expect(invalid).toEqual([])
  })

  // Why: a stage is a positive claim. The website, the .md pages, the table
  // filters and the public API all read scalingInfo.stage, and the website
  // shows no stage for an "Other" project even when its config stores one.
  it('scalingInfo.stage of an "Other" project is "Not applicable"', () => {
    const withStage = projects
      .filter(
        (p) =>
          p.scalingInfo?.type === 'Other' &&
          p.scalingInfo.stage !== 'Not applicable',
      )
      .map((p) => p.id)
    expect(withStage).toEqual([])
  })

  describe('synchronization with scaling projects - layer2s and layer3s', () => {
    it('each scaling project should have a corresponding entry in the DA-BEAT', () => {
      const daLayers = projects.filter((x) => x.daLayer !== undefined)
      const daBridges = projects.filter((x) => x.daBridge !== undefined)

      // It can be squashed, but it's more readable this way
      const target = [...layer2s, ...layer3s].filter(
        (project) =>
          !project.reviewStatus &&
          !project.archivedAt &&
          // It makes no sense to list them on the DA-BEAT
          project.dataAvailability &&
          asArray(project.dataAvailability).some(
            (da) => da.layer.value !== 'None',
          ) &&
          asArray(project.dataAvailability).some(
            (da) => da.bridge.projectId !== undefined,
          ) &&
          asArray(project.dataAvailability).every((da) => {
            const bridgeProjId = da.bridge.projectId
            if (bridgeProjId === undefined) return true
            return daBridges.map((x) => x.id).includes(bridgeProjId)
          }) &&
          // an L2 can be the DA layer of an L3, and scaling projects are not
          // listed on the DA-BEAT
          asArray(project.dataAvailability).every((da) => {
            const layerProjId = da.layer.projectId
            if (layerProjId === undefined) return true
            return daLayers.map((x) => x.id).includes(layerProjId)
          }) &&
          // Will be listed on the DA-BEAT automatically
          !project.customDa,
      )

      const daBeatProjectIds = daLayers
        .flatMap((project) => project.daLayer?.usedWithoutBridgeIn ?? [])
        .concat(daBridges.flatMap((bridge) => bridge.daBridge?.usedIn ?? []))
        .map((usedIn) => usedIn.id)

      const scalingProjectIds = target.map((project) => project.id)

      const projectsWithoutDaBeatEntry = scalingProjectIds.filter(
        (project) => !daBeatProjectIds.includes(project),
      )

      // Array comparison to have a better error message with actual names
      expect(projectsWithoutDaBeatEntry).toEqual([])
    })

    it('each referenced DA bridge project exists', () => {
      const daBridgeIds = projects
        .filter((x) => x.daBridge !== undefined)
        .map((x) => x.id)

      const dangling = [...layer2s, ...layer3s].flatMap((project) =>
        asArray(project.dataAvailability)
          .map((da) => da.bridge.projectId)
          .filter(notUndefined)
          .filter((bridgeProjId) => !daBridgeIds.includes(bridgeProjId))
          .map((bridgeProjId) => `${project.id} -> ${bridgeProjId}`),
      )

      expect(dangling).toEqual([])
    })
  })

  describe('daLayer', () => {
    const SUPPORTED_ECONOMIC_SECURITY_PROJECTS = ['ethereum']

    it('every economicSecurity is supported in BE code', () => {
      const unsupported = projects
        .filter((p) => p.daLayer?.economicSecurity)
        .filter((p) => !SUPPORTED_ECONOMIC_SECURITY_PROJECTS.includes(p.id))
        .map((p) => p.id)
      expect(unsupported).toEqual([])
    })

    const SUPPORTED_DYNAMIC_VALIDATORS_PROJECTS = ['ethereum']

    it('every dynamic type validators is supported in BE code', () => {
      const unsupported = projects
        .filter((p) => p.daLayer?.validators?.type === 'dynamic')
        .filter((p) => !SUPPORTED_DYNAMIC_VALIDATORS_PROJECTS.includes(p.id))
        .map((p) => p.id)
      expect(unsupported).toEqual([])
    })
  })

  describe('zk catalog', () => {
    const usageMap = getUsageMap(projects)
    const currentZkCatalogsByTvsProject = new Map<ProjectId, ProjectId[]>()

    for (const project of projects) {
      if (!project.zkCatalogInfo) continue

      for (const tvsProject of project.zkCatalogInfo.projectsForTvs ?? []) {
        if (tvsProject.untilTimestamp) continue

        const zkCatalogs = currentZkCatalogsByTvsProject.get(
          tvsProject.projectId,
        )
        if (zkCatalogs) {
          zkCatalogs.push(project.id)
        } else {
          currentZkCatalogsByTvsProject.set(tvsProject.projectId, [project.id])
        }
      }
    }

    const unconfiguredUsages: string[] = []
    const undetectedTvsProjects: string[] = []
    for (const project of projects) {
      if (!project.zkCatalogInfo) continue
      const liveTvsProjects = new Set(
        project.zkCatalogInfo.projectsForTvs
          ?.filter((p) => !p.untilTimestamp)
          .map((p) => p.projectId),
      )

      const usedInVerifiers = uniq(
        project.zkCatalogInfo.verifierHashes.flatMap((v) =>
          v.knownDeployments.flatMap(
            (d) => d.overrideUsedIn ?? usageMap.get(`${d.address}`),
          ),
        ),
      ).filter((p): p is ProjectId => {
        if (p === undefined) return false

        // Archived projects can keep historical verifier deployments, but
        // they do not have to be listed as current TVS projects. Shared
        // verifier deployments can also be attributed to another current
        // zk catalog entry.
        if (projectsById.get(p)?.archivedAt !== undefined) return false

        const currentZkCatalogs = currentZkCatalogsByTvsProject.get(p)
        return (
          currentZkCatalogs === undefined ||
          currentZkCatalogs.includes(project.id)
        )
      })
      const usedInVerifiersSet = new Set(usedInVerifiers)

      for (const usedIn of usedInVerifiers) {
        if (!liveTvsProjects.has(usedIn)) {
          unconfiguredUsages.push(`${usedIn} in ${project.id}`)
        }
      }

      for (const tvsProject of liveTvsProjects) {
        const tvsProjectConfig = projectsById.get(tvsProject)
        if (!tvsProjectConfig || tvsProjectConfig.archivedAt) continue
        if (tvsProjectConfig.daBridge) continue
        if (!usedInVerifiersSet.has(tvsProject)) {
          undetectedTvsProjects.push(`${tvsProject} in ${project.id}`)
        }
      }
    }

    it('every verifier user is configured in TVS projects', () => {
      expect(unconfiguredUsages).toEqual([])
    })

    it('every TVS project is detected in verifier usage', () => {
      expect(undetectedTvsProjects).toEqual([])
    })
  })

  it('every proofSystem zkCatalogIds entry references a zk catalog project', () => {
    const problems: string[] = []
    for (const project of projects) {
      const zkCatalogIds = project.scalingInfo?.proofSystem?.zkCatalogIds ?? []
      if (new Set(zkCatalogIds).size !== zkCatalogIds.length) {
        problems.push(`${project.id}: duplicates`)
      }
      for (const zkCatalogId of zkCatalogIds) {
        if (projectsById.get(zkCatalogId)?.zkCatalogInfo === undefined) {
          problems.push(`${project.id}: unknown ${zkCatalogId}`)
        }
      }
    }
    expect(problems).toEqual([])
  })

  it('scaling project zkVerifiers are configured in zk catalog', () => {
    const zkCatalogAddresses = new Set<ChainSpecificAddress>()
    for (const project of projects) {
      if (!project.zkCatalogInfo) continue
      for (const verifierHash of project.zkCatalogInfo.verifierHashes) {
        for (const deployment of verifierHash.knownDeployments) {
          zkCatalogAddresses.add(deployment.address)
        }
      }
    }

    const missing: string[] = []
    for (const project of projects) {
      if (!project.scalingInfo || !project.contracts?.zkVerifiers) continue
      for (const verifier of project.contracts.zkVerifiers) {
        if (!zkCatalogAddresses.has(verifier)) {
          missing.push(`${project.id} ${verifier}`)
        }
      }
    }
    expect(missing).toEqual([])
  })

  it('zk catalog projects are archived when all their projects are archived', () => {
    const notArchived = projects
      .filter((p) => p.zkCatalogInfo && p.archivedAt === undefined)
      .filter((p) => {
        const tvsProjects = p.zkCatalogInfo?.projectsForTvs ?? []
        return (
          tvsProjects.length > 0 &&
          tvsProjects.every(
            (t) => projectsById.get(t.projectId)?.archivedAt !== undefined,
          )
        )
      })
      .map((p) => p.id)
    expect(notArchived).toEqual([])
  })

  it('every tracked externalDependency exists', () => {
    const missing = projects.flatMap((p) =>
      (p.externalDependencies ?? [])
        .filter((d) => d.type === 'tracked')
        .filter((d) => !projectsById.has(d.projectId))
        .map((d) => `${p.id} -> ${d.projectId}`),
    )
    expect(missing).toEqual([])
  })

  it('liquid staking data is set exactly on liquid staking projects', () => {
    const mismatched = projects
      .filter(
        (p) =>
          (p.defiInfo?.category === 'Liquid Staking') !==
          (p.liquidStaking !== undefined),
      )
      .map((p) => p.id)
    expect(mismatched).toEqual([])
  })

  it("each liquid staking TVL token is the only token its project's TVS counts", () => {
    const problems = projects.flatMap((p) => {
      const token = p.liquidStaking?.tvlToken
      // Untracked, or with TVL from DeFiLlama.
      if (!token || !p.tvsConfig) return []
      const ids = p.tvsConfig.map((t) => t.id.toString())
      return ids.length === 1 && ids[0] === token.id ? [] : [p.id]
    })
    expect(problems).toEqual([])
  })

  it('every liquid staking rate method is a view returning one uint256', () => {
    const problems = projects.flatMap((p) => {
      const contracts = p.liquidStaking?.tracking?.contracts
      if (contracts?.type !== 'rate') return []
      // As the indexer parses it.
      const fragments = Object.values(
        new utils.Interface([contracts.rate.method]).functions,
      )
      const fragment = fragments[0]
      if (fragments.length !== 1 || !fragment) return [p.id]
      const inputs = fragment.inputs.map((input) => input.type)
      const outputs = fragment.outputs?.map((output) => output.type)
      const isValid =
        fragment.stateMutability === 'view' &&
        (inputs.length === 0 || inputs.join() === 'uint256') &&
        outputs?.join() === 'uint256'
      return isValid ? [] : [p.id]
    })
    expect(problems).toEqual([])
  })

  it('every liquid staking bad rate period spans whole hours, with a reason', () => {
    const problems = projects.flatMap((p) =>
      (p.liquidStaking?.tracking?.badRatePeriods ?? [])
        .filter(
          (period) =>
            // The indexer reads on the hour.
            period.from % UnixTime.HOUR !== 0 ||
            period.to % UnixTime.HOUR !== 0 ||
            period.from >= period.to ||
            period.reason.trim() === '' ||
            period.reason.includes('\n'),
        )
        .map(() => p.id),
    )
    expect(problems).toEqual([])
  })

  it('every DeFi TVL source is complete', () => {
    const problems: string[] = []
    for (const project of projects) {
      const tvl = project.defiInfo?.tvl
      if (!tvl) continue

      if (tvl.source === 'l2beat') {
        if (project.tvsConfig === undefined) {
          problems.push(`${project.id}: L2BEAT source without TVS config`)
        }
        continue
      }
      if (project.tvsConfig !== undefined) {
        problems.push(`${project.id}: external source with TVS config`)
      }
      if (tvl.protocolSlug.length === 0) {
        problems.push(`${project.id}: empty protocolSlug`)
      }
      if (tvl.sinceTimestamp <= 0) {
        problems.push(`${project.id}: non-positive sinceTimestamp`)
      }
      if (tvl.chains.length === 0) {
        problems.push(`${project.id}: no chains`)
      }
      if (new Set(tvl.chains.map((c) => c.chain)).size !== tvl.chains.length) {
        problems.push(`${project.id}: duplicate chain`)
      }
      if (
        new Set(tvl.chains.map((c) => c.providerChain)).size !==
        tvl.chains.length
      ) {
        problems.push(`${project.id}: duplicate providerChain`)
      }
    }
    expect(problems).toEqual([])
  })

  describe('privacy projects', () => {
    const chainNames = new Set(
      projects.flatMap((p) => (p.chainConfig ? [p.chainConfig.name] : [])),
    )

    const privacyProjects = projects.flatMap((p) =>
      p.privacyInfo ? [{ project: p, privacyInfo: p.privacyInfo }] : [],
    )

    it('every project has valid trackedOn chains', () => {
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        const trackedOn = privacyInfo.trackedOn
        if (trackedOn.length === 0) {
          problems.push(`${project.id}: not tracked on any chain`)
        }
        if (new Set(trackedOn).size !== trackedOn.length) {
          problems.push(`${project.id}: duplicate trackedOn chains`)
        }
        for (const chain of trackedOn) {
          if (!chainNames.has(chain)) {
            problems.push(`${project.id}: no chainConfig named ${chain}`)
          }
        }
      }
      expect(problems).toEqual([])
    })

    it('every project runs on other scaling projects, each listed once', () => {
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        const scalingProjects = privacyInfo.scalingProjects ?? []
        if (new Set(scalingProjects).size !== scalingProjects.length) {
          problems.push(`${project.id}: runsOn repeats a scaling project`)
        }
        for (const id of scalingProjects) {
          if (!projectsById.get(id)?.scalingInfo || id === project.id) {
            problems.push(`${project.id}: ${id} is not another scaling project`)
          }
        }
      }
      expect(problems).toEqual([])
    })

    it('every reproducible project and fixed app has a verified build', () => {
      // Reproducible needs every artifact on the user's path, the reference
      // app included, which reproduces only as a pinned, rebuilt release. A
      // release that does not rebuild can hide any power, so its app channel
      // is never green.
      const problems = privacyProjects
        .filter(({ privacyInfo }) => {
          const delivery = privacyInfo.referenceApp?.delivery
          return (
            (privacyInfo.reproducibility.value === 'Reproducible' ||
              privacyInfo.exitWindow.channels.app.sentiment === 'good') &&
            !(delivery?.type === 'pinned' && delivery.rebuild)
          )
        })
        .map(({ project }) => `${project.id}: no verified build`)
      expect(problems).toEqual([])
    })

    it('every project has at most one zk catalog trusted setup entry', () => {
      const invalid = privacyProjects
        .filter(({ project }) => {
          const trustedSetups = project.zkCatalogInfo?.trustedSetups ?? []
          return trustedSetups.length > 1
        })
        .map(({ project }) => project.id)
      expect(invalid).toEqual([])
    })

    it('every project has valid anonymity-set configuration', () => {
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        const trackedBucketIds = new Set<string>()
        const seriesIds = new Set<string>()
        let configuredBuckets = 0

        for (const token of privacyInfo.tokens ?? []) {
          for (const bucket of token.buckets) {
            const amounts = bucket.anonymitySet?.minimumAmounts
            if (amounts === undefined) continue

            if (amounts.length === 0) {
              problems.push(`${project.id} ${bucket.id}: no minimumAmounts`)
            }
            if (trackedBucketIds.has(bucket.id)) {
              problems.push(`${project.id} ${bucket.id}: duplicate bucket`)
            }
            trackedBucketIds.add(bucket.id)

            configuredBuckets++
            for (const amount of amounts) {
              if (!/^[1-9]\d*$/.test(amount)) {
                problems.push(`${project.id} ${bucket.id}: invalid ${amount}`)
              }
              const seriesId = `${bucket.id}:${amount}`
              if (seriesIds.has(seriesId)) {
                problems.push(`${project.id}: duplicate series ${seriesId}`)
              }
              seriesIds.add(seriesId)
            }
          }
        }

        // Partially attributed sets are tracked through buckets. Every other
        // state replaces them: key registrations are tracked through a
        // registry, and the remaining states are not tracked at all.
        const anonymitySet = privacyInfo.anonymitySet
        if (anonymitySet?.type === 'partially-attributed') {
          if (configuredBuckets === 0) {
            problems.push(`${project.id}: ${anonymitySet.type} without buckets`)
          }
        } else if (anonymitySet !== undefined && configuredBuckets !== 0) {
          problems.push(`${project.id}: ${anonymitySet.type} with buckets`)
        }

        if (anonymitySet?.type === 'key-registrations') {
          const contracts = Object.values(project.contracts?.addresses ?? {})
            .flat()
            .map((contract) => contract.address)
          if (!contracts.includes(anonymitySet.registry)) {
            problems.push(`${project.id}: registry is not a project contract`)
          }
          if (anonymitySet.sinceTimestamp <= 0) {
            problems.push(`${project.id}: non-positive registry sinceTimestamp`)
          }
        }

        const ellipticCurveBreak = privacyInfo.anonymitySetEllipticCurveBreak
        if (ellipticCurveBreak !== undefined) {
          const { passRate, note } = ellipticCurveBreak
          if (configuredBuckets === 0) {
            problems.push(
              `${project.id}: anonymitySetEllipticCurveBreak without buckets`,
            )
          }
          if (!(passRate > 0 && passRate < 1)) {
            problems.push(
              `${project.id}: invalid anonymitySetEllipticCurveBreak passRate ${passRate}`,
            )
          }
          if (note.trim() === '') {
            problems.push(
              `${project.id}: empty anonymitySetEllipticCurveBreak note`,
            )
          }
          for (const token of privacyInfo.tokens ?? []) {
            for (const bucket of token.buckets) {
              if (bucket.anonymitySet === undefined) continue
              if (
                bucket.type !== 'denomination' ||
                bucket.deposit.extractor !== 'fixedAmount' ||
                bucket.anonymitySet.minimumAmounts.length !== 1 ||
                bucket.anonymitySet.minimumAmounts[0] !==
                  bucket.deposit.params.amount
              ) {
                problems.push(
                  `${project.id} ${bucket.id}: anonymitySetEllipticCurveBreak requires fixed-amount single-denomination buckets`,
                )
              }
            }
          }
        }
      }
      expect(problems).toEqual([])
    })

    it('every adversary cell is consistent with the baseline and contracts', () => {
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        const adversaries = privacyInfo.adversaries
        if (!adversaries) continue
        const baseline = adversaries.cells.publicObserver
        const contractNames = new Set(
          Object.values(project.contracts?.addresses ?? {})
            .flat()
            .map((c) => c.name),
        )
        for (const [adversaryId, cell] of Object.entries(adversaries.cells)) {
          if (
            (cell.interior !== undefined) !==
            (baseline.interior !== undefined)
          ) {
            problems.push(
              `${project.id} ${adversaryId}: interior map differs from baseline`,
            )
          }
          for (const source of cell.sources ?? []) {
            if (!('contract' in source)) continue
            if (!contractNames.has(source.contract)) {
              problems.push(
                `${project.id} ${adversaryId}: unknown contract ${source.contract}`,
              )
            }
          }
        }
      }
      expect(problems).toEqual([])
    })

    // Steps are the single home of the advice, and a red cell has nothing a user can do.
    it('every advice step defends a cell that is not red', () => {
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        const adversaries = privacyInfo.adversaries
        if (!adversaries?.advice) continue
        const names = adversaries.advice.map((step) => step.name)
        if (new Set(names).size !== names.length) {
          problems.push(`${project.id}: step names repeat`)
        }
        for (const step of adversaries.advice) {
          if (step.against.length === 0) {
            problems.push(`${project.id} ${step.name}: defends no cell`)
          }
          // The wait snippet tells the user to wait a random time, which the page draws.
          if (
            (step.text === ADVICE_SNIPPETS.wait) !==
            (step.randomWait === true)
          ) {
            problems.push(
              `${project.id} ${step.name}: wait snippet and randomWait differ`,
            )
          }
          for (const id of step.against) {
            if (adversaries.cells[id].sentiment === 'bad') {
              problems.push(`${project.id} ${step.name}: defends red ${id}`)
            }
          }
        }
      }
      expect(problems).toEqual([])
    })

    // The entry holds the download and why we chose the app, so a step
    // links it, never the vendor.
    it('every advice step links the tools it names to their entries', () => {
      const tools: PrivacyTool[] = Object.values(PRIVACY_TOOLS)
      const downloads = tools.flatMap((tool) =>
        [...`${tool.head} ${tool.text}`.matchAll(/\]\((https:[^)]+)\)/g)].map(
          (match) => match[1],
        ),
      )
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        for (const step of privacyInfo.adversaries?.advice ?? []) {
          const links = [...step.text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)]
          const unlinked = step.text.replace(/\[[^\]]+\]\([^)]+\)/g, '')
          for (const tool of tools) {
            const href = `${PRIVACY_METHODOLOGY_URL}#${tool.anchor}`
            for (const name of tool.names) {
              if (unlinked.includes(name)) {
                problems.push(`${project.id} ${step.name}: ${name} unlinked`)
              }
            }
            for (const [, text, target] of links) {
              const named = tool.names.some((name) => text.includes(name))
              if (named !== (target === href)) {
                problems.push(`${project.id} ${step.name}: link ${text}`)
              }
            }
          }
          for (const [, text, target] of links) {
            if (downloads.includes(target)) {
              problems.push(
                `${project.id} ${step.name}: ${text} links a download`,
              )
            }
          }
        }
      }
      expect(problems).toEqual([])
    })

    // Readers compare projects item by item, and a cell that is not green needs its reason here.
    it('every risk summary item is one short sentence and covers the cells', () => {
      const sections = [
        'upgrades-and-governance',
        'trusted-setups',
        'contracts',
        'permissions',
        'verifiers',
      ]
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        if (!privacyInfo.riskSummary) continue
        const risks = privacyInfo.riskSummary.flatMap((group) => group.risks)

        for (const { text, see } of risks) {
          if (!text.endsWith('.')) {
            problems.push(`${project.id}: no final dot: ${text}`)
          }
          // The page adds the cell names, which count like the words before them.
          const pointer = (see ?? []).map((id) => PRIVACY_ADVERSARIES[id].label)
          const words = [text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')]
            .concat(pointer.length > 0 ? ['see', pointer.join(' and ')] : [])
            .join(' ')
            .split(/\s+/).length
          if (words > 25) {
            problems.push(`${project.id}: ${words} words: ${text}`)
          }
          if (see && (see.length === 0 || new Set(see).size < see.length)) {
            problems.push(`${project.id}: empty or repeated cells: ${text}`)
          }
          for (const [, id] of text.matchAll(/\]\(#([^)]*)\)/g)) {
            if (!sections.includes(id)) {
              problems.push(`${project.id}: link to missing section ${id}`)
            }
          }
        }

        const pointed = new Set(risks.flatMap((risk) => risk.see ?? []))
        for (const id of PRIVACY_ADVERSARY_ORDER) {
          const cell = privacyInfo.adversaries?.cells[id]
          if (cell && cell.sentiment !== 'good' && !pointed.has(id)) {
            problems.push(`${project.id}: no item points at ${id}`)
          }
        }
        if (
          (project.zkCatalogInfo?.trustedSetups?.length ?? 0) > 0 &&
          !risks.some((risk) => risk.text.includes('](#trusted-setups)'))
        ) {
          problems.push(`${project.id}: trusted setup not linked`)
        }
      }
      expect(problems).toEqual([])
    })

    // The tooltip shows the short description alone, so a second sentence would read as cut off.
    it('every adversary short description is one sentence', () => {
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        const cells = Object.entries(privacyInfo.adversaries?.cells ?? {})
        for (const [adversaryId, cell] of cells) {
          if (/[.!?]\s/.test(cell.exposureShort)) {
            problems.push(`${project.id} ${adversaryId}`)
          }
        }
      }
      expect(problems).toEqual([])
    })

    // A secret ballot moves no funds, so its compliance cannot be graded on the funds ladder.
    const WITHOUT_COMPLIANCE = ['interfold']

    it('every project but those without funds has a compliance reading', () => {
      const missing = privacyProjects
        .filter(
          ({ project, privacyInfo }) =>
            (privacyInfo.compliance === undefined) !==
            WITHOUT_COMPLIANCE.includes(project.id),
        )
        .map(({ project }) => project.id)
      expect(missing).toEqual([])
    })

    // Each power shows its text and its link in one line, so each stays short and checkable.
    it('every shown compliance power is one short sentence with a checkable source', () => {
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        const compliance = privacyInfo.compliance
        if (!compliance) continue
        const contractNames = new Set(
          Object.values(project.contracts?.addresses ?? {})
            .flat()
            .map((c) => c.name),
        )
        const powers = compliance.ladders.flatMap((ladder) =>
          ladder.layers.flatMap((layer) =>
            layer.rungs.flatMap((rung) =>
              rung.powers.map((power) => ({ id: ladder.label, ...power })),
            ),
          ),
        )
        for (const { id, text } of powers) {
          if (!text.endsWith('.') || /[.!?]\s/.test(text)) {
            problems.push(`${project.id} ${id}: not one sentence: ${text}`)
          }
          if (text.split(/\s+/).length > 25) {
            problems.push(`${project.id} ${id}: too long: ${text}`)
          }
        }
        const sourced = [
          ...powers,
          ...(compliance.disclosure
            ? [{ id: 'disclosure', source: compliance.disclosure.source }]
            : []),
        ]
        for (const { id, source } of sourced) {
          if ('contract' in source && !contractNames.has(source.contract)) {
            problems.push(
              `${project.id} ${id}: unknown contract ${source.contract}`,
            )
          }
          if (
            'url' in source &&
            source.checked !== undefined &&
            !isDay(source.checked)
          ) {
            problems.push(`${project.id} ${id}: ${source.checked}`)
          }
        }
      }
      expect(problems).toEqual([])
    })

    // Round-trip, since Date.parse rolls 2026-02-30 over to March.
    const isDay = (value: string) => {
      const time = Date.parse(value)
      return (
        !Number.isNaN(time) &&
        new Date(time).toISOString().slice(0, 10) === value
      )
    }

    // The page prints the date after the title, so a title carries none.
    it('every source keeps its check date in the checked field', () => {
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        const cells = Object.entries(privacyInfo.adversaries?.cells ?? {})
        for (const [adversaryId, cell] of cells) {
          for (const source of cell.sources ?? []) {
            if (!('url' in source)) continue
            if (source.checked !== undefined && !isDay(source.checked)) {
              problems.push(`${project.id} ${adversaryId}: ${source.checked}`)
            }
            if (/\(.*\d{4}-\d{2}-\d{2}\)$/.test(source.title)) {
              problems.push(`${project.id} ${adversaryId}: ${source.title}`)
            }
          }
        }
      }
      expect(problems).toEqual([])
    })

    // The page prints these dates and hashes as they are.
    it('every reference app has valid dates and a full commit hash', () => {
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        const app = privacyInfo.referenceApp
        if (!app) continue
        if (!isDay(app.since)) {
          problems.push(`${project.id}: since ${app.since}`)
        }
        if (app.source && !/^[0-9a-f]{40}$/.test(app.source.commit)) {
          problems.push(`${project.id}: commit ${app.source.commit}`)
        }
        if (app.checked !== undefined && !isDay(app.checked)) {
          problems.push(`${project.id}: checked ${app.checked}`)
        }
        if (app.source && (app.checked !== undefined || app.build)) {
          problems.push(`${project.id}: an open app pins its commit only`)
        }
        for (const checkedApp of app.checkedApps ?? []) {
          if (checkedApp.checked !== undefined && !isDay(checkedApp.checked)) {
            problems.push(`${project.id}: ${checkedApp.name} checked`)
          }
        }
      }
      expect(problems).toEqual([])
    })

    // The page prints the pin for users to compare, and words the delivery
    // from these fields.
    it('every reference app delivery fits its release and source', () => {
      const problems: string[] = []
      for (const { project, privacyInfo } of privacyProjects) {
        const app = privacyInfo.referenceApp
        if (!app) continue
        const delivery = app.delivery
        if (delivery.type === 'hosted') {
          if (app.version !== undefined) {
            problems.push(`${project.id}: a hosted app has no release version`)
          }
          continue
        }
        if (delivery.rebuild !== undefined) {
          if (!app.source) {
            problems.push(`${project.id}: a rebuild needs public source`)
          }
          if (!delivery.rebuild.startsWith('https://')) {
            problems.push(`${project.id}: rebuild ${delivery.rebuild}`)
          }
        }
        if (delivery.type === 'latestOnly') {
          if (delivery.store.trim().length === 0) {
            problems.push(`${project.id}: store name`)
          }
          continue
        }
        const pin = delivery.pin
        if (pin.type === 'sha256') {
          if (!/^[0-9a-f]{64}$/.test(pin.hash)) {
            problems.push(`${project.id}: sha256 ${pin.hash}`)
          }
          if (pin.file.trim().length === 0 || app.version === undefined) {
            problems.push(`${project.id}: a pinned file names its release`)
          }
        }
        // Base32 CIDv1, the form IPFS Desktop serves under /ipfs/.
        if (pin.type === 'ipfs' && !/^b[a-z2-7]{58}$/.test(pin.cid)) {
          problems.push(`${project.id}: cid ${pin.cid}`)
        }
      }
      expect(problems).toEqual([])
    })
  })

  describe('contracts', () => {
    it('every contract name is not empty', () => {
      const unnamed = projects.flatMap((p) =>
        Object.values(p.contracts?.addresses ?? {})
          .flat()
          .filter((c) => c.name.trim().length === 0)
          .map((c) => `${p.id} ${c.address}`),
      )
      // Most likely unverified, the name needs to be assigned manually
      expect(unnamed).toEqual([])
    })

    it('every contracts.upgradableBy is valid', () => {
      for (const project of projects) {
        const permissions = Object.values(project.permissions ?? {})
        const all = [
          ...permissions.flatMap((p) => p.roles ?? []),
          ...permissions.flatMap((p) => p.actors ?? []),
        ]
        const actorIds = all.map((a) => a.id)

        const contracts = Object.values(project.contracts?.addresses ?? {})
        for (const contract of contracts.flat()) {
          for (const actor of contract.upgradableBy ?? []) {
            const expected = actor.id ?? actor.name

            if (actorIds.includes(expected)) {
              const reachableActorMarkedUnreachableMessage = [
                '',
                chalk.red('ERROR:'),
                `Contract ${contract.name} (${contract.address}) in project ${chalk.blue(project.id)} has upgrader ${chalk.magenta(expected)} marked as unreachable.`,
                'Reachable upgraders should not have unreachable: true.',
                '',
                `${chalk.green('POSSIBLE FIX')}: remove unreachable: true for reachable upgraders`,
              ].join('\n')
              assert(
                actor.unreachable !== true,
                reachableActorMarkedUnreachableMessage,
              )
              continue
            }

            const missingActorMessage = [
              '',
              chalk.red('ERROR:'),
              `Contract ${contract.name} (${contract.address}) in project ${chalk.blue(project.id)} is marked as upgradable by an actor named ${chalk.magenta(expected)}.`,
              `But the actor ${chalk.magenta(expected)} does not exist in the list of actors!`,
              '',
              `${chalk.cyan('Current actors')}: ${all.map((a) => a.name).join(', ')}`,
              '',
              `${chalk.green('POSSIBLE FIX')}: check if the actor should be marked with unreachable: true`,
            ].join('\n')

            assert(actor.unreachable === true, missingActorMessage)

            const unreachableActorWithIdMessage = [
              '',
              chalk.red('ERROR:'),
              `Contract ${contract.name} (${contract.address}) in project ${chalk.blue(project.id)} has unreachable upgrader ${chalk.magenta(actor.name)}.`,
              'Unreachable upgraders cannot be linked to a permission actor id.',
              '',
              `${chalk.green('POSSIBLE FIX')}: remove the id field for unreachable upgraders`,
            ].join('\n')

            assert(actor.id === undefined, unreachableActorWithIdMessage)
          }
        }
      }
    })

    it('every contracts risk is correctly formatted', () => {
      const invalid = projects.flatMap((p) =>
        (p.contracts?.risks ?? [])
          .filter((r) => !isRiskCorrectlyFormatted(r))
          .map((r) => `${p.id}: ${r.text}`),
      )
      expect(invalid).toEqual([])
    })
  })

  describe('milestones', () => {
    const allMilestones = [
      ...milestonesLayer2s.map((milestone) => ({
        label: `${milestone.title} (main page)`,
        milestone,
      })),
      ...projects.flatMap((p) =>
        [...(p.milestones ?? []), ...(p.interopConfig?.milestones ?? [])].map(
          (milestone) => ({
            label: `${milestone.title} (${p.id})`,
            milestone,
          }),
        ),
      ),
    ]

    it('name is no longer than 50 characters', () => {
      const invalid = allMilestones
        .filter(({ milestone }) => milestone.title.length > 50)
        .map(({ label }) => label)
      expect(invalid).toEqual([])
    })

    it('description ends with a dot', () => {
      const invalid = allMilestones
        .filter(({ milestone }) => milestone.description !== undefined)
        .filter(({ milestone }) => !milestone.description?.endsWith('.'))
        .map(({ label }) => label)
      expect(invalid).toEqual([])
    })

    it('description is no longer than 100 characters', () => {
      const invalid = allMilestones
        .filter(({ milestone }) => (milestone.description?.length ?? 0) > 100)
        .map(({ label }) => label)
      expect(invalid).toEqual([])
    })

    it('date is full day', () => {
      const invalid = allMilestones
        .filter(
          ({ milestone }) =>
            !UnixTime.isFull(
              UnixTime.fromDate(new Date(milestone.date)),
              'day',
            ),
        )
        .map(({ label }) => label)
      expect(invalid).toEqual([])
    })

    it('date is correct', () => {
      const invalid = allMilestones
        .filter(({ milestone }) =>
          Number.isNaN(new Date(milestone.date).getTime()),
        )
        .map(({ label }) => label)
      expect(invalid).toEqual([])
    })
  })

  describe('chain config', () => {
    const chains = projects
      .map((x) =>
        x.chainConfig
          ? {
              projectId: x.id,
              ...x.chainConfig,
            }
          : undefined,
      )
      .filter((x) => x !== undefined)

    it('every name is lowercase a-z0-9 <20 characters', () => {
      for (const chain of chains) {
        expect(chain.name).toMatchRegex(/^[a-z0-9]{1,20}$/)
      }
    })

    it('every name is unique', () => {
      const encountered = new Set()
      for (const chain of chains) {
        expect(encountered.has(chain.name)).toEqual(false)
        encountered.add(chain.name)
      }
    })

    it('every name is equal to projectId', () => {
      // in many places chain name and project id are used interchangeably so we need them to be the same
      // do not add new projects here!
      const KNOWN_EXCEPTIONS = ['polygonpos', 'g7', 'apexomni', 'apexpro']

      for (const chain of chains) {
        if (KNOWN_EXCEPTIONS.includes(chain.name)) continue
        expect(chain.name).toEqual(chain.projectId)
      }
    })

    it('every chainId is unique', () => {
      const encountered = new Set()
      for (const chain of chains) {
        if (encountered.has(chain.chainId)) {
          expect(chain.chainId).toEqual(undefined)
        }
        encountered.add(chain.chainId)
      }
    })

    it('every explorerUrl does not end with /', () => {
      for (const chain of chains) {
        if (chain.explorerUrl) {
          expect(chain.explorerUrl).toMatchRegex(/\w$/)
        }
      }
    })

    it('every api url uses https', () => {
      for (const chain of chains) {
        for (const api of chain.apis) {
          if ('url' in api && api.url !== undefined) {
            expect(api.url).toMatchRegex(/^https:\/\//)
          }
        }
      }
    })

    it('every multicall3 contract has the same address', () => {
      const address = EthereumAddress(
        '0xcA11bde05977b3631167028862bE2a173976CA11',
      )

      const invalid = chains
        .filter(
          (c) =>
            c.name !== 'zksync2' &&
            c.name !== 'kinto' &&
            c.name !== 'degen' &&
            c.name !== 'abstract',
        ) // we are omitting zksync2, degen and kinto as they use different addresses
        .flatMap(
          (x) => x.multicallContracts?.map((y) => [x.name, y] as const) ?? [],
        )
        .filter(([_, y]) => y.version === '3' && y.address !== address)
        .map(([chain]) => chain)
      expect(invalid).toEqual([])
    })

    it('multicall contracts are sorted by sinceBlock', () => {
      const unsorted = chains
        .filter((chain) => {
          const blocks = (chain.multicallContracts ?? []).map(
            (x) => x.sinceBlock,
          )
          return blocks.some((block, i) => block > (blocks[i - 1] ?? block))
        })
        .map((chain) => chain.name)
      expect(unsorted).toEqual([])
    })
  })

  describe('Tracked transactions', () => {
    it('every TrackedTxId is unique', () => {
      const ids = new Set<string>()
      for (const project of projects) {
        const trackedTxsIds =
          project.trackedTxsConfig?.map((entry) => createTrackedTxId(entry)) ??
          []
        for (const id of trackedTxsIds) {
          assert(!ids.has(id), `Duplicate TrackedTxsId in ${project.id}`)
          ids.add(id)
        }
      }
    })

    it('every untilTimestamp (if present) is greater than sinceTimestamp', () => {
      const invalid = projects.flatMap((p) =>
        (p.trackedTxsConfig ?? [])
          .filter(
            (c) => c.untilTimestamp && c.untilTimestamp <= c.sinceTimestamp,
          )
          .map((c) => `${p.id} ${createTrackedTxId(c)}`),
      )
      expect(invalid).toEqual([])
    })

    describe('transfers', () => {
      it('every configuration points to unique transfer params', () => {
        const transfers = new Set<string>()
        for (const project of projects) {
          const transferConfigs = project.trackedTxsConfig?.filter(
            (
              e,
            ): e is TrackedTxConfigEntry & {
              params: TrackedTxTransferConfig
            } => e.params.formula === 'transfer',
          )
          for (const config of transferConfigs ?? []) {
            const key =
              (config.params.from ? `${config.params.from.toString()}-` : '') +
              `${config.params.to.toString()}-${config.type}`
            assert(
              !transfers.has(key),
              `Duplicate transfer config in ${project.id}`,
            )
            transfers.add(key)
          }
        }
      })
    })
    describe('function calls', () => {
      type FunctionCallEntry = TrackedTxConfigEntry & {
        params: TrackedTxFunctionCallConfig
      }
      const functionCalls = projects.flatMap((project) =>
        (project.trackedTxsConfig ?? [])
          .filter(
            (e): e is FunctionCallEntry => e.params.formula === 'functionCall',
          )
          .map((config) => ({ projectId: project.id, config })),
      )
      const callKey = (c: FunctionCallEntry) =>
        `${c.params.address.toString()}-${c.params.selector}`
      const configKey = (c: FunctionCallEntry) =>
        `${callKey(c)}-${c.untilTimestamp?.toString()}-${c.type}-${c.subtype}`

      it('every configuration points to unique function call params, unless the projects declare the call shared', () => {
        const byConfig = groupBy(functionCalls, (e) => configKey(e.config))
        for (const entries of Object.values(byConfig)) {
          if (entries.length === 1) continue
          const projectIds = entries.map((e) => e.projectId)
          assert(
            new Set(projectIds).size === projectIds.length,
            `Duplicate function call config in ${projectIds[0]}`,
          )
          for (const { projectId, config } of entries) {
            const others = projectIds.filter((id) => id !== projectId)
            assert(
              isEqual(sortBy(config.params.sharedWith ?? []), sortBy(others)),
              `Duplicate function call config in ${projectId}: list ${others.join(', ')} in sharedWith if the call is shared on purpose`,
            )
          }
        }
      })

      it('the cost of a shared function call is split, never counted more than once', () => {
        const costs = functionCalls.filter((e) => e.config.type === 'l2costs')
        const byConfig = groupBy(costs, (e) => configKey(e.config))
        const overcounted = Object.values(byConfig)
          .filter((entries) => entries.length > 1)
          .filter(
            (entries) =>
              sumBy(entries, (e) =>
                e.config.type === 'l2costs'
                  ? (e.config.costMultiplier ?? 1)
                  : 0,
              ) > 1,
          )
          .map((entries) => entries.map((e) => e.projectId).join(', '))
        expect(overcounted).toEqual([])
      })

      it('every project named in sharedWith tracks the same function call', () => {
        const trackers = new Set(
          functionCalls.map((e) => `${e.projectId}-${callKey(e.config)}`),
        )
        const missing = functionCalls.flatMap(({ projectId, config }) =>
          (config.params.sharedWith ?? [])
            .filter((other) => !trackers.has(`${other}-${callKey(config)}`))
            .map((other) => `${projectId} -> ${other}`),
        )
        expect(missing).toEqual([])
      })
    })
  })

  describe('links', () => {
    it('every websites list is not empty', () => {
      const empty = projects
        .filter((p) => p.display?.links.websites?.length === 0)
        .map((p) => p.id)
      expect(empty).toEqual([])
    })

    it('every link is https', () => {
      const invalid = projects
        .flatMap((x) =>
          (Object.values(x.display?.links ?? {}) as string[]).flat(),
        )
        .filter((link) => !link.startsWith('https://'))
      expect(invalid).toEqual([])
    })

    it('social media links are properly formatted', () => {
      const invalid = projects
        .flatMap((x) => x.display?.links.socialMedia ?? [])
        .filter((link) => !isSocialMediaLinkFormatted(link))
      expect(invalid).toEqual([])
    })
  })

  // TODO: refactor config so there are no more zeroes, resync data
  describe('daTracking', () => {
    // Some of the projects have sinceBlock set to zero because they were added at DA Module start
    const excluded = new Set([
      'aevo',
      'ancient',
      'arbitrum',
      'base',
      'bob',
      'fuel',
      'hypr',
      'ink',
      'karak',
      'kinto',
      'kroma',
      'linea',
      'loopring',
      'lyra',
      'eclipse',
      'mantapacific',
      'mint',
      'morph',
      'optimism',
      'orderly',
      'paradex',
      'polynomial',
      'scroll',
      'sophon',
      'starknet',
      'superlumio',
      'taiko',
      'b3',
      'deri',
      'ham',
      'rari',
      'stack',
    ])

    const trackingConfigs = projects.flatMap((p) =>
      (p.daTrackingConfig ?? []).map((config) => ({ projectId: p.id, config })),
    )

    // All new projects should have non-zero sinceBlock - it will make sync more efficient
    it('every project has non-zero sinceBlock', () => {
      const invalid = trackingConfigs
        .filter(({ projectId }) => !excluded.has(projectId))
        .filter(({ config }) => config.sinceBlock <= 0)
        .map(({ projectId }) => projectId)
      expect(invalid).toEqual([])
    })

    // The backend compares these raw strings against tx to/from addresses,
    // so a chain-prefixed address (e.g. 'eth:0x...') silently matches nothing
    it('every ethereum inbox and sequencer is a plain unprefixed address', () => {
      const invalid = trackingConfigs.flatMap(({ projectId, config }) =>
        [config.inbox, ...(config.sequencers ?? [])]
          .filter((a) => EthereumAddress.tryParse(a) === undefined)
          .map((a) => `${projectId} ${a}`),
      )
      expect(invalid).toEqual([])
    })

    // A project that posts blobs without a tracking config shows up as an
    // unknown blob sender on the blobs page (e.g. Nova after its switch to
    // blobs, Fluent since launch).
    it('every live project with Ethereum blobs DA has ethereum tracking', () => {
      const missing = projects
        // L3s inherit the label from their host chain, which posts for them
        .filter(
          (p) =>
            p.archivedAt === undefined &&
            p.scalingInfo?.hostChain.id === 'ethereum',
        )
        .filter((p) =>
          (p.scalingDa ?? []).some(
            (da) =>
              da.layer.value === 'Ethereum' &&
              da.layer.secondLine?.includes('Blobs'),
          ),
        )
        .filter((p) => (p.daTrackingConfig ?? []).length === 0)
        .map((p) => p.id)
      expect(missing).toEqual([])
    })
  })

  // New projects are expected to be discovery driven. Read the comment in constants.ts
  it('all new projects with discovery are discovery driven', () => {
    const notDiscoveryDriven = projects
      .filter((p) => p.discoveryInfo && p.archivedAt === undefined)
      .filter((p) => !NON_DISCOVERY_DRIVEN_PROJECTS.includes(p.id.toString()))
      .filter((p) => !p.discoveryInfo?.isDiscoDriven)
      .map((p) => p.id)
    expect(notDiscoveryDriven).toEqual([])
  })

  it('every project with discovery shows an EOA upgrade red warning when discovery has one', () => {
    const missing = projects
      .filter((p) => p.discoveryInfo && hasEoaWithUpgradePermissions(p.id))
      .filter((p) => p.statuses?.redWarning === undefined)
      .map((p) => p.id)
    expect(missing).toEqual([])
  })

  describe('badges', () => {
    const singularBadges = ['Infra', 'RaaS', 'Stack', 'Fork', 'L3ParentChain']

    for (const badge of singularBadges) {
      it(`has maximum one ${badge} badge`, () => {
        for (const project of projects) {
          const badges = project.display?.badges?.filter(
            (b) => b.type === badge,
          )
          if (badges) {
            expect(badges.length).toBeLessThanOrEqual(1)
          }
        }
      })
    }
  })

  it('associated tokens can only have category other', () => {
    const invalid = projects.flatMap((p) =>
      (p.tvsConfig ?? [])
        .filter((t) => t.isAssociated && t.category !== 'other')
        .map((t) => `${p.id}: ${t.id}`),
    )
    expect(invalid).toEqual([])
  })
})

function isSocialMediaLinkFormatted(link: string): boolean {
  if (link.includes('discord')) {
    return /^https:\/\/discord\.(gg|com\/invite)\/[\w-]+$/.test(link)
  }
  if (link.includes('t.me')) {
    return /^https:\/\/t\.me\/(joinchat\/)?[\w\-+]+$/.test(link)
  }
  if (link.includes('medium')) {
    return /^https:\/\/([\w-]+\.)?medium\.com\/[@\w-]*$/.test(link)
  }
  if (link.includes('twitter')) {
    return /^https:\/\/twitter\.com\/[\w-]+$/.test(link)
  }
  if (link.includes('reddit')) {
    return /^https:\/\/reddit\.com\/r\/[\w-]+\/$/.test(link)
  }
  if (link.includes('youtube')) {
    return (
      link.includes('playlist') ||
      /^https:\/\/youtube\.com\/((c|channel)\/|@)[\w-]+$/.test(link)
    )
  }
  if (link.includes('twitch')) {
    return /^https:\/\/twitch\.tv\/[\w-]+$/.test(link)
  }
  if (link.includes('gitter')) {
    return /^https:\/\/gitter\.im\/[\w-/]+$/.test(link)
  }
  if (link.includes('instagram')) {
    return /^https:\/\/instagram\.com\/[\w-./]+$/.test(link)
  }
  return true
}

// This is simpler version of getContractUtils that we have in FE. It's used only for testing.
function getUsageMap(projects: BaseProject[]) {
  const usageMap = new Map<`${ChainSpecificAddress}`, ProjectId[]>()

  function addUsage(address: ChainSpecificAddress, usage: ProjectId) {
    const key = `${address}` as const
    const uses = usageMap.get(key)
    if (!uses) {
      usageMap.set(key, [usage])
      return
    }
    if (!uses.includes(usage)) {
      uses.push(usage)
    }
  }

  for (const project of projects) {
    if (
      !(project.scalingInfo || project.daBridge || project.privacyInfo) ||
      !project.contracts
    )
      continue

    for (const [, contracts] of Object.entries(project.contracts.addresses)) {
      for (const contract of contracts) {
        addUsage(contract.address, project.id)
        for (const impl of contract.upgradeability?.implementations ?? []) {
          addUsage(impl, project.id)
        }
      }
    }
  }
  return usageMap
}
