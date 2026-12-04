import { type Validator, v } from '@l2beat/validate'
import {
  CropSentimentSchema,
  CropStatusSchema,
  ResolvedCropEvaluationSchema,
  ResolvedCropsSchema,
} from './crops'

// The CROPS API contract. The validators are the contract: the OpenAPI
// document is built from them, the types are inferred from them, and every
// generated file is parsed with them in tests. Objects are strict so a field
// config adds but the spec does not know fails the test instead of leaking.
// `meta({ description })` reaches the OpenAPI document.
// Nothing here may import @l2beat/shared: the public API loads this file to
// document the routes, and must not load the RPC clients with it.

/** API responses link to production whatever host served them. */
export const SITE_ORIGIN = 'https://ethbeat.org'

const unixSeconds = () => v.number().meta({ description: 'Unix seconds.' })

export const CropsAttestationsMetaSchema = v.strictObject({
  network: v
    .string()
    .meta({ description: 'EAS network the attestation lives on.' }),
  chainId: v.number(),
  eas: v.string().meta({ description: 'EAS contract address.' }),
  schemaUid: v.string(),
  schema: v.string().meta({ description: 'EAS schema definition string.' }),
  attester: v
    .union([v.string(), v.null()])
    .meta({ description: 'The attester Safe, or null until it is set.' }),
  current: v
    .union([
      v.strictObject({
        uid: v.string(),
        revision: v.number(),
        reviewedAt: unixSeconds(),
        projectIds: v.array(v.string()).meta({ description: 'Sorted.' }),
        txHash: v.string(),
        explorerUrl: v.string(),
      }),
      v.null(),
    ])
    .meta({
      description:
        "The attester's current attestation, which names the reviewed set, or null before it has attested.",
    }),
})
export type CropsAttestationsMeta = v.infer<typeof CropsAttestationsMetaSchema>

const CropSummarySchema = v.strictObject({
  sentiment: CropSentimentSchema,
  status: CropStatusSchema,
})

/** Sentiment and status only - the prose lives on the per-project endpoint. */
export const CropsSummarySchema = v.strictObject({
  censorshipResistance: CropSummarySchema,
  openSource: CropSummarySchema,
  privacy: CropSummarySchema,
  security: CropSummarySchema,
})
export type CropsApiSummary = v.infer<typeof CropsSummarySchema>

export const CropsApiAttestationSchema = v.strictObject({
  uid: v.string(),
  revision: v.number(),
  reviewedAt: unixSeconds(),
  explorerUrl: v.string(),
})

const projectFields = {
  id: v.string(),
  slug: v.string(),
  name: v.string(),
  href: v.union([v.string(), v.null()]).meta({
    description: 'The ETHBEAT project page, or null when there is none.',
  }),
  crops: ResolvedCropsSchema,
  inGarden: v.boolean().meta({
    description:
      'False while any crop is bad or the project has no ossification score yet, even though it is reviewed.',
  }),
  attestation: v.union([CropsApiAttestationSchema, v.null()]).meta({
    description:
      'The onchain attestation naming this project, or null when it is not in the attested set. One attestation names the whole set, so it is the same for every attested project.',
  }),
}
export const CropsApiProjectSchema = v.strictObject(projectFields)
export type CropsApiProject = v.infer<typeof CropsApiProjectSchema>

/** What every JSON file carries besides its own data. */
const stampFields = {
  attestations: CropsAttestationsMetaSchema,
  generatedAt: unixSeconds(),
  commit: v.string().meta({
    description: 'The l2beat/l2beat commit the data came from.',
  }),
}
export const CropsApiStampSchema = v.strictObject(stampFields)
export type CropsApiStamp = v.infer<typeof CropsApiStampSchema>

export const CropsResponseSchema = v.strictObject({
  ...stampFields,
  projects: v.array(CropsApiProjectSchema),
})
export type CropsResponse = v.infer<typeof CropsResponseSchema>

export const ProjectResponseSchema = v.strictObject({
  ...stampFields,
  ...projectFields,
})
export type ProjectResponse = v.infer<typeof ProjectResponseSchema>

export const AddressMatchSchema = v.strictObject({
  id: v.string(),
  slug: v.string(),
  name: v.string(),
  href: v.union([v.string(), v.null()]),
  contractName: v.string().meta({
    description: 'The contract or permission the address was matched as.',
  }),
  crops: CropsSummarySchema,
  attestation: v.union([
    v.strictObject({ uid: v.string(), revision: v.number() }),
    v.null(),
  ]),
})
export type AddressMatch = v.infer<typeof AddressMatchSchema>

