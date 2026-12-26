import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { getTokenDbClient } from '@l2beat/token-backend'
import { initTRPC, TRPCError } from '@trpc/server'
import { createHTTPHandler } from '@trpc/server/adapters/standalone'
import { expect } from 'earl'
import { TokenMapLoader } from './TokenMap'

// Why: backend and token-backend deploy and roll back separately, and matching
// has to go on whichever is newer. How: a real tRPC server that is swapped
// while one loader keeps running, because the error a missing procedure gives
// comes from tRPC itself.
describe(`${TokenMapLoader.name} across token-backend versions`, () => {
  let server: Server
  let handle: ReturnType<typeof createHTTPHandler>
  let loader: TokenMapLoader
  let symbol: string
  let downloads: number

  beforeEach(async () => {
    symbol = 'A'
    downloads = 0
    server = createServer((req, res) => handle(req, res))
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
    const { port } = server.address() as AddressInfo
    loader = new TokenMapLoader(
      getTokenDbClient({
        apiUrl: `http://127.0.0.1:${port}`,
        authToken: undefined,
      }),
    )
  })

  afterEach(async () => {
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
  })

  it('downloads on every run from an older token-backend', async () => {
    deploy(oldTokenBackend())

    expect(await loadSymbols()).toEqual(['A'])
    symbol = 'B'
    expect(await loadSymbols()).toEqual(['B'])
    expect(downloads).toEqual(2)
  })

  it('starts skipping downloads once token-backend is upgraded', async () => {
    deploy(oldTokenBackend())
    await loadSymbols()

    deploy(newTokenBackend())
    symbol = 'B'
    expect(await loadSymbols()).toEqual(['B'])
    expect(await loadSymbols()).toEqual(['B'])
    expect(downloads).toEqual(2)
  })

  it('sees changes made while token-backend was rolled back', async () => {
    deploy(newTokenBackend())
    await loadSymbols()

    deploy(oldTokenBackend())
    symbol = 'B'
    expect(await loadSymbols()).toEqual(['B'])

    deploy(newTokenBackend())
    expect(await loadSymbols()).toEqual(['B'])
  })

  for (const code of ['UNAUTHORIZED', 'INTERNAL_SERVER_ERROR'] as const) {
    it(`fails the run when the version call returns ${code}`, async () => {
      deploy(
        newTokenBackend(() => {
          throw new TRPCError({ code })
        }),
      )

      await expect(loader.load()).toBeRejectedWith(
        'Token DB unavailable for matching',
      )
      expect(downloads).toEqual(0)
    })
  }

  it('fails the run on a 404 that does not come from tRPC', async () => {
    handle = (_, res) => {
      res.writeHead(404, { 'content-type': 'application/json' }).end('{}')
    }

    await expect(loader.load()).toBeRejectedWith(
      'Token DB unavailable for matching',
    )
  })

  const t = initTRPC.create()

  function getAllWithDeployedTokens(version?: () => string) {
    return t.procedure.query(() => {
      downloads++
      const address = '0x1111111111111111111111111111111111111111'
      return {
        ...(version && { version: version() }),
        abstractTokens: [
          { symbol, deployedTokens: [{ chain: 'ethereum', address }] },
        ],
      }
    })
  }

  function oldTokenBackend() {
    return t.router({
      abstractTokens: t.router({
        getAllWithDeployedTokens: getAllWithDeployedTokens(),
      }),
    })
  }

  function newTokenBackend(version = () => symbol) {
    return t.router({
      abstractTokens: t.router({
        getAllWithDeployedTokens: getAllWithDeployedTokens(version),
        getAllWithDeployedTokensVersion: t.procedure.query(version),
      }),
    })
  }

  function deploy(
    router: ReturnType<typeof oldTokenBackend | typeof newTokenBackend>,
  ) {
    handle = createHTTPHandler({ router, allowMethodOverride: true })
  }

  async function loadSymbols() {
    return [...(await loader.load()).values()].map((token) => token.symbol)
  }
})
