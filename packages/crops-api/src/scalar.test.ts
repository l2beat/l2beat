import { createHash } from 'crypto'
import { expect } from 'earl'
import { readFileSync } from 'fs'
import { resolve } from 'path'
import { SCALAR_OUT_FILE, SCALAR_SOURCE_FILE } from './scalar'

describe('the vendored Scalar bundle', () => {
  // Why: the bundle is a copy kept in the repo, so a change to it would
  // otherwise go unnoticed in review.
  // How: compare its hash with the one of dist/browser/standalone.js in the
  // npm tarball of the same version.
  it('is the file npm publishes for its version', () => {
    const hash = createHash('sha384')
      .update(readFileSync(SCALAR_SOURCE_FILE))
      .digest('base64')
    expect(hash).toEqual(
      'HVpqul+lojb2wwVK554SYr5rD2XqgJZqkYKGl4MyZarBSg+rHR9F0x1LVgzgj7JZ',
    )
  })

  // Why: the docs page is static HTML, so an upgrade that renames the file
  // without editing the page would ship a blank page.
  it('is the script the docs page loads', () => {
    const page = readFileSync(
      resolve(__dirname, '../static/index.html'),
      'utf8',
    )
    expect(page).toInclude(`<script src="./${SCALAR_OUT_FILE}"></script>`)
  })
})
