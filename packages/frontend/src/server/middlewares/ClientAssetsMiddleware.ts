import type { NextFunction, Request, Response } from 'express'
import sirv from 'sirv'

/**
 * Serves the built scripts and stylesheets, as the brotli copies made by
 * `scripts/precompress.ts` where the client accepts them. Everything else is
 * left to the compression middleware.
 */
export function ClientAssetsMiddleware(dir: string) {
  const options = { maxAge: 31536000, immutable: true }
  const original = sirv(dir, options)
  const precompressed = sirv(dir, { ...options, brotli: true })

  return (req: Request, res: Response, next: NextFunction) => {
    // sirv ignores If-Range, so a resumed download could join pieces of two
    // different compressions of a file. Without ranges it starts over.
    req.headers.range = undefined

    // Asked here because sirv takes `br;q=0`, a refusal, for a yes
    const serve = req.acceptsEncodings('br') ? precompressed : original
    serve(req, res, next)
  }
}
