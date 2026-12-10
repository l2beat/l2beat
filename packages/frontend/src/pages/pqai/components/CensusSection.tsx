import type { ReactNode } from 'react'
import { EtherscanLink } from '~/components/EtherscanLink'
import { Markdown } from '~/components/markdown/Markdown'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { InfoIcon } from '~/icons/Info'
import { cn } from '~/utils/cn'
import {
  EXPOSURE_INFO,
  KEY_HOLDER_LABEL,
  PRIMITIVE_INFO,
  ROLE_INFO,
  upgradeableLabel,
} from '../census/labels'
import {
  type CensusContract,
  type CensusDay,
  type CensusSnapshot,
  EXPOSURE_CATEGORIES,
  type ExposureSnapshot,
} from '../census/types'
import { BLOBS_NOTE, exposureNote } from '../content/prose'
import type { Source } from '../content/sources'
import {
  formatCount,
  formatCountOf,
  formatDayMonth,
  formatEventDate,
  formatSpan,
  formatWindow,
} from '../format'
import { BarList } from './BarList'
import { ExpandableHeader, ExpandableRow } from './ExpandableRow'
import { SectionHeading } from './SectionHeading'
import { SourceLinks } from './SourceLinks'
import { MIN_TREND_DAYS, TrendChart } from './TrendChart'

const CONTRACT_COLUMNS =
  'grid-cols-[20px_minmax(150px,1fr)_80px_64px_112px_96px]'

export function CensusSection({
  census,
  exposure,
}: {
  census: CensusSnapshot
  exposure: ExposureSnapshot
}) {
  return (
    <section id="census" className="mt-8 md:mt-12">
      <SectionHeading
        title="What depends on elliptic curves today"
        description="Every Ethereum transaction relies on secp256k1 at the protocol layer. Below, we scan mainnet blocks to measure how often smart contracts verify elliptic curves (or, rarely, RSA) inside the EVM, and how much ETH sits behind already-exposed public keys."
      />
      <PrimaryCard className="space-y-6 md:space-y-8">
        <CoverageNotice census={census} />
        <ChartBlock title="Daily share of transactions verifying elliptic curves or RSA in the EVM">
          {census.daily.length >= MIN_TREND_DAYS ? (
            <TrendChart daily={census.daily} />
          ) : (
            <EarlyDays daily={census.daily} />
          )}
        </ChartBlock>
        <div className="grid gap-6 md:gap-8">
          <ChartBlock title="Transactions calling precompiles, by cryptography">
            <BarList
              rows={census.primitives.map((p) => ({
                label: PRIMITIVE_INFO[p.id].name,
                value: p.transactions,
                detail: formatCountOf(p.callers, 'caller'),
              }))}
            />
            <Markdown
              ignoreGlossary
              className="mt-3 text-paragraph-14 text-secondary"
            >
              {BLOBS_NOTE}
            </Markdown>
          </ChartBlock>
          <ChartBlock title="Precompile callers, by type">
            <BarList
              rows={[...census.callerRoles]
                .sort((a, b) => b.callers - a.callers)
                .map((r) => ({
                  label: ROLE_INFO[r.role].name,
                  value: r.callers,
                  detail: formatCountOf(r.transactions, 'tx'),
                }))}
            />
          </ChartBlock>
        </div>

        <ContractList contracts={census.topContracts} />

        <CensusTable
          title="Most used delegates of EIP-7702 accounts that made checks"
          headers={['Delegate', 'Accounts', 'Txs']}
          numericFrom={1}
          rows={census.topDelegates.map((d) => [
            <ContractName key="name" name={d.name} address={d.address} />,
            formatCount(d.accounts),
            formatCount(d.transactions),
          ])}
        />

        <ExposureBlock exposure={exposure} />
      </PrimaryCard>
    </section>
  )
}

