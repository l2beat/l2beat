import type { UnixTime } from '@l2beat/shared-pure'
import { utcDay } from '~/utils/dates'

export interface NetworkUpgrade {
  id: string
  title: string
  summary: string
  url: string
  /** The start of the UTC day it activated */
  timestamp: UnixTime
}

/** Ethereum's network upgrades, oldest first */
export const NETWORK_UPGRADES: NetworkUpgrade[] = [
  {
    id: 'dencun',
    title: 'Dencun',
    summary: 'Blobs: a cheaper place for L2s to post their data.',
    url: 'https://eips.ethereum.org/EIPS/eip-7569',
    timestamp: utcDay('2024-03-13'),
  },
  {
    id: 'pectra',
    title: 'Pectra',
    summary: 'More blobs, larger validator balances and smart accounts.',
    url: 'https://eips.ethereum.org/EIPS/eip-7600',
    timestamp: utcDay('2025-05-07'),
  },
  {
    id: 'fusaka',
    title: 'Fusaka',
    summary: 'PeerDAS: much more blob space for L2s.',
    url: 'https://eips.ethereum.org/EIPS/eip-7607',
    timestamp: utcDay('2025-12-03'),
  },
]
