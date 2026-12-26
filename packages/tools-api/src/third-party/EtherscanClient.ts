import { RateLimiter } from '@l2beat/backend-tools'
import { v } from '@l2beat/validate'
import { formatAbi } from 'abitype'

export interface ContractInfo {
  verified: boolean
  name: string
  abi: string[]
  implementation?: `0x${string}`
}

// Free-tier keys get 3 calls a second, and a call over it is refused, not
// delayed. Discovery paces its Etherscan client at the same rate.
const CALLS_PER_MINUTE = 150
const RATE_LIMITED_ATTEMPT_COUNT_MAX = 4
const RATE_LIMITED_DELAY_MS_INITIAL = 1_000
const TIMEOUT_MS = 15_000

export class EtherscanClient {
  private rateLimiter = new RateLimiter({ callsPerMinute: CALLS_PER_MINUTE })

  constructor(private apikey: string) {
    this.fetchContractSource = this.rateLimiter.wrap(
      this.fetchContractSource.bind(this),
    )
  }

  async getContractInfo(
    chainId: number,
    address: `0x${string}`,
  ): Promise<ContractInfo> {
    const source = await this.getContractSource(chainId, address)
    const verified = !source.ABI.includes('not verified')
    return {
      verified,
      name: source.ContractName,
      abi: verified ? toHumanAbi(source.ABI) : [],
      implementation: source.Implementation
        ? (source.Implementation as `0x${string}`)
        : undefined,
    }
  }

  // A key shared with other services can still be refused. Each retry
  // queues behind the rate limiter again, so retries never add a burst.
  async getContractSource(
    chainId: number,
    address: `0x${string}`,
  ): Promise<ContractSource> {
    let delayMs = RATE_LIMITED_DELAY_MS_INITIAL
    for (let attempt = 1; attempt < RATE_LIMITED_ATTEMPT_COUNT_MAX; attempt++) {
      const source = await this.fetchContractSource(chainId, address)
      if (source !== 'rate-limited') return source
      await new Promise((resolve) => setTimeout(resolve, delayMs))
      delayMs *= 2
    }
    const source = await this.fetchContractSource(chainId, address)
    if (source === 'rate-limited') {
      throw new Error('Etherscan error: rate limit reached on every attempt')
    }
    return source
  }

  private async fetchContractSource(
    chainId: number,
    address: `0x${string}`,
  ): Promise<ContractSource | 'rate-limited'> {
    const base = 'https://api.etherscan.io/v2/api'
    const query = new URLSearchParams({
      chainid: chainId.toString(),
      module: 'contract',
      action: 'getsourcecode',
      address: address,
      apikey: this.apikey,
    })
    const url = `${base}?${query}`
    const res = await fetch(url, {
      headers: {
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    const json = await res.json()
    const parsed = Schema.safeParse(json)
    if (!parsed.success) {
      throw new Error('Cannot parse Etherscan response')
    }
    if (isRateLimited(parsed.data)) return 'rate-limited'
    if (parsed.data.status !== '1') {
      throw new Error(
        `Etherscan error: ${parsed.data.message}: ${parsed.data.result}`,
      )
    }
    return parsed.data.result[0]
  }
}

// Etherscan answers HTTP 200 with status '0' and "Max calls per sec rate
// limit reached (3/sec)" in `result`.
function isRateLimited(response: v.infer<typeof Schema>): boolean {
  if (response.status !== '0') return false
  if (typeof response.result !== 'string') return false
  return response.result.includes('rate limit reached')
}

function toHumanAbi(abi: string): string[] {
  try {
    const json = JSON.parse(abi)
    return formatAbi(json) as string[]
  } catch {
    return []
  }
}

const ErrorSchema = v.object({
  status: v.literal('0'),
  message: v.string(),
  result: v.unknown(),
})

export type ContractSource = v.infer<typeof ContractSource>
const ContractSource = v.object({
  SourceCode: v.string(),
  ABI: v.string(),
  ContractName: v.string(),
  CompilerVersion: v.string(),
  OptimizationUsed: v.string(),
  Runs: v.string(),
  ConstructorArguments: v.string(),
  EVMVersion: v.string(),
  Library: v.string(),
  LicenseType: v.string(),
  Proxy: v.string(),
  Implementation: v.string(),
  SwarmSource: v.string(),
})

const SuccessSchema = v.object({
  status: v.literal('1'),
  message: v.string(),
  result: v.tuple([ContractSource]),
})

const Schema = v.union([ErrorSchema, SuccessSchema])
