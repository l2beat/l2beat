import { useQuery } from '@tanstack/react-query'
import { Navigate, useParams } from 'react-router'
import * as API from './api'
import { ChainStatus, GoTo, shortHash, UopsLayout, useChains } from './common'

export function TransactionPage() {
  const { chainId = '', hash = '' } = useParams()
  const chains = useChains()
  const chain = chains.data?.find((c) => c.id === chainId)

  return (
    <UopsLayout
      chainId={chainId}
      crumbs={
        <>
          <span className="text-zinc-600">/</span>
          <span className="font-mono text-sm">tx {shortHash(hash)}</span>
        </>
      }
    >
      {chain ? (
        <FindTransaction chain={chain} hash={hash} />
      ) : (
        <ChainStatus chainId={chainId} chains={chains} />
      )}
    </UopsLayout>
  )
}

function FindTransaction(props: { chain: API.UopsChainInfo; hash: string }) {
  const { chain, hash } = props
  const blockNumber = useQuery({
    queryKey: ['uops-transaction', chain.id, hash],
    queryFn: () => API.getTransactionBlockNumber(chain.id, hash),
    retry: false,
  })

  if (typeof blockNumber.data === 'number') {
    return (
      <Navigate
        replace
        to={`/uops/${chain.id}/block/${blockNumber.data}?tx=${hash}`}
      />
    )
  }
  return (
    <>
      <div className="mb-8">
        <GoTo chainId={chain.id} />
      </div>
      {blockNumber.isPending && (
        <div className="text-sm text-zinc-500">Finding the transaction...</div>
      )}
      {blockNumber.isError && (
        <div className="text-red-500 text-sm">{blockNumber.error.message}</div>
      )}
      {blockNumber.data === null && (
        <div className="text-sm">
          {chain.name} has no transaction {hash} in a block. Check the chain and
          the hash.
        </div>
      )}
    </>
  )
}
