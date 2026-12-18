import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import type { Bn254Flows } from '~/server/features/privacy/bn254-flows/bn254Stats'
import type {
  Bn254Protocol,
  Bn254Tracker,
} from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { formatTimestamp } from '~/utils/dates'
import {
  AWAITING_DATA,
  BN254_ADVISORY,
  BN254_FLOWS_PATH,
} from './bn254Advisory'
import {
  BN254_FLOWS_DATA_NOTES,
  BN254_FLOWS_SCOPE,
  BN254_FLOWS_SUBJECT,
  getFreshnessNote,
} from './bn254FlowsCopy'

/** The tracker as markdown, for agents: the same figures and copy as the page. */
export function renderBn254FlowsMarkdown(tracker: Bn254Tracker): string {
  const { valueSecured, flows } = tracker.totals
  const lines: string[] = [
    '# BN254 privacy protocol flows',
    '',
    `Source: ${PRODUCTION_ORIGIN}${BN254_FLOWS_PATH}`,
    '',
    `Advisory (${formatTimestamp(BN254_ADVISORY.timestamp, { mode: 'datetime' })}): ${BN254_ADVISORY.summary} ${BN254_ADVISORY.url}`,
    '',
    `${BN254_FLOWS_SCOPE} ${BN254_FLOWS_SUBJECT}`,
    '',
    '## Totals',
    '',
  ]

  const awaiting = AWAITING_DATA.toLowerCase()
  lines.push(
    `- Value secured: ${valueSecured !== undefined ? formatCurrency(valueSecured, 'usd') : 'no data'}`,
    `- Net flow since advisory: ${flows ? formatNetFlowMarkdown(flows) : awaiting}`,
    `- Withdrawn since advisory: ${flows ? `${formatCurrency(flows.withdrawalsUsd, 'usd')} in ${formatInteger(flows.withdrawalsCount)} withdrawals` : awaiting}`,
    `- Deposited since advisory: ${flows ? `${formatCurrency(flows.depositsUsd, 'usd')} in ${formatInteger(flows.depositsCount)} deposits` : awaiting}`,
  )
  lines.push('', getFreshnessNote(tracker))

  lines.push(
    '',
    '## Protocols',
    '',
    '| Protocol | Value secured | Net flow since advisory | Withdrawn since advisory | Deposited since advisory | Onchain exit window |',
    '| --- | --- | --- | --- | --- | --- |',
  )
  for (const protocol of tracker.protocols) {
    lines.push(
      `| [${protocol.name}](${PRODUCTION_ORIGIN}${protocol.href}.md) | ${
        protocol.valueSecured !== undefined
          ? formatCurrency(protocol.valueSecured, 'usd')
          : 'no data'
      } | ${formatFlow(protocol.flows, formatNetFlowMarkdown)} | ${formatFlow(protocol.flows, (flows) => `${formatCurrency(flows.withdrawalsUsd, 'usd')} (${formatInteger(flows.withdrawalsCount)})`)} | ${formatFlow(protocol.flows, (flows) => `${formatCurrency(flows.depositsUsd, 'usd')} (${formatInteger(flows.depositsCount)})`)} | ${protocol.exitWindow.value}: ${escapeCell(protocol.exitWindow.description)} |`,
    )
  }

  for (const protocol of tracker.protocols) {
    if (!protocol.pools) continue
    lines.push(
      '',
      `### ${protocol.name} pools`,
      '',
      '| Pool | Value secured | Net flow since advisory | Withdrawn since advisory | Deposited since advisory |',
      '| --- | --- | --- | --- | --- |',
    )
    for (const pool of protocol.pools) {
      lines.push(
        `| ${pool.label} | ${
          pool.valueSecured !== undefined
            ? formatCurrency(pool.valueSecured, 'usd')
            : 'no data'
        } | ${formatNetFlowMarkdown(pool.flows)} | ${formatCurrency(pool.flows.withdrawalsUsd, 'usd')} (${formatInteger(pool.flows.withdrawalsCount)}) | ${formatCurrency(pool.flows.depositsUsd, 'usd')} (${formatInteger(pool.flows.depositsCount)}) |`,
      )
    }
  }

  lines.push(
    '',
    `## ${BN254_FLOWS_DATA_NOTES.heading}`,
    '',
    BN254_FLOWS_DATA_NOTES.paragraphs.join('\n\n'),
    '',
  )
  return lines.join('\n')
}

function formatFlow(
  flows: Bn254Protocol['flows'],
  format: (flows: Bn254Flows) => string,
) {
  if (flows === 'notIndexed') return 'not indexed'
  if (flows === 'awaiting') return AWAITING_DATA.toLowerCase()
  return format(flows)
}

export function formatNetFlowMarkdown({
  depositsUsd,
  withdrawalsUsd,
}: Bn254Flows) {
  const value = depositsUsd - withdrawalsUsd
  const amount = formatCurrency(Math.abs(value), 'usd')
  if (amount === formatCurrency(0, 'usd')) return amount
  return `${value < 0 ? '-' : '+'}${amount}`
}

function escapeCell(text: string) {
  return text.replaceAll('|', '\\|').replaceAll('\n', ' ')
}
