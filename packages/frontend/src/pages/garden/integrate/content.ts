import { PUBLIC_API_DOCS_URL, PUBLIC_API_URL } from '~/consts/publicApi'

// The API is static files served under the public API's host, so there is one
// API to find; the website only documents it.
export const CROPS_API_URL = PUBLIC_API_URL
export const CROPS_API_BASE_PATH = '/v1/crops'
export const CROPS_API_DOCS_URL = PUBLIC_API_DOCS_URL
/** The static copy, which answers even when the public API's server is down. */
export const CROPS_API_SPEC_URL = `${CROPS_API_URL}${CROPS_API_BASE_PATH}/openapi.json`

export type CropsApiEndpointKey = 'address' | 'project' | 'crops'

export interface CropsApiEndpoint {
  key: CropsApiEndpointKey
  /** OpenAPI template, e.g. `/v1/crops/project/{id}.json`. */
  path: string
  summary: string
  description: string
  params: { name: string; description: string }[]
  /** On lookups, where a missing file means "not reviewed". */
  notFound?: string
}

/** The published routes, in the order the docs present them. crops-api's route table says the same. */
export const CROPS_API_ENDPOINTS: CropsApiEndpoint[] = [
  {
    key: 'address',
    path: `${CROPS_API_BASE_PATH}/address/{chainId}/{address}.json`,
    summary: 'Which protocol is this address?',
    description:
      'The reviewed protocols a contract, proxy implementation or permission holder belongs to, with a rating per property. A shared contract lists every protocol that claims it, each once, with the name that protocol gives it.',
    params: [
      {
        name: 'chainId',
        description: 'EIP-155 chain id, e.g. 1 for Ethereum.',
      },
      { name: 'address', description: 'Lowercase 0x-prefixed address.' },
    ],
    notFound: 'The address is not part of any reviewed protocol.',
  },
  {
    key: 'project',
    path: `${CROPS_API_BASE_PATH}/project/{id}.json`,
    summary: 'Everything about one protocol',
    description:
      'The CROPS evaluations of one protocol, with the reasoning behind each rating.',
    params: [{ name: 'id', description: 'The project id or its slug.' }],
    notFound: 'ETHBEAT has not reviewed this project.',
  },
  {
    key: 'crops',
    path: `${CROPS_API_BASE_PATH}/projects.json`,
    summary: 'All reviewed protocols',
    description:
      'Every reviewed protocol in one response, with the full CROPS evaluations and the attestation that names them.',
    params: [],
  },
]

// The OpenAPI description in crops-api says the same, at length.
export const API_NOTES = [
  'Every response is a static file generated from the ETHBEAT repository, so it is served from a CDN with no API key and no rate limit.',
  'Not found means not reviewed. The project and address files answer 404 with an empty body when we have not reviewed the project or the address. Treat it as "not reviewed", not as an error.',
  'Address files are keyed by EIP-155 chain id and lowercase address. Lowercase the address before you build the URL.',
]

export const VERIFY_STEPS = [
  'Read the attestation from the EAS contract with the uid in `attestations.current`: `getAttestation(uid)`.',
  'Check `attester` and `schema` against the values above, so an attestation someone else made cannot be mistaken for ours.',
  'Check it is the current one. The newest wins: of our attestations under the schema that are not revoked, the one with the highest revision names the current set. A change is a new attestation that points to the one it supersedes through `refUID`; older ones stay valid in EAS but no longer count.',
  'Decode `projectIds`: these are the protocols we have reviewed, as of `reviewedAt`, at revision `revision`.',
  `For the rating per property, the reasoning, and what we did not look at, read \`${CROPS_API_BASE_PATH}/project/{id}.json\`. Ratings might change as protocols change.`,
]

export const BADGE_RULES = [
  'The snippet links the CROPS guide. Point its `href` at your project page on ETHBEAT instead, so a visitor can read the evaluation rather than only see that one exists.',
  'The badge says we have reviewed you and named you onchain. It is not a certification, an audit, or an endorsement. Please do not describe it as any of those.',
  'Your rating can change. Make sure to check the API for the latest status before showing the badge.',
]
