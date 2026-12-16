import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { expect } from 'earl'
import { renderDocsPage, SCALAR_SCRIPT_FILE } from './renderDocsPage'

// Why: the analytics snippet must reach the page only where a client id is
// configured, must queue init before op1.js loads, and the client id comes
// from the environment, so it must not be able to break out of its script.
// How: render the page as a string, then run its inline analytics script in
// a sandbox and read back what it passed to init.
describe(renderDocsPage.name, () => {
  it('leaves analytics out without a client id', () => {
    const html = renderDocsPage({})

    expect(html).not.toInclude('op1.js')
    expect(html).not.toInclude('window.op')
  })

  it('defines the analytics stub before loading op1.js', () => {
    const html = renderDocsPage({ analyticsClientId: 'abc' })

    const stub = html.indexOf("window.op('init'")
    const loader = html.indexOf('https://analytics.ethbeat.org/op1.js')
    expect(stub).toBeGreaterThan(-1)
    expect(loader).toBeGreaterThan(stub)
    expect(loader).toBeLessThan(html.indexOf('</head>'))
  })

  it('keeps a hostile client id inside its string', () => {
    const clientId = `x'</script><script>alert(1)</script> "`
    const html = renderDocsPage({ analyticsClientId: clientId })

    const script = getAnalyticsScript(html)
    expect(script).not.toInclude('</script>')
    expect(runInitScript(script).clientId).toEqual(clientId)
  })
})

function getAnalyticsScript(html: string): string {
  const start = html.indexOf('<script>') + '<script>'.length
  return html.slice(start, html.indexOf('</script>', start))
}

function runInitScript(script: string): { clientId: string } {
  const calls: unknown[][] = []
  const window = {
    op: (...args: unknown[]) => {
      calls.push(args)
    },
  }
  runInNewContext(script, { window })
  const init = calls.find(([name]) => name === 'init')
  return init?.[1] as { clientId: string }
}

// Why: the Scalar bundle is a copy kept in the repo, so a change to it would
// otherwise go unnoticed in review.
// How: compare its hash with the one of dist/browser/standalone.js in the
// npm tarball of the same version.
describe('the vendored Scalar bundle', () => {
  it('is the file npm publishes for its version', () => {
    const hash = createHash('sha384')
      .update(readFileSync(SCALAR_SCRIPT_FILE))
      .digest('base64')

    expect(hash).toEqual(
      'HVpqul+lojb2wwVK554SYr5rD2XqgJZqkYKGl4MyZarBSg+rHR9F0x1LVgzgj7JZ',
    )
  })
})
