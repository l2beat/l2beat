import { expect } from 'earl'
import { fetchFromRouter } from '~/test/fetchFromRouter'
import { createStableNamesRouter } from './StableNamesRouter'

// Why: browsers without import maps ask for stable names. They must get the
// one copy of the file this page belongs with, or nothing.
// How: serve the router over HTTP and read what such a browser would run.
describe(createStableNamesRouter.name, () => {
  const router = createStableNamesRouter({
    '/static/assets/shared-stable00.js': '/static/assets/shared-real0000.js',
    '/static/assets/index-stable00.css': '/static/assets/index-real0000.css',
  })

  it('passes on the exports of the file and is never cached', async () => {
    const response = await fetchFromRouter(
      router,
      '/static/assets/shared-stable00.js',
    )
    const code = await response.text()

    expect(response.headers.get('content-type')).toEqual(
      'text/javascript; charset=utf-8',
    )
    expect(response.headers.get('cache-control')).toEqual('no-store')
    expect(code).toInclude('export * from "/static/assets/shared-real0000.js"')
  })

  // A page from another deploy has another map. Mixing its files with these
  // could give it two copies of React.
  it('refuses a page whose import map names another file', async () => {
    const response = await fetchFromRouter(
      router,
      '/static/assets/shared-stable00.js',
    )
    const [checkImport = ''] = (await response.text()).split('\n')
    const checkUrl = JSON.parse(checkImport.replace('import ', '')) as string
    const check = decodeURIComponent(checkUrl.split(',').slice(1).join(','))
    const runOnPageWith = (file: string) =>
      new Function('document', check)({
        querySelector: () => ({
          textContent: JSON.stringify({
            imports: { '/static/assets/shared-stable00.js': file },
          }),
        }),
      })

    expect(() =>
      runOnPageWith('/static/assets/shared-real0000.js'),
    ).not.toThrow()
    expect(() => runOnPageWith('/static/assets/shared-older000.js')).toThrow(
      'This page is from another deploy',
    )
  })

  it('redirects a stylesheet', async () => {
    const response = await fetchFromRouter(
      router,
      '/static/assets/index-stable00.css',
      { redirect: 'manual' },
    )

    expect(response.status).toEqual(302)
    expect(response.headers.get('location')).toEqual(
      '/static/assets/index-real0000.css',
    )
  })

  it('leaves names it does not know alone', async () => {
    const response = await fetchFromRouter(
      router,
      '/static/assets/shared-other000.js',
    )

    expect(response.status).toEqual(404)
  })
})
