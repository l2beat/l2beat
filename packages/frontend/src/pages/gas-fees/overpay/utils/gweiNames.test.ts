import { expect } from 'earl'
import { GweiLookupError, resolveGweiName } from './gweiNames'

const GNS = '0x9D51D507BC7264d4fE8Ad1cf7Fe191933A0a81d6'
const WORD = 64
/** name.gwei's token id, as the contract's computeId gives it */
const TOKEN_ID = `0x${'ab'.repeat(32)}`
const ADDRESS = '0x00000000000000000000000000000000000000a1'
const ADDRESS_WORD = `0x${ADDRESS.slice(2).padStart(WORD, '0')}`

describe(resolveGweiName.name, () => {
  const realFetch = globalThis.fetch
  afterEach(() => {
    globalThis.fetch = realFetch
  })

  /** Answers each eth_call in turn, and keeps what was called */
  function mockRpc(answers: (object | 'down')[]) {
    const calls: { url: string; to: string; data: string }[] = []
    globalThis.fetch = async (url, init) => {
      const { params } = JSON.parse(String(init?.body))
      calls.push({ url: String(url), ...params[0] })
      const answer = answers.shift()
      if (answer === 'down') return new Response(null, { status: 503 })
      return Response.json({ jsonrpc: '2.0', id: 1, ...answer })
    }
    return calls
  }

  function resolve(name: string) {
    return resolveGweiName(name, new AbortController().signal)
  }

  it('reads the address from the GNS contract', async () => {
    const calls = mockRpc([{ result: TOKEN_ID }, { result: ADDRESS_WORD }])

    expect(await resolve('name.gwei')).toEqual(ADDRESS)
    expect(calls).toEqual([
      {
        url: 'https://ethereum-rpc.publicnode.com',
        to: GNS,
        // computeId("name.gwei"): offset 32, length 9, the name's bytes
        data: `0xfb021939${'20'.padStart(WORD, '0')}${'9'.padStart(WORD, '0')}${'6e616d652e67776569'.padEnd(WORD, '0')}`,
      },
      {
        url: 'https://ethereum-rpc.publicnode.com',
        to: GNS,
        data: `0x4f896d4f${TOKEN_ID.slice(2)}`,
      },
    ])
  })

  it('resolves a name with no address, or an expired one, to nothing', async () => {
    mockRpc([{ result: TOKEN_ID }, { result: `0x${'0'.repeat(WORD)}` }])

    expect(await resolve('name.gwei')).toEqual(undefined)
  })

  it('resolves a name the contract rejects to nothing', async () => {
    mockRpc([{ error: { code: 3, message: 'execution reverted' } }])

    expect(await resolve('a..b.gwei')).toEqual(undefined)
  })

  it('asks the next RPC when one fails', async () => {
    const calls = mockRpc([
      'down',
      { result: TOKEN_ID },
      { error: { code: -32000, message: 'unavailable' } },
      { result: ADDRESS_WORD },
    ])

    expect(await resolve('name.gwei')).toEqual(ADDRESS)
    expect(calls.map((c) => c.url)).toEqual([
      'https://ethereum-rpc.publicnode.com',
      'https://eth.drpc.org',
      'https://ethereum-rpc.publicnode.com',
      'https://eth.drpc.org',
    ])
  })

  it('fails when every RPC does', async () => {
    mockRpc(['down', 'down'])

    await expect(resolve('name.gwei')).toBeRejectedWith(GweiLookupError)
  })
})