function ExposureBlock({ exposure }: { exposure: ExposureSnapshot }) {
  return (
    <div id="exposure">
      <ChartBlock title="ETH held, by whether the account’s key is exposed onchain">
        <p className="mb-3 text-paragraph-14 text-secondary">
          An Ethereum address is a hash of its public key, so an attacker cannot
          target an account’s curve key until its public key appears onchain,
          which happens the first time it signs a transaction or an EIP-7702
          authorization.
        </p>
        <BarList
          rows={EXPOSURE_CATEGORIES.map((c) => ({
            label: EXPOSURE_INFO[c].name,
            value: Math.round(exposure[c].ether),
            detail: `${EXPOSURE_INFO[c].key}, ${formatCountOf(exposure[c].accounts, 'account')}`,
          }))}
        />
        <Markdown
          ignoreGlossary
          className="mt-3 text-paragraph-14 text-secondary"
        >
          {exposureNote(exposure.block, formatEventDate(exposure.measuredAt))}
        </Markdown>
      </ChartBlock>
    </div>
  )
}

function CoverageNotice({ census }: { census: CensusSnapshot }) {
  const { coverage, transactions } = census
  const span = coverage.toTimestamp - coverage.fromTimestamp
  const progress = Math.min(1, span / (coverage.targetDays * 86400))

  return (
    <div className="flex items-start gap-2.5 rounded-lg bg-surface-info p-3.5">
      <InfoIcon className="mt-px size-5 shrink-0 fill-link" />
      <div className="w-full space-y-2">
        <p className="text-paragraph-15">
          {coverage.complete ? (
            `${formatCount(transactions.total)} transactions, ${formatWindow(coverage.fromTimestamp, coverage.toTimestamp)}.`
          ) : (
            <>
              <strong>Partial data:</strong> {formatSpan(span)} of{' '}
              {coverage.targetDays} days scanned (
              {formatWindow(coverage.fromTimestamp, coverage.toTimestamp)}),{' '}
              {formatCount(transactions.total)} transactions.
            </>
          )}
        </p>
        {!coverage.complete && (
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-surface-primary"
            role="progressbar"
            aria-label="Share of the scan window covered"
            aria-valuenow={Math.round(progress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full bg-link"
              style={{ width: `${Math.max(progress * 100, 1)}%` }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

/** The daily figures as tiles until there are enough days for a chart. */
function EarlyDays({ daily }: { daily: CensusDay[] }) {
  return (
    <div className="rounded-lg bg-surface-secondary p-4">
      <p className="text-paragraph-14 text-secondary">
        Chart from {MIN_TREND_DAYS} full days.
      </p>
      {daily.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
          {daily.map((day) => (
            <div key={day.date}>
              <p className="font-medium text-label-value-12 text-secondary uppercase">
                {formatDayMonth(day.date)}
              </p>
              <p className="font-semibold text-heading-20 tabular-nums">
                {((day.withPreQuantum / day.transactions) * 100).toFixed(1)}%
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ChartBlock({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div>
      <h3 className="mb-3 font-semibold text-label-value-16">{title}</h3>
      {children}
    </div>
  )
}

function ContractName({ name, address }: { name?: string; address: string }) {
  return (
    <span className="flex flex-col">
      {name && <span className="font-semibold">{name}</span>}
      <EtherscanLink address={address} className="text-label-value-13" />
    </span>
  )
}

function ContractList({ contracts }: { contracts: CensusContract[] }) {
  return (
    <div>
      <h3 className="font-semibold text-label-value-16">
        Most active contracts
      </h3>
      <p className="mt-1 text-paragraph-14 text-secondary">
        Contracts (excluding accounts and multisigs) ranked by transactions
        making elliptic-curve checks. Expand any row to see whose keys it trusts
        and whether its code can be upgraded.
      </p>
      {/* Phones keep every column and scroll sideways, as tables do. The
          minimum width is the columns at their narrowest plus the toggle. */}
      <div className="@container mt-2 overflow-x-auto">
        <div className="min-w-[646px]">
          <ExpandableHeader
            columns={CONTRACT_COLUMNS}
            labels={[
              '#',
              'Contract',
              'Checks',
              <span key="txs" className="block text-right">
                Txs
              </span>,
              'Trusts',
              'Upgradeable',
            ]}
          />
          {contracts.map((c, i) => (
            <ContractRow key={c.address} contract={c} rank={i + 1} />
          ))}
        </div>
      </div>
    </div>
  )
}

function ContractRow({
  contract: c,
  rank,
}: {
  contract: CensusContract
  rank: number
}) {
  const checks = c.primitives.map((p) => PRIMITIVE_INFO[p].name).join(', ')
  const links: Source[] = [
    ...(c.key.tx
      ? [
          {
            label: 'Example transaction',
            href: `https://etherscan.io/tx/${c.key.tx}`,
          },
        ]
      : []),
    ...(c.upgradeability.tx
      ? [
          {
            label: 'Code change transaction',
            href: `https://etherscan.io/tx/${c.upgradeability.tx}`,
          },
        ]
      : []),
    ...(c.projectLink
      ? [
          {
            label: `${c.projectLink.name} on ETHBEAT`,
            href: c.projectLink.href,
          },
        ]
      : []),
  ]
  return (
    <ExpandableRow
      className={CONTRACT_COLUMNS}
      // The details stay in view, at the visible width, when the list scrolls.
      detailsClassName="sticky left-0 w-[100cqw]"
      summary={
        <>
          <span className="text-label-value-14 tabular-nums">{rank}</span>
          <span className="flex min-w-0 flex-col">
            {c.name && (
              <span className="font-semibold text-label-value-15">
                {c.name}
              </span>
            )}
            <EtherscanLink
              address={c.address}
              className="text-label-value-13"
            />
          </span>
          <span className="text-label-value-14">{checks}</span>
          <span className="text-right text-label-value-14 tabular-nums">
            {formatCount(c.transactions)}
          </span>
          <Trusts holders={c.key.holders} />
          <span className="text-label-value-14">
            {upgradeableLabel(c.upgradeability)}
          </span>
        </>
      }
    >
      <p>
        {c.key.why ?? 'We have not assessed whose key it trusts yet.'}{' '}
        {c.upgradeability.basis}
      </p>
      <SourceLinks sources={links} />
    </ExpandableRow>
  )
}

function Trusts({ holders }: { holders: CensusContract['key']['holders'] }) {
  if (holders.length === 0) {
    return <span className="text-label-value-14">Not assessed yet</span>
  }
  return (
    <span className="flex flex-col text-label-value-14">
      {holders.map((holder) => (
        <span key={holder}>{KEY_HOLDER_LABEL[holder]}</span>
      ))}
    </span>
  )
}

function CensusTable({
  title,
  headers,
  rows,
  numericFrom,
}: {
  title: string
  headers: string[]
  rows: ReactNode[][]
  /** Columns from this index on hold numbers and align right. */
  numericFrom: number
}) {
  return (
    <div>
      <h3 className="font-semibold text-label-value-16">{title}</h3>
      <div className="mt-2 overflow-x-auto">
        <table
          className={cn(
            'w-full text-left',
            headers.length > 3 && 'min-w-[560px]',
          )}
        >
          <thead>
            <tr className="border-divider border-b font-medium text-[13px] text-primary uppercase">
              {headers.map((header, i) => (
                <th
                  key={header}
                  className={cn(
                    'py-2 font-medium',
                    i >= numericFrom ? 'pl-4 text-right' : 'pr-4',
                  )}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr
                key={r}
                className="border-divider border-b text-label-value-14 last:border-b-0"
              >
                {row.map((cell, i) => (
                  <td
                    key={i}
                    className={cn(
                      'py-2 align-top',
                      i >= numericFrom
                        ? 'whitespace-nowrap pl-4 text-right tabular-nums'
                        : 'pr-4',
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
