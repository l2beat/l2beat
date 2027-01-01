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

export const CL_UPGRADE_JAN7_POST: Source = {
  label: 'EF Jan 7 CL upgrade post',
  href: 'https://blog.ethereum.org/en/2026/12/29/cl-upgrade-jan727',
}

export const DISALLOW_0X00_POST: Source = {
  label: 'EF 0x00 validators post (31 Dec 2026)',
  href: 'https://blog.ethereum.org/en/2026/12/31/disallow-new-0x00-validators',
}

export const EIP_8560_TRACKER: Source = {
  label: 'EIP-8560 validator tracker',
  href: 'https://lab.ethpandaops.io/ethereum/forks/eip-8560',
}

/** EIP-8141 at the pinned commit that the cost figures and the frame
 *  transactions guide follow. When the spec moves, reread both and move
 *  the pin. */
const EIP_8141_URL =
  'https://github.com/ethereum/EIPs/blob/b02c5f5f8915879a3fad6748505c53c9709d3742/EIPS/eip-8141.md'

export const EIP_8141_SPEC: Source = {
  label: 'EIP-8141 as of 30 Dec 2026',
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
