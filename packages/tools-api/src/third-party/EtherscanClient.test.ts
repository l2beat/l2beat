import { expect } from 'earl'
import { EtherscanClient } from './EtherscanClient'

describe(EtherscanClient.name, () => {
  const originalFetch = globalThis.fetch
  const originalTimeout = AbortSignal.timeout

  afterEach(() => {
    globalThis.fetch = originalFetch
    AbortSignal.timeout = originalTimeout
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

  // Lookups are shared, so a call that never settles would hang everyone who
  // asks for that address. The fake never answers and only reacts to its abort
  // signal; the timeout is cut to 1 ms to keep the test quick.
  it('gives up on a call that Etherscan never answers', async () => {
    AbortSignal.timeout = () => originalTimeout.call(AbortSignal, 1)
    globalThis.fetch = (_, init) =>
      new Promise((_, reject) => {
        init?.signal?.addEventListener('abort', () =>
          reject(new Error('timed out')),
        )
      })

    const client = new EtherscanClient('key')

    await expect(
      client.getContractInfo(1, '0x1111111111111111111111111111111111111111'),
    ).toBeRejectedWith('timed out')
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
