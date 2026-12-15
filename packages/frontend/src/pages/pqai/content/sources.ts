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

/** An EIPs pull request; `eipNumber` labels a draft EIP not yet merged. */
export function pr(n: number, eipNumber?: number): Source {
  return {
    label: eipNumber ? `EIP-${eipNumber} draft` : `EIPs PR #${n}`,
    href: `https://github.com/ethereum/EIPs/pull/${n}`,
  }
}

/** Justin Drake's call for "bunker mode", the post that named it. */
export const BUNKER_MODE: Source = {
  label: 'Bunker mode post',
  href: 'https://x.com/drakefjustin/status/2107837081313505768',
}

const SERIES_NAMES = {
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

/** A moment in a recorded protocol call, opened at that timestamp. */
export function call(
  series: keyof typeof SERIES_NAMES,
  n: number,
  timestamp: string,
): Source {
  const id = String(n).padStart(3, '0')
  return {
    label: `${SERIES_NAMES[series]} #${n}, ${timestamp}`,
    href: `https://forkcast.org/calls/${series}/${id}#${timestamp}`,
  }
}

/** A day of an R&D Discord channel, as archived on GitHub. */
export function discord(channel: string, date: string): Source {
  return {
    label: `#${channel}, ${date}`,
    href: `https://github.com/ethereum/eth-rnd-archive/blob/master/${channel}/${date}.json`,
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
    href: `https://github.com/ethereum/eth-rnd-archive/blob/master/${channel}/_threads/${encodeURIComponent(thread)}/${date}.json`,
  }
}
