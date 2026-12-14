import { assert, ChainSpecificAddress } from '@l2beat/shared-pure'
import type {
  ContractMutabilityOutput,
  DiscoveryOutput,
  EntryParameters,
  PermissionEntry,
  PermissionsOutput,
  ReceivedPermission,
} from '../output/types'
import { getReachableEntries } from '../utils/reachable'
import { isAlias, isZeroAddress } from './addressClassification'

// Permissions are stored outside `entries`, in one map keyed by the address
// that holds them, so that an entry stays a description of a contract and
// nothing else. Reading joins the map back onto the entries.
//
// The shape of a stored permission is unchanged: it still matches the
// historical ReceivedPermission format, so the Clingo modelling remains a
// drop-in replacement for the old one.
export function combinePermissionsIntoDiscovery(
  discovery: DiscoveryOutput,
  permissionsOutput: PermissionsOutput,
  // Every entry of the cluster. Required rather than defaulted to this
  // project's own entries: an upgrade target or the original of an aliased
  // address can live in a referenced project, and reachability computed
  // against one project alone would prune every external holder in silence.
  clusterEntries: EntryParameters[],
) {
  discovery.permissionsConfigHash = permissionsOutput.permissionsConfigHash
  discovery.modelledAgainst = permissionsOutput.modelledAgainst

  const allAddresses = new Set(
    clusterEntries.map((e) => e.address.toLowerCase()),
  )

  // Keyed by receiver rather than by entry: modelling now spans the whole
  // cluster, so an address that holds a permission is often owned by a
  // referenced project and has no entry here beyond a Reference stub.
  const receivers = new Set(
    permissionsOutput.permissions.map((p) => p.receiver.toString()),
  )

  const byAddress: Record<string, PermissionEntry> = {}
  for (const receiver of receivers) {
    const permissionEntry = buildPermissionEntry(
      ChainSpecificAddress(receiver),
      permissionsOutput,
      clusterEntries,
      allAddresses,
    )
    if (Object.keys(permissionEntry).length === 0) {
      continue
    }
    byAddress[receiver] = permissionEntry
  }

  const reachable = reachableFromEntrypoints(
    discovery,
    clusterEntries,
    byAddress,
  )

  const sorted: Record<string, PermissionEntry> = {}
  for (const address of Object.keys(byAddress).sort()) {
    if (!reachable.has(address)) {
      continue
    }
    const permissionEntry = byAddress[address]
    assert(permissionEntry !== undefined)
    sorted[address] = permissionEntry
  }

  discovery.permissions = Object.keys(sorted).length === 0 ? undefined : sorted

  if (permissionsOutput.mutability !== undefined) {
    const precompileAddresses = new Set<string>()
    for (const entry of clusterEntries) {
      if (entry.type !== 'Contract') continue
      const pre = entry.values?.['$precompiles']
      const shellPre = entry.values?.['$proxyShellPrecompiles']
      if (
        (Array.isArray(pre) && pre.length > 0) ||
        (Array.isArray(shellPre) && shellPre.length > 0)
      ) {
        precompileAddresses.add(entry.address.toString())
      }
    }

    const sortedMutability: Record<
      ChainSpecificAddress,
      ContractMutabilityOutput
    > = {}
    for (const address of Object.keys(permissionsOutput.mutability).sort()) {
      if (!reachable.has(address)) continue
      const addr = ChainSpecificAddress(address)
      const entry = permissionsOutput.mutability[addr]
      if (entry === undefined) continue
      // Omit `unknown` entries for contracts without precompiles so discovered.json stays lean.
      // Missing entries default to `unknown` on read.
      if (entry.verdict === 'unknown' && !precompileAddresses.has(address)) {
        continue
      }
      sortedMutability[addr] = entry
    }
    discovery.mutability =
      Object.keys(sortedMutability).length === 0 ? undefined : sortedMutability
  } else {
    discovery.mutability = undefined
  }
}

