import {
  type Bytes,
  ChainSpecificAddress,
  EthereumAddress,
  type Hash256,
  type UnixTime,
  unique,
} from '@l2beat/shared-pure'

import type { DiscoveryCustomType } from '../config/StructureConfig'
import type { StructureContractConfig } from '../config/structureUtils'
import type { HandlerResult } from '../handlers/Handler'
import type { HandlerExecutor } from '../handlers/HandlerExecutor'
import type { ContractValue } from '../output/types'
import type { IProvider } from '../provider/IProvider'
import type { ProxyDetector } from '../proxies/ProxyDetector'
import { getImplementationNames } from '../source/getDerivedName'
import { getLibraries } from '../source/getLibraries'
import type {
  PerContractSource,
  SourceCodeService,
} from '../source/SourceCodeService'
import {
  get$Beacons,
  get$Factories,
  get$Implementations,
  get$PastUpgrades,
} from '../utils/extractors'
import {
  codeIsEOA,
  extractBytecodeAddresses,
  isStatelessBytecode,
} from './bytecode'
import { getPrecompileValues } from './getPrecompileValues'
import {
  getFollowedParameters,
  getRelativesWithSuggestedTemplates,
} from './getRelativesWithSuggestedTemplates'
import type { TemplateService } from './TemplateService'

export type Analysis = AnalyzedContract | AnalyzedEOA | Reference

interface AnalyzedCommon {
  address: ChainSpecificAddress
  deployerAddress?: ChainSpecificAddress
  deploymentTimestamp?: UnixTime
  deploymentBlockNumber?: number
  implementationNames?: Record<ChainSpecificAddress, string>
  isVerified: boolean
  proxyType?: string
  implementations: ChainSpecificAddress[]
  values: Record<string, ContractValue | undefined>
  errors: Record<string, string>
  abis: Record<string, string[]>
  sourceBundles: PerContractSource[]
  extendedTemplate?: ExtendedTemplate
  ignoreInWatchMode?: string[]
  relatives: AddressesWithTemplates
  followedFields: string[]
  usedTypes?: DiscoveryCustomType[]
}

export type AnalyzedContract = {
  type: 'Contract'
  name: string
} & AnalyzedCommon

export type Reference = {
  name: string | undefined
  address: ChainSpecificAddress
  type: 'Reference'
  targetType: Analysis['type']
  targetProject: string
}

export interface ExtendedTemplate {
  template: string
  reason: 'byExtends' | 'byReferrer' | 'byShapeMatch'
  templateHash: Hash256
}

export type AnalyzedEOA = {
  type: 'EOA'
  name: string | undefined
} & AnalyzedCommon

export type AddressesWithTemplates = Record<string, Set<string>>

export class AddressAnalyzer {
  constructor(
    private readonly proxyDetector: ProxyDetector,
    private readonly sourceCodeService: SourceCodeService,
    private readonly handlerExecutor: HandlerExecutor,
    private readonly templateService: TemplateService,
  ) {}

