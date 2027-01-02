import { useEffect, useRef } from 'react'
import type { AuditsPerimeter } from '~/server/features/audits/types'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import {
  type ContractSummary,
  chainName,
  formatCoverageShare,
} from './contractView'

export function ContractList({
  rows,
  verifiers,
  selected,
  onSelect,
}: {
  rows: ContractSummary[]
  verifiers: AuditsPerimeter['verifiers']
  selected?: string
  onSelect: (row: ContractSummary) => void
}) {
  const active = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!selected) return
    const button = active.current
    const list = button?.closest('nav')
    if (!button || !list) return
    const top =
      button.getBoundingClientRect().top - list.getBoundingClientRect().top
    if (top < 36 || top + button.offsetHeight > list.clientHeight)
      list.scrollTop += top - list.clientHeight / 2
  }, [selected])
  const chains = new Set([
    ...rows.map((r) => r.contract.chain),
    ...verifiers.map((v) => v.address.split(':')[0] ?? ''),
  ])
  return (
    <nav
      aria-label="Security perimeter"
      className="shrink-0 overflow-y-auto overscroll-contain border-divider bg-surface-secondary/30 max-md:max-h-44 max-md:border-b md:w-[28%] md:max-w-[280px] md:border-r"
    >
      {[...chains].map((chain) => {
        const entries = rows.filter((r) => r.contract.chain === chain)
        const zk = verifiers.filter((v) => v.address.startsWith(chain + ':'))
        return (
          <div key={chain}>
            <h4 className="sticky top-0 flex items-center gap-2 bg-surface-secondary px-3 py-2 font-bold text-xs uppercase">
              {chainName(chain)} <span>{entries.length + zk.length}</span>
            </h4>
            {entries.map((row) => {
              const { contract, major, excluded, unaudited, differs, lines } =
                row
              const current = selected === contract.address
              const label = contract.noSource
                ? 'Unverified'
                : excluded
                  ? 'Not counted'
                  : unaudited
                    ? 'Unaudited units'
                    : differs
                      ? 'Differences'
                      : 'No differences'
              return (
                <button
                  type="button"
                  ref={current ? active : undefined}
                  key={contract.address}
                  aria-current={current}
                  onClick={() => onSelect(row)}
                  className={cn(
                    'flex w-full items-center gap-2 border-divider/60 border-b px-3 py-2.5 text-left text-[13px] leading-5',
                    current
                      ? 'bg-brand text-white'
                      : 'hover:bg-surface-secondary',
                  )}
                >
                  <span
                    title={label}
                    className={cn(
                      'size-2 shrink-0 rounded-full',
                      current
                        ? 'bg-white'
                        : major || unaudited
                          ? 'bg-negative'
                          : excluded
                            ? 'bg-surface-tertiary'
                            : differs
                              ? 'bg-icon-warning'
                              : 'bg-positive',
                    )}
                  />
                  <span className="min-w-0 font-medium">
                    <span className="block truncate" title={contract.name}>
                      {contract.name}
                    </span>
                    <span className="sr-only"> {label}</span>
                    {major > 0 && (
                      <span
                        className={cn(
                          'block font-bold text-[10px] uppercase',
                          !current && 'text-negative',
                        )}
                      >
                        Major finding
                      </span>
                    )}
                  </span>
                  <span className="ml-auto shrink-0 text-xs tabular-nums">
                    {excluded ? label : formatCoverageShare(lines)}
                  </span>
                </button>
              )
            })}
            {zk.map((v) => (
              <div key={v.address} className="px-3 py-2 text-[13px]">
                <div className="truncate" title={v.name}>
                  {v.name}
                </div>
                <div className="text-secondary text-xs">
                  ZK verifier{DOT_SEPARATOR}Not tracked yet
                </div>
              </div>
            ))}
          </div>
        )
      })}
    </nav>
  )
}
