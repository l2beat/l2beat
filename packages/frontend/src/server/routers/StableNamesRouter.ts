import express from 'express'
import { CLIENT_ASSETS_PATH } from '../../paths.mjs'

/** Stable URL of each chunk to the URL of its file, from `importmap.json` */
type Imports = Record<string, string>

/**
 * Chunks import each other by stable names, and the import map in the HTML
 * leads those to files. Browsers from before import maps (Chrome 88, Firefox
 * 107, Safari 16.3) ask the server for the stable names instead, and get a
 * module that passes on the file's exports. A copy of the file would run next
 * to the original and give the page two Reacts.
 *
 * Mounted after the static files. Other browsers never get here.
 */
export function createStableNamesRouter(imports: Imports) {
  const router = express.Router()

  router.get(`${CLIENT_ASSETS_PATH}/:file`, (req, res, next) => {
    const file = imports[req.path]
    if (!file) return next()

    // The name leads to another file after the next deploy
    res.set('Cache-Control', 'no-store')
    if (file.endsWith('.css')) return res.redirect(302, file)
    res.type('text/javascript').send(passOnExports(req.path, file))
  })

  return router
}

// The page may come from another deploy than this server. Its own import map
// tells, and the check runs before the file does.
function passOnExports(name: string, file: string) {
  const check = `
    const map = document.querySelector('script[type=importmap]').textContent
    if (JSON.parse(map).imports[${JSON.stringify(name)}] !== ${JSON.stringify(file)})
      throw new Error('This page is from another deploy')`
  const checkUrl = `data:text/javascript,${encodeURIComponent(check)}`
  return `import ${JSON.stringify(checkUrl)}
export * from ${JSON.stringify(file)}
`
}
