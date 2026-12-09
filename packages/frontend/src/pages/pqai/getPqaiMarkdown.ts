import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import {
  bulletList,
  heading,
  joinBlocks,
  link,
  note,
  table,
} from '~/server/markdown/markdown'
import {
  countCommitteeContracts,
  countFixedCode,
  getCensus,
  getExposure,
} from './census/getCensus'
import {
  EXPOSURE_INFO,
  KEY_HOLDER_LABEL,
  PRIMITIVE_INFO,
  ROLE_INFO,
  upgradeableLabel,
} from './census/labels'
import {
  type CensusContract,
  type CensusPrimitive,
  type CensusSnapshot,
  EXPOSURE_CATEGORIES,
  type ExposureSnapshot,
} from './census/types'
import {
  ACCOUNT_GUIDANCE,
  APP_PATTERNS,
  IMMUTABLE_RISK,
  IMMUTABLE_TODAY,
} from './content/guidance'
import {
  BLOBS_NOTE,
  BN254_WARNING,
  exposureNote,
  INTRO,
  METHODOLOGY,
  NEW_STACK_CARDS,
  THREAT_MAP,
} from './content/prose'
import {
  DECISIONS_DUE,
  TRACKER_ITEMS,
  TRACKER_UPDATED_AT,
  type TrackerStatus,
} from './content/tracker'
import {
  COSTS_DRAFT_NOTE,
  COSTS_SCRIPTS_URL,
  getCosts,
  getCostsSnapshot,
} from './costs/getCosts'
import {
  formatCount,
  formatEventDate,
  formatShare,
  formatSpan,
  formatWindow,
} from './format'
import { PQAI_DESCRIPTION } from './getPqaiData'
import { absoluteLinks, linkList, sources } from './markdownLinks'

const STATUS_LABEL: Record<TrackerStatus, string> = {
  scheduled: 'Scheduled for Hegotá',
  considered: 'Considered for Hegotá',
  draft: 'Draft',
  declined: 'Declined for Hegotá',
  later: 'After Hegotá',
}

export async function getPqaiMarkdown() {
  const census = await getCensus()
  return `${absoluteLinks(
    joinBlocks([
      heading(1, 'Post-quantum, post-AI'),
      PQAI_DESCRIPTION,
      INTRO,
      note(BN254_WARNING),
      renderThreatMap(),
      renderGuidance(census),
      renderNewStack(),
      renderTracker(),
      renderCensus(census),
      renderExposure(getExposure()),
      heading(2, 'How the scan works'),
      ...METHODOLOGY.map((block) =>
        joinBlocks([heading(3, block.title), block.body]),
      ),
    ]),
  )}\n`
}

function renderThreatMap() {
  return joinBlocks([
    heading(2, 'What breaks, and what survives'),
    table(
      [
        'Cryptography',
        'Status',
        'Where it is used',
        'Why it matters',
        'Path forward',
      ],
      THREAT_MAP.map((row) => [
        row.primitive,
        row.statusLabel,
        row.whereUsed,
        row.whatBreaks,
        row.replacement,
      ]),
    ),
  ])
}

function renderNewStack() {
  return joinBlocks([
    heading(2, 'How the new stack works'),
    'Moving accounts off secp256k1 takes two pieces working together: frame transactions decouple validation from secp256k1, and leanSPHINCS supplies the hash-based signature clients verify natively.',
    bulletList(
      NEW_STACK_CARDS.map(
        (card) =>
          `**${card.title}** (${card.role}): ${card.summary} ${link(card.cta, absoluteLinks(card.href))}.`,
      ),
    ),
    renderCosts(),
  ])
}

function renderTracker() {
  return joinBlocks([
    heading(2, 'What core developers are building'),
    `Protocol upgrades planned for Hegotá (the upgrade after Glamsterdam) and future forks, as of ${formatEventDate(TRACKER_UPDATED_AT)}.`,
    note(
      "Hegotá's scope is not final. All Core Devs Execution is set to ratify it on December 17, 2026, and no mainnet date is agreed.",
    ),
    ...TRACKER_ITEMS.map((item) =>
      joinBlocks([
        heading(
          3,
          `${item.title} (${item.refs.map((r) => r.label).join(', ')})`,
        ),
        `**Status:** ${STATUS_LABEL[item.status]}${item.statusNote ? `, ${item.statusNote}` : ''}`,
        item.summary,
        item.explainer
          ? `${link(item.explainer.label, absoluteLinks(item.explainer.href))}.`
          : '',
        `**Latest:** ${item.latest}`,
        sources([...item.refs, ...item.sources]),
      ]),
    ),
    heading(3, 'Decisions due'),
    bulletList(
      DECISIONS_DUE.map(
        (event) =>
          `**${formatEventDate(event.date)}: ${event.title}.** ${event.description} ${sources(event.sources)}`,
      ),
    ),
  ])
}

