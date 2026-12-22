import { formatCurrency } from '@l2beat/shared-pure'
import { BidirectionalArrowIcon } from '~/icons/BidirectionalArrow'
import type {
  InteropTopPathChain,
  InteropTopPathData,
} from '~/server/features/layer2s/interop/utils/getTopPath'

export function InteropTopPathValue({ path }: { path: InteropTopPathData }) {
  return (
    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-label-value-16 max-md:justify-end">
      <TopPathChain chain={path.chainA} />
      <BidirectionalArrowIcon className="size-4 fill-brand" />
      <TopPathChain chain={path.chainB} />
      <span className="whitespace-nowrap font-medium text-label-value-14 text-secondary">
        {formatCurrency(path.volume, 'usd')}
      </span>
    </div>
  )
}

function TopPathChain({ chain }: { chain: InteropTopPathChain }) {
  const content = (
    <>
      {/* The negative margin keeps the row as tall as its text-only neighbours. */}
      <img src={chain.iconUrl} alt="" className="-my-0.5 size-5 shrink-0" />
      <span>{chain.name}</span>
    </>
  )

  return chain.href ? (
    <a
      href={chain.href}
      className="flex items-center gap-1 text-link underline-offset-[0.3em] hover:underline"
    >
      {content}
    </a>
  ) : (
    <span className="flex items-center gap-1">{content}</span>
  )
}
