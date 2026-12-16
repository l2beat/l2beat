import type { NextFunction, Request, Response } from 'express'
import { trimTrailingSlashes } from '~/utils/trimTrailingSlashes'

/**
 * Express serves `/faq/` and `/faq` alike, which analytics and search engines
 * then count as two pages. Redirects to the URL without the slash.
 */
export function TrailingSlashMiddleware() {
  return (req: Request, res: Response, next: NextFunction) => {
    const isPageRequest = req.method === 'GET' || req.method === 'HEAD'
    // Browsers read a leading `//` or `/\` as another host, so redirecting
    // such a path could lead off-site. This also leaves out the home page.
    if (
      !isPageRequest ||
      !req.path.endsWith('/') ||
      !/^\/[^/\\]/.test(req.path)
    ) {
      next()
      return
    }
    const queryStart = req.originalUrl.indexOf('?')
    const query = queryStart === -1 ? '' : req.originalUrl.slice(queryStart)
    res.redirect(301, trimTrailingSlashes(req.path) + query)
  }
}
