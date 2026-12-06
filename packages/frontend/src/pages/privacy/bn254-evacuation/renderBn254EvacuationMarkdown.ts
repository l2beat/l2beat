import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import type {
  Bn254Evacuation,
  Bn254EvacuationProtocol,
} from '~/server/features/privacy/bn254-evacuation/getBn254Evacuation'
import { formatTimestamp } from '~/utils/dates'
import {
  AWAITING_DATA,
  BN254_ADVISORY,
  BN254_EVACUATION_PATH,
  reachesPastAdvisory,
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
  const { valueSecured, tvs, flows } = evacuation.totals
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
  const tvsPending = !reachesPastAdvisory(evacuation.tvsTimestamp)
  if (valueSecured !== undefined) {
    lines.push(`- Value secured now: ${formatCurrency(valueSecured, 'usd')}`)
  }
  lines.push(
    `- Change since advisory: ${
      tvsPending
        ? awaiting
        : tvs
          ? formatDelta(tvs.current - tvs.atAdvisory, tvs.atAdvisory)
          : 'no data'
    }`,
    `- Withdrawn since advisory: ${flows ? `${formatCurrency(flows.withdrawalsUsd, 'usd')} in ${formatInteger(flows.withdrawalsCount)} withdrawals` : awaiting}`,
    `- Deposited since advisory: ${flows ? `${formatCurrency(flows.depositsUsd, 'usd')} in ${formatInteger(flows.depositsCount)} deposits` : awaiting}`,
  )
  lines.push('', getFreshnessNote(evacuation))

  lines.push(
    '',
    '## Protocols',
    '',
    '| Protocol | Value secured | Change since advisory | Withdrawn since advisory | Deposited since advisory | Onchain exit window |',
    '| --- | --- | --- | --- | --- | --- |',
  )
  for (const protocol of evacuation.protocols) {
    const { current, atAdvisory } = protocol.tvs
    lines.push(
      `| [${protocol.name}](${PRODUCTION_ORIGIN}${protocol.href}.md) | ${
        current !== undefined ? formatCurrency(current, 'usd') : 'no data'
      } | ${
        tvsPending
          ? awaiting
          : current !== undefined && atAdvisory !== undefined
            ? formatDelta(current - atAdvisory, atAdvisory)
            : 'no data'
      } | ${formatFlow(protocol.flows, 'withdrawals')} | ${formatFlow(
        protocol.flows,
        'deposits',
      )} | ${protocol.exitWindow.value}: ${escapeCell(protocol.exitWindow.description)} |`,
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
  direction: 'withdrawals' | 'deposits',
) {
  if (flows === 'notIndexed') return 'not indexed'
  if (flows === 'awaiting') return AWAITING_DATA.toLowerCase()
  return direction === 'withdrawals'
    ? `${formatCurrency(flows.withdrawalsUsd, 'usd')} (${formatInteger(flows.withdrawalsCount)})`
    : `${formatCurrency(flows.depositsUsd, 'usd')} (${formatInteger(flows.depositsCount)})`
}

function formatDelta(delta: number, base: number) {
  const sign = delta < 0 ? '-' : '+'
  const amount = `${sign}${formatCurrency(Math.abs(delta), 'usd')}`
  if (base <= 0) return amount
  return `${amount} (${sign}${((Math.abs(delta) / base) * 100).toFixed(2)}%)`
}

function escapeCell(text: string) {
  return text.replaceAll('|', '\\|').replaceAll('\n', ' ')
}
