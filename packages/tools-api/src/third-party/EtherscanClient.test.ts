import { expect } from 'earl'
import { EtherscanClient } from './EtherscanClient'

describe(EtherscanClient.name, () => {
  const originalFetch = globalThis.fetch

  afterEach(() => {
    globalThis.fetch = originalFetch
  })

  // Etherscan refuses over-limit calls with HTTP 200 and status '0', so the
  // fake answers the first call that way and checks the client asks again.
  it('retries a call that Etherscan refused for the rate limit', async function () {
    this.timeout(5_000)
    const responses = [
      {
        status: '0',
        message: 'NOTOK',
        result: 'Max calls per sec rate limit reached (3/sec)',
      },
      { status: '1', message: 'OK', result: [verifiedSource()] },
    ]
    let callCount = 0
    globalThis.fetch = async () => {
      const response = responses[callCount]
      callCount++
      return new Response(JSON.stringify(response))
    }

    const client = new EtherscanClient('key')
    const info = await client.getContractInfo(
      1,
      '0x1111111111111111111111111111111111111111',
    )

    expect(callCount).toEqual(2)
    expect(info.verified).toEqual(true)
    expect(info.name).toEqual('Token')
  })
})

function verifiedSource() {
  return {
    SourceCode: '',
    ABI: '[]',
    ContractName: 'Token',
    CompilerVersion: '',
    OptimizationUsed: '',
    Runs: '',
    ConstructorArguments: '',
    EVMVersion: '',
    Library: '',
    LicenseType: '',
    Proxy: '0',
    Implementation: '',
    SwarmSource: '',
  }
}
