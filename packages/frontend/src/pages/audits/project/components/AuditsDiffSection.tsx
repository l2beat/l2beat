import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  type AuditsReadingMode,
  AuditsReadingModeToggle,
  leavesOutLibraries,
  toAuditReading,
} from '~/components/audits/AuditsReadingMode'
import { contractAnchorId } from '~/components/audits/contractAnchor'
import { DiscoUiLink } from '~/components/projects/links/DiscoUiLink'
import type {
  AuditsContractEntry,
  AuditsPerimeter,
  AuditsProjectScope,
} from '~/server/features/audits/types'
import { cn } from '~/utils/cn'
import { ContractList } from './ContractList'
import { ContractWindow } from './ContractWindow'
import {
  type ContractSummary,
  chainName,
  contractSummary,
  matchesContract,
} from './contractView'

function anchorOf(contract: AuditsContractEntry) {
  return contractAnchorId(contract.chain, contract.shortAddress)
}

const control =
  'h-9 min-w-0 rounded-md border border-divider bg-surface-primary px-2 text-[13px]'
export function AuditsDiffSection({
  slug,
  contracts: baseContracts,
  perimeter,
  scope,
  discoUiHref,
}: {
  slug: string
  contracts: AuditsContractEntry[]
  perimeter: AuditsPerimeter
  scope?: AuditsProjectScope
  discoUiHref?: string
}) {
  const [mode, setMode] = useState<AuditsReadingMode>('protocolOnly')
  const reading = scope ? toAuditReading(mode) : undefined
  const leaveOutLibraries = !!scope && leavesOutLibraries(mode)
  const contracts =
    scope && reading ? scope[reading].contractEntries : baseContracts
  const [address, setAddress] = useState<string>()
  const [search, setSearch] = useState('')
  const [chain, setChain] = useState('')
  const [status, setStatus] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [code, setCode] = useState(false)
  const rows = useMemo(
    () => contracts.map((c) => contractSummary(c, leaveOutLibraries)),
    [contracts, leaveOutLibraries],
  )
  const query = search.trim().toLowerCase()
  const filtered = rows.filter(
    (r) =>
      (!chain || r.contract.chain === chain) &&
      matchesContract(r, query, status),
  )
  const verifiers = perimeter.verifiers.filter(
    (v) =>
      (!chain || v.address.startsWith(chain + ':')) &&
      (!status || status === 'ZK verifiers') &&
      [v.name, v.address].some((t) => t.toLowerCase().includes(query)),
  )
  const chains = new Set([
    ...contracts.map((c) => c.chain),
    ...perimeter.verifiers.map((v) => v.address.split(':')[0] ?? ''),
  ])
  const selected =
    filtered.find((r) => r.contract.address === address) ?? filtered[0]
  const count = filtered.length + verifiers.length
  const total = contracts.length + perimeter.verifiers.length
  const reset = useCallback(() => {
    setChain('')
    setStatus('')
    setSearch('')
  }, [])
  useEffect(() => {
    function readHash() {
      const target = baseContracts.find(
        (c) => anchorOf(c) === window.location.hash.slice(1).toLowerCase(),
      )
      if (!target) return
      reset()
      setAddress(target.address)
      setCode(true)
      setExpanded(true)
    }
    readHash()
    window.addEventListener('hashchange', readHash)
    return () => window.removeEventListener('hashchange', readHash)
  }, [baseContracts, reset])
  // A filter can change the active row without an explicit click.
  useEffect(() => {
    if (!address || !window.location.hash.startsWith('#contract-')) return
    const next = selected ? '#' + anchorOf(selected.contract) : '#audit-diff'
    if (window.location.hash === next) return
    window.history.replaceState(window.history.state, '', next)
  }, [address, selected])

  function select(row: ContractSummary) {
    setAddress(row.contract.address)
    window.history.replaceState(
      window.history.state,
      '',
      '#' + anchorOf(row.contract),
    )
  }
  const statuses = [
    'Differences',
    'Unaudited units',
    'No differences',
    'Major findings',
    'Not counted',
    'Unverified',
    'ZK verifiers',
  ]
  const toolbar = (
    <div className="flex flex-wrap items-center gap-2">
      <input
        type="search"
        aria-label="Find a contract, unit or address"
        placeholder="Find contract, unit or address"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={cn(control, 'w-60 max-md:w-full')}
      />
      <select
        aria-label="Filter by status"
        className={control}
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">All statuses</option>
        {statuses
          .filter(
            (s) =>
              s === status ||
              (s === 'ZK verifiers'
                ? perimeter.verifiers.length
                : rows.some((r) => matchesContract(r, '', s))),
          )
          .map((s) => (
            <option key={s}>{s}</option>
          ))}
      </select>
      {chains.size > 1 && (
        <select
          aria-label="Filter by chain"
          className={control}
          value={chain}
          onChange={(e) => setChain(e.target.value)}
        >
          <option value="">All chains</option>
          {[...chains].map((c) => (
            <option key={c} value={c}>
              {chainName(c)}
            </option>
          ))}
        </select>
      )}
      <span className="text-secondary text-xs" aria-live="polite">
        {count} of {total} contracts
      </span>
    </div>
  )
  return (
    <>
      <aside className="mb-4 rounded-lg bg-surface-secondary p-4 text-sm">
        <h3 className="mb-1 font-bold">Critical contracts</h3>
        <p>
          Critical contracts can affect user funds, withdrawals or protocol
          upgrades. We compare their verified onchain source with audited code
          where a match exists. The diff excludes unverified contracts, ZK
          verifiers and external programs such as ZK circuits and other proof
          system programs.
        </p>
      </aside>
      <p className="mb-3 text-paragraph-15">
        Percentages show the share of deployed lines identical to audited code.
        Removed lines can still appear at 100%.
      </p>
      {scope && (
        <AuditsReadingModeToggle
          mode={mode}
          setMode={setMode}
          className="mb-4"
        />
      )}
      <ContractWindow
        slug={slug}
        row={selected}
        description={
          selected &&
          perimeter.contracts[selected.contract.address]?.description
        }
        code={code}
        setCode={setCode}
        reading={reading}
        leaveOutLibraries={leaveOutLibraries}
        expanded={expanded}
        setExpanded={setExpanded}
        toolbar={toolbar}
        disco={discoUiHref && <DiscoUiLink href={discoUiHref} />}
        navigator={
          count > 0 && (
            <ContractList
              rows={filtered}
              verifiers={verifiers}
              selected={selected?.contract.address}
              onSelect={select}
            />
          )
        }
        empty={
          count ? (
            'ZK verifier audits are not tracked yet.'
          ) : (
            <span>
              No contracts found.{' '}
              <button
                type="button"
                className="text-link underline"
                onClick={reset}
              >
                Clear filters
              </button>
            </span>
          )
        }
      />
    </>
  )
}
