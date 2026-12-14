import {
  colorize,
  generateClingoForDiscoveries,
  generatePermissionConfigHash,
  get$Implementations,
  getHashToBeMatched,
  loadDiscoveriesForModelling,
  makeEntryStructureConfig,
  readJsonc,
  TemplateService,
} from '@l2beat/discovery'
import { assert, ChainSpecificAddress, unique } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { readdirSync, readFileSync } from 'fs'
import { join } from 'path'
import { isDeepStrictEqual } from 'util'
import { layer2s } from '../../processing/layer2s'
import { layer3s } from '../../processing/layer3s'
import { refactored } from '../../processing/refactored'
import { configReader, configs, discoveryOf, paths } from './fixtures'

// A list of onchain projects that are not L2s (or prelaunch) or bridges
// (so we don't show them on the frontend), but we still
// want to monitor using discovery.
export const onChainProjects: string[] = [
  'shared-eigenlayer',
  'swell',
  'worldcoin',
  'cronoszkevm',
  'nebraupa',
  'dydx',
  'lido',
  'gateway',
  'opcm16',
  'debridge',
  'layerzero',
  'ccip',
  'wormhole',
  'privacy-pools',
  'railgun',
  'tornado-cash',
  'butternetwork',
  'interfold',
  'phylax',
  'hinkal',
]