export const AddressResponseSchema = v.strictObject({
  ...stampFields,
  chainId: v.number(),
  address: v.string().meta({ description: 'Lowercase.' }),
  matches: v.array(AddressMatchSchema).meta({
    description: 'Every reviewed project that claims the address.',
  }),
})
export type AddressResponse = v.infer<typeof AddressResponseSchema>

/**
 * Everything published under OpenAPI components.schemas, by the name a $ref
 * uses. Every name says CROPS, because the public API lists these beside its
 * own schemas and has a `Project` already.
 */
export const CROPS_API_SCHEMAS = {
  CropsAttestationsMeta: CropsAttestationsMetaSchema,
  CropEvaluation: ResolvedCropEvaluationSchema,
  Crops: ResolvedCropsSchema,
  CropsSummary: CropsSummarySchema,
  CropsAttestation: CropsApiAttestationSchema,
  CropsProject: CropsApiProjectSchema,
  CropsProjectsResponse: CropsResponseSchema,
  CropsProjectResponse: ProjectResponseSchema,
  CropsAddressMatch: AddressMatchSchema,
  CropsAddressResponse: AddressResponseSchema,
} satisfies Record<string, Validator<unknown>>
export type CropsApiSchemaName = keyof typeof CROPS_API_SCHEMAS

export type CropsApiRouteKey = 'address' | 'project' | 'crops'

/**
 * Every route lives under this path of the public API's host, so one
 * Cloudflare route can hand the whole prefix to the static files.
 */
export const CROPS_API_BASE_PATH = '/v1/crops'

/**
 * The path crops.ethbeat.org first published a file at, outside `/v1/crops`.
 * Each file is written there too: those URLs are documented and must keep
 * answering.
 */
export function toLegacyPath(path: string): string {
  if (path === 'v1/crops/projects.json') {
    return 'v1/crops.json'
  }
  return path.replace(/^v1\/crops\//, 'v1/')
}

export interface CropsApiRoute {
  key: CropsApiRouteKey
  /** Names the operation in generated clients, so it must stay unique and stable. */
  operationId: string
  /** OpenAPI template, e.g. `/v1/crops/project/{id}.json`. */
  path: string
  summary: string
  description: string
  params: { name: string; type: 'string' | 'integer'; description: string }[]
  result: CropsApiSchemaName
  /** On lookups, where a missing file means "not reviewed". */
  notFound?: string
}

/** The published routes, in the order the docs present them. */
export const CROPS_API_ROUTES: CropsApiRoute[] = [
  {
    key: 'address',
    operationId: 'getCropsByAddress',
    path: `${CROPS_API_BASE_PATH}/address/{chainId}/{address}.json`,
    summary: 'Which protocol is this address?',
    description:
      'The reviewed protocols a contract, proxy implementation or permission holder belongs to, with a rating per property. A shared contract lists every protocol that claims it, each once, with the name that protocol gives it.',
    params: [
      {
        name: 'chainId',
        type: 'integer',
        description: 'EIP-155 chain id, e.g. 1 for Ethereum.',
      },
      {
        name: 'address',
        type: 'string',
        description: 'Lowercase 0x-prefixed address.',
      },
    ],
    result: 'CropsAddressResponse',
    notFound: 'The address is not part of any reviewed protocol.',
  },
  {
    key: 'project',
    operationId: 'getCropsByProject',
    path: `${CROPS_API_BASE_PATH}/project/{id}.json`,
    summary: 'Everything about one protocol',
    description:
      'The CROPS evaluations of one protocol, with the reasoning behind each rating.',
    params: [
      {
        name: 'id',
        type: 'string',
        description: 'The project id or its slug.',
      },
    ],
    result: 'CropsProjectResponse',
    notFound: 'ETHBEAT has not reviewed this project.',
  },
  {
    key: 'crops',
    operationId: 'listCropsProjects',
    path: `${CROPS_API_BASE_PATH}/projects.json`,
    summary: 'All reviewed protocols',
    description:
      'Every reviewed protocol in one response, with the full CROPS evaluations and the attestation that names them.',
    params: [],
    result: 'CropsProjectsResponse',
  },
]
