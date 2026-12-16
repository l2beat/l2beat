/** A link that backs a claim in the guide. */
export interface Source {
  label: string
  href: string
}

export function eip(n: number): Source {
  return { label: `EIP-${n}`, href: `https://eips.ethereum.org/EIPS/eip-${n}` }
}

export function erc(n: number): Source {
  return { label: `ERC-${n}`, href: `https://eips.ethereum.org/EIPS/eip-${n}` }
}

/** A pull request to ethereum/EIPs; `eipNumber` names a draft not merged yet. */
export function pr(n: number, eipNumber?: number): Source {
  return {
    label: eipNumber ? `EIP-${eipNumber} draft` : `EIPs PR #${n}`,
    href: `https://github.com/ethereum/EIPs/pull/${n}`,
  }
}

const CALL_SERIES = {
  acde: 'ACDE',
  acdc: 'ACDC',
  acdt: 'ACDT',
  aa: 'AA breakout',
  focil: 'FOCIL breakout',
  pqai: 'PQAI community call',
  pqcl: 'PQ consensus',
  pqel: 'PQ-EL breakout',
  pqts: 'PQ transaction signatures',
} as const

/** A moment of a recorded protocol call, opened at that timestamp. */
export function call(
  series: keyof typeof CALL_SERIES,
  n: number,
  timestamp: string,
): Source {
  return {
    label: `${CALL_SERIES[series]} #${n}, ${timestamp}`,
    href: `https://forkcast.org/calls/${series}/${String(n).padStart(3, '0')}#${timestamp}`,
  }
}

const DISCORD_ARCHIVE =
  'https://github.com/ethereum/eth-rnd-archive/blob/master'

/** A day of an R&D Discord channel, as archived on GitHub. */
export function discord(channel: string, date: string): Source {
  return {
    label: `#${channel}, ${date}`,
    href: `${DISCORD_ARCHIVE}/${channel}/${date}.json`,
  }
}

/** A day of a thread in an R&D Discord channel, as archived on GitHub. */
export function discordThread(
  channel: string,
  thread: string,
  date: string,
): Source {
  return {
    label: `#${channel} thread, ${date}`,
    href: `${DISCORD_ARCHIVE}/${channel}/_threads/${encodeURIComponent(thread)}/${date}.json`,
  }
}

/** Justin Drake's post that named "bunker mode". */
export const BUNKER_MODE: Source = {
  label: 'Bunker mode post',
  href: 'https://x.com/drakefjustin/status/2107837081313505768',
}

export const PQAI_2_POST: Source = {
  label: 'EF PQAI #2 (8 Dec 2026)',
  href: 'https://blog.ethereum.org/2026/12/08/pqai-2',
}

/** EIP-8141 at the commit hegota-devnet-0 froze, which the figures and the
 *  frame transactions guide follow. When the spec moves, reread both and move
 *  the pin. */
const EIP_8141_URL =
  'https://github.com/ethereum/EIPs/blob/2a8d5a46622e01fe04eb602965c33fdd1cc6d57f/EIPS/eip-8141.md'
export const EIP_8141_SPEC_DATE = '2026-12-11'

export const EIP_8141_SPEC: Source = {
  label: 'EIP-8141 as of 11 Dec 2026',
  href: EIP_8141_URL,
}

/** A section of EIP-8141 at the pinned commit. */
export function eip8141(section: string, anchor: string): Source {
  return { label: `EIP-8141: ${section}`, href: `${EIP_8141_URL}#${anchor}` }
}

export const LEAN_SPHINCS_REPO: Source = {
  label: 'ethereum/lean-sphincs',
  href: 'https://github.com/ethereum/lean-sphincs',
}
