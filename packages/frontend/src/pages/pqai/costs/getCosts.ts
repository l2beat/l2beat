import { eip, type Source } from '../content/sources'
import { formatCount } from '../format'
import costs from './costs.json'
import type { CostsSnapshot } from './types'

export const COSTS_SCRIPTS_URL =
  'https://github.com/l2beat/l2beat/tree/main/packages/frontend/scripts/pq-costs'

export interface CostFigure {
  label: string
  today: string
  withPq: string
  /** The two values as numbers, for the comparison bars. */
  values: [today: number, withPq: number]
  note?: string
  sources: Source[]
}

const OUR_SCRIPTS: Source = { label: 'Our scripts', href: COSTS_SCRIPTS_URL }

const SEPOLIA_CONFIG: Source = {
  label: 'Sepolia config',
  href: 'https://github.com/eth-clients/sepolia/blob/237ad0dcfa4b93921fbfb178b2317b52d3c3e767/metadata/config.yaml#L223-L225',
}

/** Shown with the figures wherever they appear. */
export const COSTS_DRAFT_NOTE =
  'Based on EIP-8141 as frozen for hegota-devnet-0 (PR #12912, Dec 11, 2026). Figures remain subject to final Hegotá ratification and audit.'

export function getCostsSnapshot(): CostsSnapshot {
  return costs as CostsSnapshot
}

export function getCosts(): CostFigure[] {
  const c = getCostsSnapshot()
  const block: Source = {
    label: `Block ${c.block}`,
    href: `https://etherscan.io/block/${c.block}`,
  }
  return [
    {
      label: 'Signature size',
      today: `${c.signatureBytes.secp256k1} B`,
      withPq: `${formatCount(c.signatureBytes.leanSphincs)} B`,
      values: [c.signatureBytes.secp256k1, c.signatureBytes.leanSphincs],
      sources: [eip(8141), OUR_SCRIPTS],
    },
    {
      label: 'Gas for a plain ETH transfer',
      today: formatCount(c.plainTransfer.gas),
      withPq: formatCount(c.pqTransfer.total),
      values: [c.plainTransfer.gas, c.pqTransfer.total],
      note:
        c.pqTransfer.maxInMempool === c.pqTransfer.total
          ? `From a minimal smart account. Because carrying ${formatCount(c.signatureBytes.leanSphincs)} bytes of signature triggers the frame-byte gas floor, verifying the signature itself adds no extra gas on top.`
          : `From a minimal smart account. Because carrying ${formatCount(c.signatureBytes.leanSphincs)} bytes of signature triggers the frame-byte gas floor, verifying it adds no extra gas on top (up to ${formatCount(c.pqTransfer.maxInMempool)} gas at the public mempool cap).`,
      sources: [eip(8141), block],
    },
    {
      label: 'Plain transfers per block',
      today: formatCount(c.transfersPerBlock.today),
      withPq: formatCount(c.transfersPerBlock.postQuantum),
      values: [c.transfersPerBlock.today, c.transfersPerBlock.postQuantum],
      note: `Assuming the ${formatCount(c.gasTarget)} gas target Sepolia uses under Glamsterdam.`,
      sources: [SEPOLIA_CONFIG, eip(1559), OUR_SCRIPTS],
    },
  ]
}