describe('discovery config.jsonc', () => {
  const templateService = new TemplateService(paths.discovery)

  const projectIds = layer2s
    .map((p) => p.id.toString())
    .concat(layer3s.map((p) => p.id.toString()))
    .concat(refactored.map((p) => p.id.toString()))
    .concat(onChainProjects)

  it('every config name corresponds to ProjectId', () => {
    const notCorresponding =
      configs
        ?.flat()
        ?.filter((c) => !c.name.startsWith('shared-'))
        ?.filter((c) => !projectIds.includes(c.name))
        .filter((c) => c.name !== 'hop')
        .map((c) => c.name) ?? []

    expect(notCorresponding).toBeEmpty()
    if (notCorresponding.length > 0) {
      console.log(
        'Following projects do not have the same name as ProjectIds: ' +
          notCorresponding.join(', ') +
          '. Add them to config/src/projects/[layer2s|bridges|layer3s|onChainProjects]',
      )
    }
  })

  it('every config name is equal to the name in discovery.json', () => {
    const notEqual = []

    for (const c of configs) {
      const discovery = discoveryOf(c.name)
      if (discovery.name !== c.name) {
        notEqual.push(c.name)
      }
    }

    expect(notEqual).toBeEmpty()
    notEqual.forEach((p) => {
      console.log(
        `Following projects do not have the same name in config and discovery.json. Run "l2b discover <config.name>" - ${p}`,
      )
    })
  })

  it('every discovery.json has sorted entries', () => {
    const notSorted: string[] = []

    for (const c of configs ?? []) {
      const discovery = discoveryOf(c.name)

      if (
        !isDeepStrictEqual(
          discovery.entries,
          discovery.entries
            .slice()
            .sort((a, b) => a.address.localeCompare(b.address.toString())),
        )
      ) {
        notSorted.push(c.name)
      }
    }

    assert(
      notSorted.length === 0,
      'Following projects do not have sorted entries: ' + notSorted.join(', '),
    )
  })

  it('committed discovery config hash, template hashes and shapeFilesHash are up to date', () => {
    for (const c of configs.filter((c) => !c.archived)) {
      const discovery = discoveryOf(c.name)
      const reasons = templateService.discoveryNeedsRefresh(discovery, c)

      assert(
        reasons.length === 0,
        `${c.name} project is outdated: ${reasons.map((r) => templateService.formatReason(r)).join('\n')}.\n Run "l2b refresh-discovery"`,
      )
    }
  }).timeout(10_000)

  it('shape addresses are unique', () => {
    const asKey = (address: ChainSpecificAddress | ChainSpecificAddress[]) => {
      const array = Array.isArray(address) ? address : [address]
      return JSON.stringify(array.sort())
    }

    const invalid: string[] = []
    const shapes = templateService.listAllTemplates()
    for (const [templateId, { shapePath }] of Object.entries(shapes)) {
      const shape = templateService.readShapeSchema(shapePath)
      const addresses = Object.values(shape).map((x) => x.address)
      if (unique(addresses, asKey).length !== addresses.length) {
        invalid.push(`${templateId}:${shapePath}`)
      }
    }
    expect(invalid).toEqual([])
  })

  it('shape addresses are not proxies', () => {
    const proxies: Set<ChainSpecificAddress> = new Set()
    for (const c of configs.filter((c) => !c.archived)) {
      for (const e of discoveryOf(c.name).entries) {
        if (get$Implementations(e.values).length > 0) proxies.add(e.address)
      }
    }

    const invalid: string[] = []
    const shapes = templateService.listAllTemplates()
    for (const [templateId, { shapePath }] of Object.entries(shapes)) {
      const shape = templateService.readShapeSchema(shapePath)
      const addresses = Object.values(shape).flatMap((x) =>
        Array.isArray(x.address) ? x.address : [x.address],
      )
      for (const address of addresses.filter((a) => proxies.has(a))) {
        invalid.push(`${templateId}:${shapePath} ${address}`)
      }
    }
    expect(invalid).toEqual([])
  })

  interface TemplateMatchMismatch {
    project: string
    contract: string
    address: string
    expectedTemplate: string
    matchingTemplates: string[]
    hash: string
  }

  function formatTemplateMatchMismatches(
    mismatches: TemplateMatchMismatch[],
  ): string {
    const lines = [
      'Found templateized contracts with ambiguous or incorrect template matches.',
      'Each shape-based templateized contract should match exactly one template (including criteria).',
      '',
      `Mismatches: ${mismatches.length}`,
      '',
    ]

    for (const [index, mismatch] of mismatches.entries()) {
      const reason =
        mismatch.matchingTemplates.length === 0
          ? 'no template matched'
          : mismatch.matchingTemplates.length > 1
            ? 'multiple templates matched'
            : 'matched a different template'

      lines.push(
        `${index + 1}. ${mismatch.project} :: ${mismatch.contract}`,
        `   reason: ${reason}`,
        `   address: ${mismatch.address}`,
        `   expected: ${mismatch.expectedTemplate}`,
        `   matched (${mismatch.matchingTemplates.length}): ${mismatch.matchingTemplates.join(', ') || '(none)'}`,
        `   hash: ${mismatch.hash}`,
        '',
      )
    }

    return lines.join('\n')
  }

  describe('templatized contracts have a unique template match', () => {
    it('each shape-based templatized contract matches exactly one template (including criteria)', () => {
      const mismatches: TemplateMatchMismatch[] = []
      const allShapes = templateService.getAllShapes()

      for (const c of configs.filter((c) => !c.archived)) {
        const discovery = discoveryOf(c.name)

        for (const contract of discovery.entries) {
          if (
            contract.template === undefined ||
            contract.sourceHashes === undefined ||
            contract.unverified
          ) {
            continue
          }

          if ((allShapes[contract.template]?.hashes.length ?? 0) === 0) {
            continue
          }

          const hashToBeMatched = getHashToBeMatched(contract.sourceHashes)

          if (hashToBeMatched === undefined) {
            continue
          }

          const matchingTemplates = templateService.findMatchingTemplatesByHash(
            hashToBeMatched,
            contract.address,
          )

          if (
            matchingTemplates.length !== 1 ||
            matchingTemplates[0] !== contract.template
          ) {
            mismatches.push({
              project: c.name,
              contract: contract.name ?? contract.address.toString(),
              address: contract.address.toString(),
              expectedTemplate: contract.template,
              matchingTemplates,
              hash: hashToBeMatched.toString(),
            })
          }
        }
      }

      assert(mismatches.length === 0, formatTemplateMatchMismatches(mismatches))
    })
  })

  it("every project has a change description in diffHistory.md that's not the default one", () => {
    const archivedIds = new Set(
      [...layer2s, ...layer3s, ...refactored]
        .filter((p) => p.archivedAt !== undefined)
        .map((p) => p.id.toString()),
    )
    const defaultDescriptions = [
      'Provide description of changes. This section will be preserved.',
      'Discovery rerun on the same block number with only config-related changes.',
    ]

    const invalid = configs
      .filter((c) => !archivedIds.has(c.name))
      .filter((c) => {
        const description = configReader.readDiffLastDescription(c.name)
        return (
          description !== undefined && defaultDescriptions.includes(description)
        )
      })
      .map((c) => c.name)
    expect(invalid).toEqual([])
  })

  it('discovery.json does not include errors', () => {
    for (const c of configs) {
      const discovery = discoveryOf(c.name)

      assert(
        discovery.entries.every((c) => c.errors === undefined),
        `${c.name} discovery.json includes errors. Run "l2b discover ${c.name}".`,
      )
    }
  })

  describe('overrides', () => {
    // this test ensures that every named override resolves to an address
    // do not remove it unless you know what you are doing
    it('every override correspond to existing contract', () => {
      const invalid: string[] = []
      for (const c of configs) {
        for (const key of Object.keys(c.structure.overrides ?? {})) {
          try {
            makeEntryStructureConfig(c.structure, ChainSpecificAddress(key))
          } catch (error) {
            invalid.push(`${c.name} ${key}: ${error}`)
          }
        }
      }
      expect(invalid).toEqual([])
    })

    // inversion logic depends on this
    it('all accessControl fields keys are accessControl', () => {
      const invalid: string[] = []
      for (const c of configs) {
        for (const entry of discoveryOf(c.name).entries) {
          const fields = makeEntryStructureConfig(
            c.structure,
            entry.address,
          ).fields
          for (const [key, value] of Object.entries(fields)) {
            if (
              value.handler?.type === 'accessControl' &&
              value.handler.pickRoleMembers === undefined &&
              key !== 'accessControl'
            ) {
              invalid.push(`${c.name} ${entry.address}: ${key}`)
            }
          }
        }
      }
      expect(invalid).toEqual([])
    })
  })

  it('discovered.json hash matches the one stored in diffHistory.md', () => {
    for (const c of configs ?? []) {
      const currentHash = configReader.readDiscoveryHash(c.name)
      const savedHash = configReader.readDiffHistoryHash(c.name)
      assert(
        savedHash !== undefined,
        `The diffHistory.md of ${c.name} has to contain a hash of the discovered.json. Perhaps you generated the discovered.json without generating the diffHistory.md?`,
      )
      assert(
        currentHash === savedHash,
        `The hash for ${
          c.name
        } of your local discovered.json (${currentHash.toString()}) does not match the hash stored in the diffHistory.md (${savedHash.toString()}). Perhaps you generated the discovered.json without generating the diffHistory.md?`,
      )
    }
  }).timeout(10_000)

  it('is colorized correctly', () => {
    for (const c of configs ?? []) {
      const discovery = discoveryOf(c.name)
      const color = colorize(c.color, discovery, templateService)

      const isColorizedCorrectly = compareLeftKeysInRight(color, discovery)

      assert(
        isColorizedCorrectly,
        `${c.name} is not colorized correctly. Run "l2b colorize".`,
      )
    }
  })

  it('model.lp files do not hardcode addresses', () => {
    const files = collectFiles(paths.discovery, (name) => name === 'model.lp', [
      '.flat',
      '_clingo',
    ])
    for (const file of files) {
      const hardcoded = findHardcodedModelAddresses(readFileSync(file, 'utf8'))
      assert(
        hardcoded.length === 0,
        `${file} hardcodes address(es): ${hardcoded.join(', ')}. Reference discovered fields instead.`,
      )
    }
  })

  it('findHardcodedModelAddresses handles comments, quoted % strings, and 32-byte hex values', () => {
    const addr = '0x1111111111111111111111111111111111111111'
    const zero = '0x0000000000000000000000000000000000000000'
    const bytes32 =
      '0x1111111111111111111111111111111111111111222222222222222222222222'
    expect(findHardcodedModelAddresses(`note("50%", "${addr}").`)).toEqual([
      addr,
    ])
    expect(findHardcodedModelAddresses(`note("a\\"%", "${addr}").`)).toEqual([
      addr,
    ])
    expect(
      findHardcodedModelAddresses(`%* block ${addr} *%\nf(${zero}).`),
    ).toEqual([])
    expect(
      findHardcodedModelAddresses(`% line ${addr}\nf(${bytes32}).`),
    ).toEqual([])
  })

  it('mutability annotations have no misspelled keys and reference existing fields', () => {
    const NEW_CONTRACT_KEYS = [
      'retirement',
      'dependencies',
      'nonBlockingSafeGuardFor',
    ]
    const KNOWN_CONTRACT_KEYS = new Set([
      '$schema',
      '//',
      'schema',
      'name',
      'displayName',
      'categories',
      'category',
      'critical',
      'description',
      'references',
      'fields',
      'manualSourcePaths',
      'discoverLibraries',
      'canActIndependently',
      'ignoreDiscovery',
      'proxyType',
      'ignoreInWatchMode',
      'ignoreMethods',
      'ignoreRelatives',
      'methods',
      'types',
      ...NEW_CONTRACT_KEYS,
    ])

    const checkContractKeys = (obj: Record<string, unknown>, label: string) => {
      for (const key of Object.keys(obj)) {
        if (KNOWN_CONTRACT_KEYS.has(key)) continue
        for (const target of NEW_CONTRACT_KEYS) {
          if (
            key.toLowerCase() === target.toLowerCase() ||
            editDistance(key.toLowerCase(), target.toLowerCase()) <= 2
          ) {
            assert(
              false,
              `${label} has likely typo "${key}" (did you mean "${target}"?)`,
            )
          }
        }
      }
    }

    const files = collectFiles(
      paths.discovery,
      (name) => name === 'template.jsonc' || name === 'config.jsonc',
      ['.flat'],
    )
    for (const file of files) {
      const parsed = readJsonc(file) as unknown as Record<string, unknown>
      if (file.endsWith('template.jsonc')) {
        checkContractKeys(parsed, file)
      } else {
        const overrides = parsed.overrides as
          | Record<string, Record<string, unknown>>
          | undefined
        for (const [addr, ov] of Object.entries(overrides ?? {})) {
          if (ov && typeof ov === 'object') {
            checkContractKeys(ov, `${file} [${addr}]`)
          }
        }
      }
    }

    for (const c of configs) {
      const discovery = discoveryOf(c.name)
      for (const entry of discovery.entries) {
        if (entry.type !== 'Contract') continue
        const tplPerm =
          entry.template !== undefined
            ? templateService.loadContractPermissionTemplate(entry.template)
            : undefined
        const ovPerm = c.permission.overrides?.[entry.address.toString()]
        const depKeys = new Set([
          ...Object.keys(tplPerm?.dependencies ?? {}),
          ...Object.keys(ovPerm?.dependencies ?? {}),
        ])
        const mutatedKeys = new Set<string>()
        const actorFields = new Set([
          ...Object.keys(tplPerm?.fields ?? {}),
          ...Object.keys(ovPerm?.fields ?? {}),
        ])
        for (const actorField of actorFields) {
          const perms =
            ovPerm?.fields?.[actorField]?.permissions ??
            tplPerm?.fields?.[actorField]?.permissions ??
            []
          for (const p of perms) {
            for (const target of p.mutates ?? []) {
              mutatedKeys.add(target)
            }
          }
        }
        if (depKeys.size === 0 && mutatedKeys.size === 0) continue

        const tplStruct =
          entry.template !== undefined
            ? templateService.loadContractTemplate(entry.template)
            : undefined
        const knownFields = new Set([
          ...Object.keys(entry.values ?? {}),
          ...Object.keys(entry.errors ?? {}),
          ...Object.keys(tplStruct?.fields ?? {}),
          ...Object.keys(
            c.structure.overrides?.[entry.address.toString()]?.fields ?? {},
          ),
        ])
        for (const f of [...depKeys, ...mutatedKeys]) {
          assert(
            knownFields.has(f),
            `${c.name} ${entry.name ?? entry.address} (${entry.template ?? 'no template'}): mutability annotation references unknown field "${f}"`,
          )
        }
      }
    }
  })

  it('model-permissions is up to date', () => {
    for (const c of configs) {
      const discoveries = loadDiscoveriesForModelling(c.name, configReader)
      const { clingoByProject } = generateClingoForDiscoveries(
        discoveries,
        configReader,
        templateService,
      )
      // The hash covers the clingo generated for this project only, so most
      // shared module churn does not reach it. A module that starts or stops
      // discovering an address this project's values mention still does,
      // because that clingo is written against the cluster's address map.
      const ownClingo = clingoByProject[c.name]
      assert(ownClingo !== undefined, `No clingo generated for ${c.name}.`)
      const hash = generatePermissionConfigHash(ownClingo)
      assert(
        hash === discoveries.get(c.name)?.discoveryOutput.permissionsConfigHash,
        [
          '',
          `Permissions model of "${c.name}" is not up to date.`,
          `Run \`l2b model-permissions ${c.name}\`.`,
          'or to refresh all projects: `l2b model-permissions all`.',
          '',
        ].join('\n\n'),
      )
    }
  }).timeout(10_000)
})

