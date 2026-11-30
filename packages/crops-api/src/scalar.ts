import { resolve } from 'path'

// Scalar's standalone bundle, the same file npm and jsDelivr publish for this
// version, kept in the repo and served from our own origin, so the docs do not
// depend on a CDN being up or serving the right file. To upgrade, replace the
// file, then update the version here, the hash in scalar.test.ts and the
// script tag in static/index.html.
const SCALAR_VERSION = '1.78.1'

export const SCALAR_SOURCE_FILE = resolve(
  __dirname,
  `../vendor/scalar-api-reference-${SCALAR_VERSION}.js`,
)
// The name carries the version, so static/_headers lets it be cached for a year
export const SCALAR_OUT_FILE = `scalar-${SCALAR_VERSION}.js`
