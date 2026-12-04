import { Logger } from '@l2beat/backend-tools'
import {
  AllProviders,
  ConfigReader,
  type DiscoveryOutput,
  type EntryParameters,
  findPrecompileCalls,
  get$Implementations,
  getChainConfigs,
  getDiscoveryPaths,
  type IProvider,
  type PrecompileCall,
  SQLiteCache,
} from '@l2beat/discovery'
import { HttpClient } from '@l2beat/shared'
import { ChainSpecificAddress, unique } from '@l2beat/shared-pure'
import { command, positional, string } from 'cmd-ts'

const SUPPORTED_CHAIN = 'ethereum'

export const Precompiles = command({
  name: 'precompiles',
  description:
    'Lists the elliptic-curve and pairing precompiles (ecrecover, BN254, KZG, BLS12-381, P256, modexp) that the Ethereum contracts of a project call, read from their bytecode at the discovered block.',
  args: {
    project: positional({ type: string, displayName: 'project' }),
  },
  handler: async ({ project }) => {
    const paths = getDiscoveryPaths()
    const discoveries = new ConfigReader(
      paths.discovery,
    ).readDiscoveryWithReferences(project)
    const allProviders = new AllProviders(
      getChainConfigs(),
      new HttpClient(),
      new SQLiteCache(paths.cache),
      Logger.SILENT,
    )
    for (const discovery of discoveries) {
      await reportDiscovery(allProviders, discovery)
    }
  },
})

async function reportDiscovery(
  allProviders: AllProviders,
  discovery: DiscoveryOutput,
): Promise<void> {
  const blockNumber = discovery.usedBlockNumbers[SUPPORTED_CHAIN]
  if (blockNumber === undefined) {
    console.log(`${discovery.name} has no ${SUPPORTED_CHAIN} contracts\n`)
    return
  }
  const provider = await allProviders.getByBlockNumber(
    SUPPORTED_CHAIN,
    blockNumber,
  )

  const contracts = discovery.entries.filter((e) => e.type === 'Contract')
  const scanned = contracts.filter(isOnSupportedChain)
  console.log(`${discovery.name} at ${SUPPORTED_CHAIN} block ${blockNumber}`)
  let calling = 0
  let incomplete = 0
  for (const entry of scanned) {
    const report = await reportEntry(provider, entry)
    if (report.hasCalls) {
      calling++
    }
    if (!report.complete) {
      incomplete++
    }
    if (report.lines.length > 0) {
      console.log(`\n${entry.name ?? entry.address} ${entry.address}`)
      console.log(report.lines.join('\n'))
    }
  }
  console.log(
    `\n${calling} of ${scanned.length} ${SUPPORTED_CHAIN} contracts call these precompiles.`,
  )
  if (incomplete > 0) {
    console.log(
      `${incomplete} contracts were scanned incompletely and may miss calls.`,
    )
  }
  const skipped = contracts.length - scanned.length
  if (skipped > 0) {
    console.log(`${skipped} contracts on other chains were not scanned.`)
  }
  console.log('')
}

function isOnSupportedChain(entry: EntryParameters): boolean {
  return ChainSpecificAddress.longChain(entry.address) === SUPPORTED_CHAIN
}

interface EntryReport {
  lines: string[]
  hasCalls: boolean
  complete: boolean
}

async function reportEntry(
  provider: IProvider,
  entry: EntryParameters,
): Promise<EntryReport> {
  const codeAddresses = unique([
    entry.address,
    ...get$Implementations(entry.values),
  ])
  const report: EntryReport = { lines: [], hasCalls: false, complete: true }
  for (const address of codeAddresses) {
    const result = findPrecompileCalls(await provider.getBytecode(address))
    if (result.calls.length > 0) {
      report.hasCalls = true
    }
    if (!result.complete) {
      report.complete = false
    }
    if (result.calls.length === 0 && result.complete) {
      continue
    }
    const calls = result.calls.map(formatCall).join(', ')
    const incomplete = result.complete ? '' : ' (incomplete, may miss calls)'
    const via = address === entry.address ? '' : ` via ${address}`
    report.lines.push(`  ${calls || 'none found'}${incomplete}${via}`)
  }
  return report
}

function formatCall(call: PrecompileCall): string {
  return `${call.precompile} at pc 0x${call.pc.toString(16)}`
}
