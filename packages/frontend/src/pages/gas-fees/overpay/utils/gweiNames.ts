import { v } from '@l2beat/validate'
import { fetchWithTimeout } from './fetchWithTimeout'

/**
 * Public Ethereum RPCs a browser may call, tried in turn. Blockscout's name
 * service lists ENS names only, and its own RPC takes 10 calls an hour.
 */
const RPCS = ['https://ethereum-rpc.publicnode.com', 'https://eth.drpc.org']
/**
 * Gwei Name Service's NameNFT, which holds every .gwei name and its address:
 * https://github.com/lucadonnoh/gwei-names
 */
const GNS = '0x9D51D507BC7264d4fE8Ad1cf7Fe191933A0a81d6'
/** computeId(string): a name's token id. Lowercases ASCII itself. */
const COMPUTE_ID = '0xfb021939'
/** resolve(uint256): the address a token id points to, zero for none or expired */
const RESOLVE = '0x4f896d4f'
/** What both calls return: one 32-byte word */
const WORD = /^0x[0-9a-fA-F]{64}$/

const EthCall = v.object({ result: v.string() })

/** No RPC answered, so whether the name points anywhere isn't known */
export class GweiLookupError extends Error {}

export function isGweiName(name: string): boolean {
  return name.toLowerCase().endsWith('.gwei')
}

/** The address a .gwei name resolves to, undefined when it resolves to nothing */
export async function resolveGweiName(
  name: string,
  signal: AbortSignal,
): Promise<string | undefined> {
  // The contract hashes the name, so no hashing code is shipped for it
  const tokenId = await callGns(COMPUTE_ID + encodeString(name), signal)
  const resolved = await callGns(RESOLVE + tokenId.slice(2), signal)
  // An address is the last 20 bytes of its word
  const address = `0x${resolved.slice(-40)}`
  return BigInt(address) !== 0n ? address : undefined
}

async function callGns(data: string, signal: AbortSignal): Promise<string> {
  let failure: unknown
  for (const rpc of RPCS) {
    try {
      return await fetchWithTimeout(
        rpc,
        signal,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: 'eth_call',
            params: [{ to: GNS, data }, 'latest'],
          }),
        },
        async (response) => {
          if (!response.ok) throw new Error(`RPC responded ${response.status}`)
          const { result } = EthCall.parse(await response.json())
          if (!WORD.test(result)) throw new Error('RPC result is not a word')
          return result
        },
      )
    } catch (error) {
      // The check was dropped, so the next RPC has nobody to answer
      if (signal.aborted) throw error
      failure = error
    }
  }
  throw new GweiLookupError('No RPC answered', { cause: failure })
}

/** A lone string argument, ABI-encoded: its offset, its length, its bytes padded to 32 */
function encodeString(value: string): string {
  const bytes = new TextEncoder().encode(value)
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  return (
    toWord(32) +
    toWord(bytes.length) +
    hex.padEnd(Math.ceil(bytes.length / 32) * 64, '0')
  )
}

function toWord(value: number): string {
  return value.toString(16).padStart(64, '0')
}
