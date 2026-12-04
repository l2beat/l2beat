import { useQuery } from '@tanstack/react-query'
import clsx from 'clsx'
import { type ReactNode, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import * as API from './api'

export const INPUT_CLASS =
  'block w-full rounded-xs bg-zinc-800 px-2 py-1 font-mono text-sm shadow-inner'

export const LINK_CLASS = 'text-orange-500 underline'

export function buttonClass(disabled: boolean) {
  return clsx(
    'rounded-xs border-zinc-900 border-b-4 bg-zinc-800 px-2.5 py-1',
    disabled && 'cursor-not-allowed opacity-60',
    !disabled && 'active:mt-1 active:border-b-0',
  )
}

export function UopsLayout(props: {
  chainId?: string
  crumbs?: ReactNode
  children: ReactNode
}) {
  return (
    <main className="mx-auto max-w-[1200px] p-4 pb-20">
      <header className="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-2">
        <h1 className="font-bold">
          <Link to="/uops">User operations explorer</Link>
        </h1>
        {props.chainId !== undefined && (
          <>
            <span className="text-zinc-600">/</span>
            <ChainSwitch chainId={props.chainId} />
          </>
        )}
        {props.crumbs}
      </header>
      {props.children}
    </main>
  )
}

function ChainSwitch(props: { chainId: string }) {
  const chains = useChains()
  const navigate = useNavigate()
  if (!chains.data) {
    return <span className="font-mono text-sm">{props.chainId}</span>
  }
  return (
    <select
      aria-label="Chain"
      className="rounded-xs bg-zinc-800 px-2 py-1 font-mono text-sm shadow-inner"
      value={props.chainId}
      onChange={(e) => void navigate(`/uops/${e.target.value}`)}
    >
      {chains.data.map((chain) => (
        <option key={chain.id} value={chain.id}>
          {chain.name}
        </option>
      ))}
    </select>
  )
}

export function useChains() {
  return useQuery({
    queryKey: ['uops-chains'],
    queryFn: API.getChains,
    staleTime: Number.POSITIVE_INFINITY,
  })
}

export function ChainStatus(props: {
  chainId: string
  chains: ReturnType<typeof useChains>
}) {
  if (props.chains.isPending) {
    return <div className="text-sm text-zinc-500">Loading chains...</div>
  }
  if (props.chains.isError) {
    return (
      <div className="text-red-500 text-sm">{props.chains.error.message}</div>
    )
  }
  return (
    <div className="text-sm">
      The explorer does not support the chain "{props.chainId}".{' '}
      <Link className={LINK_CLASS} to="/uops">
        Pick one
      </Link>
      .
    </div>
  )
}

/** Opens a block number, "latest" or a transaction hash on the chain */
export function GoTo(props: { chainId: string }) {
  const navigate = useNavigate()
  const [value, setValue] = useState('')
  const [invalid, setInvalid] = useState(false)
  return (
    <form
      className="flex max-w-[900px] items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault()
        const path = toPath(props.chainId, value)
        setInvalid(path === undefined)
        if (path) {
          void navigate(path)
        }
      }}
    >
      <input
        aria-label="Block number or transaction hash"
        className={INPUT_CLASS}
        placeholder="Block number, latest, or transaction hash"
        value={value}
        onChange={(e) => setValue(e.target.value.trim())}
      />
      <button type="submit" className={buttonClass(value === '')}>
        Open
      </button>
      {invalid && (
        <span className="shrink-0 text-red-500 text-sm">
          Not a block number or a hash
        </span>
      )}
    </form>
  )
}

function toPath(chainId: string, value: string): string | undefined {
  if (value === 'latest' || /^\d+$/.test(value)) {
    return `/uops/${chainId}/block/${value}`
  }
  if (/^0x[0-9a-fA-F]{1,64}$/.test(value)) {
    return `/uops/${chainId}/tx/${value}`
  }
  return undefined
}

export function ExplorerLink(props: {
  chain: API.UopsChainInfo | undefined
  path: string
  children: ReactNode
}) {
  if (!props.chain?.explorerUrl) {
    return <>{props.children}</>
  }
  return (
    <a
      className={LINK_CLASS}
      href={`${props.chain.explorerUrl}/${props.path}`}
      target="_blank"
      rel="noreferrer"
    >
      {props.children}
    </a>
  )
}

export function Flags(props: {
  includesBatch?: boolean
  includesUnknown?: boolean
  subject: 'Transaction' | 'Block'
}) {
  return (
    <>
      {props.includesBatch && (
        <span
          className="ml-2 text-orange-400"
          title={`${props.subject} contains batch execution`}
        >
          [batch]
        </span>
      )}
      {props.includesUnknown && (
        <span
          className="ml-2 text-red-500"
          title={`${props.subject} contains unknown smart account implementation`}
        >
          [unknown]
        </span>
      )}
    </>
  )
}

export function formatExcluded(count: number): string {
  const noun = count === 1 ? 'transaction' : 'transactions'
  return `${formatNumber(count)} system ${noun}, left out of ETHBEAT's activity counts`
}

export function formatNumber(value: number): string {
  return value.toLocaleString('en-US')
}

export function formatRatio(operations: number, transactions: number): string {
  return transactions === 0 ? '-' : `x${(operations / transactions).toFixed(2)}`
}

export function formatTime(timestamp: number): string {
  const iso = new Date(timestamp * 1000).toISOString()
  return `${iso.slice(0, 10)} ${iso.slice(11, 19)} UTC`
}

export function shortHash(hash: string): string {
  return hash.length > 14 ? `${hash.slice(0, 8)}…${hash.slice(-4)}` : hash
}

export function Field(props: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="text-zinc-500">{props.label}</dt>
      <dd className="break-all">{props.children}</dd>
    </>
  )
}

export function FieldList(props: { children: ReactNode }) {
  return (
    <dl className="mb-8 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-1 font-mono text-sm">
      {props.children}
    </dl>
  )
}
