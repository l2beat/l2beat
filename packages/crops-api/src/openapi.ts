import {
  OSSIFICATION_BAND_MEANING,
  OSSIFICATION_SCORE_BANDS,
} from '@l2beat/shared-pure'
import { toJsonSchemaDefinitions } from '@l2beat/validate'
import {
  CROPS_API_BASE_PATH,
  CROPS_API_ROUTES,
  CROPS_API_SCHEMAS,
  type CropsApiRoute,
  type CropsAttestationsMeta,
} from './api'

export { toLegacyPath } from './api'

const COMPONENT_SCHEMAS_REF = '#/components/schemas/'

/** The tag the routes carry, so a document that lists other APIs groups them. */
export const CROPS_API_TAG = 'crops'

/** All the description needs: where the attestation lives. */
export type AttestationNetwork = Pick<
  CropsAttestationsMeta,
  'network' | 'chainId'
>

export interface OpenApiOperation {
  operationId: string
  tags: [typeof CROPS_API_TAG]
  summary: string
  description: string
  parameters: {
    name: string
    in: 'path'
    required: true
    description: string
    schema: { type: 'string' | 'integer' }
  }[]
  responses: {
    200: {
      description: string
      content: { 'application/json': { schema: { $ref: string } } }
    }
    404?: { description: string }
  }
}

/**
 * The document served beside the files. It names no server, so it describes
 * whichever host served it: the paths exist on all of them.
 */
export function buildOpenApiDocument(attestations: AttestationNetwork) {
  return {
    openapi: '3.1.0',
    info: {
      title: 'ETHBEAT CROPS API',
      version: '1.0.0',
      description: describeApi(attestations),
    },
    paths: buildOpenApiPaths(),
    components: { schemas: buildOpenApiSchemas() },
  }
}

/**
 * The routes alone. The public API lists them in its own document, since
 * both are served from one host, without answering them itself.
 */
export function buildOpenApiPaths() {
  return Object.fromEntries(
    CROPS_API_ROUTES.map((route) => [route.path, { get: toOperation(route) }]),
  )
}

/** Every published validator, with `$ref`s already pointing under components. */
export function buildOpenApiSchemas() {
  return toJsonSchemaDefinitions(CROPS_API_SCHEMAS, {
    refPrefix: COMPONENT_SCHEMAS_REF,
  })
}

/** Only the network section depends on the attestations. */
export function describeApi(attestations: AttestationNetwork): string {
  const where = `lives on ${attestations.network} (chain id ${attestations.chainId})`
  return `CROPS is ETHBEAT's review of a protocol along four crops: censorship resistance, open source, privacy and security. Each crop gets a sentiment (good, warning, bad or neutral) and a status saying how far the review went. A protocol is listed in the CROPS guide (\`inGarden\`) when no crop is bad and it has an ossification score. Security is capped by that score: below ${OSSIFICATION_SCORE_BANDS.good} it is at most warning, and below ${OSSIFICATION_SCORE_BANDS.warning}, which means ${OSSIFICATION_BAND_MEANING.warning}, it is bad. Separately, the set of reviewed protocols is attested onchain with the Ethereum Attestation Service.

Every response is a static file generated from the ETHBEAT repository, so it is served from a CDN with no API key and no rate limit. From a browser, send a plain GET with no custom headers: the files do not answer a CORS preflight.

## Not found means not reviewed

\`${CROPS_API_BASE_PATH}/project/{id}.json\` and \`${CROPS_API_BASE_PATH}/address/{chainId}/{address}.json\` answer 404 with an empty body when ETHBEAT has not reviewed the project or the address. Treat 404 as "not reviewed", not as an error.

## Address lookups

Address files are keyed by EIP-155 chain id and lowercase address. Lowercase the address before you build the URL. A contract, a proxy implementation behind it, and a permission holder such as a governance multisig all resolve to the protocol. A shared contract lists every protocol that claims it, each once, with the name that protocol gives it.

## Attestations are on ${attestations.network}

The attestation ${where}. It proves the set ETHBEAT named, not that the ratings are attested: ratings change as protocols change and are served here without a transaction.

## Verifying the set onchain

1. Read the attestation from the EAS contract with the uid in \`attestations.current\`: \`getAttestation(uid)\`.
2. Check \`attester\` and \`schema\` against \`attestations.attester\` and \`attestations.schemaUid\`, so an attestation someone else made cannot be mistaken for ETHBEAT's.
3. Check it is the current one. The newest wins: of the attester's attestations under the schema that are not revoked, the one with the highest revision names the current set. A change is a new attestation that points to the one it supersedes through \`refUID\`; older ones stay valid in EAS but no longer count.
4. Decode \`projectIds\`: these are the protocols ETHBEAT has reviewed, as of \`reviewedAt\`, at revision \`revision\`.
5. For the rating per property, the reasoning and what was not looked at, read \`${CROPS_API_BASE_PATH}/project/{id}.json\`.`
}

function toOperation(route: CropsApiRoute): OpenApiOperation {
  return {
    operationId: route.operationId,
    tags: [CROPS_API_TAG],
    summary: route.summary,
    description: route.description,
    parameters: route.params.map((param) => ({
      name: param.name,
      in: 'path',
      required: true,
      description: param.description,
      schema: { type: param.type },
    })),
    responses: {
      200: {
        description: 'Successful response',
        content: {
          'application/json': {
            schema: { $ref: `${COMPONENT_SCHEMAS_REF}${route.result}` },
          },
        },
      },
      ...(route.notFound && { 404: { description: route.notFound } }),
    },
  }
}
