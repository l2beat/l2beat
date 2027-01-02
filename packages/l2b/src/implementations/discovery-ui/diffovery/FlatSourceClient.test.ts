import { Logger } from '@l2beat/backend-tools'
import { AllProviders, SQLiteCache } from '@l2beat/discovery'
import { HttpClient } from '@l2beat/shared'
import {
  ChainSpecificAddress,
  EthereumAddress,
  Hash256,
} from '@l2beat/shared-pure'
import { expect } from 'earl'
import { createServer, type Server } from 'http'
import type { AddressInfo } from 'net'
import { json } from 'stream/consumers'
import { FlatSourceClient } from './FlatSourceClient'

const ADDRESS = ChainSpecificAddress(`eth:0x${'ab'.repeat(20)}`)
const SOURCE = 'contract Box {}\n'

// The client looks sources up in the cache by a key the discovery provider
// builds. Were the two to differ, nothing would fail: every lookup would just
// go to the explorers again. So the real provider runs here, against a local
// server playing both the RPC and the explorer.
describe(FlatSourceClient.name, () => {
  let server: Server
  let client: FlatSourceClient
  let explorerCalls: number
  let explorerAnswers: Promise<void>

  beforeEach(async () => {
    explorerCalls = 0
    explorerAnswers = Promise.resolve()
    server = createServer(async (req, res) => {
      let answer: unknown
      if (req.method === 'GET') {
        explorerCalls++
        await explorerAnswers
        answer = explorerAnswer()
      } else {
        answer = rpcAnswer(await json(req))
      }
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(answer))
    }).listen(0, '127.0.0.1')
    await new Promise((resolve) => server.once('listening', resolve))
    const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
    const cache = new SQLiteCache(':memory:')
    const providers = new AllProviders(
      [
        {
          name: 'ethereum',
          chainId: 1,
          rpcUrl: url,
          explorer: [{ type: 'etherscan', url, chainId: 1, apiKey: '' }],
          multicall: undefined,
        },
      ],
      new HttpClient(),
      cache,
      Logger.SILENT,
    )
    client = new FlatSourceClient(cache, providers)
  })

  afterEach(() => {
    server.closeAllConnections()
    server.close()
  })

  it('finds a source the provider has cached', async () => {
    expect(await client.findUncachedSources([ADDRESS])).toEqual([ADDRESS])
    expect(await client.getCachedContractFlat(ADDRESS)).toEqual(undefined)

    const fetched = await client.getContractFlat(ADDRESS)

    expect(fetched.flat).toInclude('contract Box')
    expect(await client.findUncachedSources([ADDRESS])).toEqual([])
    expect(await client.getCachedContractFlat(ADDRESS)).toEqual(fetched)
    expect(explorerCalls).toEqual(1)
  })

  it('reports a visitor until their source arrives', async () => {
    let answer = () => {}
    explorerAnswers = new Promise((resolve) => {
      answer = resolve
    })

    const lookup = client.getContractFlat(ADDRESS)
    expect(client.isServingVisitors).toEqual(true)
    answer()
    await lookup

    expect(client.isServingVisitors).toEqual(false)
  })
})

function explorerAnswer() {
  const source = {
    SourceCode: SOURCE,
    ABI: '[]',
    ContractName: 'Box',
    CompilerVersion: 'v0.8.0+commit.c7dfd78e',
    OptimizationUsed: '1',
    Runs: '200',
    ConstructorArguments: '',
    EVMVersion: '',
    Library: '',
    LicenseType: '',
    Proxy: '0',
    Implementation: '',
    SwarmSource: '',
    ContractFileName: '',
  }
  return { status: '1', message: 'OK', result: [source] }
}

function rpcAnswer(request: unknown) {
  const { id, method } = request as { id: number; method: string }
  const block = {
    number: '0x1',
    hash: Hash256.ZERO,
    parentHash: Hash256.ZERO,
    timestamp: '0x1',
    difficulty: '0x0',
    gasLimit: '0x0',
    gasUsed: '0x0',
    miner: EthereumAddress.ZERO,
    extraData: '0x',
    transactions: [],
  }
  const result = method === 'eth_getBlockByNumber' ? block : '0x1'
  return { jsonrpc: '2.0', id, result }
}