function findHardcodedModelAddresses(source: string): string[] {
  const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000'
  const stripped = stripClingoComments(source)
  return (
    stripped.match(/(?<![0-9a-fA-F])0x[0-9a-fA-F]{40}(?![0-9a-fA-F])/g) ?? []
  ).filter((addr) => addr.toLowerCase() !== ZERO_ADDRESS)
}

function stripClingoComments(source: string): string {
  let out = ''
  let i = 0
  let inString = false
  let blockDepth = 0
  while (i < source.length) {
    const ch = source[i]!
    const next = source[i + 1]
    if (blockDepth > 0) {
      if (ch === '%' && next === '*') {
        blockDepth++
        i += 2
      } else if (ch === '*' && next === '%') {
        blockDepth--
        i += 2
      } else {
        i++
      }
      continue
    }
    if (inString) {
      out += ch
      if (ch === '\\' && next !== undefined) {
        out += next
        i += 2
      } else {
        if (ch === '"') inString = false
        i++
      }
      continue
    }
    if (ch === '"') {
      inString = true
      out += ch
      i++
    } else if (ch === '%' && next === '*') {
      blockDepth = 1
      i += 2
    } else if (ch === '%') {
      while (i < source.length && source[i] !== '\n') i++
    } else {
      out += ch
      i++
    }
  }
  return out
}

function editDistance(a: string, b: string): number {
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0]!
    dp[0] = i
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j]!
      dp[j] =
        a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j]!, dp[j - 1]!)
      prev = tmp
    }
  }
  return dp[b.length]!
}

function collectFiles(
  dir: string,
  match: (name: string) => boolean,
  skipDirs: string[],
  out: string[] = [],
): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (skipDirs.includes(entry.name)) continue
      collectFiles(join(dir, entry.name), match, skipDirs, out)
    } else if (match(entry.name)) {
      out.push(join(dir, entry.name))
    }
  }
  return out
}

function compareLeftKeysInRight(
  left: Record<string, any>,
  right: Record<string, any>,
): boolean {
  const keys = Object.keys(left)

  if (keys.length === 0) return true

  return keys.every((key) => {
    const val1 = left[key]
    const val2 = right[key]

    // Deep comparison for objects
    if (
      typeof val1 === 'object' &&
      typeof val2 === 'object' &&
      val1 !== null &&
      val2 !== null
    ) {
      return compareLeftKeysInRight(val1, val2)
    }

    return isDeepStrictEqual(val1, val2)
  })
}
