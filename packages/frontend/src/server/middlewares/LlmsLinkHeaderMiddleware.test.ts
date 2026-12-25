import { expect } from 'earl'
import express from 'express'
import { fetchFromRouter } from '~/test/fetchFromRouter'
import {
  LlmsLinkHeaderMiddleware,
} from './LlmsLinkHeaderMiddleware'

// Method: mount the middleware before a project route that answers with the
// status named in the slug, then read the Link header over HTTP. The URL
// always looks like a page with a markdown version; only the status tells
// whether that page was served.
describe(LlmsLinkHeaderMiddleware.name, () => {
  const LLMS_TXT_ONLY = '<https://ethbeat.org/llms.txt>; rel="describedby"'

  it('advertises the markdown alternate of a page that is served', async () => {
    const response = await fetchFromRouter(
      createRouter(),
      '/layer2s/projects/200',
    )

    expect(response.headers.get('link')).toEqual(
      `<https://ethbeat.org/layer2s/projects/200.md>; rel="alternate"; type="text/markdown", ${LLMS_TXT_ONLY}`,
    )
  })

  it('advertises no alternate on a not found or failed response', async () => {
    for (const status of [404, 500]) {
      const response = await fetchFromRouter(
        createRouter(),
        `/layer2s/projects/${status}`,
      )

      expect(response.status).toEqual(status)
      expect(response.headers.get('link')).toEqual(LLMS_TXT_ONLY)
    }
  })

  // Why: the old API's 410 points its callers at the migration guide through
  // Link, on a path that has no markdown alternate to drop.
  it('keeps the links a handler added to an error on a path without an alternate', async () => {
    const response = await fetchFromRouter(createRouter(), '/api/gone')

    expect(response.status).toEqual(410)
    expect(response.headers.get('link')).toEqual(
      `${LLMS_TXT_ONLY}, <https://ethbeat.org/guide>; rel="deprecation"`,
    )
  })
})

function createRouter() {
  const router = express.Router()
  router.use(LlmsLinkHeaderMiddleware())
  router.get('/api/gone', (_req, res) => {
    res.append('Link', '<https://ethbeat.org/guide>; rel="deprecation"')
    res.status(410).send('body')
  })
  router.get('/layer2s/projects/:status', (req, res) => {
    res.status(Number(req.params.status)).send('body')
  })
  return router
}