// A reference points at one specific deployment inside a shared module, not at
// everything else that module discovered, so a project holds only the part of
// the cluster its own entrypoints reach. This is the same filter the read side
// applies in ProjectDiscovery: storing more than that would store what nothing
// ever shows.
function reachableFromEntrypoints(
  discovery: DiscoveryOutput,
  clusterEntries: EntryParameters[],
  byAddress: Record<string, PermissionEntry>,
): Set<string> {
  // Reachability walks issued permissions, so they have to be on the entries
  // before it runs. The copy keeps them off the entries that get written.
  const withPermissions = clusterEntries
    .filter((entry) => entry.type !== 'Reference')
    .map((entry) => ({ ...entry, ...byAddress[entry.address] }))

  const entrypoints = discovery.entries.map((entry) => entry.address)
  return new Set(
    getReachableEntries(withPermissions, entrypoints).map((entry) =>
      entry.address.toString(),
    ),
  )
}

function buildPermissionEntry(
  receiver: ChainSpecificAddress,
  permissionsOutput: PermissionsOutput,
  clusterEntries: EntryParameters[],
  allAddresses: Set<string>,
): PermissionEntry {
  const pick = (isFinal: boolean) => {
    const forEntry = permissionsOutput.permissions.filter(
      (p) => p.receiver === receiver && p.isFinal === isFinal,
    )
    if (forEntry.length === 0) {
      return undefined
    }
    return reverseVia(
      sortReceivedPermissions(
        forEntry.map((p) => {
          // Remove some fields for backwards compatibility
          const { receiver: _, isFinal: __, ...rest } = p
          return rest
        }),
      ),
    )
  }

  // A permission the address does not hold is an absent key, never a key
  // holding undefined: reading joins the map with Object.assign, which would
  // copy such a key onto the entry and make the diff report a phantom change.
  const permissionEntry: PermissionEntry = {}

  const receivedPermissions = pick(true)
  if (receivedPermissions !== undefined) {
    permissionEntry.receivedPermissions = receivedPermissions
  }

  const directlyReceivedPermissions = pick(false)
  if (directlyReceivedPermissions !== undefined) {
    permissionEntry.directlyReceivedPermissions = directlyReceivedPermissions
  }

  if (
    permissionsOutput.eoasWithUpgradePermissions?.includes(receiver) &&
    !isZeroAddress(receiver) &&
    !isAlias(receiver, allAddresses) &&
    upgradesCriticalContract(receivedPermissions, clusterEntries)
  ) {
    permissionEntry.eoaWithUpgradePermissions = true
  }

  return permissionEntry
}

function upgradesCriticalContract(
  receivedPermissions: ReceivedPermission[] | undefined,
  clusterEntries: EntryParameters[],
): boolean {
  const upgradeTargets =
    receivedPermissions
      ?.filter((p) => p.permission === 'upgrade')
      .map((p) => p.from) ?? []
  return upgradeTargets.some((target) => {
    // Skipping stubs for the same reason reachability does: a project carries a
    // Reference for an address its module owns in full, the stub has no
    // `category`, and no category reads as critical. Whichever copy came first
    // would otherwise decide, which is alphabetical order by project name.
    const targetEntry = clusterEntries.find(
      (e) => e.address === target && e.type !== 'Reference',
    )
    if (targetEntry === undefined) return false
    return (
      targetEntry.category === undefined || targetEntry.category.priority > 0
    )
  })
}

// Temporary reversal of via for backwards compatibility.
// Copies before reversing: the array belongs to the caller's PermissionsOutput,
// and reversing in place would both mutate the model output and corrupt any
// earlier result that stored the same array.
function reverseVia(p: ReceivedPermission[]) {
  return p.map((p) => {
    const { via, ...rest } = p
    if (!via) {
      return p
    }
    return {
      ...rest,
      via: [...via].reverse(),
    }
  })
}

// Backwards compatible sorting function
function sortReceivedPermissions<T extends ReceivedPermission>(
  input: T[],
): T[] {
  return input.sort((a, b) => {
    return JSON.stringify(a).localeCompare(JSON.stringify(b))
  })
}