  async analyze(
    provider: IProvider,
    address: ChainSpecificAddress,
    config: StructureContractConfig,
    suggestedTemplates?: Set<string>,
  ): Promise<Analysis> {
    const code = await provider.getBytecode(address)
    const isEOA = codeIsEOA(code)

    const templateErrors: Record<string, string> = {}
    let extendedTemplate: ExtendedTemplate | undefined = undefined

    if (suggestedTemplates !== undefined) {
      const template = Array.from(suggestedTemplates)[0]
      if (template !== undefined) {
        // extend template even on error to make sure pruning works
        const templateValues =
          this.templateService.loadContractTemplate(template)
        config.pushValues(templateValues)
        extendedTemplate = {
          template,
          reason: 'byReferrer',
          templateHash: this.templateService.getTemplateHash(template),
        }
      }
      if (suggestedTemplates.size > 1) {
        templateErrors['@template'] =
          `Multiple templates suggested (${Array.from(suggestedTemplates).join(
            ', ',
          )})`
      }
    }

    const proxy = await this.proxyDetector.detectProxy(
      provider,
      address,
      config.proxyType,
    )
    const implementations = get$Implementations(proxy.values)
    const beacons = get$Beacons(proxy.values)
    const factories = get$Factories(proxy.values)
    const pastUpgrades = get$PastUpgrades(proxy.values)

    const sources = await this.sourceCodeService.getSources(
      provider,
      proxy.addresses,
      config.manualSourcePaths,
    )
    if (extendedTemplate === undefined) {
      const matchingTemplates = this.templateService.findMatchingTemplates(
        sources,
        address,
      )
      const template = matchingTemplates[0]
      if (template !== undefined) {
        // extend template even on error to make sure pruning works
        const templateValues =
          this.templateService.loadContractTemplate(template)
        config.pushValues(templateValues)
        extendedTemplate = {
          template,
          reason: 'byShapeMatch',
          templateHash: this.templateService.getTemplateHash(template),
        }
      }
      if (matchingTemplates.length > 1) {
        templateErrors['@template'] =
          `Multiple shapes matched (${matchingTemplates.join(', ')})`
      }
    }

    const libraries =
      config.discoverLibraries === true
        ? getLibraries(provider.chain, sources)
        : []

    const proxyResults = Object.entries(proxy.values).map(
      ([field, value]): HandlerResult => ({
        field,
        value,
        ...(isZeroSafeGuard(field, value) ? { ignoreRelative: true } : {}),
      }),
    )

    const { results, values, errors, usedTypes } =
      await this.handlerExecutor.execute(
        provider,
        address,
        sources.abi,
        config,
        proxyResults,
      )

    const libraryResults: HandlerResult[] =
      libraries.length > 0 ? [{ field: '$libraries', value: libraries }] : []

    const handlerResults = results.map(
      (result): HandlerResult => ({ ...result, value: values?.[result.field] }),
    )

    const ignoredAddresses = [
      ...implementations,
      ...beacons,
      ...factories,
      ...pastUpgrades.flatMap((e) => e[2]),
    ]
    const parameters = handlerResults
      .concat(proxyResults)
      .concat(libraryResults)
    const relatives = getRelativesWithSuggestedTemplates(
      parameters,
      config.ignoreRelatives,
      ignoredAddresses,
      config.fields,
    )
    const followedFields = getFollowedParameters(
      parameters,
      config.ignoreRelatives,
    ).map((param) => param.field)

    const shouldScanBytecode = !isEOA && provider.chain === 'ethereum'
    const uniqueImpls = shouldScanBytecode
      ? unique(implementations).filter((i) => i !== address)
      : []
    const implCodes = shouldScanBytecode
      ? await Promise.all(uniqueImpls.map((impl) => provider.getBytecode(impl)))
      : []

    const precompileValues = shouldScanBytecode
      ? await getPrecompileValues(
          provider,
          address,
          code,
          implementations,
          implCodes,
        )
      : {}
    const bytecodeValues = shouldScanBytecode
      ? getBytecodeAnalysisValues(provider.chain, code, implCodes)
      : {}
    const mergedValues = {
      ...proxy.values,
      ...precompileValues,
      ...bytecodeValues,
      ...values,
    }

    if (libraries.length > 0) {
      mergedValues.$libraries = libraries
    }

    const deployment = proxy.deployment
    const analysis = {
      type: isEOA ? 'EOA' : 'Contract',
      name: isEOA ? undefined : sources.name,
      isVerified: sources.isVerified,
      address,
      deployerAddress: deployment?.deployer,
      deploymentTimestamp: deployment?.timestamp,
      deploymentBlockNumber: deployment?.blockNumber,
      implementations: implementations,
      implementationNames: isEOA
        ? undefined
        : getImplementationNames(address, sources),
      proxyType: proxy?.type,
      values: mergedValues,
      errors: { ...templateErrors, ...errors },
      abis: sources.abis,
      sourceBundles: sources.sources,
      extendedTemplate,
      ignoreInWatchMode: config.ignoreInWatchMode,
      relatives,
      followedFields,
      usedTypes,
    } as Analysis

    return analysis
  }

  /** Reads again the template files that changed since they were read. */
  reloadTemplates(): void {
    this.templateService.reload()
  }

  /**
   * Whether `analyze` would now extend another template than it did for
   * `analysis`, or the same template changed since. Templates change during
   * discovery only when something writes them between levels. A template a
   * referrer suggested stays the referrer's choice; the referrer suggests
   * another only when it is analyzed again.
   */
  templateChanged(analysis: AnalyzedContract | AnalyzedEOA): boolean {
    const used = analysis.extendedTemplate
    const now =
      used !== undefined && used.reason !== 'byShapeMatch'
        ? used.template
        : this.templateService.findMatchingTemplates(
            { sources: analysis.sourceBundles },
            analysis.address,
          )[0]
    return (
      now !== used?.template ||
      (now !== undefined &&
        this.templateService.getTemplateHash(now) !== used?.templateHash)
    )
  }
}

export function getBytecodeAnalysisValues(
  chain: string,
  code: Bytes,
  implCodes: Bytes[],
): Record<string, ContractValue> {
  if (chain !== 'ethereum') {
    return {}
  }

  const format = (addrs: string[]) =>
    addrs.map((a) => ChainSpecificAddress.fromLong(chain, a).toString())

  const result: Record<string, ContractValue> = {}
  if (implCodes.length === 0) {
    // Always record `$bytecodeAddresses` (including `[]`) on scanned Ethereum
    // contracts so downstream consumers can distinguish scanned-empty from unscanned.
    result.$bytecodeAddresses = format(extractBytecodeAddresses(code))
    if (isStatelessBytecode(code)) {
      result.$stateless = true
    }
    return result
  }

  const implAddresses = new Set<string>()
  for (const implCode of implCodes) {
    for (const found of extractBytecodeAddresses(implCode)) {
      implAddresses.add(found)
    }
  }
  result.$bytecodeAddresses = format([...implAddresses].sort())
  return result
}

function isZeroSafeGuard(
  field: string,
  value: ContractValue | undefined,
): boolean {
  if (field !== '$safeGuard' || typeof value !== 'string') {
    return false
  }
  const address = ChainSpecificAddress.tryParse(value)
  return (
    address !== undefined &&
    ChainSpecificAddress.address(address) === EthereumAddress.ZERO
  )
}
