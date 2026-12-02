import type { Milestone } from '@l2beat/config'
import { UnixTime } from '@l2beat/shared-pure'
import { GAS_FEES_FIRST_DAY, utcDay } from './days'

export interface NextUpgrade {
  title: string
  summary: string
  url: string
}

export interface PastUpgrade extends NextUpgrade {
  id: string
  kind: 'upgrade' | 'gasLimit'
  timestamp: number
}

export interface GasFeesUpgrades {
  next: NextUpgrade
  /** Oldest first, from the first day stored */
  past: PastUpgrade[]
}

const NEXT: NextUpgrade = {
  title: 'Glamsterdam',
  summary:
    'ePBS and block-level access lists, paving the way for much higher gas limits.',
  url: 'https://eips.ethereum.org/EIPS/eip-7773',
}

/** Ethereum's network upgrades, oldest first */
export const NETWORK_UPGRADES: PastUpgrade[] = [
  {
    id: 'dencun',
    kind: 'upgrade',
    title: 'Dencun',
    summary: 'Blobs: a cheaper place for L2s to post their data.',
    url: 'https://eips.ethereum.org/EIPS/eip-7569',
    timestamp: utcDay('2024-03-13'),
  },
  {
    id: 'pectra',
    kind: 'upgrade',
    title: 'Pectra',
    summary: 'More blobs, larger validator balances and smart accounts.',
    url: 'https://eips.ethereum.org/EIPS/eip-7600',
    timestamp: utcDay('2025-05-07'),
  },
  {
    id: 'fusaka',
    kind: 'upgrade',
    title: 'Fusaka',
    summary: 'PeerDAS: much more blob space for L2s.',
    url: 'https://eips.ethereum.org/EIPS/eip-7607',
    timestamp: utcDay('2025-12-03'),
  },
]

const OWN: PastUpgrade[] = [
  ...NETWORK_UPGRADES,
  {
    id: 'gas-limit-60m',
    kind: 'gasLimit',
    title: 'Gas limit 45M → 60M',
    summary: 'Validators signal a higher block gas limit.',
    url: 'https://pumpthegas.org',
    timestamp: utcDay('2025-11-25'),
  },
]

export function getGasFeesUpgrades(milestones: Milestone[]): GasFeesUpgrades {
  const fromConfig = milestones.map(
    (m): PastUpgrade => ({
      id: m.title,
      kind: 'upgrade',
      title: m.title,
      summary: m.description ?? '',
      url: m.url,
      timestamp: UnixTime.fromDate(new Date(m.date)),
    }),
  )
  const past = [...OWN, ...fromConfig]
    .filter((u) => u.timestamp >= GAS_FEES_FIRST_DAY)
    .sort((a, b) => a.timestamp - b.timestamp)
  return { next: NEXT, past }
}
