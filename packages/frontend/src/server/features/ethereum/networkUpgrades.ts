import { UnixTime } from '@l2beat/shared-pure'

export interface NetworkUpgrade {
  id: string
  kind: 'upgrade'
  title: string
  summary: string
  url: string
  timestamp: UnixTime
}

/** Ethereum's network upgrades, oldest first */
export const NETWORK_UPGRADES: NetworkUpgrade[] = [
  {
    id: 'dencun',
    kind: 'upgrade',
    title: 'Dencun',
    summary: 'Blobs: a cheaper place for L2s to post their data.',
    url: 'https://eips.ethereum.org/EIPS/eip-7569',
    timestamp: activation('2024-03-13'),
  },
  {
    id: 'pectra',
    kind: 'upgrade',
    title: 'Pectra',
    summary: 'More blobs, larger validator balances and smart accounts.',
    url: 'https://eips.ethereum.org/EIPS/eip-7600',
    timestamp: activation('2025-05-07'),
  },
  {
    id: 'fusaka',
    kind: 'upgrade',
    title: 'Fusaka',
    summary: 'PeerDAS: much more blob space for L2s.',
    url: 'https://eips.ethereum.org/EIPS/eip-7607',
    timestamp: activation('2025-12-03'),
  },
]

/** The start of the UTC day the upgrade activated */
function activation(date: string): UnixTime {
  return UnixTime.fromDate(new Date(`${date}T00:00:00Z`))
}
