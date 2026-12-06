import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import type { Bn254Flows } from '~/server/features/privacy/bn254-evacuation/bn254EvacuationStats'
import type {
  Bn254Evacuation,
  Bn254EvacuationProtocol,
} from '~/server/features/privacy/bn254-evacuation/getBn254Evacuation'
import { formatTimestamp } from '~/utils/dates'
import {
  AWAITING_DATA,
  BN254_ADVISORY,
  BN254_EVACUATION_PATH,
} from './bn254Advisory'
import {
  BN254_EVACUATION_DATA_NOTES,
  BN254_EVACUATION_SCOPE,
  getFreshnessNote,
} from './bn254EvacuationCopy'

/** The tracker as markdown, for agents: the same figures and copy as the page. */
export function renderBn254EvacuationMarkdown(
  evacuation: Bn254Evacuation,
): string {
  const { valueSecured, flows } = evacuation.totals
  const lines: string[] = [
    '# BN254 privacy protocol evacuation tracker',
    '',
    `Source: ${PRODUCTION_ORIGIN}${BN254_EVACUATION_PATH}`,
    '',
    `Advisory (${formatTimestamp(BN254_ADVISORY.timestamp, { mode: 'datetime' })}): ${BN254_ADVISORY.summary} ${BN254_ADVISORY.url}`,
    '',
    BN254_EVACUATION_SCOPE,
    '',
    '## Totals',
    '',
  ]

  const awaiting = AWAITING_DATA.toLowerCase()
  lines.push(
    `- Value secured now: ${valueSecured !== undefined ? formatCurrency(valueSecured, 'usd') : 'no data'}`,
    `- Net flow since advisory: ${flows ? formatNetFlow(flows) : awaiting}`,
    `- Withdrawn since advisory: ${flows ? `${formatCurrency(flows.withdrawalsUsd, 'usd')} in ${formatInteger(flows.withdrawalsCount)} withdrawals` : awaiting}`,
    `- Deposited since advisory: ${flows ? `${formatCurrency(flows.depositsUsd, 'usd')} in ${formatInteger(flows.depositsCount)} deposits` : awaiting}`,
  )
  lines.push('', getFreshnessNote(evacuation))

  lines.push(
    '',
    '## Protocols',
    '',
    '| Protocol | Value secured | Net flow since advisory | Withdrawn since advisory | Deposited since advisory | Onchain exit window |',
    '| --- | --- | --- | --- | --- | --- |',
  )
  for (const protocol of evacuation.protocols) {
    lines.push(
      `| [${protocol.name}](${PRODUCTION_ORIGIN}${protocol.href}.md) | ${
        protocol.valueSecured !== undefined
          ? formatCurrency(protocol.valueSecured, 'usd')
          : 'no data'
      } | ${formatFlow(protocol.flows, formatNetFlow)} | ${formatFlow(protocol.flows, (flows) => `${formatCurrency(flows.withdrawalsUsd, 'usd')} (${formatInteger(flows.withdrawalsCount)})`)} | ${formatFlow(protocol.flows, (flows) => `${formatCurrency(flows.depositsUsd, 'usd')} (${formatInteger(flows.depositsCount)})`)} | ${protocol.exitWindow.value}: ${escapeCell(protocol.exitWindow.description)} |`,
    )
  }

  lines.push(
    '',
    `## ${BN254_EVACUATION_DATA_NOTES.heading}`,
    '',
    BN254_EVACUATION_DATA_NOTES.paragraphs.join('\n\n'),
    '',
  )
  return lines.join('\n')
}

function formatFlow(
  flows: Bn254EvacuationProtocol['flows'],
  format: (flows: Bn254Flows) => string,
) {
  if (flows === 'notIndexed') return 'not indexed'
  if (flows === 'awaiting') return AWAITING_DATA.toLowerCase()
  return format(flows)
}

function formatNetFlow({ depositsUsd, withdrawalsUsd }: Bn254Flows) {
  const value = depositsUsd - withdrawalsUsd
  const amount = formatCurrency(Math.abs(value), 'usd')
  if (amount === formatCurrency(0, 'usd')) return amount
  return `${value < 0 ? '-' : '+'}${amount}`
}

function escapeCell(text: string) {
  return text.replaceAll('|', '\\|').replaceAll('\n', ' ')
}
