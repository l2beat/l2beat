import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router'
import * as API from './api'
import {
  ChainStatus,
  ExplorerLink,
  Field,
  FieldList,
  formatExcluded,
  formatNumber,
  formatRatio,
  formatTime,
  GoTo,
  LINK_CLASS,
  UopsLayout,
  useChains,
} from './common'
import { TransactionList } from './TransactionList'

export function BlockPage() {
  const { chainId = '', blockNumber = '' } = useParams()
  const chains = useChains()
  const chain = chains.data?.find((c) => c.id === chainId)

  return (
    <UopsLayout
      chainId={chainId}
      crumbs={
        <>
          <span className="text-zinc-600">/</span>
          <span className="font-mono text-sm">block {blockNumber}</span>
        </>
      }
    >
      {!chain ? (
        <ChainStatus chainId={chainId} chains={chains} />
      ) : blockNumber === 'latest' ? (
        <LatestBlock chainId={chain.id} />
      ) : isBlockNumber(blockNumber) ? (
        <BlockView chain={chain} number={Number(blockNumber)} />
      ) : (
        <div className="text-red-500 text-sm">
          "{blockNumber}" is not a block number.
        </div>
      )}
    </UopsLayout>
  )
}

function LatestBlock(props: { chainId: string }) {
  const latest = useQuery({
    queryKey: ['uops-latest', props.chainId],
    queryFn: () => API.getLatestBlockNumber(props.chainId),
    gcTime: 0,
  })
  if (latest.data !== undefined) {
    return (
      <Navigate replace to={`/uops/${props.chainId}/block/${latest.data}`} />
    )
  }
  if (latest.isError) {
    return <div className="text-red-500 text-sm">{latest.error.message}</div>
  }
  return (
    <div className="text-sm text-zinc-500">Finding the latest block...</div>
  )
}

function BlockView(props: { chain: API.UopsChainInfo; number: number }) {
  const { chain, number } = props
  const [searchParams] = useSearchParams()
  const highlight = searchParams.get('tx') ?? undefined
  const block = useQuery({
    queryKey: ['uops-block', chain.id, number],
    queryFn: () => API.getBlock(chain.id, number),
    retry: false,
    staleTime: Number.POSITIVE_INFINITY,
  })
  const path = (n: number | string) => `/uops/${chain.id}/block/${n}`

  return (
    <>
      <nav className="mb-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
        {number > 0 && (
          <Link className={LINK_CLASS} to={path(number - 1)}>
            ← {number - 1}
          </Link>
        )}
        <Link className={LINK_CLASS} to={path(number + 1)}>
          {number + 1} →
        </Link>
        <Link className={LINK_CLASS} to={path('latest')}>
          latest
        </Link>
      </nav>
      <div className="mb-8">
        <GoTo chainId={chain.id} />
      </div>
      {block.isPending && <div className="text-zinc-500">Counting...</div>}
      {block.isError && (
        <div className="text-red-500">{block.error.message}</div>
      )}
      {block.data && (
        <BlockDetails
          key={highlight}
          block={block.data}
          chain={chain}
          highlight={highlight}
        />
      )}
    </>
  )
}

function BlockDetails(props: {
  block: API.CountedBlock
  chain: API.UopsChainInfo
  highlight: string | undefined
}) {
  const { block, chain, highlight } = props
  const [showAll, setShowAll] = useState(false)
  const counted = block.transactions.filter((tx) => !tx.excluded)
  const excludedCount = block.transactions.length - counted.length
  const operationsCount = counted.reduce(
    (sum, tx) => sum + tx.operationsCount,
    0,
  )
  const visible = showAll
    ? block.transactions
    : block.transactions.filter((tx) => !isPlain(tx) || tx.hash === highlight)
  const hidden = block.transactions.length - visible.length
  const highlightMissing =
    highlight !== undefined &&
    !block.transactions.some((tx) => tx.hash === highlight)

  return (
    <>
      <FieldList>
        <Field label="Number">
          <ExplorerLink chain={chain} path={`block/${block.number}`}>
            {block.number}
          </ExplorerLink>
        </Field>
        <Field label="Hash">{block.hash}</Field>
        <Field label="Time">{formatTime(block.timestamp)}</Field>
        <Field label="Transactions">{formatNumber(counted.length)}</Field>
        <Field label="User operations">
          <span className="text-orange-400">
            {formatNumber(operationsCount)}
          </span>{' '}
          <span className="text-zinc-500">
            ({formatRatio(operationsCount, counted.length)})
          </span>
        </Field>
        {excludedCount > 0 && (
          <Field label="Excluded">{formatExcluded(excludedCount)}</Field>
        )}
      </FieldList>
      {highlightMissing && (
        <div className="mb-4 text-red-500 text-sm">
          Transaction {highlight} is not in this block.
        </div>
      )}
      {(hidden > 0 || showAll) && (
        <div className="mb-2 text-sm text-zinc-500">
          {showAll
            ? `Showing all ${formatNumber(block.transactions.length)} transactions. `
            : `${formatNumber(hidden)} plain transactions hidden: one user operation each, nothing to decode. `}
          <button
            type="button"
            className={LINK_CLASS}
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? 'Hide plain transactions' : 'Show them'}
          </button>
        </div>
      )}
      {visible.length > 0 && (
        <TransactionList
          transactions={visible}
          chain={chain}
          highlight={highlight}
        />
      )}
    </>
  )
}

function isPlain(tx: API.CountedTransaction): boolean {
  return !tx.details && !tx.excluded && tx.operationsCount === 1
}

function isBlockNumber(value: string): boolean {
  const parsed = Number(value)
  return /^\d+$/.test(value) && Number.isSafeInteger(parsed)
}
