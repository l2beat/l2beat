import { useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router'
import { INPUT_CLASS, LINK_CLASS, UopsLayout, useChains } from './common'

export function HomePage() {
  const [searchParams] = useSearchParams()
  const chains = useChains()
  const [filter, setFilter] = useState('')

  // Links from before the explorer had a page per chain
  const legacyChain = searchParams.get('chain')
  const legacyBlock = searchParams.get('block')
  if (legacyChain) {
    const path = legacyBlock
      ? `/uops/${legacyChain}/block/${legacyBlock}`
      : `/uops/${legacyChain}`
    return <Navigate replace to={path} />
  }

  const query = filter.toLowerCase()
  const shown = chains.data?.filter(
    (chain) =>
      chain.name.toLowerCase().includes(query) || chain.id.includes(query),
  )

  return (
    <UopsLayout>
      <p className="mb-6 max-w-[900px] text-sm text-zinc-400">
        Shows how ETHBEAT counts the user operations of a block, transaction by
        transaction, with the rules of its activity data. Pick a chain to open
        its latest block.
      </p>
      <input
        aria-label="Filter chains"
        className={`${INPUT_CLASS} mb-4 max-w-[300px]`}
        placeholder="Filter chains"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      {chains.isPending && (
        <div className="text-sm text-zinc-500">Loading chains...</div>
      )}
      {chains.isError && (
        <div className="text-red-500 text-sm">{chains.error.message}</div>
      )}
      {shown && (
        <ul className="grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-sm sm:grid-cols-3 md:grid-cols-4">
          {shown.map((chain) => (
            <li key={chain.id}>
              <Link className={LINK_CLASS} to={`/uops/${chain.id}`}>
                {chain.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </UopsLayout>
  )
}