function renderCosts() {
  const c = getCostsSnapshot()
  return joinBlocks([
    heading(3, 'What a post-quantum signature costs'),
    note(COSTS_DRAFT_NOTE),
    `Without aggregation. The leanSPHINCS column uses the draft's current parameters, Glamsterdam's gas prices and the gas target Sepolia runs with Glamsterdam (half the 200M limit in its config). ${link('Scripts', COSTS_SCRIPTS_URL)}.`,
    table(
      ['', 'secp256k1', 'leanSPHINCS', 'Note', 'Sources'],
      getCosts().map((cost) => [
        cost.label,
        cost.today,
        cost.withPq,
        cost.note ?? '',
        linkList(cost.sources),
      ]),
    ),
    'A plain ETH transfer from a minimal leanSPHINCS account uses three frames: a PROOF frame, a VERIFY frame, and a SENDER frame. Because a transaction pays whichever is larger of its standard execution gas and its calldata floor, carrying 7,740 bytes of signature triggers the calldata floor:',
    table(
      ['Term', 'Gas'],
      [
        ...c.pqTransfer.terms.map((term) => [
          term.label,
          formatCount(term.gas),
        ]),
        ['**Total**', `**${formatCount(c.pqTransfer.total)}**`],
      ],
    ),
    `Its standard gas, the ${formatCount(c.pqTransfer.verificationGas)} gas leanSPHINCS check included, comes to ${formatCount(c.pqTransfer.standardGas)}. ${
      c.pqTransfer.maxInMempool === c.pqTransfer.total
        ? "Even an account check at the public mempool's 100,000 gas cap on validation stays under the floor, so the cost is the same."
        : `With an account check at the public mempool's 100,000 gas cap on validation, it costs at most ${formatCount(c.pqTransfer.maxInMempool)}.`
    } Assumes a public key with no zero bytes and a recipient that exists but was not yet touched.`,
  ])
}

function renderCensus(census: CensusSnapshot) {
  const { coverage, transactions } = census
  const span = coverage.toTimestamp - coverage.fromTimestamp
  const window = formatWindow(coverage.fromTimestamp, coverage.toTimestamp)
  const callers = census.callerRoles.reduce((sum, r) => sum + r.callers, 0)

  return joinBlocks([
    heading(2, 'What depends on elliptic curves today'),
    'Our own scan of Ethereum mainnet: every call to a precompile that verifies elliptic curve or RSA cryptography, and the contract or account that made it.',
    coverage.complete
      ? `Covers the last ${coverage.targetDays} days, ${window} (blocks ${coverage.fromBlock} to ${coverage.toBlock}).`
      : note(
          `Partial data. Covers ${formatSpan(span)} of blocks, ${window} (blocks ${coverage.fromBlock} to ${coverage.toBlock}). The scan is filling the last ${coverage.targetDays} days, newest first, and these numbers change as it goes.`,
        ),
    bulletList([
      `Transactions scanned: ${formatCount(transactions.total)}`,
      `Verifying an elliptic curve or RSA in the EVM: ${formatCount(transactions.withPreQuantum)} (${formatShare(transactions.withPreQuantum, transactions.total)})`,
      `Contracts and accounts checking: ${formatCount(callers)}`,
    ]),
    'Every transaction is also signed with secp256k1: every transaction type mainnet accepts today requires it. Frame transactions (EIP-8141, in Hegotá) will be the first that need not be.',
    heading(3, 'By day'),
    'Full UTC days only. The share also moves with the mix of onchain activity.',
    census.daily.length === 0
      ? 'The scan covers no full UTC day yet.'
      : table(
          [
            'Date',
            'Transactions',
            'Verifying elliptic curves or RSA in the EVM',
          ],
          census.daily.map((day) => [
            day.date,
            formatCount(day.transactions),
            `${formatCount(day.withPreQuantum)} (${formatShare(day.withPreQuantum, day.transactions)})`,
          ]),
        ),
    heading(3, 'Precompile calls, by cryptography'),
    table(
      ['Cryptography', 'Used for', 'Precompile', 'Transactions', 'Callers'],
      census.primitives.map((p) => [
        PRIMITIVE_INFO[p.id].name,
        PRIMITIVE_INFO[p.id].usedFor,
        PRIMITIVE_INFO[p.id].precompile,
        formatCount(p.transactions),
        formatCount(p.callers),
      ]),
    ),
    absoluteLinks(BLOBS_NOTE),
    heading(3, 'Precompile calls, by caller'),
    table(
      ['Caller', 'What it is', 'Callers', 'Transactions'],
      [...census.callerRoles]
        .sort((a, b) => b.callers - a.callers)
        .map((r) => [
          ROLE_INFO[r.role].name,
          ROLE_INFO[r.role].description,
          formatCount(r.callers),
          formatCount(r.transactions),
        ]),
    ),
    heading(3, 'Most active contracts'),
    'Contracts other than accounts and multisigs, ranked by the transactions in which they made a check. Trusts is whose key or proof the checks accept, as defined under How the scan works.',
    table(
      [
        '#',
        'Contract',
        'Checks',
        'Transactions',
        'Trusts',
        'Details',
        'Upgradeable',
      ],
      census.topContracts.map((c, i) => [
        String(i + 1),
        `${c.name ? `${c.name} ` : ''}${etherscan(c.address)}`,
        c.primitives.map((p) => PRIMITIVE_INFO[p].name).join(', '),
        formatCount(c.transactions),
        c.key.holders.length > 0
          ? c.key.holders.map((h) => KEY_HOLDER_LABEL[h]).join(', ')
          : 'Not assessed yet',
        details(c),
        upgradeableLabel(c.upgradeability),
      ]),
    ),
    heading(3, 'Most used delegates of EIP-7702 accounts that made checks'),
    table(
      ['Delegate', 'Accounts', 'Transactions'],
      census.topDelegates.map((d) => [
        `${d.name ? `${d.name} ` : ''}${etherscan(d.address)}`,
        formatCount(d.accounts),
        formatCount(d.transactions),
      ]),
    ),
  ])
}

function renderExposure(exposure: ExposureSnapshot) {
  const total = EXPOSURE_CATEGORIES.reduce(
    (sum, c) => sum + exposure[c].ether,
    0,
  )
  return joinBlocks([
    heading(3, 'ETH held, by whether the account’s key is exposed onchain'),
    'An Ethereum address is a hash of its public key, so an attacker cannot target an account’s curve key until its public key appears onchain, which happens the first time it signs a transaction or an EIP-7702 authorization.',
    table(
      ['Group', 'Key', 'Accounts', 'ETH', 'Share of ETH'],
      EXPOSURE_CATEGORIES.map((c) => [
        EXPOSURE_INFO[c].name,
        EXPOSURE_INFO[c].key,
        formatCount(exposure[c].accounts),
        formatCount(Math.round(exposure[c].ether)),
        formatShare(exposure[c].ether, total),
      ]),
    ),
    exposureNote(exposure.block, formatEventDate(exposure.measuredAt)),
  ])
}

function renderGuidance(census: CensusSnapshot) {
  const fixedCode = countFixedCode(census)
  const committeeContracts = countCommitteeContracts(census)
  return joinBlocks([
    heading(2, 'What accounts and apps can do'),
    heading(3, 'Accounts'),
    ...ACCOUNT_GUIDANCE.map((account) =>
      joinBlocks([
        heading(4, account.account),
        bulletList([
          `**Signs with:** ${account.signsWith}`,
          `**After Hegotá:** ${account.path}`,
          `**Today:** ${account.now}`,
        ]),
        sources(account.sources),
      ]),
    ),
    heading(3, 'Apps'),
    ...APP_PATTERNS.map((pattern) => {
      const scan =
        pattern.topMetric === 'committee'
          ? `${committeeContracts.count} of the ${committeeContracts.of} most active contracts trust an offchain signer committee`
          : pattern.primitive
            ? scanLine(census, pattern.primitive)
            : ''
      return joinBlocks([
        heading(4, `If your contract ${lowerFirst(pattern.title)}`),
        bulletList([
          `**Examples:** ${pattern.examples}`,
          ...(scan ? [`**In the scan:** ${scan}`] : []),
          `**Risk:** ${pattern.risk}`,
          `**Today:** ${pattern.today}`,
          ...(pattern.later ? [`**Later:** ${pattern.later}`] : []),
        ]),
        sources(pattern.sources),
      ])
    }),
    heading(4, 'If your contract can’t be upgraded'),
    bulletList([
      `**In the scan:** ${fixedCode.count} of the ${fixedCode.of} most active contracts can never change their code`,
      `**Risk:** ${IMMUTABLE_RISK}`,
      `**Today:** ${IMMUTABLE_TODAY}`,
    ]),
  ])
}

function scanLine(census: CensusSnapshot, primitive: CensusPrimitive) {
  const counts = census.primitives.find((p) => p.id === primitive)
  const name = PRIMITIVE_INFO[primitive].name
  return counts
    ? `${formatCount(counts.callers)} ${name} callers in ${formatCount(counts.transactions)} transactions`
    : `no ${name} checks so far`
}

function details(c: CensusContract) {
  return [
    c.key.why ?? '',
    c.upgradeability.basis ?? '',
    c.key.tx
      ? link('Example transaction', `https://etherscan.io/tx/${c.key.tx}`)
      : '',
    c.upgradeability.tx
      ? link(
          'Code change transaction',
          `https://etherscan.io/tx/${c.upgradeability.tx}`,
        )
      : '',
    c.projectLink
      ? link(
          `${c.projectLink.name} on ETHBEAT`,
          `${PRODUCTION_ORIGIN}${c.projectLink.href}`,
        )
      : '',
  ]
    .filter(Boolean)
    .join(' ')
}

function lowerFirst(text: string) {
  return text.charAt(0).toLowerCase() + text.slice(1)
}

function etherscan(address: string) {
  return link(address, `https://etherscan.io/address/${address}`)
}
