import { CROP_ATTESTATION_SOURCE } from '@l2beat/config'
import {
  buildOpenApiPaths,
  buildOpenApiSchemas,
  describeApi,
} from '@l2beat/crops-api/openapi'
import type { Application } from 'express'
import { CACHE_CONTROL_ERROR, type OpenApi } from '../../OpenApi'

/** The host that serves the CROPS files on every path, with no route needed. */
const CROPS_FILES_ORIGIN = 'https://crops.ethbeat.org'

export const CROPS_TAG_DESCRIPTION =
  'Endpoints for CROPS reviews of protocols. Static files: no rate limit, and a 404 has an empty body'

/**
 * The CROPS endpoints are static files. A Cloudflare route answers
 * `/v1/crops/*` on this host from them, so they stay up when this server is
 * down. This server only documents them.
 */
export function addCropsRoutes(openapi: OpenApi, app: Application) {
  openapi.document({
    paths: buildOpenApiPaths(),
    schemas: buildOpenApiSchemas(),
  })

  // Reached only while the Cloudflare route is missing. Sent on to the files
  // rather than answered 404, so a lost route costs a hop, not the API.
  app.get('/v1/crops/*path', (req, res) => {
    res.setHeader('Cache-Control', CACHE_CONTROL_ERROR)
    // The slash after the host is written here, not taken from the request,
    // so nothing in the path can become part of the host
    res.redirect(307, `${CROPS_FILES_ORIGIN}/${req.path.slice(1)}`)
  })
}

export function describeCropsApi() {
  return describeApi(CROP_ATTESTATION_SOURCE)
}
