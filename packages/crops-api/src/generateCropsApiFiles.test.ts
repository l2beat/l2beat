import { expect } from 'earl'
import {
  CROPS_API_ROUTES,
  CROPS_API_SCHEMAS,
  type CropsApiRouteKey,
} from './api'
import {
  type CropsApiFile,
  generateCropsApiFiles,
  toLegacyPath,
} from './generateCropsApiFiles'
import {
  ARBITRUM_CONTRACT,
  ATTESTATION_UID,
  ATTESTATIONS,
  FACTORY,
  FIXTURE_INPUT,
  IMPLEMENTATION,
  lowerAddress,
  MULTISIG,
  PROXY,
} from './test/fixtures'

const addressPath = (address: typeof FACTORY, chainId = 1) =>
  `v1/crops/address/${chainId}/${lowerAddress(address)}.json`

describe(generateCropsApiFiles.name, () => {
  const files = generateCropsApiFiles(FIXTURE_INPUT)
  const paths = files.map((x) => x.path).sort()
  type BodyOf = { [F in CropsApiFile as F['route']]: F['body'] }
  const read = <K extends CropsApiRouteKey>(
    route: K,
    path: string,
  ): BodyOf[K] => {
    const file = files.find((x) => x.route === route && x.path === path)
    if (!file) {
      throw new Error(`Missing ${path}`)
    }
    return file.body as BodyOf[K]
  }

  it('writes the whole file set, checked by listing every path', () => {
    expect(paths).toEqual(
      [
        'v1/crops/projects.json',
        'v1/crops/project/uniswapv3.json',
        'v1/crops/project/uniswap-v3.json',
        'v1/crops/project/other.json',
        addressPath(FACTORY),
        addressPath(PROXY),
        addressPath(IMPLEMENTATION),
        addressPath(MULTISIG),
        addressPath(ARBITRUM_CONTRACT, 42161),
      ].sort(),
    )
  })

  it('parses every file with the validator its route publishes, after a JSON round trip', () => {
    for (const file of files) {
      const route = CROPS_API_ROUTES.find((x) => x.key === file.route)
      if (!route) {
        throw new Error(`${file.path} is not published`)
      }
      const result = CROPS_API_SCHEMAS[route.result].safeParse(
        JSON.parse(JSON.stringify(file.body)),
      )
      if (!result.success) {
        throw new Error(`${file.path}: ${result.message}`)
      }
    }
  })

  it('exercises every route with the fixtures, checked by the set of route tags', () => {
    expect([...new Set(files.map((x) => x.route))].sort()).toEqual(
      CROPS_API_ROUTES.map((x) => x.key).sort(),
    )
  })

  it('writes a project once when its id equals its slug, checked by counting its files', () => {
    expect(paths.filter((x) => x.includes('/project/other'))).toEqual([
      'v1/crops/project/other.json',
    ])
  })

  it('writes the same project body under id and slug, checked by deep equality', () => {
    const byId = read('project', 'v1/crops/project/uniswapv3.json')
    expect(byId).toEqual(read('project', 'v1/crops/project/uniswap-v3.json'))
    expect(byId).toHaveSubset({
      id: 'uniswapv3',
      slug: 'uniswap-v3',
      inGarden: true,
      attestation: {
        uid: ATTESTATION_UID,
        revision: 3,
        reviewedAt: 1787132641,
        explorerUrl: ATTESTATIONS.current?.explorerUrl,
      },
    })
  })

  it('keys an address file by chain id and lowercase address, checked in path and body', () => {
    const file = read('address', addressPath(PROXY))
    expect(file).toHaveSubset({ chainId: 1, address: lowerAddress(PROXY) })
  })

  it('lists each project once for a shared contract, with its own contract name', () => {
    const file = read('address', addressPath(FACTORY))
    expect(file.matches.map((x) => [x.id, x.contractName]).sort()).toEqual([
      ['other', 'SharedFactory'],
      ['uniswapv3', 'UniswapV3Factory'],
    ])
  })

  it('resolves an implementation and a permission holder to the project', () => {
    const implementation = read('address', addressPath(IMPLEMENTATION))
    expect(implementation.matches).toEqual([
      expect.subset({ id: 'uniswapv3', contractName: 'Router' }),
    ])
    const multisig = read('address', addressPath(MULTISIG))
    expect(multisig.matches).toEqual([
      expect.subset({ id: 'uniswapv3', contractName: 'Governance' }),
    ])
  })

  it('gives a match the crops summary, page link and attestation, checked on the attested project', () => {
    const file = read('address', addressPath(MULTISIG))
    expect(file.matches[0]).toEqual({
      id: 'uniswapv3',
      slug: 'uniswap-v3',
      name: 'Uniswap V3',
      href: 'https://ethbeat.org/layer2s/projects/uniswap-v3',
      contractName: 'Governance',
      crops: {
        censorshipResistance: { sentiment: 'good', status: 'reviewed' },
        openSource: { sentiment: 'good', status: 'reviewed' },
        privacy: { sentiment: 'good', status: 'reviewed' },
        security: { sentiment: 'good', status: 'reviewed' },
      },
      attestation: { uid: ATTESTATION_UID, revision: 3 },
    })
  })

  it('marks a red-cropped, unattested project without a page, checked in crops.json', () => {
    const { projects } = read('crops', 'v1/crops/projects.json')
    expect(projects.map((x) => x.id)).toEqual(['other', 'uniswapv3'])
    expect(projects[0]).toEqual(
      expect.subset({
        id: 'other',
        href: null,
        inGarden: false,
        attestation: null,
      }),
    )
  })

  it('stamps every file with the attestation metadata, commit and time, checked file by file', () => {
    for (const file of files) {
      expect(file.body).toHaveSubset({
        attestations: ATTESTATIONS,
        generatedAt: 1_800_000_000,
        commit: 'abc123',
      })
    }
  })

  it('fails when a reviewed address sits on a chain with no chain id', () => {
    expect(() =>
      generateCropsApiFiles({ ...FIXTURE_INPUT, chains: { ethereum: 1 } }),
    ).toThrow(/arbitrum/)
  })

  it('sorts the output by path so a rerun produces a byte-identical site', () => {
    const again = generateCropsApiFiles(FIXTURE_INPUT)
    expect(again.map((x: CropsApiFile) => x.path)).toEqual(
      files.map((x) => x.path),
    )
  })
})

// Why: crops.ethbeat.org published these URLs before the API moved under
// /v1/crops, and they are documented, so they must keep answering.
// How: the legacy path of one file per route, against the URL as it was.
describe(toLegacyPath.name, () => {
  it('maps every route to the path crops.ethbeat.org first published', () => {
    expect(toLegacyPath('v1/crops/projects.json')).toEqual('v1/crops.json')
    expect(toLegacyPath('v1/crops/project/uniswap-v3.json')).toEqual(
      'v1/project/uniswap-v3.json',
    )
    expect(toLegacyPath(addressPath(FACTORY))).toEqual(
      `v1/address/1/${lowerAddress(FACTORY)}.json`,
    )
    expect(toLegacyPath('v1/crops/openapi.json')).toEqual('v1/openapi.json')
  })

  it('gives every generated file a legacy path of its own', () => {
    const files = generateCropsApiFiles(FIXTURE_INPUT)
    const legacy = files.map((x) => toLegacyPath(x.path))

    expect(new Set(legacy).size).toEqual(files.length)
    expect(legacy.filter((x) => x.startsWith('v1/crops/'))).toEqual([])
  })
})
